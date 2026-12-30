# AGENTS.md

GEO 优化专项检查仓库：零依赖 Node 脚本（ESM `.mjs`，Node ≥18）+ GitHub Actions，定时抓取各社区站点（openEuler / openGauss / MindSpore / openUBMC / UnifiedBus / HiFloat）检查 GEO 整改合规性，并向各项目 AtomGit 仓库提 `[GEO *]` issue，报告与看板回写本仓库。

- **不是 web 应用**：无依赖安装、无构建、无 lint、无测试套件；`pnpm-lock.yaml` 下没有任何运行时依赖，改完即跑。
- 仓库根即 Node 项目根；脚本按维度存放于 `checks/<dim>/`（`check.mjs` / ai-responses 为 `collect.mjs`），可用 `node checks/<dim>/check.mjs` 直接执行，或走根 `package.json` 的 `check:* / collect:ai-responses / issues-dashboard / developer-issues / prune:reports` 短命令。
- 2026-12 布局重构（决策记录 `docs/restructure-project-layout.md`）后目录按功能块组织：`specs/`（规范+对外 skill）、`checks/`（脚本+库+配置+pr-gate）、`dashboards/`、`reports/`、`baselines/`、`question-sets/`、`tools/`、`docs/`。stats JSON 已整体移除，报告 md 是唯一留存产物。

## 改动前先想到的坑

- **有真实外部副作用的命令勿随手跑**：`--submit-issues` 会向外部仓库提 issue；本地无 `ATOMGIT_TOKEN` 时天然只打印，但 CI/带 token 环境是真写回。`--force` 会更新/`/close` 存量 issue。本地验证一律优先 `--dry-run` + `--site=<小站如 HiFloat> --max=N`。
- **本地跑检查会覆盖当日产物**：测试前注意 `reports/<dim>/<今日>/` 与 `baselines/*.json`。
- **报告清理为引用驱动**（决策 D1，2026-12-31 修订）：open `[GEO *]` issue 正文引用的目录永久保留（issue 关闭前链接必须可点）；闭单/正文刷新孤儿化 >7 天删；从未被引用的（无问题日汇总、ai-responses、incremental 汇总）>30 天删。由独立的 `reports-retention.yml`（每日 23:00 UTC）执行 `checks/lib/prune-reports.mjs`，refs 熔断（不完整/超 36h 未更新→整轮跳过）；`dashboards/report-refs.json` 为看板采集副产物，勿手改。手工预览 `node checks/lib/prune-reports.mjs --dry`。检查类 workflow **不再**内嵌 prune 步骤。
- **`baselines/*/*.json`（指纹基线 + 增量问题台账）与 `dashboards/*.md` 都是脚本生成物**，只许改生成脚本（`checks/repo-changes/check.mjs`、`dashboards/collect-*.mjs`）后重跑，勿手编产物。
- **cron 只在默认分支 `main` 生效**：分支合入 main 前用 `workflow_dispatch` 验证（workflow 的 `site` / `dry_run` / `force_check` 输入）。
- **issue 标题前缀 `[GEO <Dim>]` 是查重键**：改前缀会使旧 issue 查重失效、造成重复提单；新维度的前缀与 cron 时间不得与既有维度撞车（对照表见 skill）。
- 新项目的接入只改 `projects.config.json`，不改脚本；判定口径/期望值调整只改 `checks/config/check-rules.json`，不改脚本内硬编码。
- **UnifiedBus-docs 特殊约定（2026-11-17 确认）**：暂只有测试环境 `unifiedbus.test.osinfra.cn`，sitemap/llms.txt 内部链接指向正式域 `www.unifiedbus.com` 不算问题；该 docs 路径**没有独立 robots.txt**（上线后挂 unifiedbus.com 子路径，sitemap/llms.txt 地址由主域 robots.txt 统一维护）→ 配置里勿给它设 `robotsUrl`（配置了必 404，会被 robots 维度判硬性错误、每日 Action 误提单）。
  - **已知风险（2026-11-17 晚，决策=暂不动配置/脚本，仅记录）**：测试站 sitemap 的 loc 又指回正式域 www.unifiedbus.com，而正式域尚未上线整改（仍是无 SSR 的 SPA 壳，无 title/meta/JSON-LD）→ TDK/JSON-LD 两维度按 loc 抓到的是未上线的正式域页面，结果无效，且"整站缺失/无合法块"属**硬性错误口径，周一 03:30 UTC 的 tdk-jsonld Action 会误提单**。测量恢复有效的条件：站方把测试 sitemap loc 改回 test 域，或正式域完成上线。llms.txt 的 Summary 已上线（2026-11-17），该维度剩余硬性项=体积 168,552 字符超 100k，需拆 `/_llms/` 子索引。
