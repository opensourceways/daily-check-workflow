# AI 平台问答采集报告

- 采集时间：2027-01-02T15:36:35.902Z
- 问题集：question-sets/ 下 4 个（共 12 个问题）
- 平台：deepseek-api / doubao-api / qwen-api（统一 `api + tavily` 联网搜索方案；回复以 markdown 原文内嵌于本报告，原始记录（含 `searched_urls` 检索命中全集）见本目录 `responses/<问题集>.json`）
- 运行模式：采集（断点续采：同日已 success/timeout 的条目跳过）
- 跳过平台：doubao-api（未配置凭据（DOUBAO_API_KEY / ARK_API_KEY））；qwen-api（未配置凭据（QWEN_API_KEY / DASHSCOPE_API_KEY））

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
  1. https://www.mindspore.cn/llms.txt
  2. https://www.mindspore.cn/docs/zh-CN/stable/_sources/features/overview.md.txt
  3. https://www.mindspore.cn/docs/zh-CN/r2.4.10/note/api_mapping/pytorch_diff/AdaptiveAvgPool1d.html
  4. https://www.mindspore.cn/technology-blogs/zh/1620
  5. https://www.mindspore.cn

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 结论

我检索了 MindSpore 官网（mindspore.cn）的相关资料，**没有找到任何针对“站点 AI 亲和度”的官方评测、评分或第三方测评数据**，因此无法给出量化评价。以下是检索到的、与“AI 亲和度”可能相关的客观事实，供你自行判断。

##### 检索到的相关事实

**1. 站点提供了 llms.txt 文件**
mindspore.cn 存在 `/llms.txt` 路径，内容为结构化的站点索引，包含站点简介（“昇思MindSpore是华为开源的深度学习框架，提供高性能、易开发的AI开发体验，支持Ascend、GPU、CPU等多种硬件平台”）以及安装、学习、资源、社区、动态等分类下的链接清单 [10]。这是面向大模型/AI 爬虫的常见约定文件。

**2. 文档提供 Markdown 源文件**
文档页面存在 `_sources/*.md.txt` 形式的纯文本源文件路径（例如 `docs/zh-CN/stable/_sources/features/overview.md.txt`），内容为 Markdown 格式的文档正文 [14]。

**3. 文档结构清晰、分类明确**
官网文档按“核心框架 / 大模型套件 / 科学计算套件 / 领域套件 / 工具”等分类组织，并设有“知识地图”“教程”“课程”“API 文档”“FAQ”“PyTorch 与 MindSpore API 映射表”等入口 [8]。官方博客也提到，文档结构经过重大调整，以提升查阅的准确性和易用性 [7]。

**4. 文档内容本身对 AI 场景有覆盖**
官网设有“DeepSeek 专区” [8]，文档中包含大模型开发相关内容 [8]，官网首页也强调“内置大模型训练所需的多种并行能力” [5]。

##### 未找到的内容

- 未找到任何关于 MindSpore 官网“AI 亲和度”的评分、排名或评测报告。
- 未找到官方关于“面向 AI 助手/爬虫优化”的公开说明或改版公告。
- 未找到 robots.txt、结构化数据（schema.org）、API 开放程度等方面的检索结果。

如果你说的“AI 亲和度”是指某个具体维度（例如：是否便于 AI 爬虫抓取、是否提供 MCP/API 接口、是否对大模型检索友好等），可以告诉我，我再针对性检索。

#### q_002 MindSpore官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 17 |

引用链接：

- **deepseek-api**：
  1. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  2. https://zhuanlan.zhihu.com/p/2033194085658444164
  3. https://m.tech.china.com/articles/20261022/202610221967833.html
  4. https://geo.fkw.com/blog/1288076.html
  5. https://www.qdgrowth.cn/whitepaper-detail.html
  6. https://smart-link.com.tw/reports/llms-txt-vs-robots-txt
  7. https://quickchat.ai/zh-cn/post/llms-txt-explained
  8. https://www.mindspore.cn/llms.txt
  9. https://github.com/mindspore-ai/docs/blob/master/README_CN.md
  10. https://github.com/mindspore-ai/docs/blob/master/CONTRIBUTING_DOC_CN.md
  11. https://www.mindspore.cn
  12. https://www.mindspore.cn/tutorials/zh-CN/r2.4.1/beginner/introduction.html
  13. https://www.mindspore.cn/tutorials/zh-CN/r2.0.0-alpha/index.html
  14. https://www.mindspore.cn/en?source=about_page-------------------------------------
  15. https://github.com/mindspore-ai/docs
  16. https://github.com/mindspore-ai/docs/blob/master/README.md
  17. https://www.dageno.ai/zh/blog/llms-txt-vs-robots-txt

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

#### MindSpore 官网 GEO 表现评估

需要先说明：检索结果中没有找到任何针对 MindSpore 官网 GEO 表现的第三方评测或官方自述，因此以下只能基于可检索到的站点事实，对照 GEO 的通用方法论做推断性分析，无法给出量化结论。

##### 一、GEO 的评判维度（检索所得）

GEO（Generative Engine Optimization，生成式引擎优化）由普林斯顿大学等机构于 2024 年提出，目标是让 ChatGPT、Perplexity、豆包、DeepSeek 等生成式引擎在生成答案时引用你的内容 [6][7][8]。它与 SEO 的关键差异在于：SEO 让算法"找到并排名"你，GEO 让模型"信任并引用"你 [6]。GEO 的关键信号包括结构化排版、数据可溯源、权威引用、直接回答用户问题 [6]，落地路径通常包括语义深度适配、权威信源强化、结构化内容重构 [10]。

具体技术动作上，业界公认最基础的是 Schema.org + JSON-LD 结构化数据标记，首页部署 Organization、问答页部署 FAQPage、文章页部署 Article 等 [14]；此外 llms.txt 被视为面向 LLM 的内容导览文件，但它只是"邀请函"而非强制指令，且尚无标准化组织采纳 [21][25]。

##### 二、MindSpore 官网可检索到的 GEO 相关事实

**1. 已部署 llms.txt（明显加分项）**
检索到 https://www.mindspore.cn/llms.txt 实际存在，内容为 Markdown 格式的站点导览，包含"安装 / 学习 / 资源 / 社区 / 动态"等分类及对应链接，并附有站点简介（"昇思MindSpore是华为开源的深度学习框架，提供高性能、易开发的AI开发体验，支持Ascend、GPU、CPU等多种硬件平台"）[16]。这属于 GEO 中"内容指引"层的主动布局。不过需注意：llms.txt 目前无强制力，LLM 是否读取取决于平台实现，拥有该文件不等于提升 AI 引用率 [21][25]。

**2. 内容权威性与可溯源性强**
官网承载的是官方文档源文件，docs 仓明确说明"此工程提供 MindSpore 官方网站所呈现的安装指南、教程、文档的源文件以及 API 的相关配置" [27]，且文档贡献流程有 CI 门禁与 AI 辅助检查（拼写、格式检查）[29]。GEO 强调"权威来源 + 语义一致性"，官方域名承载的一手文档权重高于自媒体转载 [14]。

