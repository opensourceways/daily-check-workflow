# GEO Workflow

自动化检查脚本体系，对各社区 GEO 整改措施进行检测并输出统计。

## 快速开始

仓库根即 Node 项目根（package.json 在根目录，检查脚本零依赖，无需安装）：

```bash
node scripts/checks/run-all.mjs          # 一键检查全部措施
node scripts/checks/check-sitemap.mjs    # 单独检查 sitemap
node scripts/checks/check-sitemap.mjs --site=openEuler-portal  # 检查单个项目
# 或使用根 package.json 短命令：pnpm run check:robots / check:tdk-dup / check:llms ...
```

## 脚本一览

| 脚本 | 措施 | 输出文件 |
|------|------|----------|
| check-robots.mjs | robots.txt | scripts/stats/robots-stats.json |
| check-llms-txt.mjs | llms.txt 规范检查（结构/描述覆盖率/llms-full/发现头/robots 联动/抽样链接；`--submit-issues` 支持提单，前缀 `[GEO llms.txt]`，brief/full 双报告） | scheduled-reports/llms/`<date>`/ + scripts/stats/llms-txt-stats.json |
| check-sitemap.mjs | sitemap 快速统计（旧版轻量） | scripts/stats/sitemap-stats.json |
| sitemap-spec-check.mjs | sitemap 属性规范检查（index 递归、newVersions/domainAlias 约定、xhtml:link 全集核实；`--submit-issues` 支持提单，前缀 `[GEO Sitemap]`） | scheduled-reports/sitemap/`<date>`/ + scripts/stats/sitemap-spec-stats.json |
| check-tdk.mjs | TDK | scripts/stats/tdk-stats.json |
| check-tdk-jsonld.mjs | **TDK 重复 + JSON-LD 规范合并全量检查**（2026-10 由 check-tdk-duplicate.mjs 与 check-jsonld.mjs 合并：sitemap 全量展开页面 URL，每页只抓一次 HTML 两维度共用，`--dims=tdk,jsonld` 可选维度；TDK=非空值分组判重+逐页缺失；JSON-LD=硬性（语法/@context/整站无合法块/站点不可达；占位符停用中）+告警（P0 三件套与 Google 必填属性——2026-10 降级、重复块、结构推荐项、@id 覆盖率）；`--submit-issues` 支持提单，是"检查+提 issue"流程的模板实现，两维度前缀/查重/双报告各自独立） | scheduled-reports/tdk/`<date>`/ + scheduled-reports/jsonld/`<date>`/ + scripts/stats/tdk-duplicate-stats.json + scripts/stats/jsonld-stats.json |
| check-a-tag.mjs | a 标签语义 | scripts/stats/a-tag-stats.json |
| check-tag-structure.mjs | 标签结构语义化 | scripts/stats/tag-structure-stats.json |
| check-image-alt.mjs | 图片 alt 语义 | scripts/stats/image-alt-stats.json |
| semantic-spec-check.mjs | HTML 语义化规范抽查（以 measures/10「检查细节」为核心 + 06/07/08 附加项；`--submit-issues` 支持提单，前缀 `[GEO HTML Semantic]`，brief/full 双报告） | scheduled-reports/semantic/`<date>`/ + scripts/stats/semantic-spec-stats.json |
| check-links.mjs | 失效链接（死链）检测：clone 各项目 AtomGit 镜像源码仓（浅克隆）→ 扫描源码文件提取 URL → 唯一去重后 HEAD/GET 并发探测；`--submit-issues` 支持提单，前缀 `[GEO Link Check]`，brief/full 双报告（记录全部失效状态；提单口径仅 `links.issueStatuses`，默认仅 404） | scheduled-reports/links/`<date>`/ + scripts/stats/link-stats.json |
| check-repo-changes.mjs | **构建产物内容指纹增量检测**（incrementalCheck 项目，见「构建产物内容指纹增量检测」节）：上游 tip 检测（ls-remote，增量秒级）→ 有新提交即本机构建 → dist 全部 HTML 的 `<main>` 文本 MD5（worker_threads 并发）→ 与 `baselines/html-md5` 基线比对 → added/changed/removed 增量页面；本轮不提单 | baselines/html-md5/`<id>`.json（进 git，Action 回写）+ scripts/stats/repo-changes-stats.json + scripts/stats/repo-changes-state.json |
| collect-ai-responses.mjs | **AI 平台问答采集**（纯数据采集，不提 issue；问题集见 question-sets/）：对自定义问题集在 deepseek/豆包/千问做"平台 API + tavily 联网搜索"问答（lib/ai-platforms.mjs，OpenAI 兼容 + web_search function calling，最多 3 轮 + 强制作答，`[n]` 标注提取引用）；平台 lane 并行、题内顺序、同日断点续采；缺凭据平台跳过、认证失败跳过该平台剩余题 | scheduled-reports/ai-responses/`<date>`/（report.md + responses/`<问题集>`.json，GEO-Assessment responses.json 兼容）+ scripts/stats/ai-responses-stats.json |
| fetch-prs.mjs | 各仓库 issue/PR 汇总 | scripts/stats/pr-summary.json |
| collect-issues-dashboard.mjs | GEO issue 看板采集：拉取各项目 AtomGit 仓库未关闭 `[GEO *]` issue 及关联 PR 状态，全量重生成看板（已关闭/移除的 issue 自动从记录去掉）；由 issues-dashboard.yml 每日执行；`--site=ID` 单项目模式保留其余分区 | dashboard/issues-dashboard.md + scripts/stats/issues-dashboard.json |
| collect-developer-issues.mjs | **开发者 issue 闭环看板采集**（与 GEO 看板相互独立，面向全部 issue）：按 scripts/config/services.json 的服务/责任人清单拉取统计窗口内创建的全部 issue（github.com 仓库走 GitHub API，gitcode/gitee/atomgit 仓库走 AtomGit 同名镜像），计算闭环率 / 首次响应 / 闭环时长三项 SLA 并按责任人聚合全量重生成看板；由 developer-issues-dashboard.yml 定时执行（默认每 12 小时）；`--since=YYYY-MM-DD` / `--developer=姓名` / `--service=id` 过滤 | dashboard/developer-issues-dashboard.md + scripts/stats/developer-issues.json |
| run-all.mjs | 一键执行全部检查 | scripts/stats/run-all-summary.json |

