# reports/ —— 定时检查报告

各维度 Action 每日/每周回写的报告归档：`reports/<dim>/<YYYY-MM-DD>/`（汇总 `report.md`、明细 `detail.md`、每问题项目 `<ID>-full.md`）。

## 保留策略（引用驱动，2026-12-31 修订决策 D1）

由 `reports-retention.yml` 每日执行 `checks/lib/prune-reports.mjs`（refs 来自 `dashboards/report-refs.json`，即 GEO Issue 看板采集的副产物）：

1. 被 **open** `[GEO *]` issue 正文引用的目录 → **永久保留**（issue 关闭前站方随时要点报告链接）；
2. 未被 open 引用的（链接方已关闭、或 `--force` 刷新正文后孤儿化）→ 目录日期超 **7 天**删（宽限覆盖"提单晚于当日看板采集"的先删后 pin 竞态）；
3. 从未被任何 issue 引用的（无问题日的汇总 `report.md`、ai-responses、incremental 汇总）→ 超 **30 天**删（留趋势回看窗口）。

熔断保护：refs 不完整（某项目采集失败）、超 36h 未更新或文件缺失时整轮跳过删除（缺失时回退纯时间模式 `>90 天`，仅作 refs 建立前的过渡安全网）。

维度子目录名（`tdk` `jsonld` `llms` `robotstxt` `sitemap` `semantic` `links` `incremental` `ai-responses`）沿用 2026-12 布局重构前的 `scheduled-reports/` 命名不变，仅顶层目录由 `scheduled-reports/` 更名为 `reports/`。

## 存量旧链接追溯（2026-12 重构前）

已提 issue 正文里的旧 blob 链接（`/blob/main/scheduled-reports/...`、`/blob/main/measures/...`、`/blob/main/dashboard/...` 等）在重构合入 main 后会 404。追溯方法：把 URL 中的 `/blob/main/` 替换为 **`/blob/legacy-layout/`**（重构前最终结构的归档 tag，锚定合入前的 main 最后一跑），即可直接访问原文，无需翻 git 历史。

例：
`.../blob/main/scheduled-reports/tdk/2026-11-02/openEuler-portal-full.md`
→ `.../blob/legacy-layout/scheduled-reports/tdk/2026-11-02/openEuler-portal-full.md`
