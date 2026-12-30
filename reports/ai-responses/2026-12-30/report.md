# AI 平台问答采集报告

- 采集时间：2026-12-30T16:21:33.663Z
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
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 9 |

引用链接：

- **deepseek-api**：
  1. https://www.mindspore.cn
  2. https://www.mindspore.cn/docs/zh-CN/r2.0.0-alpha/design/overview.html
  3. https://www.mindspore.cn/technology-blogs/zh/1620
  4. https://www.mindspore.cn/docs
  5. https://blog.csdn.net/Kenji_Shinji/article/details/126221498
  6. https://zhuanlan.zhihu.com/p/492438570
  7. https://www.mindspore.cn/raw/news/zh/1658.md
  8. https://www.mindspore.cn/news/detail?id=3714
  9. https://www.mindspore.cn/technology-blogs/zh/3714

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

根据检索结果，我未能找到对 MindSpore 官网“AI 亲和度”的官方评测或量化评分。以下是与该问题相关的、检索到的实际信息：

##### 检索到的相关内容

**1. 官网的 AI 相关功能与入口**
- 官网首页提供“知识地图”“教程学习”“课程资源”等学习入口，以及“昇思大模型平台”等 AI 相关板块 [5][17]。
- 文档中心提供 API 搜索框、PyTorch/TensorFlow 与 MindSpore 的 API 映射表、安装 FAQ 等快捷链接 [14][16]。
- 官网设有“DeepSeek 专区” [17]。

**2. 智能问答机器人的规划与开源项目**
- 社区易用性 SIG 发起过“MindSpore 易点通机器人”开源项目，目标是接受用户提问、自动帮助开发者找到答案，覆盖 80% 以上常见问题，功能包括问题答案查询、多轮对话交互和问答推荐 [10]。
- 该项目规划可集成到 IDE、官网、微信公众号、Gitee、MindSpore 掌中宝等平台 [12]。
- 2022 年上半年，易用性 SIG 已将“MindSpore 易点通知识问答机器人开发”和“MindSpore Dev Toolkit（IDE 插件）中的知识问答机器人集成”纳入开源特性 [11]。

**3. 基于大模型的问答系统实践**
- 2025 年 5 月官网技术博客发布了《基于 MindSpore 和 DeepSeek 打造 Agent+RAG 问答系统》，通过解析 MindSpore 设计概览 PDF 文档构建智能问答系统，作为开发者范例 [6][15]。

##### 未找到的内容
- 检索结果中没有关于 MindSpore 官网“AI 亲和度”的官方定义、评分或第三方评测数据。
- 检索结果中也没有明确说明“易点通机器人”当前是否已正式上线到官网并对外提供服务（仅见规划与开发记录）[10][11][12]。

如果你说的“AI 亲和度”是指某个具体维度（例如官网是否内置 AI 助手、文档是否便于 AI 抓取、是否有 AI 搜索等），可以告诉我具体口径，我再针对性检索。

#### q_002 MindSpore官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 20 |

引用链接：

- **deepseek-api**：
  1. https://zhuanlan.zhihu.com/p/2033194085658444164
  2. https://m.tech.china.com/articles/20261022/202610221967833.html
  3. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  4. https://geo.fkw.com/blog/1288076.html
  5. https://juejin.cn/post/7678949411313729570
  6. https://www.xiaogeo.com/blog/llms-txt-guide.html
  7. https://cn.linkedin.com/posts/孟原-李-4b2a24225_mindspore是华为自研的全场景ai计算框架为开发者提供丰富的api工具-activity-6864511433246412801-SX_W
  8. https://www.mindspore.cn/docs/zh-CN/r2.0.0-alpha/design/overview.html
  9. https://www.mindspore.cn
  10. https://www.mindspore.cn/tutorials/zh-CN/stable/index.html
  11. https://www.mindspore.cn/en?source=about_page-------------------------------------
  12. https://www.mindspore.cn/tutorials/zh-CN/r2.4.1/beginner/introduction.html
  13. https://www.mindspore.cn/tutorials/zh-CN/r2.10.0/index.html
  14. https://www.mindspore.cn/tutorials/zh-CN/stable/beginner/introduction.html
  15. https://blog.openreplay.com/zh/llms-txt-ai-%E8%AF%BB%E5%8F%96%E7%BD%91%E7%AB%99%E7%9A%84%E6%96%B0%E6%96%B9%E5%BC%8F
  16. https://bbs.csdn.net/weixin_28718345/article/details/100496070
  17. https://getmind.io/blog/what-is-llms-txt
  18. https://docs.xihe.mindspore.cn
  19. https://www.ylsseo.com/seo-schema
  20. https://www.airanklab.com/zh-CN/blog/llms-txt-shi-shenme-ai-robots-txt-peizhi-zhinan

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 结论先行

**未找到任何检索结果直接评价 MindSpore 官网（mindspore.cn）的 GEO 表现**，也没有检索到该站点的 llms.txt、robots.txt、结构化数据（Schema.org）配置情况。因此下面只能基于检索到的官网页面内容特征，对照 GEO 的通用评估维度做**间接推断**，并明确标注哪些是"未找到依据"。

---

##### 一、先明确 GEO 的评估维度

GEO（Generative Engine Optimization，生成式引擎优化）是 2024 年由普林斯顿大学等机构在论文中首次系统提出的概念，目标是让 ChatGPT、DeepSeek、豆包、Kimi 等生成式 AI 在生成答案时**引用并推荐**你的内容，而非像传统 SEO 那样只争夺搜索结果排名 [7][8]。核心区别在于：SEO 是让算法"找到并排名"你，GEO 是让模型"信任并引用"你 [6]。

业界公认的 GEO 关键信号包括：结构化排版、数据可溯源、权威引用、直接回答用户问题 [6]；具体落地手段主要有 **schema.org 结构化数据（JSON-LD）**、**llms.txt 内容索引文件**、**权威信源强化**、**语义深度适配** [10][17][24]。

---

##### 二、MindSpore 官网的间接观察

###### 优点（有检索依据的部分）

**1. 内容体量与权威性基础较好**
官网是华为自研全场景 AI 框架的官方站点，提供丰富的 API、工具、库和社区资源 [4]。站点包含教程、文档、模型库、生态资源、技术博客、学术论文、应用案例等多个内容板块 [28]，这类"官方一手文档"本身就是 AI 引擎倾向采信的高权威信源类型 [10]。

**2. 内容结构化程度较高**
官网首页按"分布式训练原生 / AI4S 融合计算框架 / 全场景快速部署"等模块化方式组织 [3]，教程页有清晰的层级目录（快速上手、数据处理、编译、并行、调试调优、自定义编程、推理、高可用、模型案例）[26]，文档站有完整的导航树（核心框架、大模型套件、科学计算套件、领域套件、工具、模型库）[28]。这种清晰的层级结构有利于 AI 抽取和定位内容 [6]。

**3. 中英双语覆盖**
站点同时提供中文版 [3] 和英文版 [2]，对跨语言 AI 检索和引用有正向作用。

