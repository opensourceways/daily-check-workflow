# TDK 重复 + JSON-LD 维度（检查实现，共用一份全量抓取）

> 对外规范见 specs/05-tdk/specification.md 与 specs/04-json-ld/specification.md；进展跟踪见 docs/progress/。本文合并原「检测方式」与「工具与脚本」两份文档（2026-12 布局重构），面向本仓维护者。

> 定时入口：`.github/workflows/`；通用 CLI：`--site=<id> --conc=<N> --max=<N> --skip=<列表> --submit-issues --dry-run --force`（手工解析，无参数库）。


---

## 检测方式 · TDK 重复维度

### 检测项

| 检测项 | 检测方式 | 预期结果 | 自动化 |
|--------|----------|----------|--------|
| title 存在 | 解析 `<title>` 标签 | 每页有 title | ✅ 脚本 |
| title 唯一性 | 对比多页面 title | 无重复 | ✅ 脚本 |
| title 格式 | 解析内容 | 遵循"页面内容 - 网站名称"模式 | 🟡 半自动 |
| description 存在 | 解析 `<meta name="description">` | 每页有 description | ✅ 脚本 |
| description 唯一性 | 对比多页面 | 无重复 | ✅ 脚本 |
| keywords 存在 | 解析 `<meta name="keywords">` | 每页有 keywords（优先级低） | ✅ 脚本 |
| keywords 唯一性 | 对比多页面 | 无重复（2026-11 起为告警级，仅列报告不触发提单） | ✅ 脚本 |

### 自动化检查

- 检查脚本：`checks/tdk-jsonld/check.mjs`（旧 check-tdk.mjs 已删除）
- 执行方式：GitHub Actions 每周一 03:30 UTC（tdk-jsonld-check.yml）或 `node checks/tdk-jsonld/check.mjs` 单独执行
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）
- TDK 重复检查：`checks/tdk-jsonld/check.mjs --dims=tdk`（`pnpm run check:tdk-dup`；2026-10 起与 JSON-LD 维度合并为同一脚本，sitemap 全量页面每页只抓一次 HTML、两维度共用抓取，`--dims=tdk,jsonld` 默认同跑两维度）——按 sitemap 全量页面逐页请求 HTML 后分组判重（title/description/keywords），报告输出到 `reports/tdk/<YYYY-MM-DD>/`；默认跳过 openEuler-docs、openGauss-docs、MindSpore-docs 三个 docs 大站，`--skip=` 传空或 `--force` 强制执行可覆盖；空值/缺失不参与判重，脚本同时输出"TDK 缺失检查"（逐页区分 元素缺失 / 元素存在但内容为空，孤立缺失也会报告），总览表含"缺失页 t/d/k"列；缺失与 title/description 重复为提 issue 触发条件，keywords 重复 2026-11 起降级为告警（重复组明细仍列各项目报告（截断上限内）供整改参考，不计入触发、不阻塞 issue 关闭）
- TDK 页面级跳过白名单（2026-11 新增）：项目可在 `projects.config.json` 配 `tdkWhitelist` 数组，调用方可传 `--tdk-whitelist=`（逗号分隔路径前缀或正则，与配置取并集、全局生效，`= ` 传空整体关闭）；条目以 `/` 开头按 URL pathname 前缀匹配，其余按正则匹配（对完整 URL 与 pathname 分别测试，任一命中即算；非法正则退化为子串匹配）；命中页面在 TDK 维度整页不参与判重与缺失检查（数量见报告"TDK 白名单跳过页面"章节，该章节明细最多列前 10 条样例、其余仅计数），JSON-LD 维度不受影响照常分析
- 定时提 issue（`.github/workflows/tdk-jsonld-check.yml`，每周一 03:30 UTC + 手动 dispatch，与 JSON-LD 维度合并执行）：`--submit-issues` 模式下逐项目处理——
  - 扫描前先查该项目 AtomGit 仓库（owner/repo 由 `projects.config.json` 的 `repo` URL 解析）是否存在标题前缀 `[GEO TDK Duplicate]` 的未关闭 issue，存在则整个"扫描+提 issue"流程跳过该项目（不重复扫描、不重复提单）；查询失败且有 token 时同样跳过以防重复提单。**`--force` 强制执行时查重命中不拦截**：照常扫描——仍有提单触发项（title/description 重复或缺失）则就地 PATCH 更新原 issue 的标题与正文（不新建）；提单触发项已全部消除（仅剩 keywords 重复告警也算消除）且本次为有效扫描（抓到页面）则对原未关闭 issue 评论 `/close` 自动关闭（对应 workflow 的 `force_check` 手动输入，供修复合并后立即复核用）
  - 扫出重复时为每个项目落盘完全版 `reports/tdk/<日期目录>/<ID>-full.md`（另有当日汇总 `report.md`；简短版要点内嵌 issue 正文不落盘）
  - 向该项目 AtomGit 仓库提 1 个 issue（标题前缀 `[GEO TDK Duplicate]`），正文用简短版报告，含提示文案与指向本仓库完全版报告的链接（`https://github.com/<GITHUB_REPOSITORY>/blob/<运行分支>/reports/tdk/<日期目录>/<ID>-...-full.md`，随运行分支）
  - issue 关闭（修复后）下一轮才会重新扫描该项目；`--dry-run` 只打印不提单；强制复核判定与写回动作由 `checks/lib/atomgit.mjs` 的 `precheckExistingIssues`/`reconcileIssue` 公共实现（6 个维度一致）

### 人工检查要点

- title 是否遵循"页面内容 - 网站名称"模式
- description 是否概括页面内容而非关键字堆砌


---

## 工具与脚本 · TDK 重复维度

# TDK 工具与脚本

### 相关脚本

