# AI 平台问答采集报告

- 采集时间：2027-01-01T16:51:17.127Z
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
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 12 |

引用链接：

- **deepseek-api**：
  1. https://www.mindspore.cn/llms.txt
  2. https://www.uweb.net.cn/zhishiku/neirongSEOcelue/35891.html
  3. https://blog.csdn.net/LuJuGEO/article/details/163586433
  4. https://www.xingchuda.com/blog/llms-txt-complete-guide
  5. https://www.mindspore.cn/docs/zh-CN/r2.0.0-alpha/design/overview.html
  6. https://www.mindspore.cn/docs/zh-CN/r2.4.10/note/api_mapping/pytorch_diff/AdaptiveAvgPool1d.html
  7. https://www.mindspore.cn/technology-blogs/zh/1620
  8. https://www.mindspore.cn/docs/zh-CN/stable/features/overview.html
  9. https://zhuanlan.zhihu.com/p/492438570
  10. https://www.hiascend.com/forum/thread-0255181109788311020-1-1.html
  11. https://docs.basicmemory.cn/reference/llms-txt
  12. https://feinterview.poetries.top/ai-monitor/news/making-our-api-docs-available-as-markdown-for-coding-agents-llms-txt-accept-headers

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 结论

检索结果中**没有找到**对 MindSpore 官网“AI 亲和度”的官方定义或量化评测数据，因此无法给出评分式结论。不过从检索到的站点事实看，MindSpore 官网在面向 AI/大模型抓取与理解方面已有一些具体做法，可以据此做定性判断。

##### 检索到的事实依据

**1. 已提供 llms.txt 入口（关键信号）**

MindSpore 官网根目录确实存在 `/llms.txt`，内容为 Markdown 格式，包含站点一句话简介（“昇思MindSpore是华为开源的深度学习框架，提供高性能、易开发的AI开发体验，支持Ascend、GPU、CPU等多种硬件平台”）以及按“安装 / 学习 / 资源 / 社区 / 动态 / News”分区的链接清单 [12]。

llms.txt 是放在站点根目录的 Markdown 文件，为 AI 系统提供精选的重要页面地图，可类比 LLM 时代的 robots.txt，由 Answer.AI 的 Jeremy Howard 于 2024 年 9 月提出 [22]；它采用“肯定模型”，明确告知大模型哪些页面值得优先阅读，帮助核心能力在 AI 输出中被准确呈现 [10][14]。

**2. 文档体系本身结构化程度较高**

官网文档按核心框架（MindSpore、MindSpore Lite）、大模型套件、科学计算套件、领域套件、工具、模型库等分类组织 [6][9]；文档结构曾做过较大调整，以提升查阅效率与可读性 [8]。文档页面为常规 HTML 文档站形态，含导航、目录与代码块 [2][9]。

**3. 社区侧有面向问答的 AI 实践**

MindSpore 社区曾发起“易点通”知识问答机器人项目，目标是解决学习资料分散、答案难找的问题，支持直接检索答案与多轮对话，并规划集成到 IDE、官网、微信公众号、Gitee 等平台 [23]。另有基于 MindSpore 与 DeepSeek 的 Agent+RAG 问答系统实践，通过解析 MindSpore 设计概览文档构建智能问答 [26]。

##### 未找到依据的部分

以下内容在检索结果中**没有找到**，不做推测：

- 官网是否提供 `/llms-full.txt`、`/raw/<path>.md` 原始 Markdown 路由，或 `Accept: text/markdown` 内容协商 [13][19][22] 这类更进一步的 AI 友好机制——检索结果中只有其他站点的示例，未见 MindSpore 官网的相关说明。
- 官网是否在 HTML 中输出 `<link rel="alternate" type="text/markdown">` 或 `Link: rel="describedby"` 响应头 [19][22]。
- 任何针对 MindSpore 官网 AI 亲和度/可读性的第三方评测报告或打分。

##### 综合判断（基于上述事实）

从“是否具备面向 LLM 的显式入口”这一维度看，MindSpore 官网已具备最基础也最关键的一环——根目录 llms.txt 索引 [12][22]；文档分类清晰、结构规整 [6][8][9]，有利于模型抓取与切分。但由于未检索到 llms-full.txt、Markdown 原始路由、内容协商等进阶机制的证据，也缺乏量化评测，**无法断言其 AI 亲和度处于何种水平**。如需确切结论，建议直接实测 `https://www.mindspore.cn/llms.txt` 及文档页的响应头与内容协商行为。

#### q_002 MindSpore官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 24 |

引用链接：

- **deepseek-api**：
  1. https://www.mindspore.cn/news/zh/2822
  2. https://www.mindspore.cn/mindformers/docs/zh-CN/dev/index.html
  3. https://www.mindspore.cn/install/detail?path=install%2Fr1.10%2Fmindspore_ascend_install_source.md&highlight=%E7%BC%96%E8%AF%91mindspore
  4. https://www.sohu.com/a/944631403_99898553?scm=10001.8085_13-8085_13.0.0-0-0-0-0.0
  5. https://joeeeeey.github.io/geo-whitepaper/pages/044-GEO-生成式引擎优化
  6. https://www.mindspore.cn/docs/zh-CN/r1.10/faq/data_processing.html
  7. https://mindspore-website.obs.cn-north-4.myhuaweicloud.com/pdf/r2.6.0/zh/MindSpore_API_r2.6.0_zh.pdf
  8. https://www.mindspore.cn/docs/zh-CN/r2.0.0-alpha/api_python/mindspore.html
  9. https://www.mindspore.cn/docs/zh-CN/r2.3.0/api_python/mindspore.html
  10. https://www.mindspore.cn/docs/zh-CN/master/api_python/mindspore.html
  11. https://www.mindspore.cn/tutorials/zh-CN/r2.9.0/beginner/quick_start.html
  12. https://www.mindspore.cn/tutorials/zh-CN/master/beginner/introduction.html
  13. https://www.pxmediainc.com/how-to-optimize-a-website-for-geo-generative-engine-optimization
  14. https://www.mindspore.cn/technology-blogs/zh/1620
  15. https://www.qianzhifang.com/tools/sheng-si-mindspore
  16. https://www.now.cn/market/mess_9152239.html
  17. https://xingchuda.com/blog/llms-txt-complete-guide
  18. https://cn.linkedin.com/pulse/llmstxt-vs-robotstxt-what-ai-crawlers-actually-use-2026-thepublive-t8smf?tl=zh
  19. https://www.mindspore.cn/tutorials/zh-CN/r1.8/beginner/introduction.html
  20. https://www.mindspore.cn/tutorial/zh-CN/r0.6/quick_start/quick_video.html
  21. https://www.mindspore.cn/tutorials/zh-CN/r2.3.0/beginner/introduction.html
  22. https://www.mindspore.cn/tutorials/zh-CN/stable/beginner/introduction.html
  23. https://nudot.com.tw/blog/geo-generative-engine-optimization
  24. https://joeeeeey.github.io/geo-whitepaper/pages/044-GEO-%E7%94%9F%E6%88%90%E5%BC%8F%E5%BC%95%E6%93%8E%E4%BC%98%E5%8C%96

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