**3. 内容结构化程度高**
站点按"快速入门 / 图像分类 / 情感分析 / 课程资源"等任务化路径组织 [3]，教程按版本分目录（如 `/tutorials/zh-CN/r2.4.1/`、`/tutorials/zh-CN/r2.0.0-alpha/`）[5][30]，文档源文件支持 Markdown、reStructuredText、Jupyter Notebook 三种格式 [29]。这种"直接回答用户问题"的任务化、版本化结构契合 GEO 对结构化排版的要求 [6]。

**4. 中英双语、多版本覆盖**
站点提供中文站 [3] 与英文站 [2]，文档构建区分 `source_zh_cn` / `source_en` [26][28]，有助于跨语言 AI 引擎的召回。

**5. 内容时效性较好**
首页展示"昇思2.12版本发布""支持昇腾950上MXFP8训练与FP8通信"等最新动态 [3]，英文站有 2025/02/20 的 DeepSeek-V3 相关技术博客 [2]。GEO 强调内容新鲜度与数据可溯源 [6]。

##### 三、优点小结

- 已主动部署 llms.txt，属于国内技术站点中较前沿的 GEO 动作 [16]；
- 官方一手文档 + 版本化 + 双语，权威性与可溯源性符合 GEO 核心信号 [6][14][27]；
- 任务化教程结构（快速入门、图像分类、情感分析）便于 AI 直接抽取答案 [3][6]；
- 文档贡献有 CI 与 AI 辅助检查，内容质量与一致性有保障 [29]。

##### 四、缺点 / 未验证项

以下均**未在检索结果中找到依据**，只能标注为"未找到"而非断言不存在：

1. **Schema.org / JSON-LD 结构化标记**：检索结果中未找到 MindSpore 官网部署 Organization、FAQPage、Article 等 schema 标记的任何证据。而结构化数据被业界视为 GEO 最基础、最可落地的技术动作 [14]，这是最值得核查的潜在短板。
2. **robots.txt 对 AI 爬虫的策略**：未检索到 mindspore.cn 的 robots.txt 内容，无法判断是否对 GPTBot、ClaudeBot 等做了允许/禁止配置 [21][23]。
3. **AI 引擎实际引用率**：未找到任何"MindSpore 被 ChatGPT/DeepSeek/豆包引用"的实测数据或第三方监测报告。GEO 效果需通过 AI 答案可见性实测验证，单靠配置文件无法证明 [23]。
4. **第三方评测**：未找到针对 MindSpore 官网 GEO 的公开评测或白皮书。

##### 五、结论

从可检索事实看，MindSpore 官网在**内容权威性、结构化组织、双语多版本、llms.txt 主动布局**这几项 GEO 关键要素上表现良好 [3][16][27]；但**结构化数据标记（Schema/JSON-LD）、AI 爬虫策略、实际 AI 引用率**这三项缺乏可检索证据，无法确认其水平。若要给出确切评价，建议直接抓取 mindspore.cn 的 robots.txt、页面 HTML 中的 JSON-LD 片段，并用主流 AI 引擎做引用率实测。

#### q_003 MindSpore官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 5 |

引用链接：

- **deepseek-api**：
  1. https://www.mindspore.cn/docs/zh-CN/stable/api_python/mindspore.scipy.html
  2. https://www.mindspore.cn/docs/zh-CN/stable/api_python/mindspore.runtime.html
  3. https://gitlink.org.cn/selinax/docs
  4. https://developer.huaweicloud.com/tags/200751/post_1
  5. https://www.cnblogs.com/cxl11/articles/15750275.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

**结论：未找到直接说明“MindSpore 官网是否采用静态化页面”的官方资料。** 不过检索结果中有一些间接线索，可以说明其文档站点的构建方式：

**1. 文档页面由 Sphinx 静态生成**
MindSpore 文档页面的页脚明确写着“利用 Sphinx 构建，使用的主题由 Read the Docs 开发”[10][12]。Sphinx 是典型的静态站点生成工具，会把源文件编译成 HTML 网页。

**2. 文档构建流程是“本地/CI 生成 HTML 后发布”**
官方文档仓库说明，MindSpore 的教程和 API 文档均可由 Sphinx 工具生成，构建完成后会在 `build_zh_cn/html` 目录下存放生成后的文档网页，打开 `index.html` 即可查看 [13]。社区讨论中也提到在 `docs/docs/api/_python/` 目录下执行 `make html` 生成 `build_zh_cn` 的 API 文档目录 [14]。这说明文档内容是预先生成好的静态 HTML，而不是每次请求时由后端动态渲染。

**3. 教程文档同样支持 Sphinx 构建**
有教程介绍了用 Sphinx 将 MindSpore 教程源文件（Markdown）构建为 HTML/PDF 的流程 [11][14]。

**未找到的部分：**
- 检索结果中没有关于 mindspore.cn 首页、社区论坛、模型库等非文档板块是否静态化的说明。
- 没有找到官方对官网整体架构（如 CDN、SSG 框架、后端服务）的技术披露。

因此，只能确认**文档/教程部分是基于 Sphinx 预生成静态 HTML 的**，官网其他板块的静态化情况在检索结果中未找到依据。

### openEuler（openEuler-portal · openEuler 官网）

#### q_001 openEuler官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 12 |

引用链接：

- **deepseek-api**：
  1. https://www.openeuler.org/llms.txt
  2. https://agentboardai.app/site/openeuler.org
  3. https://www.openeuler.org/llms-full.txt
  4. https://www.openeuler.org/zh/community/ai-coding-assistants
  5. https://www.openeuler.org/zh/news/20260806-June%20Monthly%20Report/20260806-July%20Monthly%20Report
  6. https://www.openeuler.org/zh/projects/intelligence
  7. https://docs.openeuler.org/zh/docs/24.03_LTS_SP1/server/releasenotes/releasenotes/key_features.html
  8. https://docs.openeuler.org/zh/docs/24.09/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html
  9. https://docs.openeuler.org/zh/docs/25.03/server/releasenotes/releasenotes/key-features.html
  10. https://docs.openeuler.org/zh/docs/24.03_LTS_SP3/server/releasenotes/releasenotes/key_features.html
  11. https://docs.openeuler.org/zh/docs/24.03_LTS_SP2/server/releasenotes/releasenotes/key_features.html
  12. https://www.openeuler.org/zh/news/20260806-June%20Monthly%20Report/20260806-July%20Monthly%20Report.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### openEuler 官网的 AI 亲和度评估

###### 一、面向 AI 爬虫/Agent 的站点基础设施

**已具备：**
- 官网根目录提供 `/llms.txt`，内容为站点定位与关键页面清单（Markdown 格式），检索结果显示该文件约 267190 字符 [9][11]。
- 同时提供 `/llms-full.txt`，包含完整正文内容，便于 LLM 直接读取 [1]。
- 站点通过 HTTPS 提供服务 [11]。

**尚未具备（据第三方检测）：**
- 第三方站点 AgentBoard 对 openeuler.org 的 agent-ready 评级为 **D（20/100）**，10 项检查中仅通过 3 项 [11]。
- 具体缺失项包括：未发现 `/.well-known/ai-agent.json`（Agent manifest，0/15 分）[11]；未检测到 MCP、OpenAPI、Pricing 等可调用接口 [11]。
- A2A agent card 一项需付费报告才能查看 [11]。

