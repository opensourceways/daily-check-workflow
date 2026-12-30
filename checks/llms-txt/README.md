# llms.txt 维度（检查实现）

> 对外规范见 specs/02-llms-txt/specification.md；进展跟踪见 docs/progress/。本文合并原「检测方式」与「工具与脚本」两份文档（2026-12 布局重构），面向本仓维护者。

> 定时入口：`.github/workflows/`；通用 CLI：`--site=<id> --conc=<N> --max=<N> --skip=<列表> --submit-issues --dry-run --force`（手工解析，无参数库）。


---

## 检测方式

### 检测项

| 检测项 | 检测方式 | 预期结果 | 自动化 |
|--------|----------|----------|--------|
| /llms.txt 可访问 | HTTP GET /llms.txt | 200 状态码 | ✅ 脚本 |
| Content-Type | 检查响应头 | `text/plain` 或 `text/markdown`（charset=utf-8） | ✅ 脚本 |
| Title 存在且唯一 | 解析 Markdown H1 行 | 恰好一行 H1，且为第一行 | ✅ 脚本 |
| Summary 存在 | 解析 Markdown blockquote 行 | 至少一段引用摘要 | ✅ 脚本 |
| 链接结构 | 解析 `- [标题](URL): 描述` 列表 | ≥1 个 H2 分节；链接为绝对 URL（推荐）或根相对路径，全部可解析 | ✅ 脚本 |
| 链接描述覆盖率 | 统计带描述链接占比 | ≥80%（P1 基线）；同时检出空冒号、无标题、超 300 字符描述 | ✅ 脚本 |
| 单节链接数 | 按 H2 分节统计链接分布 | 每节 5–20 条（推荐值，超限列出分节名） | ✅ 脚本（informational） |
| 单文件体积 | 统计字符数 | ≤100,000 字符，超限触发 `/_llms/` 拆分策略 | ✅ 脚本 |
| llms-full.txt 可访问 | HTTP GET /llms-full.txt | 200（P1 基线） | ✅ 脚本 |
| llms-full.txt 真实体积 | Range 请求（`bytes=0-0`）解析 Content-Range | 不设上限，记录体量供裁剪决策 | ✅ 脚本 |
| llms-full.txt 文件头 | 首个 `---` 分隔线前解析 H1 + Summary | 存在且与 llms.txt 的 H1 一致 | ✅ 脚本（截取前 2MB 分析） |
| llms-full.txt Source 格式 | 识别 `Source:` 行 / 裸 URL 行 / `url:` YAML / `> URL:` blockquote | 每页含 `Source: <绝对URL>` 独立成行 | ✅ 脚本（格式分类） |
| HTTP 发现头 | 检查 `Link: rel="describedby"` / `X-Llms-Txt` 响应头 | 均返回（P1/P2，可在托管层配置） | ✅ 脚本 |
| robots.txt LLM-Policy | 检查 robots.txt | 包含指向 llms.txt 的声明 | ✅ 脚本（计告警，提单归 01-robots-txt 维度） |
| 抽样链接可达 | 抽取前 3 条链接逐个 GET | 全部 200 | ✅ 脚本 |
| .well-known 别名 | GET /.well-known/llms.txt | 200 且 Content-Type 为 text/plain（P2）；**200 但返回 HTML 判定为伪别名**（SPA 兜底路由，比 404 更易误导） | ✅ 脚本 |
| 部署产物完整性 | `npx llms-txt-check <域名>` | 退出码 0（CI 门禁） | ✅ 外部工具 |
| 内容准确性 | 只提供 llms.txt 给 agent，测试能否回答站点核心问题 | 正确回答"是什么/怎么装/怎么用" | ❌ 人工 |
| 分组与链接合理性 | 人工审阅分节组织、重要性排序 | 分组合理、描述准确、随站点更新维护 | ❌ 人工 |

### 自动化检查

- 检查脚本：`checks/llms-txt/check.mjs`（package.json 别名 `check:llms`，参数与执行流程见 [工具与脚本](工具与脚本.md)）
- 两种运行模式：
  - 常规检查（默认）：`node checks/llms-txt/check.mjs [--site=ID]`，含全部明细的汇总报告
  - 提 issue 模式：追加 `--submit-issues`（可加 `--dry-run` 只打印正文不提单），按项目查重→扫描→写完全版→提单，汇总报告仅保留总览
