# AI 平台问答采集报告

- 采集时间：2026-12-27T15:30:28.271Z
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
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 11 |

引用链接：

- **deepseek-api**：
  1. https://zhuanlan.zhihu.com/p/2061510585318109266
  2. https://k.sina.cn/article_7857201856_1d45362c001908bb9w.html?from=
  3. https://k.sina.com.cn/article_7857201856_1d45362c001908bb9w.html?from=tech
  4. https://www.mindspore.cn/mindinsight/docs/zh-CN/master/mindinsight_install.html
  5. https://www.mindspore.cn/docs/zh-CN/r2.3.0/design/overview.html
  6. https://findmoreai.com/zh-hans/ai-tools/mindspore-cn
  7. https://blog.csdn.net/Kenji_Shinji/article/details/126221498
  8. https://www.mindspore.cn/news/detail?id=3714
  9. https://www.mindspore.cn/technology-blogs/zh/3714
  10. https://cn.linkedin.com/posts/孟原-李-4b2a24225_mindspore是华为自研的全场景ai计算框架为开发者提供丰富的api工具-activity-6864511433246412801-SX_W
  11. https://www.mindspore.cn

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 关于“AI亲和度”的说明

先说明一点：检索结果中**没有找到**针对 MindSpore 官网的“AI亲和度”官方评分或第三方评测报告。行业里“AI友好度/AI亲和度”通常指网站内容被生成式AI大模型发现、抓取、理解、采信并推荐的综合能力，目前尚无统一国标，一般从“AI可发现性、AI爬虫友好度、结构化数据、语义内容完整度、权威信任信号、技术性能兼容”六大维度量化自测，满分100分，80分以上即具备较好的AI搜索曝光基础 [15][16][17]。以下按这些维度，仅依据检索到的公开信息做定性判断。

###### 1. 内容与文档的机器可读性（结构化/语义完整度）
- 官网提供完整的文档体系，包括设计概览、安装指南、API 映射表、知识地图、教程与视频课程等，栏目层级清晰（核心框架、大模型套件、科学计算套件、领域套件、工具、模型库、生态资源、技术学习、专区等）[10]。
- 文档以结构化 HTML 页面发布，含版本化路径（如 `/docs/zh-CN/r2.3.0/...`），便于抓取与版本区分 [4]。
- 官方明确将“API友好、调试难度低”作为框架设计目标之一 [4]，并强调提供“全面的文档和教程”以降低学习曲线 [7]。

###### 2. 面向 AI 的问答/检索能力（AI 可发现性与交互）
- 社区有“MindSpore易点通机器人”开源项目，目标是提供面向开发者的智能问答服务，覆盖官网/资料/指南类问题，支持多轮对话与相似问答推荐，规划覆盖 80% 以上常见问题 [14]。
- 官网技术博客发布了“基于 MindSpore 和 DeepSeek 打造 Agent+RAG 问答系统”的实践文章，用 RAG 解析 MindSpore 设计概览 PDF 构建智能问答系统 [11][12]。
- 官网设有“DeepSeek专区”入口 [10]。

###### 3. 权威信任信号
- 官网为华为自研全场景 AI 框架的官方站点，提供开源社区（Gitee/AtomGit）、论坛、Issue 反馈、合作邮箱等官方渠道 [3][8]。
- 站点展示社区成就、社区伙伴、版本动态（如昇思 2.11 版本发布）、学术论文与应用案例等权威资产 [8][10]。

###### 4. 技术性能与抓取兼容性
- 检索结果中**未找到**关于 mindspore.cn 的 robots.txt、llms.txt、Sitemap、HTTP 响应头、HTTPS 配置、页面加载速度等具体技术检测数据，因此无法就“AI爬虫友好度”和“技术性能兼容”给出结论。

###### 结论
从检索到的公开信息看，MindSpore 官网在**文档结构化程度、语义内容完整度、权威信任信号**方面表现较好，并且社区已在推进面向开发者的 RAG 智能问答能力 [4][7][10][11][14]；但**没有找到**任何针对该站点的“AI亲和度”量化评分，也**未找到**其 robots.txt/llms.txt/Sitemap 等抓取配置的检测结果，因此无法给出具体分数或等级判断。如需量化结论，建议按上述六大维度对 mindspore.cn 做一次实际扫描（含 Sitemap、llms.txt、robots.txt、HTTP 响应头等项）[16]。

#### q_002 MindSpore官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 22 |

引用链接：

- **deepseek-api**：
  1. https://www.csdn.net/detail/weixin_26765363/232274
  2. https://www.pxmediainc.com/how-to-optimize-a-website-for-geo-generative-engine-optimization
  3. https://nudot.com.tw/blog/geo-generative-engine-optimization
  4. https://joeeeeey.github.io/geo-whitepaper/pages/044-GEO-生成式引擎优化
  5. https://seohq.github.io/generative-engine-optimization
  6. https://www.mindspore.cn/docs/zh-CN/r1.9/faq/data_processing.html
  7. https://www.mindspore.cn/docs/zh-CN/r1.10/faq/data_processing.html
  8. https://www.mindspore.cn/docs/en/r2.8.0/api_python/dataset/mindspore.dataset.Schema.html
  9. https://www.mindspore.cn/docs/en/r2.0/api_python/dataset/mindspore.dataset.Schema.html
  10. https://www.mindspore.cn/docs/zh-CN/r2.10.0/features/overview.html
  11. https://www.mindspore.cn/docs/zh-CN/r2.0/index.html
  12. https://www.mindspore.cn/docs/zh-CN/r2.1/index.html
  13. https://www.mindspore.cn/raw/news/zh/2732.md
  14. https://thunderbit.com/zh-Hans/blog/cloudflare-markdown-for-agents
  15. https://www.mindspore.cn/tutorials/zh-CN/r2.3.1/beginner/introduction.html
  16. https://www.mindspore.cn/search
  17. https://www.mindspore.cn/docs/zh-CN/r2.0.0-alpha/design/overview.html
  18. https://www.mindspore.cn/docs/zh-CN/r2.2/search.html
  19. https://www.airanklab.com/zh-CN/blog/llms-txt-shi-shenme-ai-robots-txt-peizhi-zhinan
  20. https://www.mindspore.cn/docs/programming_guide/zh-CN/r1.6/convert_dataset.html
  21. https://maomu.com/p/www-mindspore-cn
  22. https://www.qianzhifang.com/tools/sheng-si-mindspore

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

#### MindSpore 官网 GEO 表现评估

先说明检索边界：本次检索**没有找到**任何针对 mindspore.cn 的 GEO 专项评测、审计报告或官方 GEO 策略说明，也没有检索到该站点的 robots.txt / llms.txt 实际内容。因此下面只能基于"检索到的 GEO 通用最佳实践"与"检索到的 MindSpore 官网实际页面特征"做对照推断，凡属推断的部分我会明确标出。

