# 构建产物内容指纹增量检测维度（检查实现）

> 本维度为纯工程检查（构建产物内容指纹增量检测），无对外规范目录；判定与运行以本文为准。本文合并原「检测方式」与「工具与脚本」两份文档（2026-12 布局重构）。

> 定时入口：`.github/workflows/`；通用 CLI：`--site=<id> --conc=<N> --max=<N> --skip=<列表> --submit-issues --dry-run --force`（手工解析，无参数库）。


---

## 检测方式

> 定位：**变更驱动的增量检查调度**，非独立检查口径。上游新提交 → 本机构建 → 对构建产物每个 HTML 取 `<main>` 纯文本 MD5 指纹，与基线（上次构建的指纹表）比对，得到真实发生内容变化的页面集合（added/changed/removed），再对该集合跑既有维度的页面级检查。对象是**本机构建产物**，与线上部署时序解耦。
> 2026-12-03 重构：弃用"git 改动文件 × `.geo` dump deps 图反查"。动因：产物即真值——文件改动未必改变渲染输出（deps 方案会误报受影响页），而 dump 图漏报（如 openUBMC locales 未跟踪）会让真实变更页面隐身；指纹法框架无关、无 v8/node 版本耦合、不依赖站方插件质量。

### 检测项

| 检测项 | 检测方式 | 预期结果 | 自动化 |
|--------|----------|----------|--------|
| 上游新提交检测 | ls-remote 远端分支 tip vs 本地 blobless 缓存 `refs/remotes/origin/<branch>`（增量秒级、无 blob 成本） | 及时感知 incrementalCheck 项目源码更新 | ✅ 脚本 |
| 产物内容指纹 | dist 全部 HTML → main 文本（无 main 全文兜底，计 noMain）→ MD5；worker_threads 分片并发 | 每项目一页一指纹 | ✅ 脚本 |
| 增量页面判定 | 逐路由与 `baselines/html-md5/<id>.json` 比对：基线无 → **added**；md5 异 → **changed**（from→to）；基线有 dist 无 → **removed**（单列）；首轮无基线 → baseline-init 全量落盘不计增量 | 每次构建得到"真实内容变化页面"集合 | ✅ 脚本 |
| 增量页 TDK 缺失 + 跨页判重 | 缺失：单页投影 `lib/page-checks.mjs`（noElement/empty 均计；title/desc=error、kw=warn）；判重：`lib/tdk-dup.mjs` 与 [GEO TDK Duplicate] 同源实现（非空值分组、组内统一 canonical 豁免、项目 tdkWhitelist 剔除），基于全量 dist 产物分组，增量页只携带自己命中的重复组（title/desc=error 入台账，keywords=warn）；台账存量"跨页重复"条目**每轮按全量判重分组补偿重估**（对端页下架/修复时，本页指纹未变也会销账/更新明细，2026-12 修 issue520 滞留问题引入） | 与 TDK 维度口径一致 | ✅ 已接 |
| 增量页 JSON-LD | `createJsonLdAnalyzer` 单页实例：语法/@context=error；无块/重复块/Google 必填/结构推荐=warn | 与 JSON-LD 维度单页项一致（"整站无块"仍属站点级硬性） | ✅ 已接 |
| 增量页 a 标签 / 图片 alt / 标签结构 | extractAllLinks/extractAllImages/countHeadings + 原维度清单（BAD_LINK_TEXT/BAD_ALT 收敛在 page-checks.mjs） | 告警级（原轻量脚本无错误判定） | ✅ 已接 |
| removed 集合核对 | 页面删除/路径迁移信号（如 UBMC "兼容性列表去 /list" 重构） | 供死链/重定向检查联动 | ✅ 脚本（产出集合） |

不适用增量（站点级语义，仍由原维度全量扫描负责）：sitemap/robots/llms 站点级文件检查。（TDK 跨页判重已支持：判重分组本就基于全量 dist 产物，只是台账只记增量页命中的组——存量重复组归 [GEO TDK Duplicate] 全量维度管）

### 自动化检查

- 检查脚本：`checks/repo-changes/check.mjs`（`pnpm run check:repo-changes`）；同步原语 `checks/repo-changes/prepare-repo.mjs`；指纹库 `checks/lib/page-hash.mjs`
- 定时：`.github/workflows/repo-changes-check.yml`（每日 07:00 UTC，self-hosted `portal-x86`；Action 回写 baselines；合入 main 前用 workflow_dispatch 验证）
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）
- **确定性要求**：若某站 main 区含构建期动态内容（时间戳/"最近更新"文案），会造成每轮假变更——两站实测同 dist 复跑零差异；日后某项目若持续全页 changed，先查站方产物稳定性而非改基线

### 提单口径（2026-12-07 已定）