## 目录结构

```
（仓库根，Node 项目根：package.json / pnpm-lock.yaml / projects.config.json）
└── scripts/
    ├── config/          # 检查规则与看板配置（check-rules.json / issue-sla.json / services.json / developers.json）
    ├── lib/             # 公共库
    │   ├── config.mjs   # 读取 projects.config.json
    │   ├── http.mjs     # fetch 封装
    │   ├── crawl.mjs    # sitemap 全量 URL 收集 + 并发逐页抓取（check-tdk-jsonld 共用）
    │   ├── sitemap.mjs  # sitemap XML 解析
    │   ├── robots.mjs   # robots.txt 解析
    │   ├── html.mjs     # HTML 解析工具（title/meta/ld+json/links/imgs）
    │   ├── jsonld.mjs   # JSON-LD 页面级分析器与硬性/告警分级（check-tdk-jsonld 的 jsonld 维度）
    │   ├── gitcode.mjs  # GitCode/AtomGit API
    │   ├── github.mjs   # GitHub REST API（issue 列表/评论，开发者 issue 闭环看板用）
    │   ├── atomgit.mjs  # AtomGit API v5 + 提单流程公共实现（查重 precheckExistingIssues——默认命中即整项跳过，可选 scanOnExisting 改为"仍扫描归档、仅拦写回"；新建/更新/评论 /close 写回 reconcileIssue，供 --submit-issues/--force 模式）
    │   ├── link-scan.mjs # 死链检测支撑库：clone 源码仓（AtomGit 镜像，浅克隆+重试）→ 源码 URL 提取/清洗/变量过滤 → HEAD/GET 并发探测（check-links 用）
    │   ├── prepare-repo.sh # 项目源码仓本机同步（incrementalCheck 项目本机构建分析的前置，见「项目源码仓本机同步」节）
    │   └── report.mjs   # 统计输出
    │   └── ai-platforms.mjs # AI 平台问答引擎（deepseek/豆包/千问 OpenAI 兼容 API + tavily function calling，collect-ai-responses 用）
    ├── checks/          # 检查脚本
    ├── pr-gate-checks/  # PR 门禁静态文件检查（自包含，可复制到待检项目根运行）
    ├── stats/           # 输出目录（JSON）
    ├── pr-summary.md    # PR 汇总
    └── README.md
```

