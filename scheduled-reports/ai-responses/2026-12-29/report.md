# AI 平台问答采集报告

- 采集时间：2026-12-29T16:40:49.531Z
- 问题集：question-sets/ 下 4 个（共 12 个问题）
- 平台：deepseek-api / doubao-api / qwen-api（统一 `api + tavily` 联网搜索方案；回复以 markdown 原文内嵌于本报告，原始记录（含 `searched_urls` 检索命中全集）见本目录 `responses/<问题集>.json`）
- 运行模式：采集（断点续采：同日已 success/timeout 的条目跳过）
- 跳过平台：doubao-api（未配置凭据（DOUBAO_API_KEY / ARK_API_KEY））；qwen-api（未配置凭据（QWEN_API_KEY / DASHSCOPE_API_KEY））
- 机器可读结果：scripts/stats/ai-responses-stats.json

## 总览

| 问题集 | 问题数 | deepseek-api | doubao-api | qwen-api |
| --- | --- | --- | --- | --- |
| MindSpore（MindSpore-portal） | 3 | 3/3 ✅ | ⏭️ 未配置凭据 | ⏭️ 未配置凭据 |
| openEuler（openEuler-portal） | 3 | 3/3 ✅ | ⏭️ 未配置凭据 | ⏭️ 未配置凭据 |
| openGauss（openGauss-portal） | 3 | 3/3 ✅ | ⏭️ 未配置凭据 | ⏭️ 未配置凭据 |
| openUBMC（openUBMC-portal） | 3 | 3/3 ✅ | ⏭️ 未配置凭据 | ⏭️ 未配置凭据 |

## 各问题集明细

### MindSpore（MindSpore-portal · MindSpore 官网）

#### q_001 MindSpore官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 5 |

引用链接：

- **deepseek-api**：
  1. https://blog.csdn.net/Kenji_Shinji/article/details/126221498
  2. https://zhuanlan.zhihu.com/p/505794142
  3. https://www.hiascend.com/forum/thread-0254122007639293043-1-1.html
  4. https://www.mindspore.cn/technology-blogs/zh/1620
  5. https://www.mindspore.cn/news/detail?id=3714

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

根据检索结果，我未找到任何对 MindSpore 官网“AI 亲和度”的量化评测或评分数据。以下是检索到的与官网 AI 相关能力有关的信息：

**官网上的 AI 相关功能**

- MindSpore 社区有“易点通”智能问答机器人项目，由易用性 SIG 发起，目标是接受用户问题查询、自动帮助开发者找到答案，覆盖 80% 以上常见问题，功能包括问题答案查询、多轮对话交互和问答推荐 [9]。
- 该机器人基于 MindSpore 框架提供的机器学习能力，整合了 MindSpore 资料文档、教程和 FAQ 等学习资料，通过问答交互让用户快速获取答案 [10]。
- 官网教程页面提供“查看源文件”“下载 Notebook”“在线运行”三个图标，其中“在线运行”可跳转到华为云 ModelArts 环境直接运行教程 Notebook [15]。
- 官网文档提供版本切换和搜索框，可快速查询 API 文档，并提供 TensorFlow/PyTorch 的 API 映射表与迁移指南 [13]。
- 有开发者基于 MindSpore 和 DeepSeek 构建了 Agent+RAG 问答系统，用于解析 MindSpore 设计概览 PDF 文档并做智能问答 [6]。

**未找到的内容**

- 检索结果中没有关于 MindSpore 官网“AI 亲和度”的具体评分、评测报告或官方指标说明。
- 检索结果中也没有官网当前是否已上线 AI 搜索/AI 助手（如大模型驱动的站内问答）的明确说明，仅有上述社区开源机器人项目和第三方博客介绍。

如果你说的“AI 亲和度”是指某个具体评测维度（例如 AI 搜索引擎对 mindspore.cn 的收录与引用友好度、结构化数据/llms.txt 支持等），请说明具体口径，我可以再针对性检索。

#### q_002 MindSpore官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 18 |

引用链接：

- **deepseek-api**：
  1. https://developer.aliyun.com/article/1765696
  2. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  3. https://blog.csdn.net/snowball_li/article/details/157028278
  4. https://www.qdgrowth.cn/whitepaper-detail.html
  5. https://smart-link.com.tw/reports/llms-txt-vs-robots-txt
  6. https://www.airanklab.com/zh-CN/blog/llms-txt-shi-shenme-ai-robots-txt-peizhi-zhinan
  7. https://ahha.com.tw/blog/llms-txt-explained
  8. https://www.mindspore.cn/view
  9. https://www.mindspore.cn
  10. https://www.mindspore.cn/docs//zh-CN/r2.3.0/design/overview.html
  11. https://www.mindspore.cn/docs/programming_guide/zh-CN/r1.6/architecture.html
  12. https://www.mindspore.cn/docs/zh-CN/r2.2/search.html
  13. https://www.mindspore.cn/docs/en/master/search.html
  14. https://www.mindspore.cn/docs/zh-CN/r2.4.1/migration_guide/faq.html
  15. https://www.mindspore.cn/docs/zh-CN/r2.4.0/migration_guide/faq.html
  16. https://www.mindspore.cn/docs/zh-CN/r2.0.0-alpha/migration_guide/faq.html
  17. https://www.mindspore.cn/docs/zh-CN/r0.7/FAQ.html
  18. https://www.mindspore.cn/docs/zh-CN/master/api_python/mint/mindspore.mint.nn.BatchNorm1d.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 先说明检索边界

我检索了 MindSpore 官网（mindspore.cn）的公开页面，以及 GEO 的定义和常见做法。**检索结果中没有任何针对 MindSpore 官网 GEO 表现的评测、审计或第三方分析**，因此无法给出“做得好/不好”的量化结论。下面只基于检索到的官网页面特征，对照 GEO 的通用要求做定性判断，并明确标注哪些是“未找到依据”。

##### GEO 的通用要求（作为对照基准）

GEO（Generative Engine Optimization，生成式引擎优化）指通过调整内容的语义结构、信息层级、权威性信号与关键词布局，使内容更易被大语言模型抓取、理解、引用，并被作为“标准答案”的一部分输出；它追求的是“被 AI 直接引用”的概率，而非关键词排名 [6]。其关键信号包括结构化排版、数据可溯源、权威引用、直接回答用户问题 [7]。具体落地手段包括：清晰的 H1/H2/H3 层级、问答式标题与 FAQ 块、开头或结尾的精炼摘要、列表/表格等结构化表达 [10]；以及 Schema.org + JSON-LD 结构化数据标记，其中 FAQPage 被描述为“AI 高频引用的富信息源” [13]。此外还有面向 AI 的内容指引文件 llms.txt，用于告诉 LLM 哪些页面值得优先理解与引用 [16][18][19]。

##### MindSpore 官网的现状（检索到的事实）