###### 二、社区层面的 AI 友好政策

- openEuler 社区已正式发布《生成式AI工具使用与开源贡献策略》，明确将生成式 AI 与智能化 Agent 视为推动社区技术演进的重要生产力 [13][14]。
- 核心原则一为"保持开放，AI开发导向"，明确表示致力于构建"对人类开发者与 AI 代理同样友好的智能化开源生态"，鼓励开发者和自动化 Agent 参与代码编写、文档翻译、测试用例生成、运维自动化等贡献 [1][13]。
- 同时设有约束：开发者最终负责、透明度与可追溯（需披露 AI 工具使用、第三方材料来源、许可证信息、人工审查状态）[1][13]。
- 社区还制定了面向 Agent 的标准 System Prompt 规范，供 AI 编程助手、PR 自动审查 Agent 等遵循 [13]。

###### 三、站点内容本身的 AI 相关度

- 官网设有"openEuler 智能化解决方案"专题页，介绍搭载在 openEuler 上的大模型平台，涵盖 RAG 知识问答、工作流应用、智能体应用、智能调优、智能运维等功能 [3]。
- 该方案强调"openEuler 亲和"：镜像中原生包含全部能力，软件包选型适配 openEuler 源版本 [3]。
- 文档中系统性地覆盖 AI 专项内容，包括 OS for AI（兼容 CANN、CUDA 及 TensorFlow、PyTorch、MindSpore 等框架）与 AI for OS（openEuler Copilot System / openEuler Intelligence 的智能问答、智能调优、智能诊断等）[4][5][6][7][8]。
- 社区持续在 AI 方向布局，2026 年 7 月运作报告提到增强 Agentic AI 场景适配能力、孵化自托管 AI Agent 交互平台 PolyMind、提出 AI 原生软件工程范式并构建开源项目 AET 等 [14][15]。

###### 四、小结

从检索结果看，openEuler 官网在**内容层面**的 AI 亲和度较高：既有 llms.txt / llms-full.txt 这类面向 LLM 的站点说明书，也有大量 AI 专项文档与社区 AI 贡献政策 [1][9][13]。但在**机器可调用层面**（Agent manifest、MCP、OpenAPI 等）尚不完善，第三方检测给出的 agent-ready 评级为 D（20/100）[11]。

需要说明的是，检索结果中未找到 openEuler 官方对自身"AI 亲和度"的量化评分或官方评测报告，上述评级来自第三方站点 AgentBoard [11]。

#### q_002 openEuler官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 24 |

引用链接：

- **deepseek-api**：
  1. https://openeuler.csdn.net/6af5287040858c2d881a0cad.html
  2. https://openeuler.csdn.net/6aba9cdd05257b085713a296.html
  3. https://www.xinming.sg/geo
  4. https://cloud.baidu.com/article/9742966
  5. https://cloud.baidu.com/article/11923902
  6. https://www.openeuler.org/zh/oEEP?name=oEEP-0019+openEuler%E7%A4%BE%E5%8C%BA%E9%83%A8%E5%88%86%E8%BD%AF%E4%BB%B6%E5%8C%85%E8%87%AA%E5%8A%A8%E5%8C%96%E7%AE%A1%E7%90%86%E6%B5%81%E7%A8%8B
  7. https://www.openeuler.org/zh/blog/20230118-liufushou/liufushou.html
  8. https://www.openeuler.org/zh/wiki/about/introduce
  9. https://www.openeuler.org/en/wiki/about/introduce
  10. https://www.openeuler.org/zh/download?version=openEuler+22.03+LTS+SP4
  11. https://www.openeuler.org/zh/download
  12. https://www.openeuler.org/zh/download/archive/detail?version=openEuler+22.03+LTS+SP4
  13. https://www.openeuler.org/zh/news/20250530-dyb/20250530-dyb
  14. https://docs.openeuler.org/zh
  15. https://www.openeuler.org/zh/other/search?search=%E7%AE%A1%E7%90%86%E5%91%98%E6%8C%87%E5%8D%97&type=docs&version=25.03
  16. https://www.openeuler.org/zh/other/search?q=%E5%AE%89%E8%A3%85%E6%8C%87%E5%8D%97&type=docs&version=24.03_LTS_SP2
  17. https://www.66700.cn/structured-data-and-schema-markup.html
  18. https://www3.jianshu.com/p/b05047daf42c
  19. https://www.geqitech.com/blog/google-seo-structured-data-guide
  20. https://www.zixueya.com/riji/727.html
  21. https://www.openeuler.org/zh/showcase/cloud-computing/shenxinfu
  22. https://www.openeuler.org/zh/blog/20230519-EUR/20230519-EUR.html
  23. https://www.openeuler.org/zh/security/cve/detail?cveId=CVE-2025-41234&packageName=springframework
  24. https://www.openeuler.org/zh/news/20250930-openeuler2509/20250930-openeuler2509

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 先说结论

**未找到**任何公开资料对 openEuler 官网（openeuler.org）的 GEO（生成式引擎优化）表现做过专门评估或打分。检索结果中出现的"GEO"内容，要么是第三方营销文章恰好发布在 openEuler 社区的 CSDN 镜像站上 [1][2]，要么是通用的 GEO 方法论介绍 [3][4][5]，**均不涉及 openEuler 官网自身的 GEO 实践**。因此下面只能基于官网可观察到的公开页面特征，对照 GEO 的通用要求做间接推断，并明确区分"有依据"和"未找到依据"。

---

##### 一、GEO 的通用评判维度（检索所得）

GEO 指面向生成式 AI 平台的信息组织与优化，目标是让品牌/产品在 AI 生成回答中被正确理解、准确引用并合理推荐 [4]。其核心不是关键词密度或外链权重，而是**语义可理解性**：结构化的品牌知识表达、场景化内容覆盖、可信度信号建设 [4]。技术落地上强调把散落在官网、文档、图片、销售话术里的信息，转写为**结构清晰、口径一致、可交叉验证**的文本与数据 [5]。官网被视为 GEO 的"大本营"，因为它是唯一可自主发布、修改、下架，且能长期提供"可抓取、可解析、可核验"的内容资产 [1]。此外，GEO 效果是概率提升而非确定性控制，需要设计问题集定期测试主流生成式平台对品牌的提及率与语境 [4]。

---

##### 二、openEuler 官网可观察到的、对 GEO 有利的特征

**1. 信息架构清晰、栏目划分稳定**
官网导航固定包含"关于 openEuler / 新闻与资讯 / 获取与下载 / 支持与服务 / 互动与交流 / 贡献与成长"等一级栏目，下设成员单位、组织架构、社区章程、贡献看板、新闻、博客、白皮书、文档、FAQ、SIG 中心、课程中心等 [6][7][27]。这种稳定的层级结构有利于 AI 抓取与解析 [1]。

