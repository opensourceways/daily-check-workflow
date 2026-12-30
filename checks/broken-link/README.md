# 失效链接（死链）维度（检查实现）

> 本维度面向线上链接可达性（死链）检测，无站方规范目录；判定与运行以本文为准。本文合并原「检测方式」与「工具与脚本」两份文档（2026-12 布局重构）。

> 定时入口：`.github/workflows/`；通用 CLI：`--site=<id> --conc=<N> --max=<N> --skip=<列表> --submit-issues --dry-run --force`（手工解析，无参数库）。


---

## 检测方式

> 本维度检测各门户站点源码仓中引用的链接（站内相对路径 + 外部 URL）的可达性。
> 移植自 linkcheck 分支（原作者 Python 版 scan_links.py 的 JS 移植），2026-10 接入 main 的例行检查流程。

### 检测项

| 检测项 | 检测方式 | 预期结果 | 自动化 |
|--------|----------|----------|--------|
| 源码链接提取 | clone 源码仓（repo 的 AtomGit 同名镜像，`linkScan.branch` 分支，浅克隆 depth=1）→ 扫描 `.js/.ts/.jsx/.tsx/.vue/.html/.css/.md/.txt` 文件，逐行提取 markdown 链接 / `href` / `src` / 裸 `https?://` URL（含中英文终止符清洗、HTML 实体剥离、未闭合括号处理） | 提取全部静态可解析 URL | ✅ 脚本 |
| 动态变量链接过滤 | 模板占位（`{{…}}`、`<%= %>`）、JS 属性链（`a.b.c`）、`$var`、`@alias` 特征匹配 | 跳过不探测（运行时拼接 URL 直探必误报） | ✅ 脚本 |
| 图片链接过滤 | 扩展名判定（png/jpg/svg/webp/ico 等） | 跳过不探测（源码图片资源普遍由构建/CDN 兜底，可达性噪声大） | ✅ 脚本 |
| API 目录过滤 | 文件路径含 `/api/` 的文件整文件跳过 | 跳过（接口 URL 多为运行时拼接） | ✅ 脚本 |
| 站内相对路径补全 | `/` 开头路径：静态资源直接拼 `domain`；其余先加 `linkScan.urlPrefix`（如 openEuler `/zh`）再拼 domain；已是 `/zh/` `/en/` 开头或协议相对（`//`）不再加前缀 | 转为可探测的绝对 URL | ✅ 脚本 |
| 链接可达性 | 唯一 URL 去重后并发探测：HEAD 优先（省流量），状态 ≥400（含不支持 HEAD 的 405/501）或 HEAD 网络失败时 GET 复核（取响应头即取消 body，不整页下载）；跟随重定向；超时/抖动/并发见 `check-rules.json` 的 `links` 段 | HTTP < 400 为有效；4xx/5xx/网络错误计失效 | ✅ 脚本 |
| 排除规则 | `linkScan.excludeDomains`（域名及子域）、`linkScan.excludeUrls`（精确或子串，用于运行时拼接的已知误报 URL）、`linkScan.excludeFiles`（相对路径子串；`.git/`、`node_modules/` 内置硬排除） | 命中排除规则的链接不探测 | ✅ 脚本 |

### 自动化检查

- 检查脚本：`checks/broken-link/check.mjs`（支持 `--site=<id>` / `--conc=N` / `--max=N` 试跑截断，package.json 别名 `check:links`）；支撑库 `checks/lib/link-scan.mjs`
- 执行方式：GitHub Action 定时（每周一 06:30 UTC）或 workflow_dispatch；本地 `node checks/broken-link/check.mjs --site=openEuler-portal --max=50`
- 扫描范围：**仅 projects.config.json 中配置了 `linkScan` 的项目**（4 个 portal：openEuler-portal / openGauss-portal / MindSpore-portal / openUBMC-portal）；未配置的项目在报告中记 ➖ 不扫描、不查重、不提单
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）
  - 每项目明细（扫描文件数、链接引用数、探测 URL 数（去重后）、失效 URL 数、状态分布、逐失效 URL 的引用位置（file:line）——记录于当日 `reports/links/<date>/` 报告
  - `reports/links/YYYY-MM-DD/report.md`（汇总总览）+ `<ID>-full.md`（完全版，全部失效 URL × 引用位置；简版要点内嵌 issue 正文，不再落盘 brief 文件）
