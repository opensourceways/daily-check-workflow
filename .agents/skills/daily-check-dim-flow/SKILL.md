---
name: daily-check-dim-flow
description: 为 daily-check-workflow 仓库的某个维度（tdk/sitemap/robots.txt/json-ld/llms.txt 等）接入"例行检查 + 提 issue 到各项目 AtomGit 仓库"的 GitHub Actions 流程。当要求新接入/重构某维度的自动检查、定时提 issue、生成报告（完全版挂链或单一版）、防重复提单时使用。TDK 重复维度是模板实现，照搬到其他维度。
---

# daily-check-workflow：维度检查 + 提 issue 流程接入

仓库：`opensourceways/daily-check-workflow`（本地路径因机器而异，仓库根即 Node 项目根）。定时 cron 在 `main`（默认分支）上生效。所有路径以仓库根为基准。

2026-12 布局重构后目录按功能块划分：`specs/`（规范+实现+对外 skill）、`checks/`（脚本+lib+config+pr-gate）、`dashboards/`、`reports/`、`baselines/`、`question-sets/`、`tools/`、`docs/`。**stats JSON 已整体移除，报告 md 是唯一留存产物**（细节见根 README 与 `docs/restructure-project-layout.md` 决策记录）。

## 仓库结构

- `projects.config.json`：项目清单。关键字段：`id`、`name`、`repo`（gitcode URL，可解析出 AtomGit owner/repo）、`domain/domainAlias`、`sitemapUrl/sitemapAliasUrl`、`robotsUrl/robotsAliasUrl`（robots 维度：仅两者齐备的项目做主域/alias 一致性检查）、`llmsUrl`、`newVersions`（docs 站版本过滤）、`tdkWhitelist`（TDK 维度页面级跳过白名单：路径前缀（`/` 开头）或正则条目数组（正则测完整 URL 与 pathname 任一命中），与 CLI `--tdk-whitelist=` 取并集，命中页面不参与 TDK 判重/缺失，JSON-LD 不受影响；openEuler-portal 已配 `^/(?:zh|en)/(?:sig|blog|news)/[^/]+$`）、`linkScan`（失效链接维度：`branch`/`urlPrefix`/`excludeFiles`/`excludeDomains`/`excludeUrls`，仅配置的 4 个 portal 项目扫描）。
- `checks/lib/`：`config.mjs`（loadProjects/filterProjects）、`http.mjs`（fetchText）、`sitemap.mjs`（parseSitemap，含 index 子 sitemap）、`html.mjs`（extractTitle/extractMeta，引号感知；`extractMainText`/`htmlToText` 正文文本化）、`robots.mjs`（parseRobots 分组 + 禁整站/路径格式/Content-Signal 比对）、`report.mjs`（`now()`——writeStats 已随 stats 体系移除）、`atomgit.mjs`（API 客户端 + parseOwnerRepo + 提单公共实现）、`link-scan.mjs`（死链检测支撑：clone 源码仓 + URL 提取/清洗/变量过滤 + HEAD/GET 并发探测，broken-link 专用）、`page-hash.mjs`+`page-hash-worker.mjs`（dist 全部 HTML 内容指纹——payload=正文+TDK+ld+json+a/img/heading 签名，worker_threads 分片并发；title/desc/kw/canonical 随结果带出供判重，repo-changes 专用）、`page-checks.mjs`（现有维度单页投影检查器 + BAD 清单单一来源）、`tdk-dup.mjs`（TDK 跨页判重口径唯一实现，tdk-jsonld 与 repo-changes 共用）、`prune-reports.mjs`（reports 按 open issue 引用清理，见"报告保留"节）。
- `checks/config/check-rules.json`：可调规则（含 `robots.contentSignalExpected` 期望值、`links` 死链探测参数 `workers/timeoutSeconds/delaySeconds`；改规范口径只改这里，勿改脚本）。同目录还有 `issue-sla.json`/`services.json`/`developers.json`/`issue-routing.json`（看板类配置）。
- `checks/<dim>/check.mjs` + `checks/<dim>/README.md`：每维度一个目录，README 即该维度的"检测方式 + 工具与脚本"合一文档（`## 参数` 表与 `## 执行流程` mermaid）。根 `package.json` 加 `check:<x>` 短命令。仅单维度使用的脚本随维度存放、不进 lib——如 `checks/repo-changes/prepare-repo.mjs`（incrementalCheck 源码仓持久缓存同步：blobless clone / 目标分支增量 fetch + 强对齐 origin，缓存根 `/tmp/.cache/geo-bot/projects/`，CLI `--print-plan`/`--print-dest-root`，check.mjs 直接 import `destRoot/resolvePlan/syncProject`）。
- `specs/NN-<dim>/`：对外规范 `specification.md` + 可选 `implementation.md`（项目侧实现指引）+ 可选 `skills/<skill>/`（整改 agent）——**本目录接替原 specifications 分支，供外部项目 sparse-checkout 克隆，单一来源维护**。新增面向站方的维度规范复制 `specs/_template/`；纯工程/采集维度（如 broken-link/repo-changes/ai-responses）无站方规范，**不在 specs 建目录**，口径以 `checks/<dim>/README.md` 为准。
- `docs/progress/NN-<dim>/`：`进展.md`、`各项目差异点.md`（人工跟踪，不在 specs 也不在 checks）。
- `question-sets/`：AI 平台问答采集维度（`checks/ai-responses/collect.mjs`）的自定义问题集（按项目分组、进 git、人工维护；格式见 question-sets/README.md）。
- 产物：`reports/<dim>/<YYYY-MM-DD>/`（给人看的 md 报告，按日期分目录、目录内文件名不带维度/日期前缀，进 git，由 Action 回写；清理由 `reports-retention.yml` 按引用驱动每日执行）、控制台日志。stats JSON 已移除，报告明细超出展示上限部分仅计数。
- `baselines/`：repo-changes 维度的脚本生成物（`html-md5/` 指纹基线 + `incremental-issues/` 问题台账），进 git、Action 回写，勿手编。