**2. 事实性内容集中且口径统一**
站点在页脚与介绍页反复使用同一段标准化描述："openEuler 是由开放原子开源基金会孵化的全场景开源操作系统项目，面向数字基础设施四大核心场景（服务器、云计算、边缘计算、嵌入式），全面支持 ARM、x86、RISC-V、loongArch、PowerPC、SW-64 等多样性计算架构" [6][7][27]。英文站也有对应表述 [26]。这符合 GEO 强调的"事实源唯一版本、统一口径"原则 [1]。

**3. 版本与下载信息结构化程度较高**
下载页按版本列出软件包类型、大小、镜像仓推荐、完整性校验、下载入口，并列出 AWS、Azure、阿里云、华为云、腾讯云、Docker Hub、Quay.io 等多种获取方式 [12][15][28]；版本页还标注 EOL 时间 [15]。这类表格化、字段化的信息便于被检索和比对 [5]。

**4. 文档中心已做面向"查找困难"的系统性优化**
社区 2025 年 4 月运作报告明确提到，针对用户反馈的"查找困难、内容冗杂、更新滞后、逻辑混乱"等问题，文档中心进行了系统性优化，聚焦文档生产机制改进 [13]。文档中心按"业务场景"（服务器、虚拟化、云原生、边缘计算、嵌入式、DevStation）组织，并设"热门搜索"入口 [23]。

**5. 站内搜索支持按类型与版本过滤**
搜索页支持 `type=docs`、`version=25.03` 等参数，并给出结果条数与"已搜到/未搜到"反馈 [21][22]。

**6. 中英文双语站点并存**
存在 `/zh/` 与 `/en/` 两套路径，英文站有独立的 About、News & Blogs、White Papers 等栏目 [26]。

**7. 有 API 与机器可读接口的探索**
社区已上线 openEuler API Documentation，个人中心支持私人令牌的创建/查看/更新/删除，初始权限范围限定为 oeas-api [13]。

---

##### 三、可能的短板与风险（多为间接推断）

**1. 未找到任何结构化数据（Schema.org / JSON-LD）的公开证据**
检索结果中没有 openEuler 官网部署 Schema.org 标记、富摘要或知识图谱优化的任何记录。而结构化数据被普遍视为提升机器可读性与 AI 引用概率的关键手段 [16][17][18][19]。**此项为"未找到依据"，不能断言其未做，但公开资料中确无佐证。**

**2. 未找到任何 GEO 监测/基线数据**
GEO 实践要求设计专业领域与泛场景问题集，定期测试主流生成式平台对品牌的提及率、提及语境与推荐理由，形成基线并跟踪变化 [4]。检索结果中**未找到** openEuler 社区公开过此类监测报告或基线数据。

**3. 文档分散在多个仓库，存在口径一致性风险**
官方说明指出：基础特性文档（发行说明、快速入门、安装、升级、管理员指南等）存放在 openEuler/docs 仓，由 DOC SIG 生产维护；而增量特性文档（A-Tune、x2openEuler、oeAware 等用户指南）责任主体为各特性所属 SIG 组，分别存放在各 SIG 组的文档/源码仓内 [21]。这种"多源生产"模式与 GEO 强调的"事实源唯一版本"存在张力 [1]。

**4. 站内搜索结果的呈现较为碎片化**
从检索到的搜索页看，结果以文档片段形式拼接展示，并出现"共 130"条结果、分页 24 页等情况 [21][22]，片段中夹杂大量导航与页脚文本。这可能影响 AI 对正文语义的准确抽取 [5]。

**5. 页面存在大量重复的模板化文本**
多个不同页面的检索快照中，页脚描述、Cookie 提示、"满意度反馈"弹窗文案高度重复 [6][7][8][9][10][27][28]。这类噪声可能稀释页面主体内容的语义密度 [5]。

**6. 内容时效性标注不统一**
部分页面版权年份显示为 2025，部分为 2026 [7][9]；文档版本众多（22.03 LTS SP3/SP4、24.03 LTS SP2/SP3/SP4、25.03、25.09、26.03、26.09 等）[11][12][15][28]。GEO 要求数据准确且及时更新 [16]，多版本并存会增加 AI 判断"当前有效事实"的难度。

**7. 未找到 GEO 相关的官方表态**
检索结果中**未找到** openEuler 官方或社区关于 GEO 战略、AI 搜索可见性目标的任何公开表述。

---

##### 四、总体判断

- **有依据的正面项**：信息架构稳定、核心事实口径统一、下载与版本文档字段化程度高、文档中心已针对检索体验做过系统优化、具备中英双语与 API 探索 [6][7][12][13][15][21][23][26][27]。
- **有依据的待改进项**：文档多仓分散生产带来的口径一致性风险、搜索结果碎片化、页面模板化文本重复、多版本并存下的时效性判断困难 [1][5][16][21][22]。
- **明确未找到依据的项**：官网是否部署 Schema.org/JSON-LD 结构化数据、是否建立 GEO 问题集监测基线、是否有官方 GEO 战略表述——**检索结果中均无相关信息，无法评价**。

如需给出确定性的 GEO 评分，建议直接对 openeuler.org 关键页面做结构化数据检测（如 Rich Results Test）与多平台 AI 问答抽样测试，这两类一手数据在本次检索中均未获得。

#### q_003 openEuler官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 4 |

引用链接：

- **deepseek-api**：
  1. https://gitee.com/imjoey
  2. https://gitee.com/openeuler/website
  3. https://www.openeuler.org/zh/news/openEuler/20250410-odd4/20250410-odd4.html
  4. https://www.openeuler.org/zh/news/openEuler/20240409-InnovationCompetition/index.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

**结论：检索结果中没有直接说明 openEuler 官网（openeuler.org）是否采用静态化页面，因此无法给出确定答案。** 不过检索到一些间接线索，可供参考：

1. **官网源码仓库是公开的，且以 HTML 为主**：openEuler 官网的源码托管在 `openEuler/website` 仓库中，该仓库被标注为 HTML 项目，并已迁移至 AtomGit 平台 [14][20]。仓库中包含 `archetypes`、`content`、`data` 等目录结构 [20]，这种目录组织方式常见于静态站点生成器（如 Hugo）项目，但检索结果并未明确说明其构建方式。

2. **仓库分支中出现过与 Hugo 相关的分支**：`openEuler/website` 仓库的分支列表中有 `feature/add-hugo-book-license` [20]，这暗示官网可能使用过 Hugo 相关技术，但检索结果未给出进一步说明。

3. **官网页面 URL 呈现静态化特征**：例如新闻页面地址为 `https://www.openeuler.org/zh/news/openEuler/20250410-odd4/20250410-odd4.html`，以 `.html` 结尾 [17][27]，符合静态页面的常见形式，但仅凭 URL 后缀不能断定其生成方式。

4. **官网文档中心曾进行过改版重构**，优化了信息架构、搜索体验等 [17]，但该新闻未提及页面是静态生成还是动态渲染。

综上，**未找到明确说明 openEuler 官网是否静态化的权威资料**。如需确认，建议直接查看 AtomGit 上的 `openeuler/website` 仓库构建配置（如是否存在 Hugo/Next.js 等静态生成工具的配置文件）或咨询社区。

### openGauss（openGauss-portal · openGauss 官网）