**内容与结构方面：**
- 官网首页以“产品全景”形式列出核心框架、套件及工具，每个条目附“文档代码仓”链接 [1]；首页还设有“知识地图”“教程学习”“快速入门”“课程资源”等学习入口 [4]。
- 文档站按版本组织（如 r1.6、r2.0.0-alpha、r2.2、r2.3.0、r2.4.0、r2.4.1、master），并有中英文两套 [21][22][23][25][26]。
- 文档中存在大量问答式内容，例如迁移指南 FAQ 以“Q: … A: …”形式逐条列出环境准备、数据处理、梯度求导、调试调优等问题与解答 [26][27]；另有独立的 FAQ 章节 [28][30]。
- 文档页有清晰的层级导航（设计、API、API 映射、迁移指南、FAQ、RELEASE NOTES 等）[23][29]。
- 文档页提供“查看源文件”链接 [22][26]。

**技术实现方面：**
- 文档站搜索页依赖 JavaScript，页面内含“请启用 JavaScript 以便使用搜索功能”的提示 [23][25]。
- 官网使用 Cookie（含第三方 Cookie），并提供“全部接受/全部拒绝/管理 Cookie”选项 [1]。

##### 优点（基于上述事实的推断）

1. **FAQ/问答式内容体量大且成体系**：迁移指南 FAQ 以标准 Q/A 结构覆盖安装、数据处理、梯度求导、调试调优等主题 [26][27]，与 GEO 强调的“问答式标题和 FAQ 块，方便 AI 识别‘用户提问→回答’结构”高度契合 [10]。
2. **文档层级清晰、导航完整**：设计、API、API 映射、迁移指南、FAQ、Release Notes 的分区明确 [23]，符合“使用标题明确段落边界”的结构化要求 [10]。
3. **权威信源属性强**：内容承载于官方域名 mindspore.cn，且提供“查看源文件”便于溯源 [22][26]，契合 GEO 中“权威来源、数据可溯源”的信号要求 [7][13]。
4. **版本化与中英双语覆盖**：多版本、双语文档 [21][25] 有利于不同语言、不同版本问题的检索命中。
5. **首页信息架构面向“产品全景”**：核心框架、套件、工具分类罗列并附代码仓链接 [1]，实体关系明确，便于模型识别产品矩阵。

##### 缺点与风险（基于上述事实的推断）

1. **结构化数据标记情况未找到依据**：检索结果中未见 MindSpore 官网使用 Schema.org / JSON-LD（如 FAQPage、Article、Organization）的任何证据，也未找到相关校验结果。而结构化数据被普遍视为 GEO 最基础、最可落地的技术动作 [13]。**此项为“未找到依据”，不能断言其未部署，但公开检索中无佐证。**
2. **llms.txt / robots.txt 情况未找到依据**：检索结果中没有 mindspore.cn 的 llms.txt 或 robots.txt 内容。llms.txt 被描述为帮助 AI 爬虫优先识别权威页面的正向指引 [18][19]，缺失则意味着 AI 需自行推断页面质量 [18]。**同样属于未找到依据，非确证缺失。**
3. **搜索功能依赖 JavaScript**：文档搜索页明确提示需启用 JavaScript [23][25]。对不执行 JS 的抓取/解析链路而言，站内检索入口不可用，可能影响内容发现效率。
4. **版本碎片化可能稀释权威信号**：同一主题在 r1.6、r2.0.0-alpha、r2.2、r2.3.0、r2.4.0、r2.4.1、master 等多个版本路径下重复出现 [21][22][23][26][27][28]，GEO 强调“口径一致”与权威性信号 [6]，多版本并存可能让模型难以判断哪一版是规范答案。
5. **Cookie 弹窗与第三方 Cookie**：官网存在 Cookie 同意层 [1]，对首屏内容提取可能构成干扰（此为一般性推断，检索结果未给出其对 AI 抓取影响的具体数据）。
6. **缺少面向 AI 的摘要式内容**：检索到的首页与文档页以导航、目录、问答条目为主 [1][4][23]，未见“开头或结尾提供精炼摘要”这类便于模型快速抓取核心的写法 [10]。**此项为基于所见页面的观察，未做全站核查。**

##### 结论

- **能确认的**：MindSpore 官网在“内容侧”具备较好的 GEO 基础——官方权威域名、清晰的文档层级、成体系的 Q/A 式 FAQ、多版本与双语覆盖、可溯源源文件链接 [1][4][22][23][26]。
- **无法确认的**：Schema.org/JSON-LD 标记、llms.txt、robots.txt 对 AI 爬虫的策略、以及任何“被 AI 引用率”的实测数据，检索结果中均**未找到依据**。
- **建议的验证方式**（超出本次检索范围，仅作提示）：直接抓取 mindspore.cn 的 robots.txt、llms.txt 与页面 HTML 源码检查 JSON-LD，并用 Google Rich Results Test 等工具校验 [13]。

如果你需要，我可以再针对“mindspore.cn 是否部署 JSON-LD / llms.txt”做一次定向检索。

#### q_003 MindSpore官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 5 |

引用链接：

- **deepseek-api**：
  1. https://gitlink.org.cn/selinax/docs
  2. https://www.mindspore.cn/docs/zh-CN/stable/api_python/mindspore.scipy.html
  3. https://developer.huaweicloud.com/tags/200751/post_1
  4. https://www.mindspore.cn/tutorials/zh-CN/r2.3.1/beginner/accelerate_with_static_graph.html
  5. https://blog.csdn.net/m0_73546954/article/details/140027898

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

根据检索结果，我无法确认 MindSpore 官网（mindspore.cn）整体是否采用静态化页面部署；检索结果中没有关于该站点部署架构（静态化、SSR、CDN 等）的官方说明。以下是我能找到的、与“静态化”相关的间接线索：

**可以确认的部分：文档页面是静态生成的 HTML**

- MindSpore 的教程和 API 文档由 Sphinx 工具生成，构建后输出到 `build_zh_cn/html` 目录，其中存放生成后的文档网页，打开 `index.html` 即可查看 [14]。
- 文档页面页脚明确标注“利用 Sphinx 构建，使用的主题由 Read the Docs 开发” [11]，说明文档站点是 Sphinx 预构建的静态 HTML 产物。
- 社区讨论也提到在 docs 仓执行 `make html` 生成 API 文档目录 [12]。

**未找到依据的部分**

- 官网首页、社区、博客等非文档页面的渲染方式（是否静态化、是否使用 CDN、是否 SSR）——检索结果中未找到任何说明。
- 官网整体的部署/技术栈信息——检索结果中未找到。

**补充说明**：检索中大量出现的“静态图”是 MindSpore 框架的计算图运行模式（Graph 模式），与网站页面静态化无关 [1][3]，请注意区分。

如需确认官网整体是否静态化，建议直接查看页面响应头（如 `Cache-Control`、`Server`、`X-Cache` 等）或查阅 MindSpore 官网仓库的构建配置。

### openEuler（openEuler-portal · openEuler 官网）

#### q_001 openEuler官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 12 |

引用链接：