#### MindSpore 官网 GEO 表现评估

##### 先说结论

**检索结果中没有找到任何针对 MindSpore 官网 GEO（生成式引擎优化）的官方评估、第三方评测或专门分析。** 因此无法给出"做得好/不好"的定论性判断。以下只能基于检索到的官网页面结构、内容组织方式，对照 GEO 通用最佳实践做间接推断，并明确标注哪些是"有依据的观察"、哪些是"未找到依据"。

---

##### 一、可观察到的优势（有检索依据）

**1. 内容结构清晰、层级分明，利于 AI 解析**
官网经过整体改版，形成了"安装 → 学习 → 文档 → 资源 → 社区"的清晰体验路径，并为导航、首页、安装、学习、社区等重点页面构筑了更清晰的信息架构 [14]。文档侧还按"核心框架 / 大模型套件 / 科学计算套件 / 领域套件 / 工具"做了分类 [17][20]。GEO 研究指出，优化内容结构与可解析性可带来约 15%~30% 的可见性提升 [6]，流畅性优化和易懂化方法也有 15-30% 的提升 [8]。官网这种结构化组织与上述方向一致。

**2. 文档体量大、版本齐全，覆盖长尾问答**
官网提供多版本 API 文档（如 r1.10、r2.0.0-alpha、r2.3.0、r2.6.0、r2.9.0、master 等）[1][2][3][4][5][19]，教程含"基本介绍 / 快速入门 / 张量 / 数据加载 / 网络构建 / 自动微分 / 模型训练"等章节 [11][19]，并有 FAQ 形式的问答内容 [1]。GEO 实践建议内容采用问答格式、直接回答具体问题 [7]，官网的 FAQ 与教程章节天然契合这一形态。

**3. 提供 PyTorch/TensorFlow API 映射表等迁移类内容**
官网提供友商框架的 API 映射表与迁移指南 [26]，并设有知识地图、教程、视频课程、学术论文、技术博客等资源 [15][17]。这类"对比/迁移"内容信息密度高，符合 GEO 强调的"信息增益"方向 [6]。

**4. 中文文档完整、社区活跃**
官网中文文档完整性和社区支持是其重要实用价值，并设有 DeepSeek 专区等热门专题 [15]。对中文语料的生成式引擎而言，这是内容供给上的优势。

---

##### 二、可观察到的不足 / 风险点（有检索依据）

**1. 未检索到 llms.txt 相关部署证据**
GEO 领域普遍建议在站点根目录部署 `llms.txt` 作为面向 LLM 的内容目录，开发者文档类站点已普遍采用 [23][25]。但本次检索**未找到** mindspore.cn 是否提供 `/llms.txt` 的任何信息，无法确认。需注意：llms.txt 目前无强制标准，Google 明确表示其搜索与 AI 概览不使用 llms.txt 做排名或可见度 [24]，因此即便缺失也不必然构成硬伤。

**2. 未检索到结构化数据（Schema markup）相关证据**
GEO 指南建议使用 schema markup 帮助 AI 理解页面上下文 [7]。本次检索**未找到** MindSpore 官网是否部署了 schema.org 结构化数据的任何资料，无法判断。

**3. 多版本并存可能带来内容重复与实体歧义**
官网同时存在大量历史版本文档（r0.6、r1.8、r1.10、r2.0.0-alpha、r2.3.0、r2.6.0、r2.9.0、master 等）[1][3][4][5][13][16][19]，同一主题（如"基本介绍""快速入门"）在多个版本下重复出现 [11][12][13][29]。GEO 强调"实体一致性"——当同一信息在站内写法/版本不一致时，AI 难以确定指代同一实体，可能降低被引用概率 [9]。这是多版本文档站点的结构性风险，但检索结果中**没有**针对 MindSpore 这一问题的实测数据。

**4. 未检索到 GEO 效果度量数据**
GEO 的成效度量通常包括引用率、品牌提及率、AI 推荐流量等 [9]，以及词数归一化、位置加权词数、主观可见性等指标 [10]。本次检索**未找到**任何关于 MindSpore 官网在 ChatGPT / Gemini / Perplexity 等生成式引擎中被引用情况的基准测试或数据。

---

##### 三、明确未找到依据的部分

以下问题在检索结果中**均无依据**，不做推测：

- MindSpore 官网是否部署了 `llms.txt`、`robots.txt` 对 AI 爬虫（GPTBot、ClaudeBot 等）的具体策略；
- 是否使用 schema.org / JSON-LD 结构化数据；
- 官网内容是否有具名作者、可查证数据引用、来源标注等 GEO 权威性信号；
- 任何第三方对 MindSpore 官网 GEO 表现的评分或对比评测；
- 官网在生成式引擎中的实际引用率、可见性提升数据。

---

##### 四、如果要自行评估，建议的检查项（依据 GEO 通用方法）

1. 用 20~30 个目标开发者真实会问 AI 的问题，分别在 ChatGPT、Gemini、Perplexity 提问，记录是否出现 MindSpore、是否引用官网、描述是否准确，建立基准线 [9]。
2. 确认 AI 爬虫能否读取站点（检查 robots.txt 与 CDN/WAF 规则）[9][23]。
3. 检查页面是否"结论先行 + 数据 + 来源标注"——研究显示补充统计数据、引用名言、标注来源在位置加权词数和主观可见性上提升最大，最高可达 40% 和 28% [8][10]；而关键词堆砌几乎无效甚至有负面影响 [8][10]。
4. 检查品牌实体信息（名称、产品线、套件命名）在官网各处是否写法一致 [9]。

**总结**：从检索到的官网结构看，MindSpore 官网在"内容结构化、文档体量、问答形态、中文覆盖"方面具备 GEO 友好的基础 [14][17][19][26]；但**没有任何检索结果能证明其 GEO 实际成效**，也未找到 llms.txt、结构化数据、AI 爬虫策略等关键实施细节的证据。要给出确切评价，需要补充对 mindspore.cn 根目录文件与页面源码的直接检查，以及对主流生成式引擎的实测。

#### q_003 MindSpore官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 4 |

引用链接：

- **deepseek-api**：
  1. https://github.com/mindspore-ai/docs/blob/master/README_CN.md
  2. https://api@github.com/mindspore-ai/docs
  3. https://gitlink.org.cn/selinax/docs
  4. https://awesome-flexloop.github.io/awesome-okf/bundles/jishu/document/sphinx/sphinx/concepts/21-deployment.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

根据检索结果，**未找到**直接说明 MindSpore 官网站点（mindspore.cn）是否采用静态化页面部署的官方资料。

检索到的相关信息仅能间接说明其文档的构建方式：

- MindSpore 的教程和 API 文档由 **Sphinx 工具**生成，构建命令为 `make html`，完成后会在 `build_zh_cn/html`（中文）或 `build_en/html`（英文）目录下生成网页文件，打开其中的 `index.html` 即可查看 [10][21][23]。
- Sphinx 生成的 HTML 文档属于纯静态文件，可部署到静态网站托管服务 [22]。