**4. 版本化文档与稳定 URL**
教程和文档按版本号组织（如 r2.4.1、r2.10.0、r2.11.0、stable）[5][26][27]，URL 路径规范，便于爬虫长期稳定抓取。

**5. 有面向具体问题的"答案型"内容**
如"基本介绍"页直接解释 MindSpore 架构、昇腾全栈关系 [29]，"快速入门/图像分类/情感分析"等教程直接对应开发者高频提问 [3]，符合 GEO 强调的"直接回答用户问题"信号 [6]。

###### 缺点 / 风险（多为推断，需实测验证）

**1. llms.txt 配置情况——未找到依据**
检索结果中没有任何信息表明 mindspore.cn 部署了 `/llms.txt` 或 `/llms-full.txt`。llms.txt 是 2024 年由 Jeremy Howard 提出的社区提案，用 Markdown 为 AI 提供"精选内容地图"，目前已被 Anthropic、Vercel、Cloudflare 等约 950 个域名采用 [22][23]。若 MindSpore 官网未配置，则属于 GEO 基础设施的一项潜在缺口——但需注意该文件目前**并非正式标准，也无 AI 厂商正式支持** [22][23]，且没有证据表明它直接影响排名 [12]。

**2. Schema.org 结构化数据——未找到依据**
检索结果中没有 mindspore.cn 使用 JSON-LD / Schema.org 标记（如 Article、FAQPage、HowTo、SoftwareApplication）的任何证据。业界观点认为，结构化数据是 GEO 的"基础设施"，能让 AI 从"一段模糊文本"变成"带标签的确定答案"，显著降低 AI 抽取成本 [17]；教程类内容用 HowTo、常见问题用 FAQPage 收益最直接 [17]。官网有大量教程和 FAQ 类内容 [3][28]，理论上是最适合做 Schema 标记的场景，但实际是否部署无法从检索结果确认。

**3. 页面内容偏"导航/入口"而非"答案"**
从检索到的首页内容看，大量区块是导航入口和模块标题（如"前往查看所有项目""点击按钮，AtomGit 授权后即可创建会议"）[3]，正文信息密度有限。GEO 强调正文本身要有信息密度、有答案形态，schema 只是放大器 [17]。首页这类入口型页面被 AI 直接引用的概率相对较低。

**4. 部分内容依赖交互/登录**
官网提到"点击按钮，AtomGit 授权后即可创建会议" [3]，以及昇思大模型平台需要登录进入个人中心 [30]。这类需要交互或登录才能获取的内容，AI 爬虫难以抓取，构成 GEO 盲区 [24]。

**5. 缺乏可溯源的引用元信息证据**
GEO 强调"数据可溯源、权威引用" [6]，Article 类 Schema 应标注作者、发布时间、出处 [17]。检索结果中未见官网技术博客/论文页是否标注了这些元信息，无法判断。

---

##### 三、总体判断

| 维度 | 观察 | 依据 |
|---|---|---|
| 内容权威性 | 较好（官方一手文档） | [4][28] |
| 内容结构化 | 较好（清晰层级导航） | [3][26][28] |
| 多语言 | 有中英双语 | [2][3] |
| 版本化/URL 稳定 | 有 | [5][26][27] |
| llms.txt | **未找到依据** | — |
| Schema.org 结构化数据 | **未找到依据** | — |
| 答案型内容密度 | 教程类较好，首页偏入口 | [3][17] |
| 交互/登录内容可抓取性 | 存在盲区 | [3][30] |

**一句话总结**：MindSpore 官网在"内容权威性 + 结构化导航 + 双语 + 版本化文档"这些 GEO 基础面上表现不错，但**是否部署了 llms.txt、Schema.org 结构化数据等 GEO 专项技术手段，检索结果中完全没有依据，无法确认**；首页偏入口型、部分内容需登录交互，是可能影响 AI 引用的潜在短板。

**建议**：如需确切结论，应直接抓取 `https://www.mindspore.cn/llms.txt`、`https://www.mindspore.cn/robots.txt`，并用 Google Rich Results Test / Schema Markup Validator 检测典型页面（教程页、FAQ 页、博客页）的 JSON-LD 解析情况 [17][19]，同时分析服务器日志中 GPTBot、ClaudeBot、PerplexityBot 等 AI 爬虫的访问记录 [21]。这些实测数据是检索结果无法提供的。

#### q_003 MindSpore官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 8 |

引用链接：

- **deepseek-api**：
  1. https://devpress.csdn.net/v1/article/detail/156652390
  2. https://www.mindspore.cn/tutorials/zh-CN/r2.3.1/beginner/accelerate_with_static_graph.html
  3. https://www.mindspore.cn/docs/zh-CN/r2.10.0/features/overview.html
  4. https://bbs.huaweicloud.com/blogs/249868
  5. https://developer.huaweicloud.com/tags/200751/post_1
  6. https://www.biaodianfu.com/sphinx.html
  7. https://zxdd.com/Sphinx
  8. https://www.mindspore.cn/news/zh/2822

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

根据检索结果，**未找到**关于 MindSpore 官网站点是否采用静态化页面（静态站点生成/SSG）的明确说明。检索到的资料中，涉及“静态”的内容都是指 MindSpore 框架的**静态图执行模式**（Graph Mode），与网站页面静态化无关 [2][3][5]。

不过，检索结果中有两点与官网文档的生成方式相关，可供参考：

1. MindSpore 的文档（API 文档、教程等）是使用 **Sphinx** 工具从源码构建生成 HTML 的，构建命令为 `make html`，生成的 HTML 文件位于 `build_zh_cn/html` 等目录下 [15][19]。Sphinx 属于文档生成工具，其产物是静态 HTML 文件 [25][27]，但检索结果并未说明这些 HTML 是否直接作为官网页面发布。

2. 官网曾进行过整体改版升级，官网体验团队对网站信息架构、导航、首页、安装、学习、社区等重点页面进行了调整 [6]，但该新闻中未提及页面渲染方式或是否静态化。

因此，关于“MindSpore 官网站点是否在静态化页面”这一问题，现有检索结果无法给出确切结论，建议直接查看官网页面源码或咨询 MindSpore 社区官方渠道确认。

### openEuler（openEuler-portal · openEuler 官网）

#### q_001 openEuler官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 9 |

引用链接：

- **deepseek-api**：
  1. https://agentboardai.app/site/openeuler.org
  2. https://www.openeuler.org/llms.txt
  3. https://www.openeuler.org/llms-full.txt
  4. https://www.openeuler.org/zh/blog/openEuler-portal-mcp
  5. https://www.openeuler.org/zh/projects/intelligence
  6. https://docs.openeuler.org/zh/docs/24.03_LTS_SP1/server/releasenotes/releasenotes/key_features.html
  7. https://docs.openeuler.org/zh/docs/24.09/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html
  8. https://docs.openeuler.org/zh/docs/22.03_LTS_SP4/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html
  9. https://www.openeuler.org/zh/blog/20260318-MCP_01/20260318-MCP_01.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论概览