- 探测参数（改口径只改配置）：`checks/config/check-rules.json` 的 `links` 段——`workers`（并发，默认 5）、`timeoutSeconds`（默认 15）、`delaySeconds`（每任务随机抖动上限，默认 0.5，缓解对同一目标站点的请求密度）、`issueStatuses`（**提单口径**状态清单，默认 `[404]`，缺失或非法时回退 `[404]`；报告口径始终为全部失效状态，不受该项影响）

### 与相邻维度的边界

- **09-internal-link（内链结构分析，`specs/09-internal-link/` + `tools/internal-link/`）**：09 分析站内链接的**结构**（有向图、孤岛页面、内链密度，一次性人工分析工具）；本维度检测链接的**可达性**（死链，例行自动检查）。两者互补，数据源同为源码仓
- **TDK/JSON-LD/语义化等线上维度**：数据源为 sitemap 展开的线上页面 HTML；本维度数据源为**源码仓文件**，可覆盖 sitemap 未收录的页面与构建产物之外的引用（如文档正文中的外链）
- 与 llms.txt 维度的"抽样链接可达"不重叠：llms 维度只抽 llms.txt 中前 3 条链接，本维度全量

### 提 issue 流程（--submit-issues）

- **提单账号**：与其他维度不同，本维度在 CI 中使用独立 secret `HSJ_ATOMGIT_TOKEN`（HSJ 账号令牌）提单/更新/评论 `/close`（其他维度仍用 `ATOMGIT_TOKEN`，即原提单账号）；正文尾部署名"由 daily-check-workflow 失效链接检查（check-links）自动生成"。脚本本身不感知账号差异——公共实现 `atomgit.mjs` 只读 `ATOMGIT_TOKEN` 环境变量，由 link-check.yml 做映射
- 脚本带 `--submit-issues` 运行时：逐项目先向 AtomGit 目标仓库查重（标题前缀 `[GEO Link Check]`，常量定义于 check.mjs，变更会使旧 issue 查重失效），存在未关闭同前缀 issue 的项目**照常扫描并归档完全版报告，但本轮不提单/不更新/不评论关闭**（查重只拦写回、不拦扫描，2026-11 起口径；写回留给 `--force`）；查重与写回由 `checks/lib/atomgit.mjs` 的 `precheckExistingIssues`（本维度以 `scanOnExisting` 启用该口径）`/reconcileIssue` 公共实现
- **强制执行模式（`--force`，对应 workflow 手动输入的 `force_check`）**：默认查重命中的项目只扫描归档不写回；勾选后恢复写回——复检仍有提单口径内失效链接 → PATCH 就地更新原 issue 标题与正文（不新建）；提单口径内失效链接已消除且本轮为有效扫描（clone 成功且探测了 ≥1 个 URL）→ 在原 issue 评论 `/close` 自动关闭（其余非提单口径状态仍存续时不阻碍关闭）；clone 失败时不下"已修复"结论、不评论
- 触发提单条件：**存在提单口径内（`links.issueStatuses`，默认仅 404）的失效链接**——issue 标题、正文、关闭判定均基于此口径；401/403/418、网络错误等其他失效状态只进报告不提 issue。clone 失败（分支改名/仓库不可达等检查侧配置问题）只记报告与控制台，不提单
- 正文形态：**issue 内嵌简版 + 归档完全版**（简版 = 状态分布 + 按状态分组每组前 5 个 URL，直接进 issue 正文；完全版 `<ID>-full.md` = 全部失效 URL 与全部引用位置——两者均记录**全部失效状态**，保证原始报告留有各类非正常链接），issue 正文用简短版（仅提单口径内的失效链接）+ 指向本仓库完全版的链接
- GitHub Action：`.github/workflows/link-check.yml`（每周一 06:30 UTC + workflow_dispatch 支持 `site`/`dry_run`/`force_check`），产物报告 commit 回本仓库 `reports/links/<YYYY-MM-DD>/`