仓库根另有：

```
scheduled-reports/   # 定时 Action 自动执行产物（各维度扫描报告），目录结构 scheduled-reports/<维度>/<YYYY-MM-DD>/
baselines/html-md5/  # check-repo-changes 的各项目页面内容指纹基线（脚本生成物，进 git，Action 回写，勿手改）
manual-review/       # 人工核查记录与复盘（issues/ 下为接入自动目录前的历史自动报告，保留原位）
```

## 维度检查 + 提 issue 流程（模板）

例行"检查→生成简短/完全双报告→提 issue 到各项目 AtomGit 仓库（未关闭 issue 存在则跳过扫描+提单）"的流程以 **TDK 重复维度**为模板实现（自动产物统一写入 `../scheduled-reports/<维度>/<日期>/`）；查重与写回逻辑收敛在 `scripts/lib/atomgit.mjs` 的 `precheckExistingIssues`（扫描前）+ `reconcileIssue`（扫描后按结果新建/更新/评论 `/close`），各维度脚本共用：

- 脚本：`scripts/checks/check-tdk-jsonld.mjs`（`--dims=tdk,jsonld` / `--submit-issues` / `--dry-run` / `--force`）
- API：`scripts/lib/atomgit.mjs`（owner/repo 由 projects.config.json 的 gitcode URL 解析）
- Action：`../.github/workflows/tdk-jsonld-check.yml`（定时 + 手动 dispatch，报告 commit 回本仓库）
- **强制执行（`--force` / dispatch 输入 `force_check`）**：默认"已有未关闭同前缀 issue 即跳过扫描"避免重复提单；勾选 force_check 时不再被该查重拦截——照常检查，若该项目仍有本维度问题则就地 PATCH 更新原未关闭 issue 的内容（而非新建），若检查表明问题已消除（且本次为有效抓取复检）则在原 issue 内评论 `/close` 关闭。用于修复后想立即复核、更新或关闭存量 issue。dry-run / 无 token 时只打印将执行的动作、绝不写回

已接入该流程的维度：

- **TDK 重复**（模板）：`scripts/checks/check-tdk-jsonld.mjs --dims=tdk` + `../.github/workflows/tdk-jsonld-check.yml`，前缀 `[GEO TDK Duplicate]`
- **Sitemap 属性规范**：`scripts/checks/sitemap-spec-check.mjs` + `../.github/workflows/sitemap-spec-check.yml`（每日 04:30 UTC），前缀 `[GEO Sitemap]`
- **robots.txt 规范**：`scripts/checks/check-robots.mjs` + `../.github/workflows/robots-txt-check.yml`（每日 04:00 UTC），前缀 `[GEO Robots.txt]`；因单项目报告很短，**不做简短/完全双报告**，issue 正文直接嵌入完整明细（当日汇总报告仍入库并在 issue 尾部附链接）；触发提单=硬性错误（告警与 robotsUrl 未配置不提单）
- **HTML 语义化**：`scripts/checks/semantic-spec-check.mjs` + `../.github/workflows/html-semantic-check.yml`（每周三 05:30 UTC），前缀 `[GEO HTML Semantic]`；按 measures/10「检查细节」抽样页面检查（门户=首页+sitemap 抽 4 栏目页，文档=/zh/、/en/ 首页，默认跳过 MindSpore-docs）；触发提单=存在 error 级问题（仅 warn 不提）；"多个同时可见的 header/footer/main"存在 class 控制显隐的已知误报场景，issue 正文已附复核说明
- **llms.txt 规范**：`scripts/checks/check-llms-txt.mjs` + `../.github/workflows/llms-txt-check.yml`（每日 05:00 UTC），前缀 `[GEO llms.txt]`；触发提单=P0 级硬性错误（P1/P2 计告警不提单；robots LLM-Policy 联动缺失仅告警，提单归 robots.txt 维度，避免同根因跨维度重复提单）；llmsUrl 未配置的项目记 ❌ 但不查重、不提单
- **JSON-LD 规范**：`scripts/checks/check-tdk-jsonld.mjs --dims=jsonld` + `../.github/workflows/tdk-jsonld-check.yml`（每周一 03:30 UTC，与 TDK 重复共用同一份抓取；原每日 06:00 采样制已废除），前缀 `[GEO JSON-LD]`；按 sitemap 全量页面检查（默认跳过 docs 大站，`--skip=` 传空或 `--force` 全查）；触发提单=硬性错误（语法/@context/整站无合法块/站点不可达；占位符检查 2026-10-26 起停用——正则误伤真实英文文案，待收窄恢复）；P0 三件套与 Google 必填属性自 2026-10 起降为告警（连同重复块、面包屑项、inLanguage、@id 覆盖率），不提单
- **失效链接（死链）**：`scripts/checks/check-links.mjs` + `../.github/workflows/link-check.yml`（每周一 06:30 UTC，重成本维度错峰），前缀 `[GEO Link Check]`；数据源与其他维度不同——**clone 源码仓扫描源码**（repo 的 AtomGit 同名镜像 + `linkScan.branch` 浅克隆；gitcode 匿名 git 传输 401 不可用），提取 URL（markdown/href/src/裸链接，变量拼接、图片、API 目录跳过）后唯一去重探测；仅对 projects.config.json 中配置了 `linkScan` 的项目（4 个 portal）扫描，clone 失败只记报告不提单；**报告口径 = 全部失效状态（401/403/418、网络错误等），触发提单 = 存在提单口径内（`links.issueStatuses`，默认仅 404）的失效链接**；探测与提单参数（并发/超时/抖动/提单状态清单）在 config/check-rules.json 的 `links` 段；**查重口径与其他维度不同（2026-11 起）——已有未关闭 issue 的项目照常扫描并归档报告，但零写回**（`precheckExistingIssues` 传 `scanOnExisting`：不 block 扫描，只拦提单/更新/评论 /close，写回留给 `--force`）