openEuler 官网在“AI 亲和度”（即面向 AI 爬虫、AI 助手和 Agent 的机器可读性与可调用性）方面，**基础层做得比较扎实，但 Agent 可调用层仍有明显缺口**。第三方评测给 openeuler.org 的 agent-ready 评级为 **D（20/100）**[10]。

##### 已具备的 AI 亲和能力

**1. llms.txt 已上线且内容完整**
- 官网根目录提供 `/llms.txt`，第三方检测确认该文件存在，大小为 267190 字符，该项检查得 12/12 分[10]。
- 文件内容包含站点简介、目录索引，以及各页面的标题与摘要，例如年报、OSV 技术测评、社区章程、贡献攻略、AI 算力卡兼容性列表、模型验证报告等[6]。
- 另有 `/llms-full.txt` 提供更完整的英文版内容，其中明确写出社区“致力于构建对人类开发者和 AI Agent 同等友好的智能开源生态”[7]。

**2. 社区层面明确拥抱 AI 贡献**
- 社区发布了《生成式 AI 工具使用与开源贡献策略》，坚持“开放导向、开发者最终负责、透明可追溯”三大原则，要求 AI 辅助贡献通过 Agent 平台、模型、Prompt 摘要等元数据完整披露[6]。
- 英文版进一步说明，社区欢迎开发者与自动化 Agent 深度参与代码编写、文档翻译、测试用例生成、运维自动化等工作[7]。

**3. 官网提供 MCP Server，可被 AI 客户端直接调用**
- openEuler 推出了 **openEuler Portal MCP Server**，提供 4 个工具函数，让 AI 助手用自然语言实时从官网获取 SIG 组织架构、安全漏洞、下载地址、社区成员等信息[17]。
- 该 MCP Server 兼容 Claude Code、Cursor、Cline、Trae-CN 等支持 MCP 协议的客户端[17]。

**4. 官网内容本身高度围绕 AI 展开**
- 官网设有“openEuler 智能化解决方案”专区，强调“openEuler 亲和”，即镜像原生包含全部能力，软件包选型适配 openEuler 源版本[2]。
- 文档中的“AI 专项”说明 openEuler 兼容 CANN、CUDA 等硬件 SDK 以及 TensorFlow、PyTorch、MindSpore 等框架，并提供 SDK 镜像、AI 框架镜像、模型应用镜像三类容器镜像[3][4][5]。
- 官网博客持续发布 MCP 相关技术内容，例如轻量级知识库 MCP 上线[14]。

##### 存在的短板

- **缺少 Agent manifest**：未发现 `/.well-known/ai-agent.json`，该项检查得 0/15 分[10]。
- **无可调用接口层**：MCP、OpenAPI、Pricing 三项均未检测到，也没有 agent payment rail[10]。
- **A2A agent card** 需要付费报告才能查看，公开信息中未找到结论[10]。

##### 说明

关于“AI 亲和度”目前没有统一的官方评分标准。上述 D 级评分来自第三方站点 AgentBoard 的检测，其检查项包括 HTTPS、llms.txt、Agent manifest、A2A agent card、MCP、OpenAPI 等[10]。检索结果中**未找到** openEuler 官方发布的 AI 亲和度自评报告或量化指标。

#### q_002 openEuler官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 17 |

引用链接：

- **deepseek-api**：
  1. https://zhuanlan.zhihu.com/p/2033194085658444164
  2. https://m.tech.china.com/articles/20261022/202610221967833.html
  3. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  4. https://www.sohu.com/a/1094479833_122677562
  5. https://www.saturn.pub/insights/8/article-398.html
  6. https://zhubao315.github.io/uSkill/skills-from-vault/s3/uskill-aeo-optimizer/references/source
  7. https://www.openeuler.org/llms.txt
  8. https://www.openeuler.org/llms-full.txt
  9. https://www.sheepgeo.com/blog/deepseek-r1-schema-optimization-guide-2026-12
  10. https://agentboardai.app/site/openeuler.org
  11. https://www.openeuler.org/zh/news/openEuler/20250407-yb/20250407-yb
  12. https://www.openeuler.org/zh/news/openEuler/20250407-yb/20250407-yb.html
  13. https://www.openeuler.org/zh/wiki/about/introduce
  14. https://www.openeuler.org/zh/news/20250930-openeuler2509/20250930-openeuler2509
  15. https://www.openeuler.org/zh/wiki/about/quick-start
  16. https://www.openeuler.org/zh/news/20250530-dyb/20250530-dyb
  17. https://seeklab.io/zh/blog/llmstxt-2026

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论先行

从检索到的公开信息看，openEuler 官网在 GEO 的**技术基础设施层面做得比较扎实**（已部署 `llms.txt`、`llms-full.txt`，站点搜索已引入语义检索），但在**面向 AI Agent 的完整可调用能力**上仍有明显缺口（第三方检测给出 D 级 20/100）。需要说明的是，检索结果中**没有** openEuler 官方对自身 GEO 策略的公开说明或效果数据，以下判断均基于第三方页面抓取与社区运作报告。

---

##### 一、GEO 的评判维度（背景）

GEO（Generative Engine Optimization，生成式引擎优化）是让大模型在生成答案时愿意引用、推荐你的内容的一套方法，2024 年由普林斯顿大学等机构在论文中系统提出 [7][8]。它与传统 SEO 的关键差异在于：SEO 让算法"找到并排名"你，GEO 让模型"信任并引用"你，关键信号包括结构化排版、数据可溯源、权威引用、直接回答用户问题 [6]。

业界公认的 GEO 技术基建主要包括：根目录部署 `llms.txt`（给 AI 的站点说明书）、页面级 Schema.org 结构化数据、语义化 HTML、问答式内容组织、权威信号与持续监测 [11][12][13]。其中 `llms.txt` 与 Schema 分工不同——Schema 解决"单页面内容怎么被 AI 读懂"，`llms.txt` 解决"AI 优先看哪些页面" [11]。

---

##### 二、openEuler 官网做得好的地方

**1. 已部署 `llms.txt` 与 `llms-full.txt`**

openEuler 官网根目录确实存在 `llms.txt`，内容为 Markdown 格式的站点摘要，开头即给出站点定位（"openEuler是一个开源、免费的 Linux 发行版平台……"），随后以目录形式列出年报、社区章程、行为准则、贡献攻略、兼容性列表、AI 算力卡详情等条目，并为每条附上分类标签和一句话说明 [21]。同时还有 `llms-full.txt` 提供更完整的英文版站点内容 [24]。这符合业界"在根目录发布 llms.txt，清晰列出站点地图和重要页面路径"的推荐做法 [15]。

**2. 第三方检测确认 llms.txt 可访问**

AgentBoard 对 openeuler.org 的检测显示：HTTPS 5/5 通过，`llms.txt` 项 12/12 通过，检测到 `/llms.txt`（267190 字符）[25]。说明该文件不仅存在，且可被外部工具正常抓取。

**3. 站点搜索已引入语义检索**

openEuler 社区 2025 年 3 月运作报告披露，官网搜索系统完成架构升级，"通过引入多路召回+语义检索的混合架构，显著提升了搜索精准性与用户体验"，针对的正是此前"语义理解不足、长尾词检索效果不佳"的问题 [17][26]。语义检索能力与 AI 引擎的检索增强生成（RAG）链路高度相关，属于 GEO 的有利基础。

