# sitemap 属性规范维度（检查实现）

> 对外规范见 specs/03-sitemap/specification.md；进展跟踪见 docs/progress/。本文合并原「检测方式」与「工具与脚本」两份文档（2026-12 布局重构），面向本仓维护者。

> 定时入口：`.github/workflows/`；通用 CLI：`--site=<id> --conc=<N> --max=<N> --skip=<列表> --submit-issues --dry-run --force`（手工解析，无参数库）。


---

## 检测方式

### 检测项

| 检测项 | 检测方式 | 预期结果 | 自动化 |
|--------|----------|----------|--------|
| sitemap 可访问 | HTTP GET sitemapUrl | 200 状态码 | ✅ 脚本 |
| loc 地址符合规范 | 解析 XML | 每个 `<url>` 的 loc 存在且为以 http/https 开头的完整 URL；缺失/无法解析为硬性错误 | ✅ 脚本 |
| loc 域名合法性 | 与项目合法域名清单比对（domain、domainAlias、sitemapUrl、sitemapAliasUrl 的 host 集合） | loc 主机在清单内；清单外计为告警（921 事故类错误域名）。openEuler 的 `*.openatom.cn` 已通过 domainAlias/sitemapAliasUrl 声明为合法 | ✅ 脚本 |
| loc 能正常访问 | 按全集均匀抽样 8 个 loc HTTP GET | 200 状态码 | ✅ 脚本 |
| lastmod 格式 | 解析 XML | W3C 日期时间格式（YYYY-MM-DD 或含时间/时区）；未来时间为错误 | ✅ 脚本 |
| lastmod 非构建时间 | 启发式：全量条目同值判定 + 与 sitemap 响应头 Last-Modified 同日比对 | 非所有页面相同值；命中时计为告警并注明依据 | ✅ 脚本 |
| lastmod 缺失 | 解析 XML | 可选属性，不做结论性判定；缺失条目全量列入明细 | ✅ 脚本 |
| changefreq 取值 | 解析 XML | 属于 `always/hourly/daily/weekly/monthly/yearly/never` 枚举；非法值为错误，`never` 为告警（仅归档 URL 应使用） | ✅ 脚本 |
| changefreq 缺失 | 解析 XML | 可选属性；缺失条目全量列入明细 | ✅ 脚本 |
| xhtml:link 完整性 | 语言路径规则 + sitemap URL 全集核实（见下） | 仅当页面在全集中**确实存在**其他语言版本时，才要求 `<url>` 内用 `xhtml:link rel="alternate" hreflang href` 列出每个语言版本（包括自身）；单语言页面缺失不计为问题 | ✅ 脚本 |
| sitemap_index 处理 | 识别 index 类型后递归 GET 各子 sitemap | 子 sitemap loc 为绝对 URL 且全部可访问，子项 urlset 汇入项目全集统一分析 | ✅ 脚本 |

### 特殊约定（projects.config.json 字段）

- `newVersions`：配置了该字段的项目，仅检查 index 中路径匹配 `{版本路径}/sitemap.xml` 的子 sitemap（在用新版本，`/` 代表站点根 sitemap），历史版本不在检查范围；index 中缺失对应项时告警。
- `domainAlias` / `sitemapAliasUrl`：其 host 并入合法域名清单，loc 指向这些域名不算问题。
- xhtml:link 语言路径规则（可用 `langMode` 覆盖，默认按项目 id 推断）：
  - `zh-en-prefix`（除 MindSpore 外的项目）：`/zh/xxx ↔ /en/xxx`；无语言前缀页面 ↔ `/zh/...` 与 `/en/...` 两版本。
  - `mindspore`：中文 `/path` ↔ 英文 `/path/en`；文章类页面（news、technology-blogs、activities、version-updates）为 `/type/id` ↔ `/type/en/id`。
  - 核实方式：把项目（含递归子 sitemap）解析到的所有 loc 的路径作为页面全集，按上述规则查找该页面的其他语言版本是否真实存在。

### 自动化检查