## 已接入的定时维度（前缀/cron 勿与既有的撞车）

| 维度 | 脚本 | workflow | 前缀 | cron (UTC) | 报告形态 |
|------|------|----------|------|------------|----------|
| TDK 重复（模板） | checks/tdk-jsonld/check.mjs --dims=tdk | tdk-jsonld-check.yml（与 JSON-LD 共用抓取） | `[GEO TDK Duplicate]` | 周一 03:30 | 完全版 `<ID>-full.md` |
| robots.txt 规范 | checks/robots-txt/check.mjs | robots-txt-check.yml | `[GEO Robots.txt]` | 每日 04:00 | **单一版正文**（无独立 full 文件） |
| Sitemap 属性规范 | checks/sitemap/check.mjs | sitemap-spec-check.yml | `[GEO Sitemap]` | 每日 04:30 | 完全版 `<ID>-full.md` |
| llms.txt 规范 | checks/llms-txt/check.mjs | llms-txt-check.yml | `[GEO llms.txt]` | 每日 05:00 | 完全版 `<ID>-full.md` |
| HTML 语义（a标签/结构/alt） | checks/html-semantic/check.mjs | html-semantic-check.yml | `[GEO HTML Semantic]` | 周三 05:30 | 完全版 `<ID>-full.md` |
| JSON-LD 规范 | checks/tdk-jsonld/check.mjs --dims=jsonld | tdk-jsonld-check.yml（与 TDK 合并执行） | `[GEO JSON-LD]` | 周一 03:30 | 完全版 `<ID>-full.md` |
| Issue 看板（非检查维度，只读汇总不提单） | dashboards/collect-issues.mjs | issues-dashboard.yml | 采集所有 `[GEO *]` 前缀 | 每日 06:00 | dashboards/issues-dashboard.md（每次全量重生成，已关闭的自动移除） |
| 失效链接（死链） | checks/broken-link/check.mjs | link-check.yml | `[GEO Link Check]` | 周一 06:30 | 完全版 `<ID>-full.md` |
| 构建产物内容指纹增量检测（非独立检查口径，2026-12-03 由 deps 图反查重构；12-04 接单页检查；12-07 接台账提单） | checks/repo-changes/check.mjs | repo-changes-check.yml（**self-hosted `portal-x86`**，本机构建+回写 `baselines/` 与 reports/incremental） | `[GEO Incremental TDK]`、`[GEO Incremental JSON-LD]`（滚动台账单，open **不**拦截扫描——区别于模板"有 open 即跳过"） | 每日 07:00 | 单一版正文嵌台账 + 汇总 report.md |
| AI 平台问答采集（**非合规检查，纯数据采集不提单**；2026-12-24 接入：question-sets 自定义问题集 × deepseek/豆包/千问"API+tavily"问答；凭据 secrets `TAVILY_API_KEY`/`DEEPSEEK_API_KEY`/`DOUBAO_API_KEY`/`QWEN_API_KEY`，本地可仓库根 `.env`） | checks/ai-responses/collect.mjs | ai-responses-check.yml | 不提单 | 每日 08:30 | 单一汇总 report.md + `responses/<问题集>.json` |
| 开发者 Issue 闭环看板（非检查，SLA 采集） | dashboards/collect-developer-issues.mjs | developer-issues-dashboard.yml | 全量 issue | 每 12 小时 | dashboards/developer-issues-dashboard.md |

