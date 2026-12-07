# baselines — check-repo-changes 的跨运行状态（脚本生成物）

本目录存放 `scripts/checks/check-repo-changes.mjs` 维护的两类状态文件，均为**脚本生成物**：只许改脚本后重跑生成（或由其所在 Action 回写 commit），**勿手改**。

| 子目录 | 内容 | 用途 |
|--------|------|------|
| `html-md5/<项目id>.json` | 页面内容指纹基线：`{ route: { md5, firstSeen, lastChanged, commit } }` | 每次构建后与产物指纹比对，判定 added / changed / removed 增量页面 |
| `incremental-issues/<项目id>.json` | 问题台账：`{ dims: { tdk: { route: { details, since, commit } }, jsonld: {...} } }` | `[GEO Incremental TDK]` / `[GEO Incremental JSON-LD]` 滚动 issue 的正文数据源与 close 判据 |

两者都随 Action（`repo-changes-check.yml`）在每日检查后 commit 回本仓库；细则见 `measures/12-repo-changes/` 与 `scripts/README.md`。首轮无基线文件时脚本走 `baseline-init`（全量落盘、不提单）。
