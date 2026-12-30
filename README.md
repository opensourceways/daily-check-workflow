# daily-check-workflow

> GEO（Generative Engine Optimization，面向生成式 AI 的内容可发现性与可解析性优化）专项自动化检查仓库：定时抓取各社区站点，检查 GEO 整改合规性，自动向各项目 AtomGit 仓库提 `[GEO *]` issue，并将报告与看板回写本仓库。

## 它做什么

1. **定时检查**：GitHub Actions 按 cron 定时（或手动 dispatch）运行各维度检查脚本，抓取各社区站点的线上页面。
2. **自动提单**：发现硬性问题时，向对应项目的 AtomGit 仓库提交 `[GEO <Dim>]` 前缀的 issue；已有未关闭同前缀 issue 时跳过，避免重复提单（`--force` 可强制复检并就地更新 / `/close` 存量 issue）。
3. **报告与看板**：每日扫描报告按维度归档到 `reports/<维度>/<日期>/`（按 issue 引用情况自动清理，见下）；GEO Issue 看板、开发者 Issue 闭环看板由脚本自动生成到 `dashboards/` 并 commit 回本仓库。

## 覆盖项目

openEuler 官网/文档 · openGauss 官网/文档 · MindSpore 官网/文档 · openUBMC 官网/文档 · UnifiedBus · HiFloat

项目唯一数据源是 [`projects.config.json`](projects.config.json)，新增项目只改配置、不改脚本。详见[项目清单](docs/projects.md)。

## 检查维度

| 维度 | 脚本 | 提单前缀 | 定时（UTC） |
|------|------|----------|-------------|
| robots.txt 规范 | `checks/robots-txt/check.mjs` | `[GEO Robots.txt]` | 每日 04:00 |
| llms.txt 规范 | `checks/llms-txt/check.mjs` | `[GEO llms.txt]` | 每日 05:00 |
| Sitemap 属性规范 | `checks/sitemap/check.mjs` | `[GEO Sitemap]` | 每日 04:30 |
| TDK 重复 | `checks/tdk-jsonld/check.mjs --dims=tdk` | `[GEO TDK Duplicate]` | 每周一 03:30 |
| JSON-LD 规范 | `checks/tdk-jsonld/check.mjs --dims=jsonld` | `[GEO JSON-LD]` | 每周一 03:30 |
| HTML 语义化 | `checks/html-semantic/check.mjs` | `[GEO HTML Semantic]` | 每周三 05:30 |
| 失效链接（死链） | `checks/broken-link/check.mjs` | `[GEO Link Check]` | 每周一 06:30 |
| 内容指纹增量检测 | `checks/repo-changes/check.mjs` | `[GEO Incremental *]`（台账滚动） | 每日（self-hosted） |

各维度的判定口径与期望值统一在 `checks/config/check-rules.json` 维护。文档分工：**规范**（对外，供站点方克隆）在 [`specs/`](specs/)；**检测方式与工具说明**（本仓维护者）在各 `checks/<dim>/README.md`；**整改进展与差异点**（人工跟踪）在 [`docs/progress/`](docs/progress/)。总览见 [docs/index.md](docs/index.md)。

## 快速开始

**零依赖**：Node ≥ 18（ESM `.mjs`），无任何运行时依赖，无需 `npm install`，clone 即用。

```bash
# 检查单个项目单个维度
node checks/robots-txt/check.mjs --site=openEuler-portal

# 或使用根 package.json 短命令
pnpm run check:robots
pnpm run check:llms
pnpm run check:tdk-jsonld
pnpm run prune:reports -- --dry   # 预览报告清理（Action 每日自动跑，见 reports-retention.yml）
```

### 带 issue 写回的维度（谨慎运行）

`--submit-issues` 会向外部 AtomGit 仓库真实提 issue。本地无 `ATOMGIT_TOKEN` 时只打印不写回，但 CI / 带 token 环境是真提单。本地验证一律优先：

```bash
# dry-run：只扫描与打印 issue 正文，不写报告文件、不提 issue
node checks/llms-txt/check.mjs --dry-run

# 小范围试跑：单站点 + 限制数量
node checks/tdk-jsonld/check.mjs --site=HiFloat --max=5
```

通用 CLI 参数（手工解析，无参数库）：`--site=<id>`、`--conc=<并发>`、`--max=<N>`、`--skip=<列表>`、`--submit-issues`、`--dry-run`、`--force`。

