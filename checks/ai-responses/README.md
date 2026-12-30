# AI 平台问答采集（数据工程，不提单）

> 本维度为 AI 平台问答数据采集，无对外规范目录；口径以本文为准。本文合并原「检测方式」与「工具与脚本」两份文档（2026-12 布局重构）。

> 定时入口：`.github/workflows/`；通用 CLI：`--site=<id> --conc=<N> --max=<N> --skip=<列表> --submit-issues --dry-run --force`（手工解析，无参数库）。


---

## 检测方式

> 定位：**纯数据采集维度，非合规检查，不提 issue**。监控 `question-sets/` 中人工维护的自定义问题集在 deepseek / 豆包 / 千问三个 AI 平台的回答反馈（回复内容、引用了哪些 URL、引用了多少），为 GEO 优化提供"问题集 → AI 平台反馈"的日常观测数据。采集方式移植自 GEO-Assessment 的平台采样模块（tavily + 各平台 API，仅问答采集逻辑）。

### 检测项

| 检测项 | 检测方式 | 预期结果 | 自动化 |
|--------|----------|----------|--------|
| 问题集有效性 | `question-sets/*.json` 加载校验：`questions` 数组、`id` 唯一、`question` 非空 | 无效问题集记 ❌ 并跳过采集 | ✅ 脚本 |
| 平台凭据 | env 回退链解析（deepseek/doubao/qwen 各自 key + tavily）；缺失平台跳过并记录 | 缺凭据不影响其余平台采集 | ✅ 脚本 |
| 单题问答（核心） | 平台 OpenAI 兼容 API + `web_search` function calling → tavily 检索 → 编号结果回灌 → 最多 3 轮后 `tool_choice="none"` 强制作答（单题总超时 90s 可调） | 每题每平台一条记录：`raw_response` + `citations`（答案 `[n]` 标注实际引用的 URL）+ `searched_urls`（检索命中全集，诊断用） | ✅ 脚本 |
| 引用提取 | 答案文本 `[n]`/`【n】` 标记（支持 `[1][3]`、`[1,2]` 逗号变体）反查检索编号 → URL，按首次出现顺序去重 | 引用列表 = 模型实际引用而非全部搜索命中 | ✅ 脚本 |
| 采集完整性 | 平台 lane 并行 + 逐题顺序；每题完成即时写回 `responses/<set>.json`；同日重跑对已 `success`/`timeout` 条目断点续采（`--force` 重采）；平台认证失败即跳过该平台剩余题目（防逐题重复 401） | 中断/限流不丢已采数据 | ✅ 脚本 |

### 自动化检查

- 采集脚本：`checks/ai-responses/collect.mjs`（`pnpm run collect:ai-responses`）；问答引擎 `checks/lib/ai-platforms.mjs`；工具与参数详见本文
- 定时：`.github/workflows/ai-responses-check.yml`（**每日 08:30 UTC**，北京时间 16:30；`workflow_dispatch` 支持 `set` / `platforms` / `max` / `force` / `dry_run` 输入）
- 凭据 secrets：`TAVILY_API_KEY`、`DEEPSEEK_API_KEY`、`DOUBAO_API_KEY`（火山方舟）、`QWEN_API_KEY`（阿里云百炼）——**合入 main 前需在仓库 secrets 配齐并 workflow_dispatch 验证**
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）

### 不做分析（明确边界）

本维度**只做采集**：每题每平台的回答文本（`raw_response`）与引用的全部链接（`citations`），按日期归档。**不做任何分析**——引用率、官方 URL 命中、回复质量评分等评测逻辑不在本仓库（responses.json 与 GEO-Assessment 格式兼容，需要时可直接接其评分流水线）。

### 人工检查要点

- 问题集维护只追加、不改 ID（跨日数据以 `(question_id, platform)` 为键，见 question-sets/README.md）
- `searched_urls` 有而 `citations` 空 = 检索命中过但模型未引用（采集数据完整性排查用）
- 平台模型名时效性：豆包/千问的默认模型名随版本更替，过期 404 时用 env 覆盖（`DOUBAO_API_MODEL` 等），勿改脚本默认
- 报告内嵌完整 markdown 回复（标题降两级适配报告层级），原始记录（含 `searched_urls` 检索命中全集）见 responses JSON


---

## 工具与脚本