**4. 内容组织具备一定结构化特征**

官网设有清晰的导航分区（关于 openEuler / 新闻与资讯 / 获取与下载 / 支持与服务 / 互动与交流 / 贡献与成长）[2]，并有专门的 FAQ、文档中心、兼容性列表等页面 [16][19]，便于 AI 抽取问答型内容。文档中心在 2025 年 4 月也完成了生产机制升级与信息架构优化 [18]。

**5. 权威信号较强**

openEuler 由开放原子开源基金会孵化及运营，是面向数字基础设施的开源操作系统，支持 ARM、x86、RISC-V、loongArch、PowerPC、SW-64 等多样性计算架构 [2]。这类一手权威信源正是 GEO 强调的"权威引用、可核验信息" [6][13]。

---

##### 三、存在的不足

**1. Agent 可调用能力缺失，第三方评级偏低**

AgentBoard 对 openeuler.org 的综合评级为 **D（20/100）**，在"agent-ready"维度上：MCP 无、OpenAPI 无、Pricing 无、无 agent 支付通道；`/.well-known/ai-agent.json` 未发布（该项 0/15）；A2A agent card 需付费报告查看 [25]。也就是说，站点目前主要停留在"让 AI 读懂内容"的层面，尚未提供"让 AI 直接调用能力"的接口层。

**2. `llms.txt` 体量偏大，可能影响策展效果**

检测显示 `/llms.txt` 达 267190 字符 [25]。业界建议 `llms.txt` 应"少而精"，只放高价值可信页面，不要堆砌大量低质新闻页 [11]；也有观点指出常见错误是"列出每个 URL" [14]。体量过大可能削弱其作为"优先阅读清单"的引导作用。不过检索结果中**未找到** openEuler 官方对该文件条目筛选标准的说明，此处仅为基于通用规范的推断。

**3. 未检索到 Schema.org 结构化数据的部署证据**

GEO 技术基建的另一半是页面级 JSON-LD 结构化数据（Article、FAQPage、Organization 等）[11][12][15]。本次检索结果中**未找到** openEuler 官网部署 Schema.org 标记的任何公开信息或第三方检测记录，因此无法确认其是否已做、做到什么程度。

**4. 未检索到 GEO 效果监测数据**

业界建议定期在目标 AI 搜索中测试品牌/内容提及，持续监测引用覆盖率 [13][15]。检索结果中**未找到** openEuler 官方或第三方发布的 AI 引用率、品牌提及率等 GEO 效果数据。

**5. 未检索到官方 GEO 策略说明**

检索结果中**未找到** openEuler 官方关于 GEO / AI 可见性优化的战略文档或公开表态。社区层面可见的 AI 相关动作集中在"AI 辅助贡献政策"（要求 AI 辅助贡献通过 Agent 平台/模型/Prompt 摘要等元数据完整披露）[21] 和 AI 算力卡兼容性信息 [21]，属于社区治理与生态内容，而非官网 GEO 专项。

---

##### 四、总体评价

| 维度 | 现状 | 依据 |
|---|---|---|
| `llms.txt` 部署 | ✅ 已部署，含 `llms-full.txt` | [21][24][25] |
| HTTPS / 可抓取性 | ✅ 通过 | [25] |
| 语义检索能力 | ✅ 已上线多路召回+语义检索 | [17][26] |
| 内容结构化 / 导航 | ✅ 分区清晰，有 FAQ、文档中心 | [2][16][19] |
| 权威信源 | ✅ 基金会孵化项目，一手信息 | [2] |
| Schema.org 结构化数据 | ❓ 未找到证据 | — |
| Agent 可调用接口（MCP/OpenAPI） | ❌ 缺失，第三方评级 D | [25] |
| `llms.txt` 精简度 | ⚠️ 267K 字符，偏大 | [25] |
| GEO 效果监测数据 | ❓ 未找到 | — |

**一句话总结**：openEuler 官网在 GEO 的"内容被 AI 读懂"这一层已经落地了 `llms.txt` 和语义检索，属于国内开源社区站点中较有意识的做法；但在"内容被 AI 调用"（MCP/OpenAPI/agent manifest）和"效果可度量"（引用率监测）两层尚未见到公开证据，整体处于**基础基建完成、上层能力待补**的阶段。

#### q_003 openEuler官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 10 |

引用链接：

- **deepseek-api**：
  1. https://www.maxada.cn?post=453
  2. https://openeuler.csdn.net/69f2553754b52172bc70da56.html
  3. https://openeuler.csdn.net/6a13253010ee7a33f274d2a0.html
  4. https://blog.csdn.net/boyzhaotian/article/details/147719771
  5. https://openeuler.csdn.net/6a10fff0662f9a54cb767cb0.html
  6. https://openeuler.csdn.net/69eaab7b54b52172bc6ee236.html
  7. https://openeuler.csdn.net/69f6ddfc54b52172bc7190a2.html
  8. https://www.openeuler.org/zh/wiki/about/quick-start
  9. https://www.openeuler.org/zh/download
  10. https://www.openeuler.org/zh/wiki/about/introduce

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

我检索了 openEuler 官网及社区相关公开资料，**未找到**任何说明 openEuler 官网站点是否采用静态化（SSG/纯静态页面）的官方或权威资料。

检索结果中与"静态化"相关的内容均与官网本身无关，例如：

- 关于 openEuler 操作系统上部署 LNMP、Nginx 处理静态/动态网页的教程 [1]
- openEuler 社区 CSDN 专栏中关于 Next.js SSG、静态站点生成、CDN 加速等技术文章 [11][13][14][16]
- 第三方静态知识库系统、博客系统等项目的介绍 [8][18]

这些只能说明"静态化"是常见技术方案，不能证明 openEuler 官网采用了该方案。

检索到的 openEuler 官网页面（如快速开始指南、下载中心、项目介绍）只呈现了页面内容与页脚信息 [2][3][4]，没有透露其渲染方式或部署架构。

因此，**依据现有检索结果无法判断 openEuler 官网是否做了静态化页面**。如需确认，建议直接查看官网页面源码（是否含 `__NEXT_DATA__`、`_next/static` 等构建产物特征）、响应头（如 `x-vercel-cache`、`server`、`cf-cache-status`），或查阅 openEuler 社区官网仓库/官网建设 SIG 的相关文档。

### openGauss（openGauss-portal · openGauss 官网）

#### q_001 openGauss官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 6 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://www.sohu.com/a/1108318543_122993170
  3. https://blog.csdn.net/LuJuGEO/article/details/163586433
  4. https://docs.opengauss.org/zh/docs/7.0.0-lite/getting_started/understanding_opengauss.html
  5. https://opengauss.org/zh/news/2026-09-03
  6. https://docs.opengauss.org/zh/docs/7.0.0/datavec/opengauss_ragpratice.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

根据检索结果，openGauss 官网在“AI 亲和度”（即面向 AI 大模型的可读性、可抓取性）方面已有明确布局，但检索结果中没有给出量化评分。具体情况如下：