- **deepseek-api**：
  1. https://www.openeuler.org/llms.txt
  2. https://www.openeuler.org/llms-full.txt
  3. https://blog.csdn.net/haokeji2013/article/details/167163595
  4. https://www.openeuler.org/zh/news/20260806-June%20Monthly%20Report/20260806-July%20Monthly%20Report
  5. https://www.openeuler.org/zh/blog/openEuler-portal-mcp
  6. https://forum.openeuler.org/t/topic/19011
  7. https://mcpservers.org/servers/openeuler-mirror/mcp-servers
  8. https://www.openeuler.org/zh/projects/intelligence
  9. https://www.openeuler.org/en/projects/intelligence
  10. https://www.openeuler.org/zh
  11. https://docs.openeuler.org/zh/docs/24.03_LTS_SP1/server/releasenotes/releasenotes/key_features.html
  12. https://docs.openeuler.org/zh/docs/22.03_LTS_SP4/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### openEuler 官网的 AI 亲和度：整体较高，且有明确的“面向 AI Agent”设计

根据检索到的资料，openEuler 官网在 AI 亲和度（即对 AI 爬虫、AI 助手和 Agent 的友好程度）方面做了不少针对性建设，具体体现在以下几个层面：

###### 1. 提供 llms.txt / llms-full.txt，属于典型的“AI 友好站点”做法
- 官网根目录下存在 `https://www.openeuler.org/llms.txt`，内容为站点目录索引，包含 H1 站名、摘要和分节链接列表，每条链接都附有说明 [10]。
- 同时存在 `https://www.openeuler.org/llms-full.txt`，提供全文级内容，供大模型直接读取 [1]。
- 按业界通行做法，`llms.txt` 是放在站点根目录的 Markdown 索引文件，用于告诉 AI 爬虫优先读取哪些页面；`llms-full.txt` 则把长文本直接展开，省去逐页抓取成本，两者定位互补 [11]。openEuler 官网同时具备这两个文件，说明它已按这一约定做了适配。

###### 2. 社区政策明确“对人类开发者和 AI Agent 同等友好”
- openEuler 社区发布《生成式AI工具使用与开源贡献策略》，核心原则之一是“开放、AI 开发导向”，明确表示致力于构建一个对人类开发者和 AI Agent 同等友好的智能开源生态，欢迎开发者和自动化 Agent 深度参与代码编写、文档翻译、测试用例生成、运维自动化等贡献 [1][6]。
- 该策略还要求 AI 辅助贡献通过 Agent 平台、模型、Prompt 摘要等元数据完整披露，并遵循 CLA 法律合规框架、Agent 规范 Prompt 等规则 [10]。
- 策略中专门制定了面向 AI 编程助手和自动化 Agent（如自动 PR 审查、自动修复 Agent）的“Standard Prompt”，以确保其遵守社区政策 [1]。

###### 3. 提供 MCP Server，让 AI 助手可直接查询官网数据
- 社区开发了 openEuler Portal MCP Server，提供 openEuler 官网相关信息的查询能力，目前仍在持续迭代 [16]。
- 通过该 MCP Server，用户可在 AI 对话中用自然语言提问，AI 助手会自动调用合适的工具，从 openEuler 官网实时获取准确数据，覆盖查询 SIG 组织架构、检索安全漏洞、获取下载地址、了解社区成员信息等场景 [14][16]。
- 该 MCP Server 提供 4 个工具函数，兼容 Claude Code、Cursor、Cline、Trae-CN 等支持 MCP 协议的客户端 [16]。
- 此外还有 openEuler MCP Servers 仓库，聚焦操作系统领域，结合 DevStation、EulerCopilot 改善 openEuler 交互体验 [18]。

###### 4. 官网本身提供 AI 能力入口
- 官网设有“openEuler 智能化解决方案”页面，提供 Witty Assistant 智能助手（CLI/Web 用户手册）、XPU Turbo、AI 全栈（AI 容器镜像、AI 大模型服务镜像）等资源 [5]。
- 官网英文版介绍 openEuler Intelligence 为基于 openEuler 的综合大语言模型平台，支持对接 OpenAI API、创建本地知识库、注册语义接口和 MCP 服务、开发 Agent 应用与工作流，提供 Web 和客户端两种版本 [12]。
- 官网首页导航中设有 SkillHub（探索、评估、贡献 openEuler 技能）入口 [7]。

###### 5. 内容层面也做了 AI 就绪度建设
- 文档中设有“AI 专项”关键特性，涵盖 OS for AI（兼容 NVIDIA、Ascend 等算力平台，兼容 CANN、CUDA 及 TensorFlow、PyTorch、MindSpore 等框架）和 AI for OS（openEuler Copilot System 智能问答、代码辅助生成、智能运维等）[3][4]。
- 社区月度报告显示，社区围绕 AI 与操作系统融合持续探索，增强 Agentic AI 场景适配能力，并布局 AI 原生软件工程、AI Agent 交互平台、系统 Agent 及智能调优等方向 [6]。

###### 小结
综合来看，openEuler 官网的 AI 亲和度**属于较高水平**：既有 `llms.txt`/`llms-full.txt` 这类面向大模型的标准索引文件 [1][10]，也有 MCP Server 让 AI 助手能实时查询官网数据 [14][16]，社区层面还发布了专门的生成式 AI 贡献策略并明确“对人类开发者和 AI Agent 同等友好” [1][6]。

需要说明的是，检索结果中**未找到**对 openEuler 官网 AI 亲和度的第三方量化评分或排名数据，以上判断基于官网自身提供的 AI 友好设施与社区政策文件。

#### q_002 openEuler官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 19 |

引用链接：

- **deepseek-api**：
  1. https://agentboardai.app/site/openeuler.org
  2. https://www.openeuler.org/llms.txt
  3. https://www.openeuler.org/llms-full.txt
  4. https://www.sohu.com/a/1094479833_122677562
  5. https://isagentready.com/en/scan/openeuler.org?export=markdown
  6. https://www.modb.pro/db/1909060196618481664
  7. https://www.openeuler.org/zh/news/openEuler/20250407-yb/20250407-yb
  8. https://my.oschina.net/u/4649096/blog/18099672
  9. https://www.cndba.cn/cndba/dave/article/131869
  10. https://www.openeuler.org/zh/news/openEuler/20250410-odd4/20250410-odd4.html
  11. https://www.openeuler.org/zh/news/20250530-dyb/20250530-dyb
  12. https://www.openeuler.org/whitepaper/openEuler%2025.03%20%E6%8A%80%E6%9C%AF%E7%99%BD%E7%9A%AE%E4%B9%A6.pdf
  13. https://juejin.cn/post/7135079711301959693
  14. https://seeklab.io/zh/blog/llmstxt-2026
  15. https://www.xictraq.com/en/blog/json-ld-vs-jsonl-data-formats-websites
  16. https://news.pedaily.cn/20261207/144899.shtml
  17. https://zhubao315.github.io/uSkill/skills-from-vault/s3/uskill-aeo-optimizer/references/source
  18. https://openeuler.csdn.net/6aadf2cbe4bab96c93ac04eb.html
  19. https://www.aigtq.com/geo

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

#### openEuler 官网 GEO 现状评估

##### 一、总体判断