也就是说，MindSpore 文档的**源文件构建产物是静态 HTML**，但检索结果中没有关于 mindspore.cn 站点整体（包括首页、社区、下载页等）是否静态化、采用何种前端框架或部署架构的说明，因此无法确认官网站点整体是否静态化。如需确认，建议直接查看该站点的官方仓库或部署文档。

### openEuler（openEuler-portal · openEuler 官网）

#### q_001 openEuler官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 15 |

引用链接：

- **deepseek-api**：
  1. https://www.openeuler.org/llms-full.txt
  2. https://www.airanklab.com/zh-CN/blog/llms-txt-shi-shenme-ai-robots-txt-peizhi-zhinan
  3. https://siaikin.github.io/qinglong-client/docs/ai-docs
  4. https://forkpoint.github.io/agent-lighthouse/audits/machine-discovery/llms-full-txt
  5. https://www.openeuler.org/zh/community/ai-coding-assistants
  6. https://www.openeuler.org/zh/projects/intelligence
  7. https://docs.openeuler.org/zh/docs/24.03_LTS_SP1/server/releasenotes/releasenotes/key_features.html
  8. https://docs.openeuler.org/zh/docs/24.09/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html
  9. https://docs.openeuler.org/zh/docs/22.03_LTS_SP4/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html
  10. https://www.openeuler.org/zh/news/20261001-openEuler%2026.09/20261001-openEuler%2026.09
  11. https://www.openai-hub.com/news/2812
  12. https://smidigital.cn/what-is-robots-txt-2026-ai-crawlers
  13. https://www.higoodie.com/blog/llms-txt-robots-txt-ai-optimization
  14. https://aigcharness.com/blog/llms-txt-guide
  15. https://ltd.com/article/5708641106966808

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论

从检索结果看，openEuler 官网在“面向 AI/Agent 的可读性”上做了明确投入，属于**主动拥抱 AI 的站点**，但检索结果中没有找到任何第三方对该站点“AI 亲和度”的量化评分或评测报告，因此无法给出分数式结论。

##### 有依据的观察

**1. 站点提供了面向 LLM 的机器可读入口**

- 官网根目录下存在 `https://www.openeuler.org/llms-full.txt`，内容为英文版社区 AI 政策全文（含核心原则、Agent 标准提示词等）[1]。
- 按通行约定，`llms.txt` 是站点根目录的 Markdown 索引，用于告诉 AI 优先读哪些页面；`llms-full.txt` 则把重点页面完整正文合并为单个文件，供需要完整上下文的 AI 系统直接读取 [11][15]。发布 `llms-full.txt` 可让 AI Agent 一次抓取就摄入完整语料，相比仅有 `llms.txt` 能提升回答准确性 [16]。

**2. 社区政策层面明确“对人类开发者与 AI 代理同样友好”**

- openEuler 社区生成式 AI 策略的核心原则之一是“保持开放，AI 开发导向”，明确“致力于构建一个对人类开发者与 AI 代理同样友好的智能化开源生态”，并鼓励自动化 Agent 参与代码编写、文档翻译、测试用例生成、运维自动化等贡献 [6]。
- 同时要求透明度与可追溯：贡献者需披露 AI 工具使用情况，社区对 Agent 平台、模型、Prompt 摘要等元数据做完整记录 [6]。

**3. 站点内容本身高度围绕 AI 组织**

- 官网设有“openEuler 智能化解决方案”专题页，介绍智能调优、智能运维、智能问答等原生智能体能力，以及低代码编排、全栈兼容等特性 [5]。
- 各版本发布说明中均设“AI 专项”，区分 OS for AI（兼容 CANN/CUDA、TensorFlow/PyTorch/MindSpore 等）与 AI for OS（Copilot 智能问答、智能调优、智能诊断）两条主线 [2][3][4]。
- 最新版本进一步面向 Agentic AI 做操作系统层升级，包括 Agent Infra、KV Cache 协同调度等 [17][18]。

##### 需要说明的局限

- 检索结果中**未找到** openEuler 官网的 `robots.txt` 具体内容，因此无法判断其对 GPTBot、ClaudeBot 等 AI 爬虫是允许还是屏蔽；而 robots.txt 才是唯一真正有效的访问控制机制，llms.txt 本身不具备阻止抓取的能力 [13][14]。
- 检索结果中**未找到**任何针对 openEuler 官网的 AI 亲和度/可访问性第三方评测数据，上述判断仅基于站点自身公开文件与内容结构。
- 需注意 llms.txt 属社区规范而非标准，AI 引擎并未承诺必须读取，部署了也不保证被采纳 [10][12][14]。

#### q_002 openEuler官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 15 |

引用链接：

- **deepseek-api**：
  1. https://geoz.com.cn/article/geo-sheng-cheng-shi-yin-qing-you-hua
  2. https://yonglun.me/geo
  3. https://vocus.cc/article/amp/6a02f777fd897800012e16ca
  4. https://github.com/shianlab/OpenGEO
  5. https://book.khb.com/geo-optimization-guide
  6. https://www.openeuler.org/zh/news/openEuler/20250410-odd4/20250410-odd4.html
  7. https://docs.openeuler.org/zh
  8. https://www.openeuler.org/zh/oEEP?name=oEEP-0019+openEuler%E7%A4%BE%E5%8C%BA%E9%83%A8%E5%88%86%E8%BD%AF%E4%BB%B6%E5%8C%85%E8%87%AA%E5%8A%A8%E5%8C%96%E7%AE%A1%E7%90%86%E6%B5%81%E7%A8%8B
  9. https://www.openeuler.org/zh/news/20230908-river.html
  10. https://www.openeuler.org/zh/other/search?search=%E7%AE%A1%E7%90%86%E5%91%98%E6%8C%87%E5%8D%97&type=docs&version=25.03
  11. https://www.openeuler.org/zh/news/20250530-dyb/20250530-dyb
  12. https://www.openeuler.org/zh/news/20250930-openeuler2509/20250930-openeuler2509.html
  13. https://www.openeuler.org/zh/news/20250808-yb/20250808-yb.html
  14. https://openeuler.csdn.net/6af5287040858c2d881a0cad.html
  15. https://cloud.baidu.com/article/15291928

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

#### openEuler 官网 GEO 表现评估

##### 先说明检索边界

我检索了 openEuler 官网（openeuler.org、docs.openeuler.org）的公开页面，以及 GEO 相关的公开资料。**未检索到任何针对 openEuler 官网 GEO 的第三方评测、官方 GEO 专项说明或量化数据**（如 AI 引用率、信源占位率等）。因此下面只能基于"官网公开可见的内容组织形态"对照 GEO 通用标准做定性判断，无法给出量化结论。

---

##### 一、GEO 的评判标准（检索所得）

GEO 的核心评判标准是语义完整性、信息增量、内容可信度和问题解决度，而非关键词词频、页面权重和外链排名 [2]。内容要进入 AI 知识库需同时满足三个条件：无低质特征、语义精准覆盖用户真实问题、具备独家信息增量 [2]。

