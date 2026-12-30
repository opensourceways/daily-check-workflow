# 新增维度文档模板

复制本目录为 `specs/NN-<dim>/`（编号顺延），按 GEO 文档两段式约定：

- **specs/NN-<dim>/**（本目录，面向站方/外部克隆）：`specification.md` + `implementation.md`（可选，项目侧实现指引）+ `skills/<skill>/`（可选，整改 agent）。纯工程/采集维度（如 11/12/13）无站方规范，不在 specs 建目录。
- **checks/<dim>/**（本仓工程侧）：`check.mjs` + `README.md`（判定口径、脚本参数表、执行流程 mermaid、报告/提单说明，原"检测方式 + 工具与脚本"两段合一）。
- **docs/progress/NN-<dim>/**（人工跟踪）：`进展.md`、`各项目差异点.md`。

接入流程细则见仓库 skill `daily-check-dim-flow` 与根 `README.md`。
