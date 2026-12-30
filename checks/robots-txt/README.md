# robots.txt 维度（检查实现）

> 对外规范见 specs/01-robots-txt/specification.md；进展跟踪见 docs/progress/。本文合并原「检测方式」与「工具与脚本」两份文档（2026-12 布局重构），面向本仓维护者。

> 定时入口：`.github/workflows/`；通用 CLI：`--site=<id> --conc=<N> --max=<N> --skip=<列表> --submit-issues --dry-run --force`（手工解析，无参数库）。


---

## 检测方式

### 检测项

| 检测项 | 检测方式 | 预期结果 | 自动化 |
|--------|----------|----------|--------|
| robots.txt 可访问 | HTTP GET robotsUrl（及 robotsAliasUrl） | 200 状态码 | ✅ 脚本 |
| User-agent 存在 | 解析文件内容 | 至少一条 User-agent | ✅ 脚本 |
| allow/disallow 存在 | 解析文件内容 | 二者至少其一出现 | ✅ 脚本 |
| disallow/allow 路径以 `/` 开头 | 解析路径值 | 非空值均以 `/` 开头，违规计入 hardErrors | ✅ 脚本 |
| "引用目录须以 `/` 结尾" | 值是否目录无法自动判定 | 需结合站点路由人工判断 | 👤 人工 |
| 未禁整站 | 分组解析 user-agent 组 | 组内 `Disallow: /` 且无同组 `Allow: /` 抵消即判禁整站（hardError） | ✅ 脚本 |
| sitemap 声明存在 | 解析文件内容 | Sitemap 行存在 | ✅ 脚本 |
| sitemap 链接可访问 | HTTP GET robots 内每条 Sitemap URL | 200 状态码 | ✅ 脚本 |
| Content-Signal 存在且值符合规范 | 解析 + 与 `check-rules.json` 的 `robots.contentSignalExpected` 逐键比对（空格/顺序不敏感） | 规范值 `ai-train=yes, search=yes, ai-input=yes`（2026-10-12 澄清口径） | ✅ 脚本 |
| LLM-Policy 存在且指向 llms.txt 且可访问 | 路径末段匹配 `/llms*` + HTTP GET | 指向可访问的 llms.txt | ✅ 脚本 |
| 主域/alias 域内容一致性 | 分别 GET robotsUrl 与 robotsAliasUrl，逐行比对（忽略空行） | 内容一致；不一致计告警（仅配置了 robotsAliasUrl 的项目） | ✅ 脚本 |
| 主域跨域引用 | Sitemap/LLM-Policy 的 host 与 robots.txt 所在 host 比对 | 不一致计告警（跨主机 Sitemap 声明可能不被搜索引擎识别）；是否整改人工定夺 | ✅ 脚本（判定+告警） |

### 自动化检查

- 检查脚本：`checks/robots-txt/check.mjs`（支持 `--site=<id>`，package.json 别名 `check:robots`）
- 执行方式：GitHub Actions 每日定时（robots-txt-check.yml）或 `node checks/robots-txt/check.mjs` 单独执行
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）
  - 每项目结果明细见当日 `reports/robotstxt/<date>/` 报告，含 `hardErrors`、`warnings`、`verdict`（❌ 硬性错误 / ⚠️ 仅告警 / ✅ 合规），主域与 alias 域分别给出 checks/alias 结果
  - `reports/robotstxt/YYYY-MM-DD/report.md`：总览表 + 各项目明细（allow/disallow 值、逐条链接访问结果、Content-Signal 取值比对、一致性、原文、结论与建议）
- 口径：sitemap/LLM-Policy 链接可达、Content-Signal 取值、整站封锁、路径起始斜杠、alias 一致性、跨域引用均已由脚本覆盖；规范值调整只改 `checks/config/check-rules.json`

### 历史人工核查报告

- 2026-10-12 首轮人工规范核查（范围为同时配置 robotsUrl+robotsAliasUrl 的项目）：首轮核查报告原文（已随 manual-review 清理删除，git 历史可溯）；其后同等检查已全部并入脚本自动生成，人工仅聚焦告警项定夺

### 提 issue 流程（--submit-issues）