##### 一、检索到的 GEO 评判维度

GEO 的核心优化对象被概括为三件事：内容的可解析性、内容的可信度信号、内容与用户意图的匹配精度 [10]。具体做法包括：用 schema 标记帮助 AI 理解页面内容 [6]、采用问答式/结论先行的写法 [6][8]、补充统计数据与来源引用 [7][8]、保持内容更新 [6]、确保 AI 爬虫可访问（含 llms.txt、sitemap、移动友好与加载速度）[9]、统一品牌实体信息 [8]。衡量方式也从"排名"转向"引用率、品牌提及率、AI 推荐流量" [8][9]。

##### 二、MindSpore 官网的有利特征（优点）

**1. 文档体量庞大且分版本、分语言，利于被检索命中**
官网提供按版本组织的文档（如 r1.9、r1.10、r2.0、r2.1、r2.2、r2.3.1、r2.8.0、r2.10.0 等），并同时提供中文与英文页面 [1][2][4][5][22][29][30]。GEO 强调"AI 引用的来源绝大多数仍来自搜索引擎既有索引库" [8]，这种多版本、双语、结构化的文档矩阵在覆盖长尾技术查询上有天然优势。

**2. 文档结构清晰、目录层级明确**
文档首页以"设计 / 模型库 / API / API映射 / 迁移指南 / 语法支持 / FAQ / RELEASE NOTES"等分类组织 [29][30]，FAQ 又细分为安装、数据处理、执行问题、网络编译、算子编译、性能调优、精度调优、分布式并行、推理等 [29]。这种"按问题域切分"的结构与 GEO 建议的"页面里可被抽取的段落"优化单位相契合 [8]。

**3. 大量问答式内容（FAQ）**
FAQ 页面采用"Q: … A: …"的形式，例如数据处理 FAQ 中直接以问答给出 schema 定义与报错解释 [1][2]。GEO 最佳实践明确建议"采用问答格式、用清晰简洁的语言回答具体问题" [6]，这一点官网是符合的。

**4. 提供可直接解析的 Markdown 原始内容**
检索到 `https://www.mindspore.cn/raw/news/zh/2732.md` 这类以 `.md` 结尾的原始内容地址 [14]。GEO 强调降低引擎的解析成本、让内容"可解析" [10]，直接暴露 Markdown 源文件对 AI 抓取与引用是明显加分项（对比 Cloudflare 推出的 Markdown for Agents 思路 [24]）。

**5. 内容具备一定权威性与可查证性**
官网内容包含具体技术细节、代码示例、API 签名与参数说明 [4][5][11]，并有技术博客、学术论文专区、应用案例等资源 [26][28]。GEO 研究显示"加入引述、统计数据、标注来源"对可见性提升最大 [7][8]，技术文档中密集的代码与参数本身即构成可验证的事实性内容。

**6. 站内搜索与导航入口完整**
官网设有站内搜索页 [26]，文档页也内置搜索功能 [27]，并有"知识地图""文档全景""PyTorch 与 MindSpore API 映射表"等聚合入口 [26]。这有助于 AI 爬虫发现深层页面。

##### 三、检索到的不足与风险（缺点）

**1. 未检索到 llms.txt 相关配置**
GEO 实践建议"实现 llms.txt 文件用于站点概览，保持 sitemap 更新" [9]，并指出 llms.txt 能让 AI 爬虫优先抓取重点页面、避免低质量旧内容稀释权威信号 [20]。本次检索**未找到** mindspore.cn 存在 llms.txt 的任何证据，因此无法确认其是否已部署——这属于"未找到依据"，不能断言缺失。

**2. 未检索到结构化数据（schema.org）标记的证据**
GEO 明确建议"实施 schema markup 帮助 AI 理解页面上下文" [6]。检索结果中出现的 "schema" 全部是 MindSpore 数据集 Schema（`mindspore.dataset.Schema`、MindRecord schema）这一技术概念 [3][4][5]，与网页结构化数据无关。**未找到**官网使用 schema.org 标记的依据。

**3. 文档搜索依赖 JavaScript**
文档搜索页明确提示"请启用 JavaScript 以便使用搜索功能" [27]。GEO 强调技术可访问性与降低解析成本 [9][10]，纯 JS 渲染的搜索/内容对部分不执行 JS 的 AI 爬虫不友好（此为基于检索到的提示文本的推断）。

**4. 版本碎片化可能稀释权威信号**
同一主题存在 r1.9、r1.10、r2.0、r2.1、r2.2、r2.3.1、r2.8.0、r2.10.0 等多个版本页面 [1][2][4][5][22][29][30]，且旧版 FAQ 内容高度重复（如 r1.9 与 r1.10 的数据处理 FAQ 几乎一致 [1][2]）。GEO 指出应避免低质量旧内容稀释整体权威信号 [20]，并强调内容需定期更新 [6]。多版本并存虽利于历史查询，但可能造成同一问题的多个近似答案互相竞争引用位。

**5. 未检索到品牌实体一致性的相关证据**
GEO 认为"统一品牌实体信息（名称、服务、地址等在各处写法一致）是投报率最高却最常被跳过的一步" [8]。检索到的第三方站点对产品的描述存在差异（如"全场景AI框架" [12]、"开源深度学习训练/推理框架" [12]、"全场景AI计算框架" [13]），但**未找到**官网自身实体信息一致性的直接证据，无法评价。

**6. 未检索到 GEO 效果度量数据**
GEO 建议以引用率、品牌提及率、AI 推荐流量作为衡量指标 [8][9]。本次检索**未找到**任何关于 MindSpore 官网在 ChatGPT / Perplexity / Gemini 等生成式引擎中被引用情况的实测数据。

##### 四、结论

基于检索结果可以判断：MindSpore 官网在**内容可解析性**（分版本双语文档、清晰目录、FAQ 问答式、暴露 .md 原始文件）和**内容可信度信号**（代码示例、API 参数、技术博客与论文资源）两方面具备较好的 GEO 基础 [1][2][14][26][29]；但在 **AI 爬虫友好性配置（llms.txt、schema 标记）**、**版本内容去重与更新策略**、**GEO 效果度量**等方面，本次检索**未找到**任何可支撑的证据，无法给出正面或负面结论。若需确切评估，建议直接核查 mindspore.cn 的 robots.txt、llms.txt、页面 HTML 中的 JSON-LD 标记，并在主流生成式引擎中实测引用情况。

#### q_003 MindSpore官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 8 |

引用链接：