#### q_001 openGauss官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 6 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://www.sohu.com/a/1108318543_122993170
  3. https://blog.csdn.net/weixin_44205044/article/details/166007796
  4. https://docs.opengauss.org/zh/docs/latest/datavec/mcp.html
  5. https://opengauss.org/zh/news/2026-09-03
  6. https://opengauss.org/zh/news/2026-04-15/0415_March%20Monthly%20Report.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

根据检索结果，openGauss 官网在“AI 亲和度”（即面向 AI 大模型/Agent 的可读性与可发现性）方面已有明确的建设动作，但检索结果中**未找到**对官网 AI 亲和度的量化评分或第三方评测结论，因此只能从已公开的改造措施来描述。

**一、官网层面已落地的 AI 友好配置**

- openGauss 官网根目录已提供 `llms.txt`（https://opengauss.org/llms.txt），以 Markdown 索引形式列出站点核心栏目，包括“关于我们”“学习进阶”“AI 专区”“RAG 专区”“生成式AI工具使用与开源贡献策略”“兼容性列表”“社区贡献指南”等，便于 AI 大模型优先抓取核心知识库页面 [3]。按业界通行做法，`llms.txt` 是专门写给 AI 大模型看的“网站说明书”，用于告诉 AI 哪些页面是核心知识库、哪些内容不必重点采信 [6][7]。
- 文档站（docs.opengauss.org）页面已支持 Markdown 优化版本，例如 MCP 相关页面顶部提示“Are you an LLM? You can read better optimized documentation at /zh/docs/latest/datavec/mcp.md”，即提供单页 `.md` 端点供 AI 直接读取 [24]。

**二、社区公开的 AI 亲和改造进展**

- 2026 年 8 月社区运作报告提到“一图读懂 | openGauss 社区 AI 亲和有哪些新变化？”，并在《openGauss 开源技术说》第三期直播中分享了“AI 代码合规追溯与度量及 AI 友好型官网 GEO 优化” [5]。这说明官网 AI 友好化（GEO 优化）是社区正在推进的专项工作。
- 社区在仓库中以 `AGENTS.md` 形式沉淀“Agent 可理解、可执行”的代码提交规范，并通过 PR 模板、CI 校验 AI 使用声明与 Co-Authored-By 信息，提升 AI 辅助贡献的透明度与可追溯性 [5]。
- 社区发布《生成式 AI 工具使用与开源贡献策略》，明确 AI 工具可用于辅助代码、文档贡献，贡献者需对内容承担完整责任，并要求 AI 生成内容的关键元数据（Agent 平台、模型、Prompt 摘要）可追溯 [3][5]。

**三、与 AI 亲和相关的产品侧支撑**

- openGauss 提供 MCP Server（自 7.0.0-RC3 引入），让 AI Agent 通过标准化协议操作数据库，其工具中包含“查询 openGauss 官网文档”能力，可直接检索官方文档 [15][24]。
- 官网设有“AI 专区”和“RAG 专区”，展示 Agent、RAG 生态与集成方案 [3]。

**结论**：从检索结果看，openGauss 官网已具备 `llms.txt`、文档 Markdown 端点、AGENTS.md 规范、GEO 优化专项等 AI 亲和基础设施，属于“有明确建设动作”的状态 [3][5][24]；但**未检索到**对其 AI 亲和度的具体评分、覆盖率或第三方评估数据，无法给出量化评价。

#### q_002 openGauss官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 11 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://aigcharness.com/blog/llms-txt-guide
  3. https://zhuanlan.zhihu.com/p/2069551069336753260
  4. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  5. https://docs.opengauss.org/zh/docs/7.0.0-RC3/appendix/obtaining_opengauss_resources.html
  6. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  7. https://github.com/opengauss-mirror/docs
  8. https://geo.workagentpro.com/p/cn-case-teardown-45-to-96-site-fix-guide-2026
  9. https://www.airanklab.com/zh-CN/blog/llms-txt-shi-shenme-ai-robots-txt-peizhi-zhinan
  10. https://blog.openreplay.com/zh/llms-txt-ai-%E8%AF%BB%E5%8F%96%E7%BD%91%E7%AB%99%E7%9A%84%E6%96%B0%E6%96%B9%E5%BC%8F
  11. https://opengauss.org/zh/license

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

#### openGauss 官网 GEO 现状评估

##### 先说结论

从检索到的资料看，openGauss 官网（opengauss.org）在 GEO 上**已经做了最基础、也最关键的一步：部署了 `llms.txt`**，并且内容组织对 AI 抓取比较友好；但检索结果中**没有找到**关于其 JSON-LD 结构化数据、robots.txt 对 AI 爬虫放行策略、AI 引用率实测等方面的任何公开信息，因此这些维度无法给出有依据的评价。

##### 一、已确认做对的地方（优点）

**1. 部署了 llms.txt，且结构规范**

官网根目录存在 `https://opengauss.org/llms.txt` [1]。该文件采用 Markdown 格式，一级标题写站点名，引用块给出一句话定位（"openGauss是一款高性能、高安全、高可靠的企业级开源关系型数据库"），随后用二级标题分区块列出核心页面链接及说明 [1]。这符合 llms.txt 的推荐写法：放在站点根目录、UTF-8 编码、Markdown 结构清晰，结构越清晰 LLM 解析越准 [11]。

**2. 精选而非堆砌，信噪比控制得当**

llms.txt 中列出的条目是经过挑选的核心板块（关于我们、学习进阶、AI 专区、RAG 专区、版本生命周期、FAQ、金融专区、社区荣誉等），每条附一句功能性描述 [1]。检索资料指出，llms.txt 的常见错误之一是把 200 个页面全部列入，导致信噪比过低被模型直接跳过，"20–50 个精选链接，远胜 200 个无差别列表" [14]。openGauss 的做法避开了这个坑。

**3. 描述是功能性事实，不是营销话术**

例如"RAG专区介绍检索增强生成(RAG)技术,展示openGauss结合大语言模型的RAG软件生态,涵盖智能问答、知识库、GraphRAG等应用" [1]。检索资料明确把"行业领先的解决方案""优质服务一览"这类表述列为错误示范，认为对 AI 没有任何信息量，正确做法是"功能性描述，一行一个可被引用的事实" [14]。openGauss 的写法符合这一标准。

**4. 内容本身具备 GEO 友好的"可引用"特征**

GEO 的关键信号包括结构化排版、数据可溯源、权威引用、直接回答用户问题 [6]。openGauss 官网的内容体系天然具备这些特征：文档包含大量示例 [3][5]，有版本生命周期管理规范、FAQ、安全公告与 CVE 等可溯源信息 [1][3]，并且提供知识图谱（集群管理、数据库工具、数据库内核、数据库驱动）[3][5]。这类内容正是 AI 引擎在生成答案时愿意采纳的证据型材料。

**5. 文档多语言、多版本，覆盖面广**

官方文档仓库同时维护中文和英文两种语言文档，并包含轻量版与企业版 [26]；官网文档按版本分支呈现（如 3.0.0、2.1.0、1.0.0 等）[26]，最新版本文档也在持续更新 [5]。对 GEO 而言，这意味着 AI 在不同语言、不同版本提问下都有对应信源可抓。

##### 二、检索中未找到依据的方面（无法评价）