- 脚本带 `--submit-issues` 运行时：逐项目先向 AtomGit 目标仓库查重（标题前缀 `[GEO Robots.txt]`，常量定义于 check-robots.mjs，变更会使旧 issue 查重失效），存在未关闭同前缀 issue 则跳过该项目整个"扫描+提单"；查询失败时，有 token 为防重复提单直接跳过，无 token（本地试跑）只扫描不提单。查重与写回由 `checks/lib/atomgit.mjs` 的 `precheckExistingIssues`/`reconcileIssue` 公共实现（6 维度一致）
- **强制执行模式（`--force`，对应 workflow 手动输入的 `force_check`）**：修复合并后想立即复核时用——查重命中不再拦截扫描；复检仍有硬性错误 → PATCH 就地更新原 issue 标题与正文（不新建）；硬性错误已消除且主域 robots.txt 抓取成功（有效复检）→ 在原 issue 评论 `/close` 自动关闭；抓取失败时不下"已修复"结论、不评论
- 触发提单条件：**存在硬性错误**；告警（主域/alias 不一致、跨域引用）仅记入报告供人工定夺，不提单；robotsUrl 未配置的项目不提单
- **单一版正文（robots 维度特例）**：本维度单项目明细很短，不受 issue body 长度限制影响，不拆分独立报告文件，issue 正文直接内嵌完整问题清单、robots.txt 当前内容与规范要点，尾部附当日汇总报告在本仓库的 blob 链接（分支跟随 `GITHUB_REF_NAME`，本地缺省 archive）
- 固定处理说明：修复后关 issue；issue 未关闭期间（定时检查）不会重复扫描/重复提单；误报请评论说明后关闭；维护者手动 force_check 强制复例外会更新或直接评论 /close 关闭
- GitHub Action：`.github/workflows/robots-txt-check.yml`（每日 04:00 UTC + workflow_dispatch 支持 `site`/`dry_run`/`force_check`），产物报告 commit 回本仓库 `reports/robotstxt/<YYYY-MM-DD>/`；cron 仅在默认分支 main 生效，archive 分支合入 main 前用 workflow_dispatch 验证

### 人工检查要点

- disallow/allow 值"引用目录须以 `/` 结尾"的判定（脚本无法识别目录语义）
- UnifiedBus 的 disallow 规则是否误伤正常页面
- MindSpore 文档 / openUBMC 文档 是否需要独立 robots.txt
- 主域跨域引用 alias 域（`*.openatom.cn`）的 Sitemap/LLM-Policy：脚本计告警，是否改同域引用、构建期域名替换脚本是否应覆盖 robots.txt 需人工定夺（呼应 921 复盘）


---

## 工具与脚本

### 相关脚本

| 脚本 | 路径 | 功能 | 使用方式 |
|------|------|------|----------|
| check-robots | checks/robots-txt/check.mjs | 完整规范检查并自动生成 md 报告：可访问性（主域+alias）、User-agent、allow/disallow 存在性与路径起始斜杠、整站封锁判定、Sitemap/LLM-Policy 链接可达、Content-Signal 取值比对（规则见 config/check-rules.json 的 `robots.contentSignalExpected`）、LLM-Policy 指向 llms.txt、主域/alias 内容一致性、跨域引用告警；输出 `reports/robotstxt/YYYY-MM-DD/report.md`，每项目给出 hardErrors/warnings/verdict；`--submit-issues` 时按查重结果向各项目 AtomGit 仓库提 issue（前缀 `[GEO Robots.txt]`，正文为完整明细单一版，无独立落盘文件） | `node checks/robots-txt/check.mjs` |

### GitHub Action

- `.github/workflows/robots-txt-check.yml`：每日 04:00 UTC 定时 + 手动 dispatch（inputs：`site`、`dry_run`、`force_check`——勾选后透传 `--force` 强制执行，跳过查重拦截并写回原 issue）；`--submit-issues` 模式运行，需 secrets.ATOMGIT_TOKEN；当日报告 commit 回本仓库

### 使用说明