- 规范检查脚本：`checks/sitemap/check.mjs`（package.json 别名 `check:sitemap-spec`）
- 两种运行模式：
  - 常规检查（默认）：`node checks/sitemap/check.mjs [--site=ID] [--skip=Id1,Id2]`，输出含全部明细的汇总报告 + 问题条目明细
  - 提 issue 模式：追加 `--submit-issues`（可加 `--dry-run` 只打印正文不提单），按项目查重→扫描→完全版→提单，汇总报告仅保留总览
- 默认跳过 `MindSpore-docs`（其 sitemapUrl 当前 404，真实地址待修正）；`--skip=` 传空可强制全查
- 输出（均写入报告归档目录 `reports/sitemap/<YYYY-MM-DD>/`，目录内文件名不含日期）：
  - 常规模式：`report.md`（总览 + 各项目明细）、`detail.md`（缺失/不符合条目完整清单，单类超上限截断并注明总数：硬性错误 3000、缺失类 2000、域名不一致 1000）
  - 提 issue 模式：同名汇总报告 + 每问题项目 `<项目ID>-full.md`（当日目录内）
  - 机器可读：不再输出 stats，明细见当日 `reports/sitemap/<date>/` 报告
- 旧版轻量快速检查 `check-sitemap.mjs` 已删除（2026-12 重构），规范判定以本脚本为准

### 自动提 issue 流程

1. 按项目查重：在该项目 AtomGit 仓库（owner/repo 由 `projects.config.json` 的 gitcode `repo` URL 解析）查标题前缀 `[GEO Sitemap]` 的未关闭 issue；存在则跳过该项目整个"扫描+提单"（issue 未关闭期间不重复扫描、不重复提单）。查重失败时：有 token 跳过扫描（宁漏勿重），无 token（本地）仅扫描不提单。查重与写回调用 `checks/lib/atomgit.mjs` 公共实现（`precheckExistingIssues`/`reconcileIssue`，6 维度一致）。
2. 扫描后触发条件：存在硬性错误或告警（sitemap 不可访问、loc 缺失/非绝对/非法域名、lastmod 格式/未来时间/疑似构建时间、changefreq 非法值/never、index 子项异常、xhtml:link 全集核实缺失、loc 抽样不可访问等）；仅可选属性缺失不触发。
3. 提 1 个 issue 到该项目仓库：标题 `[GEO Sitemap] <项目名>（<ID>）：sitemap 属性规范问题（错误 N 类 / 告警 M 类）`；正文 = 简短版内容 + 指向本仓库完全版报告的链接（`https://github.com/opensourceways/daily-check-workflow/blob/<分支>/reports/sitemap/YYYY-MM-DD/...-full.md`，分支取 `GITHUB_REF_NAME`，本地缺省 `archive`）+ 固定处理说明。
4. 强制执行（CLI `--force` / workflow 手动输入 `force_check`）：查重命中不再拦截扫描，复检仍有问题 → PATCH 就地更新原未关闭 issue 的标题与正文（不新建）；问题已消除且 sitemap 抓取成功（有效复检）→ 对原 issue 评论 `/close` 自动关闭；抓取失败不下"已修复"结论、不评论。
5. GitHub Action：`.github/workflows/sitemap-spec-check.yml`，每日 04:30 UTC（北京时间 12:30）定时 + `workflow_dispatch` 手动（inputs：`site`、`dry_run`、`force_check`），带 `ATOMGIT_TOKEN` secret 运行 `--submit-issues`，产物 commit 回本仓库 `reports/sitemap/<YYYY-MM-DD>/`。注意：cron 只在默认分支（main）生效，archive 分支合入 main 前用 workflow_dispatch 验证。
6. 前缀 `[GEO Sitemap]` 是查重依据，变更会使旧 issue 查重失效造成重复提单。

### 人工检查要点

- 站点实际存在但未收录进 sitemap 的语言版本，全集核实法无法发现，需人工确认语言覆盖
- `newVersions` 版本列表是否随新版本发布及时更新（921 事故规避）
- 多个 Vitepress 项目间 sitemap index 生成逻辑是否同步
- lastmod 构建时间判定为启发式，最终以各项目生成逻辑为准（见 各项目差异点.md 实现方式表）


---

## 工具与脚本

### 相关脚本