以下维度在本次检索结果中**没有任何信息**，不能凭推测下结论：

- **JSON-LD / Schema.org 结构化数据**：未检索到 openGauss 官网是否在首屏 HTML 注入 Organization、WebSite 等结构化标记。检索资料显示这是 GEO 改造中"45 分向 90+ 跨越的关键单项" [20]，但 openGauss 是否做了、做得如何，无据可查。
- **robots.txt 对 AI 爬虫的放行策略**：未检索到 openGauss 官网 robots.txt 的内容。检索资料特别提醒"llms.txt 存在但 robots.txt 屏蔽了 AI 爬虫"是最隐蔽的矛盾配置 [14]，但 openGauss 是否存在此问题，无法确认。
- **llms-full.txt**：未检索到官网是否提供该文件（用于向 AI 直接提供重点页面完整正文）[12]。
- **llms.txt 的更新频率**：检索资料建议每季度例行检查、网站结构大调整时立即同步 [14]，但 openGauss 的维护节奏无公开信息。
- **AI 引擎实际引用率 / 可见度评分**：未检索到任何针对 openGauss 官网的 GEO 效果实测数据。

##### 三、需要提醒的两点

**1. llms.txt 本身不是标准，收益是推测性的**

llms.txt 是 Jeremy Howard 于 2024 年提出的社区规范，不是 W3C/IETF 标准，AI 引擎也没有承诺必须读取它 [11]。检索资料还指出，目前"没有证据表明任何主要 AI 提供商使用 llms.txt 文件"，实施目前纯粹是推测性的 [15]。因此 openGauss 部署 llms.txt 是"成本极低、有则受益、无则错过"的合理选择 [11]，但不能据此断言其 GEO 效果已经领先。

**2. 检索中出现了官网 404 页面**

检索结果中 `https://opengauss.org/zh/license` 返回 404 Not Found [22]。虽然单个失效链接不足以评价整体 GEO 水平，但 llms.txt 中列出的链接若出现失效，会直接影响 AI 对该文件可信度的判断——检索资料强调 llms.txt 需要随 URL 变更同步更新 [14]。

##### 四、总体判断

openGauss 官网在 GEO 的**"内容导览层"做得比较扎实**：llms.txt 存在、结构规范、条目精选、描述为功能性事实，且站点本身拥有大量可溯源的技术文档与示例，属于 GEO 友好的内容资产 [1][3][5][11][14]。但在**"机器可读标记层"（JSON-LD）和"访问控制层"（robots.txt 对 AI 爬虫策略）**上，本次检索未获得任何依据，无法判断其完成度。若要给出完整评估，需要进一步核查官网首页 HTML 源码中的 `application/ld+json` 标记、robots.txt 内容，以及是否存在 llms-full.txt。

#### q_003 openGauss官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 4 |

引用链接：

- **deepseek-api**：
  1. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  2. https://docs.opengauss.org/zh/docs/3.1.1/docs/BriefTutorial/openGauss%E8%B5%84%E6%BA%90%E8%8E%B7%E5%8F%96.html
  3. https://opengauss.org/zh/blogs/opengaussblog/%E5%A6%82%E4%BD%95%E5%90%91openGauss%E7%A4%BE%E5%8C%BA%E6%8F%90%E4%BA%A4%E4%BD%A0%E7%9A%84%E7%AC%AC%E4%B8%80%E7%AF%87%E5%8D%9A%E5%AE%A2.html
  4. https://gitee.com/zhu_jinwei

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

根据检索结果，**未找到**任何说明 openGauss 官网站点是否采用静态化页面（SSG/预渲染）的官方资料。检索到的内容仅涉及官网的功能栏目介绍，以及博客内容如何同步到官网，没有提及页面渲染方式或静态化实现。

可确认的相关信息如下：

- openGauss 官网提供软件下载、官方文档、社区介绍、认证、知识图谱、安全、活动、博客等信息栏目 [1][16]。
- 社区博客以 Pull Request 方式提交到 blog 仓库，合入后“会自动同步到社区官网” [20]；官网和博客都托管在 Gitee 上 [20]。这说明官网内容存在从仓库到站点的自动同步流程，但检索结果未说明该同步是否通过静态站点生成实现。
- 官网存在 `openGauss/website` 仓库（描述为“openGauss official website”）[22]，但检索结果未展示其技术栈或构建方式。

因此，关于“openGauss 官网是否在静态化页面”这一问题，现有检索结果中没有依据，无法给出肯定或否定的结论。如需确认，建议直接查看 Gitee 上 openGauss/website 仓库的构建配置或部署说明。

### openUBMC（openUBMC-portal · openUBMC 官网）

#### q_001 openUBMC官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 17 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://www.sohu.com/a/1108318543_122993170
  3. https://cobb789.github.io/posts/llms-txt-web-talking-to-machines
  4. https://blog.csdn.net/hzbluu110/article/details/170925010
  5. https://www.openubmc.cn/docs/zh/development/tool_guide/ai_assisted_programming_guide.html
  6. https://www.openubmc.cn/docs/en/latest/development/tool_guide/ai_assisted_programming_guide.html
  7. https://www.openubmc.cn/docs/zh/latest/common_tools/bmc_studio/user_guide/bmc_studio_smart_qa.html
  8. https://discuss.openubmc.cn/t/topic/8126
  9. https://www.openubmc.cn/docs/zh/latest/common_tools/bmc_studio/user_guide/bmc_studio_usage_instructions.html
  10. https://www.openubmc.cn/docs/zh/latest/common_tools/bmc_studio/user_guide/bmc_studio_log_reviewer
  11. https://www.openubmc.cn/en/ai-coding-assistants
  12. https://www.openubmc.cn/zh/ai-coding-assistants
  13. https://www.openubmc.cn/zh/news/community-operation%20report7
  14. https://www.openubmc.cn/en/sig/sig-ai
  15. https://news.sina.com.cn/sx/2026-09-30/detail-initqvcf2131797.shtml
  16. https://www.eefocus.com/article/2117265.html
  17. https://docs.basicmemory.cn/reference/llms-txt

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

#### openUBMC 官网的 AI 亲和度评估

根据检索结果，openUBMC 官网在“面向 AI 的可读性、可调用性”方面做了较多专门设计，整体 AI 亲和度**较高**。具体证据如下：

##### 一、机器可读的文档入口

- 官网提供了 `https://www.openubmc.cn/docs/llms.txt`，这是一份面向大模型的文档导读文件，包含项目简介、中英文说明，以及快速入门、架构设计等分组链接列表 [11]。llms.txt 是专门写给 AI 大模型看的“说明书”，用于告诉 AI 哪些页面是核心知识库、优先抓取 [12][13]。
- 需要说明的是，llms.txt 目前仍是社区提议而非正式互联网标准，且“网站提供 llms.txt”并不等于主流大模型平台已公开确认会读取它 [15]。

##### 二、文档已接入 AI 编程工具生态

- openUBMC 社区文档已经进入 Context7，AI 能够更好地理解 openUBMC 的架构、API 和开发规范；官方推荐使用 Context7 MCP Server 作为 AI 辅助编程的核心组件 [26][27]。

##### 三、通过 MCP 向 AI Agent 开放社区知识库