其他维度接入时照此模式复制（直接复用 lib 的 `precheckExistingIssues`+`reconcileIssue`，即自带查重跳过与 `--force` 强制执行写回）；细则约定（前缀查重、双报告、汇总去重、链接分支、强制执行更新/关闭、验证 checklist）见 skill `daily-check-dim-flow`（~/.config/opencode/skills/）。注意：cron 定时只在默认分支（main）生效，archive 分支合入 main 前用 workflow_dispatch 验证。

## PR 门禁检查（pr-gate-checks/）

与定时检查（抓线上 + 提 issue）互补的一套**本地静态文件**检查：门禁步骤将 `scripts/pr-gate-checks/` 连同 `projects.config.json` 复制到待检项目根，执行 `node pr-gate-checks/check-robots.mjs`；用项目根 `package.json` 的 `name` 匹配 `repoInfo.packageName` 确定待检项目，再按 `repoInfo` 登记的路径检查（robots.txt 位于 `${repoInfo.publicDir}/robots.txt`）。只读本地文件、不联网、不提单，硬性错误退出码 1 拦截 PR；packageName 未登记（项目未接入）时跳过放行（退出码 0）。已接入：robots.txt 字段合规（check-robots.mjs）、最新提交新增页面的 TDK / JSON-LD 配置（check-new-page-tdk.mjs，按 `pageEntryPattern` 正则筛新增页面、可用 `pageExcludePattern` 排除 nuxt 动态路由页等静态判定不了的文件，两维度各自判定：归档 `tdkArchiveDir`/`jsonldArchiveDir` 或源码 frontmatter / useSeoMeta/useHead 任一满足即通过）。公共管道在 `gate-utils.mjs`，细则见目录内 README。

## 配置

项目信息统一在 `../projects.config.json` 中维护，脚本自动读取。
新增项目只需修改该配置文件，无需改动脚本。

## 项目源码仓本机同步（scripts/lib/prepare-repo.sh）

供需要**在本机构建项目并分析构建结果**的维度使用（`incrementalCheck` 项目，如 openGauss-portal）：把项目源码仓持久缓存到 `/tmp/.cache/geo-bot/projects/<项目id>/`（可用环境变量 `DAILY_CHECK_REPOS` 覆盖根目录）。

```bash
bash scripts/lib/prepare-repo.sh                  # 同步全部 incrementalCheck 项目（默认）
bash scripts/lib/prepare-repo.sh openGauss-portal # 指定项目（可多个，id 大小写不敏感）
bash scripts/lib/prepare-repo.sh --all            # 全部已登记项目
bash scripts/lib/prepare-repo.sh --print-plan     # 只打印计划不执行：id<TAB>镜像URL<TAB>branch（供脚本机器调用；--print-dest-root 打印缓存根）
```