- **双前缀**：`[GEO Incremental TDK]`、`[GEO Incremental JSON-LD]`（查重键不可变更；不并入原维度 issue——原维度是全量站点扫描口径，增量单是"新提交波及页面"的滚动台账，生命周期与数据面不同）
- **触发**：台账非空（增量页存在 error 级：tdk title/description 缺失、jsonld 语法/@context 异常）；告警级（Google 必填/重复块等）与 a-tag/image-alt/structure 维度只入 stats/汇总报告不提单（原轻量维度从不提单）
- **机制**：问题台账 + 滚动更新（不复用 precheckExistingIssues 的 open-拦截——增量单每轮都扫描；写回复用 `reconcileIssue`/`closeIssueCommentBody`，open 存在时台账有变化即 PATCH 更新正文、页面复检销账、跨页重复条目每轮按全量判重补偿重估（对端下架/修复即可销账，不要求本页指纹变化）、台账清空评论 `/close`，同前缀多 open 只更新第一个）
- **报告**：单一版例外（同 robots 维度）——issue 正文直接嵌台账明细，当日汇总 `reports/incremental/<date>/report.md`（含告警参考）由 Action 回写并挂链接

### 人工检查要点

- **payload 覆盖契约**：指纹 payload 必须 ⊇ `lib/page-checks.mjs` 各维度输入面（正文/TDK/ld+json/a/img/heading），新增单页检查维度不同步扩 payload 会造成该维度变更对增量集不可见（title 移除、无 alt 图、多 h1 类"文本不变"变更已实测覆盖）
- 两站 `incrementalCheck.buildCmd` 与部署流水线实际构建口径的核对结论（openGauss `vitepress build app` 绕开 `--unshallow` 占位；openUBMC `pnpm generate` 是否需 dotenv/merge 前置）
^- 本轮输出中 `dupRoutes`（foo.html 与 foo/index.html 并存归并同一路由）与 `noMain` 兜底计数异常增长 → 检查站方产物结构
- 首轮/缓存被清后 `--force-build` 重建基线时的 added 洪泛属预期（baseline-init 已抑制清单，git diff 看基线文件即可）


---

## 工具与脚本

> 本文件记录该措施相关的工具、脚本及其使用方式。本维度**不是独立检查口径**，而是"上游新提交 → 构建 → 产物指纹比对 → 增量页面集合 → 现有维度页面级检查"的调度前置；检查项与提单归属待下轮实现。
> 2026-12-03 重构：由"git 改动文件 × `.geo` dump deps 图反查"改为**产物内容指纹比对**——构建产物即真值，框架无关（vitepress/nuxt 同路径），无 v8 格式与构建端 node 版本耦合，不依赖站方 dump 插件质量。

### 相关脚本

| 脚本 | 路径 | 功能 | 使用方式 |
|------|------|------|----------|
| prepare-repo.mjs | checks/repo-changes/prepare-repo.mjs | incrementalCheck 项目源码仓持久缓存同步：不存在→blobless clone；存在→目标分支增量 fetch（blob:none）+ 丢弃未提交改动 + `checkout -f -B` 强对齐 origin。仓库地址读 `projects.config.json` 并改写 AtomGit 镜像；check.mjs 直接 import `destRoot/resolvePlan/syncProject` | `node checks/repo-changes/prepare-repo.mjs [id...\|--all\|--print-plan\|--print-dest-root]` |
| check-repo-changes | checks/repo-changes/check.mjs | 上游 tip 检测（ls-remote）→ 有新提交即本机构建 → dist 全部 HTML 内容指纹 → 与 `baselines/html-md5/<id>.json` 比对出 added/changed/removed → **对 added+changed 跑单页检查（lib/page-checks.mjs）** → 基线写回；state head 全链路成功才推进 | `node checks/repo-changes/check.mjs [--site=ID] [--no-build] [--force-build] [--skip-build] [--conc=N] [--checks=a,b] [--max-checks=N]` |
| page-hash | checks/lib/page-hash.mjs + page-hash-worker.mjs | dist 遍历、路由归一（index.html → 目录路径）、单页指纹 MD5——payload=main 正文 + TDK 值 + ld+json 原文 + a/img/heading 语义签名（**必须覆盖 page-checks 全部输入面**）；worker_threads 轮转分片（页数 ≤chunkMin=240 或 conc=1 主线程内联）；dupRoutes/noMain 计数 | 供 check-repo-changes 调用 |
| page-checks | checks/lib/page-checks.mjs | 现有维度口径的单页投影检查器（输入 HTML 字符串→issues+metrics）：tdk 缺失（title/desc=error、kw=warn）、jsonld 单页（语法/@context=error，无块/重复块/Google 必填/结构推荐=warn，复用 createJsonLdAnalyzer 单页实例）、a-tag / image-alt / structure（告警级）；BAD_LINK_TEXT/BAD_ALT 单一来源（check-a-tag、check-image-alt 轻量脚本反向引用） | 供 check-repo-changes 调用 |
| tdk-dup | checks/lib/tdk-dup.mjs | TDK 跨页判重口径唯一实现：非空值分组（buildFieldMaps）、canonical 豁免（isCanonicalExempt/splitDuplicateGroups）、tdkWhitelist 匹配器（buildTdkWhitelistMatchers，兼容完整 URL 与裸路径）；title/desc=error、keywords=warn | check-tdk-jsonld（全量）与 check-repo-changes（增量）共用 |
| extractMainText | checks/lib/html.mjs | `<main>` 切片（引号感知，多 main 取第一）→ 剥 script/style/注释（Nuxt 水合 payload/注释是抖动主源）→ 去标签 → 空白归一；实体不解码（哈希稳定性不依赖解码，省一遍全文替换）；无 main 返回 null 由调用方全文兜底 | 供 page-hash 调用 |