| 脚本 | 路径 | 功能 | 使用方式 |
|------|------|------|----------|
| sitemap-spec-check（当前主要） | checks/sitemap/check.mjs | sitemap 属性规范检查：urlset/index 递归解析（子 sitemap 可访问性、newVersions 过滤）、loc 绝对性与合法域名清单（domain/domainAlias/sitemapUrl/sitemapAliasUrl）、lastmod W3C 格式/未来时间/构建时间启发式、changefreq 枚举与 never、xhtml:link 按语言路径规则 + 页面全集核实；`--submit-issues` 模式按前缀 `[GEO Sitemap]` 查重后提单到各项目 AtomGit 仓库 | 常规：`node checks/sitemap/check.mjs`；提单：`node checks/sitemap/check.mjs --submit-issues` |

### 使用说明

```bash
# 常规规范检查（默认跳过 MindSpore-docs；--skip= 传空强制全查）
node checks/sitemap/check.mjs

# 单项目
node checks/sitemap/check.mjs --site=HiFloat

# 提 issue 模式（需 ATOMGIT_TOKEN；未关闭同前缀 issue 存在时该项目跳过扫描与提单）
ATOMGIT_TOKEN=xxx node checks/sitemap/check.mjs --submit-issues

# dry-run：只扫描并打印 issue 正文，不写完全版、不提单（本地无 token 也只会打印）
node checks/sitemap/check.mjs --site=HiFloat --submit-issues --dry-run

# 强制执行（修复后立即复核：已有未关闭 issue 不再跳过，仍有问题更新原 issue，已无问题评论 /close）
node checks/sitemap/check.mjs --submit-issues --force --site=HiFloat

# 或在仓库根用 package.json 短命令
pnpm check:sitemap-spec

# 旧版快查（单项目）
node checks/sitemap/check.mjs --site=openEuler-portal
```

### sitemap-spec-check 参数

#### CLI 参数

| 参数 | 缺省值 | 含义 |
|------|--------|------|
| `--site=<项目ID>` | 不传 = 全部项目 | 只检查指定 id 的项目（大小写不敏感）。注意：id 不存在时 `filterProjects` 回退为全量检查 |
| `--skip=<id1,id2>` | 不传 = 默认跳过 `MindSpore-docs`（其 sitemapUrl 当前 404） | 跳过清单（逗号分隔，大小写不敏感）；被跳过项目只进报告记 ⏭️，不扫描、不提单。`--skip=` 传空 = 取消默认跳过，强制全查 |
| `--submit-issues` | 关闭 | 提 issue 模式：逐项目先查重（AtomGit 仓库标题前缀 `[GEO Sitemap]` 的未关闭 issue）→ 命中且**非** `--force` 跳过该项目扫描+提单；否则扫描 → 命中问题写 `<id>-full.md` 并提单；report.md 切换为"仅总览 + full 指针"的简版，且不写 detail.md |
| `--dry-run` | 关闭 | 仅配合 `--submit-issues` 有意义：不写 full、绝不提单，只把将要提交的 issue 标题与正文打印到控制台（汇总照常输出） |
| `--force` | 关闭 | 仅配合 `--submit-issues` 有意义（对应 workflow 的 `force_check` 输入）：**强制执行**——查重命中已有未关闭 issue 时不再跳过，照常扫描：① 仍有错误/告警 → 就地 PATCH 更新原 issue 标题与正文（不新建）；② 问题已消除且 sitemap 抓取成功（有效复检）→ 对每个原未关闭 issue 评论 `/close` 自动关闭。dry-run/无 token 仅打印将执行的动作 |

#### 环境变量

| 变量 | 缺省 | 作用 |
|------|------|------|
| `ATOMGIT_TOKEN` | 未设置 | AtomGit 写操作凭证。未设置时所有项目 `canSubmit=false`：本地试跑只会扫描+打印正文，**不会提单**；提单模式查重失败时（无 token）也降级为仅扫描 |
| `GITHUB_REPOSITORY` | `opensourceways/daily-check-workflow` | issue 正文中完全版报告链接的仓库路径 |
| `GITHUB_REF_NAME` | `archive` | 链接中的分支名（GitHub Actions 运行时自动注入实际值） |

### sitemap-spec-check 执行流程