- 本机不存在 → **blobless clone**（`--filter=blob:none`，只拉元数据、blob 按需取；区别于 link-scan 的一次性临时浅克隆——持久缓存不能带 `--depth`，否则后续增量 fetch 历史不可用）；已存在 → 目标分支增量 `fetch --filter=blob:none` → 未提交改动全部丢弃 → `checkout -f -B <branch> origin/<branch>` 强制对齐远端 tip（**不用 pull**：rebase/merge 会按需拉 blob，检测新提交无需内容成本；2026-12-02 由 pull --rebase 改造）。
- 目标分支 = 项目顶层 `branch` 字段（openGauss-portal 已配 `v2`），未配置取远端默认分支。
- 仓库地址唯一数据源为 `../projects.config.json` 的 `repo`，按 owner/repo 统一改写为 AtomGit 同名镜像（gitcode 匿名 git 传输 401，与 `lib/link-scan.mjs` 同口径）；全程 `GIT_LFS_SKIP_SMUDGE=1` 跳过 LFS smudge（镜像仓 LFS 对象拉不到；确需真实 LFS 文件时在仓内自行 `git lfs pull`）。
- 单项目失败不中断其余，末尾汇总；退出码 0=全部成功 / 1=有失败 / 2=id 未登记等配置问题。

## 构建产物内容指纹增量检测（check-repo-changes.mjs）

`incrementalCheck` 项目的**变更驱动增量检查调度**：上游一有新提交即构建，对构建产物每个 HTML 取 `<main>` 纯文本 MD5 指纹，与上一次构建的指纹基线比对，得出 **added / changed / removed** 增量页面集合——后续只对这批页面跑现有维度的页面级检查（对象是本机构建产物，与线上部署时序解耦）。2026-12-03 重构：弃用旧版"git 改动文件 × `.geo` dump deps 图反查"——产物即真值（文件改动未必改变渲染结果、deps 漏报直接变成不可见），且框架无关、无 v8 格式与构建端 node 版本耦合、不依赖站方 dump 插件质量。

```bash
node scripts/checks/check-repo-changes.mjs                 # 全部 incrementalCheck 项目
node scripts/checks/check-repo-changes.mjs --site=HiFloat  # 单项目
node scripts/checks/check-repo-changes.mjs --no-build      # 只同步+新提交检测（不构建、不推进 head）
node scripts/checks/check-repo-changes.mjs --force-build   # 无新提交也构建重算（调试/重建基线）
node scripts/checks/check-repo-changes.mjs --skip-build    # 不构建，直接对盘上现有 dist 算指纹比对（首轮基线引导/调试，不推进 head）
node scripts/checks/check-repo-changes.mjs --conc=8        # 指纹 worker 数（默认 4）
node scripts/checks/check-repo-changes.mjs --checks=tdk,jsonld --max-checks=200  # 选维度/增量页检查上限
node scripts/checks/check-repo-changes.mjs --submit-issues [--dry-run]  # 按台账滚动写回 issue（本地无 token 天然只打印；--skip-build 轮绝不写回）
```