### 对 linkcheck 分支原实现的调整（移植决策记录）

1. **数据源 gitcode → AtomGit 镜像**：gitcode 对匿名 git 传输返回 401（login-gated，CI 无法匿名 clone），而各项目在 AtomGit 上有同名镜像（即本仓库提 issue 的目标仓库；openEuler master 实测与正源保持小时级同步）。公开仓匿名 clone，受限仓用 `ATOMGIT_TOKEN` 认证。原分支的 `issue_repo_platform: gitcode` 配置项实为死配置（issue 一直走 AtomGit API），移植时移除
2. **单 issue 模型**：原分支按 `issue_group_by`（all/status/file/domain）可对同一社区开多个 issue 且标题带日期（每周刷新一批、`/close` 关旧 issue）。为对齐 main 各维度共用的 `reconcileIssue`（稳定标题查重 + 就地更新 + 防误关护栏），改为**每项目至多一个 issue**，分组信息降级为报告正文内的状态分组展示；`issue_group_by`/`issue_status_codes` 配置项随之移除。2026-11 起部分恢复状态码口径：新增 `links.issueStatuses`（默认仅 404）收窄**提单**范围——与原实现"报告也跟着过滤"不同，报告仍全量记录所有失效状态（含 DNS 失败等网络错误，不漏报留痕），仅 issue 聚焦高置信度死链（404），口径可经配置调整
3. **唯一 URL 去重探测**：原分支逐"引用处"探测，同一 URL 在多个文件出现会被重复探测。改为唯一 URL 去重后探测、结果映射回全部引用位置（报告仍逐处展示），大幅降低网络成本
4. **零依赖**：原分支依赖 `yaml` 解析独立配置文件；移植后配置并入 `projects.config.json`（`linkScan` 字段）+ `check-rules.json`（`links` 段），保持本仓库"零依赖、checkout 即跑"的 CI 形态
5. **中文标点截断改进**：原裸链接正则会把紧随 URL 的中文文本吞进 URL、再被中文保护逻辑整条判无效丢弃（"…链接 https://x.com/a，另见…"这类中文文档高频写法会漏检）。移植时把中文标点（，。；：！？）等）加入截断字符类——裸中文标点本就不可能合法出现在 URL 中，该改法只增检出不增误报
6. **clone 韧性**：浅克隆 `--depth=1`（原 `--depth=100` 无意义多拉历史）；AtomGit 大包传输偶发 `curl 18/56` 瞬时错误，内置匿名 3 次重试 + token 两种凭证格式重试；`GIT_TERMINAL_PROMPT=0` 防凭证提示挂死

### 人工检查要点

- **网络错误类失效需复核**：超时/DNS/TLS 失败可能来自目标站点临时故障或对探测 UA 的拦截（WAF/防爬），不代表链接真死。issue 正文已附复核说明；确认临时故障可评论说明后关闭
- **动态拼接 URL 的漏报与误报**：`item.url`、`/api/` 目录整文件跳过是保守取舍——站内由 JS 动态渲染的链接不在检测范围（已知盲区）
- **HEAD 不支持的站点**：探测以 GET 复核兜底，但个别站点对 HEAD/GET 行为不一致（如 HEAD 403 + GET 200），按最终 GET 结果判定
- **`urlPrefix` 口径**：相对路径加 `/zh` 前缀是"默认中文路由"的约定近似，个别项目可能存在 `/` 与 `/zh/` 双路由或相反映射，配置在 `linkScan.urlPrefix` 可逐项目调整
- 探测使用的浏览器 UA（`Mozilla/5.0 … Chrome/121`）刻意区别于仓库其余抓取的 `geo-workflow-checker/1.0`——部分外站 WAF 拦截非常规 UA 造成 403 误报


---

## 工具与脚本

### 相关脚本