从检索结果看，openEuler 官网在 GEO 的**技术基建层面已有明显投入**，尤其是 `llms.txt` 和 `llms-full.txt` 的部署，以及官网搜索系统的语义化升级；但在**站点级结构化数据完整性、实体链接、sitemap 规范性**等方面存在可查证的短板。第三方扫描工具给出的整体"agent-ready"评分为 D（20/100）[15]。

需要说明的是，检索结果中**没有** openEuler 官方发布的 GEO 专项说明或自评报告，以下判断均基于公开可查的站点文件与第三方扫描结果。

---

##### 二、做得好的地方（优点）

###### 1. 已部署 llms.txt 与 llms-full.txt，且内容体量可观

- 官网根目录存在 `/llms.txt`，第三方扫描确认其存在，大小为 267190 字符 [15]。
- 该文件包含站点定位描述、目录结构，并逐条列出核心页面及其用途说明，例如社区年报、社区章程、行为准则、贡献攻略、AI 算力卡兼容性列表、模型验证报告等 [11]。
- 同时提供 `/llms-full.txt`，以英文为主输出站点核心板块（Generative AI Use and Open Source Contribution Policy、Annual Report 2025、Technical White Papers、Security Center 等）[14]。

按 GEO 实践标准，llms.txt 的作用是"主动告诉模型网站里哪些页面是核心可信信源"，配合 Schema 使用可锚定官网为权威信源 [8]。openEuler 在这一项上属于**主动布局**，且提供了 full 版本，覆盖度高于多数站点。

###### 2. 站点身份类 JSON-LD 结构化数据通过检测

第三方扫描结果显示，`ia.site-identity-schema`（站点身份 JSON-LD）为 **pass（15/15）** [22]，说明官网在 Organization 等站点级实体标记上是达标的。

###### 3. 官网搜索系统已引入语义检索能力

2025 年 3 月，openEuler 基础设施团队对官网搜索做了架构升级，针对"语义理解不足、长尾词检索效果不佳"的问题，引入**多路召回 + 语义检索的混合架构**，提升了检索精准度 [17][26][27]。这与 GEO 强调的"语义匹配、内容符合大模型语义理解逻辑"方向一致 [5]。

###### 4. 文档中心完成信息架构重构，内容组织更利于机器理解

2025 年 4 月文档中心改版，按业务场景和用户角色重构文档架构，拆分为 6 大业务场景、7 个工具模块、70+ 本手册，并优化了搜索体验与评分反馈机制 [16][19]。结构化的信息架构本身有利于 AI 提取和引用。

###### 5. 内容具备较强的"事实密度"与可核验性

官网持续发布版本技术白皮书、社区年报、兼容性列表、模型验证报告等一手资料 [11][18]，这类可溯源、带版本号与日期的内容符合 GEO 对"权威信源建设、数据可溯源"的要求 [5]。

---

##### 三、存在的问题（缺点）

###### 1. 缺少 XML sitemap，或未在 robots.txt 中正确声明

第三方扫描明确给出 **fail（0/10）**，提示"发布 XML sitemap 并在 robots.txt 中引用"，并建议验证 `https://openeuler.org/sitemap.xml` 返回 HTTP 200 且含 urlset/sitemapindex 根元素 [22]。

更早的一篇技术文章也指出，官网 sitemap 格式"比较简单，往往一行一个链接或者一行几个链接连在一起，缺少固定的格式" [21]。sitemap 是 URL 发现的基础设施，缺失会直接影响 AI 爬虫与搜索引擎的抓取效率 [9][24]。

###### 2. 实体链接（@id）缺失

扫描结果显示 `ia.entity-linking`（Entity linking @id）为 **fail（0/5）**，建议"为每个 JSON-LD 实体提供稳定的 @id，并在其他实体中引用" [22]。这意味着官网虽有站点级标记，但**实体之间的关系图谱没有建立起来**，而 GEO 强调"嵌入实体、属性、关系"以及"实体关系图谱"是核心资产 [4][5]。

###### 3. 高价值页面级 Schema 未检测到

扫描中 `ia.high-value-schema`（Primary page schema）状态为 **skip** [22]，即未在主要页面检测到 FAQPage、Article、Product 等页面级结构化标记。GEO 实践中，FAQ/Article 等 Schema 是帮助 AI 理解单页内容的关键 [8][10]。

###### 4. 缺少 Agent 可调用接口

- 扫描显示无 `/.well-known/ai-agent.json`（Agent manifest 0/15）[15]。
- 无 MCP、无 OpenAPI、无定价信息、无 agent 支付通道 [15]。

对比之下，业界已有站点通过 MCP 让 AI 助手实现"实时搜索文档、读取 OpenAPI 规格、查询用量"等交互式能力，被视为 llms.txt 的"交互式升级版" [12]。openEuler 目前停留在**静态索引**阶段。

###### 5. 缺少 About/Contact/Privacy 等基础信任页面标记

扫描建议"发布 /about、/contact、/privacy 页面并附真实文本、地址与联系方式，在每页页脚链接，并添加 ContactPage 与 AboutPage JSON-LD" [22]。这类页面是 AI 判断信源可信度的基础信号。

###### 6. 未见 Markdown 纯文本镜像等双版本输出

业界 GEO 实践中，为每个内容页提供 Markdown 纯文本镜像可让 AI 无需解析页面样式即可读取正文 [23]。检索结果中**未找到** openEuler 官网提供此类镜像的证据。

---

##### 四、小结

| 维度 | 状态 | 依据 |
|---|---|---|
| llms.txt / llms-full.txt | ✅ 已部署，内容详实 | [11][14][15] |
| 站点身份 JSON-LD | ✅ 通过（15/15） | [22] |
| 语义检索能力 | ✅ 已引入多路召回+语义检索 | [17][26] |
| 文档信息架构 | ✅ 已按场景重构 | [16][19] |
| XML sitemap | ❌ 未通过（0/10） | [22] |
| 实体 @id 链接 | ❌ 未通过（0/5） | [22] |
| 页面级高价值 Schema | ⚠️ 未检测到 | [22] |
| Agent 接口（MCP/OpenAPI） | ❌ 无 | [15] |
| About/Contact/Privacy 标记 | ❌ 建议补充 | [22] |
| Markdown 镜像 | 未找到依据 | — |

**一句话总结**：openEuler 官网在 GEO 的"入口层"（llms.txt）和"内容层"（文档架构、语义搜索、一手权威资料）做得比较扎实，属于国内开源社区中较主动的布局；但在"结构层"（sitemap、实体图谱、页面级 Schema）和"交互层"（MCP/Agent 接口）仍有明显缺口，第三方综合评分仅 D 级 [15]。补齐 sitemap 与实体 @id 是投入产出比最高的两项改进。

> 注：以上"未找到依据"的部分（如 Markdown 镜像）仅表示检索结果中无相关记录，不代表官网一定不存在该能力。

#### q_003 openEuler官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 10 |

引用链接：