##### 已确认的 AI 亲和举措

**1. 已部署 llms.txt**
openGauss 官网根目录下已提供 `https://opengauss.org/llms.txt`，其中包含站点简介和目录索引，指向“关于我们”“学习进阶”“AI 专区”“RAG 专区”“生成式 AI 工具使用与开源贡献策略”等核心页面 [3]。llms.txt 是专门写给大模型看的站点导航文件，用于告诉 AI 哪些页面是核心知识库、应优先抓取 [6][7]。

**2. 文档站提供 Markdown 优化版本**
openGauss 文档页面中出现了面向大模型的提示：“Are you an LLM? You can read better optimized documentation at /zh/docs/7.0.0-lite/getting_started/understanding_opengauss.md for this page in Markdown format”，即文档站为 LLM 提供了 Markdown 格式的优化版本 [14]。

**3. 社区明确开展“AI 友好型官网 GEO 优化”**
openGauss 社区 2026 年 8 月运作报告提到，社区已发布《一图读懂 | openGauss 社区 AI 亲和有哪些新变化？》，并在《openGauss 开源技术说》第三期直播中分享了“AI 代码合规追溯与度量及 AI 友好型官网 GEO 优化” [5]。

**4. 内容层面有 AI 专区与 RAG 专区**
官网设有 AI 专区（涵盖 Coding Agent、Data Agent、LangGraph、LangChain、Dify、openGauss DataVec、DeepSeek 等生态）和 RAG 专区（智能问答、知识库、GraphRAG 等）[3]，并有基于 openGauss + DeepSeek 的本地知识库教程 [9]。

##### 未找到的信息

检索结果中**没有**给出 openGauss 官网 AI 亲和度的具体评分、排名或第三方评测数据，也未找到 robots.txt、sitemap.xml、Schema.org 结构化数据等更细粒度的配置说明。因此无法给出量化结论。

**小结**：从检索到的证据看，openGauss 官网已具备 llms.txt、Markdown 优化文档、AI/RAG 专区等 AI 友好基础设施，且社区在主动推进 GEO（生成式引擎优化）工作 [3][5][14]，属于“有明确布局”的状态；但具体亲和度水平缺乏可量化的公开数据支撑。

#### q_002 openGauss官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 19 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  3. https://zhuanlan.zhihu.com/p/2033194085658444164
  4. https://m.tech.china.com/articles/20261022/202610221967833.html
  5. https://llms-txt.io/es/blog/robots-txt-vs-llms-txt
  6. https://quickchat.ai/zh-cn/post/llms-txt-explained
  7. https://www.readsignal.io/article/llms-txt-new-robots-txt-ai-crawler-control-2026
  8. https://resources.rework.com/tools/aeo-ai-visibility/llms-txt-explained
  9. https://docs.opengauss.org/zh/docs/5.1.0/docs/Appendix/openGauss%E8%B5%84%E6%BA%90%E8%8E%B7%E5%8F%96.html
  10. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  11. https://opengauss.org/zh/aboutUs
  12. https://opengauss.org/en/search
  13. https://avivaulin.com/blog/llms-txt-file-your-website-needs
  14. https://shifter.io/ja/blog/llms-txt-10000-site-chousa
  15. https://www.superlewis.com/llms-txt
  16. https://www.biaodianfu.com/llms-txt
  17. https://www.hayepusi.com/a/1060.html
  18. https://tianqi.csdn.net/6a68c62510ee7a33f293938f.html
  19. https://geo.fkw.com/blog/1288076.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

##### 结论先行

从检索到的资料看，openGauss 官网（opengauss.org）在 GEO 上**最明确、最可验证的一项动作是部署了 `/llms.txt`**，这在国内企业/开源社区官网中属于比较超前的做法 [1]。但除此之外，检索结果中**没有找到**关于该站点结构化数据（Schema.org/JSON-LD）、AI 爬虫策略、内容可引用性等 GEO 其他维度的公开评测或数据，因此无法给出全面的优劣评价。

---

##### 一、GEO 是什么（判断基准）

GEO（Generative Engine Optimization，生成式引擎优化）是 2024 年由普林斯顿大学等机构在论文中系统提出的概念，目标是让 ChatGPT、Perplexity、豆包、DeepSeek 等生成式 AI 在回答问题时**引用并推荐你的内容**，而非仅仅让传统搜索引擎"找到并排名"你的页面 [6][7][8]。其关键信号包括结构化排版、数据可溯源、权威引用、直接回答用户问题等 [6]。

---

##### 二、openGauss 官网已做的 GEO 相关动作

**1. 部署了 `/llms.txt`（核心亮点）**

检索直接命中了 `https://opengauss.org/llms.txt`，内容为一份 Markdown 格式的站点导读：包含 H1 标题、站点简介（"openGauss是一款高性能、高安全、高可靠的企业级开源关系型数据库……"），以及按栏目组织的链接清单，涵盖"关于我们""学习进阶""AI专区""RAG专区""版本生命周期""FAQ""金融专区""社区荣誉"等，每条链接都附有说明文字 [1]。

这正是 llms.txt 的标准形态——用 Markdown 写成的"阅读清单"，为 AI 模型提供站点内容组织与优先级指引 [11][13][14]。llms.txt 由 Jeremy Howard 于 2024 年 9 月提出，定位是"给大语言模型的网站说明书"，与 robots.txt 的访问控制职能不同 [12][13]。

**2. 内容本身与 AI 主题高度契合**

llms.txt 中专门列出了"AI专区"（Agent 生态、LangGraph/LangChain/Dify 等编排框架、DataVec、DeepSeek 适配）和"RAG专区"（检索增强生成、GraphRAG、RAGFlow 等）[1]。这类内容天然是 AI 引擎高频检索的题材，有利于被引用。

**3. 站点信息架构清晰、栏目齐全**

官网提供下载、文档、社区、互动、认证、安全、代码、知识图谱等完整入口 [3][5]，导航结构明确 [23]，并设有站内搜索 [22]。清晰的信息架构有助于 AI 爬虫定位权威内容。

---

##### 三、优点

1. **抢先布局，符合早期采用者特征**：截至 2025 年中，全球仅约 784 个网站部署了 llms.txt，且集中在开发者工具、AI 公司与技术文档站点（Anthropic、Stripe、Cloudflare、Hugging Face 等）[26]。openGauss 作为开源数据库社区官网部署该文件，与这一"技术型站点先行"的行业规律一致 [26][28]。

2. **llms.txt 质量规范**：具备标题、简介、分栏目链接与描述，符合"结构化 Markdown + 链接说明"的推荐格式 [11][1]。

3. **内容与 AI 场景强相关**：AI 专区、RAG 专区等内容直接对应生成式 AI 用户的检索意图 [1]。

4. **文档体系完整**：官方文档覆盖安装、管理、运维、开发、迁移、调优、AI 特性、SQL 参考等，且含大量示例 [3][5]，为 AI 引用提供了充足的信源素材。

---

##### 四、缺点与局限