```bash
# 检查所有项目（常规，不提单）
node checks/robots-txt/check.mjs

# 检查单个项目
node checks/robots-txt/check.mjs --site=openEuler-portal

# 扫描并向各项目 AtomGit 仓库提 issue（本地无 ATOMGIT_TOKEN 时自动降级为只扫描打印正文）
ATOMGIT_TOKEN=xxx node checks/robots-txt/check.mjs --submit-issues

# 试运行：扫描 + 打印 issue 正文，不创建 issue
node checks/robots-txt/check.mjs --submit-issues --dry-run --site=HiFloat

# 强制执行（修复后立即复核：已有未关闭 issue 不再跳过，仍有问题更新原 issue，已无问题评论 /close）
node checks/robots-txt/check.mjs --submit-issues --force --site=openEuler-portal
```

### check-robots 参数

#### CLI 参数

| 参数 | 缺省值 | 含义 |
|------|--------|------|
| `--site=<项目ID>` | 不传 = 全部项目 | 只检查指定 id 的项目（大小写不敏感）。注意：id 不存在时 `filterProjects` 回退为全量检查 |
| `--submit-issues` | 关闭 | 提 issue 模式：逐项目先查重（AtomGit 仓库标题前缀 `[GEO Robots.txt]` 的未关闭 issue）→ 命中且**非** `--force` 则跳过该项目"扫描+提单"；未命中则扫描，hardErrors ≥1 时提单。本维度**不写 **单一版正文**（单项目明细短，issue 正文直接内嵌完整明细）；汇总 report.md 两种模式都含全量明细，提单模式额外在结论列附 issue 链接 |
| `--dry-run` | 关闭 | 仅配合 `--submit-issues` 有意义：绝不提单，只把将要提交的 issue 标题与正文打印到控制台（汇总 照常输出） |
| `--force` | 关闭 | 仅配合 `--submit-issues` 有意义（对应 workflow 的 `force_check` 输入）：**强制执行**——查重命中已有未关闭 issue 时不再跳过，照常扫描：① 仍有硬性错误 → 就地 PATCH 更新原 issue 标题与正文（不新建）；② 无硬性错误且主域 robots.txt 抓取成功（有效复检）→ 对每个原未关闭 issue 评论 `/close` 自动关闭。dry-run/无 token 仅打印将执行的动作 |
| （无 `--skip`） | — | robots.txt 检查为轻量抓取（每项目 1~8 个 URL），无需跳过清单；未配置 `robotsUrl` 的项目（docs 子目录）照常扫描记 ❌ 但不查重、不提单 |

#### 环境变量

| 变量 | 缺省 | 作用 |
|------|------|------|
| `ATOMGIT_TOKEN` | 未设置 | AtomGit 写操作凭证。未设置时所有项目 `canSubmit=false`：本地试跑只会扫描+打印正文，**不会提单**；提单模式查重失败时（无 token）也降级为仅扫描 |
| `GITHUB_REPOSITORY` | `opensourceways/daily-check-workflow` | issue 正文尾部当日汇总报告链接的仓库路径 |
| `GITHUB_REF_NAME` | `archive` | 链接中的分支名（GitHub Actions 运行时自动注入实际值） |

### check-robots 执行流程