| 脚本 | 路径 | 功能 | 使用方式 |
|------|------|------|----------|
| check-tdk-jsonld | checks/tdk-jsonld/check.mjs | TDK 重复 + JSON-LD 规范**合并全量检查**（2026-10 由 check-tdk-duplicate.mjs 与 check-jsonld.mjs 合并）：按 sitemap 全量页面逐页请求 HTML（每页只抓一次，两维度共用），TDK 维度检查重复项（非空值分组判重，逻辑参考 seo-check/scripts/description-check.js；keywords 重复 2026-11 起为告警级、不触发提单）与缺失项（逐页区分元素缺失/内容为空）；支持页面级跳过白名单（projects.config.json 的 `tdkWhitelist` + `--tdk-whitelist`，命中 URL 路径前缀/正则的页面不参与 TDK 判重/缺失，JSON-LD 维度不受影响）；`--dims=tdk` 只跑本维度；`--submit-issues` 模式按前缀 `[GEO TDK Duplicate]` 查重后向各项目 AtomGit 仓库提单（`--force` 强制执行时对原未关闭 issue 更新/关闭写回） | `node checks/tdk-jsonld/check.mjs --dims=tdk [--site=ID] [--conc=10] [--max=N] [--skip=a,b] [--tdk-whitelist=路径或正则,...] [--submit-issues] [--dry-run] [--force]` |
| atomgit 客户端 | checks/lib/atomgit.mjs | AtomGit API v5 轻量封装（列 issue/按前缀查重/建 issue/更新 issue PATCH/评论），零依赖基于全局 fetch；并含 6 维度共用的提单流程实现：`precheckExistingIssues`（扫描前查重，force 不拦截）与 `reconcileIssue`（扫描后新建/就地更新/评论 `/close` 写回） | 供 `--submit-issues` 模式使用 |

### 使用说明

```bash

node checks/tdk-jsonld/check.mjs --dims=tdk

# 检查单个项目
node checks/tdk-jsonld/check.mjs --dims=tdk --site openEuler-portal

# TDK 重复检查（2026-10 起与 JSON-LD 合并为 check-tdk-jsonld.mjs，共用 sitemap 全量抓取；--dims=tdk 只跑本维度；
# 默认跳过 openEuler-docs/openGauss-docs/MindSpore-docs 三个 docs 大站，--skip= 传空可全查）
node checks/tdk-jsonld/check.mjs --dims=tdk

# 只查单个项目 / 限制页数试跑
node checks/tdk-jsonld/check.mjs --dims=tdk --site=HiFloat
node checks/tdk-jsonld/check.mjs --dims=tdk --site=openEuler-portal --max=200

# TDK 页面级白名单跳过（路径前缀或正则，逗号分隔；与项目 tdkWhitelist 配置取并集；= 传空整体关闭）
node checks/tdk-jsonld/check.mjs --dims=tdk --tdk-whitelist="/zh/dynamic/,^https://www\.openeuler\.org/tutorials/\d+$"
node checks/tdk-jsonld/check.mjs --dims=tdk --site=HiFloat --max=30 --tdk-whitelist="/docs/"

# 定时提 issue 模式（GitHub Actions 中执行；需 ATOMGIT_TOKEN；本地试跑可用 --dry-run 只打印正文）
node checks/tdk-jsonld/check.mjs --dims=tdk --submit-issues [--site=ID] [--dry-run]

# 强制执行（修复后立即复核：已有未关闭 issue 不再跳过，仍有问题更新原 issue，已无问题评论 /close）
node checks/tdk-jsonld/check.mjs --dims=tdk --submit-issues --force --site=HiFloat
```

### check-tdk-jsonld（TDK 维度）参数

#### CLI 参数

| 参数 | 缺省值 | 含义 |
|------|--------|------|
| `--dims=<d1,d2>` | `tdk,jsonld` | 本次执行的维度；仅含 `tdk` 时只输出 TDK 的 报告（JSON-LD 维度产物不动）；两维度同跑时共用同一份逐页抓取 |
| `--site=<项目ID>` | 不传 = 全部项目 | 只检查指定 id 的项目（大小写不敏感）。注意：id 不存在时 `filterProjects` 回退为全量检查 |
| `--skip=<id1,id2>` | 不传 = 默认跳过 `openEuler-docs`、`openGauss-docs`、`MindSpore-docs`（docs 大站页面量级大，历史版本/多语言同页 TDK 同值属预期）；传 `--force` 时默认清单整体失效（显式传入的 `--skip` 清单仍生效） | 跳过清单（逗号分隔，大小写不敏感）；被跳过项目只进报告记 ⏭️，不扫描、不提单。`--skip=` 传空 = 取消默认跳过，强制全查；`--force` 也绕过默认清单 |
| `--tdk-whitelist=<条目1,条目2>` | 不传 = 仅用各项目 `tdkWhitelist` 配置；传 `--tdk-whitelist=` 空 = 白名单整体关闭（含 config 配置项） | **TDK 维度页面级跳过白名单**（2026-11 新增）：逗号分隔的路径前缀或正则列表，与各项目中 `tdkWhitelist` 配置取并集、全局生效（不按 `--site` 过滤；正则本身含逗号时改配 `tdkWhitelist`）。匹配规则：条目以 `/` 开头 → 按 URL pathname 前缀匹配；其余 → 按正则匹配（对完整 URL 与 pathname 分别测试，任一命中即算，`^https://...` 与 `^/zh/sig/...` 两种锚定写法都可用；非法正则退化为子串匹配）。命中页面在 TDK 维度整页跳过（不判重、不计缺失；`--dims=tdk` 单跑时连抓取也省掉），数量进报告"TDK 白名单跳过页面"章节（明细最多列前 10 条作样例）；**仅影响 TDK 维度，JSON-LD 照常分析** |
| `--conc=N` | `10` | 逐页抓取 HTML 的并发数 |
| `--max=N` | 不截断 | 每项目页面全集截断为前 N 个（试跑用），截断情况写入 notes 与报告 |
| `--submit-issues` | 关闭 | 提 issue 模式：逐项目先查重（AtomGit 仓库标题前缀 `[GEO TDK Duplicate]` 的未关闭 issue）→ 命中且**非** `--force` 则跳过该项目"扫描+提单"全流程；未命中则扫描，有提单触发项（title/description 重复或三字段缺失）时写 `<ID>-full.md` 并提单（keywords 重复为告警级，不触发提单）；汇总 report.md 切换为"仅总览 + full 指针（含 issue 链接）"，不重复输出明细 |
| `--dry-run` | 关闭 | 仅配合 `--submit-issues` 有意义：不写 full、绝不提单，只把将要提交的 issue 标题与正文打印到控制台（汇总 照常输出） |
| `--force` | 关闭 | 仅配合 `--submit-issues` 有意义（对应 workflow 的 `force_check` 输入）：**强制执行**——查重命中已有未关闭 issue 时不再跳过，照常扫描：① 仍有提单触发项（title/description 重复或缺失）→ 就地 PATCH 更新原 issue 标题与正文（不新建，`updated`）；② 触发项已全部消除（仅剩 keywords 重复告警也算消除）且本次为有效扫描（`urlCount>0` 且 `fetched>0`）→ 对每个原未关闭 issue 评论 `/close` 自动关闭（`close-commented`）；无原 issue 时行为同默认提单流程（新建）。dry-run/无 token 仅打印将执行的动作 |