- 执行方式：GitHub Actions 每日定时（见下文）或 `node checks/llms-txt/check.mjs` 单独执行
- 输出（均写入报告归档目录 `reports/llms/<YYYY-MM-DD>/`，目录内文件名不含日期）：
  - `report.md`（总览表 + 各项目明细；提单模式仅总览 + full 指针清单）
  - 提单模式对发现 P0 硬性错误的项目：`<项目ID>-full.md`
  - 机器可读：不再输出 stats，明细见当日 `reports/llms/<date>/` 报告
    - 基础：可访问性/CT/H1/Summary/链接数/URL 形式/体积
    - 描述：`descCoverage`（覆盖率）、`descCoverageOk`（≥80%）、`linksEmptyColon`/`linksUntitled`/`descOver300Count`
    - 分节：`sectionLinkDist`（每节链接数）、`sectionsOverLimit`（超 20 条的分节）
    - llms-full：`llmsFullTotalBytes`（Range 实测真值）、`llmsFull.headOk`/`headMatchesLlms`/`sourceFormat`（source-line / bare-url / url-yaml / url-blockquote / none）
    - 发现机制：`linkHeader`/`xLlmsTxtHeader`、`wellKnownOk`（含 `wellKnownBrokenAlias` 伪别名识别）
    - 联动：`robotsLlmPolicyPresent`、抽样链接可达明细
    - 分级：`hardErrors`（P0）、`warnings`（P1/质量项）、`verdict`（❌/⚠️/✅）

### 提 issue 流程（--submit-issues）

- 逐项目先向 AtomGit 目标仓库查重（标题前缀 `[GEO llms.txt]`，常量定义于 check-llms-txt.mjs，变更会使旧 issue 查重失效），存在未关闭同前缀 issue 则跳过该项目整个"扫描+提单"；查询失败时，有 token 为防重复提单直接跳过，无 token（本地试跑）只扫描不提单。查重与写回为 `checks/lib/atomgit.mjs` 公共实现（`precheckExistingIssues`/`reconcileIssue`，6 维度一致）
- **强制执行模式（`--force`，对应 workflow 手动输入的 `force_check`）**：修复合并后想立即复核——查重命中不再拦截扫描；仍有 P0 硬性错误 → PATCH 就地更新原 issue 标题与正文（不新建）；硬性错误已消除且 llms.txt 抓取成功（有效复检）→ 在原 issue 评论 `/close` 自动关闭；抓取失败不下"已修复"结论、不评论
- 触发提单条件：**存在 P0 级硬性错误**（验收基线 P0 各行 + 100k 体积）；P1/质量告警仅记入报告供人工定夺，不提单；llmsUrl 未配置的项目记 ❌ 但不查重、不提单
- 特殊口径：robots LLM-Policy 联动缺失在本维度**只计告警**——同一根因的提单由 01-robots-txt 维度（前缀 `[GEO Robots.txt]`）负责，避免跨维度重复提单
- 报告形态：issue 正文内嵌简版 + 落盘 `<ID>-full.md` 完全版挂链，与 TDK 重复/Sitemap/HTML 语义化维度一致
- 固定处理说明：修复后关 issue；issue 未关闭期间（定时检查）不会重复扫描/重复提单；误报请评论说明后关闭；维护者手动 force_check 强制复例外会更新或直接评论 /close 关闭
- GitHub Action：`.github/workflows/llms-txt-check.yml`（每日 05:00 UTC + workflow_dispatch 支持 `site`/`dry_run`/`force_check`），产物报告 commit 回本仓库 `reports/llms/<YYYY-MM-DD>/`；cron 仅在默认分支 main 生效

### 人工检查要点

- llms.txt 内容是否准确反映站点核心信息（Title/Summary/分节）
- 链接描述是否来自页面 frontmatter description（禁止编造）
- 是否混入 noindex/hidden/404 页面
- 中文站点是否保持中文（禁止机器翻译）
- llms-full.txt 每页是否含 标题 + Source URL + 完整正文


---

## 工具与脚本