- **deepseek-api**：
  1. https://www.mindspore.cn/docs/zh-CN/stable/api_python/mindspore.scipy.html
  2. https://www.mindspore.cn/docs/zh-CN/r2.8.0/api_python/ops/mindspore.ops.arccos.html
  3. https://www.mindspore.cn/docs/zh-CN/master/RELEASE.html
  4. https://www.mindspore.cn/docs/zh-CN/stable/api_python/mindspore.runtime.html
  5. https://gitlink.org.cn/selinax/docs
  6. https://www.mindspore.cn/news/detail?id=3726&type=version-updates
  7. https://www.mindspore.cn/tutorials/zh-CN/r2.3.1/beginner/accelerate_with_static_graph.html
  8. https://mindspore.cn/tutorials/zh-CN/master/beginner/accelerate_with_static_graph.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 结论

检索结果中**没有找到**关于 MindSpore 官网（mindspore.cn）是否采用"静态化页面"（静态站点生成 / 预渲染）的官方说明或技术文档。以下是我能确认的相关信息：

###### 能确认的部分

- MindSpore 的文档页面（如 API 文档、教程）是**用 Sphinx 构建**的，并使用 Read the Docs 开发的主题 [11][12][13][14]。
- MindSpore 的教程和 API 文档均可由 Sphinx 工具生成 [15]。

Sphinx 本身是静态站点生成器，其产出为静态 HTML 页面，因此可以合理推断文档部分属于静态生成的页面——但检索结果中**没有明确表述**"官网已静态化"或"采用预渲染/SSG"的字样，这一点属于推断而非检索到的直接事实。

###### 未找到的部分

- 官网首页、新闻页（如 `mindspore.cn/news/detail?id=3726` 这类带查询参数的 URL）[16] 的渲染方式（SSR/CSR/静态化）——**未找到**相关说明。
- 官网是否有静态化改造、CDN 预渲染、前端框架选型等工程实践——**未找到**相关检索结果。

###### 说明

检索结果中大量内容是关于 MindSpore 框架本身的"静态图模式（Graph Mode）"[19][20]，这与"网站页面静态化"是完全不同的概念，请注意区分。

如果你需要确切答案，建议直接查看官网页面源码（是否含 `__NEXT_DATA__`、`_nuxt` 等标记）、响应头（`Cache-Control`、`X-Cache`）或 MindSpore 文档仓库的构建配置（如 `.readthedocs.yaml`、CI 脚本）。

### openEuler（openEuler-portal · openEuler 官网）

#### q_001 openEuler官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 7 |

引用链接：

- **deepseek-api**：
  1. https://www.openeuler.org/llms.txt
  2. https://cobb789.github.io/posts/llms-txt-web-talking-to-machines
  3. https://www.openeuler.org/zh/community/ai-coding-assistants
  4. https://www.openeuler.org/zh/news/20260806-June%20Monthly%20Report/20260806-July%20Monthly%20Report
  5. https://www.openeuler.org/zh/projects/intelligence
  6. https://www.openeuler.org/en/projects/intelligence
  7. https://juejin.cn/post/7579934463589761060

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论：未找到针对 openEuler 官网“AI 亲和度”的第三方评测或量化评分

检索结果中**没有**任何对 openeuler.org 站点本身做 AI 亲和度（如 AI 可读性、llms.txt 覆盖度、结构化程度等）的评测报告或打分。以下是检索到的、与“AI 亲和”相关的可核实事实，供你参考。

###### 1. 官网确实提供了面向 AI 的入口文件
- openEuler 官网存在 `https://www.openeuler.org/llms.txt`，内容为站点目录式索引，包含年报、OSV 技术测评、社区章程、生成式 AI 工具使用策略等条目的标题与摘要 [11]。
- 该文件属于 llms.txt 这一“面向 LLM 的站点自我介绍”范式，业界将其视为网站 AI 可读性的一种做法 [14]。

###### 2. 官网/社区在“AI 友好”上的制度性表态
- openEuler 社区发布《生成式AI工具使用与开源贡献策略》，明确“致力于构建一个对人类开发者与AI代理同样友好的智能化开源生态”，鼓励开发者与自动化 Agent 参与代码编写、文档翻译、测试用例生成、运维自动化等贡献 [6]。
- 该策略坚持“保持开放，AI开发导向”“开发者最终负责”“透明度，可追溯”三大核心原则，并要求 AI 辅助贡献通过 Agent 平台/模型/Prompt 摘要等元数据完整披露 [6][11]。
- 社区 2026 年 7 月运作报告提到，社区围绕 AI 与操作系统融合持续探索，增强 Agentic AI 场景适配能力，并布局 AI 原生软件工程、AI Agent 交互平台、系统 Agent 及智能调优等方向 [9]。

###### 3. 官网上的 AI 产品/内容入口
- 官网设有“openEuler 智能化解决方案”页面，介绍搭载在 openEuler 上的大模型平台，具备对接 OpenAI 大模型、构建本地知识库、注册语义接口与 MCP 服务、构建 Agent 与工作流应用等能力，支持 Web 和客户端两种形式 [2][13]。
- 该页面还提供“玩转AI 一键部署”“构建本地问答助手”“MCP精通”等上手路径 [2]。
- 官网英文版页面同样提供该智能化解决方案介绍 [13]。

###### 4. 需要区分的概念
检索结果中出现的“openEuler亲和”指的是**软件/镜像层面的亲和性**（镜像中原生包含智能化解决方案能力、软件包适配 openEuler 源版本），而非网站 AI 亲和度 [2]。同样，“AI 就绪度”相关文章评估的是 openEuler 作为操作系统的 AI 能力（环境构建、框架部署、训练吞吐量基准等），也不是对官网的评估 [1]。

###### 未找到的部分
- 未找到对 openeuler.org 的 AI 亲和度评分、排名或专项测评 [检索结果中无]。
- 未找到关于官网页面结构、语义化标签、机器可读性等具体技术指标的公开分析 [检索结果中无]。

如果你想要的是“官网是否便于 AI 抓取和引用”的实操判断，目前能确认的只有：官网提供了 llms.txt 索引文件 [11]，且社区在制度上明确表态对 AI Agent 友好 [6]。更细的量化评估需要自行用工具实测。

#### q_002 openEuler官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 11 |

引用链接：

- **deepseek-api**：
  1. https://atomgit.com/openeuler/openEuler-portal
  2. https://github.com/openeuler-mirror/openEuler-portal/commits/master
  3. https://www.sohu.com/a/1094479833_122677562
  4. https://www.kewei.online/news-33
  5. https://www.saturn.pub/insights/8/article-398.html
  6. https://www.openeuler.org/zh/news/openEuler/20250410-odd4/20250410-odd4.html
  7. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  8. https://www.sohu.com/a/1108318543_122993170
  9. https://www.openeuler.org/zh/compatibility/software-info?id=19437
  10. https://www.openeuler.org/zh/wiki/about/introduce
  11. https://www.openeuler.org/zh/news/20210715.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

#### openEuler 官网 GEO 现状评估

##### 先说结论