### 使用说明

```bash
pnpm run check:repo-changes                  # 全部 incrementalCheck 项目（检测 → 构建 → 指纹 → 基线比对）
node checks/repo-changes/check.mjs --site=openGauss-portal
node checks/repo-changes/check.mjs --no-build    # 只同步+检测（不构建、不推进 head）
node checks/repo-changes/check.mjs --skip-build  # 不构建，直接对盘上现有 dist 算指纹（首轮基线引导/调试，不推进 head）
node checks/repo-changes/check.mjs --force-build # 无新提交也构建重算（构建调试/重建基线）
node checks/repo-changes/check.mjs --conc=8      # 指纹 worker 数（默认 4）
node checks/repo-changes/check.mjs --checks=tdk,jsonld --max-checks=200  # 选单页检查维度 / 增量页检查上限
```

### check-repo-changes 参数

#### CLI 参数

| 参数 | 缺省值 | 含义 |
|------|--------|------|
| `--site=<项目ID>` | 不传 = 全部 `incrementalCheck` 项目 | 只分析指定 id（大小写不敏感；也可显式传非 incrementalCheck 项目试跑检测段） |
| `--no-build` | 关闭 | 只做同步与新提交检测，不构建、不触碰工作区、不推进 head（status `detected`） |
| `--force-build` | 关闭 | 上游无新提交也构建并重算指纹比对（构建链调试/重建基线；`--skip-build` 优先于此项） |
| `--skip-build` | 关闭 | 跳过工作区对齐与构建，直接对盘上现有 dist 算指纹与基线比对（首轮基线引导/调试；基线照常写回，**不推进 head**） |
| `--conc=N` | `4` | 指纹计算 worker 数；页面数 ≤240 自动主线程内联（省 worker 启动开销） |
| `--checks=<d1,d2>` | 全部 | 增量页单页检查维度选择：`tdk,jsonld,a-tag,image-alt,structure`（传空整体关闭，连 dist 读取都省）；issues 落 stats 的 `pageChecks.pages[]` |
| `--max-checks=N` | `500` | added+changed 合集的单页检查上限（模板级大改可能命中全量页面），超出计 `skippedByCap` |
| `--submit-issues` | 关闭 | 提单模式：按问题台账（baselines/incremental-issues/<id>.json）滚动写回双前缀 issue `[GEO Incremental TDK]` / `[GEO Incremental JSON-LD]`——台账非空：无 open 建单（created）/ 有 open 且台账有变化 PATCH 更新正文（updated）、无变化跳过（unchanged）；台账清空且存在 open → 评论 `/close`（verifiedClean=本轮 analyzed）。查重不复用 precheckExistingIssues 的"open 即拦截"（滚动单语义不同），直接 findIssuesByTitlePrefix + reconcileIssue |
| `--dry-run` | 关闭 | 仅配合 --submit-issues：台账照常入/销账、检查照常，写回动作全部只打印；`--skip-build` 轮即使带 --submit-issues 也绝不写回 |

#### projects.config.json 配置项

| 字段 | 位置 | 含义 |
|------|------|------|
| `incrementalCheck` | 项目对象上的必填开关（本维度只对配置了它的项目执行） | `true` = 默认行为（install 按 lockfile 推断；**无 buildCmd 时构建阶段明确报错，不瞎猜**）；对象形态 `{ "buildCmd", "installCmd" }`（openGauss `vitepress build app`；openUBMC `pnpm generate`） |
| `branch` | 项目顶层字段 | 源码仓同步/构建分支（openGauss-portal `v2`、openUBMC-portal `main`）；未配置取远端默认分支 |
| `distDir` | 项目顶层字段（incrementalCheck 项目**必配**，无兜底推断） | 构建产物目录（仓根相对）：openGauss `app/.vitepress/dist`、openUBMC `packages/website/dist`；指纹遍历与路由归一的根 |