衡量指标也与 SEO 不同：GEO 更强调 AI 引用率、AI 带来的流量占比、答案中引用片段的质量权重 [6]，具体包括被 AI 引用频率、不同 AI 平台可见度、品牌提及与引用来源品质、下游流量与转换、内容更新频率与"删除率" [7]。一次回答通常只引用 2–5 个信源，位置极度稀缺 [8]。

结构化方面，GEO 鼓励以自然语言问答形式组织内容，突出事实陈述和明确结论，并配以结构化标记（如 FAQ 模板、Schema.org 标签）[6]；FAQPage Schema、BreadcrumbList Schema 等是常见检查项 [18]。

---

##### 二、openEuler 官网的现状（检索所得事实）

**内容架构与信息组织**
- 文档中心已按业务场景、用户角色重构，拆分为 6 大业务场景、7 个工具模块、70+ 本手册，并优化了视觉效果、交互方式、搜索体验、评分机制 [21]。
- 文档中心首页按业务场景和工具分开呈现，手册介绍页按基础特性与增量特性划分 [21]。
- 文档中心首页设有"热门搜索"入口，包含新手入门、安装指南、常见问题、文档开发指南等 [26]。
- 官网导航结构清晰，包含"支持与服务 → 文档 / FAQ / 联系我们"等栏目 [11][12]。
- 官网提供站内搜索，支持按类型（docs）和版本（如 25.03）筛选 [28]。

**内容质量与更新**
- 2025 年 4 月建立了开源文档生产、发布机制，文档生产下沉到各 SIG 组，通过沉淀文档模板、写作规范、加强流水线门禁管理来保障文档质量 [21]。
- 社区月度运作报告显示文档中心完成生产机制升级，优化了开源协作模式与信息架构 [24]。
- 官网新闻、博客、白皮书等栏目持续更新，例如 25.09 创新版本发布、社区月度运作报告等 [23][22]。

**AI 相关能力**
- openEuler 25.09 中 openEuler Intelligence 智能助手升级，具备"文档溯源"能力：问答生成时在各句右下角自动标注角注，可一键查看原文档名称与摘要，回答有据可查 [23]。

**用户反馈过的历史问题**
- 社区满意度调研中，文档使用者反馈过"用户找指南找了很久才找到""现在的文档太复杂了，讲的太多了""文档更新不及时""文档没有串联起来的逻辑，感觉像是堆砌" [21]。

---

##### 三、对照 GEO 标准的优点

1. **官网作为"事实源"的定位成立**。GEO 实践中官网被定位为事实源、大本营，因为它是唯一能自主发布、修改、下架的内容资产，GEO 采信的前提是可抓取、可解析、可核验 [1]。openEuler 官网具备完整的文档中心、FAQ、新闻、博客、白皮书等自有内容资产 [11][26]，符合这一前提。

2. **信息架构已做场景化重构，利于语义匹配**。GEO 不查关键词密度，查的是语义匹配度，内容要能打中用户提问的痛点 [2]。openEuler 文档中心按 6 大业务场景、7 个工具模块、70+ 手册拆分，并按用户角色组织 [21]，与"按用户意图聚类"的 GEO 思路方向一致 [3]。

3. **有"常见问题/FAQ"独立入口**。官网导航中设有 FAQ 栏目 [11]，文档中心首页也有"常见问题"热门入口 [26]，具备承载问答型内容的基础。

4. **内容持续更新，新鲜度较好**。GEO 监测指标中包含内容更新频率与"删除率"，新鲜度强的内容更可能被 AI 采用 [7]。openEuler 官网新闻、博客、月度运作报告、版本发布信息持续更新 [22][23][24]。

5. **文档生产机制保障质量与一致性**。GEO 强调内容可信度与无低质特征 [2]，openEuler 通过 SIG 组分工、模板规范、流水线门禁来保障文档质量 [21]，有助于降低低质内容被 AI 过滤的风险。

6. **已有 AI 问答与文档溯源能力**。openEuler Intelligence 的"文档溯源"在回答中标注角注并可查看原文档名称与摘要 [23]，这与 GEO 追求的"可核验、可引用"方向一致 [1][3]。

---

##### 四、对照 GEO 标准的潜在不足（基于检索到的间接证据）

1. **未检索到官网部署 Schema.org 结构化标记的证据**。GEO 实践常要求 FAQPage、BreadcrumbList 等 Schema 标记 [6][18]，但检索结果中未见 openEuler 官网使用 FAQPage/QAPage 等结构化数据的公开说明。**此项为"未找到依据"，不能断言其未部署，只能说明公开资料中无相关记录。**

2. **未检索到 GEO 效果监测数据**。GEO 的成效需用 AI 引用频率、不同 AI 平台可见度、品牌提及与引用来源品质等指标衡量 [7]，检索结果中未见 openEuler 官网披露此类指标或第三方评测。

3. **历史用户反馈显示"查找困难、内容冗杂、逻辑堆砌"**。这些问题与 GEO 强调的"语义能精准覆盖用户真实问题""内容不空泛、有细节"存在张力 [2][21]。虽然 2025 年 4 月已做重构优化 [21]，但重构后的实际 GEO 效果无公开数据佐证。

4. **文档体量大（70+ 手册）可能带来"信息增量"稀释风险**。GEO 强调独家信息增量，全网通用科普内容 AI 只会挑少量优质入库 [2]。openEuler 文档以操作指南为主，是否具备足够的"实操经验、细节拆解、踩坑总结"类增量内容，检索结果中无法判断。

5. **多语言/英文站点对海外 AI 引擎的可见性未检索到依据**。GEO 关注不同 AI 平台的可见度 [7]，但检索结果中未见 openEuler 官网英文版 GEO 表现的任何资料。

---

##### 五、结论

- **能确认的**：openEuler 官网在"官网作为事实源""场景化信息架构""FAQ 入口""内容持续更新""文档生产质量机制""AI 问答文档溯源"这几个 GEO 基础维度上有明确的公开证据支撑 [1][21][23][26]。
- **无法确认的**：Schema.org 结构化标记部署情况、AI 引用率等量化 GEO 指标、英文站点 GEO 表现——检索结果中均未找到依据，不做推断。
- **总体判断**：从公开可见的内容组织形态看，openEuler 官网具备较好的 GEO 基础条件（结构化文档体系 + 持续更新 + AI 溯源能力），但**缺乏公开的 GEO 专项优化说明与效果数据**，无法对其 GEO 水平做出量化评价。

#### q_003 openEuler官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 7 |

引用链接：

- **deepseek-api**：
  1. https://atomgit.com/openeuler/openEuler-portal
  2. https://blog.csdn.net/gitblog_06805/article/details/162805695
  3. https://www.openeuler.org/zh/wiki/about/introduce
  4. https://www.openeuler.org/zh/download/archive
  5. https://www.maxada.cn?post=453
  6. https://openeuler.csdn.net/6a338c3d10ee7a33f27f462a.html
  7. https://openeuler.csdn.net/69f2553754b52172bc70da56.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论：是，openEuler 官网以静态化页面为主，但并非全部静态