检索结果中**没有**任何第三方对 openEuler 官网 GEO 表现的评测或打分，因此无法给出"做得怎么样"的量化结论。但从 openEuler 官网开源仓库的提交记录看，社区**确实在主动做 GEO 相关工作**，且处于"边建边补"的阶段。以下仅基于检索到的仓库记录和 GEO 通用方法论做对照分析。

##### 一、检索到的 openEuler 官网 GEO 相关事实

openEuler 官网项目 openEuler-portal 基于 VitePress 与 Vue3+TypeScript 构建 [20]。仓库中可见以下与 GEO/SEO 直接相关的痕迹：

- 仓库根目录存在 `.geo` 目录，最近一次提交为"修复多个页面 title、description 重复，更新SEO规范/skill同步脚本" [20]。
- 仓库 `docs`、`rules` 目录下有提交"新增自动同步seo/geo相关规范、skill的脚本，移除旧逻辑" [20]。
- 2026 年 6 月 8 日的提交标题为"feat: [GEO配置缺失] openeuler/openEuler-portal: 19 个页面需要 SEO/GEO 配置" [22]。
- 另有提交"输出全量页面sitemap，自动设置页面tdk"、"自动生成sig详情页的title、description" [20]。

这说明官网已把 GEO 纳入工程化流程（规范 + skill 脚本 + 自动同步），但同时也暴露出**存在 19 个页面 GEO 配置缺失**、**多页面 title/description 重复**等问题 [20][22]。

##### 二、对照 GEO 通用方法论看优点

GEO 的核心技术手段通常包括：结构化数据（Schema.org / JSON-LD）、llms.txt、sitemap 与抓取路径优化、实体一致性、内容语义分层等 [11][13][14]。

**优点（有检索依据的部分）：**

1. **已建立工程化的 SEO/GEO 规范与自动化脚本**，而非零散人工修改，规范可随仓库同步 [20]。
2. **sitemap 全量输出、TDK 自动设置**，符合"确保 sitemap.xml 完整且最新，让 AI 检索器能发现全部页面"的要求 [13][20]。
3. **持续修复重复的 title/description**，有助于避免页面级元信息冲突 [20]。
4. **内容侧有结构化基础**：官网文档中心已按业务场景、用户角色重构为 6 大业务场景、7 个工具模块、70+ 本手册，并优化了搜索体验与评分机制 [19]；GEO 方法论强调"内容语义分层、H2/H3 层级清晰" [13]，这种按场景/角色的信息架构对此有利。
5. **站点本身是开源可审计的**，GEO 配置（.geo、rules、docs）公开可见，便于持续迭代 [20]。

##### 三、对照 GEO 通用方法论看缺点/风险

1. **GEO 配置覆盖不全**：仓库提交明确记录"19 个页面需要 SEO/GEO 配置" [22]，属于已知缺口。
2. **元信息重复问题仍在修复中**：多个页面 title、description 重复 [20]，而 GEO 强调"数据可溯源、直接回答用户问题" [6]，重复元信息会削弱页面被区分和采信的能力。
3. **未检索到 llms.txt 相关证据**：检索结果中没有 openEuler 官网部署 llms.txt 的记录。而 llms.txt 被多份资料列为 GEO 官网的关键配置之一，用于告诉大模型哪些页面是核心可信信源 [11][12][14]。**注意：这只是"未检索到"，不等于官网一定没有部署**，需自行访问 `openeuler.org/llms.txt` 核实。
4. **未检索到 Schema.org / JSON-LD 结构化数据的部署证据**：GEO 实践中 JSON-LD 结构化数据（Organization、Article、FAQPage 等）是"AI 识别企业实体信息最直接的信号" [13][14]。检索结果中同样没有 openEuler 官网的 Schema 部署记录，**属于未找到依据，不能断言缺失**。
5. **页面存在"暂无数据"的空态**：例如兼容性信息页面出现"暂无数据" [4]，这类空内容页面若被 AI 抓取，可能稀释站点信源质量。GEO 资料提示"LLMs.txt 清单不要堆砌大量低质页面，只放高价值可信页面" [11]。
6. **Cookie 弹窗与满意度反馈弹窗**：官网多处出现 Cookie 同意弹窗和"满意度反馈"浮层 [2][4][5]，GEO 方法论建议"去除不必要的跳转与弹窗，降低信息抓取成本" [13]。

##### 四、需要说明的局限

- 以上"优点/缺点"是**用 GEO 通用方法论去对照 openEuler 官网仓库的公开提交记录**得出的，并非对官网实际 AI 可见度的实测。
- 检索结果中**没有**任何针对 openEuler 官网在 ChatGPT / DeepSeek / 豆包等生成式引擎中被引用情况的监测数据，因此无法评价其 GEO 的**实际效果**。
- 若要做严谨评估，建议补充：直接抓取 `openeuler.org/robots.txt`、`/sitemap.xml`、`/llms.txt`，检查页面 HTML 中的 JSON-LD，并在主流 AI 引擎中实测"openEuler 是什么""openEuler 支持哪些架构"等问题的引用来源。

#### q_003 openEuler官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 2 |

引用链接：

- **deepseek-api**：
  1. https://github.com/openeuler-mirror/openEuler-portal/blob/master/README.md
  2. https://www.openeuler.org/zh/news/openEuler/20250410-odd4/20250410-odd4.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

是的，openEuler 官网基本采用静态化页面方案。

根据官网仓库 openEuler-portal 的 README 说明：官网使用 `vitepress` 作为基础框架搭建，采用 `vue3` + `typescript`；**大部分功能仅通过静态文件渲染**，只有少部分功能模块（日历、CVE、搜索、筛选）需要后端部署配合运行 [16]。

也就是说：
- 主体页面（首页、新闻、文档、案例等）是静态渲染的，构建产物为静态文件 [16]；
- 日历、CVE 列表、搜索、筛选等少数交互功能依赖后端接口 [16]；
- 仓库目录结构也印证了这一点：`public` 为静态资源文件（不参与打包编译），`src` 下按 `zh`/`en`/`ru` 分语言存放业务页面 [16]。

补充：官网文档中心在 2025 年 4 月做过一次改版升级，重构了信息架构并优化了搜索体验等 [20]，但检索结果未说明该改版是否改变了静态化方式。

需要说明的是，除上述仓库 README 外，未检索到官方对官网整体静态化架构（如 CDN 部署、构建流水线细节）的进一步公开说明。

### openGauss（openGauss-portal · openGauss 官网）

#### q_001 openGauss官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 7 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://blog.csdn.net/hzbluu110/article/details/170925010
  3. https://opengauss.org/zh/ai/rag
  4. https://opengauss.org/zh/news/2021-12-23/20211223.html
  5. https://opengauss.org/zh/ai
  6. https://cloud.tencent.com/developer/article/2732163?policyId=1004
  7. https://www.sohu.com/a/1108318543_122993170

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