## 模板参考实现（TDK 重复维度）

- `checks/tdk-jsonld/check.mjs` —— 完整流程模板（2026-10 由 check-tdk-duplicate.mjs 与 check-jsonld.mjs 合并：sitemap 全量逐页抓取，`--dims=tdk,jsonld` 两维度共用同一份 HTML；查重/写回仍按维度独立。单维度分析器在 `checks/lib/jsonld.mjs`，共用抓取在 `checks/lib/crawl.mjs`；TDK 维度另有页面级跳过白名单，见上 projects.config 说明）
- `checks/lib/atomgit.mjs` —— AtomGit API 封装（全局 fetch，零依赖）+ 提单流程公共实现（`precheckExistingIssues` 查重 / `reconcileIssue` 新建·更新·/close 写回 / `closeIssueCommentBody`）
- `.github/workflows/tdk-jsonld-check.yml` —— Action 编排模板
- `checks/tdk-jsonld/README.md` —— 维度文档写法参照（检测方式与工具说明合一、参数表、mermaid 流程）
- `specs/05-tdk/specification.md`、`specs/04-json-ld/specification.md` —— 对外规范写法参照

## 检查脚本约定

1. CLI 参数（`process.argv` 手工解析，无依赖）：`--site=ID`、`--conc=10`、`--max=N`（试跑截断）、`--skip=a,b`（默认跳过清单，传空覆盖）、`--submit-issues`、`--dry-run`、`--force`（配 `--submit-issues` 时写回 issue，见"强制执行模式"；同时使默认跳过清单失效，显式 `--skip` 传入的除外）。轻量维度（如 robots，每项目仅 1~8 个 URL）可不实现 `--skip`/`--max`；未配置该维度关键字段（如 `robotsUrl`）的项目照常扫描记录但不查重、不提单。
2. 数据源 = 对项目 `sitemapUrl` 全量展开（index 递归；有 `newVersions` 的 docs 站只取匹配版本子 sitemap，约定见 checks/sitemap/check.mjs）后**逐页实时 fetch HTML**，不发仓库构建产物；robots/llms 类单文件维度直接 GET 目标文件；失效链接维度（broken-link）特殊——**clone 源码仓扫描源码**（repo 的 AtomGit 同名镜像 + `linkScan.branch` 浅克隆，gitcode 匿名 git 传输 401 不可用；仅对配置了 `linkScan` 的项目扫描，clone 失败只记报告不提单）。
3. 抓取：超时 20s + 2 次重试 + UA `geo-workflow-checker/1.0`；`mapLimit` 并发（默认 10）。失败页单列清单，不计入判重。
4. **缺失与判重分开**：提取函数返回 null（元素不存在）/ ''（元素存在但空），两者都不进判重分组，而是逐页记入独立的"缺失检查"小节（区分 `noElement`/`empty`），孤立缺失（仅 1 页）也会报告；判重只对有非空取值的页面分组。
5. 写文件：**全部跑完一次性 `writeFile`**（勿流式/勿 partial——已试过，复杂且无法中途查看，已回退）。报告 UTF-8；markdown 中若引用 HTML 片段（如 `<meta name="description">`）一律用反引号包裹，否则被渲染吞掉；**表格行必须与表头列数一致，跳过/未配置分支也要输出 `|…|` 表格行而非 `- ` 列表项**（曾因此断裂总览表）。
6. 产物按日期归入 `reports/<dim>/YYYY-MM-DD/`（`now()` 的 ISO 前 10 位），目录内文件名不再带日期（汇总 `report.md`、明细 `detail.md`（可选）、每项目 `<ID>-full.md`）；同一天重跑覆盖目录内文件。历史平铺旧报告（原 manual-review/ 内）已随布局重构清理；重构前全部旧文件可经归档 tag 直接访问：URL 中 `/blob/main/` 换成 `/blob/legacy-layout/`（另见 `reports/README.md`）。

