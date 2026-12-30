# checks/ —— 检查脚本体系

GEO 专项各维度例行检查的实现（零依赖 ESM `.mjs`，Node ≥ 18）。每维度一个目录：`check.mjs`（入口）+ `README.md`（判定口径、参数表、执行流程、报告/提单说明）。公共库在 `lib/`，规则配置在 `config/`，PR 门禁在 `pr-gate/`。

## 脚本一览

| 维度目录 | 脚本 | 功能 | 产物 |
|----------|------|------|------|
| `robots-txt/` | check.mjs | robots.txt 规范巡检（可访问性/字段/整站禁用/Content-Signal） | `reports/robotstxt/<date>/` + 提单 `[GEO Robots.txt]` |
| `llms-txt/` | check.mjs | llms.txt 规范巡检（结构/覆盖率/llms-full/发现头/robots 联动/抽样链接） | `reports/llms/<date>/` + 提单 `[GEO llms.txt]` |
| `sitemap/` | check.mjs | sitemap 属性规范（index 递归/newVersions/xhtml:link/loc 域名/lastmod） | `reports/sitemap/<date>/` + 提单 `[GEO Sitemap]` |
| `tdk-jsonld/` | check.mjs | **TDK 重复 + JSON-LD 合并全量检查**（模板实现；sitemap 全量逐页抓取两维度共用；`--dims=` 选维度；TDK 白名单/canonical 豁免；JSON-LD 硬性/告警分级） | `reports/tdk/`、`reports/jsonld/` + 提单 `[GEO TDK Duplicate]` / `[GEO JSON-LD]` |
| `html-semantic/` | check.mjs | HTML 语义化规范抽查（10「检查细节」为核心 + 06/07/08 附加项） | `reports/semantic/<date>/` + 提单 `[GEO HTML Semantic]` |
| `broken-link/` | check.mjs | 失效链接检测（clone 镜像源码仓 → URL 提取去重 → HEAD/GET 探测；提单口径 `links.issueStatuses` 默认仅 404） | `reports/links/<date>/` + 提单 `[GEO Link Check]` |
| `repo-changes/` | check.mjs | 构建产物内容指纹增量检测（ls-remote 上游感知 → 本机构建 → `<main>` 文本 MD5 与 `baselines/` 比对 → 增量页单页检查 + 问题台账滚动提单） | `baselines/`（回写）+ `reports/incremental/<date>/`；本机缓存 `state/`（gitignore） |
| `ai-responses/` | collect.mjs | AI 平台问答采集（deepseek/豆包/千问 + tavily 联网搜索；纯数据采集不提单；问题集见 `question-sets/`） | `reports/ai-responses/<date>/` |
| `lib/` | — | 公共库：http/crawl/sitemap/robots/html/jsonld/atomgit/gitcode/github/link-scan/page-checks/page-hash/tdk-dup/config/**prune-reports**（引用驱动清理） | — |
| `config/` | — | `check-rules.json`（判定口径/期望值）、`issue-sla.json`、`services.json`、`developers.json`、`issue-routing.json` | — |
| `pr-gate/` | check-robots.mjs、check-new-page-tdk.mjs | PR 门禁静态检查（**自包含**：连同 `projects.config.json` 复制到被检项目根运行；`bootstrap.sh` 为被检项目 CI 入口） | 退出码拦截，不写产物 |

stats JSON 已随 2026-12 布局重构整体移除（决策 D3）：报告 md 是唯一留存产物，明细超出展示上限部分仅计数。

## 通用 CLI 参数

手工解析（无参数库），各维度脚本共有子集：`--site=<id>`、`--conc=<N>`、`--max=<N>`、`--skip=<列表>`、`--submit-issues`、`--dry-run`、`--force`；维度特有参数见各自 README。

**有真实外部副作用**：`--submit-issues` 会向外部仓库提 issue；本地无 `ATOMGIT_TOKEN` 时天然只打印。本地验证一律 `--dry-run` + 小站限量。

## 新增维度接入流程

1. 复制 `specs/_template/` → `specs/NN-<dim>/`，写规范（对外）。
2. 建 `checks/<dim>/`：入口脚本以 **tdk-jsonld 维度为模板**（`check.mjs`），复用 `lib/atomgit.mjs` 的 `precheckExistingIssues` + `reconcileIssue` 完成查重与写回，勿复制私有实现。
3. 写 `checks/<dim>/README.md`（原"检测方式 + 工具与脚本"合一：判定口径、参数表、执行流程 mermaid、报告/提单说明）。
4. 复制既有 workflow yml 改名：cron、提单前缀不得与既有维度撞车；**无需 prune 步骤**——报告清理由 `reports-retention.yml` 集中执行（open issue 引用保留，闭单 7 天、无引用 30 天删）。
5. 更新根 `package.json` 短命令、根 README 维度表、`docs/index.md` 矩阵、本表。
6. 重成本全量抓取维度**不要**加批量快捷命令，按需手动或走 Action。

细则见仓库 skill `daily-check-dim-flow`（`.agents/skills/`）。

## 项目源码仓本机同步

`repo-changes/prepare-repo.mjs`（repo-changes 维度专用同步原语，2026-12 由 `lib/prepare-repo.sh` 转 JS 并迁入维度目录）：不存在→blobless clone，存在→目标分支增量 fetch + 丢弃未提交改动 + `checkout -f -B` 强对齐 origin；缓存到 `/tmp/.cache/geo-bot/projects/`。CLI `node checks/repo-changes/prepare-repo.mjs [id...|--all|--print-plan|--print-dest-root]`；`check.mjs` 直接 import `destRoot/resolvePlan/syncProject`。