- **deepseek-api**：
  1. https://www.openeuler.org/zh/wiki/about/quick-start
  2. https://www.openeuler.org/zh/wiki/about/introduce
  3. https://www.maxada.cn?post=453
  4. https://openeuler.csdn.net/6a338c3d10ee7a33f27f462a.html
  5. https://openeuler.csdn.net/69e86ad00a2f6a37c5a18713.html
  6. https://openeuler.csdn.net/6a320bfc10ee7a33f27e51d1.html
  7. https://openeuler.org/zh/blog/overweight/2020-06-10-my-traval-of-openeuler.html
  8. https://www.openeuler.org/zh/blog/openeuler/20200101
  9. https://chaoskey.github.io/notes/tags/hugo
  10. https://johntunliu.github.io/en/posts/hugo-githubactions-githubpages-giteepages-forestry.io

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

根据检索结果，**未找到**关于 openEuler 官网站点（openeuler.org）是否采用静态化页面的直接说明。

检索到的相关内容如下：

- openEuler 官网页面本身只展示了站点导航、社区介绍、Cookie 提示等常规内容，没有披露其页面生成或部署方式 [2][3]。
- 检索结果中涉及“静态化/静态站点”的内容，都是关于在 openEuler 系统上部署 Nginx 静态站点、静态网页与动态网页区别、静态站点托管方案等通用技术文章，与 openEuler 官网自身是否静态化无关 [1][6][9][15]。
- 有资料提到 openEuler 社区基础设施包含代码仓、软件包仓、OBS 构建系统、Jenkins CI/CD、repo 归档等 [13][14]，但未提及官网前端采用静态站点生成器或静态化方案。
- 检索结果中出现的 Hugo 静态网站生成器相关内容，是个人博客搭建笔记，并非 openEuler 官网的技术选型 [20][24]。

因此，仅依据现有检索结果，无法确认 openEuler 官网站点是否在做静态化页面。如需确认，建议直接查看 openEuler 官网相关开源仓库（如网站源码仓）或向社区基础设施团队咨询。

### openGauss（openGauss-portal · openGauss 官网）

#### q_001 openGauss官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 8 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://developer.aliyun.com/article/1769439
  3. https://opengauss.org/zh/news/2026-09-03
  4. https://ltd.com/article/5742971273863367.html
  5. https://docs.opengauss.org/zh/docs/7.0.0/datavec/opengauss_ragpratice.html
  6. https://docs.opengauss.org/zh/docs/7.0.0-RC1/docs/DataVec/openGauss-RAG%E5%AE%9E%E8%B7%B5.html
  7. https://docs.opengauss.org/zh/docs/6.0.0/docs/AIFeatureGuide/AI%E7%89%B9%E6%80%A7.html
  8. https://docs.opengauss.org/zh/docs/6.0.0/docs/AboutopenGauss/DB4AI-%E6%95%B0%E6%8D%AE%E5%BA%93%E9%A9%B1%E5%8A%A8AI.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

##### 结论：openGauss 官网的 AI 亲和度较高，且社区已将其作为一项正式工作推进

###### 1. 已提供面向 AI 的站点索引文件 llms.txt
openGauss 官网根目录下存在 `https://opengauss.org/llms.txt`，内容为 Markdown 格式的站点说明与目录索引，开头即给出站点定位（"openGauss是一款高性能、高安全、高可靠的企业级开源关系型数据库"），随后以"标题 | 栏目: 简介"的形式列出各页面入口，覆盖"关于我们""学习进阶""AI专区""RAG专区""生成式AI工具使用与开源贡献策略""兼容性列表""社区贡献指南"等 [1]。

按业界通行做法，`llms.txt` 是放在网站根目录的纯文本"网站说明书"，用简洁 Markdown 告诉 AI 站点是谁、核心信息在哪些页面，符合 llmstxt.org 开放标准，ChatGPT、Perplexity、Claude、Gemini 以及国内 DeepSeek、Kimi、豆包、文心、通义等都会读取 [6]。openGauss 已具备这一"AI 可读"的基础设施 [1]。

###### 2. 社区明确在做"AI 友好型官网 GEO 优化"
在 openGauss 社区 2026 年 8 月运作报告中，社区事件部分提到有专题内容《一图读懂 | openGauss 社区 AI 亲和有哪些新变化？》[3]；同期《openGauss 开源技术说》直播第三期分享了"AI 代码合规追溯与度量及 AI 友好型官网 GEO 优化"[3]。这说明官网的 AI 亲和度不是被动结果，而是社区主动规划、对外宣讲的议题 [3]。

GEO（Generative Engine Optimization，生成式引擎优化）关注的是企业内容在生成式回答中的可见度、引用概率、语义关联度和品牌认知一致性，而非传统网页排名 [14]。

###### 3. 内容侧本身对 AI 友好
- 官网设有专门的 **AI 专区**（Agent 专区，涵盖 Coding Agent、Data Agent，以及 LangGraph、LangChain、Dify 等编排框架，openGauss DataVec、DeepSeek 等模型服务适配）和 **RAG 专区**（智能问答、知识库、GraphRAG，Dify、RAGFlow、LangChain 等集成案例）[1]。
- 社区发布了《生成式 AI 工具使用与开源贡献策略》，明确三大原则（开放导向、开发者最终负责、透明可追溯），要求记录 AI 生成内容的关键元数据（Agent 平台、模型、Prompt 摘要）[1]；配套措施包括 PR 模板引导声明 AI 使用情况、在仓库 `AGENTS.md` 中以 Agent 可理解可执行的形式沉淀提交规范、CI 自动校验 AI 使用声明与 Commit Message 中 Co-Authored-By 的一致性 [3]。
- 文档站提供大量 AI 相关教程，如"基于 openGauss+DeepSeek 的本地知识库"RAG 实践 [4][5]，以及 DBMind 的 AI4DB / DB4AI 特性文档 [2][12]。

###### 4. 未找到的信息
检索结果中**未找到**对 openGauss 官网 AI 亲和度的量化评分或第三方测评数据（例如 llms.txt 是否返回 200 的实测、robots.txt 是否放行 GPTBot 等 AI 爬虫、结构化数据 `application/ld+json` 数量等具体指标）。若需要客观打分，建议按业界排查方法自行实测：检查 `llms.txt` 是否返回 200、模拟 GPTBot 抓取首页统计结构化数据块数量、检查 `robots.txt` 是否误伤 AI 爬虫 [6]。

#### q_002 openGauss官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 16 |

引用链接：

- **deepseek-api**：
  1. https://developer.aliyun.com/article/1765696
  2. https://m.tech.china.com/articles/20261022/202610221967833.html
  3. https://blog.csdn.net/snowball_li/article/details/157028278
  4. https://book.khb.com/geo-optimization-guide
  5. https://opengauss.org/llms.txt
  6. https://aigcharness.com/blog/llms-txt-guide
  7. https://docs.opengauss.org/zh/docs/5.1.0/docs/Appendix/openGauss%E8%B5%84%E6%BA%90%E8%8E%B7%E5%8F%96.html
  8. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  9. https://www.wangchenyu.com/aibaike/155508.html
  10. https://opengauss.org/zh/docs/latest/getting_started/understanding_opengauss.html
  11. https://www.airanklab.com/zh-CN/blog/llms-txt-shi-shenme-ai-robots-txt-peizhi-zhinan
  12. https://llmtxt.info/comparison
  13. https://workerman.net/a/1984
  14. http://www.17lubbs.com/forum.php?mod=viewthread&tid=13388&extra=page%3D1
  15. https://smart-link.com.tw/reports/llms-txt-vs-robots-txt
  16. https://quickchat.ai/zh-cn/post/llms-txt-explained

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