> 本维度**问题扫描脚本**（例行检查 + 提 issue）如下；项目侧如何落地生成 llms.txt（VitePress/Nuxt 插件、skill 兜底脚本、上线验收）见 [实现方式](实现方式.md)。

### 相关脚本

| 脚本 | 路径 | 功能 | 使用方式 |
|------|------|------|----------|
| check-llms-txt | checks/llms-txt/check.mjs | llms.txt 规范巡检并自动生成 md 报告：可访问性、Content-Type、H1/Summary、分节与链接结构（URL 可解析）、描述覆盖率（≥80%）与空冒号/无标题/超 300 字符、单节链接数（建议 5–20）、100k 体积、llms-full.txt（可达/文件头一致性/Source 格式，Range 实测体积 + 前 2MB 截断分析）、HTTP 发现头、.well-known 别名（含伪别名识别）、robots LLM-Policy 联动、抽样前 3 链接可达；输出 `reports/llms/YYYY-MM-DD/report.md`，每项目给出 hardErrors/warnings/verdict；`--submit-issues` 时按查重结果向各项目 AtomGit 仓库提 issue（前缀 `[GEO llms.txt]`，完全版挂链） | `node checks/llms-txt/check.mjs` |
| atomgit 客户端 | checks/lib/atomgit.mjs | AtomGit API v5 轻量封装（列 issue/按前缀查重/建 issue/更新 issue PATCH/评论），零依赖基于全局 fetch；并含 6 维度共用的提单流程实现 `precheckExistingIssues`（查重）/`reconcileIssue`（新建·更新·评论 /close 写回） | 供 `--submit-issues` 模式使用 |

### 使用说明

```bash
# 检查所有项目（常规，不提单）
node checks/llms-txt/check.mjs

# 检查单个项目
node checks/llms-txt/check.mjs --site=openEuler-portal

# 扫描并向各项目 AtomGit 仓库提 issue（本地无 ATOMGIT_TOKEN 时自动降级为只扫描打印正文）
ATOMGIT_TOKEN=xxx node checks/llms-txt/check.mjs --submit-issues

# 试运行：扫描 + 打印 issue 正文，不创建 issue、不写完全版
node checks/llms-txt/check.mjs --submit-issues --dry-run --site=HiFloat

# 强制执行（修复后立即复核：已有未关闭 issue 不再跳过，仍有问题更新原 issue，已无问题评论 /close）
node checks/llms-txt/check.mjs --submit-issues --force --site=HiFloat

# 或在仓库根用 package.json 短命令
pnpm check:llms
```

### check-llms-txt 参数

#### CLI 参数

| 参数 | 缺省值 | 含义 |
|------|--------|------|
| `--site=<项目ID>` | 不传 = 全部项目 | 只检查指定 id 的项目（大小写不敏感）。注意：id 不存在时 `filterProjects` 回退为全量检查 |
| `--submit-issues` | 关闭 | 提 issue 模式：逐项目先查重（AtomGit 仓库标题前缀 `[GEO llms.txt]` 的未关闭 issue）→ 命中且**非** `--force` 则跳过该项目"扫描+提单"；未命中则扫描，hardErrors ≥1 时写 `<ID>-full.md` 并提单；汇总 report.md 切换为"仅总览 + full 指针（含 issue 链接）"，不重复输出明细 |
| `--dry-run` | 关闭 | 仅配合 `--submit-issues` 有意义：不写 full、绝不提单，只把将要提交的 issue 标题与正文打印到控制台（汇总 照常输出） |
| `--force` | 关闭 | 仅配合 `--submit-issues` 有意义（对应 workflow 的 `force_check` 输入）：**强制执行**——查重命中已有未关闭 issue 时不再跳过，照常扫描：① 仍有硬性错误 → 就地 PATCH 更新原 issue 标题与正文（不新建，完全版照常刷新）；② 无硬性错误且 llms.txt 抓取成功（有效复检）→ 对每个原未关闭 issue 评论 `/close` 自动关闭。dry-run/无 token 仅打印将执行的动作 |
| （无 `--skip`） | — | llms.txt 检查为轻量抓取（每项目 2~8 个 URL：llms.txt、llms-full.txt（截断 2MB）、.well-known、robots、抽样 3 链接），无需跳过清单；未配置 `llmsUrl` 的项目照常扫描记 ❌ 但不查重、不提单 |