#### projects.config.json 配置项

| 字段 | 位置 | 含义 |
|------|------|------|
| `tdkWhitelist` | 项目对象上的可选数组（与 `linkScan` 等同级） | 该项目 TDK 检查的页面级跳过白名单，字符串条目列表；匹配规则同 `--tdk-whitelist`（`/` 开头按路径前缀、其余按正则，正则对完整 URL 与 pathname 分别测试任一命中即算）。与 CLI 传参取并集；`--tdk-whitelist=` 传空可整体关闭。已配置：openEuler-portal `["^/(?:zh|en)/(?:sig|blog|news)/[^/]+$"]`（zh/en 两个语言下 sig/blog/news 单段 URL 的模板化列表页，同值/缺失属预期，约 320 页不参与 TDK 检查） |

#### 环境变量

| 变量 | 缺省 | 作用 |
|------|------|------|
| `ATOMGIT_TOKEN` | 未设置 | AtomGit 写操作凭证。未设置时所有项目 `canSubmit=false`：本地试跑只会扫描+打印正文，**不会提单**；提单模式查重失败时（无 token）也降级为仅扫描 |
| `GITHUB_REPOSITORY` | `opensourceways/daily-check-workflow` | issue 正文中完全版报告链接的仓库路径 |
| `GITHUB_REF_NAME` | `archive` | 链接中的分支名（GitHub Actions 运行时自动注入实际值） |

### check-tdk-jsonld（TDK 维度）执行流程

```mermaid
flowchart TD
    S(["启动：读取 projects.config.json"]) --> FLT["filterProjects（--site）"]
    FLT --> LOOP{"取下一个项目"}
    LOOP -->|"ID 在 --skip 清单（默认跳过 3 个 docs 大站；--force 使默认清单失效）"| SKIP1["记 ⏭️ 跳过，不扫描"]
    LOOP -->|"不在 --skip 清单"| MODE{"--submit-issues?"}

    MODE -->|"否（常规模式）"| SCAN["共用抓取扫描 scanProject（见下方图2，--dims 含 jsonld 时同页分析 JSON-LD）"]
    SCAN --> LOOP

    MODE -->|"是"| PRE["查重（公共函数 precheckExistingIssues）<br/>列 AtomGit 该项目仓库 open issue<br/>前缀 [GEO TDK Duplicate]"]
    PRE --> PR{"查重结果"}
    PR -->|"存在未关闭同前缀 issue<br/>且非 --force"| SKIP2["跳过该项目扫描+提单<br/>记 skipped:true"]
    PR -->|"存在未关闭同前缀 issue<br/>且 --force（强制执行）"| SCAN4["scanProject 照常扫描<br/>existing 留给写回环节"]
    PR -->|"查询失败 且 有TOKEN"| SKIP3["跳过（宁漏勿重）"]
    PR -->|"查询失败 且 无TOKEN，或 repo 解析失败"| SCAN2["扫描（不提单）"]
    PR -->|"无同前缀 issue 且 有TOKEN"| SCAN3["scanProject 扫描"]
    SCAN2 --> HIT
    SCAN3 --> HIT
    SCAN4 --> HIT
    HIT{"hasAnyIssue？<br/>title/description 重复组 ≥1（非空值判重）<br/>或缺失页 ≥1（元素缺失/内容为空）<br/>（keywords 重复=告警级，不计入）"}
    HIT -->|"否"| CL{"--force 且已有未关闭 issue<br/>且有效扫描（urlCount/fetched&gt;0）？"}
    CL -->|"是"| CLOSE["✅对每个原 issue POST 评论 /close<br/>（问题已消除，自动关闭）"]
    CL -->|"否"| LOOP
    HIT -->|"是"| DR{"--dry-run?"}
    DR -->|"是"| P1["打印标题+正文（force 命中注明将更新）<br/>❌不写完全版 ❌不写回"]
    DR -->|"否"| BF["✅写 reports/tdk/&lt;日期&gt;/&lt;ID&gt;-full.md"]
    BF --> CS{"可写回？<br/>（有TOKEN 且 owner/repo 可解析）"}
    CS -->|"否"| P2["打印正文（等效 dry-run）"]
    CS -->|"是"| WB{"已有未关闭同前缀 issue？<br/>（仅 --force 命中时存在）"}
    WB -->|"否"| ISSUE["✅POST 创建 AtomGit issue<br/>正文=简短版+指向 full 的链接+处理说明"]
    WB -->|"是"| UPD["✅PATCH 就地更新原 issue<br/>标题+正文刷新为最新检查结果（不新建）"]
    SKIP1 --> LOOP2["项目循环结束"]
    SKIP2 --> LOOP2
    SKIP3 --> LOOP2
    P1 --> LOOP2
    P2 --> LOOP2
    ISSUE --> LOOP2
    UPD --> LOOP2
    CLOSE --> LOOP2
    LOOP2 --> STATS["✅写 reports/tdk/<date>/ 报告<br/>（两种模式都输出）"]
    STATS --> RPT["✅写 reports/tdk/&lt;日期&gt;/report.md<br/>常规模式：总览+各项目全量明细<br/>提单模式：仅总览+full 指针清单（含 issue 链接）"]
    RPT --> END(["结束（Action 将当日目录 commit 回本仓库）"])
```