##### 结论先行

从检索结果看，openGauss 官网在 GEO 上**最明确、最可验证的一项动作是提供了 `/llms.txt`**，且内容质量较高；其余方面（Schema 结构化标记、FAQ 富摘要、llms-full.txt、AI 爬虫 robots 声明等）在检索结果中**未找到直接证据**，无法确认。因此整体只能评价为“有基础布局、但完整度无法证实”。

---

##### 一、GEO 是什么（评价基准）

GEO（Generative Engine Optimization，生成式引擎优化）指通过调整内容的语义结构、信息层级、权威性信号与关键词布局，使内容更易被大语言模型抓取、理解、引用，并被作为“标准答案”的一部分输出 [6]。它与 SEO 的区别在于：SEO 争夺搜索结果排名，GEO 争夺 AI 回答中的“被引用权” [6][9]。常见落地手段包括：提供 llms.txt 站点导览、Schema.org 结构化标记（如 FAQPage）、问答式内容结构、权威可溯源引用等 [10][17]。

---

##### 二、openGauss 官网已确认的 GEO 做法

**1. 提供 `/llms.txt`（核心亮点）**

检索到 https://opengauss.org/llms.txt 实际存在，内容为 Markdown 格式的站点导览：一级标题写明站点名与一句话定位（“openGauss社区官网 - 企业级开源关系型数据库”），随后以“## Table of Contents”分区块列出核心页面及说明，例如“关于我们”“学习进阶”“AI专区”“RAG专区”“版本生命周期”“openGauss FAQ”“金融专区”等 [1]。这符合 llms.txt 的推荐写法——一级标题写站点名、引用块写一句话定位、二级标题分区块列核心页面链接和说明 [13]。

**2. 内容主题与 AI 场景高度对齐**

llms.txt 中专门设有“AI专区”（涵盖 Coding Agent、Data Agent、LangGraph/LangChain/Dify 等编排框架、DataVec、DeepSeek 适配）和“RAG专区”（智能问答、知识库、GraphRAG、RAGFlow 等）[1]。这类内容本身就是 AI 用户高频提问的主题，有利于被生成式引擎检索并引用。

**3. 站点信息架构本身较清晰**

官网提供下载、文档、社区、互动、认证、安全、代码、知识（知识图谱）等分区 [3][4]，文档体系覆盖快速入门、安装、管理、运维、迁移、调优、AI特性指南、SQL参考等 [3][4]，层级分明，便于模型解析。

**4. 有 FAQ 类内容入口**

llms.txt 中列有“openGauss FAQ”页面 [1]，问答式内容与 AI 引用逻辑匹配度较高 [10][20]。

---

##### 三、优点小结

- **主动拥抱 AI 检索**：在多数站点尚未配置 llms.txt 的情况下，openGauss 已上线该文件，属于较前瞻的动作；llms.txt 相当于给 AI 的“电梯演讲”，有则受益 [13]。
- **导览文件质量合格**：结构为“站点名 + 一句话定位 + 分区链接与说明”，符合社区推荐格式 [1][13]。
- **内容与 AI 热点强相关**：AI 专区、RAG 专区、向量/多模能力等内容天然契合生成式引擎的问答场景 [1][5]。
- **文档体系完整、示例丰富**：官方文档包含大量示例 [3]，有利于被模型提取为可引用片段。

---

##### 四、缺点与不确定项（检索未找到依据）

以下 GEO 关键要素在检索结果中**未找到 openGauss 官网的直接证据**，不能断言其具备或缺失：

1. **Schema.org 结构化标记**：未检索到官网使用 FAQPage、Article、BreadcrumbList 等 JSON-LD 标记的证据。而结构化数据是 GEO 的核心原则之一，能让 AI 精确理解内容类型 [17]。
2. **`llms-full.txt` 或 `.md` 镜像**：未检索到 openGauss 提供全文语料文件或页面 Markdown 版本的证据；而 llms-full.txt 可让 AI 一次抓取完整正文 [14][21]。
3. **robots.txt 中的 AI 爬虫声明**：未检索到官网对 GPTBot、ClaudeBot、PerplexityBot 等 AI 爬虫的显式 allow 配置证据 [22]。
4. **sitemap.xml 与 lastmod 时间戳**：未检索到相关证据 [24]。
5. **llms.txt 的局限**：需注意 llms.txt 本身**没有强制力**，并非 W3C/IETF 标准，AI 平台是否读取取决于其自身实现 [11][13][15]；它也不能替代 robots.txt 的访问控制 [11][15]。因此仅靠 llms.txt 不能保证被引用。
6. **效果无法量化**：检索结果中未找到 openGauss 官网在 AI 引擎中的引用率、AI 可见性份额等实测数据，无法评估实际 GEO 成效。

---

##### 五、总体评价

openGauss 官网的 GEO 处于“**有意识、有基础动作、但完整度待验证**”的阶段：`/llms.txt` 的存在与质量是明确加分项 [1][13]，AI/RAG 专区内容与生成式搜索场景契合 [1]；但结构化标记、全文语料文件、AI 爬虫策略、站点地图时间戳等 GEO 常见配套项在本次检索中均无证据，建议以官网实际文件（robots.txt、sitemap.xml、页面源码中的 JSON-LD）进一步核验后再下结论。

#### q_003 openGauss官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 5 |

引用链接：

- **deepseek-api**：
  1. https://github.com/opengauss-mirror/blog
  2. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  3. https://docs.opengauss.org/zh/docs/7.0.0-RC3/appendix/obtaining_opengauss_resources.html
  4. https://docs.opengauss.org/zh/docs/3.1.1/docs/BriefTutorial/openGauss%E8%B5%84%E6%BA%90%E8%8E%B7%E5%8F%96.html
  5. https://opengauss.org/zh/news/2020-12-31/20201231.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

根据检索结果，**没有找到直接说明 openGauss 官网站点是否采用静态化（SSG）的官方资料**。以下是检索到的相关线索：

**有间接证据表明部分站点使用了静态站点生成框架：**

- openGauss 官方博客仓库（opengauss-mirror/blog）的说明中提到，该站点使用 **VitePress 框架**，并说明"站点使用了 vitepress 框架提供了更好的 SEO，及更快的加载速度，但也有更严格的打包规则" [16]。VitePress 属于静态站点生成（SSG）框架，博客内容以 Markdown 格式编写 [16]。

**但关于主站（opengauss.org）本身：**

- 检索结果中只描述了官网提供的内容板块（下载、文档、社区、互动、认证、安全、代码、知识等）[1][12][13]，以及 2020 年社区用户体验团队对官网进行过改版升级、加入了动效和插画 [2]，**均未提及主站是否静态化、使用何种前端框架或渲染方式**。