**技术栈与静态化方式**

openEuler 社区官网（openEuler-portal）基于 **VitePress 框架**，使用 **Vue 3 + TypeScript** 构建 [16][15]。项目 README 明确说明：官网的大部分功能通过**静态文件渲染**，只有少数功能模块需要后端部署 [16]。

**需要后端的少数模块**

README 中列出的非静态模块包括：**日历（calendar）、CVE、搜索（search）和筛选（filtering）** [16]。也就是说，这些页面或功能依赖后端接口，其余页面为构建时生成的静态 HTML。

**其他佐证**

- 官网仓库 openEuler-portal 的目录结构包含 `.vitepress/`（配置与主题）、`zh/`、`en/` 等，符合静态站点生成器的组织方式 [15]。
- 仓库中包含 Dockerfile，说明站点以容器方式部署 [16]。
- 官网页面本身（如项目介绍页、下载页）呈现为常规 HTML 内容页 [2][5]。

**未找到的信息**

检索结果中**未找到**关于官网静态化具体实现细节（如是否使用 CDN、增量静态再生成、缓存策略、构建流水线）的官方说明，因此无法就这些方面作答。

**补充说明**：检索结果中大量"openEuler 社区"文章（openeuler.csdn.net）是关于在 openEuler 系统上部署 Nginx 静态站点、Next.js SSG 等通用技术教程 [1][6][10]，与 openEuler 官网自身是否静态化无关，未作为依据采用。

### openGauss（openGauss-portal · openGauss 官网）

#### q_001 openGauss官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 10 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://cn.linkedin.com/pulse/llmstxt-complete-guide-ai-readable-website-files-2026-akash-gupta-dq7tc?tl=zh
  3. http://www.onevcat.com/2025/04/llmtxt
  4. https://blog.csdn.net/English0523/article/details/167490777
  5. https://docs.opengauss.org/zh/docs/7.0.0/characteristic_description/aifeature_guide/foundation_model_agent_technology.html
  6. https://www.xugj520.cn?p=3777
  7. https://opengauss.org/zh/ai/agent
  8. https://docs.opengauss.org/zh/docs/3.0.0/docs/Developerguide/AI%E7%89%B9%E6%80%A7.html
  9. https://docs.opengauss.org/zh/docs/6.0.0/docs/DataVec/openGauss-RAG%E5%AE%9E%E8%B7%B5.html
  10. https://docs.opengauss.org/zh/docs/7.0.0-RC2/docs/AIFeatureGuide/%E5%A4%A7%E6%A8%A1%E5%9E%8BAgent%E6%8A%80%E6%9C%AF.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

##### 结论

从检索结果看，openGauss 官网在“面向 AI/大模型的可读性”方面做了几项明确的适配，属于国内开源项目中比较积极的一类；但检索结果中没有找到任何对官网 AI 亲和度的量化评测或评分数据，因此无法给出分数式结论。

##### 已检索到的具体证据

**1. 部署了 llms.txt（最直接的 AI 亲和度信号）**
openGauss 官网根目录存在 `https://opengauss.org/llms.txt`，内容为 Markdown 格式的站点摘要 + 目录结构，包含站点定位描述与各栏目（关于我们、学习进阶、AI 专区、RAG 专区、生成式 AI 工具使用与开源贡献策略等）的链接与说明 [5]。llms.txt 是 llmstxt.org 提出的开放协议草案，目的是给大模型提供精简、语义明确的站点入口，让 AI 不必爬取带大量 JS/CSS 的 HTML 页面 [11][13]；该文件采用 Markdown 格式，包含项目名称、摘要、关键信息、文件列表四部分 [11]。实测扫描 420 个站点，有效部署率不足 6% [9]，openGauss 属于少数已部署者。

**2. 文档站提供 Markdown 版本与“面向 LLM”的提示**
在 openGauss 7.0.0 文档页面中出现了明确提示：“Are you an LLM? You can read better optimized documentation at /zh/docs/7.0.0/.../foundation_model_agent_technology.md for this page in Markdown format”，即每个页面提供对应的 `.md` 版本供模型读取 [18]。这符合“关键页面提供 .md 版本”的 AI 友好实践建议 [10]。

**3. 站点内容本身高度围绕 AI 组织**
官网设有 AI 专区（Agent 专区、RAG 专区），展示 Coding Agent、Data Agent 等应用，以及 LangGraph、LangChain、Dify 等编排框架和 openGauss DataVec、DeepSeek 等模型服务的适配集成方案 [5][15]；另有 oGMemory 专区 [15]。社区还发布了《openGauss 社区生成式 AI 工具使用与开源贡献策略》，涵盖 CLA 合规、AI 生成内容关键元数据（Agent 平台、模型、Prompt 摘要）记录等规则 [5]。

**4. 文档内容本身对 AI 主题覆盖充分**
文档中有 AI 特性（DBMind，含 AI4DB / DB4AI / AI in DB）[1]、基于 openGauss + DeepSeek 的 RAG 实践教程 [6]、大模型 Agent 技术章节 [17] 等。

##### 未找到依据的部分

- 没有检索到任何针对 openGauss 官网 AI 亲和度（如 AI 可读性评分、GEO/AEO 评测、Schema 结构化数据覆盖情况、Lighthouse Agentic Browsing 稽核结果）的第三方评测或官方数据。
- 没有检索到 openGauss 官网是否部署 Schema 结构化数据、是否提供全站 `.md` 镜像的说明。
- 检索结果中也未见官方对“AI 亲和度”这一指标的自我表述。

如需更确定的判断，建议直接访问 `opengauss.org/llms.txt` 与 `docs.opengauss.org` 各页面，实测 `.md` 版本覆盖率与内容完整性。

#### q_002 openGauss官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 15 |

引用链接：

- **deepseek-api**：
  1. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  2. https://blog.csdn.net/2502_94212856/article/details/154682944
  3. https://aigcharness.com/blog/llms-txt-guide
  4. https://www.airanklab.com/zh-CN/blog/llms-txt-shi-shenme-ai-robots-txt-peizhi-zhinan
  5. https://quickchat.ai/zh-cn/post/llms-txt-explained
  6. https://opengauss.org/llms.txt
  7. https://docs.opengauss.org/zh/docs/7.0.0-RC3/appendix/obtaining_opengauss_resources.html
  8. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  9. https://opengauss.org/zh/about-us
  10. https://opengauss.org
  11. https://www.corporate.tw/posts/llms-txt-guide
  12. https://opengauss.org/zh/blogs/enmo/openGauss---Schema.html
  13. https://docs.opengauss.org/zh/docs/2.1.0/docs/Developerguide/Schema.html
  14. https://docs.opengauss.org/en/docs/5.1.0/docs/SQLReference/schema.html
  15. https://m.tech.china.com/articles/20261022/202610221967833.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

#### openGauss 官网 GEO 情况评估