| 脚本 | 路径 | 功能 | 使用方式 |
|------|------|------|----------|
| check-links | checks/broken-link/check.mjs | 失效链接维度脚本：按 projects.config.json 中配置了 `linkScan` 的项目逐个执行「clone 源码仓（AtomGit 镜像浅克隆）→ 扫描源码提取 URL → 唯一去重后并发 HEAD/GET 探测」，输出 `reports/links/YYYY-MM-DD/`（report.md 汇总 + `<ID>-full.md` 完全版）；`--submit-issues` 时按查重结果向各项目 AtomGit 仓库提 issue（前缀 `[GEO Link Check]`，每项目至多一个）——**已有未关闭 issue 的项目照常扫描并归档报告，但不提单/不写回**（写回留给 `--force`）。**报告记录全部失效状态，提单口径仅 `links.issueStatuses`（默认仅 404）** | `node checks/broken-link/check.mjs` |
| link-scan | checks/lib/link-scan.mjs | 死链检测支撑库：URL 提取/清洗/变量过滤（markdown 链接、href、src、裸链接；中英文终止符、HTML 实体、未闭合括号）、相对路径补全（domain + urlPrefix）、排除规则、HEAD→GET 探测（零依赖全局 fetch）、并发调度、clone（浅克隆 + 重试 + token 认证）与临时目录清理 | 由 check-links.mjs 引用 |

### GitHub Action

- `.github/workflows/link-check.yml`：每周一 06:30 UTC 定时（重成本维度，错开周一 03:30 的 TDK/JSON-LD 全量抓取与每日 04:00~05:00 轻量维度、06:00 看板）+ 手动 dispatch（inputs：`site`、`dry_run`、`force_check`——默认查重命中的项目只扫描归档不写回，勾选后透传 `--force` 恢复对原 issue 的写回）；`--submit-issues` 模式运行，超时 90 分钟；当日报告 commit 回本仓库
- **提单账号独立**：本维度与其他维度不同，用的是独立 secret `HSJ_ATOMGIT_TOKEN`（HSJ 账号令牌；其他维度仍用 `ATOMGIT_TOKEN`，即原提单账号）；workflow 内将其映射到脚本认的 `ATOMGIT_TOKEN` 环境变量，公共实现零改动。该 secret 未配置时为空 token → 各项目自动降级为"只扫描、查重失败不提单"，不会误用其他账号提单。该账号需能读 4 个目标仓库（查重列 issue + clone 受限镜像仓 + 提 issue），首次启用建议先 dry_run 验证

### 使用说明

```bash
# 检查所有配置了 linkScan 的项目（常规，不提单）
node checks/broken-link/check.mjs

# 检查单个项目
node checks/broken-link/check.mjs --site=openEuler-portal

# 试跑：限制每项目最多探测 50 个唯一 URL（验证流程用）
node checks/broken-link/check.mjs --site=openEuler-portal --max=50

# 提高探测并发（默认 5，来自 check-rules.json 的 links.workers）
node checks/broken-link/check.mjs --conc=10

# 扫描并向各项目 AtomGit 仓库提 issue（本地无 ATOMGIT_TOKEN 时自动降级为只扫描打印正文）
ATOMGIT_TOKEN=xxx node checks/broken-link/check.mjs --submit-issues

# 试运行：扫描 + 打印 issue 正文，不提 issue（完全版与汇总报告仍生成，供核对预览正文中的报告链接）
node checks/broken-link/check.mjs --submit-issues --dry-run --site=openEuler-portal

# 强制执行（修复后立即复核：已有未关闭 issue 的项目默认只扫描归档不写回，--force 恢复写回——
# 仍有问题更新原 issue，已无问题评论 /close）
node checks/broken-link/check.mjs --submit-issues --force --site=openEuler-portal
```

本地试跑注意：clone 走 AtomGit 镜像（公开仓匿名可拉，openEuler-portal 浅克隆约 2GB/2 分钟）；MindSpore-portal、openUBMC-portal 的镜像仓匿名不可见，本地无 token 时这两个项目会记 clone 失败（不提单），属预期。

### check-links 参数

#### CLI 参数