单项目扫描内部（scanProject，两种模式共用；TDK/JSON-LD 两维度共用同一份逐页抓取）：

```mermaid
flowchart TD
    A["GET sitemapUrl"] -->|"非200/网络失败"| E1["note：sitemap 不可访问 → 返回（urlCount=0，报告记 ❌ 无法检查）"]
    A -->|"200"| B["parseSitemap"]
    B --> C{"类型"}
    C -->|"urlset"| D["收集全部 &lt;loc&gt;"]
    C -->|"sitemapindex"| V["配置 newVersions 时仅取匹配版本子 sitemap<br/>（'/'→根 sitemap，其余 →&lt;版本&gt;/sitemap.xml，<br/>与 sitemap-spec-check 约定一致）；否则全取"]
    V --> W["并发5 GET 子 sitemap 收集 &lt;loc&gt;"]
    W --> D
    D --> U["URL 去重 + 仅留 http(s) → 按 --max 截断"]
    U --> WL{"配置了 tdkWhitelist 或<br/>--tdk-whitelist？（并集）"}
    WL -->|"是"| WL2["命中页面（/开头按 pathname 前缀；否则正则测完整 URL 与 pathname 任一命中）<br/>从 TDK 分析集剔除，记入 whitelistSkipped<br/>（--dims=tdk 单跑时不再抓取；同跑 jsonld 仍抓取但只喂 jsonld）"]
    WL -->|"否"| F
    WL2 --> F["并发 --conc（默认10）逐页 GET HTML<br/>（超时20s+重试2，UA geo-workflow-checker/1.0）"]
    F -->|"失败页"| X1["计入 failed 清单，不参与判重/缺失"]
    F -->|"成功页（非白名单）"| X2["提取三字段：title / meta description / meta keywords<br/>null=元素缺失；''=元素存在但内容为空；其余=有效值"]
    X2 --> G["判重：仅非空值按字段原文精确分组，<br/>同值 ≥2 页 → 重复组，按组内页数降序"]
    X2 --> H["缺失：逐页按字段归入 noElement / empty 清单<br/>（孤立缺失 1 页也记录，与判重互不重叠）"]
```

> 触发提单条件 `hasAnyIssue` = title/description 重复组 ≥1 或缺失页 ≥1（keywords 重复 2026-11 起降级为告警级：重复组明细仍列于报告（截断上限内），不计入触发、不阻塞 issue 关闭）；docs 大站默认跳过 + 每周一次的频率控制成本（全量约 6000+ 页/次，与 JSON-LD 维度共用同一份抓取，不新增请求量）。缺失值已从判重中剥离——历史版本"(缺失)"伪重复组不再产生。白名单（`tdkWhitelist`/`--tdk-whitelist`）命中页面整页退出 TDK 判重与缺失统计，不计入提单条件。

### GitHub Action

- 编排：`.github/workflows/tdk-jsonld-check.yml`（2026-10 与 JSON-LD 维度合并，原 tdk-duplicate-check.yml 已删除）
- 触发：每周一 03:30 UTC（北京时间 11:30）schedule + workflow_dispatch（inputs：`site`、`dims`（both/tdk/jsonld）、`dry_run`、`force_check`——勾选后透传 `--force` 强制执行，跳过查重拦截并写回原 issue）
- 运行：`node checks/tdk-jsonld/check.mjs --submit-issues`（默认双维度共用抓取，`--dims=tdk` 只跑本维度），env `ATOMGIT_TOKEN: ${{ secrets.ATOMGIT_TOKEN }}`
- 产物回写：`reports/tdk/<YYYY-MM-DD>/`（report.md 与各项目 full；合并运行时另 commit `reports/jsonld/<YYYY-MM-DD>/`）由 Action commit 回本仓库，issue 内完全版报告链接据此解析
- 注意：schedule cron 仅在默认分支（main）生效

### 输出

- 汇总报告：`reports/tdk/YYYY-MM-DD/report.md`（按日期分目录；手动模式含全部明细，`--submit-issues` 模式仅含总览 + 指向各项目完全版文件的清单）
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）
- `--submit-issues` 模式额外输出（每项目，仅当发现重复或缺失）：`reports/tdk/<日期目录>/<ID>-full.md`（完全版，含重复全部 URL 与缺失逐页清单，issue 链接指向它，由 workflow 提交回仓库；简短版内嵌 issue 正文不落盘）


---

## 检测方式 · JSON-LD维度

### 检测项