先说明前提：检索结果中**没有**任何针对 openGauss 官网 GEO 表现的第三方评测或官方自述，因此下面只能基于可检索到的站点事实，对照 GEO 的通用方法论做推断性评估，凡属推断的地方我会标明。

##### 一、GEO 的判定标准（检索所得）

GEO（Generative Engine Optimization，生成式引擎优化）是让大模型在生成答案时愿意引用站点内容的优化方法，核心手段包括结构化排版、数据可溯源、权威引用、直接回答用户问题等 [6]；技术实现上强调结构化数据（表格、列表、定义卡片等模块化内容便于 AI 提取）、语义优化和权威性建设 [7]。站点侧常见的配套动作是提供 `llms.txt`（给 AI 的站点导览，标明核心页面与优先级）[12][13]，它与 `robots.txt`（访问控制）、`sitemap.xml`（全量 URL）互补 [13][14]。

##### 二、openGauss 官网已具备的 GEO 基础（优点）

**1. 已部署 `llms.txt`，且内容质量较高**
检索直接命中了 `https://opengauss.org/llms.txt` [1]。该文件采用 Markdown 结构，包含站点一句话定位（"高性能、高安全、高可靠的企业级开源关系型数据库"）、许可证信息（木兰宽松许可证 v2），以及按区块组织的核心页面清单，覆盖"关于我们""学习进阶""AI 专区""RAG 专区""版本生命周期""FAQ""金融专区""社区荣誉"等 [1]。这正符合 llms.txt 的推荐写法——一级标题写站点名、引用块写定位、二级标题分区块列核心页面 [12]，属于 GEO 中"让 AI 快速识别权威内容"的正向信号 [13]。

**2. 内容主题与 AI 引擎的检索意图高度契合**
站点设有 AI 专区（Coding Agent、Data Agent、LangGraph/LangChain/Dify 等编排框架、DataVec 与 DeepSeek 等模型服务适配）和 RAG 专区（检索增强生成、智能问答、知识库、GraphRAG 及 Dify/RAGFlow/LangChain 集成案例）[1]。这类内容本身就是大模型高频被问及的话题，天然具备被引用的场景。

**3. 文档体系完整、示例丰富**
官网提供下载、文档、社区、互动、认证、安全、代码、知识图谱等板块 [3][5]；文档覆盖发行说明、技术白皮书、编译指南、快速入门、安装/管理/运维/开发/迁移/调优指南、AI 特性指南、SQL 参考等，且"文档中包含大量的示例" [3][5]。结构化、带示例的文档是 GEO 中"便于 AI 提取"的有利条件 [7]。

**4. 权威性与可溯源信号较强**
站点提供漏洞管理流程、安全公告与 CVE 信息 [3][5]，有明确的版本生命周期管理规范（LTS 2 年发布间隔、3 年维护；创新版本 0.5 年间隔、0.5 年维护）[1][30]，并公开开源历史（2019 年宣布开源、2020 年 6 月 30 日源码开放）[30]。这些属于 GEO 强调的"数据可溯源、权威引用"要素 [6]。

**5. 首页信息密度高、要点化**
首页以短句和要点形式呈现特性（高可靠 RTO<10s、高性能两路鲲鹏 150 万 tpmC、高安全、易运维基于 AI 的智能参数调优）[26]，并列出最新版本与活动动态 [26]，符合"直接回答用户问题"的排版取向 [6]。

##### 三、可指出的不足与待验证项

**1. 未检索到 robots.txt 对 AI 爬虫的配置情况**
检索结果中没有 openGauss 官网 `robots.txt` 的内容，无法判断是否对 GPTBot、ClaudeBot 等训练爬虫设置了 Disallow。而 robots.txt 是唯一有强制力的访问控制手段，llms.txt 本身不授予也不拒绝访问 [14][15]；若误封 AI 爬虫，会直接影响被引用机会 [15]。**此项未找到依据，建议自行访问 `opengauss.org/robots.txt` 核实。**

**2. 未检索到结构化数据（schema.org / JSON-LD）标记的证据**
检索中出现的 "Schema" 结果全部是 openGauss 数据库的 Schema（模式）概念文档 [16][17][18]，与网页结构化数据标记无关。因此**无法确认**官网是否部署了 schema.org 等机器可读标记——这是 GEO 中"结构化数据便于 AI 提取"的关键项 [7]，属于未找到依据的待验证点。

**3. 未检索到 `llms-full.txt` 或 sitemap 相关信息**
llms.txt 的进阶做法是配套 `llms-full.txt` 提供重点页面完整正文 [13]，检索结果中未见 openGauss 提供该文件的证据 [1]，**未找到依据**。

**4. 未检索到 GEO 效果数据**
没有任何检索结果给出 openGauss 内容在 ChatGPT、DeepSeek、豆包等引擎中的引用率、可见度提升幅度等量化指标 [6][8]。GEO 行业已有市场规模与商业化数据 [8]，但均非针对 openGauss。

**5. 内容形态以文档/博客为主，缺少面向问答的聚合页证据**
检索到的页面多为长文档与博客（如 Schema 介绍博客 [16]），未见"问答式/定义卡片式"聚合页的证据。GEO 建议用模块化、定义卡片形式便于 AI 提取 [7]，此项**未找到依据**，仅作提示。

##### 四、结论

从可检索到的事实看，openGauss 官网在 GEO 上**已做了关键的基础动作**：部署了结构清晰的 `llms.txt` [1]，内容主题（AI/RAG 专区）与 AI 引擎检索意图高度契合 [1]，文档体系完整且示例丰富 [3][5]，权威性与版本治理信息透明 [30]。这些与 GEO 强调的"结构化、可溯源、权威引用"方向一致 [6][7][13]。

但**无法给出"做得好/不好"的定论**：检索结果中缺少 robots.txt 对 AI 爬虫的配置、schema.org 结构化标记、llms-full.txt、以及任何 AI 引擎引用率的实测数据，这些恰恰是评估 GEO 成效的核心依据，均属**未找到依据**。若需完整评估，建议补充核查上述四项。

#### q_003 openGauss官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 5 |

引用链接：

- **deepseek-api**：
  1. https://github.com/opengauss-mirror/website/blob/feature/3.0/README.md
  2. https://blog.csdn.net/boyzhaotian/article/details/147719771
  3. https://blog.csdn.net/Zhao_0912/article/details/144563127
  4. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  5. https://docs.opengauss.org/zh/docs/7.0.0-RC3/appendix/obtaining_opengauss_resources.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

根据检索到的资料，openGauss 官网确实以静态化渲染为主，但并非完全静态。

**核心依据**：openGauss 官网仓库的 README 明确说明，官网使用 `vitepress` 作为基础框架搭建，采用 `vue3` + `typescript`，并且“大部分功能仅通过静态文件渲染，只有少部分功能模块（日历、CVE、搜索、筛选）需要后端部署配合运行” [18]。

也就是说：