##### 结论

从检索到的资料看，openGauss 官网在“面向 AI 的站点可读性”方面已经做了基础建设，但检索结果中没有找到任何对官网 AI 亲和度的量化评测或评分，因此无法给出具体分数。以下只列出检索结果中能确认的事实。

##### 一、已确认的 AI 友好基础设施

**1. 官网根目录已部署 llms.txt**

openGauss 官网确实存在 `https://opengauss.org/llms.txt` 文件 [5]。该文件采用 Markdown 格式，包含一级标题（站点名）、引用块摘要（一句话介绍 openGauss 是什么）以及按二级标题分组的链接目录 [5]。这与社区提议的 llms.txt 现行格式要求（H1 站名 + 引用块摘要 + H2 分组的 Markdown 链接列表）基本一致 [8]。

**2. 目录内容覆盖较全**

该 llms.txt 的目录条目涵盖：关于我们、学习进阶、AI 专区、RAG 专区、生成式 AI 工具使用与开源贡献策略、大咖之声、品牌概述、兼容性列表、社区行为准则、社区贡献指南、迁移专区、通知公告、oGMemory 专区等 [5]。每条链接后附有一句说明，符合“说明这一页回答什么问题”的写法建议 [8]。

**3. 官网设有专门的 AI 内容板块**

官网设有 AI 专区，展示 openGauss 在 Agent、RAG 等 AI 场景的技术生态和适配情况 [14][16]；其中 Agent 专区涵盖 Coding Agent、Data Agent 等应用，以及 LangGraph、LangChain、Dify 等编排框架和 openGauss DataVec、DeepSeek 等模型服务的适配集成方案 [5]。RAG 专区介绍检索增强生成技术，展示 openGauss 结合大语言模型的 RAG 软件生态，涵盖智能问答、知识库、GraphRAG 等应用 [5][15]。此外还有 oGMemory 专区，定位为面向 AI Agent 的长期记忆系统 [5][14]。

**4. 社区有明确的生成式 AI 使用与贡献策略**

官网收录了《openGauss 社区生成式 AI 工具使用与开源贡献策略》，涵盖开放导向、开发者最终负责、透明可追溯三大原则，以及 CLA 合规、AI 生成内容关键元数据（Agent 平台、模型、Prompt 摘要）记录、禁止行为、贡献者责任与审查合入规则 [5]。

##### 二、需要注意的边界

**1. llms.txt 本身不是标准，也不保证被读取**

llms.txt 至今仍是社区提议，并非 IETF 或 W3C 这类正式互联网标准 [8]。它不替代 robots.txt 或 sitemap，只提供内容导读，不控制谁可以抓取，也不保证会被读取 [8]。并非所有主流大模型爬虫都会主动读取该文件，部分 AI 检索系统会直接抓取解析原始网页、完全忽略 llms.txt [12]。因此“配置了 llms.txt”不等于“AI 一定会读” [6][12]。

**2. 检索结果中未找到的内容**

- 未找到对 openGauss 官网 AI 亲和度的任何量化评分、第三方评测或排名。
- 未找到 openGauss 官网是否提供 `llms-full.txt`、页面级 `.md` 版本或 `rel="alternate" type="text/markdown"` 标记的信息 [8]。
- 未找到 openGauss 官网 Schema 结构化数据标记部署情况的资料。
- 未找到 ChatGPT、Perplexity、Gemini 等平台是否公开确认会读取 openGauss 官网 llms.txt 的说明 [8]。

##### 三、小结

可以确认的是：openGauss 官网已部署符合现行格式的 llms.txt 目录文件，并建有 AI 专区、RAG 专区、oGMemory 专区等面向 AI 场景的内容板块，同时公开了社区生成式 AI 使用与贡献策略 [5][14][15][16]。这些属于“AI 友好”的基础建设。但检索结果中没有任何对官网 AI 亲和度的量化评估，且 llms.txt 的效力本身存在不确定性 [8][12]，因此无法给出“亲和度高低”的结论性判断。

#### q_002 openGauss官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 18 |

引用链接：

- **deepseek-api**：
  1. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  2. https://blog.csdn.net/2502_94212856/article/details/154682944
  3. https://opengauss.org/zh/faq
  4. https://opengauss.org/zh/docs/common/faq/faq.html
  5. https://docs.opengauss.org/zh/docs/latest/docs/AboutopenGauss/%E6%94%AF%E6%8C%81UWAL%E7%89%B9%E6%80%A7.html
  6. https://docs.opengauss.org/zh/docs/7.0.0-RC3/appendix/obtaining_opengauss_resources.html
  7. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  8. https://opengauss.org/zh/search?search=%E8%BF%81%E7%A7%BB
  9. https://docs.opengauss.org/en/docs/3.0.0/docs/BriefTutorial/schema.html
  10. https://docs.opengauss.org/en/docs/5.1.0/docs/SQLReference/schema.html
  11. https://opengauss.org/zh/blogs/enmo/openGauss---Schema.html
  12. https://docs.opengauss.org/zh/docs/2.1.0/docs/Developerguide/Schema.html
  13. https://docs.opengauss.org/zh/docs/3.1.1/docs/BriefTutorial/openGauss%E8%B5%84%E6%BA%90%E8%8E%B7%E5%8F%96.html
  14. http://www.opengauss.org/zh/docs/2.0.0/docs/Developerguide/%E4%BB%8B%E7%BB%8D.html
  15. https://docs.opengauss.org/zh/docs/1.0.0/docs/Quickstart/%E5%AE%89%E8%A3%85%E9%AA%8C%E8%AF%81.html
  16. https://opengauss.org/zh/aboutUs
  17. https://opengauss.org
  18. https://m.tech.china.com/articles/20261022/202610221967833.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

##### 结论先行

**检索结果中没有找到任何关于 openGauss 官网 GEO（生成式引擎优化）的官方说明、评测或第三方分析**，因此无法给出“做得好/不好”的定性结论。下面只能基于检索到的官网页面形态，对照 GEO 的通用要素做**间接推断**，并明确标注哪些是未找到依据的。

##### 一、GEO 的通用要素（作为对照基准）

GEO 指针对 ChatGPT、Perplexity、豆包、DeepSeek 等生成式 AI 平台的内容优化，核心目标是让品牌内容被 AI 识别为可信来源并在生成答案中被引用 [6][8]。其关键手段包括：结构化排版（表格、列表、定义卡片便于 AI 提取）、数据可溯源、权威引用、直接回答用户问题 [6][8]，以及结构化数据标记、语义关联与权威性建设 [8]。

##### 二、openGauss 官网中可对应 GEO 要素的现状

**可能构成优势的方面：**