| 参数 | 缺省值 | 含义 |
|------|--------|------|
| `--site=<项目ID>` | 不传 = 全部项目 | 只检查指定 id 的项目（大小写不敏感；仅对配置了 `linkScan` 的项目生效）。注意：id 不存在时 `filterProjects` 回退为全量检查 |
| `--conc=<N>` | `check-rules.json` 的 `links.workers`（5） | 探测并发数。链接探测为 IO 密集，可按网络情况上调 |
| `--max=<N>` | 不截断 | 每项目最多探测的唯一 URL 数（试跑截断验证流程用，正常定时运行不传） |
| `--submit-issues` | 关闭 | 提 issue 模式：逐项目先查重（AtomGit 仓库标题前缀 `[GEO Link Check]` 的未关闭 issue）→ 命中且**非** `--force` 则该项目**照常扫描并归档完全版报告，但不提单/不更新/不评论关闭**（查重只拦写回、不拦扫描）；未命中则扫描，存在失效链接时写完全版 `<ID>-full.md`（全部失效状态），存在提单口径内（`links.issueStatuses`，默认仅 404）失效链接时提单 |
| `--dry-run` | 关闭 | 仅配合 `--submit-issues` 有意义：绝不提单，只打印将要提交的 issue 标题与正文；完全版与汇总报告照常生成（dry-run 版报告头部标注"运行模式：dry-run"），保证打印正文里的完全版报告链接真实存在 |
| `--force` | 关闭 | 仅配合 `--submit-issues` 有意义（对应 workflow 的 `force_check` 输入）：**强制执行/恢复写回**——查重命中已有未关闭 issue 的项目在默认模式下只扫描归档不写回，勾选后照常扫描且写回：① 仍有失效链接 → 就地 PATCH 更新原 issue 标题与正文（不新建）；② 失效链接已消除且本轮为有效扫描（clone 成功且探测了 ≥1 个 URL）→ 对每个原未关闭 issue 评论 `/close` 自动关闭。clone 失败（判不了"已修复"）只记日志不动原 issue，防误关 |

#### 环境变量

| 变量 | 缺省 | 作用 |
|------|------|------|
| `ATOMGIT_TOKEN` | 未设置 | 三重用途：① clone 受限镜像仓的认证（匿名失败后按「token 作用户名」「oauth2:token」两种格式重试）；② issue 查重/提单的写操作凭证，**issue 与 /close 评论均以该 token 所属 AtomGit 账号名义提交**。未设置时：公开仓仍可匿名 clone 并扫描，但所有项目 `canSubmit=false` 不提单。**CI 中由 workflow 从独立 secret `HSJ_ATOMGIT_TOKEN` 注入**（区别于其他维度的 `ATOMGIT_TOKEN`，见上）；本地运行可直接 `ATOMGIT_TOKEN=xxx node ...` 指定任意账号 |
| `GITCODE_TOKEN` | 未设置 | clone 认证的备选 token（与 ATOMGIT_TOKEN 二者取一） |
| `GITHUB_REPOSITORY` | `opensourceways/daily-check-workflow` | issue 正文尾部当日汇总报告链接的仓库路径 |
| `GITHUB_REF_NAME` | `main` | 报告链接中的分支名（GitHub Actions 运行时自动注入实际值） |

#### 配置文件

| 文件 | 位置 | 内容 |
|------|------|------|
| `linkScan` 字段 | projects.config.json（逐项目） | `branch`（克隆分支）、`urlPrefix`（相对路径前缀，如 openEuler 的 `/zh`）、`excludeFiles`（相对路径子串排除；`.git/`、`node_modules/` 内置硬排除）、`excludeDomains`（域名及子域排除）、`excludeUrls`（精确或子串排除，用于运行时拼接的已知误报 URL） |
| `links` 段 | checks/config/check-rules.json | 探测与提单参数：`workers`（并发，默认 5）、`timeoutSeconds`（默认 15）、`delaySeconds`（每任务随机抖动上限，默认 0.5）、`issueStatuses`（**提单口径**状态清单，默认 `[404]`，缺失或非法时回退 `[404]`；报告口径始终为全部失效状态，不受该项影响） |

### check-links 执行流程