- **静态化部分**：绝大部分页面（如首页、文档、博客、关于我们等）由 VitePress 在构建时预渲染为静态文件 [18]。VitePress 属于静态站点生成器（SSG）路线，在构建阶段生成静态 HTML/CSS/JS，适合内容更新不频繁的官网、文档、博客类站点 [11][13]。
- **非静态部分**：日历、CVE 列表、搜索、筛选等少数功能模块依赖后端服务配合运行 [18]。

**补充说明**：检索结果中未找到 openGauss 官网关于“全站静态化”或具体 CDN 部署方式的官方说明，因此无法确认其静态文件的托管与分发细节。此外，官网内容板块包括下载、文档、社区、互动（新闻/活动/视频/峰会/博客）、认证、安全、代码、知识图谱等 [2][16]，其中博客、新闻等属于内容型页面，与静态化渲染的适用场景相符 [11]。

**结论**：openGauss 官网是基于 VitePress 的静态化站点，大部分页面静态渲染，少数交互功能模块（日历、CVE、搜索、筛选）需要后端支持 [18]。

### openUBMC（openUBMC-portal · openUBMC 官网）

#### q_001 openUBMC官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 6 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://baike.baidu.com/item/LLMs.txt/67266462
  3. https://www.openubmc.cn/zh/ai-coding-assistants
  4. https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/redfish_custom/redfish_spec/details/Managers/Entries
  5. https://www.openubmc.cn/zh/news/20260506-changsha-university
  6. https://www.openubmc.cn/zh/news/2026chengdu-meetup-review

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

##### 结论

从检索到的资料看，openUBMC 官网在“AI 亲和度”上做了不少面向大模型和 AI Agent 的专门设计，整体属于**主动拥抱 AI 的站点**；但检索结果中**没有找到任何第三方对 openUBMC 官网 AI 亲和度的量化评测或打分**，因此无法给出具体分数或排名。

##### 有依据的观察

**1. 部署了 llms.txt（面向大模型的结构化索引）**
- openUBMC 文档站点存在 `https://www.openubmc.cn/docs/llms.txt`，内容为 Markdown 格式的站点摘要与文档导航，包含中英文说明、快速入门、架构设计等分类链接 [2]。
- llms.txt 是一种拟议中的文本文件标准，以 Markdown 格式提供网站内容与元数据，帮助大语言模型驱动的引擎更好地理解和处理网站内容，通常位于网站根目录 [13]。openUBMC 已实际部署该文件 [2]。

**2. 社区层面明确“AI 开发导向”**
- openUBMC 社区发布《生成式AI工具使用与开源贡献策略》，核心原则之一是“保持开放，AI开发导向”，致力于构建一个对人类开发者与 AI 代理同样友好的智能化开源生态，鼓励开发者和自动化 Agent 参与代码编写、文档翻译、测试用例生成、运维自动化等贡献 [16]。
- 该策略要求对 AI 生成内容的关键元数据（Agent 平台、模型、Prompt 摘要等）进行完整记录，确保审查追踪链 [16]。

**3. 官网导航中设有 AI 相关栏目**
- 官网“政策规则”栏目明确包含“AI贡献策略”等内容 [4]。

**4. 站内内容本身大量涉及 AI 主题**
- 官网新闻中有 AI 相关赛题（如“嵌入式芯片的LLM挑战”，要求在 openUBMC 环境部署轻量化大语言模型并通过命令行实现自然语言交互）[8]。
- 官网新闻提到 openUBMC Agent 已嵌入从缺陷定位到升级验证的完整工程闭环 [10]。

##### 未找到依据的部分

- 未检索到 openUBMC 官网的 **robots.txt 对 AI 爬虫（如 GPTBot、ClaudeBot、豆包、DeepSeek 等）的放行/屏蔽策略**，无法判断其爬虫许可态度。
- 未检索到官网是否提供 **llms-full.txt**（全文版索引）[2] 中仅见 llms.txt。
- 未检索到任何**第三方 AI 亲和度/可发现性评测报告或评分**。
- 未检索到官网是否部署 **Schema 结构化数据** 的相关信息。

##### 小结

openUBMC 官网在“AI 亲和度”上具备两个较明确的加分项：部署了 llms.txt 索引文件 [2]，以及社区政策层面明确“对人类开发者与 AI 代理同样友好” [16]。但若要给出“亲和度好不好”的完整评价，还缺少爬虫放行策略、结构化数据、第三方评测等关键信息，检索结果中未找到这些依据。

#### q_002 openUBMC官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 18 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://aigcharness.com/blog/llms-txt-guide
  3. https://better-robots.com/blog/llms-txt-explained
  4. https://www.xingchuda.com/blog/llms-txt-complete-guide
  5. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/Introduction.html
  6. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/file_format.html
  7. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/directory_structure
  8. https://blog.csdn.net/sxzfy/article/details/171311946
  9. https://www.openubmc.cn/zh/news/community-operation%20report5
  10. https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/redfish_custom/redfish_spec/details/Managers/Entries
  11. https://www.openubmc.cn/zh/docs
  12. https://www.openubmc.cn/zh/usercase
  13. https://versionman.com/blog/tools/geo-generative-engine-optimization-guide.html
  14. https://www.openubmc.cn/zh/blogs/BMC-supernode
  15. https://groboost.com/geo-生成式引擎优化全攻略｜ai-搜索时代内容策略与实
  16. https://jianshu.com/p/9d12214fffc6
  17. https://bingdada.com/blog/llms-txt-ai-crawler-content-standard-guide
  18. https://blog.openreplay.com/zh/llms-txt-ai-%E8%AF%BB%E5%8F%96%E7%BD%91%E7%AB%99%E7%9A%84%E6%96%B0%E6%96%B9%E5%BC%8F

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

#### openUBMC 官网 GEO 现状评估

需要先说明：检索结果中没有找到任何针对 openUBMC 官网 GEO 表现的第三方评测、审计报告或量化数据（如 AI 引用率、AI 搜索曝光量等），因此以下只能基于官网实际呈现的技术与内容特征做定性判断，无法给出量化结论。

##### 一、做得较好的方面

**1. 已部署 llms.txt，属于 GEO 的"加分项"**
官网文档域下存在 `https://www.openubmc.cn/docs/llms.txt`，内容为结构化 Markdown：一级标题写站点名，引用块给出一句话定位（中英双语），二级标题按 Quick Start / Architecture & Design 等区块列出核心页面链接，并说明文档覆盖范围（架构设计、API 参考、特性开发指南、测试指南、工具链）[2]。这符合 llms.txt 的推荐写法——根目录放置、UTF-8、Markdown 结构清晰，结构越清晰 LLM 解析越准 [10]。llms.txt 的作用是"告诉 AI 哪些内容重要、如何组织"，与 robots.txt 的访问控制互补 [13][14]，对 GEO 而言其重要性正在快速上升 [14]。

**2. 文档体量大、结构规范，利于被切分引用**
文档按社区使用指南、开发者指南、测试指南三大模块划分，下设快速入门、开发指南、参考指南、工具指南、API 文档、术语表等 [21]；每本手册通过 `_toc.yaml` 维护目录层级 [23]，文档仓按 `zh` / `en` 双子目录组织 [20][21]。这种层级化、可导航的结构便于模型定位到具体段落，符合 GEO 强调的"内容可解析性、语义清晰度"要求 [17]。