- **检测**（轻量，AtomGit 实测）：`ls-remote` 远端 tip vs `refs/remotes/origin/<branch>`，一致且与 state.head 齐平 → `no-change` 零成本结束（不触碰工作区）；不一致 → 构建。未克隆过 → 首克隆后按「存在最新提交」处理。
- **构建**：工作区对齐复用 prepare-repo.sh（fetch+checkout，未提交改动全部丢弃；config repo 与缓存 origin 不一致时自动 set-url 换源，2026-12-10 加）→ `installCmd`（缺省按 lockfile 推断；CI 环境下 pnpm install 默认 `--frozen-lockfile`，lockfile 与生效 overrides/settings 不一致会**秒失败**且与 node_modules 是否已装无关——如 MindSpore 仓 overrides 迁移到 pnpm-workspace.yaml 不完整，pnpm 12 忽略 package.json `pnpm` 字段而 lockfile 记 5 条，故现配 `corepack pnpm@10.12.1 install` 钉到读 package.json overrides 的大版本；`buildCmd` 同钉该版本——pnpm 12 在 run 脚本前也做 deps/lockfile 同步校验，裸 `pnpm --filter ... generate` 同样被拦）→ `buildCmd`（openGauss 现配 `vitepress build app`，Nuxt 现配 `pnpm generate`；⚠️ openGauss 自带 build 含 `git fetch --unshallow`，blobless 完整仓上 exit 128 必须绕开，最终口径待与站方核对）。
- **指纹**：`lib/page-hash.mjs` 遍历 distDir 全部 HTML → MD5 payload = **检查维度输入面的全集**（`lib/html.mjs`）：main 正文文本（无 main 全文兜底并计 `noMain`）+ title/description/keywords 值 + ld+json 块原文 + a 标签签名（href/rel/target/文案）+ img 签名（src/alt）+ h1-h6 计数，实体不解码（同模板写法跨构建恒定）。⚠️ 扩展契约：**新增单页检查维度必须同步扩 payload**，否则该维度变更对增量集不可见（title 移除、加无 alt 图、多 h1 均属"正文文本不变但检查结果变"，已实测三类注入全命中）；整页 HTML 不入 payload（chunk 哈希名等构建噪声会全页假差异）。**worker_threads 轮转分片并发**（`--conc` 默认 4，页面数 ≤240 或 conc=1 自动内联）。路由 key = 产物相对路径 `index.html` 归一（`/zh/foo/`，对齐 sitemap URL）；`foo.html` 与 `foo/index.html` 并存计 `dupRoutes` 供核对。实测 openGauss 1346 页 4 worker ~380ms、复跑 ~140-200ms，同 dist 零假差异。
- **基线**：`baselines/html-md5/<项目id>.json` **进 git**（与 dashboard 产物同范式：脚本生成、Action commit 回写、勿手改）；每页记 `{md5, firstSeen, lastChanged, commit}`，pages 按路由排序保证 diff 稳定；removed 页面从基线剔除（历史靠 git log 追溯）。首轮无基线 → `baseline-init` 全量落盘、不计增量清单（避免全页 added 噪声）。runner /tmp 缓存被清只影响重建成本，不影响基线正确性（构建确定性）。
- **状态与重试**：`scripts/stats/repo-changes-state.json` 记各项目 `head`，**构建+指纹+基线写回全部成功才推进**；任一步失败 head 不动 → 下次自动按「有提交待处理」重试；`--no-build`/`--skip-build` 不推进 head。
- **增量页单页检查（已接）**：`runPageChecks` 对 added+changed 页读 dist HTML，跑 `lib/page-checks.mjs` 的现有维度口径单页投影——tdk 逐页缺失（title/description 缺=error、keywords=warn，对齐 check-tdk-jsonld 缺失判定）、jsonld 单页（语法/@context=error，无块/重复块/Google 必填/结构推荐=warn，复用 `createJsonLdAnalyzer` 单页实例）、a-tag / image-alt / structure（告警级，`BAD_LINK_TEXT`/`BAD_ALT` 清单收敛在 page-checks.mjs，check-a-tag / check-image-alt 轻量脚本反向引用）；`--checks=` 选维（传空关闭）、`--max-checks=` 增量页上限（默认 500，截断计数入 stats）。removed 集合仅计数输出（无产物页），供死链/重定向核对。
- **TDK 跨页判重（已接）**：判重分组基于**全量 dist 产物**（指纹阶段已顺带提取 title/description/keywords/canonical，零额外读取），实现收敛在 `lib/tdk-dup.mjs`——与 `[GEO TDK Duplicate]` 全量维度同一份代码（非空值分组、组内统一 canonical 豁免、项目 `tdkWhitelist` 命中页剔除）；title/description 重复=**error 入台账提单**、keywords=warn。增量页只携带自己命中的重复组（存量重复归全量维度），修复后下轮该页复检无重复即销账。UBMC 实测：16+1 组重复中仅新注入的 `/zh/brand/` 入台账，还原后自动销账。
- **提单（已定口径，`--submit-issues`）**：双前缀 `[GEO Incremental TDK]` / `[GEO Incremental JSON-LD]`（**查重键，不可再变更**），每项目每维度最多挂 1 个 open issue。机制为**问题台账 + 滚动更新**（区别于其他维度"有 open 即跳过扫描"）：台账 `baselines/incremental-issues/<id>.json` 进 git，增量页 error（tdk 缺失/跨页重复、jsonld 语法/@context）入/销账（页复检干净即销账；**removed 页（产物中消失）直接销账**——页面本体已移除即问题不复存在，路由回归仍 error 会重新入账；dist 不可读页不动）；`reconcileIssue` 按台账状态新建（created）/ 就地更新正文（updated，全量台账视图）/ 台账清空评论 `/close`（verifiedClean=本轮构建+检查正常完成才允许得出可关结论；提单调用点即成功路径，勿改回依赖 `rec.status`——历史 bug，2026-12-10 fork 真验暴露）；`--dry-run` 只打印；同前缀多个 open 只更新第一个（reconcileIssue 内置）。告警级（Google 必填、keywords 重复、a-tag/image-alt/structure 类）**只入 stats 与汇总报告，不入台账不提单**。提单模式下当日汇总 `scheduled-reports/incremental/<date>/report.md` 由 Action 回写（单一版例外：正文直接嵌台账明细，同 robots 维度）。
- **本轮边界（下轮实现）**：不适用增量语义的检查仍归原维度全量扫描（sitemap/robots/llms 站点级维度）。
- 定时：`.github/workflows/repo-changes-check.yml`（每日 07:00 UTC，**self-hosted `portal-x86`**——持久缓存与构建成本所决定，是首个用 self-hosted 的维度；`permissions: contents: write` 回写 baselines；dispatch 输入 `site`/`force_build`/`no_build`）。不进 run-all。