1. **llms.txt 本身效果存疑**：llms.txt 只是"提议"，没有任何标准化组织采纳，也无强制力 [13]；实测数据显示，OtterlyAI 90 天实验中仅 0.1% 的 AI 机器人流量访问过 `/llms.txt`（62,100 次访问中仅 84 次请求）[29]；Google 搜索会忽略该文件，爬虫也很少抓取，因此它更适合作为"给 AI 工具的廉价便利"，而非 SEO 杠杆 [28]。也就是说，部署了不等于被引用。

2. **采用率整体偏低**：财富 500 强中仅 4% 有 llms.txt（对比 93% 有 robots.txt）[27]；对 30 万域名抽样采用率约 10% [27]；也有统计称截至 2025 年底全球仅约 951 个域名部署 [30]。说明该实践仍处早期，行业共识未形成。

3. **未检索到结构化数据相关证据**：GEO 实践中，Schema.org/JSON-LD 结构化数据被普遍视为 AI 引擎理解页面的核心入口，实测中完整实体标记可使 AI 引用率从 2.8% 提升至 17.3% [18]，且 FAQPage 类型对生成式引擎尤其重要 [18]。但本次检索**未找到** openGauss 官网是否部署 JSON-LD/Schema.org 标记的任何资料，无法判断其在这一关键维度上的表现。

4. **未检索到 AI 爬虫策略信息**：检索结果中**没有** openGauss 官网 robots.txt 对 GPTBot、ClaudeBot、PerplexityBot 等 AI 爬虫的允许/禁止配置信息。有研究指出，部分站点一边发布 llms.txt 一边在 robots.txt 中屏蔽 AI 爬虫，形成矛盾信号 [28]；openGauss 是否存在此类情况，检索结果无法确认。

5. **未检索到第三方 GEO 评测**：没有找到针对 openGauss 官网在 AI 引擎中引用率、可见度的任何实测数据或行业排名。

---

##### 五、总体判断

基于现有检索结果，openGauss 官网在 GEO 上的**可验证动作是部署了规范的 `/llms.txt`**，这在开源数据库类官网中属于较有前瞻性的一步 [1][26]。但 GEO 是一个多维体系（结构化数据、权威信源、直接回答式内容、AI 爬虫可访问性等）[6][10]，而 llms.txt 单点的实际收益目前证据有限 [28][29]。由于检索结果中缺少结构化数据、robots.txt 策略和第三方可见度评测的信息，**无法对 openGauss 官网的 GEO 整体水平做出完整评价**——如需结论，建议补充检索其页面源码中的 JSON-LD 标记、robots.txt 内容，以及在主流 AI 引擎中的实际引用测试。

#### q_003 openGauss官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 4 |

引用链接：

- **deepseek-api**：
  1. https://github.com/opengauss-mirror/website
  2. https://opengauss.org/zh/docs/common/contribute/contribution_process.html
  3. https://opengauss.org/zh/news/2020-12-31/20201231.html
  4. https://opengauss.org/en/news/2020-12-31/20201231.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

根据检索结果，openGauss 官网（opengauss.org）**基本是静态化页面，但并非完全静态**。

##### 依据

**1. 官网源码仓库明确说明采用静态渲染**

openGauss 社区官网的源码仓库 `opengauss-mirror/website` 描述为：基于 **VitePress（Vue 3 + TypeScript）** 构建，**大部分页面纯静态渲染**，少部分功能模块（日历、CVE、搜索、筛选）需要后端部署配合运行 [20]。

VitePress 属于静态站点生成器（SSG），构建时预先生成静态 HTML，这与"静态化页面"的说法一致 [20]。

**2. 构建方式**

仓库提供 `pnpm build`（生产构建，先同步博客数据）、`pnpm build:geo`（生产构建，排除博客/活动/新闻页）等命令，说明页面内容在构建阶段生成 [20]。目录结构中 `app/zh`、`app/en` 存放中英文 md 页面（双语镜像），`.vitepress/public` 存放不参与打包编译的静态资源文件 [20]。

**3. 文档站点同样基于 Markdown 生成**

openGauss 文档采用 Markdown 格式编写，通过 Git 版本控制并托管在 Gitee/GitCode 平台，由 doc SIG 维护，文档存放在 `openGauss/docs` 仓 [19]。这类 Markdown 文档通常经静态生成后发布到 docs.opengauss.org。

**4. 官网改版历史**

2020 年 12 月 openGauss 1.1.0 发布时，社区用户体验团队对官网进行了改版升级，强调动效、插画等前端体验优化 [2][13]，但检索结果未提及当时是否采用静态化方案。

##### 结论

- **是**：官网主体页面（中英文 md 页面、博客、新闻等）通过 VitePress 在构建时静态生成，属于静态化页面 [20]。
- **但不完全**：日历、CVE 查询、搜索、筛选等少数功能模块依赖后端服务，属于动态部分 [20]。

##### 未找到的信息

检索结果中**未找到**以下内容，无法确认：
- 官网是否使用 CDN 加速静态资源
- 官网具体的部署架构（如 Nginx 配置、服务器类型）
- 官网静态化的具体实施时间线

如需确认这些细节，建议直接查看 `opengauss-mirror/website` 仓库的部署文档或联系 openGauss 社区。

### openUBMC（openUBMC-portal · openUBMC 官网）

#### q_001 openUBMC官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 12 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://blog.csdn.net/hzbluu110/article/details/170925010
  3. https://apifox.com/apiskills/what-is-llms-txt
  4. https://www.openubmc.cn/docs/zh/latest/common_tools/bmc_studio/user_guide/bmc_studio_smart_qa.html
  5. https://www.openubmc.cn/docs/zh/latest/debug_tools/ai_assisted_programming_guide
  6. https://www.openubmc.cn/docs/en/latest/development/tool_guide/ai_assisted_programming_guide.html
  7. https://www.npmjs.com/package/openubmc-portal-mcp
  8. https://www.openubmc.cn/en/ai-coding-assistants
  9. https://www.openubmc.cn/zh/news/20261225-annual-meeting-recap
  10. https://www.eefocus.com/article/2117265.html
  11. https://news.sina.cn/sx/2026-09-30/detail-initqvcf2131797.d.html?vt=4
  12. https://discuss.openubmc.cn/t/topic/7506

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

#### openUBMC 官网的 AI 亲和度评估

根据检索结果，openUBMC 官网在 AI 亲和度方面做得比较全面，具体体现在以下几个层面：

##### 一、面向大模型的文档入口（llms.txt）

openUBMC 文档中心提供了 `llms.txt` 文件（https://www.openubmc.cn/docs/llms.txt），其中包含项目简介、文档主题说明，以及按 Quick Start、Architecture & Design 等分组的链接索引，并注明文档同时提供中文（zh）和英文（en）版本 [2]。llms.txt 是 Answer.AI 于 2024 年 9 月提出的社区提议，用于给大模型提供站点导读和引用建议，并非正式互联网标准 [12][14]。

##### 二、MCP 生态支持