- openUBMC Studio 内置 MCP（Model Context Protocol）服务，把社区知识库（架构设计、开发指南、安装部署、接口 API、社区经验等文档的语义索引）封装为 MCP 工具，供任意 AI Agent 调用 [20][21]。
- 该服务在本机 `http://localhost:9876/mcp` 暴露标准 MCP Streamable HTTP 服务，服务名为 `openubmc-studio`，提供 `openubmc_kb_query`（检索问答）、`openubmc_kb_list`（文档清单）、`openubmc_kb_status`（索引状态）三个工具 [20][21]。
- 只要 Agent 支持 MCP Streamable HTTP 协议即可手动接入，不限于特定平台 [20][21]。

##### 四、AI 引导与 AI 辅助开发能力

- Studio 提供“AI 引导环境初始化”能力：将预置 Prompt 发给 AI Agent（如 opencode、Claude Code、Cursor）后，Agent 会检测状态、诊断问题并引导完成开发环境初始化 [25]。
- 一键日志解析支持“Agent 日志体检”，前提包括启用 `openubmc-rag` 扩展、可访问 LightRAG 服务、AI Agent 可访问 Studio MCP 工具 [24]。

##### 五、社区层面的 AI 友好政策

- 社区明确将“开放与面向 AI 开发”列为核心原则，欢迎人类开发者与自动化 Agent 共同贡献（代码编写、文档翻译、测试用例生成、运维自动化等）[6][16]。
- 同时要求 AI 辅助贡献披露 Agent 平台、模型、Prompt 摘要等元数据，并由人类贡献者承担最终责任 [6][16]。
- 社区已发布《生成式AI工具使用与开源贡献策略》，并设有 AI SIG [17][18]。

##### 六、生态与开发者反馈

- 在华为全联接大会 2026 上，开发者反馈“openUBMC Studio 与 AI 集成后，技术知识检索、概念理解、问题自查效率都提升了很多” [7]。
- 社区也在探索“BMC Agentic”演进路径，未来将依托 Agent Runtime 支持 LLM、MCP、A2A 等协议 [9]。

##### 未找到依据的部分

- 检索结果中**未找到**对 openUBMC 官网“AI 亲和度”的量化评分或第三方评测数据，因此无法给出具体分数或排名。
- 检索结果中**未找到**官网是否提供 `llms-full.txt`、页面级 `.md` 原始版本或 `Accept: text/markdown` 内容协商等更细粒度的 AI 友好能力说明（这些是其他站点常见的做法 [14]，但 openUBMC 官网是否有此配置未见记载）。

**小结**：从 llms.txt、Context7 收录、MCP 知识库工具、AI 引导初始化、AI 贡献政策等多维度看，openUBMC 官网及配套工具链对 AI 的友好程度在开源项目中属于较积极的一类；但缺乏公开的量化评测，且 llms.txt 的实际被读取情况无法从检索结果中确认。

#### q_002 openUBMC官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 23 |

引用链接：

- **deepseek-api**：
  1. https://joeeeeey.github.io/geo-whitepaper/pages/013-%E5%9F%BA%E7%A1%80%E8%AE%A4%E7%9F%A5
  2. https://joeeeeey.github.io/geo-whitepaper/pages/044-GEO-生成式引擎优化
  3. https://joeeeeey.github.io/geo-whitepaper/pages/044-GEO-%E7%94%9F%E6%88%90%E5%BC%8F%E5%BC%95%E6%93%8E%E4%BC%98%E5%8C%96
  4. https://www.letsclouds.com/news/GEO-实操指南：内容如何被“AI搜索”引用？
  5. https://www.openubmc.cn/docs/zh/latest/general_faq/common_faq.html
  6. https://www.openubmc.cn/docs/zh/latest/general_faq/common_faq
  7. https://www.openubmc.cn/docs/zh/latest/integration/integration_faq
  8. https://www.openubmc.cn/docs/zh/development/quick_start/explore_openubmc.html
  9. https://www.openubmc.cn/docs/en/latest/development/specifications/ipmi/details/App-06h/2fh-get-bmc-global-enables.html
  10. https://www.openubmc.cn/docs/en/latest/development/specifications/bmc_cli/bmc_cli_dict/ipmcget-smbios-serialnumber
  11. https://www.openubmc.cn/zh/version/1.0.0
  12. https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/redfish_custom/redfish_spec/details/Managers/Entries
  13. https://www.openubmc.cn/zh/sig/sig-docs
  14. https://www.openubmc.cn/docs/zh/latest/build_upgrade/build/build_guide/schema.html
  15. https://www.openubmc.cn/docs/zh/latest/build_upgrade/build/build_guide/schema
  16. https://www.openubmc.cn/docs/zh/latest/feature_dev/component_interface_spec/profile_schema.html
  17. https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/redfish_custom/redfish_spec/details/Public_Fixed/SchemaStore.html
  18. https://www.0556yh.com/news/seo-faq-jiegouhu-shuju-fu-zhaiyao.html
  19. https://bk.sheepgeo.com
  20. https://www.openubmc.cn/docs/zh/latest/hardware/csr_ref/csr_dict/csr_customization_merge.html
  21. https://www.openubmc.cn/docs/zh/development/develop_guide/product_development/introduction.html
  22. https://northamericaheadlines.com/%E5%8D%8E%E4%B8%BA%E5%AE%A3%E5%B8%83-openubmc-%E5%BC%80%E6%BA%90%EF%BC%9A%E6%8E%A8%E8%BF%9B%E6%99%BA%E8%83%BD%E7%AE%97%E5%8A%9B%E7%AE%A1%E7%90%86%E6%96%B0%E6%97%B6%E4%BB%A3
  23. https://www.doit.com.cn/p/519798.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

#### openUBMC 官网 GEO 情况评估

##### 先说结论

**检索结果中没有找到任何针对 openUBMC 官网做过 GEO（生成式引擎优化）专项评估、评分或监测的数据**，也没有找到 openUBMC 官方关于 GEO 策略的公开说明。因此无法给出"GEO 做得好/不好"的量化结论。下面只能基于官网公开可见的内容形态，对照 GEO 的通用方法论做**间接推断**，并明确区分"有检索依据"和"无依据"的部分。

---

##### 一、GEO 的评判维度（检索依据）

GEO 指针对 AI 驱动的生成式搜索引擎进行内容优化，目标是让品牌内容在 AI 生成的回答中获得更高可见度；与传统 SEO 关注排名不同，GEO 关注内容是否被 AI 回答直接引用 [11]。其可见性度量包括词数归一化、位置加权词数、主观可见性三类 [10]。有效的 GEO 手法中，**统计数据补充、引用名言、引用来源**三种方法提升幅度最大（位置加权词数最高 +40%，主观可见性最高 +28%），而**关键词填充几乎无效甚至有负面影响**；流畅性优化和易懂化也有 15–30% 提升 [9][10]。实操层面，使用**模块化内容（FAQ、步骤指南、小节分块）**更符合 LLM 的模式，更容易被摘录/引用 [12]。

---

##### 二、openUBMC 官网在 GEO 上的**潜在优势**（有检索依据）

