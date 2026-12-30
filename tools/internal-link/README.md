# tools/internal-link —— 09 站内链接维度历史工具与报告（保留，不删除）

- `scripts/`：4 个按项目写死的内链分析器（2026-10 前后一次性人工分析用；仅依赖 node 内置模块，可独立 `node scripts/<file>` 运行）。对应整改 agent 版见 `specs/09-internal-link/skills/internal-link-analyzer/`。
- `results/`：4 份分析输出的自包含 HTML 看板（openEuler/openGauss/MindSpore/openUBMC，2026-10 快照，进 git 留存）。

与 11-broken-link（`checks/broken-link/`，例行死链探测）能力互补：本目录面向**站内链接图谱/孤岛页面结构分析**，非常备定时检查；口径背景见 `specs/09-internal-link/specification.md`。2026-12-30 布局重构决策（D4 例外）：整体保留不删。