- **重成本的全量抓取维度（`checks/tdk-jsonld/check.mjs`）不做批量快捷入口**，按需手动或走 Action。
- **`check-repo-changes` 四坑**：① openGauss 仓自带 `build` 脚本含 `git fetch --unshallow`，在 blobless 完整仓上直接 exit 128，`incrementalCheck.buildCmd` 必须绕开（现配 `vitepress build app` 为占位，待与站方核对）；**2026-12-11：openGauss-portal `repo` 由 jwzmiao fork 切回官方 `gitcode.com/opengauss/website`（branch v2 两边都有但内容已分叉，fork tip 880eca80 ≠ 官方 05a15622），fork 血统基线已删、首轮对官方重新 baseline-init；自此 openGauss 全部 [GEO *] 维度提单目标为官方仓**；② 该维度依赖持久缓存与本机构建，Action 只能跑 self-hosted `portal-x86`；③ **指纹 payload 必须 ⊇ page-checks 单页检查输入面**（正文/TDK/ld+json/a/img/heading），新增检查维度不同步扩 `page-hash.hashPage` payload 则该维度变更对增量集不可见；④ CI 下 `pnpm install` 默认 `--frozen-lockfile`，被检仓 lockfile 与当前 pnpm 生效配置不一致即秒失败，MindSpore/openUBMC 已钉 `corepack pnpm@10.12.1` 绕开（openUBMC distDir 实为 `packages/website/.output/public`）；HiFloat buildCmd 必须带 `pnpm merge &&` 前缀——新站点构建报错先查这类 lockfile 校验，失败时脚本已转述 stderr 尾部。
- **repo-changes 本机状态文件在 `checks/repo-changes/state/`（gitignore，2026-12 重构前在 `scripts/stats/`）**：self-hosted runner 上属易失缓存，丢失只多跑一轮全量比对，基线真相在 git 的 `baselines/`。

## 关键入口

- `checks/<dim>/`：各维度检查脚本 + 该维度"检测方式/工具与脚本"合一的 README.md；CLI 为手工解析的 `--site --conc --max --skip --submit-issues --dry-run --force`（无参数库，新参数照此风格）。
- `checks/lib/`：公共库；提单查重/写回收敛在 `atomgit.mjs` 的 `precheckExistingIssues` + `reconcileIssue`，新维度直接复用，勿复制私有实现。产物保留清理在 `prune-reports.mjs`。项目源码仓本机同步走 `repo-changes/prepare-repo.mjs`（原 `lib/prepare-repo.sh`，2026-12 转 JS 后随唯一调用方 repo-changes 维度迁入维度目录，不在 lib）。单页检查（tdk/jsonld/a-tag/image-alt/structure 单页投影 + BAD 清单单一来源）走 `lib/page-checks.mjs`，页面指纹走 `lib/page-hash.mjs`（worker_threads 并发）。
- `checks/config/`：`check-rules.json`（判定口径/期望值单一来源）、`issue-sla.json`、`services.json`、`developers.json`、`issue-routing.json`。
- `projects.config.json`：项目唯一数据源（`repo` gitcode URL 可解析出 AtomGit owner/repo；`repoInfo` 供 pr-gate 匹配；`linkScan` 仅死链维度用；顶层 `branch` = 源码仓同步/构建分支、顶层 `distDir` = 构建产物目录，`incrementalCheck`（true 或对象 `{buildCmd,installCmd}`）供内容指纹增量检测维度）。
- `specs/`：各维度**规范文档 + 实现指引 + 整改 skill**，接替原 `specifications` 分支成为对外克隆源（用法见 `specs/README.md`）；本仓检查说明不放这里。
- `docs/`：`index.md`（总览/措施矩阵）、`projects.md`、`分工表.md`、`archive.md`；`docs/progress/<NN-dim>/` = 各维度进展与各项目差异点（人工维护）。
- `question-sets/`：AI 平台问答采集维度（`checks/ai-responses/collect.mjs`，纯数据采集不提单）的自定义问题集，进 git、人工维护（只追加不改 ID），格式见 `question-sets/README.md`；凭据走 env（CI secrets `TAVILY_API_KEY`/`DEEPSEEK_API_KEY`/`DOUBAO_API_KEY`/`QWEN_API_KEY`，本地可仓库根 `.env`，已 gitignore）。
- `.github/workflows/`：定时维度检查 + 看板刷新；多数用 secret `ATOMGIT_TOKEN`，link-check 与开发者看板用 `HSJ_ATOMGIT_TOKEN` / `HSJ_GITHUB_TOKEN`；报告清理由独立的 `reports-retention.yml` 集中执行（检查类 workflow 不再内嵌 prune）。
- `checks/pr-gate/`：PR 门禁，**自包含**（连同 `projects.config.json` 复制到被检项目根运行，`bootstrap.sh` 为被检项目 CI 入口脚本），靠被检项目 `package.json` 的 `name` 匹配 `repoInfo.packageName`，未登记则跳过放行。
- `reports/`：定时报告产物（引用驱动清理）；`dashboards/`：两个 CI 看板 + 采集脚本 + `report-refs.json`。

## 新增/重构检查维度

先加载项目 skill `daily-check-dim-flow`（`.agents/skills/`，含模板实现索引、issue 内嵌简版+完全版挂链约定、AtomGit API 路径不对称、报告 markdown 排版禁忌、接入 checklist 等全部细则），照 TDK 重复维度（`checks/tdk-jsonld/check.mjs`）复制。文档落位两段式：规范 → `specs/NN-<dim>/`（复制 `specs/_template/`）；检测方式/工具说明 → `checks/<dim>/README.md`；进展跟踪 → `docs/progress/NN-<dim>/`。