#### 环境变量

| 变量 | 缺省 | 作用 |
|------|------|------|
| `ATOMGIT_TOKEN` | 未设置 | AtomGit 写操作凭证。未设置时所有项目 `canSubmit=false`：本地试跑只会扫描+打印正文，**不会提单**；提单模式查重失败时（无 token）也降级为仅扫描 |
| `GITHUB_REPOSITORY` | `opensourceways/daily-check-workflow` | issue 正文中完全版报告链接的仓库路径 |
| `GITHUB_REF_NAME` | `archive` | 链接中的分支名（GitHub Actions 运行时自动注入实际值） |

### 判定分级（错误/告警）

对齐 [规范](规范.md) 验收基线：

- **硬性错误（P0，触发提单）**：llms.txt 不可访问、Content-Type 非 `text/plain`/`text/markdown`、H1 缺失或不唯一、Summary 缺失、无链接项、无 `##` 分节、存在无法解析的链接 URL（既非绝对也非根相对）、体积超 100,000 字符
- **告警（P1/质量项，仅入报告不提单）**：llms-full.txt 不可达/文件头缺失或与 llms.txt 不一致/缺 Source URL 或非绝对、描述覆盖率 <80%、空冒号/无标题/超 300 字符描述、单节链接超 20、`Link: rel="describedby"` 发现头缺失、.well-known 伪别名（200 返回 HTML）、抽样链接不可达、robots LLM-Policy 未联动（**提单归 01-robots-txt 维度，避免同根因跨维度重复提单**）
- **P2 可选项**（.well-known 缺失、`X-Llms-Txt` 头）：只记数据不记告警

### check-llms-txt 执行流程

```mermaid
flowchart TD
    S(["启动：读取 projects.config.json"]) --> FLT["filterProjects（--site）"]
    FLT --> LOOP{"取下一个项目"}
    LOOP --> MODE{"--submit-issues?"}

    MODE -->|"否（常规模式）"| SCAN["scanProject 扫描（见下方图2）"]
    SCAN --> LOOP2["项目循环结束"]

    MODE -->|"是"| CONF{"配置了 llmsUrl？"}
    CONF -->|"否"| SCANC["scanProject 仅记录 ❌<br/>不查重、不提单"]
    SCANC --> LOOP2
    CONF -->|"是"| PRE["查重（公共函数 precheckExistingIssues）<br/>列 AtomGit 该项目仓库<br/>open issue，前缀 [GEO llms.txt]"]
    PRE --> PR{"查重结果"}
    PR -->|"存在未关闭同前缀 issue<br/>且非 --force"| SKIP["跳过该项目扫描+提单，记 ⏭️"]
    PR -->|"存在未关闭同前缀 issue<br/>且 --force"| SCAN4["scanProject 照常扫描<br/>（existing 留给写回环节）"]
    PR -->|"查询失败 且 有TOKEN"| SKIP2["跳过扫描（宁漏勿重）"]
    PR -->|"查询失败 且 无TOKEN，或 repo 解析失败"| SCAN2["扫描（canSubmit=false，不提单）"]
    PR -->|"无同前缀 issue 且 有TOKEN"| SCAN3["scanProject 扫描"]
    SCAN2 --> HIT
    SCAN3 --> HIT
    SCAN4 --> HIT
    HIT{"hardErrors ≥1？<br/>（仅告警不提单）"}
    HIT -->|"否"| CL{"--force 且已有未关闭 issue<br/>且 llms.txt 抓取成功？"}
    CL -->|"是"| CLOSE["✅对每个原 issue POST 评论 /close<br/>（问题已消除，自动关闭）"]
    CL -->|"否"| LOOP2
    HIT -->|"是"| DR{"--dry-run?"}
    DR -->|"是"| P1["打印标题+正文（force 命中注明将更新）<br/>❌不写完全版 ❌不写回"]
    DR -->|"否"| BF["✅写 reports/llms/&lt;日期&gt;/&lt;ID&gt;-full.md"]
    BF --> CS{"可写回？<br/>（有TOKEN 且 owner/repo 可解析）"}
    CS -->|"否"| P2["打印 issue 正文（等效 dry-run）"]
    CS -->|"是"| WB{"已有未关闭同前缀 issue？<br/>（仅 --force 命中时存在）"}
    WB -->|"否"| ISSUE["✅POST 创建 AtomGit issue<br/>正文=简短版（错误全部+告警前5）<br/>+指向 full 的链接+规范要点+处理说明"]
    WB -->|"是"| UPD["✅PATCH 就地更新原 issue<br/>标题+正文刷新为最新检查结果（不新建）"]

    SKIP --> LOOP2
    SKIP2 --> LOOP2
    P1 --> LOOP2
    P2 --> LOOP2
    ISSUE --> LOOP2
    UPD --> LOOP2
    CLOSE --> LOOP2
    LOOP2 --> STATS["✅写 reports/llms/<date>/ 报告<br/>（两种模式都输出）"]
    STATS --> RPT["✅写 reports/llms/&lt;日期&gt;/report.md<br/>常规模式：总览+各项目全量明细<br/>提单模式：仅总览+full 指针清单（含 issue 链接）"]
    RPT --> END(["结束（Action 将当日目录 commit 回本仓库）"])
```