## 提 issue 流程（--submit-issues 模式）

按项目循环，每项目：

1. **先查重再扫描**（核心防重复逻辑）：`findIssuesByTitlePrefix({owner, repo, prefix: '[GEO <Dim>]', state: 'open'})`。查重+扫描+写回已抽成 lib 公共实现：`precheckExistingIssues`（扫描前）+ `reconcileIssue`（扫描后按结果新建/更新/关闭），各维度脚本只传 `prefix`、`dimLabel`、`force`、`hasIssue`、`verifiedClean` 等参数。
   - 有未关闭 issue（**无论是否关联 PR**）→ 跳过该项目整个"扫描+提单"，results 记 `skipped:true`。`--force` 强制执行时**不拦截**（见第 5 条）。
   - 查询失败：有 token（生产）→ 也跳过扫描（宁漏勿重）；无 token（本地）→ 只扫描不提单。
2. 扫描后有发现 → 触发条件=硬性错误（可选属性缺失不计；仅告警不提单，告警入报告供人工定夺）。默认写完全版文件到 `reports/<dim>/<YYYY-MM-DD>/`（2026-12-31 起不再落盘 brief——issue 正文已内嵌简版要点，`<ID>-brief.md` 无任何链接消费方）：
   - `<ID>-full.md`（完全版：全部明细；简短版要点——总览 + 每类 top3 组、每组最多 5 URL，超出注明"见完全版"——内嵌 issue 正文，不落盘）
   - **单一版例外**：单项目明细本身很短（如 robots.txt 的一屏级清单+原文）→ 不落盘 full 文件，issue 正文直接内嵌完整明细（问题清单+现状原文+规范要点），尾部链接当日 `report.md`；此时汇总 `report.md` 两种模式都保留全量明细（明细与正文同源，不算重复）。
3. 提 1 个 issue 到该项目 AtomGit 仓库（owner/repo 由 `parseOwnerRepo(project.repo)` 从 gitcode URL 解析）：
   - 标题 = `[GEO <Dim>] <项目名>（<ID>）：<一句话（或 N 项）>`；前缀必须稳定（查重靠 `title.startsWith(prefix)`）。
   - 正文 = 简短版内容 + 指向完全版的链接（挂链维度）/ 完整明细（单一版维度）+ 固定"处理说明"文案（修复后关 issue；issue 未关闭期间不会重复扫描/重复提单；误报请评论说明后关闭）。
   - 链接 = `https://github.com/<GITHUB_REPOSITORY>/blob/<GITHUB_REF_NAME>/reports/<dim>/<YYYY-MM-DD>/<文件名>`（分支跟随运行时 `GITHUB_REF_NAME`，脚本内本地缺省 `main`）。**此链接 path 前缀是 `reports/`**（2026-12 前为 `scheduled-reports/`，存量 issue 旧链接已失效到 git 历史）。
   - `--dry-run` 或无 token/无 owner:repo → 只打印正文不提交、不写 full 文件。