1. **FAQ 页面以问答形式组织**。官网设有独立的常见问题页面，条目按“问题—答案”编号排列，例如“openGauss 有哪些版本”“支持的连接方式有哪些”等 [16][17]。这类问答结构便于 AI 直接抽取答案，符合 GEO 强调的“直接回答用户问题” [6]。
2. **文档体系分层清晰、覆盖面广**。官网文档按“安装部署 / 使用与运维 / 重要特性 / 开发指南 / 参考指南”等场景分栏组织 [18]，并包含快速入门、安装指南、SQL 参考、性能调优指南等 [2][4]。文档中“包含大量的示例” [2][4]，有利于 AI 提取可执行的技术细节。
3. **站内搜索支持按类型筛选**。搜索页可将结果分为文档、新闻、博客、活动等类别 [26]，说明内容有明确的分类元数据。
4. **中英文双语站点**。官网提供简体中文与 English 切换 [26]，文档也有中英文版本 [13][14]，扩大了可被不同语言 AI 引擎检索的覆盖面。
5. **内容权威性来源明确**。官网提供技术白皮书、发行说明、安全公告与 CVE 列表 [2][4]，属于可溯源的官方一手信息。

**可能构成不足或未找到依据的方面：**

1. **未找到官网使用 Schema.org 等结构化数据标记的证据**。检索中出现的“Schema”结果全部是 openGauss 数据库自身的 Schema（模式）概念文档 [11][12][14]，与网页结构化数据标记无关。GEO 通常强调结构化数据标记 [8]，但官网是否部署了此类标记，检索结果中**未找到依据**。
2. **未找到官网针对 AI 爬虫/生成式引擎的专门适配说明**（如 llms.txt、AI 可读摘要等），检索结果中**未找到**。
3. **未找到任何对 openGauss 官网 GEO 表现的第三方评测或数据**（如 AI 引用率、可见度提升等），检索结果中**未找到**。
4. **文档存在多版本并行**（如 1.0.0、2.0.0、3.1.1、5.1.0、7.0.0-RC3 等）[2][3][19][20]，同类内容在多个版本路径下重复出现。这可能带来内容重复与版本混淆风险，但检索结果中**没有**关于其对 AI 引用影响的任何数据，此处仅为基于页面结构的观察，不作效果判断。

##### 三、需要说明的局限

- 本次检索仅覆盖官网首页、关于我们、FAQ、文档中心、搜索页等公开页面 [1][16][18][22][26]，**未对页面 HTML 源码、robots.txt、结构化数据标记做技术性核查**，因此无法判断 GEO 的技术实现层面。
- GEO 本身是 2024 年才由学术论文正式提出的概念 [7]，行业尚处早期，**不存在公认的官网 GEO 评分标准**，任何“做得好/不好”的判断都缺乏可比基准。

**建议**：如需确切结论，可对 opengauss.org 做一次技术审计（检查 JSON-LD/Schema.org 标记、llms.txt、AI 爬虫可访问性、内容问答化程度），并在主流 AI 引擎中实测“openGauss 是什么/如何安装”等问题的引用来源。

#### q_003 openGauss官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 4 |

引用链接：

- **deepseek-api**：
  1. https://github.com/opengauss-mirror/website
  2. https://doc.pursue.pub/07.%E5%89%8D%E7%AB%AF/00.%E5%9F%BA%E7%A1%80/9.%E5%B7%A5%E7%A8%8B%E5%8C%96/02.%E5%89%8D%E7%AB%AF%E9%A1%B5%E9%9D%A2%E6%B8%B2%E6%9F%93%E6%96%B9%E5%BC%8F
  3. https://opengauss.org
  4. https://opengauss.org/zh/video/detail?id=1-8

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

根据检索结果，openGauss 官网（opengauss.org）**基本是静态化页面，但并非全部页面都静态化**。

##### 主要依据

openGauss 社区官网的源码仓库说明中明确写道：官网“基于 VitePress（Vue 3 + TypeScript）构建。**大部分页面纯静态渲染**，少部分功能模块（日历、CVE、搜索、筛选）需要后端部署配合运行”[11]。

##### 具体说明

- **静态部分**：官网使用 VitePress 构建，中英文页面以 Markdown 形式组织（`app/zh`、`app/en` 双语镜像），构建时预渲染为静态 HTML，静态资源放在 `.vitepress/public` 目录中，不参与打包编译[11]。VitePress 属于静态站点生成（SSG）方案，这类方案适合静态官网、文档网站等场景[14]。
- **非静态部分**：日历、CVE、搜索、筛选等少数功能模块依赖后端服务配合运行[11]。例如官网首页的“openGauss开发者日历”需要会议预定功能，且需要 SIG 组 Maintainer 或 Committer 身份权限[4]；视频详情页（如 `/zh/video/detail?id=1-8`）这类带查询参数的页面也属于动态交互页面[18]。
- **构建方式**：仓库提供 `pnpm build`（生产构建，先同步博客数据）和 `pnpm build:geo`（生产构建，排除博客/活动/新闻页）等命令[11]，说明博客、活动、新闻等页面在构建时从数据源同步生成。

##### 未找到的信息

检索结果中**未找到** openGauss 官网是否使用 CDN、Nginx 缓存或具体静态化部署架构（如是否全站预生成、增量静态再生成等）的官方说明，因此这部分无法确认。

**结论**：openGauss 官网采用 VitePress 静态站点生成方案，大部分页面为纯静态渲染，但日历、CVE、搜索、筛选等模块需要后端配合，属于“静态为主 + 少量动态功能”的混合架构[11]。

### openUBMC（openUBMC-portal · openUBMC 官网）

#### q_001 openUBMC官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 10 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://www.cnblogs.com/itech/p/20140342
  3. https://www.openubmc.cn/en/ai-coding-assistants
  4. https://www.openubmc.cn/zh/ai-coding-assistants
  5. https://www.openubmc.cn/zh/news/community-operation%20report7
  6. https://www.openubmc.cn/docs/zh/latest/common_tools/bmc_studio/user_guide/bmc_studio_tool.html
  7. https://news.qq.com/rain/a/20261226A0GEA200
  8. https://www.eefocus.com/article/2117265.html
  9. https://news.sina.com.cn/sx/2026-09-30/detail-initqvcf2131797.shtml
  10. https://www.geoly.ai/zh/blog/does-llms-txt-work

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

##### 结论

openUBMC 官网在“AI 亲和度”上做得比较主动，但检索结果中没有找到任何针对该站点的量化评测或评分数据，因此只能从可观察到的站点能力来定性判断。

###### 有明确依据的 AI 友好举措

**1. 提供了 llms.txt（面向大模型的站点导航）**
openUBMC 文档站存在 `https://www.openubmc.cn/docs/llms.txt`，其中包含中英文站点简介、文档覆盖范围说明（架构设计、API 参考、特性开发指南、测试指南、工具链等），以及按“快速入门 / 架构与设计”等分类组织的链接清单 [11]。这属于业界通行的“给 LLM 看的站点地图”做法 [14]。