> 定位：**纯数据采集维度，非合规检查**。对 `question-sets/` 中人工维护的自定义问题集，在 deepseek / 豆包 / 千问三个平台做"平台 API + tavily 联网搜索"问答，收集回复文本与引用链接，按日期归档，用于监控问题集中问题的反馈。**无判定口径、不提 issue**。采集引擎移植自本地 GEO-Assessment 项目的 `ask-deepseek-api.py` + `run-platform-chat.py`（仅保留 tavily + 平台 API 问答逻辑，评分/issue/报告分析逻辑不引入）。
> 2026-12-24 首次接入。

### 相关脚本

| 脚本 | 路径 | 功能 | 使用方式 |
|------|------|------|----------|
| collect-ai-responses | checks/ai-responses/collect.mjs | 采集编排：加载 question-sets/*.json → 解析平台凭据（env）→ 平台 lane 并行（平台内逐题顺序）逐题问答 → 即时写回 `responses/<set>.json`（断点续采）→ 生成汇总报告与 stats | `node checks/ai-responses/collect.mjs [--set=X] [--platforms=a,b] [--max=N] [--timeout=S] [--force] [--dry-run]` |
| ai-platforms | checks/lib/ai-platforms.mjs | 三平台问答引擎（与被检站点无关，不读 projects.config.json）：OpenAI 兼容 chat/completions + `web_search` function calling → tavily 检索 → 编号结果回灌 → 最多 3 轮、最后一轮 `tool_choice="none"` 强制作答 → 从答案 `[n]` 标记提取引用 URL。平台差异只在 env 命名/base/model；输出 GEO-Assessment responses.json 兼容记录 | 供 collect-ai-responses 调用 |
| question-sets | question-sets/*.json | 按项目分组的问题集（进 git、人工维护；`project` 字段弱关联 projects.config.json 仅用于报告显示项目名） | 格式与维护约定见 question-sets/README.md |

### 平台与凭据

| 平台 ID | 服务 | 默认 base | 默认模型 | env（回退链） |
|---------|------|-----------|----------|---------------|
| deepseek-api | DeepSeek 开放平台 | `https://api.deepseek.com` | `deepseek-chat` | `DEEPSEEK_API_KEY`→`OPENAI_API_KEY`；`DEEPSEEK_API_BASE`/`DEEPSEEK_API_MODEL` 可覆盖 |
| doubao-api | 火山方舟（Ark） | `https://ark.cn-beijing.volces.com/api/v3` | `doubao-seed-2-1-pro-260915` | `DOUBAO_API_KEY`→`ARK_API_KEY`；`DOUBAO_API_BASE`/`DOUBAO_API_MODEL`（或 `ARK_*`）可覆盖 |
| qwen-api | 阿里云百炼（DashScope） | `https://dashscope.aliyuncs.com/compatible-mode/v1` | `qwen-plus` | `QWEN_API_KEY`→`DASHSCOPE_API_KEY`；`QWEN_API_BASE`/`QWEN_API_MODEL`（或 `DASHSCOPE_*`）可覆盖 |

tavily：`TAVILY_API_KEY`（必填，缺失则全部平台跳过）。模型必须支持 function calling；方舟/百炼的模型名随版本演进，用 env 覆盖即可，勿改脚本默认值。

凭据注入：CI 走 Action secrets（`TAVILY_API_KEY` / `DEEPSEEK_API_KEY` / `DOUBAO_API_KEY` / `QWEN_API_KEY`）；本地可在仓库根 `.env`（已 gitignore，不覆盖已有环境变量）。**注意：无凭据时本地跑通的是"平台跳过+空报告"骨架；真实采集需至少 tavily + 一个平台的 key。**

### collect-ai-responses 参数

| 参数 | 缺省值 | 含义 |
|------|--------|------|
| `--set=<问题集>` | 不传 = 全部 | 只采集指定问题集：匹配 `question-sets/` 下文件名（不含 .json）或其 `project` 字段（大小写不敏感） |
| `--platforms=<a,b,c>` | 全部（deepseek-api,doubao-api,qwen-api） | 平台选择；未配置凭据的平台自动跳过并记录在报告 |
| `--max=N` | `0`（不截断） | 每个问题集截断的题数（试跑省钱用） |
| `--timeout=S` | `90` | 单题总超时秒数（覆盖该题全部 LLM 轮次 + tavily 搜索，超时记 `status=timeout`） |
| `--force` | 关闭 | 全量重采：忽略当日已有条目（默认同日重跑对已 `success`/`timeout` 的 `(question_id, platform)` 条目断点续采跳过） |
| `--dry-run` | 关闭 | 跑完整采集流程（真实调用平台 API）但不写 responses / report 任何文件 |

### 执行流程

```mermaid
flowchart TD
    S(["启动：解析 CLI 参数 + 加载仓库根 .env（不覆盖已有 env）"]) --> TAV{"TAVILY_API_KEY?"}
    TAV -->|"缺失"| SKP["全部平台记 ⏭️ 跳过"]
    TAV -->|"存在"| PLAT["resolvePlatformConfig：逐平台解析 key/base/model<br/>（缺凭据 → skipped 清单）"]
    PLAT --> SETS["加载 question-sets/*.json（--set 过滤）<br/>校验 id 唯一 / question 非空"]
    SETS --> SETLOOP{"取下一个问题集"}

    SETLOOP --> EXIST["读当日 responses/<set>.json<br/>（--force 忽略 → 空集）"]
    EXIST --> DONE["doneKeys = 已 success/timeout 的 (question_id, platform)"]
    DONE --> LANES["平台 lane 并行（Promise.all）<br/>lane 内逐题顺序"]
    LANES --> QLOOP{"lane 内取下一题"}

    QLOOP --> SKIPQ{"已采 / 平台认证失败?"}
    SKIPQ -->|"是"| QLOOP
    SKIPQ -->|"否"| ASK["askPlatformWithTavily（单题多轮循环，见下图2）"]
    ASK --> RES{"status?"}
    RES -->|success| WRT["✓ 记录回复 + citations"]
    RES -->|timeout| WRT2["⚠ 记录 timeout"]
    RES -->|"error（ApiAuthError）"| AUTH["标记该平台认证失败<br/>跳过其剩余题目"]
    RES -->|"error（其他）"| WRT3["✗ 记录 error，继续下一题"]
    WRT --> SAVE["即时写回 responses/<set>.json<br/>（按 (question_id, platform) 合并替换；串行写队列防交叉写坏）"]
    WRT2 --> SAVE
    WRT3 --> SAVE
    SAVE --> QLOOP

    QLOOP -->|"题尽"| RPT["写 report.md（总览 + 每题每平台引用清单/摘要）<br/>（--dry-run 全部不写）"]
```

```mermaid
flowchart TD
    A["messages = [system 要求 [n] 标注引用, 用户问题]<br/>tools = [web_search（function calling）]"] --> R{"round 0..3"}
    R -->|"round < 3"| CALL["POST chat/completions<br/>（平台 OpenAI 兼容端点）"]
    R -->|"round 3（最终轮）"| FINAL["追加『检索已结束，直接作答』<br/>tool_choice=none（tools 仍声明，防部分模型打印原始 tool 标记）"]
    FINAL --> CALL
    CALL --> MSG{"响应带 tool_calls?"}
    MSG -->|"否"| ANS["答案文本 → 从 [n] 标记反查 URL<br/>= citations（按首现顺序去重）"]
    MSG -->|"是"| TAVQ["逐 tool call：POST api.tavily.com/search<br/>（max_results=5, basic）→ 新 URL 分配全局编号 [n] 标题/URL/摘要(1200字) 回灌"]
    TAVQ --> R
    ANS --> OUT["记录 {question_id, platform, query, timestamp,<br/>raw_response, citations, searched_urls,<br/>model: '<model> (api+tavily)', status: success}"]
```

### 输出产物

| 产物 | 路径 | 进 git | 说明 |
|------|------|--------|------|
| 原始数据 | `reports/ai-responses/<date>/responses/<问题集>.json` | ✅（Action 回写） | GEO-Assessment responses.json 兼容格式（`{metadata, responses[]}`），后续可直接接其评分分析 |
| 汇总报告 | `reports/ai-responses/<date>/report.md` | ✅（Action 回写） | 总览表（问题集 × 平台采集状态）+ 每题每平台状态/模型/引用的全部链接/完整 markdown 回复（标题降级适配报告层级） |

### 已知边界

- **不等于平台 web 端行为**：三平台统一用 tavily 作搜索源，采集到的是"模型对 tavily 检索结果的回答与引用"，不等于各平台 web 产品自研检索（DeepSeek web、豆包联网、千问网页版）给出的内容。
- **成本**：每题 = 1 次必答 LLM 调用 + 最多 3 轮搜索（每轮 1 次 tavily + 1 次回灌调用）；题集 × 平台线性放大，题集扩张时注意配额。
- **平台限流**：lane 内逐题顺序已规避单平台并发限流；跨平台并行共享 tavily 配额，题集很大时如遇 tavily 429 再考虑加平台间错峰。
- **断点续采仅当日有效**：跨日 responses 落新日期目录，全量重采（每日监控语义即如此）；如需历史对比，用各日期目录数据自行分析。