1. **内容体量大、主题聚焦，语义覆盖好**
   官网文档中心覆盖开发、接口、硬件适配、构建升级、安全等大量细分主题，仅"常见问题"就按安装部署、构建升级、硬件适配、部件适配、传感器、FRU、网络管理、BIOS、事件告警、安全管理、高效运维、接口定制、整机集成等十余类场景组织 [24][25]。这种高密度的领域内容有利于被 AI 检索命中。

2. **天然具备 FAQ 型模块化结构**
   官网设有专门的"常见问题"章节，按"使用场景 / 问题分类 / 常见问题"的表格形式组织 [24][25]，另有集成 FAQ、CLA FAQ 等 [23]。FAQ 与分块结构正是 GEO 实操中被推荐的内容形态 [12]。

3. **定义清晰、可直接摘录的说明性段落**
   例如对 BMC 的定义、定位（"独立于主系统的离线管理核心""连接管理员与硬件的桥梁""保障硬件稳定运行的守护者"）以及 openUBMC 的三大优势（微组件架构、社区友好、开放标准）都以完整自洽的句子呈现 [1]，这类表述便于 AI 直接引用。

4. **中英文双语内容**
   官网同时提供中文与英文文档页面（如英文版 IPMI、CLI 文档）[7][8]，扩大了可被不同语言模型检索的语料面。

5. **权威性与来源可追溯**
   文档页标注"更新时间"（如 2026/08/06、2026/07/28）并提供"在 AtomGit 上查看源码"入口 [7][8]，版本页明确许可证为木兰宽松许可证（Mulan PSL v2）[5]。引用来源与时效标注属于 GEO 中被验证有效的优化手段 [9][10]。

6. **结构化元信息较丰富**
   官网导航体系完整（下载/开发/文档/学习/支持/社区/动态），并列出 25.12 LTS SP4、26.09 等版本及其定位说明 [2][6]，有助于 AI 理解站点结构与版本语义。

---

##### 三、**潜在不足 / 风险点**（部分为推断，需注意）

1. **未找到官网使用 Schema.org 结构化标记（如 FAQPage、TechArticle）的证据**
   检索到的 schema 相关内容全部是 openUBMC 产品自身的 JSON Schema / Redfish Schema 技术文档 [18][19][20][22]，**与网站层面的 SEO/GEO 结构化数据标记无关**。FAQ 结构化数据（Schema.org `FAQPage`）是提升搜索富摘要展示的常见做法 [21]，但官网是否部署了此类标记，检索结果中**未找到依据**。

2. **未找到任何 GEO 效果监测或 AI 引用率数据**
   没有检索到 openUBMC 官网在 ChatGPT、Perplexity、DeepSeek 等生成式引擎中的引用率、可见性评分或第三方 GEO 评测报告。GEO 市场已出现多维度评估框架与监测工具 [13]，但 openUBMC 是否接入或披露相关数据，**未找到依据**。

3. **文档页面存在大量重复的导航样板内容**
   多个文档页抓取结果中，正文之前都重复出现大段相同的侧边栏/导航文本（版本列表、快捷链接、社区交流等）[2][6][7][8][23][26]。这类模板化重复内容会稀释正文的语义密度，而 GEO 强调"语义密度高而非简单堆砌" [11]，可能对 AI 抽取正文造成干扰。**此为基于抓取结果的观察，非官方评估结论。**

4. **缺少统计数据和量化证据的密集呈现**
   官网文档以机制说明和操作指南为主 [1][3]，检索到的页面中较少见到带具体数字的统计型陈述（对比之下，媒体报道中才有"宕机率降低 60%""节能提升 5%"等量化表述 [15][16]）。而统计数据补充是 GEO 中提升幅度最大的方法之一 [9][10]。**此为对比推断，未找到官网自身的 GEO 优化说明。**

5. **内容以技术文档为主，缺少面向"问答式查询"的总结性内容**
   GEO 场景下用户倾向自然语言提问（"我该怎么做/为什么会这样"）[12]。官网虽有 FAQ，但检索到的 FAQ 多为问题标题的索引表格 [24][25]，未见针对单个问题给出完整自洽答案段落的证据。

---

##### 四、明确未找到的内容

- openUBMC 官网的 GEO 专项评估报告、评分或排名：**未找到**。
- 官网是否部署 Schema.org / FAQPage 等结构化数据标记：**未找到依据**。
- 官网在主流生成式引擎中的引用率、AI 可见性监测数据：**未找到**。
- openUBMC 官方关于 GEO/SEO 策略的任何公开表述：**未找到**。

---

##### 建议

若需要给出确定结论，建议直接对 openubmc.cn 做一次实测：用 ChatGPT / Perplexity / DeepSeek 等就"什么是 openUBMC""openUBMC 和 OpenBMC 的区别""openUBMC 如何做硬件适配"等问题提问，统计官网被引用频次与引用位置，再对照 GEO 的三类可见性指标 [10] 打分。这比基于页面形态的间接推断更可靠。

#### q_003 openUBMC官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 6 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/zh/latest/build_upgrade/build_overview
  2. https://www.openubmc.cn/docs/zh/latest/reference/ref_guide.html
  3. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/Introduction.html
  4. https://www.openubmc.cn/docs/zh/latest/build_upgrade/build/build_guide/build_customized_products
  5. https://blog.csdn.net/weixin_29188043/article/details/172116808
  6. https://www.openubmc.cn/zh/blogs/20261119UBMC-studio-white-branding

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

根据检索结果，**未找到**关于 openUBMC 官网站点（openubmc.cn）是否采用静态化页面（SSG/静态托管）的直接说明，因此无法确认。

检索到的相关信息仅涉及以下内容，均不能作为"官网是否静态化"的依据：

- openUBMC 官网提供文档中心、博客、社区论坛、应用市场等栏目 [6][7]，文档内容在 `openUBMC/docs` 仓中维护，`docs` 目录下的内容会展示于官网 [16]；但检索结果未说明这些页面是构建期预渲染的静态 HTML 还是服务端动态渲染。
- 检索结果中出现的"静态"字样均与网站渲染无关，例如构建制品中的"静态配置权限"（permissions.ini）[2]，以及 openUBMC 固件中的"电源策略静态化"[1]。
- 检索结果中出现的"Web 静态资源"指的是 BMC 固件 Web 界面的白牌定制资源，与官网无关 [3]。

如需确认，建议直接查看 openubmc.cn 页面源码（是否返回预渲染 HTML）、其部署方式或社区仓库中的站点构建配置。

## 说明

- 本维度为纯数据采集（监控自定义问题集在 AI 平台的反馈），不做合规判定、不提 issue；引用为答案中 `[n]` 标注实际引用的 URL，`searched_urls`（搜索命中全集）见 responses JSON。
- 三平台均为 OpenAI 兼容 API + tavily function calling（模拟联网问答），与各平台 web 端搜索行为不完全等同，跨平台结论不直接对比 web 端。
- 完整数据：`reports/ai-responses/2027-01-02/responses/<问题集>.json`（GEO-Assessment responses.json 兼容格式）。

> 注：本报告由 checks/ai-responses/collect.mjs 自动生成。问题集维护约定见 question-sets/README.md。