4. **去重规则（挂链维度）**：`--submit-issues` 模式下当日 `report.md` 只写"头部+总览表+指向各项目 full 文件的清单"，明细不重复输出；手动模式（不带 --submit-issues）保持含全部明细的单一汇总。单一版维度不适用此条（见上）。
5. **强制执行模式（`--force`，仅配 `--submit-issues`；workflow 手动 dispatch 的 `force_check` 输入）**：供"修复 PR 已合并但想立即复核/关闭 issue"的场景。查重命中不再 block，照常扫描，扫描后由 `reconcileIssue` 按结果写回**原未关闭 issue**（不新建）：
   - 仍有问题 → `PATCH /repos/{owner}/{repo}/issues/{number}` 更新第一个 open issue 的标题与正文（`issueAction='updated'`；同前缀多个 open issue 只更新第一个并打日志提示）。
   - 无问题 → `closeIssueCommentBody()` 生成评论正文（说明行 + 空行 + 独占一行的 `/close`），对**每个** open issue POST 评论（`issueAction='close-commented'`）。
   - **verifiedClean 护栏（必传）**：只有"检查对象确实抓取成功、本次扫描有效完成"才允许评论 /close；抓取失败/未收集到数据时判不了"已修复"，只打日志不动原 issue，防止误关。各维度取值——tdk=`urlCount>0&&fetched>0`、jsonld=`checks.fetched>0`（2026-10 全量化后；原 `checks.accessible` 采样口径作废）、robots/llms=`checks.accessible`、sitemap=`accessible===true`、semantic=至少一个抽样页 accessible。
   - dry-run / 无 token → 仅打印"将更新 issue #N / 将评论 /close"，不写回；`--force` 单独传（不带 `--submit-issues`）无效果。
   - 报告口径：`运行模式`行追加 `--force 强制执行`；提单模式下 full 清单行标注"强制复检仍有问题，已更新原 issue"，/close 项目单列一行。

## GitHub Action 模板（复制 tdk-jsonld-check.yml 改名字）

- `on`: `schedule` cron（**cron 只在默认分支 main 生效**）+ `workflow_dispatch` inputs：`site`（可空）、`dry_run`（boolean）、`force_check`（boolean，强制执行：跳过查重拦截，有问题更新原 issue、无问题评论 /close；run 步骤按 `${{ inputs.force_check }}` 追加 `--force`）。
- `permissions: contents: write`（要把完全版/汇总报告 commit 回本仓库，issue 链接才能解析）；`concurrency: group: <dim>-check`。
- **报告清理不进检查 workflow**：独立的 `reports-retention.yml`（每日 23:00 UTC，晚于 06:00 看板采集）跑 `checks/lib/prune-reports.mjs`——open issue 引用永久保留、闭单/孤儿化 >7 天删、无引用 >30 天删；refs 由 `dashboards/collect-issues.mjs` 采集 open issue 正文链接产出（`dashboards/report-refs.json`），不完整/超 36h/有项目采集失败时熔断跳过。
- commit 步骤 `git add` 的目录**必须先判断存在**：`for d in ...; do if [ -e "$d" ]; then git add "$d"; fi; done`——维度可单选（如 tdk-jsonld 的 `--dims=jsonld`）或该维度目录从未在分支上提交过时，直接 `git add <缺失目录>` 会 `fatal: pathspec did not match any files` 使步骤失败（`git add --ignore-errors` 也挡不住，实测 exit 128）；且 Actions 默认 `bash -e`，勿用 `[ -e ] && git add` 短路写法（条件为假时该命令行 exit 1 会中断整步）。
- Job：`runs-on: ubuntu-latest`（纯网络抓取够用；只有需要构建被检项目的检查才用 self-hosted `portal-x86`，首例 repo-changes-check.yml——持久 blobless 缓存 + 本机构建，缓存根被冲掉时脚本自动走首克隆路径、语义不变）；setup-node 20；
  步骤 = 跑脚本（env `ATOMGIT_TOKEN: ${{ secrets.ATOMGIT_TOKEN }}`；例外：link-check 用独立 secret `HSJ_ATOMGIT_TOKEN`（HSJ 账号）映射到同名 env 提单，见 checks/broken-link/README.md）→ `git add reports/<dim>` → 有变更才 commit + `git pull --rebase` + push（identity 用 github-actions[bot]）。