开发者 issue 闭环看板另有三份配置（均在 `config/` 下）：

- `config/services.json`：服务清单（服务名 / 责任人 / 仓库，源自 项目信息.xlsx；同仓库多处登记已合并）
- `config/developers.json`：责任人 → github / atomgit 平台账号映射（看板展示 @账号 + 首次响应归因；留空降级为任意非创建者评论）
- `config/issue-sla.json`：统计窗口起始日（since，北京时间当日 00:00）与 SLA 阈值（闭环率 ≥80% / 首次响应 ≤24h / 闭环 ≤120h）

## 看板

```bash
node dashboard/generate-dashboard.mjs   # 从 stats 汇聚生成看板
```

## 开发者 issue 闭环看板

与 GEO Issue 看板（仅 `[GEO *]` 前缀）相互独立：面向**全部 issue** 的开发者闭环考核，统计统计窗口内创建的 issue，按责任人（config/services.json 的 owners，多责任人服务计入每位）聚合三项 SLA：

- **闭环率**：已闭环 / 窗口内总数，目标 ≥80%
- **首次响应**：机器人账号排除后，责任人平台账号已配置时仅统计责任人账号的首条回复（归因模式，其自建 issue 上的本人操作评论如 /accept 也计为响应），未配置降级为任意非创建者评论；目标 ≤24h
- **闭环时长**：创建 → 闭环（AtomGit finished_at / GitHub closed_at），目标 ≤120h

采集平台：github.com 仓库走 GitHub API（`GITHUB_TOKEN`，Action 经 repo secret `HSJ_GITHUB_TOKEN` 注入；opensourceways 私有仓需该 PAT 有组织读权限，未配置时这些仓标采集失败）；gitcode / gitee / atomgit 仓库统一按 AtomGit 同 owner/repo 镜像采集（`ATOMGIT_TOKEN`，Action 经 repo secret `HSJ_ATOMGIT_TOKEN` 注入，私有仓必需；AtomGit 404 = 源仓库无镜像，看板标采集失败）。

```bash
node scripts/checks/collect-developer-issues.mjs                     # 全量采集并生成看板
node scripts/checks/collect-developer-issues.mjs --since=2026-10-20   # 临时覆盖窗口起点
node scripts/checks/collect-developer-issues.mjs --developer=刘勇      # 只采集某责任人名下服务
node scripts/checks/collect-developer-issues.mjs --service=atomgit/openeuler/openEuler-portal  # 单服务调试
```

Action：`../.github/workflows/developer-issues-dashboard.yml`（默认每 12 小时，北京时间 08:00 / 20:00；调整频率只改 cron 一行，文件内有示例注释；也可 workflow_dispatch 手动触发并临时指定 since）。