⚠️ buildCmd 注意：openGauss 仓自带 `build` 首步 `git fetch --unshallow` 在 blobless 完整仓上 exit 128，必须绕开；buildCmd 直接调裸 bin（如 `vitepress`）时脚本已自动把项目 `node_modules/.bin` 注入 PATH（runner 实测否则 not found）；node 版本要求 ≥22.13（intlify 系 engines，workflow 已设 22）。两站现配均为绕开占位，**与站方部署流水线口径的核对结论待定**（openGauss 是否需 `sync:blogs` 前置、openUBMC nuxt generate 的 dotenv/merge 前置等）。

### check-repo-changes 执行流程

```mermaid
flowchart TD
  A[读 projects.config.json incrementalCheck 项目] --> B{本机 blobless 缓存存在?}
  B -- 否 --> C[prepare-repo.mjs 首次 blobless clone] --> E[按存在最新提交处理]
  B -- 是 --> D[git ls-remote 远端 tip vs refs/remotes/origin/branch]
  D --> F{一致且与 state.head 齐平?}
  F -- 是 --> G[no-change 零成本结束，不触碰工作区]
  F -- 否 --> E
  E --> H{--no-build?}
  H -- 是 --> I[detected 结束，不推进 head]
  H -- 否 --> J{--skip-build?}
  J -- 否 --> K[prepare-repo.mjs 对齐工作区 origin tip 丢弃未提交改动]
  K --> L[installCmd → buildCmd]
  J -- 是 --> M[直接用盘上现有 dist]
  L --> N["page-hash 遍历 dist 全部 HTML<br>指纹 payload=正文+TDK+ld+json+a/img/heading 签名<br>（worker 分片并发）"]
  M --> N
  N --> O{基线文件存在?}
  O -- 否 --> P[baseline-init 全量落盘<br>不计增量清单]
  O -- 是 --> Q["逐路由比对 → added/changed/removed<br>unchanged 保留原记录"]
  Q --> R[基线写回 baselines/html-md5/id.json<br>路由排序保证 diff 稳定]
  P --> S[成功推进 state.head<br>失败不动，下次自动重试]
  R --> S
  S --> T["runPageChecks（已接）：<br>对 added+changed 页跑 lib/page-checks<br>单页投影（tdk/jsonld/a-tag/alt/structure）"]
  T --> U["问题台账入/销账（error 级，tdk+jsonld）<br>removed 页与跨页重复条目按全量判重补偿重估<br>baselines/incremental-issues/id.json"]
  U --> V["--submit-issues 滚动写回：<br>非空→created/updated，清空→/close<br>当日 report.md 回写 reports"]
```

### Action

`.github/workflows/repo-changes-check.yml`：每日 07:00 UTC，**self-hosted `portal-x86`**（持久缓存 + 构建成本；缓存被清只影响重建耗时，基线在 git 里不受影响，构建确定性保证复算同值）。`permissions: contents: write` 回写 `baselines/html-md5/`；dispatch 输入 `site` / `force_build` / `no_build`。无提单、暂不回写 reports（检查项实现后接）。

### 产物

- `baselines/html-md5/<项目id>.json`（**进 git**）：每页 `{md5, firstSeen, lastChanged, commit}`，本维度跨运行的记忆与增量判定的数据源；removed 页直接剔除，历史靠 git log 追溯；脚本生成物勿手改
- `baselines/incremental-issues/<项目id>.json`（**进 git**）：问题台账（`dims.tdk/dims.jsonld` × 路由 → `{details[], since, commit}`，仅 error 级入账），issue 滚动正文的数据源；台账空=可 close
  (stats JSON 已移除：本轮明细见控制台输出与 `reports/incremental/<date>/report.md`，问题全量以台账 `baselines/incremental-issues/` 为准)
^- `checks/repo-changes/state/repo-changes-state.json`（gitignore，本机缓存）：per project `{head, lastRunAt, buildOk}`，全链路成功才推进
- `reports/incremental/<YYYY-MM-DD>/report.md`（--submit-issues 模式，**进 git**，Action 回写）：当日汇总（总览表 + 各项目台账明细 + 告警参考），issue 正文尾部链接指向它

### 性能实测（2026-12-04，payload 扩面后）

openGauss 1346 页：4 worker 首轮 ~380ms、复跑 ~140-200ms；openUBMC 303 页主线程内联 ~70-170ms。同 dist 复跑零假差异；三类注入（删 title / 加无 alt 图 / 多 h1）与 added/changed/removed 三分类均验证命中并收敛还原。