- **openUBMC Studio 内置 MCP 服务**：Studio 把社区知识库（架构设计、开发指南、安装部署、接口 API、社区经验等文档的语义索引）封装为 MCP 工具，在本机 `http://localhost:9876/mcp` 暴露标准 MCP Streamable HTTP 服务，提供 `openubmc_kb_query`（检索问答）、`openubmc_kb_list`（文档清单）、`openubmc_kb_status`（索引状态）三个工具，支持任意 AI Agent 调用 [15]。
- **Context7 MCP Server**：社区文档已进入 Context7，官方推荐将其作为 AI 辅助编程的核心组件，使 AI 能更好理解 openUBMC 的架构、API 和开发规范 [16][17]。
- **openubmc-portal-mcp**：npm 上发布了 openUBMC MCP Server，为 Claude 等 AI 工具提供社区信息查询能力，支持在 Claude、Cursor、VS Code 中配置 [18]。

##### 三、AI 贡献政策与社区理念

社区明确将生成式 AI 和智能体视为推动社区技术发展的关键驱动力，允许在合理、透明、可审查的前提下使用生成式 AI 工具参与贡献，并承诺构建“对人类开发者和 AI Agent 同样友好”的智能开源生态，欢迎自动化 Agent 通过代码编写、文档翻译、测试用例生成、运维自动化等方式深度参与 [7]。

##### 四、AI 原生演进方向

- 2026 openUBMC 开源年会上，奇点智能研究院专家指出 AI 原生正推动 BMC 从 Agent Friendly（亲和）向 Agent Native（原生）演进 [6]。
- openUBMC 正探索“BMC Agentic”路径，未来 BMC 将依托 Agent Runtime 支持 LLM、MCP、A2A 等协议，向能自主诊断处置的“端侧智能体”演进 [10]。
- 华为全联接大会 2026 上，开发者反馈“openUBMC Studio 与 AI 集成后，技术知识检索、概念理解、问题自查效率都提升了很多” [8]。

##### 五、局限与待改进之处

- 社区知识库 MCP 目前集成在 Studio 工具中，且只监听回环地址，Docker 容器内无法使用，其他 Agent 工具需自行参考源码配置扩展 [19]。
- 官网在华为全联接大会 2026 上收集到的建设性建议包括“文档与社区体验优化”，社区表示将“完善官网文档体系、统一版本开发指引” [8]。

##### 结论

**总体评价：AI 亲和度较高。** 官网具备 llms.txt 索引、MCP 服务（Studio 内置 + Context7 + npm 包）、明确的 AI 贡献政策，并在技术路线上向 Agent Native 演进 [2][7][15][16][18][6]。主要短板是知识库 MCP 的部署形态受限（仅本机回环）以及官网文档体系仍在持续优化中 [19][8]。

> 注：检索结果中未找到对 openUBMC 官网 AI 亲和度的第三方量化评分或评测报告，以上为基于官方资料与社区信息的定性归纳。

#### q_002 openUBMC官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 18 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://juejin.cn/post/7610687171235102783
  3. https://geoz.com.cn/article/geo%E6%98%AF%E4%BB%80%E4%B9%882026%E5%B9%B4%E7%94%9F%E6%88%90%E5%BC%8F%E5%BC%95%E6%93%8E%E4%BC%98%E5%8C%96%E6%9C%80%E6%96%B0%E7%AD%96%E7%95%A5%E6%8C%87%E5%8D%97
  4. https://www.openubmc.cn/docs/zh/development/quick_start/explore_openubmc.html
  5. https://www.openubmc.cn/zh/news/Star-Open-Source-Community
  6. https://www.openubmc.cn/docs/zh/latest/overview/release_intro.html
  7. https://www.openubmc.cn/docs/zh/latest/getting_started/document_intro
  8. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/directory_structure
  9. https://versionman.com/blog/tools/geo-generative-engine-optimization-guide.html
  10. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/Introduction
  11. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/Introduction.html
  12. https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/redfish_custom/redfish_spec/details/Managers/Entries
  13. https://www.openubmc.cn/zh/version/1.0.0
  14. https://book.khb.com/geo-optimization-guide
  15. https://blog.csdn.net/AIshichangyouhua/article/details/162028329
  16. https://open.kuaimai.com/docs/api/API%E5%AF%B9%E6%8E%A5%E8%AF%B4%E6%98%8E/AI%E6%96%87%E6%9C%AC%E8%AF%B4%E6%98%8E
  17. https://docs.basicmemory.cn/whats-new/ai-friendly-docs
  18. https://www.openubmc.cn/en/version/latest

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

#### openUBMC 官网 GEO 表现评估

先说明评估边界：本次检索能直接观察到的只有 openUBMC 官网（openubmc.cn）的若干页面内容与文档结构，**没有检索到任何第三方对 openUBMC 官网 GEO 的评测报告，也没有检索到该站点的 robots.txt、sitemap、Schema/JSON-LD 标记等底层技术文件**。因此以下结论仅基于可观察到的公开内容，涉及底层技术配置的部分会明确标注“未找到依据”。

##### 一、做得较好的方面

**1. 提供了 llms.txt，这是 GEO 的关键基础设施**

openUBMC 文档中心存在 `https://www.openubmc.cn/docs/llms.txt`，其中包含项目名称、中英文一句话简介、文档覆盖主题（架构设计、API 参考、特性开发指南、测试指南、工具链）以及按“Quick Start / 快速入门”“Architecture & Design / 架构与设计”等分区组织的页面索引 [2]。llms.txt 是专门面向大模型的内容入口，其规范要求包含 H1 标题、Blockquote 核心价值主张、H2 功能分区和带描述的 Markdown 链接 [13]，openUBMC 的文件结构与这一规范基本吻合 [2][13]。这是很多企业官网尚未做到的。

**2. 内容具备“可被引用”的特征**

GEO 强调定义式表达、具体数据和完整问题解决逻辑 [15]。openUBMC 文档在这方面表现不错：

- 定义式表达：如“BMC（Baseboard Management Controller，基板管理控制器）作为独立运行的嵌入式管理控制器，通过带外管理机制实现对硬件设备的全生命周期监控与管理” [1]，这类段落开头直接给定义，容易被 AI 抽取为解释 [15]。
- 具体数据：社区新闻中给出“累计代码量突破 300 万行”“500+ 核心开发者”“5 个创新版本 + 1 个 LTS”“支持 200+ 款主流部件即插即用”“10 余家头部部件商完成适配”等量化信息 [6]，符合 AI 更倾向引用具体数字的特征 [15]。
- 版本与生命周期规则清晰：版本号采用 YY.MM 格式、创新版本每 3 个月发布、LTS 提供 12 个月支持、分支与 tag 命名规则等均有明确定义 [25]，属于可被直接引用的结构化事实。

**3. 文档结构层级清晰、按角色分流**

文档中心按“整机开发者 / 部件开发者”两类角色给出阅读路径，并划分快速入门、认识 openUBMC、安装部署、构建升级、部件驱动接入、硬件适配、特性开发、接口定制、迁移、整机集成、测试验证、问题定位、社区贡献、常用工具等模块 [3][26]。清晰的 H 标签层级和主题集群有助于 AI 理解内容结构 [15][17]。