单项目扫描内部（scanProject，两种模式共用）：

```mermaid
flowchart TD
    A["GET llmsUrl（超时30s，上限12MB）"] -->|"非200/网络失败"| E1["记 ❌ llms.txt 不可访问 → 返回"]
    A -->|"200"| B["解析 Markdown 结构"]
    B --> C1["基础：H1 数量（唯一性）、Summary blockquote、<br/>链接项 `- [标题](URL): 描述`、分节分布、体积、Content-Type"]
    C1 --> C2["链接质量：绝对/根相对/无法解析分桶、描述覆盖率、<br/>空冒号、无标题、超 300 字符"]
    C2 --> C3["Range 探测 llms-full.txt 真实体积 →<br/>GET 前 2MB 分析文件头 H1/一致性/Source 格式"]
    C3 --> C4["GET /.well-known/llms.txt（200 但 HTML → 伪别名）"]
    C4 --> C5{"配置了 robotsUrl？"}
    C5 -->|"是"| C6["GET robots.txt → LLM-Policy 是否指向 llms.txt<br/>（缺失计告警，提单归 robots 维度）"]
    C5 -->|"否"| C7
    C6 --> C7["抽样前 3 条可解析链接逐一 GET 可达性"]
    C7 --> V["classify：P0 违规→hardErrors / P1、质量→warnings<br/>verdict：❌ 有 hardErrors / ⚠️ 仅 warnings / ✅"]
```

> 触发提单条件 `hasAnyIssue` = 配置了 llmsUrl 且 hardErrors ≥1；仅告警与 llmsUrl 未配置不提单。

### GitHub Action

- 编排：`.github/workflows/llms-txt-check.yml`
- 触发：每日 05:00 UTC（北京时间 13:00）schedule + workflow_dispatch（inputs：`site`、`dry_run`、`force_check`——勾选后透传 `--force` 强制执行，跳过查重拦截并写回原 issue）
- 运行：`node checks/llms-txt/check.mjs --submit-issues`，env `ATOMGIT_TOKEN: ${{ secrets.ATOMGIT_TOKEN }}`
- 产物回写：`reports/llms/<YYYY-MM-DD>/`（report.md 与各项目 full）由 Action commit 回本仓库，issue 内完全版报告链接据此解析
- 注意：schedule cron 仅在默认分支（main）生效

### 输出

- 汇总报告：`reports/llms/YYYY-MM-DD/report.md`（按日期分目录；手动模式含全部明细，`--submit-issues` 模式仅含总览 + 指向各项目完全版文件的清单）
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）
- `--submit-issues` 模式额外输出（每项目，仅当发现 P0 硬性错误）：`reports/llms/<日期目录>/<ID>-full.md`（完全版，含全部错误/告警与逐项检查明细表，issue 链接指向它，由 workflow 提交回仓库；简版要点内嵌 issue 正文不落盘）

### 尚未自动化的检查

- 内容准确性（把 llms.txt 单独交给 AI 助手能否正确回答站点核心问题）
- 分节组织与重要性排序合理性、描述是否取自页面 frontmatter（禁止编造）
- 是否混入 noindex/hidden/404 页面（见 [检测方式](检测方式.md) 人工检查要点）