**2. 社区层面明确以“对 AI Agent 友好”为原则**
openUBMC 社区发布的《生成式AI工具使用与开源贡献策略》中，第一条核心原则即“开放与面向 AI 开发”，明确表示社区致力于构建“对人类开发者和 AI Agent 同等友好的智能开源生态”，欢迎开发者与自动化 Agent 通过代码编写、文档翻译、测试用例生成、运维自动化等方式深度参与 [7][16]。该策略还专门为 Agent 提供了系统级 Prompt 规范，要求 Agent 提交 PR 时披露 Agent 平台、模型、Prompt 摘要等元数据 [16]。该策略于 2026 年 7 月正式在官网政策规则栏目上线 [18]。

**3. 工具链与官网内容本身支持 AI 辅助**
openUBMC Studio 提供“AI 引导环境初始化”能力，用户把预置 Prompt 复制给 opencode、Claude Code、Cursor 等 AI Agent 后，Agent 会检测环境、诊断问题并引导完成开发环境初始化 [17]。此外，社区已完成多 Agent 规划，skill 技能数量增至 67 个 [18]。

**4. 生态定位上强调 Agent 亲和**
在 2026 openUBMC 开源年会上，有演讲指出“AI 原生正推动 BMC 从 Agent Friendly（亲和）向 Agent Native（原生）演进” [6]；社区也在探索“BMC Agentic”路径，未来将依托 Agent Runtime 支持 LLM、MCP、A2A 等协议 [9]。官网北向架构也支持 AIOps 等智能化管理能力按需接入 [8]。

**5. 开发者反馈**
在华为全联接大会 2026 现场，有开发者反馈“openUBMC Studio 与 AI 集成后，技术知识检索、概念理解、问题自查效率都提升了很多” [8]。

###### 需要提醒的两点

- **llms.txt 的实际效果存在争议**：有研究显示，已发布的 llms.txt 中约 97% 收到的请求为零，真正为回答用户查询而抓取的 AI 检索机器人仅占请求的 1.1% [15]。因此“有 llms.txt”不等于“AI 一定会读”。
- **官网自身仍在优化中**：社区在华为全联接大会 2026 后表示，将“完善官网文档体系、统一版本开发指引、显性化项目差异化介绍”，并收集到“文档与社区体验优化”方面的建设性建议 [8]。这说明官网的 AI 可读性/文档体验仍有改进空间。

###### 未找到的内容

检索结果中**未找到**对 openUBMC 官网 AI 亲和度的第三方评分、GEO/AEO 评测报告，也**未找到**该站 robots.txt 对 GPTBot、ClaudeBot 等 AI 爬虫的放行/屏蔽策略说明。如需精确评估，建议直接检查 `https://www.openubmc.cn/robots.txt` 与 `llms.txt` 的可访问性。

#### q_002 openUBMC官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 21 |

引用链接：

- **deepseek-api**：
  1. https://www.gdkt.com/geo-reports/cmwmv2t9h0002ubt4i1syoj8q.html
  2. https://capgo.ai/blogs/geo-measurement
  3. https://www.yoyi.com.cn/Marketing-dry-goods/geo_article02.html
  4. https://blog.csdn.net/2401_88711519/article/details/163443513
  5. https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/redfish_custom/redfish_spec/details/Managers/Entries
  6. https://www.openubmc.cn/zh/usercase
  7. https://www.openubmc.cn/docs/zh/latest/reference/ref_guide
  8. https://www.openubmc.cn/docs/zh/latest/getting_started/document_intro
  9. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/directory_structure
  10. https://www.openubmc.cn/docs/zh/development/quick_start/explore_openubmc.html
  11. https://www.openubmc.cn/docs/zh/latest/getting_started/explore_openubmc
  12. https://www.openubmc.cn/en/version/latest
  13. https://www.openubmc.cn/docs/en/latest/development/specifications/bmc_cli/bmc_cli_dict/ipmcget-trap-version.html
  14. https://www.npmjs.com/package/openubmc-portal-mcp
  15. https://www.openubmc.cn/zh/news/Star-Open-Source-Community
  16. https://discuss.openubmc.cn/guidelines
  17. https://www.openubmc.cn/docs/zh/latest/build_upgrade/build/build_guide/schema
  18. https://www.openubmc.cn/docs/zh/development/design_reference/key_feature/principles_and_constraints
  19. https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/redfish_custom/redfish_spec/details/Public_Fixed/SchemaStore
  20. https://developers.google.com/search/docs/advanced/structured-data/intro-structured-data?hl=zh_cn
  21. https://www.openubmc.cn/docs/zh/latest/build_upgrade/build_overview.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

#### openUBMC 官网 GEO 表现评估

先说明前提：检索结果中**没有**任何针对 openUBMC 官网 GEO 的第三方评测或官方自评数据，因此以下只能基于站点公开可见的内容特征，对照 GEO 的通用评估维度（AI 提及率、引用率、归因率、答案占位等）[10][11] 做间接判断，无法给出量化结论。

##### 一、GEO 的评估标准（参照系）

GEO 的核心目标是让品牌内容成为大模型生成答案时的引用源，衡量指标是 AI 提及率、引用率、归因率、答案占位，而非搜索排名和点击率 [10][11][12]。其中结构化、机器可读的信息更容易被 AI 理解和引用 [18]，schema.org 标记是提升 AI 可读性的关键技术 [18]。

##### 二、openUBMC 官网在 GEO 上的优势

**1. 内容体量与主题覆盖度高**
站点内容体系完整，包含文档中心、快速入门、常见问题、课程中心、技术白皮书、用户案例、博客、新闻、兼容性列表、CVE/漏洞公告、SIG 中心等板块 [3][25][27]。文档按角色（整机开发者、部件开发者）划分阅读路径，覆盖入门、安装部署、构建升级、部件驱动、硬件适配、特性开发、接口定制、迁移、整机集成、测试验证、问题定位、社区贡献等 [2][21]。这种"问题—答案"式的高密度技术内容，天然契合 AI 检索时对具体问题的召回需求。

**2. 定义清晰、实体明确**
站点对核心实体有明确定义，例如"openUBMC 是一款架构领先、开发友好、遵循开放标准的算力设备开源管理软件" [1][8]，并对 BMC 概念、微组件架构、社区友好、开放标准等做了结构化阐述 [1][8]。明确的实体定义有助于 AI 建立品牌与品类的关联。

**3. 多语言与国际化**
站点提供中英文双语文档目录结构（docs/en、docs/zh）[21]，并有英文版页面（如 /en/version/latest、/docs/en/...）[9][26]，有利于跨语言 AI 引擎的引用。