```mermaid
flowchart TD
    S(["启动：读取 projects.config.json 与 check-rules.json(links)"]) --> FLT["filterProjects（--site）"]
    FLT --> LOOP{"取下一个项目"}

    LOOP --> CFG{"配置了 linkScan?"}
    CFG -->|"否（docs 站等）"| REC["记录 ➖ 不扫描、不查重、不提单"]
    CFG -->|"是"| MODE{"--submit-issues?"}

    MODE -->|"否（常规模式）"| SCAN
    MODE -->|"是"| PRE["precheckExistingIssues 查重<br/>（AtomGit 仓库 [GEO Link Check] 前缀未关闭 issue）"]
    PRE --> QFAIL{"查询失败且有 token?"}
    QFAIL -->|"是"| SKIP["记录 ⏭️ 查重查询失败跳过<br/>（无法确认查重状态，宁漏勿重）"]
    QFAIL -->|"否"| HIT{"命中已有未关闭 issue?"}
    HIT -->|"否"| SCAN["scanProject 扫描（见下方图2）"]
    HIT -->|"是 · --force（existing 带回复核）"| SCAN
    HIT -->|"是 · 非 --force（标记 existing-open，只拦写回不拦扫描）"| SCAN

    SCAN --> ERR{"clone 失败?"}
    ERR -->|"是"| RECERR["记 ❌ clone 失败<br/>只入报告不提单（检查侧配置问题）"]
    ERR -->|"否"| ANY{"存在失效链接?<br/>（任意状态：401/403/404/418/网络错误）"}

    ANY -->|"是"| DUAL["写 <ID>-full.md 完全版<br/>（全部失效状态，dry-run / 查重命中均照写）"]
    ANY -->|"否"| SO
    DUAL --> SO{"existing-open?<br/>（查重命中且非 --force）"}
    SO -->|"是"| HOLD["零 issue 写回：不新建/不更新/不评论 /close<br/>（报告标注已有未关闭 issue，写回留给 --force）"]
    SO -->|"否"| ISSUEQ{"存在提单口径内失效链接?<br/>（links.issueStatuses，默认仅 404）"}
    ISSUEQ -->|"是"| RECON["reconcileIssue：无未关闭 issue → POST 新建<br/>强制模式命中 → PATCH 就地更新原 issue"]
    ISSUEQ -->|"否"| CLEAN{"已有未关闭 issue?<br/>（仅 --force 模式会走到）"}
    CLEAN -->|"是"| CLOSE["有效扫描（checkedUrls>0）→ 评论 /close 关闭<br/>（提单口径内已无问题；clone 失败 → 不下结论不动 issue，防误关）"]
    CLEAN -->|"否"| PASS["不提 issue（口径内无问题）"]

    REC & SKIP & RECERR & HOLD & RECON & CLOSE & PASS --> LOOP
    LOOP -->|"项目遍历完成"| OUT["写 reports/links<date>/report.md"]
    OUT --> COMMIT["（GitHub Action）git add reports/links → commit + push"]
```

```mermaid
flowchart TD
    CL["cloneRepo：AtomGit 镜像浅克隆<br/>（--depth=1 --single-branch --branch linkScan.branch<br/>GIT_LFS_SKIP_SMUDGE=1 跳过 LFS 对象下载，防镜像仓 LFS 缺失拖垮 clone<br/>匿名失败 → 3 次重试 → token 两种凭证格式重试）"] --> FILES["findCodeFiles：遍历文件树<br/>扩展名 .js/.ts/.jsx/.tsx/.vue/.html/.css/.md/.txt<br/>硬排除 .git/ node_modules/ + linkScan.excludeFiles"]
    FILES --> EXT["extractLinksFromFile：逐行提取 URL<br/>markdown 链接 / href / src / 裸 https?://<br/>中英文终止符清洗 + 变量链接过滤 + 图片/API 跳过<br/>相对路径按 domain + urlPrefix 补全"]
    EXT --> FILT["filterExcludedUrls：linkScan.excludeUrls（精确/子串）"]
    FILT --> DEDUP["唯一 URL 去重（--max 截断可选）"]
    DEDUP --> PROBE["probeLinks 并发探测（workers/timeout/delay）<br/>HEAD 优先 → ≥400 或网络失败时 GET 复核<br/>（取响应头即取消 body，跟随重定向）"]
    PROBE --> MAP["结果映射回全部引用位置（file:line）<br/>按状态码分组：HTTP 4xx/5xx/网络错误(ERR)"]
    MAP --> RM["removeDir：清理临时克隆目录"]
```