```mermaid
flowchart TD
    S(["启动：读取 projects.config.json 与 checks/config/check-rules.json"]) --> FLT["filterProjects（--site）"]
    FLT --> LOOP{"取下一个项目"}
    LOOP --> MODE{"--submit-issues?"}

    MODE -->|"否（常规模式）"| SCAN["scanProject 扫描（见下方图2）"]
    SCAN --> LOOP2["项目循环结束"]

    MODE -->|"是"| CONF{"配置了 robotsUrl？"}
    CONF -->|"否（docs 子目录无独立 robots.txt）"| SCANC["scanProject 仅记录 ❌<br/>不查重、不提单"]
    SCANC --> LOOP2
    CONF -->|"是"| PRE["查重（公共函数 precheckExistingIssues）<br/>列 AtomGit 该项目仓库<br/>open issue，前缀 [GEO Robots.txt]"]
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
    HIT -->|"否"| CL{"--force 且已有未关闭 issue<br/>且主域 robots.txt 抓取成功？"}
    CL -->|"是"| CLOSE["✅对每个原 issue POST 评论 /close<br/>（问题已消除，自动关闭）"]
    CL -->|"否"| LOOP2
    HIT -->|"是"| DR{"--dry-run?"}
    DR -->|"是"| P1["打印标题+正文（force 命中注明将更新）❌不写回"]
    DR -->|"否"| CS{"可写回？<br/>（有TOKEN 且 owner/repo 可解析）"}
    CS -->|"否"| P2["打印 issue 正文（等效 dry-run）"]
    CS -->|"是"| WB{"已有未关闭同前缀 issue？<br/>（仅 --force 命中时存在）"}
    WB -->|"否"| ISSUE["✅POST 创建 AtomGit issue<br/>正文=问题清单+robots 原文+规范要点+处理说明<br/>+汇总报告链接（单一版，无独立落盘文件）"]
    WB -->|"是"| UPD["✅PATCH 就地更新原 issue<br/>标题+正文刷新为最新检查结果（不新建）"]

    SKIP --> LOOP2
    SKIP2 --> LOOP2
    P1 --> LOOP2
    P2 --> LOOP2
    ISSUE --> LOOP2
    UPD --> LOOP2
    CLOSE --> LOOP2
    LOOP2 --> STATS["✅写 reports/robotstxt/<date>/ 报告<br/>（两种模式都输出）"]
    STATS --> RPT["✅写 reports/robotstxt/&lt;日期&gt;/report.md<br/>两种模式均含总览+各项目全量明细+结论与建议<br/>提单模式：结论列追加 issue 链接"]
    RPT --> END(["结束（Action 将当日目录 commit 回本仓库）"])
```

单项目扫描内部（scanProject，两种模式共用）：

```mermaid
flowchart TD
    A["scanProject 入口"] --> C{"配置了 robotsUrl？"}
    C -->|"否"| N["记 ❌ robotsUrl 未配置 → 返回（不提单）"]
    C -->|"是"| G["GET robotsUrl"]
    G -->|"非 200 / 网络失败"| E1["记 ❌ robots.txt 不可访问 (状态) → 返回"]
    G -->|"200"| P["parseRobots 解析（分组 user-agent 组）"]
    P --> F1["存在性与格式：User-agent ≥1、allow∨disallow ≥1、<br/>路径值以 / 开头、组内 Disallow: / 且无同组 Allow: / → 禁整站"]
    F1 --> F2["逐条 Sitemap：GET 可达性（64KB 截断）；<br/>非绝对 URL/不可访问 → 错误"]
    F2 --> F3["Content-Signal：与 check-rules.json 的<br/>contentSignalExpected 逐键比对（顺序/空格不敏感）"]
    F3 --> F4["LLM-Policy：路径末段匹配 /llms*；GET 可达性"]
    F4 --> ALI{"配置了 robotsAliasUrl？"}
    ALI -->|"是"| GA["GET alias robots.txt → 同套检查（错误加前缀 'alias 域：'）；<br/>与主域逐行比对非空行内容"]
    GA --> AGG["错误汇入 hardErrors；告警：<br/>alias 不一致 ⚠️；引用链接 host ≠ robots host → 跨域引用 ⚠️（不计错误）"]
    ALI -->|"否"| AGG
    AGG --> V["verdict：❌ 有 hardErrors / ⚠️ 仅 warnings / ✅"]
```

> 触发提单条件 `hasAnyIssue` = 配置了 robotsUrl 且 hardErrors ≥1（robots.txt 不可访问计错误）；仅告警（主域/alias 不一致、跨域引用）与 robotsUrl 未配置不触发提单。

### 输出

- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）
- Markdown 报告（脚本自动生成）：`reports/robotstxt/YYYY-MM-DD/report.md`（总览表 + 各项目明细 + 结论与建议）
- 2026-10-12 首轮人工核查报告：`manual-review/issues/robotstxt/robots-spec-report-2026-10-12.md`（历史快照，同等检查已并入脚本）

### 尚未自动化的检查

- disallow/allow 值"引用目录须以 `/` 结尾"的目录语义判定
- UnifiedBus disallow 规则是否误伤正常页面、文档子目录是否需要独立 robots.txt（业务判断）