## AtomGit API 要点（v5，base https://api.atomgit.com）

- 读（列 issues/pulls）公共仓可匿名；私有/受限仓无 token 返回 403（403=存在，404=不存在）。写必须 `Authorization: Bearer $ATOMGIT_TOKEN`。
- **路径不对称**：列表是 repo-scoped `GET /api/v5/repos/{owner}/{repo}/issues?state=open&per_page=100`；**创建是 owner-scoped** `POST /api/v5/repos/{owner}/issues`，`repo` 放 body；更新 `PATCH /repos/{owner}/{repo}/issues/{number}`（body 字段就叫 `body`，仅传要改的字段）。评论 `POST /repos/{owner}/{repo}/issues/{number}/comments`（关闭用评论正文末行独占一行的 `/close`，由 `closeIssueCommentBody()` 生成，同前缀多个 open issue 逐个评论）。
- 建单返回 `number`，issue URL = `html_url` 兜底 `https://atomgit.com/{owner}/{repo}/issues/{number}`。

## 新维度接入 checklist

1. 读 `specs/NN-<dim>/specification.md`（对外规范）与 `checks/<dim>/README.md`（判定口径），确认判定标准与数据源（sitemap 全量 or 首页 or robots.txt 等）。
2. 建/改 `checks/<dim>/check.mjs`：复用 `checks/lib/`；加 `--submit-issues`/`--dry-run`/`--force`；查重与写回直接调用 `precheckExistingIssues` + `reconcileIssue`（勿再复制脚本内私有实现）；遵循上面"提 issue 流程"（含查重跳过、强制执行更新/关闭原 issue 及 verifiedClean 护栏、报告形态选型【完全版挂链 or 单一版】、汇总去重）。**不再写 stats JSON**（`report.mjs` 只剩 `now()`）。
3. 定该维度 issue 前缀 `[GEO <Dim>]`（写进代码常量并在 `checks/<dim>/README.md` 注明——前缀变更会使旧 issue 查重失效造成重复提单）；cron 时间错开既有维度（见上表）。
4. `node --check` + 本地小跑验证：`--site=<小站如 HiFloat> --max=50 --submit-issues`（无 token 天然不提单，能看正文与产物文件；**跑前注意会覆盖当日 `reports/<dim>/<date>/`**）；需要走通提单正文渲染但现网全绿时，可临时改 `checks/config/check-rules.json` 期望值强制出错，验证后还原。
5. 复制 workflow yml 改名、cron、目录（`git add reports/<dim>`；**无需** prune 步骤，retention 集中处理）；更新根 `package.json` 短命令、本表"已接入的定时维度"、`checks/<dim>/README.md`（参数表 + mermaid 执行流程）、`specs/NN-<dim>/`（若对外规范）、`docs/index.md` 矩阵、`docs/progress/NN-<dim>/`（进展跟踪）、根 README 维度表。
6. 重成本全量抓取维度不做批量快捷入口（按需手动/Action 跑）。

## 其他注意

- 跨平台路径差异：Windows 控制台 GBK 乱码是显示问题，文件本身 UTF-8；核对内容用 Read 工具读文件而不是看 stdout。
- **布局重构历史（已完成）**：① 2026-10-22 main 采用 archive 分支维度检查结构，旧 `scripts/geo-daily-check` 并入 lib/脚本删除；② 2026-12-30 v2 布局重构：`measures/` 五件套拆为 `specs/`（规范+skill）+ `checks/`（脚本目录化+README 合一）+ `docs/progress/`，`scripts/` 清空、`scheduled-reports`→`reports`、`dashboard`→`dashboards`，`specifications` 分支并入 `specs/`，stats 体系整体移除，pr-gate-checks→`checks/pr-gate/`。**遗留未做**：`geo-issue-analyze`（issue 回复分析）尚无结构实现，需要时单独移植。
- `reports/` 目录当前可能不存在/为空——由定时 Action 首次运行后回写，本地只在跑脚本时生成。