```mermaid
flowchart TD
    S(["启动：读取 projects.config.json"]) --> FLT["filterProjects（--site）"]
    FLT --> LOOP{"取下一个项目"}
    LOOP -->|"ID 在 --skip 清单（默认跳过 MindSpore-docs）"| SKIP1["记 ⏭️ 跳过，不扫描"]
    LOOP -->|"不在 --skip 清单"| MODE{"--submit-issues?"}

    MODE -->|"否（常规模式）"| SCAN["checkProject 扫描（见下方图2）"]
    SCAN --> LOOP

    MODE -->|"是"| PRE["查重（公共函数 precheckExistingIssues）<br/>列 AtomGit 该项目仓库<br/>open issue，前缀 [GEO Sitemap]"]
    PRE --> PR{"查重结果"}
    PR -->|"存在未关闭同前缀 issue<br/>且非 --force"| SKIP2["跳过该项目扫描+提单"]
    PR -->|"存在未关闭同前缀 issue<br/>且 --force"| SCAN4["checkProject 照常扫描<br/>（existing 留给写回环节）"]
    PR -->|"查询失败 且 有TOKEN"| SKIP3["跳过（宁漏勿重）"]
    PR -->|"查询失败 且 无TOKEN，或 repo 解析失败"| SCAN2["扫描（不提单）"]
    PR -->|"无同前缀 issue 且 有TOKEN"| SCAN3["checkProject 扫描"]
    SCAN2 --> HIT
    SCAN3 --> HIT
    SCAN4 --> HIT
    HIT{"dedupe 后 错误≥1 或 告警≥1？<br/>（仅可选属性缺失不触发）"}
    HIT -->|"否"| CL{"--force 且已有未关闭 issue<br/>且 sitemap 抓取成功？"}
    CL -->|"是"| CLOSE["✅对每个原 issue POST 评论 /close<br/>（问题已消除，自动关闭）"]
    CL -->|"否"| LOOP
    HIT -->|"是"| DR{"--dry-run?"}
    DR -->|"是"| P1["打印标题+正文（force 命中注明将更新）<br/>❌不写完全版 ❌不写回"]
    DR -->|"否"| BF["✅写 &lt;项目ID&gt;-full.md"]
    BF --> CS{"可写回？<br/>（有TOKEN 且 owner/repo 可解析）"}
    CS -->|"否"| P2["打印 issue 正文（等效 dry-run）"]
    CS -->|"是"| WB{"已有未关闭同前缀 issue？<br/>（仅 --force 命中时存在）"}
    WB -->|"否"| ISSUE["✅POST 创建 AtomGit issue<br/>正文=简短版+full链接+处理说明"]
    WB -->|"是"| UPD["✅PATCH 就地更新原 issue<br/>标题+正文刷新为最新检查结果（不新建）"]
    SKIP1 --> LOOP2["项目循环结束"]
    SKIP2 --> LOOP2
    SKIP3 --> LOOP2
    P1 --> LOOP2
    P2 --> LOOP2
    ISSUE --> LOOP2
    UPD --> LOOP2
    CLOSE --> LOOP2
    LOOP2 --> STATS["✅写 reports/sitemap/<date>/ 报告"]
    STATS --> RPT["✅写 reports/sitemap/&lt;date&gt;/report.md<br/>常规模式：总览+各项目明细+链 detail.md<br/>提单模式：仅总览+full 指针清单"]
    RPT --> DET{"常规模式？（未传 --submit-issues）"}
    DET -->|"是"| D1["✅写 detail.md（全部缺失/不符合条目清单，<br/>单类截断：硬性3000/缺失2000/域名1000）"]
    DET -->|"否"| END(["结束"])
    D1 --> END
```

单项目扫描内部（checkProject，两种模式共用）：