**结论：** 无法依据现有检索结果确认 openGauss 官网主站是否静态化。仅能确认其官方博客站点基于 VitePress（静态站点生成框架）构建 [16]。如需确切答案，建议查看 openGauss 官网前端仓库（如 Gitee/GitHub 上的 opengauss-website 类仓库）的构建配置。

### openUBMC（openUBMC-portal · openUBMC 官网）

#### q_001 openUBMC官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 10 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://docs.emqx.com/zh/emqx/latest/get-started/llms-txt.html
  3. https://www.sohu.com/a/1108318543_122993170
  4. https://www.tanmer.com/geo/llms-txt-in-genai
  5. https://www.openubmc.cn/zh/ai-coding-assistants
  6. https://www.openubmc.cn/en/ai-coding-assistants
  7. https://www.openubmc.cn/zh/news/community-operation%20report7
  8. https://www.sohu.com/a/1082771042_104421
  9. https://www.openubmc.cn/zh/news/20261225-annual-meeting-recap
  10. https://docs.basicmemory.cn/reference/llms-txt

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

##### 结论：openUBMC 官网的 AI 亲和度整体较高，但检索结果中没有官方发布的量化评分

我检索了 openUBMC 官网及社区资料，**未找到任何官方或第三方对 openUBMC 官网“AI 亲和度”给出的评分、测评报告或量化指标**。以下仅列出检索结果中可佐证的相关事实。

###### 一、文档站已提供面向 LLM 的结构化索引

- openUBMC 文档中心提供了 `https://www.openubmc.cn/docs/llms.txt`，其中包含站点简介、中英文双语说明，以及按“快速入门 / 架构与设计 / 开发指南 / 测试 / 工具”等分类组织的文档页面链接列表 [11]。
- `llms.txt` 是面向大语言模型的结构化文档索引规范，AI 工具和 Agent 可通过它快速发现并引用文档内容，无需解析 HTML 页面 [15]；它也被视为让官网内容更容易被大模型理解的关键配置之一 [12][14]。

###### 二、社区政策明确以“对 AI 友好”为导向

- openUBMC 社区发布《生成式AI工具使用与开源贡献策略》，其核心原则之一是“保持开放，AI 开发导向”，明确“致力于构建一个对人类开发者与 AI 代理同样友好的智能化开源生态”，并鼓励开发者和自动化 Agent 参与代码编写、文档翻译、测试用例生成、运维自动化等贡献 [16][7]。
- 该策略要求贡献者披露 AI 工具使用情况，并对 Agent 平台、模型、Prompt 摘要等关键元数据进行记录，以保证审查追踪链 [16][7]。
- 该策略于 2026 年 7 月正式上线官网“政策规则”栏目 [17]。

###### 三、社区在 AI 能力建设上的投入

- 社区设有 sig-ai，已完成多 Agent 的定位与整体规划，计划基于 Studio 搭建 openUBMC Agent Harness 运行环境，统一承载 Agent、Skills 和 MCP 能力 [17]。
- 多维度 skill 技能总量已达 67 个，覆盖 BMC 内存泄漏定位、可观测环境搭建与故障诊断、Windows 桌面自动操作等 [17]。
- 在华为全联接大会 2026 上，开发者反馈“openUBMC Studio 与 AI 集成后，技术知识检索、概念理解、问题自查效率都提升了很多” [8]。
- 2026 开源年会上，奇点智能研究院提出“AI 原生正推动 BMC 从 Agent Friendly（亲和）向 Agent Native（原生）演进” [6]。

###### 四、需要说明的局限

- 检索结果中**未找到** openUBMC 官网是否提供 `llms-full.txt`、页面级 Markdown 原始文件（如 `/raw/*.md`）、内容协商（`Accept: text/markdown`）或 MCP 服务端点等更进一步的 AI 友好配置信息 [11][13]。
- 检索结果中**未找到**官网的 Schema 结构化标记、AI 爬虫访问策略（robots.txt 相关）等具体信息。
- 因此，若您需要的是“AI 亲和度”的**量化打分**（如 GEO/AEO 评测分数），本次检索未找到依据，无法给出。

#### q_002 openUBMC官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 17 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://seeklab.io/zh/blog/llmstxt-2026
  3. https://www.runmarshal.com/field-notes/how-to-build-an-llms-txt-file-for-your-business
  4. https://www.openubmc.cn/docs/zh/development/quick_start/explore_openubmc.html
  5. https://www.openubmc.cn/docs/zh/latest/getting_started/explore_openubmc
  6. https://www.openubmc.cn/docs/zh/latest/installation/install_overview.html
  7. https://www.openubmc.cn/docs/zh/development/develop_guide/product_development/introduction.html
  8. https://www.openubmc.cn/docs/en/latest/development/specifications/bmc_cli/bmc_cli_dict/ipmcget-maintenance-poweronlock.html
  9. https://www.openubmc.cn/docs/en/latest/development/specifications/ipmi/details/App-06h/2fh-get-bmc-global-enables.html
  10. https://www.openubmc.cn/docs/zh/latest/feature_dev/introduction.html
  11. https://www.openubmc.cn/docs/zh/latest/build_upgrade/build_overview.html
  12. https://www.openubmc.cn/zh/download/community/detail/openUBMC%2025.09
  13. https://www.openubmc.cn/zh/video/sig-hardware/986417777/2026-01-12
  14. https://www.openubmc.cn/zh/roadmaps
  15. https://www.openubmc.cn/zh/blogs/Algorithm-Explained
  16. https://developer.aliyun.com/article/1784665
  17. https://www.openubmc.cn/zh/sig/sig-docs

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

##### 结论先行

检索结果中**没有**任何关于 openUBMC 官网 GEO（生成式引擎优化）的评测、报告或官方说明，因此无法给出"做得好不好"的权威结论。以下仅基于检索到的站点实际内容，列出可观察到的、与 GEO 相关的技术信号，并说明哪些方面**未找到依据**。

##### 一、可观察到的、对 GEO 有利的做法

**1. 提供了 llms.txt（最直接的 GEO 信号）**
站点存在 `https://www.openubmc.cn/docs/llms.txt`，内容以 Markdown 形式给出站点定位摘要（中英双语）、文档覆盖范围说明，以及按"快速入门 / 架构与设计"等分类的页面链接清单 [8]。llms.txt 的定位正是"为 LLM 系统和代理突出最有用的公开页面"的策展式站点摘要 [10]，与 robots.txt（爬虫访问控制）、sitemap.xml（URL 发现）、结构化数据（实体含义）分工不同 [10][12]。该文件同时声明文档提供中英文版本 [8]，有利于跨语言检索。

**2. 内容以"定义 + 优势 + 场景"的问答式结构组织**
文档页明确以"什么是 BMC""openUBMC 的优势"等小节组织，并给出微组件架构、社区友好、开放标准等要点 [2][6]。这类结构化、可直接摘录的段落便于生成式引擎抽取事实。