**4. 中英文双语 + 多版本并存**

文档仓下设 zh 和 en 两个子目录分别存放中英文文档 [24][27]，llms.txt 也声明文档同时提供中文和英文 [2]；站点同时维护 25.12 LTS SP4、26.09 等多个版本入口 [4]。多语言、多版本覆盖扩大了可被检索和引用的内容面。

**5. 站点信息架构完整，实体信息充分**

导航中提供版本说明、技术白皮书、版本生命周期、SIG 中心、CLA 签署、兼容性列表、漏洞管理/CVE、组织架构、用户案例、白皮书、联系我们等入口 [4]，并公开社区邮件列表 community@openubmc.org [28]。这类组织、产品、联系方式信息是 GEO 中实体识别的基础 [16]。

##### 二、存在的不足与风险

**1. 底层技术配置无法验证（最大不确定性）**

GEO 的核心技术手段包括 JSON-LD 结构化数据（Organization/Website、TechArticle、FAQPage、HowTo、BreadcrumbList 等）、robots.txt 中对 GPTBot/CCBot/Claude-Web/Google-Extended 等 AI 爬虫的允许规则、sitemap 声明 [16][17][18]。本次检索**未找到 openUBMC 官网 robots.txt、sitemap 或 Schema 标记的任何依据**，因此无法判断这些项是否已部署。若缺失，会直接影响 AI 引擎的抓取与理解 [17][18]。

**2. llms.txt 的覆盖范围与深度有限**

检索到的 llms.txt 内容以索引和链接列表为主 [2]，未见 `llms-full.txt` 全文合集或内容协商（`Accept: text/markdown`）等进阶形态的依据；而业界实践中，llms.txt 作为索引适合快速定位，llms-full.txt 才适合全量检索与知识库导入 [11][12]。此外该文件位于 `/docs/` 路径下而非站点根目录 [2]，与“放在网站根目录”的常见建议存在差异 [17]。

**3. 缺少 FAQ / HowTo 类高引用价值内容形态**

AI 引擎特别偏好引用 FAQPage 和 HowTo 类型内容 [17]。检索到的 openUBMC 页面以开发指南、接口文档、版本说明为主 [3][4][25]，未见成体系的 FAQ 结构化问答页（导航中虽有“常见问题”入口 [4]，但未检索到其具体内容与结构化标记）。这属于可提升空间。

**4. 部分页面内容存在明显瑕疵，影响可信度**

- 新闻页正文中出现“openUBMIT 社区”的拼写错误（应为 openUBMC）[6]。
- 版本说明存在内部不一致：1.0.0 版本页称版本号采用 X.Y.Z 点分位命名、生命周期初步规划为 0.5 年 [8][28]，而较新的版本介绍页称采用 YY.MM 格式、LTS 提供 12 个月支持 [25]。同一站点内规则表述冲突，会削弱 AI 对内容权威性的判断，也可能导致引用错误信息。
- 部分页面“更新时间”标注为未来日期（如 2026/12/07、2026/11/17）[25][27]，时间元数据的可信度存疑。

**5. 内容以技术文档为主，缺少面向“问题解决”的策展型内容**

GEO 建议内容具备“问题 → 原因 → 解决方案”的完整逻辑链 [15]。openUBMC 现有内容偏重开发操作指导 [3]，检索结果中未见面向选型对比、场景化解决方案、行业案例的深度策展内容（导航虽有“用户案例”入口 [4]，但未检索到具体页面内容）。

##### 三、总体判断

从可观察的公开内容看，openUBMC 官网在 GEO 的**内容层**做得相对扎实：已部署 llms.txt [2]、具备定义式表达与量化数据 [1][6]、文档层级清晰且中英双语多版本覆盖 [2][24][25]，这些都属于生成式引擎友好的特征 [13][15][17]。主要短板在于**技术层无法验证**（robots.txt、Schema、sitemap 均未找到依据）、**缺少 FAQ/HowTo 等高引用形态**、以及**站内信息一致性存在瑕疵**（版本命名规则冲突、拼写错误、未来日期）[6][8][25][27][28]。

需要再次强调：以上“优缺点”仅基于检索到的页面内容推断，**未找到任何针对 openUBMC 官网 GEO 的第三方评测或官方自评数据**，也未找到其结构化数据与爬虫配置的实际依据，因此不能对 GEO 效果（如 AI 引用率、可见性排名）作出结论。

#### q_003 openUBMC官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 11 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/zh/news/community-opration-report4
  2. https://www.openubmc.cn/zh/news/community-operation%20report5
  3. https://www.openubmc.cn/docs/llms.txt
  4. https://blog.csdn.net/boyzhaotian/article/details/147719771
  5. https://blog.csdn.net/weixin_42232156/article/details/129935243
  6. https://blog.csdn.net/weixin_27603469/article/details/160168716
  7. https://wzdzzz.github.io/nextjs-cn/docs/pages/building-your-application/rendering
  8. https://juejin.cn/post/7653433755939962923
  9. https://nextjs.net.cn/learn-pages-router/basics/data-fetching/pre-rendering
  10. https://developer.mozilla.org/zh-CN/docs/Glossary/Prerender
  11. https://blog.csdn.net/qq_37852657/article/details/145493000

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

根据检索结果，**未找到**关于 openUBMC 官网（www.openubmc.cn）是否采用静态化页面（SSG/预渲染）的明确说明。

检索到的相关信息如下：

- openUBMC 官网确实存在持续的内容与架构升级，例如 2026 年 4 月完成"快捷访达"导航与内容展示板块升级 [14]，5 月新增"用户案例"页面并补充英文翻译 [15]，但这些报告只描述了内容与信息架构的调整，未提及页面渲染方式或静态化技术方案 [14][15]。
- 官网提供了 `/docs/llms.txt` 这类面向大模型的文档索引文件 [2]，但这只能说明站点提供了机器可读的文档清单，不能据此推断页面是否为静态生成。
- 检索结果中关于 SSG、预渲染、静态站点生成的内容均为通用技术文章（如 Next.js、Nuxt、Vite SSG 等）[9][10][11][24][25][26][27][28]，与 openUBMC 官网本身无关。

因此，仅依据现有检索结果，无法确认 openUBMC 官网是否在做静态化页面。如需确认，建议直接查看该站点的构建/部署方式（如页面源码、响应头、是否存在构建产物目录等），或向 openUBMC 社区（如 Docs SIG、Infra SIG）咨询。

## 说明

- 本维度为纯数据采集（监控自定义问题集在 AI 平台的反馈），不做合规判定、不提 issue；引用为答案中 `[n]` 标注实际引用的 URL，`searched_urls`（搜索命中全集）见 responses JSON。
- 三平台均为 OpenAI 兼容 API + tavily function calling（模拟联网问答），与各平台 web 端搜索行为不完全等同，跨平台结论不直接对比 web 端。
- 完整数据：`reports/ai-responses/2026-12-30/responses/<问题集>.json`（GEO-Assessment responses.json 兼容格式）。

> 注：本报告由 checks/ai-responses/collect.mjs 自动生成。问题集维护约定见 question-sets/README.md。