```mermaid
flowchart TD
    A["GET sitemapUrl"] -->|"失败/非200"| E1["记错误（❌不可访问）→ 返回"]
    A -->|"200"| B["解析 XML"]
    B --> C{"类型"}
    C -->|"urlset"| D["收集 url 条目"]
    C -->|"sitemapindex"| V["子 sitemap 过滤：<br/>配置 newVersions 时仅取匹配版本；<br/>最多取前 50 个"]
    V --> W["并发5 GET 子 sitemap：<br/>不可访问/非绝对loc → 错误<br/>子项域名不在合法清单 → 告警"]
    W --> D
    D --> X["逐条 &lt;url&gt; 检查并归入 11 类清单：<br/>❌loc缺失/非绝对/无法解析、lastmod格式/未来时间、<br/>changefreq非法值、xhtml:link属性不完整<br/>⚠️loc域名非法、changefreq=never、<br/>xhtml全集核实缺失/不完整<br/>📋lastmod缺失、changefreq缺失（可选属性，仅列清单不告警）"]
    X --> Y["全局启发式：<br/>lastmod 全量同值(+与响应头 Last-Modified 同日) → 疑似构建时间告警；<br/>newVersions 在 index 缺项 → 告警"]
    Y --> Z["xhtml:link 语言规则核实：<br/>以项目全部 loc 路径为全集，<br/>langMode 推导对映版本，真实存在才计问题"]
    Z --> SAM["均匀抽样 8 个 loc 逐一 GET，<br/>不可访问 → 告警"]
```

> 触发提单条件 `hasAnyIssue` = 去重后的错误数或告警数 ≥1（sitemap 不可访问算错误）；仅 lastmod/changefreq 等可选属性"缺失"不触发。

### GitHub Action

- 编排：`.github/workflows/sitemap-spec-check.yml`
- 触发：每日 04:30 UTC（北京时间 12:30）schedule + workflow_dispatch（inputs：`site`、`dry_run`、`force_check`——勾选后透传 `--force` 强制执行，跳过查重拦截并写回原 issue）
- 运行：`node checks/sitemap/check.mjs --submit-issues`，env `ATOMGIT_TOKEN: ${{ secrets.ATOMGIT_TOKEN }}`
- 产物回写：`reports/sitemap/<YYYY-MM-DD>/`（汇总/明细或 full）由 Action commit 回本仓库，issue 内完全版报告链接据此解析
- 注意：schedule cron 仅在默认分支（main）生效，重构分支期间用 workflow_dispatch 验证

### 输出

脚本直接写入报告归档目录 `reports/sitemap/<YYYY-MM-DD>/`（按日期分目录；2026-10-13 及以前的历史平铺旧报告已随 2026-12 布局重构清理，存量 issue 中的旧链接可将 URL 的 /blob/main/ 换为 /blob/legacy-layout/ 直接访问（见 reports/README.md））：

| 文件 | 内容 |
|------|------|
| reports/sitemap/YYYY-MM-DD/report.md | 总览表 + 各项目明细（常规模式含分类计数与错误/告警/特殊约定说明，并链接明细文件；`--submit-issues` 模式仅保留总览 + 指向各项目 full 文件的清单，避免明细重复） |
| reports/sitemap/YYYY-MM-DD/detail.md | 缺失/不符合条目完整清单，按项目、属性分类；单类超上限截断并注明总数（硬性错误 3000、缺失类 2000、域名不一致 1000）。仅常规模式输出 |
| reports/sitemap/YYYY-MM-DD/<项目ID>-full.md | 提 issue 模式：每个发现问题项目的完全版（issue 正文链接指向 full；简短版每类最多 5 个示例，内嵌 issue 正文不落盘）。`--dry-run` 时不写 |

### 依赖的配置字段（projects.config.json）

| 字段 | 作用 |
|------|------|
| sitemapUrl | 待检查的 sitemap（urlset 或 index） |
| sitemapAliasUrl | 别名域 sitemap，其 host 计入合法域名清单 |
| domainAlias | 别名域名，其 host 计入合法域名清单（loc 指向它不算问题） |
| newVersions | index 项目仅检查匹配这些版本路径（`/` 为根）的子 sitemap；index 缺项时告警 |
| langMode（可选） | 覆盖 xhtml:link 语言路径规则：`zh-en-prefix`（默认）或 `mindspore`；缺省时按项目 id 是否含 MindSpore 推断 |

### 解析限制

- 报告生成与检查合一：脚本直接抓取现网 sitemap，不读取本地构建产物
- 子 sitemap 最多检查前 50 个（超出在报告中注明）
- xhtml:link 核实以 sitemap 收录的 URL 全集为依据，站点存在但未收录的语言版本无法发现（见 检测方式.md 人工检查要点）
