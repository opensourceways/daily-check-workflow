# GEO 优化专项

> Generative Engine Optimization —— 面向生成式 AI 的内容可发现性与可解析性优化

## 总览

本项目用于统筹各社区/项目的 GEO 整改措施：规范定义、自动化检查、定时报告、提单跟踪与人工复盘。仓库布局与运行方式见 [根 README](../README.md)。

- 🧾 [GEO Issue 看板](../dashboards/issues-dashboard.md)（各项目未关闭 `[GEO *]` issue 状态与关联 PR，Action 每日自动刷新）
- 🧑‍💻 [开发者 Issue 闭环看板](../dashboards/developer-issues-dashboard.md)（按责任人聚合的 issue 闭环率 / 首次响应 / 闭环时长，Action 每 12 小时自动刷新）
- 🗒 定时检查报告：[reports/](../reports/)（各维度按日期归档，90 天滚动保留）
- 👥 [分工表](分工表.md)（各措施 × 各项目 责任人矩阵 + 整体措施分工）
- 🗂 [项目清单](projects.md) / [项目配置](../projects.config.json) / [服务清单](../checks/config/services.json)（服务名·责任人·仓库）/ [责任人平台 ID 映射](../checks/config/developers.json)
- 🛠 [检查脚本体系](../checks/README.md)
- 📦 [历史归档](archive.md)（SEO 标准及覆盖情况快照）

## 整改措施矩阵

每维度三份文档，分工制（2026-12 布局重构后）：

- **规范**（对外，站点方克隆）：[`specs/NN-<dim>/`](../specs/)
- **检测与工具**（本仓检查实现）：[`checks/<dim>/README.md`](../checks/)
- **进展与差异点**（人工跟踪）：[`docs/progress/NN-<dim>/`](progress/)

### 准入层（GEO 核心：决定 AI 是否能抓取/理解站点）

| 编号 | 措施 | 规范 | 检测 | 进展 |
|------|------|------|------|------|
| 01 | robots.txt | [规范](../specs/01-robots-txt/specification.md) | [检查](../checks/robots-txt/README.md) | [进展](progress/01-robots-txt/进展.md) · [差异](progress/01-robots-txt/各项目差异点.md) |
| 02 | llms.txt | [规范](../specs/02-llms-txt/specification.md) | [检查](../checks/llms-txt/README.md) | [进展](progress/02-llms-txt/进展.md) · [差异](progress/02-llms-txt/各项目差异点.md) |

### 可发现性层

| 编号 | 措施 | 规范 | 检测 | 进展 |
|------|------|------|------|------|
| 03 | sitemap | [规范](../specs/03-sitemap/specification.md) | [检查](../checks/sitemap/README.md) | [进展](progress/03-sitemap/进展.md) · [差异](progress/03-sitemap/各项目差异点.md) |

### AI 可解析层

| 编号 | 措施 | 规范 | 检测 | 进展 |
|------|------|------|------|------|
| 04 | JSON-LD | [规范](../specs/04-json-ld/specification.md) | [检查](../checks/tdk-jsonld/README.md)（与 05 共脚本） | [进展](progress/04-json-ld/进展.md) · [差异](progress/04-json-ld/各项目差异点.md) |

### 内容语义层

| 编号 | 措施 | 规范 | 检测 | 进展 |
|------|------|------|------|------|
| 05 | TDK | [规范](../specs/05-tdk/specification.md) | [检查](../checks/tdk-jsonld/README.md) | [进展](progress/05-tdk/进展.md) · [差异](progress/05-tdk/各项目差异点.md) |
| 06 | a 标签语义 | [规范](../specs/06-a-tag-semantics/specification.md) | [并入 10 附加项](../checks/html-semantic/README.md) | [进展](progress/06-a-tag-semantics/进展.md) · [差异](progress/06-a-tag-semantics/各项目差异点.md) |
| 07 | 标签结构语义化 | [规范](../specs/07-tag-structure-semantics/specification.md) | [并入 10 附加项](../checks/html-semantic/README.md) | [进展](progress/07-tag-structure-semantics/进展.md) · [差异](progress/07-tag-structure-semantics/各项目差异点.md) |
| 08 | 图片 alt 语义 | [规范](../specs/08-image-alt/specification.md) | [并入 10 附加项](../checks/html-semantic/README.md) | [进展](progress/08-image-alt/进展.md) · [差异](progress/08-image-alt/各项目差异点.md) |
| 09 | 站内链接 | [占位](../specs/09-internal-link/specification.md) | 历史工具见 [tools/internal-link](../tools/internal-link/) | — |

### 工程/采集维度（无站方规范）

| 编号 | 措施 | 检测 |
|------|------|------|
| 10 | HTML 语义化（含 06/07/08 附加项） | [检查](../checks/html-semantic/README.md) |
| 11 | 失效链接（死链） | [检查](../checks/broken-link/README.md) |
| 12 | 构建产物内容指纹增量检测 | [检查](../checks/repo-changes/README.md) |
| 13 | AI 平台问答采集 | [采集](../checks/ai-responses/README.md) |

> 新增措施时，复制 [`specs/_template/`](../specs/_template/) 按编号命名，并在 `checks/` 建对应维度目录（见根 README「新增 / 重构检查维度」）。

## 涉及项目

openEuler 官网/文档 · openGauss 官网/文档 · MindSpore 官网/文档 · openUBMC 官网/文档 · UnifiedBus · HiFloat

详见 [项目清单](projects.md) 与 [配置文件](../projects.config.json)。
