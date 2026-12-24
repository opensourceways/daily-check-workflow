# 自定义问题集（AI 平台问答采集）

本目录存放 **按项目分组** 的自定义问题集，供 `scripts/checks/collect-ai-responses.mjs`（定时见 `.github/workflows/ai-responses-check.yml`，每日一次）在 deepseek / 豆包 / 千问三个平台做"平台 API + tavily 联网搜索"问答，采集回复与引用链接，监控问题集反馈。

采集维度 **无合规判定口径、不提 issue**，只按日期归档数据与汇总报告：

- `scheduled-reports/ai-responses/<YYYY-MM-DD>/responses/<问题集文件名>.json` — 完整原始数据（回复全文、引用 URL、搜索命中 URL）
- `scheduled-reports/ai-responses/<YYYY-MM-DD>/report.md` — 汇总报告（每题每平台状态、引用列表、回复摘要）

## 文件与格式

每个问题集一个 JSON 文件（文件名即"问题集标识"，kebab-case），进 git、人工维护：

```json
{
  "name": "openEuler",
  "project": "openEuler-portal",
  "questions": [
    { "id": "q_001", "question": "如何在 openEuler 上安装 Docker？" }
  ]
}
```

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `name` | string | 否 | 显示名（缺省用文件名） |
| `project` | string | 否 | 关联 `projects.config.json` 的项目 `id`（仅用于报告中显示项目名；问题集可跨 portal/docs，不强校验） |
| `questions` | Question[] | 是 | 问题列表（可空，空集只记报告不采集） |

### Question 对象

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `id` | string | 是 | 唯一问题 ID（如 `q_001`）。**一旦分配不得修改，问题删除后 ID 不可复用**（同日断点续采与跨日数据对比都以它为键） |
| `question` | string | 是 | 自然语言问题文本 |

字段均为 ASCII 兼容 JSON；后续若接入 GEO-Assessment 的评分分析，可在此基础上追加 `official_urls` / `category` / `notes` 等字段（格式与其 `questions.json` 对齐）。

## 维护约定

- **只追加、不改 ID**：新增问题追加到末尾；调整措辞会破坏跨日对比（同 ID 的回复无法区分"问题变了"还是"平台反馈变了"），确需调整请新增一个 ID 并删除旧条目。
- 采集记录按 `(question_id, platform)` 归并：同一天内重跑脚本会跳过已 `success`/`timeout` 的条目（断点续采），`--force` 可全量重采。
- 凭据不落仓库：本地放仓库根 `.env`（已 gitignore），CI 走 Action secrets（`TAVILY_API_KEY` / `DEEPSEEK_API_KEY` / `DOUBAO_API_KEY` / `QWEN_API_KEY`）。