**3. 文档体量大、覆盖广、有版本与更新时间**
站点包含安装部署、特性开发、构建升级、IPMI/Redfish 接口字典、CLI 字典等多类文档 [1][3][4][9][15][23]，部分页面标注了"更新时间"（如 2026/08/06）[9]，并区分 25.12 LTS SP4、26.09 等版本 [1][25]。时效性与版本标注是 GEO 中可信度的重要来源。

**4. 中英双语 + 多入口导航**
站点提供 `/docs/zh/` 与 `/docs/en/` 两套文档 [4][9]，并有首页、下载、开发、文档、学习、支持、社区、动态等一级导航 [24]，以及"体验地图"这类面向新手的路径引导 [5]。

**5. 有博客、新闻、活动等持续更新的内容源**
站点设有博客（技术文章）、新闻资讯、活动（如 CCF 开源创新大赛、Meetup）等栏目 [1][4][26]，为生成式引擎提供新鲜语料。

##### 二、可观察到的不足或风险

**1. 未检索到结构化数据（JSON-LD / schema.org）的证据**
检索结果中没有任何页面显示 Organization、FAQPage、Breadcrumb 等 JSON-LD 标记。结构化数据用于标识页面级实体含义，FAQPage 尤其被 AI 回答高频引用 [13]；llms.txt 本身不承担实体标注职责 [12]。**但需说明：本次检索未直接抓取页面源码，因此"没有结构化数据"只是未找到证据，不能断言其不存在。**

**2. 未检索到 robots.txt / sitemap.xml 的内容**
检索结果中没有 openUBMC 站点 robots.txt 或 sitemap.xml 的具体内容，无法判断其对 GPTBot、ClaudeBot、PerplexityBot 等 AI 爬虫的放行/封禁策略，也无法确认站点地图是否规范 [10][13]。这属于 GEO 排查清单中的关键项，目前**未找到依据**。

**3. 导航与页脚文本大量重复，正文信息密度被稀释**
多个文档页的检索结果中，导航/页脚（版本说明、SIG 中心、CLA 签署、文档中心、课程中心等）占据了绝大部分文本 [4][7][9][23][25]，正文相对靠后。对生成式引擎而言，这会降低页面"有效信息占比"，也可能造成不同 URL 之间内容高度相似。

**4. 同一内容存在多个 URL 路径，可能分散权重**
"探索 openUBMC"同时出现在 `/docs/zh/development/quick_start/explore_openubmc.html` [2] 与 `/docs/zh/latest/getting_started/explore_openubmc` [6]；"特性开发导读"也同时出现在 `/docs/zh/development/develop_guide/product_development/introduction.html` [3] 与 `/docs/zh/latest/feature_dev/introduction.html` [15]。检索结果中未找到 canonical 标注的依据，存在重复内容风险。

**5. 版本信息在不同页面不一致**
部分页面显示"openUBMC 26.09" [1][4]，另有页面显示"openUBMC 26.06NEW / 25.12 LTS SP2" [26]。对以"最新版本是什么"为高频问题的生成式引擎而言，版本口径不一致会削弱答案可信度。

**6. 缺少面向"非开发者"的问答型内容**
现有内容以开发文档为主 [1][3][15]，检索结果中未找到集中的 FAQ 页面或"选型/对比/成本"类问答内容，而这类内容是 AI 回答高频提问时最常引用的形态 [13]。

##### 三、总体判断（受限于检索范围）

- **做得较好的部分**：已部署 llms.txt 并做了中英双语策展 [8]，文档体系完整、有版本与更新时间标注 [1][9][25]，内容结构偏"定义+要点"式，利于抽取 [2][6]。
- **待验证/可能薄弱的部分**：结构化数据、robots.txt 与 sitemap.xml 策略在本次检索中**均未找到依据**；导航重复文本稀释正文、多路径重复内容、版本口径不一致是检索中可直接观察到的现象 [2][6][3][15][26]。
- 需要强调：以上判断仅基于搜索引擎返回的页面文本，**未做页面源码级检查，也未找到任何第三方对 openUBMC 官网 GEO 表现的评测**。若需准确结论，建议直接抓取首页与文档页源码，检查 `application/ld+json`、`robots.txt`、`sitemap.xml` 与 canonical 标签 [13]。

#### q_003 openUBMC官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 8 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/Introduction.html
  2. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/directory_structure
  3. https://www.openubmc.cn/docs/zh/latest/installation/install_overview.html
  4. https://www.openubmc.cn/docs/zh/development/quick_start/explore_openubmc.html
  5. https://www.openubmc.cn/zh/blogs/20261119UBMC-studio-white-branding
  6. https://www.openubmc.cn/docs/zh/latest/feature_dev/component_interface_spec/web_backend
  7. https://blog.csdn.net/weixin_27603469/article/details/160168716
  8. https://blog.csdn.net/2301_79858914/article/details/151357702

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

**结论：在检索到的资料中，未找到任何说明 openUBMC 官网（www.openubmc.cn）是否采用静态化页面（SSG/静态站点）的官方信息。**

检索到的相关内容只涉及官网的内容组织与发布机制，并未涉及站点是否静态化：

1. **文档的发布机制**：openUBMC 文档中心的内容来自 `openUBMC/docs` 仓及各 SIG 组的 docs 仓；各场景与工具模块都有对应的目录结构文件（`_toc.yaml`），这些文件由 DOC SIG 集中管理 [17]。docs 目录下的内容会展示在官网，其下设有 `zh` 和 `en` 两个子目录，分别存放中文文档和英文文档，目录结构严格参照官网呈现的目录层级规划设置 [17]。文档仓包含 17 本手册，分别对应 `docs/zh/` 下的 getting_started、overview、installation 等子目录 [20]。

2. **官网页面形态的间接线索**：检索结果中的官网页面 URL 带有 `.html` 后缀（如 `install_overview.html`、`explore_openubmc.html`）[1][2]，但这只能说明页面路径形式，不能据此断定站点是否经过静态化生成。

3. **检索结果中与“静态”相关的其他内容**均与官网无关，例如：openUBMC Studio 的白牌包“只写 Web 静态资源与配置文件”[6]；BMC 的 web_backend 组件提供静态 controller 接口 [18]；以及通用的 Nuxt.js、Next.js 静态站点生成（SSG）技术文章 [12][14]。这些内容都不能作为官网静态化的依据。

**建议**：如需确认，可查看 openUBMC 官网或文档仓的构建说明，或直接向社区（如 DOC SIG、社区论坛）咨询。

## 说明

- 本维度为纯数据采集（监控自定义问题集在 AI 平台的反馈），不做合规判定、不提 issue；引用为答案中 `[n]` 标注实际引用的 URL，`searched_urls`（搜索命中全集）见 responses JSON。
- 三平台均为 OpenAI 兼容 API + tavily function calling（模拟联网问答），与各平台 web 端搜索行为不完全等同，跨平台结论不直接对比 web 端。
- 完整数据：`scheduled-reports/ai-responses/2026-12-29/responses/<问题集>.json`（GEO-Assessment responses.json 兼容格式）。

> 注：本报告由 scripts/checks/collect-ai-responses.mjs 自动生成（同批次数据见 scripts/stats/ai-responses-stats.json）。问题集维护约定见 question-sets/README.md。
