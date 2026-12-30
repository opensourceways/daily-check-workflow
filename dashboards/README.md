# dashboards/ —— 看板

| 看板 | 生成脚本 | 刷新 |
|------|----------|------|
| `issues-dashboard.md`（GEO Issue：各项目未关闭 `[GEO *]` issue 与关联 PR） | `collect-issues.mjs` | `issues-dashboard.yml` 每日 06:00 UTC |
| `developer-issues-dashboard.md`（开发者 Issue 闭环 SLA） | `collect-developer-issues.mjs` | `developer-issues-dashboard.yml` 每 12 小时 |
| `report-refs.json`（open issue 正文引用的报告目录集合，看板采集副产品） | `collect-issues.mjs`（与看板同一轮产出） | `issues-dashboard.yml` 每日 06:00 UTC |

`report-refs.json` 字段：`openRefs`（各项目未关闭 `[GEO *]` issue 正文提取的 `reports/<dim>/<YYYY-MM-DD>` 集合，旧 `scheduled-reports` 路径已归一化）、`everReferenced`（累计曾被引用且磁盘仍存在的目录，供清理时区分"闭单孤儿化 >7 天删"与"从未引用 >30 天删"）、`complete`/`errors`（采集完整性，`reports-retention.yml` 熔断依据）、`updatedAt`（超 36h 未更新亦熔断）。下游消费方为 `checks/lib/prune-reports.mjs`（保留规则详见 `../reports/README.md`）。

本目录文件均为**脚本生成物**，由 Action commit 回本仓库，勿手编；数据口径与参数见各脚本头部注释及 `checks/config/`（issue-sla/services/developers/issue-routing）。

原"整体看板"（`dashboard/dashboard.md` + `generate-dashboard.mjs`）依赖 `scripts/stats/` 聚合，准确性与使用率低，已随 2026-12 布局重构废弃（决策 D2/D3）；总览职能由 `docs/index.md` + `reports/` 最新报告承担，如需整体视图请手工维护。