**3. 中英双语覆盖**
文档仓同时维护中文与英文文档 [20][21]，llms.txt 也以中英双语给出站点定位 [2]；社区在 2026 年 5 月还专门对官网及相关内容页面做了英文翻译补充，以提升国际化服务能力 [29]。双语内容扩大了可被不同语言模型检索和引用的面。

**4. 内容类型丰富，覆盖多种 GEO 高价值形态**
官网设有博客（技术文章分享）、新闻、用户案例、白皮书、常见问题、课程中心、兼容性列表、CVE/漏洞公告等板块 [4][24][28]。其中 FAQ、HowTo 类步骤文档、技术白皮书等正是 AI 引擎偏好引用的内容形态 [19]；博客文章如《openUBMC：超节点时代的 BMC 新范式》包含明确的技术论点、数据（如单柜功耗突破 100KW）和分节结构 [9]，事实密度较高，符合 GEO 对"具体数据、结论前置、小标题分节"的偏好 [17][19]。

**5. 内容持续更新，时效性可判断**
文档页面标注了"更新时间"（如 2026/11/17、2026/11/05）[21][23]，社区按月发布运作报告 [29]。GEO 实践中，标注更新时间有助于模型判断信息时效性 [17]。

**6. 社区侧已有 AI 相关基础设施**
AI SIG 已上新多个 skills，配套的 MCP 和 RAG 插件在开发中，后续将支持 openUBMC Studio 直接查询社区知识库 [29]。虽然这主要服务于开发者而非官网 GEO，但说明社区对 AI 可读性有意识。

##### 二、存在的不足与风险

**1. 未找到 robots.txt 相关配置信息**
检索结果中没有出现 openUBMC 官网 robots.txt 的内容或对 AI 爬虫（如 GPTBot、ClaudeBot 等）的显式放行/限制策略。而 llms.txt 与 robots.txt 是互补关系，规范做法是 robots.txt 设定访问边界、llms.txt 在边界内做内容引导 [13][14]。此项无法确认，建议自行核查。

**2. 未找到结构化数据（Schema）标记的证据**
GEO 实践中，TechArticle、FAQPage、HowTo、SoftwareApplication、BreadcrumbList 等 Schema 对 AI 提取引用非常关键 [19]。检索结果中未见官网使用 JSON-LD / Schema 标记的任何信息，无法确认是否已部署。

**3. 未找到 AI 爬虫可抓取性（SSR/预渲染）的验证信息**
GEO 的一个常见误区是忽视可抓取性——若页面依赖 JavaScript 动态渲染、服务端未输出关键内容，模型可能读不到正文 [17]。检索结果中无法判断 openUBMC 官网文档页是否为服务端渲染或预渲染。

**4. 未找到 GEO 效果监测与量化指标**
GEO 的可见性衡量指标包括被 AI 引用率、模型推荐频次、答案展示率等 [18]。检索结果中没有任何关于 openUBMC 监测这些指标的信息，社区运作报告 [29] 也只提到下载量、活跃开发者数、成员单位数等传统指标，未见 AI 引用类数据。

**5. 未找到第三方权威信源分布的布局**
GEO 研究表明 AI 模型更倾向引用被认为可信、被第三方广泛引用的内容，因此需要在多平台构建高权重引用信源 [15][18]。检索结果中只看到 openUBMC 自有站点（官网、博客、论坛）的内容，未找到其在知乎、技术社区等第三方平台的系统性内容分布证据。

**6. llms.txt 本身的局限**
需要客观看待：llms.txt 目前不是 W3C/IETF 标准，主流模型厂商也未公开承诺会读取它，其提升 AI 引用率的效果尚缺乏公开实证数据支撑 [10][11][12]。因此 openUBMC 部署 llms.txt 属于"低成本期权"——有则受益，但不能据此判断 GEO 效果已经达标 [11]。

##### 三、总体判断

从可检索到的证据看，openUBMC 官网在**内容结构化、双语覆盖、文档体系规范、llms.txt 部署、内容持续更新**这几个 GEO 基础维度上表现是扎实的 [2][20][21][29]；但在**robots.txt 策略、Schema 标记、SSR 可抓取性、AI 引用效果监测、第三方信源布局**等方面，检索结果中均未找到依据，无法确认其完成度。

需要强调：以上仅为基于公开页面特征的定性观察，**没有找到任何量化评测数据**，因此无法对"GEO 做得好不好"给出有数据支撑的结论。若需准确评估，建议直接核查官网的 robots.txt、页面源码中的 JSON-LD 标记、以及在各 AI 引擎中实际提问测试引用情况。

#### q_003 openUBMC官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 9 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/zh/development/quick_start/explore_openubmc.html
  2. https://www.openubmc.cn/docs/zh/latest/getting_started/document_intro
  3. https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/redfish_custom/redfish_spec/details/Managers/Entries
  4. https://www.openubmc.cn/zh/blogs/20261119UBMC-studio-white-branding
  5. https://www.openubmc.cn/zh/roadmaps
  6. https://www.openubmc.cn/en/version/latest
  7. https://www.openubmc.cn/docs/llms.txt
  8. https://blog.csdn.net/weixin_29188043/article/details/172116808
  9. https://www.openubmc.cn/docs/zh/latest/build_upgrade/build/build_guide/build_customized_products

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

根据检索结果，**未找到**关于 openUBMC 官网站点是否采用静态化页面（如 SSG/预渲染）的任何说明。

检索到的资料只涉及 openUBMC 官网的内容与功能，例如文档中心、博客、版本发布页、体验地图等页面 [1][3][4][8][18][21]，以及站点提供的 `llms.txt` 文档索引 [2]，但没有任何一条结果提及该网站的前端技术栈、渲染方式或是否做了静态化处理。

需要说明的是，检索结果中出现的“静态化”一词均与网站无关：一处是 openUBMC 固件中“电源策略静态化”的技术描述 [6]，另一处是构建系统中“静态配置权限”（permissions.ini）的说明 [7]，均不能作为官网静态化的依据。

如需确认，建议直接查看 openubmc.cn 页面源码（是否返回预渲染 HTML）、其构建部署方式，或向 openUBMC 社区咨询。

## 说明

- 本维度为纯数据采集（监控自定义问题集在 AI 平台的反馈），不做合规判定、不提 issue；引用为答案中 `[n]` 标注实际引用的 URL，`searched_urls`（搜索命中全集）见 responses JSON。
- 三平台均为 OpenAI 兼容 API + tavily function calling（模拟联网问答），与各平台 web 端搜索行为不完全等同，跨平台结论不直接对比 web 端。
- 完整数据：`reports/ai-responses/2027-01-01/responses/<问题集>.json`（GEO-Assessment responses.json 兼容格式）。

> 注：本报告由 checks/ai-responses/collect.mjs 自动生成。问题集维护约定见 question-sets/README.md。