**4. 面向 AI 的可编程接口**
社区提供 openubmc-portal-mcp 工具包，包含 get_doc_info（文档搜索）、get_search_info（全站兜底搜索，覆盖文档、教程、安装指南，支持中英文和翻页）、get_forum_info、get_cve_info 等 8 个工具函数 [22]。这意味着站点内容可被 AI Agent 直接调用，是 GEO 层面较为少见的主动布局。

**5. 权威性与可追溯性素材充足**
站点发布版本说明、版本生命周期、技术白皮书、安全公告与 CVE 记录（含 CVSS 评分、影响范围、修复版本）[3][25]，以及社区获奖、代码规模（300 万行）、开发者数量（500+）、版本迭代（5 个创新版本 + 1 个 LTS）、兼容部件（200+ 款）等可引用的事实性数据 [6]。这类带明确出处的数据有利于提升 AI 回答中的归因率 [10]。

**6. 社区问答语料**
论坛按 SIG 组（TC、Interface、bmc-core、hardware、infrastructure、security）组织 [29]，并规范了提问模板（版本、问题现象、复现路径、资源配置）[29]，形成结构化问答语料，对 AI 召回友好。

##### 三、openUBMC 官网在 GEO 上的不足与风险

**1. 未检索到结构化数据（schema.org / JSON-LD）部署证据**
检索结果中出现的 schema 相关内容均为 openUBMC **产品自身**的 JSON Schema 配置规范 [15][19] 和 Redfish SchemaStore 接口 [16]，与官网页面是否嵌入 schema.org 结构化标记无关。**未找到**官网使用 JSON-LD 等结构化数据标记的证据，而这是提升 AI 可读性的核心技术 [17][18]。

**2. 未检索到 AI 可见度的量化数据**
没有找到 openUBMC 在 ChatGPT、Perplexity、Google AI Overviews、DeepSeek 等引擎中的提及率、引用率、归因率等基线数据 [10][11]。GEO 效果需通过构造真实用户问题清单、多轮采样并标注时间来测量 [10]，目前无此类公开记录。

**3. 页面模板化导航占比高**
多个页面（如用户案例页、参考说明页、英文文档页）的检索结果中，大量篇幅为重复的全局导航与快捷链接（版本说明、白皮书、SIG 中心、CLA 签署、贡献攻略等）[25][26][27]，正文有效信息占比偏低。这可能稀释页面主题信号，不利于 AI 精准抽取答案。

**4. 内容分散在多域名/多入口**
文档在 www.openubmc.cn/docs 下 [1][2]，论坛在 discuss.openubmc.cn [29]，代码在 AtomGit [1]，应用市场、Studio 等为独立入口 [3]。内容分散会增加 AI 聚合与归因的难度。

**5. 版本与时效信息复杂**
站点同时存在 25.12 LTS SP4、26.09、商业发行版等多个版本线 [3][24]，且不同文档路径（/docs/zh/development/... 与 /docs/zh/latest/...）并存 [1][8]。版本信息复杂可能造成 AI 引用时版本混淆，影响信息准确率 [12]。

**6. 缺少面向 AI 的显式声明**
未检索到 robots.txt、llms.txt 或 AI 爬虫策略相关说明，也未找到官方对 AI 引用规范的公开表述（站点仅在"政策规则"中提及"AI 贡献策略" [3][25]，但那是社区贡献政策，非内容被 AI 引用的策略）。

##### 四、结论

- **优势**：内容体系完整、实体定义清晰、中英双语、提供 MCP 工具供 AI 直接调用、权威数据与安全公告可追溯、社区问答语料结构化——这些是 GEO 的良好基础 [2][3][6][21][22][29]。
- **不足**：未检索到 schema.org 结构化数据部署证据、无 AI 可见度量化基线、页面导航冗余、内容多入口分散、版本线复杂、缺少 AI 爬虫与引用策略声明 [10][11][17][18][25][26][27]。
- **重要提示**：以上判断基于站点公开内容的间接观察，**检索结果中不存在 openUBMC 官网 GEO 的实测数据或官方评估**，因此无法给出"做得好/不好"的量化结论。若需准确评估，建议按 GEO 通用方法构造真实用户问题清单，在目标 AI 引擎中多轮采样并记录提及率与归因率 [10][11]。

#### q_003 openUBMC官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 9 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/Introduction.html
  2. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/directory_structure.html
  3. https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/redfish_custom/redfish_spec/details/Managers/Entries
  4. https://www.openubmc.cn/docs/zh/latest/installation/install_overview.html
  5. https://blog.csdn.net/vvilkim/article/details/148902518
  6. https://blog.csdn.net/boyzhaotian/article/details/147719771
  7. https://blog.csdn.net/weixin_42232156/article/details/129935243
  8. https://blog.csdn.net/weixin_27603469/article/details/160168716
  9. https://blog.csdn.net/weixin_40539956/article/details/143301069

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

**结论：在检索结果中未找到任何关于 openUBMC 官网是否采用静态化页面（SSG/静态站点生成）的说明，因此无法确认。**

检索到的 openUBMC 官网相关内容只涉及站点内容与文档发布流程，未涉及站点渲染或部署方式：

- 官网文档中心的内容来自 `openUBMC/docs` 仓，`docs` 目录下的内容会展示于官网，其下设有 `zh` 和 `en` 子目录，分别存放中文文档与英文文档 [17]。
- 文档目录结构由各模块的 `_toc.yaml` 文件维护，这些文件存于 `openUBMC/docs` 仓，由 DOC SIG 集中管理 [17]。
- 文档中心按手册划分，共 17 本手册，对应 `docs/zh/` 下的 `getting_started`、`overview`、`installation` 等子目录 [22]。
- 官网页面包含版本说明、白皮书、SIG 中心、兼容性列表、漏洞管理、社区论坛、博客等栏目 [3][10]。

以上信息只能说明官网内容由文档仓驱动，**不能据此推断页面是静态生成还是服务端动态渲染**。检索结果中出现的 SSG/静态站点生成相关内容均为通用技术文章，与 openUBMC 官网无关 [11][12][13][14][15]。

如需确认，建议直接查看 openUBMC 官网前端仓库的构建配置，或向社区（如 DOC SIG）咨询。

## 说明

- 本维度为纯数据采集（监控自定义问题集在 AI 平台的反馈），不做合规判定、不提 issue；引用为答案中 `[n]` 标注实际引用的 URL，`searched_urls`（搜索命中全集）见 responses JSON。
- 三平台均为 OpenAI 兼容 API + tavily function calling（模拟联网问答），与各平台 web 端搜索行为不完全等同，跨平台结论不直接对比 web 端。
- 完整数据：`scheduled-reports/ai-responses/2026-12-27/responses/<问题集>.json`（GEO-Assessment responses.json 兼容格式）。

> 注：本报告由 scripts/checks/collect-ai-responses.mjs 自动生成（同批次数据见 scripts/stats/ai-responses-stats.json）。问题集维护约定见 question-sets/README.md。