## 目录结构

2026-12 布局重构（重构决策记录见 [docs/restructure-project-layout.md](docs/restructure-project-layout.md)）后按功能块组织：

```
├── .github/workflows/    # 定时维度检查 + 看板刷新（cron 只在 main 生效；报告回写前自动 prune）
├── specs/                # 各维度规范 + 实现指引 + 整改 skill —— 接替原 specifications 分支，供外部项目克隆（用法见 specs/README.md）
├── checks/               # 检查脚本体系（本仓核心）
│   ├── <dim>/            #   每维度目录：check.mjs + README.md（检测方式与工具说明合一）
│   ├── lib/              #   公共库（http/crawl/sitemap/robots/html/jsonld/atomgit/prune-reports…）
│   ├── config/           #   检查规则 check-rules.json、SLA、服务与责任人映射
│   └── pr-gate/          #   PR 门禁静态检查（自包含，复制到被检项目根运行）
├── dashboards/           # GEO Issue / 开发者 Issue 闭环看板（脚本生成）+ 采集脚本
├── reports/              # 定时报告：<维度>/<YYYY-MM-DD>/（汇总 + 每项目完全版；按 open issue 引用清理）
├── baselines/            # 内容指纹基线 + 增量问题台账（脚本生成物，Action 回写）
├── question-sets/        # AI 平台问答采集的自定义问题集（人工维护，只追加）
├── tools/                # 辅助工具：html-tools/（独立子项目）、internal-link/（09 维度历史分析器与报告）
├── docs/                 # 总览与人工跟踪：index.md、projects.md、分工表.md、progress/<维度>/、archive.md
├── projects.config.json  # 项目唯一数据源（新增项目只改这里）
└── checks/README.md      # 脚本详表与维度接入流程
```

## 看板

| 看板 | 说明 | 刷新 |
|------|------|------|
| [GEO Issue 看板](dashboards/issues-dashboard.md) | 各项目未关闭 `[GEO *]` issue 状态与关联 PR | Action 每日 |
| [开发者 Issue 闭环看板](dashboards/developer-issues-dashboard.md) | 按责任人聚合的闭环率 / 首次响应 / 闭环时长 SLA | Action 每 12 小时 |
| 整体看板 | 已废弃（原 `dashboard/dashboard.md` 依赖 stats，随 2026-12 重构移除）；总览职能由 [docs/index.md](docs/index.md) + `reports/` 承担 | 手工 |

## PR 门禁检查（checks/pr-gate/）

与定时检查互补的**本地静态文件**检查：门禁步骤将 `checks/pr-gate/` 连同 `projects.config.json` 复制到待检项目根运行，按项目 `package.json` 的 `name` 匹配配置中的 `repoInfo.packageName`，未登记则跳过放行。只读本地文件、不联网、不提单，硬性错误退出码 1 拦截 PR。已接入：robots.txt 字段合规、新增页面 TDK / JSON-LD 配置。

## 新增 / 重构检查维度

例行「检查 → 生成完全版报告 → 查重提 issue 到各项目 AtomGit 仓库」的流程以 **TDK 重复维度**（`checks/tdk-jsonld/check.mjs`）为模板实现：查重与写回收敛在 `checks/lib/atomgit.mjs` 的 `precheckExistingIssues` + `reconcileIssue`，新维度直接复用。注意事项：

- issue 标题前缀 `[GEO <Dim>]` 是查重键，改前缀会使旧 issue 查重失效；新维度前缀与 cron 时间不得与既有维度撞车。
- 分支合入 main 前用 `workflow_dispatch`（`site` / `dry_run` / `force_check` 输入）验证。
- 文档落位：规范 → `specs/NN-<dim>/`（复制 `specs/_template/`）；检测方式与工具说明 → `checks/<dim>/README.md`；进展跟踪 → `docs/progress/NN-<dim>/`；workflow 记得带 `prune-reports` 步骤。

细则见 [`checks/README.md`](checks/README.md) 与[总览](docs/index.md)。

## 环境变量 / Secrets

| Secret | 用途 |
|--------|------|
| `ATOMGIT_TOKEN` | 各维度检查提单 + GEO Issue 看板 |
| `HSJ_ATOMGIT_TOKEN` / `HSJ_GITHUB_TOKEN` | 死链检查（clone 镜像仓）与开发者 Issue 闭环看板 |