| 检测项 | 检测方式 | 预期结果 | 自动化 |
|--------|----------|----------|--------|
| JSON-LD 存在 | 解析页面 `script[type="application/ld+json"]` | sitemap 全量页面逐页检查（硬性：整站至少存在合法块） | ✅ 脚本 |
| 注入方式 | 检查 SSG/SSR 输出的原始 HTML | 非客户端动态注入 | 🟡 半自动（查看源代码） |
| JSON 语法 | `JSON.parse` | 无语法错误 | ✅ 脚本 |
| @context | 块级校验（**支持数组形式块 `[{...}]`**） | 固定 `https://schema.org` | ✅ 脚本 |
| 重复块检测 | 同页内 JSON 序列化比对 | 无完全重复的块（模板+插件双重注入是常见根因） | ✅ 脚本（告警） |
| P0 三件套覆盖 | 解析 `@type`（含 `@graph` 展开），全站并集判定 | Organization / WebSite / BreadcrumbList 全站出现 | ✅ 脚本（告警，2026-10 起降级） |
| 必填属性完整 | 按 Google 各类型必填属性校验 | 齐全且非空 | ✅ 脚本（告警，2026-10 起降级） |
| 嵌套结构 | BreadcrumbList（position+name）/ FAQPage（acceptedAnswer.text）/ headline ≤110 字符 | 无错误 | ✅ 脚本（告警） |
| 实体关联 | `@id` 覆盖率、`@graph` 使用 | P1：WebPage.isPartOf → WebSite → Organization 引用链完整 | ✅ 脚本（informational） |
| 语言标记 | 页面级节点（WebPage/WebSite/Article）检查 `inLanguage` | `zh-CN` | ✅ 脚本（告警） |
| logo 形态 | Organization.logo | ImageObject 形式且 url 为绝对 URL；缺失/裸字符串/相对 URL 均记为问题 | ✅ 脚本（告警） |
| 占位符 | 递归扫描字符串取值 | 无 TODO/FIXME/待填/占位 | ⏸ 已停用（2026-10：英文业务文案含 todo/tbd 等词误伤，正则待重新设计；需人工把关） |
| 取值真实 | 对比页面可见内容 | 无编造数据（评分/价格/日期/作者） | ❌ 人工 |
| 富媒体资格 | [Rich Results Test](https://search.google.com/test/rich-results) | 目标类型零错误 | ❌ 人工 |
| 词汇合法性 | [validator.schema.org](https://validator.schema.org/) | 零错误 | ❌ 人工 |
| 本地/CI 门禁 | `specs/04-json-ld/skills/json-ld-deploy/scripts/validate-jsonld.mjs --dist <产物>` | 退出码 0 | ✅ skill 脚本 |

### 自动化检查

- 检查脚本：`checks/tdk-jsonld/check.mjs --dims=jsonld`（package.json 别名 `check:jsonld`；与 TDK 重复维度合并为同一脚本、**共用同一份 sitemap 全量页面抓取**，参数与执行流程见 [工具与脚本](工具与脚本.md)）
- 数据源与范围（2026-10 起）：不再采样——按项目 `sitemapUrl` 全量展开页面 URL 逐页抓取 HTML（index 递归；配置 `newVersions` 的 docs 站仅取匹配版本子 sitemap）；默认跳过 docs 大站（`openeuler-docs`/`opengauss-docs`/`mindspore-docs`，`--skip=` 传空或 `--force` 强制执行可全查）；抓取失败页面单列清单，不计入判定
- 两种运行模式：
  - 常规检查（默认）：`node checks/tdk-jsonld/check.mjs --dims=jsonld [--site=ID] [--max=N] [--conc=N]`，含全部明细的汇总报告（明细列表超上限截断，完整数据见报告）
  - 提 issue 模式：追加 `--submit-issues`（可加 `--dry-run` 只打印正文不提单、`--force` 强制执行写回原 issue），按项目查重→扫描→写完全版→提单，汇总报告仅保留总览
- 执行方式：GitHub Actions 每周一与 TDK 合并定时（见下文）；全量抓取成本高，无批量快捷命令，按需单独执行或走周一 Action
- 输出（写入 `reports/jsonld/<YYYY-MM-DD>/`，目录内文件名不含日期）：
  - `report.md`（总览表 + 各项目明细；提单模式仅总览 + full 指针清单）
  - 提单模式对发现硬性错误的项目：`<项目ID>-full.md`
  - 机器可读：不再输出 stats，明细见当日 `reports/jsonld/<date>/` 报告
    - 抓取：`urlCount`/`fetched`/`failedCount`（sitemap 收集数/成功抓取数/失败数）
    - 覆盖：`pagesWithBlocks`、`perPage`（每页块数与类型）、`jsonLdCount`/`invalidCount`/`invalidPages`、`schemaTypes`（全站并集）
    - 合法性：`contextErrors`（@context 异常，支持数组块）、`duplicateBlockCount`/`pagesWithDuplicates`（重复注入）
    - 字段：`requiredMissing`（字段级缺失，告警级）、`nestedIssues`（面包屑/FAQ/headline/logo/inLanguage）、`placeholderHits`（含所在页面）
    - 关联：`idCoverage`（@id 覆盖率）、`usesGraph`、`p0Missing`（三件套，告警级）
    - 分级：`hardErrors`（触发提单）、`warnings`（含降级项）、`verdict`（❌/⚠️/✅）

### 提 issue 流程（--submit-issues）

- 逐项目先向 AtomGit 目标仓库查重（标题前缀 `[GEO JSON-LD]`，常量定义于 check-tdk-jsonld.mjs，变更会使旧 issue 查重失效），存在未关闭同前缀 issue 则**本维度**不产出结论不提单；查询失败时，有 token 为防重复提单直接跳过，无 token（本地试跑）只扫描不提单。查重与写回为 `checks/lib/atomgit.mjs` 公共实现（`precheckExistingIssues`/`reconcileIssue`，各维度一致）。注意：本维度被查重拦截但 TDK 维度未被拦截时，共用抓取仍会照常执行（仅为 TDK 出结论）
- **强制执行模式（`--force`，对应 workflow 手动输入的 `force_check`）**：修复合并后想立即复核——查重命中不再拦截扫描；仍有硬性错误 → PATCH 就地更新原 issue 标题与正文（不新建）；硬性错误已消除且本次为有效抓取（`fetched>0`）→ 在原 issue 评论 `/close` 自动关闭；抓取失败不下"已修复"结论、不评论
- 触发提单条件：**存在硬性错误**——站点/sitemap 不可达（收集 0 页）、抓取全失败、整站无合法 JSON-LD 块、JSON 语法错误、`@context` 异常。**P0 三件套缺失与 Google 必填属性缺失自 2026-10 起降级为告警**；**占位符检查自 2026-10-26 停用**（`PLACEHOLDER_RE` 误伤真实英文文案，待收窄后恢复），三者都仅记入报告供人工定夺，不提单
- 报告形态：issue 正文内嵌简版 + 落盘 `<ID>-full.md` 完全版挂链；全量扫描明细可达数千条，完全版对逐条清单做上限截断（默认 300 条/节，必填缺失按 type.prop 分组计数），完整数据见报告
- 固定处理说明：修复后关 issue；issue 未关闭期间（定时检查）本维度不重复提单/产出结论；误报请评论说明后关闭；维护者手动 force_check 强制复例外会更新或直接评论 /close 关闭
- GitHub Action：`.github/workflows/tdk-jsonld-check.yml`（每周一 03:30 UTC + workflow_dispatch 支持 `site`/`dims`/`dry_run`/`force_check`），产物 commit 回本仓库 `reports/jsonld/<YYYY-MM-DD>/` 与 `reports/tdk/<YYYY-MM-DD>/`；cron 仅在默认分支 main 生效

### 人工检查要点

- 查看页面源代码（非 DevTools 元素面板）确认 ld+json 为 SSG/SSR 输出
- AI 生成/脚本生成的取值是否与页面可见内容一致
- 占位符是否在发布前移除
- 面包屑名称是否与页面可见导航一致
- 使用 [Google Rich Results Test](https://search.google.com/test/rich-results) 与 [validator.schema.org](https://validator.schema.org/) 抽查核心页面
- 告警级问题（三件套/必填属性缺失清单、重复块、inLanguage 等）是否值得整改由人工按报告判断


---

## 工具与脚本 · JSON-LD维度

> 本维度**问题扫描脚本**（例行检查 + 提 issue）如下；项目侧如何落地注入 JSON-LD（VitePress hooks、nuxt-schema-org、skill 兜底注入/校验脚本、上线验收）见 [实现方式](实现方式.md)。
> 2026-10 重构：`check-jsonld.mjs`（采样扫描）与 `check-tdk-duplicate.mjs`（TDK 全量扫描）合并为 **`check-tdk-jsonld.mjs`**——按 sitemap 全量展开页面、每页只抓一次 HTML，两维度共用抓取；本维度用 `--dims=jsonld` 单独跑，也可 `--dims=tdk,jsonld`（默认）同跑。

### 相关脚本

| 脚本 | 路径 | 功能 | 使用方式 |
|------|------|------|----------|
| check-tdk-jsonld | checks/tdk-jsonld/check.mjs | TDK 重复 + JSON-LD 规范合并全量巡检：sitemap 展开（index 递归、newVersions 过滤）→ 逐页抓取 HTML（并发 `--conc`，失败页单列）→ TDK 判重/缺失 + JSON-LD 校验（JSON 语法、`@context` 为硬性；P0 三件套、Google 必填属性、重复块、面包屑项、headline ≤110、logo 形态、inLanguage、`@id` 覆盖率为告警；占位符检查 2026-10-26 起停用，误伤待正则重设计）；输出 `reports/jsonld/YYYY-MM-DD/report.md`（TDK 维度同跑时另写 `reports/tdk/.../report.md`），每项目给出 hardErrors/warnings/verdict；`--submit-issues` 时按查重结果向各项目 AtomGit 仓库提 issue（本维度前缀 `[GEO JSON-LD]`，完全版挂链） | `node checks/tdk-jsonld/check.mjs --dims=jsonld` |
| jsonld 分析库 | checks/lib/jsonld.mjs | 页面级分析器 `createJsonLdAnalyzer`（addPage 消费共用抓取的 HTML）与分级 `classifyJsonLd`；`checks/lib/crawl.mjs` 提供 sitemap 收集与并发抓取 | 供合并脚本使用 |
| atomgit 客户端 | checks/lib/atomgit.mjs | AtomGit API v5 轻量封装（列 issue/按前缀查重/建 issue/更新 issue PATCH/评论），零依赖基于全局 fetch；并含各维度共用的提单流程实现 `precheckExistingIssues`（查重）/`reconcileIssue`（新建·更新·评论 /close 写回） | 供 `--submit-issues` 模式使用 |

### 使用说明

```bash
# 检查所有项目（常规，不提单；两维度共用抓取）
node checks/tdk-jsonld/check.mjs

# 只跑 JSON-LD 维度
node checks/tdk-jsonld/check.mjs --dims=jsonld
# 或短命令
pnpm check:jsonld

# 检查单个项目 / 试跑截断
node checks/tdk-jsonld/check.mjs --dims=jsonld --site=openEuler-portal
node checks/tdk-jsonld/check.mjs --dims=jsonld --site=openEuler-portal --max=200 --conc=5

# 扫描并向各项目 AtomGit 仓库提 issue（本地无 ATOMGIT_TOKEN 时自动降级为只扫描打印正文）
ATOMGIT_TOKEN=xxx node checks/tdk-jsonld/check.mjs --dims=jsonld --submit-issues

# 试运行：扫描 + 打印 issue 正文，不创建 issue、不写完全版
node checks/tdk-jsonld/check.mjs --dims=jsonld --submit-issues --dry-run --site=HiFloat

# 强制执行（修复后立即复核：已有未关闭 issue 不再跳过，仍有问题更新原 issue，已无问题评论 /close）
node checks/tdk-jsonld/check.mjs --dims=jsonld --submit-issues --force --site=HiFloat
```

### check-tdk-jsonld（JSON-LD 维度）参数

#### CLI 参数

| 参数 | 缺省值 | 含义 |
|------|--------|------|
| `--dims=<d1,d2>` | `tdk,jsonld` | 本次执行的维度；仅含 `jsonld` 时只输出 JSON-LD 的 报告，TDK 维度产物不动 |
| `--site=<项目ID>` | 不传 = 全部项目 | 只检查指定 id 的项目（大小写不敏感）。注意：id 不存在时 `filterProjects` 回退为全量检查 |
| `--skip=<id1,id2>` | 不传 = 默认跳过 `openeuler-docs`、`opengauss-docs`、`mindspore-docs`（docs 大站页面量级大；与 TDK 维度共用同一清单）；传 `--force` 时默认清单整体失效（显式传入的 `--skip` 清单仍生效） | 跳过清单（逗号分隔，大小写不敏感）；被跳过项目只进报告记 ⏭️，不扫描、不提单。`--skip=` 传空 = 取消默认跳过，强制全查；`--force` 也绕过默认清单 |
| `--conc=N` | `10` | 逐页抓取 HTML 的并发数（两维度共用） |
| `--max=N` | 不截断 | 每项目页面全集截断为前 N 个（试跑用），截断情况写入 notes 与报告 |
| `--submit-issues` | 关闭 | 提 issue 模式：逐项目先查重（AtomGit 仓库标题前缀 `[GEO JSON-LD]` 的未关闭 issue）→ 命中且非 `--force` 则本维度不产出结论不提单（若另一维度未被拦截，共用抓取照常）；未命中则扫描，hardErrors ≥1 时写 `<ID>-full.md` 并提单；汇总 report.md 切换为"仅总览 + full 指针（含 issue 链接）"，不重复输出明细 |
| `--dry-run` | 关闭 | 仅配合 `--submit-issues` 有意义：不写 full、绝不提单，只把将要提交的 issue 标题与正文打印到控制台（汇总 照常输出） |
| `--force` | 关闭 | 仅配合 `--submit-issues` 有意义（对应 workflow 的 `force_check` 输入）：**强制执行**——查重命中已有未关闭 issue 时不再跳过，照常扫描：① 仍有硬性错误 → 就地 PATCH 更新原 issue 标题与正文（不新建，`updated`）；② 无硬性错误且本次为有效抓取（`fetched>0`）→ 对每个原未关闭 issue 评论 `/close` 自动关闭（`close-commented`）。dry-run/无 token 仅打印将执行的动作 |

#### 环境变量

| 变量 | 缺省 | 作用 |
|------|------|------|
| `ATOMGIT_TOKEN` | 未设置 | AtomGit 写操作凭证。未设置时所有项目 `canSubmit=false`：本地试跑只会扫描+打印正文，**不会提单**；提单模式查重失败时（无 token）也降级为仅扫描 |
| `GITHUB_REPOSITORY` | `opensourceways/daily-check-workflow` | issue 正文中完全版报告链接的仓库路径 |
| `GITHUB_REF_NAME` | `archive` | 链接中的分支名（GitHub Actions 运行时自动注入实际值） |

### 判定分级（错误/告警）

对齐 [规范](规范.md)；2026-10 全量化改造时的降级调整已标注：

- **硬性错误（触发提单）**：站点/sitemap 不可达（收集 0 页）、sitemap 页面全部抓取失败、整站无合法 JSON-LD 块、JSON 语法错误块、`@context` 异常（非 `https://schema.org`）；~~占位符取值（TODO/待填/占位等）~~——**2026-10-26 起停用**（`PLACEHOLDER_RE` 会误伤含 "todo/TBD" 的真实英文文案，代码注释保留、正则重设计后取消注释恢复）
- **告警（仅入报告不提单）**：~~P0 三件套缺项（Organization/WebSite/BreadcrumbList）~~（2026-10 自 P0 降级）、~~Google 必填属性缺失（如 TechArticle 的 headline/image/datePublished/author）~~（2026-10 自 P0 降级）、同页语义重复块、面包屑项缺 name/position、headline 超 110 字符、publisher/Organization logo 形态（缺失/裸字符串/相对 URL）、页面级节点缺 `inLanguage`、`@id` 覆盖率不足
- **informational**（只记数据）：`usesGraph`、`schemaTypes`（全站并集）、每页块数、`urlCount`/`fetched`/`failedCount`
- P0 三件套判定口径：全站并集——Organization/WebSite/BreadcrumbList 任一页面出现过即算存在（不要求同页/同块）

### check-tdk-jsonld（JSON-LD 维度）执行流程

```mermaid
flowchart TD
    S(["启动：读取 projects.config.json"]) --> FLT["filterProjects（--site）"]
    FLT --> LOOP{"取下一个项目"}
    LOOP -->|"ID 在 --skip 清单（默认跳过 3 个 docs 大站；--force 使默认清单失效）"| SKIP1["记 ⏭️ 跳过，不扫描"]
    LOOP -->|"不在 --skip 清单"| MODE{"--submit-issues?"}

    MODE -->|"否（常规模式）"| SCAN["共用抓取扫描（见下方图2）"]
    SCAN --> LOOP2["项目循环结束"]

    MODE -->|"是"| PRE["两维度各自查重（precheckExistingIssues）<br/>前缀 [GEO TDK Duplicate] / [GEO JSON-LD]"]
    PRE --> PR{"JSON-LD 维度查重结果"}
    PR -->|"存在未关闭同前缀 issue 且非 --force"| B1["本维度不提单<br/>（TDK 未被拦截时抓取仍执行，仅本维度不出结论）"]
    PR -->|"存在未关闭同前缀 issue 且 --force"| SCAN4["照常扫描<br/>existing 留给写回环节"]
    PR -->|"查询失败 且 有TOKEN"| SKIP2["本维度跳过（宁漏勿重）"]
    PR -->|"查询失败 且 无TOKEN，或 repo 解析失败"| SCAN2["扫描（canSubmit=false，不提单）"]
    PR -->|"无同前缀 issue 且 有TOKEN"| SCAN3["扫描"]
    SCAN2 --> HIT
    SCAN3 --> HIT
    SCAN4 --> HIT
    HIT{"hardErrors ≥1？<br/>（仅告警不提单）"}
    HIT -->|"否"| CL{"--force 且已有未关闭 issue<br/>且 fetched>0？"}
    CL -->|"是"| CLOSE["✅对每个原 issue POST 评论 /close"]
    CL -->|"否"| LOOP2
    HIT -->|"是"| DR{"--dry-run?"}
    DR -->|"是"| P1["打印标题+正文 ❌不写完全版 ❌不写回"]
    DR -->|"否"| BF["✅写 reports/jsonld/&lt;日期&gt;/&lt;ID&gt;-full.md（明细截断至上限）"]
    BF --> CS{"可写回？"}
    CS -->|"否"| P2["打印 issue 正文（等效 dry-run）"]
    CS -->|"是"| WB{"已有未关闭同前缀 issue？"}
    WB -->|"否"| ISSUE["✅POST 创建 AtomGit issue<br/>正文=简短版+指向 full 的链接+规范要点+处理说明"]
    WB -->|"是"| UPD["✅PATCH 就地更新原 issue"]
    B1 --> LOOP2
    SKIP1 --> LOOP2
    SKIP2 --> LOOP2
    P1 --> LOOP2
    P2 --> LOOP2
    ISSUE --> LOOP2
    UPD --> LOOP2
    CLOSE --> LOOP2
    LOOP2 --> STATS["✅写 reports/jsonld/<date>/ 报告<br/>（--dims 含 jsonld 才输出）"]
    STATS --> RPT["✅写 reports/jsonld/&lt;日期&gt;/report.md<br/>常规模式：总览+各项目明细（列表截断）<br/>提单模式：仅总览+full 指针清单"]
    RPT --> END(["结束（Action 将当日目录 commit 回本仓库）"])
```

单项目共用抓取内部（scanProject，两维度同跑时每页只发一次请求）：

```mermaid
flowchart TD
    A["collectUrls：GET sitemapUrl → parseSitemap<br/>index 时按 newVersions 过滤子 sitemap 并并发收集全部 &lt;loc&gt;<br/>去重 + 仅留 http(s) → 按 --max 截断"] -->|"sitemap 不可达/0 页"| E0["jsonld：硬性错误『无法检查』<br/>tdk：urlCount=0 报告记 ❌"]
    A --> B["并发 --conc 逐页 GET HTML<br/>（超时20s+重试2，UA geo-workflow-checker/1.0）"]
    B -->|"失败页"| X1["计入 failed 清单，不参与两维度判定"]
    B -->|"成功页"| X2["同一份 HTML 双维度消费：<br/>tdk：extractTitle/extractMeta 三字段<br/>jsonld：extractJsonLd 提取全部 application/ld+json 块"]
    X2 --> C1["jsonld 块级：JSON 语法（invalid）、@context（支持数组块）、<br/>同页语义重复块（序列化比对）"]
    C1 --> C2["节点级（@graph 展开）：@type 全站并集、@id 覆盖率、<br/>必填属性逐类型校验、（占位符递归扫描——2026-10-26 停用）<br/>面包屑项/headline/logo/inLanguage/FAQPage 嵌套检查"]
    C2 --> V["classifyJsonLd：硬性→hardErrors / 三件套、必填、结构→warnings<br/>verdict：❌ 有 hardErrors / ⚠️ 仅 warnings / ✅"]
```

> 触发提单条件 `hasAnyIssue` = hardErrors ≥1；三件套/必填/重复块/inLanguage/@id 覆盖率等告警不提单。抓取失败页面不计入判定（与 TDK 维度同口径）；某项目整站 0 个合法块（抓取成功但无任何 ld+json）属硬性错误。

### GitHub Action

- 编排：`.github/workflows/tdk-jsonld-check.yml`（原 json-ld-check.yml 与 tdk-duplicate-check.yml 已合并删除）
- 触发：每周一 03:30 UTC（北京时间 11:30）schedule + workflow_dispatch（inputs：`site`、`dims`（both/tdk/jsonld）、`dry_run`、`force_check`——勾选后透传 `--force` 强制执行，跳过查重拦截并写回原 issue）
- 运行：`node checks/tdk-jsonld/check.mjs --submit-issues`（默认双维度），env `ATOMGIT_TOKEN: ${{ secrets.ATOMGIT_TOKEN }}`
- 产物回写：`reports/jsonld/<YYYY-MM-DD>/` 与 `reports/tdk/<YYYY-MM-DD>/`（report.md 与各项目 full）由 Action commit 回本仓库，issue 内完全版报告链接据此解析
- JSON-LD 频率变化：原每日（06:00 UTC）采样 → 随 TDK 每周一全量；成本与 TDK 全量一致（共用抓取，不新增请求量）
- 注意：schedule cron 仅在默认分支（main）生效

### 输出

- 汇总报告：`reports/jsonld/YYYY-MM-DD/report.md`（按日期分目录；手动模式含明细但逐条清单截断至上限（默认 300 条/节），`--submit-issues` 模式仅含总览 + 指向各项目完全版文件的清单）
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）
- `--submit-issues` 模式额外输出（每项目，仅当发现硬性错误）：`reports/jsonld/<日期目录>/<ID>-full.md`（完全版：硬性问题清单与逐页明细在前——语法错误页/@context 异常，告警与明细在后——必填缺失分组计数表、结构推荐项、重复块（各列表截断至上限），只输出有问题的项；嵌入文本的 URL 结尾带空格防链接渲染吞字；issue 链接指向它，由 workflow 提交回仓库）

### 尚未自动化的检查

- 注入方式是否为 SSG/SSR（脚本抓静态 HTML 已隐含此判定，但客户端动态注入需人工查看源代码确认）
- 取值真实性（与页面可见内容一致、评分/价格/日期/作者无编造）
- 富媒体资格（Rich Results Test）与词汇合法性（validator.schema.org）抽查
- 面包屑名称与页面可见导航一致性（见 [检测方式](检测方式.md) 人工检查要点）
