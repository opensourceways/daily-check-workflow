# AI 平台问答采集报告

- 采集时间：2026-12-28T19:17:21.275Z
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
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 10 |

引用链接：

- **deepseek-api**：
  1. https://www.mindspore.cn/llms.txt
  2. https://www.mindspore.cn/mindformers/docs/en/llms.txt
  3. https://blog.csdn.net/haokeji2013/article/details/167163595
  4. https://k.sina.com.cn/article_5812119316_15a6de71400101k15a.html?from=tech
  5. https://blog.csdn.net/LuJuGEO/article/details/163586433
  6. https://www.mindspore.cn/docs/zh-CN/r2.0.0-alpha/design/overview.html
  7. https://www.mindspore.cn/mindinsight/docs/zh-CN/master/mindinsight_install.html
  8. https://www.mindspore.cn/courses
  9. https://www.mindspore.cn/technology-blogs/zh/1620
  10. https://www.mindspore.cn/docs/zh-CN/stable/features/overview.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 结论

从检索结果看，MindSpore 官网在“面向大模型/AI 爬虫的可读性”方面有明确动作，但**没有找到任何官方的“AI 亲和度”评分或评测报告**。以下是能查到的具体依据。

###### 一、已部署 llms.txt（最直接的 AI 友好信号）

- MindSpore 官网根目录存在 `https://www.mindspore.cn/llms.txt`，内容为 Markdown 索引：H1 站名 + 一句话摘要（“昇思MindSpore是华为开源的深度学习框架，提供高性能、易开发的AI开发体验，支持Ascend、GPU、CPU等多种硬件平台”）+ 按“安装/学习/资源/社区/动态/News”分组的链接列表 [11]。
- 子文档站也有对应文件，例如 MindSpore Transformers 英文文档的 `llms.txt`，按 Quick Start、Model Support Library、Training Guide、Distributed Parallel Training 等章节列出条目 [14]。
- llms.txt 的定位是“给大模型看的目录”，与 sitemap.xml（给搜索引擎看）互补，作用是让爬虫在有限抓取预算内优先命中核心页 [13][15]。按行业实测，420 个站点中有效部署率不足 6% [12]——MindSpore 属于少数已部署的一方。

###### 二、文档结构本身对 AI 检索较友好

- 文档按“核心框架 / 大模型套件 / 科学计算套件 / 领域套件 / 工具”分层，套件包括 MindSpore Transformers、MindSpore One、MindSpore RLHF、vLLM MindSpore、Elec、SPONGE、Flow、Earth、Chemistry、Quantum 等，导航层级清晰 [9][16][19]。
- 官网提供“知识地图、教程、课程中心、学术论文、DeepSeek 专区”等学习入口，以及“安装 FAQ、PyTorch 与 MindSpore API 映射表、MindSpore Transformers 大模型开发”等快捷链接 [19][16]。
- 官方博客说明官网文档结构曾做过较大调整，并按使用频率与需求度组织快速入口，同时提供 TensorFlow/PyTorch 的 API 映射表与迁移指南 [6]。
- 文档正文为结构化技术文档（如“MindSpore设计概览”分概述、整体架构、设计理念等小节）[2]，这类结构便于语义切块与引用。

###### 三、未找到的内容

- 未检索到 MindSpore 官方发布的“AI 亲和度”指标、评分或第三方对该站点的 AI 亲和度测评数据。
- 未检索到该站 robots.txt 对大模型爬虫（如豆包、DeepSeek、通义等）放行策略的具体说明。
- 未检索到该站是否提供 `llms-full.txt` 全量文本版的证据。

###### 四、可自行验证的检查项（基于上述检索到的概念）

1. 直接访问 `https://www.mindspore.cn/llms.txt` 看条目是否完整、链接说明是否具体 [11][13]。
2. 检查是否存在 `llms-full.txt` 与 robots.txt 的爬虫放行配置 [13]。
3. 检查页面是否有 Schema/JSON-LD 结构化数据（检索结果中未发现相关证据）[15]。

**总体判断**：MindSpore 官网已具备 llms.txt 这一关键 AI 友好配置，且文档分层与导航结构清晰，属于对 AI 检索相对友好的技术站点；但“亲和度”缺乏官方量化口径，上述结论仅基于可检索到的站点文件与文档结构证据。

#### q_002 MindSpore官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 22 |

引用链接：

- **deepseek-api**：
  1. https://developer.aliyun.com/article/1765696
  2. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  3. https://www.qdgrowth.cn/whitepaper-detail.html
  4. https://www.mindspore.cn/view
  5. https://www.mindspore.cn/docs/zh-CN/r2.0.0-alpha/index.html
  6. https://www.mindspore.cn/tutorials/zh-CN/stable/index.html
  7. https://www.mindspore.cn/tutorials/zh-CN/r2.10.0/index.html
  8. https://blog.csdn.net/2502_94212856/article/details/154682944
  9. https://www.mindspore.cn/docs/zh-CN/r2.4.1/migration_guide/faq.html
  10. https://www.mindspore.cn/docs/zh-CN/r2.4.0/migration_guide/faq.html
  11. https://www.mindspore.cn/docs/zh-CN/r2.0.0-alpha/design/glossary.html
  12. https://cn.linkedin.com/posts/孟原-李-4b2a24225_mindspore是华为自研的全场景ai计算框架为开发者提供丰富的api工具-activity-6864511433246412801-SX_W
  13. https://www.mindspore.cn/en?source=about_page-------------------------------------
  14. https://www.mindspore.cn
  15. https://www.mindspore.cn/tutorials/zh-CN/master/index.html
  16. https://www.mindspore.cn/docs/zh-CN/r2.2/search.html
  17. https://likebeans.github.io/notes-on-llms/llms/prompt/csdn/geo-ai-citation-method
  18. https://www.mindspore.cn/docs/zh-CN/r2.0.0-alpha/migration_guide/faq.html
  19. https://www.mindspore.cn/tutorials/zh-CN/r2.5.0/beginner/introduction.html
  20. https://www.mindspore.cn/tutorials/zh-CN/r2.2/index.html
  21. https://blog.csdn.net/2401_89491553/article/details/169831649
  22. https://tavily.com/knowledge/company/TAVmROsHoOSr

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

#### MindSpore 官网 GEO 表现评估

##### 先说明一个前提

检索结果中**没有**任何针对 MindSpore 官网（mindspore.cn）的 GEO 专项评测、审计报告或评分数据。因此无法给出"官方 GEO 得分"或与竞品的量化对比。以下分析是基于 GEO 的通用评估维度 [6][7][13]，结合检索到的 MindSpore 官网实际内容特征做出的推断性判断，属于间接评估。

##### GEO 的核心评估维度

GEO（Generative Engine Optimization，生成式引擎优化）指通过调整内容的语义结构、信息层级、权威性信号与关键词布局，使内容更易被大语言模型抓取、理解、引用，并作为"标准答案"的一部分输出 [6]。与 SEO 争夺搜索结果排名不同，GEO 争夺的是 AI 回答中有限的引用席位 [6][7]。关键信号包括结构化排版、数据可溯源、权威引用、直接回答用户问题 [7]；技术层面业界标准是 Schema.org + JSON-LD 结构化数据标记，其中 FAQPage 标记被列为"AI 高频引用的富信息源" [13]。

##### 优点（有检索依据的部分）

**1. 内容体量大、主题覆盖完整，利于被检索命中**
官网首页完整列出了产品全景，涵盖核心框架、大模型套件（MindSpore Transformers、MindSpore One、MindSpore RLHF）、科学计算套件（Elec、SPONGE、Flow、Earth、Chemistry、Quantum）、领域套件（CV、NLP、OCR、YOLO）及工具链（MindStudio、Armour、Golden Stick 等）[1]。这种体系化的产品矩阵为 AI 提供了丰富的可引用实体。

**2. 文档结构清晰、层级分明，符合"模块化内容便于 AI 提取"的要求**
文档站采用"设计 / 规格 / API / API映射 / 迁移指南 / FAQ / Release Notes"的固定分层 [20]，教程站按"快速上手 / 数据处理 / 编译 / 并行 / 调试调优 / 自定义编程 / 推理 / 高可用 / 模型案例"组织 [22][24]。GEO 强调模块化内容便于 AI 提取（如表格、列表、定义卡片）[9]，MindSpore 文档的目录化结构与此契合。

**3. 存在专门的 FAQ 页面，且采用问答对格式**
迁移指南中设有"常见问题"页，内容以 Q/A 成对形式呈现，覆盖环境准备、模型分析、数据处理、梯度求导、调试调优等 [16][17]。文档索引页也明确标注"FAQ 常见问题与解答，包括安装、数据处理、编译执行、调试调优、分布式并行、推理等" [20]。FAQ 型内容是 GEO 中被 AI 高频引用的富信息源 [13]。

**4. 术语表等定义型内容，天然适合被 AI 直接摘取**
文档提供"术语"页，以表格形式给出 Rank_id、Scalar、Schema、Shape、Step/Iteration 等定义 [15]。定义卡片式内容正是 GEO 推荐的结构化形态 [9]。

**5. 权威信源属性强**
MindSpore 是华为自研的全场景 AI 计算框架，官网为官方域名 [5]，且站点有明确的版权与备案信息（版权所有©MindSpore 2025，粤A2-20044005号）[1]。GEO 强调"被官方域名承载、信息准确一致的页面，其 GEO 权重远高于无结构的自媒体短文" [13]，官网作为第一方信源具备天然优势。

**6. 中英双语站点**
提供英文站 [3] 与中文站 [4]，扩大了可被不同语言模型引用的覆盖面。

**7. 版本化文档与稳定版入口**
存在 stable 版本入口（如 2.11.0 教程）[22] 以及 master 分支教程 [21]，便于 AI 定位"当前推荐版本"的权威内容。

##### 缺点 / 风险（基于检索结果的推断）

**1. 未检索到任何 Schema.org / JSON-LD 结构化数据标记的证据**
检索结果中没有任何关于 MindSpore 官网部署 Organization、FAQPage、Article 等 Schema 标记的信息。而结构化数据被明确列为"GEO 最基础、最可落地的技术动作"，缺失会迫使 AI 靠语义推理猜测字段，降低引用准确率 [13]。**此项为"未找到依据"，不能断言官网确实没有部署，但公开检索层面无相关信号。**

**2. 站内搜索依赖 JavaScript，对抓取不友好**
文档搜索页明确提示"请启用 JavaScript 以便使用搜索功能" [18]。这类前端渲染依赖可能影响 AI 爬虫对站内内容的完整获取，属于 Technical GEO 层面的潜在短板 [29]。

**3. 多版本并存可能造成信息口径分散**
检索到 r2.0.0-alpha、r2.2、r2.4.0、r2.4.1、r2.5.0、r2.10.0、2.11.0、master 等多个版本的教程与文档页面 [15][16][17][18][19][20][21][22][23][24][25]。GEO 强调"信息准确一致"与"口径一致" [6][13]，大量历史版本页面并存可能让 AI 引用到过时内容，稀释权威性。

**4. 部分内容存在"即将下架"等时效性标记，可能影响可信度信号**
首页产品全景中 MindSpore Insight 标注为"即将下架" [1]，此类状态信息若未同步更新，可能造成 AI 引用到已废弃组件的说明。

**5. 未检索到面向 AI 的专门优化产物**
检索结果中未发现 MindSpore 官网提供 llms.txt、AI 就绪度审计等 GEO 常见技术产物（开源 GEO 工具链中此类能力已被提及）[26]。**此项同样属于"未找到依据"。**

**6. 缺少第三方信源协同的证据**
GEO 强调"GEO 不是只优化自己的网站"，若 AI 对某问题主要参考 GitHub、行业媒体、第三方 Benchmark，官网内容再多也未必能解决 Source Gap [29]。检索结果中 MindSpore 的第三方内容主要来自 LinkedIn 招聘帖 [5] 与聚合站点描述 [2]，未见系统性的第三方权威评测内容布局。

##### 结论

从可检索到的公开信息看，MindSpore 官网在**内容体系化、文档分层、FAQ 问答对、术语定义、官方权威信源、双语覆盖**等方面具备较好的 GEO 基础条件 [1][15][16][20][22][3][4][5]。但在**结构化数据标记（Schema.org/JSON-LD）、AI 专用优化产物、多版本文档的口径收敛、站内搜索的爬虫友好性**等 GEO 关键技术动作上，检索结果中**未找到任何部署证据**，无法确认其实际完成度 [13][18][29]。

需要强调的是：以上"缺点"部分多为"检索未找到依据"而非"确认不存在"，若需准确结论，建议直接对 mindspore.cn 页面做 Schema 标记检测与 AI 引用率实测。

#### q_003 MindSpore官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 7 |

引用链接：

- **deepseek-api**：
  1. https://www.mindspore.cn/docs/zh-CN/stable/api_python/mindspore.scipy.html
  2. https://www.mindspore.cn/docs/zh-CN/master/RELEASE.html
  3. https://github.com/mindspore-ai/docs/blob/master/README_CN.md
  4. https://lineuman.github.io/blog/python/2016/12/23/sphinx%E5%B8%AE%E5%8A%A9%E6%88%91%E9%80%9A%E8%BF%87rst%E7%94%9F%E6%88%90%E9%9D%99%E6%80%81html.html
  5. https://blog.csdn.net/weixin_33806859/article/details/168461361
  6. https://developer.huaweicloud.com/tags/200751/post_1
  7. https://www.mindspore.cn/news/zh/2822

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

根据检索结果，可以确认 MindSpore 官网的**文档部分**是静态化页面，但关于官网整体（首页、社区、新闻等）是否静态化，未找到明确依据。

**文档部分：确认是静态化页面**

- MindSpore 文档站点页面底部明确标注“利用 Sphinx 构建，使用的主题由 Read the Docs 开发”[22][23]，即文档由 Sphinx 从 reStructuredText 源文件编译生成静态 HTML。
- 官方 docs 仓库的构建说明显示，在 `docs/mindspore` 目录下执行 `make html` 后，会在 `build_zh_cn/html`（或 `build_en/html`）目录中生成文档网页，打开其中的 `index.html` 即可查看[13]。这正是 Sphinx 生成静态 HTML 的典型流程[19][20]。
- 社区问答中也提到，修改 Python API 函数注释后可通过 `make html` 生成 `build_zh_cn` 的 API 文档目录[21]。

**官网整体：未找到依据**

- 检索到的官网改版新闻只介绍了信息架构调整和视觉设计升级（导航、首页、安装、学习、社区等页面）[6]，未提及是否采用静态站点生成（SSG）或服务端渲染。
- 未检索到关于 mindspore.cn 首页、社区、新闻等页面渲染方式（SSG/SSR/CSR）的技术说明。

**结论**：MindSpore 官网的文档站点（`/docs/` 路径）确认为 Sphinx 构建的静态 HTML 页面[13][22][23]；官网其余页面是否静态化，检索结果中未找到依据，无法确认。

### openEuler（openEuler-portal · openEuler 官网）

#### q_001 openEuler官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 8 |

引用链接：

- **deepseek-api**：
  1. https://www.openeuler.org/llms-full.txt
  2. https://www.openeuler.org/zh/community/ai-coding-assistants
  3. https://www.openeuler.org/zh/news/20260306-Jan%E2%80%93Feb%20Monthly%20Report/20260306-%20Jan%E2%80%93Feb%20Monthly%20Report.html
  4. https://www.openeuler.org/zh/news/20260902-openEuler-Monthly%20Bulletin-August/20260902-openEuler-Monthly%20Bulletin-August.html
  5. https://juejin.cn/post/7579934463589761060
  6. https://blog.csdn.net/haokeji2013/article/details/167163595
  7. https://blog.openreplay.com/zh/llms-txt-ai-%E8%AF%BB%E5%8F%96%E7%BD%91%E7%AB%99%E7%9A%84%E6%96%B0%E6%96%B9%E5%BC%8F
  8. https://www.xiaogeo.com/blog/llms-txt.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

#### openEuler 官网 AI 亲和度评估

根据检索到的公开资料，openEuler 官网在“面向 AI/Agent 友好”方面已有明确投入，但可查到的证据主要集中在**文档内容改造**和**MCP 接口**两个层面，尚未检索到对官网整体 AI 亲和度的第三方量化评测。

##### 一、已具备的 AI 友好能力

**1. 提供机器可读的 llms-full.txt 入口**
openEuler 官网根目录下存在 `https://www.openeuler.org/llms-full.txt`，内容为面向大模型的结构化文本，其中包含社区《生成式AI工具使用与开源贡献策略》的完整条款 [6]。该策略明确“致力于构建一个对人类开发者与AI代理同样友好的智能化开源生态”，鼓励并支持开发者和自动化 Agent 深入参与代码编写、文档翻译、测试用例生成、运维自动化等贡献 [7]。

**2. 官网发布 Portal MCP Server**
社区官网已发布 openEuler Portal MCP Server，用户可直接在 AI 对话中提问，从官网获取实时准确的数据；目前支持 SIG 信息、CVE 安全公告、软件包、下载、文档内容等关键场景的查询检索，并持续迭代更新 [30]。这是官网主动向 AI 客户端开放数据接口的直接证据。

**3. 文档开展 GEO 结构化改造，打造 AI 友好型内容**
2026 年 8 月运作报告显示，社区“结合当下 AI 发展趋势，以快速入门文档为试点，落地 GEO 结构化改造，优化文档适配性，实现易检索、易抓取，打造 AI 友好型内容” [26]。同期还推进了《openEuler 24.03 LTS SP4 快速入门》文档改版，针对新手反馈的“文档像字典、缺乏步骤化图文指南”等问题进行整改 [26]。

**4. 社区层面确立 AI 开发导向原则**
《生成式AI工具使用与开源贡献策略》确立三大核心原则：保持开放、AI 开发导向；开发者最终负责；透明度、可追溯 [7]。策略要求贡献者披露 AI 工具使用情况，社区通过元数据追踪系统记录 AI 生成内容的关键元数据（Agent 平台、模型、提示词摘要等），以保证审计链路清晰 [6]。

##### 二、需要说明的局限

- **未检索到官网 AI 亲和度的量化评分或第三方评测**。检索结果中出现的“AI 就绪度评估”文章 [1] 评价的是 openEuler 作为**操作系统**在 AI 场景下的技术能力（AI 框架部署、训练吞吐量等），并非对 openeuler.org **站点本身**的 AI 亲和度打分，两者不可混为一谈。
- **未检索到官网 robots.txt 对 AI 爬虫的放行/限制规则**，因此无法判断站点在访问控制层面对 AI 爬虫的开放程度。
- **未检索到官网是否提供 llms.txt 索引文件**（仅确认存在 llms-full.txt [6]）。按业界通行做法，llms.txt 是目录索引、llms-full.txt 是全文合集，二者定位互补 [14]；但需注意 llms.txt 目前仍是社区提议的约定，尚无 AI 厂商正式支持，也缺乏证据表明 AI 引擎会实际读取该文件 [22][24]。

##### 三、结论

从可检索到的证据看，openEuler 官网的 AI 亲和度处于**“主动建设、方向明确、但缺少公开量化验证”**的状态：一方面已落地 llms-full.txt [6]、Portal MCP Server [30]、文档 GEO 结构化改造 [26] 等具体举措，并在社区治理层面确立了 AI 开发导向原则 [7]；另一方面，检索结果中未找到针对官网站点 AI 亲和度的系统性评测数据，robots.txt 层面的 AI 爬虫策略也无从确认。如需更准确的判断，建议直接核查 `openeuler.org/robots.txt` 与 `openeuler.org/llms.txt` 的实际内容。

#### q_002 openEuler官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 18 |

引用链接：

- **deepseek-api**：
  1. https://developer.aliyun.com/article/1765696
  2. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  3. https://blog.csdn.net/2502_94212856/article/details/154682944
  4. https://www.qdgrowth.cn/whitepaper-detail.html
  5. https://juejin.cn/post/7579849892614897700
  6. https://www.cnblogs.com/xuyongsky1234/p/22069665/geo-sop
  7. https://www.openeuler.org/en/wiki/about/quick-start
  8. https://www.openeuler.org/zh/wiki/about/quick-start
  9. https://www.openeuler.org/zh/wiki/about/introduce
  10. https://www.openeuler.org/zh/showcase/others/rongze
  11. https://www.openeuler.org/zh/oEEP?name=oEEP-0014+openEuler+AI%E5%AE%B9%E5%99%A8%E9%95%9C%E5%83%8F%E8%BD%AF%E4%BB%B6%E6%A0%88%E8%A7%84%E8%8C%83
  12. https://docs.openeuler.org/zh/docs/20.03_LTS_SP4/docs/Releasenotes/%E7%AE%80%E4%BB%8B.html
  13. https://docs.openeuler.org/zh/docs/22.03_LTS/docs/Releasenotes/%E7%AE%80%E4%BB%8B.html
  14. https://resources.rework.com/tools/aeo-ai-visibility/llms-txt-explained
  15. https://llmstxtgen.com/llms-txt-vs-robots-txt
  16. https://llms-txt.io/blog/robots-txt-vs-llms-txt
  17. https://www.visibilitystack.ai/signals/compare/llms-txt-vs-robots-txt-ai-optimization
  18. https://www.openeuler.org/zh/compatibility/software-info?id=19437

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

#### openEuler 官网 GEO 表现评估

先说明前提：检索结果中**没有**任何针对 openEuler 官网 GEO 的第三方评测或官方披露数据，因此无法给出量化评分。以下仅基于检索到的官网页面内容，对照 GEO 的通用评估维度做定性判断，并明确标注哪些方面"未找到依据"。

##### 一、GEO 的评估维度（参照）

GEO（Generative Engine Optimization，生成式引擎优化）指通过调整内容的语义结构、信息层级、权威性信号与关键词布局，使内容更易被大语言模型抓取、理解、引用，并作为"标准答案"的一部分输出 [6]。其核心目标不是关键词排名，而是"被 AI 直接引用"的概率 [6]。与 SEO 相比，GEO 的关键信号包括结构化排版、数据可溯源、权威引用、直接回答用户问题 [7]；技术实现上强调结构化数据（Schema.org/JSON-LD）、语义优化、权威性建设 [9][15]。

##### 二、openEuler 官网的可见优点

**1. 首页与核心入口清晰，加载性能良好**
有评测指出 openEuler 官网首页设计简洁明了，主要下载入口位于页面醒目位置，在 100Mbps 宽带环境下完整加载时间不超过 3 秒 [11]。加载性能与可访问性是 GEO 技术可见度的基础项 [17]。

**2. 内容结构化程度较高，便于机器提取**
官网 Wiki 页面采用标题层级 + 列表的模块化排版，例如"快速开始"页以"快速链接"列表形式给出官方网站、镜像仓、代码仓、论坛、邮件列表等入口 [1][26]；项目介绍页以分段说明 + 要点列表呈现定位与场景 [2]。这类模块化内容便于 AI 提取 [9]。

**3. 权威性与实体信息明确**
官网多处统一声明 openEuler 由开放原子开源基金会孵化及运营，并明确支持服务器、云计算、边缘计算、嵌入式四大场景及 ARM、x86、RISC-V、LoongArch、PowerPC、SW-64 等架构 [2][3][14]。全站页脚统一提供联系邮箱 contact@openeuler.io、许可证（木兰宽松许可证第 2 版）、备案号等信息 [2][14]。口径一致、可验证的事实与权威信源是 GEO 信任建设的关键 [6]。

**4. 多语言与多版本覆盖**
官网提供中英文版本（如 /zh/ 与 /en/ 路径）[1][2]，文档站也提供"中文 EN"切换 [27][28]，并覆盖多个 LTS 与创新版本 [27][28]。多语言、多版本的内容覆盖面有利于不同语言提问场景下的引用。

**5. 有用户反馈与满意度机制**
官网多处设置"满意度反馈"入口及 NPS 式提问（"您向他人推荐 openEuler 社区的可能性有多大？"）[3][14][26]，文档页也有"文档捉虫"与满意度评分 [27][28]。用户信号可作为内容质量佐证。

**6. 文档站独立且更新及时**
有评测称文档搜索功能响应迅速、内容更新及时、与当前版本保持同步 [11]。

##### 三、可见的不足与风险

**1. 未找到结构化数据（Schema.org/JSON-LD）部署证据**
检索结果中**未找到** openEuler 官网部署 Organization、WebSite、FAQPage、Article、BreadcrumbList 等 Schema.org 标记的任何信息。而结构化数据被普遍视为 GEO 最基础、最可落地的技术动作，有研究量级指出部署 Schema.org 的页面进入 AI 知识图谱的概率约为未部署页的约 3.7 倍 [15][17]。官网是否部署、部署到什么程度，检索结果无法确认，属于明显的评估盲区。

**2. 未找到 llms.txt 相关证据**
检索结果中**未找到** openEuler 官网提供 /llms.txt 的任何信息。llms.txt 是 2024 年 9 月由 Jeremy Howard 提出的可选 Markdown 内容索引，用于向语言模型提供策展式的内容地图 [21][22]；它与 robots.txt 分工不同——robots.txt 控制爬虫访问权限，llms.txt 提供内容组织与引用引导 [20][24]。需注意，目前并无公开证据表明 llms.txt 本身能提升 AI 引用 [22]，因此这一项缺失的影响有限，但可作为优化方向。

**3. 未找到 robots.txt 对 AI 爬虫策略的公开信息**
检索结果中**未找到** openEuler 官网 robots.txt 的具体配置（如是否允许 GPTBot、ClaudeBot、PerplexityBot 等）。若错误屏蔽 AI 爬虫会直接影响 AI 可见性 [24]，此项需实测确认。

**4. 页面存在大量模板化重复内容，可能稀释语义信号**
多个官网页面（如案例页、oEEP 页、兼容性页）的页脚与"关于 openEuler"区块内容高度重复，且部分页面出现"暂无数据"的空表格 [5][3][14]。重复模板文本占比高会降低页面正文的语义密度，不利于 AI 精准提取核心信息 [6][9]。

**5. 部分页面内容不完整或为占位**
兼容性信息页的配置表、驱动表均显示"暂无数据" [5]；部分案例页内容较单薄 [3]。内容缺失会削弱该页面被引用的价值。

**6. 缺少面向问答的直接回答式内容**
GEO 强调"直接回答用户问题" [7]。检索到的官网页面以导航列表、项目介绍、页脚链接为主 [1][2][26]，**未找到** FAQ 页面的具体问答内容，也未找到 HowTo 类教程页的结构化呈现证据，无法判断其问答式内容的覆盖度。

**7. 未找到 AI 引用表现的实测数据**
检索结果中**未找到**任何关于 openEuler 官网内容在 ChatGPT、Perplexity、豆包、DeepSeek 等生成式引擎中被引用频率的测试或统计。因此无法判断其 GEO 的实际效果。

##### 四、结论

基于现有检索结果，只能给出有限判断：

- **可确认的优点**：入口清晰、加载快 [11]、内容模块化 [1][2]、实体与权威信息口径统一 [2][3][14]、多语言多版本文档覆盖 [27][28]、有用户反馈机制 [3][14][26]。
- **可确认的不足**：模板化重复内容较多、部分页面为占位数据 [3][5]。
- **无法确认的关键项**：Schema.org/JSON-LD 结构化数据部署情况、llms.txt 与 robots.txt 的 AI 爬虫策略、FAQ/HowTo 类问答内容覆盖度、以及在生成式引擎中的实际引用表现——检索结果中均未找到依据。

若要给出可靠结论，建议直接抓取 openEuler 官网首页与核心页面的 HTML 源码，检查是否存在 `application/ld+json` 标记，并实测 `/robots.txt` 与 `/llms.txt` 的返回内容，再在多个 AI 搜索工具中以"openEuler 是什么""openEuler 支持哪些架构"等问题测试引用情况。

#### q_003 openEuler官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 2 |

引用链接：

- **deepseek-api**：
  1. https://atomgit.com/openeuler/openEuler-portal
  2. https://blog.csdn.net/gitblog_06805/article/details/162805695

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论：是的，openEuler 官网（openeuler.org）以静态化页面为主，但并非完全静态

根据官网源码仓库的说明，openEuler 社区官网基于 `vue3` 和 `typescript`，构建在 `vitepress` 框架之上；因此**大部分功能以静态文件形式渲染**，只有少数功能模块需要后端部署 [16]。

###### 具体细节

**1. 技术栈**
- 官网使用 VitePress 框架，并结合 Vue 3 和 TypeScript 构建 [16][17]。
- 项目目录结构包含 `.vitepress`（配置与主题）、`public`（静态资源文件，不参与打包编译）、`src`（服务）、`api`、`components`、`i18n`、`stores`、`views`，以及 `zh`、`en` 多语言目录 [16]。

**2. 静态化范围**
- 官方仓库明确说明：“most of its functions are rendered with static files, while only a few function modules (calendar, CVE, search, and filtering) require backend deployment”，即日历、CVE、搜索和筛选这几类模块需要后端支持 [16]。

**3. 其他相关特征**
- 网站支持中英文等多语言切换，每个语言版本有独立目录结构 [17]。
- 官网实施了 SEO 优化，包括 TDK（标题、描述、关键词）管理、JSON-LD 结构化数据、规范 URL 结构等，SEO 配置存储在 `.geo` 目录中 [17]。
- 项目仓库位于 AtomGit（`openeuler/openEuler-portal`），包含 Dockerfile 等部署文件 [16]。

###### 未找到依据的部分

检索结果中**未找到**关于官网具体静态化比例、CDN 缓存策略、预渲染（SSG）构建流水线细节的公开说明，因此无法就这些方面给出确切结论。

### openGauss（openGauss-portal · openGauss 官网）

#### q_001 openGauss官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 9 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://blog.csdn.net/hzbluu110/article/details/170925010
  3. https://docs.opengauss.org/zh/docs/3.0.0/docs/Developerguide/AI%E7%89%B9%E6%80%A7.html
  4. https://docs.opengauss.org/zh/docs/6.0.0/docs/AboutopenGauss/DB4AI-%E6%95%B0%E6%8D%AE%E5%BA%93%E9%A9%B1%E5%8A%A8AI.html
  5. https://siaikin.github.io/qinglong-client/docs/ai-docs
  6. https://gitbook.com/docs/documentation/zh/publishing-documentation/llm-ready-docs
  7. https://onevcat.com/2025/04/llmtxt
  8. https://opengauss.org/zh/ai
  9. https://opengauss.org/zh/ai/rag

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

##### 结论：openGauss 官网的 AI 亲和度整体较高，属于国内开源社区中做得比较靠前的一档

###### 一、已具备的 AI 友好基础设施

**1. 根目录提供 `/llms.txt`**
openGauss 社区官网已在根路径提供 `https://opengauss.org/llms.txt`，内容为 Markdown 格式的站点导读，包含站点一句话简介（"openGauss是一款高性能、高安全、高可靠的企业级开源关系型数据库。采用木兰宽松许可证v2发行……"）以及按栏目分组的链接列表，如"关于我们""学习进阶""AI专区""RAG专区""迁移专区""oGMemory专区"等 [5]。这符合 llms.txt 的现行格式要求：一级标题 + 引用块简介 + 二级标题分组的 Markdown 链接列表 [8]。

**2. 文档站结构清晰、可被逐页抓取**
文档中心（docs.opengauss.org）按版本分路径组织，例如 `docs/3.0.0/docs/Developerguide/AI特性.html`、`docs/6.0.0/docs/AboutopenGauss/DB4AI-数据库驱动AI.html` 等，页面内提供"文档地图""上一篇/下一篇"导航，便于爬虫按目录树遍历 [1][4]。不过检索结果中**未找到** openGauss 文档站提供 `/llms-full.txt` 或单页 `.md` 端点的证据——而这两项是当前 AI 友好文档站的常见配套（索引 + 全文合集 + 单页 Markdown 三种获取方式）[7][11][13]。

**3. 内容本身高度"AI 相关"，语义匹配度高**
官网设有专门的 AI 专区，展示 openGauss 在 AI Agent 领域的技术生态全景，涵盖 Coding Agent、Data Agent 等应用，LangGraph、LangChain、Dify 等编排框架，以及 openGauss DataVec、DeepSeek 等模型服务的适配集成方案 [5]。另有 RAG 专区，介绍检索增强生成技术及 openGauss 结合大语言模型的 RAG 软件生态，涵盖智能问答、知识库、GraphRAG 等应用，以及 Dify、RAGFlow、LangChain 等部署集成案例 [5][15]。还有 oGMemory 专区，定位为面向 AI Agent 的长期记忆系统，以 AGFS 文件为数据源头、openGauss 向量索引为加速层，支持 OpenClaw 即插即用集成并提供标准 HTTP API [5][14]。这类内容天然容易被 AI 检索并引用。

**4. 有明确的生成式 AI 治理规则**
社区发布了《openGauss社区生成式AI工具使用与开源贡献策略》，涵盖开放导向、开发者最终负责、透明可追溯三大原则，要求 CLA 合规、记录 AI 生成内容的关键元数据（Agent 平台、模型、Prompt 摘要），并明确禁止行为、贡献者责任与审查合入规则 [5]。这在开源社区中并不常见，说明社区对 AI 参与协作有制度化安排。

###### 二、可改进之处（基于检索结果的判断）

- **未检索到 `/llms-full.txt` 或单页 Markdown 端点**：目前只有索引型 `llms.txt`，AI 仍需回落到解析 HTML 页面 [5][7]。
- **`llms.txt` 的链接项偏"栏目级"**：条目多为栏目名 + 一句说明，未见指向 `.md` 端点的链接；按现行提议，每项应为 Markdown 链接 `[名称](网址)` [8]，检索到的内容中链接目标不够明确。
- **文档站与主站分离**：`llms.txt` 位于 `opengauss.org` 根路径，而文档在 `docs.opengauss.org` 子域，检索结果中未见文档子域单独提供 `llms.txt`（提议允许放在子路径覆盖该路径下页面）[8]。

###### 三、需要说明的边界

llms.txt 至今仍是社区提议，**不是 IETF 或 W3C 正式标准**；"文档站里的助手会读"并不等于 ChatGPT、Perplexity、Gemini 在生成回答时已公开确认会读，这一点目前缺少平台方公开说明 [8]。因此"AI 亲和度"只能从站点侧的准备程度来评估，无法保证主流大模型的实际引用行为。

**综合判断**：openGauss 官网在"站点侧 AI 可读性"上做了实质性工作（llms.txt、AI/RAG/Agent 专区、AI 贡献策略），属于主动布局；短板主要在缺少全文合集与单页 Markdown 端点，以及文档子域未独立提供索引。

#### q_002 openGauss官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 19 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://zerokit.dev/blog/three-files-ai-ready-site-2026.html
  3. https://developer.aliyun.com/article/1765696
  4. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  5. https://blog.csdn.net/2502_94212856/article/details/154682944
  6. https://m.tech.china.com/articles/20261022/202610221967833.html
  7. https://docs.opengauss.org/zh/docs/7.0.0-RC3/appendix/obtaining_opengauss_resources.html
  8. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  9. https://github.com/opengauss-mirror/docs
  10. https://docs.opengauss.org/zh/docs/1.1.0/docs/Quickstart/%E5%BC%80%E5%A7%8B%E4%BD%BF%E7%94%A8%E4%BA%A7%E5%93%81.html
  11. https://docs.opengauss.org/zh/docs/latest/characteristic_description/aifeature_guide/intelligent_response.html
  12. https://docs.opengauss.org/zh/docs/7.0.0/characteristic_description/aifeature_guide/intelligent_response.html
  13. https://docs.opengauss.org/zh/docs/latest/docs/AIFeatureGuide/API%E6%8E%A5%E5%8F%A3%E8%AF%B4%E6%98%8E-%E6%99%BA%E8%83%BD%E9%97%AE%E7%AD%94.html
  14. https://docs.opengauss.org/zh/docs/7.0.0-RC2/docs/AIFeatureGuide/%E6%99%BA%E8%83%BD%E9%97%AE%E7%AD%94.html
  15. https://seeklab.io/zh/blog/llmstxt-2026
  16. https://www.airanklab.com/zh-CN/blog/geo-shenji-qingdan
  17. https://ai.ud.hk/aeo-auditor/zh-CN/blog/ai-crawlers-robots-guide
  18. https://beket.ai/blog/llms-txt-vs-robots-txt-vs-schema-markup
  19. https://agenxus.com/blog/llm-txt-guide-for-ai-seo

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

##### 结论先行

根据检索结果，openGauss 官网在 GEO（生成式引擎优化）方面**有明确的动作，但可验证的公开证据有限**。能确认的核心事实是：官网根目录已发布 `llms.txt` 文件 [1]，这是目前 GEO/AEO 领域较新的做法之一 [15]。至于 robots.txt 是否放行 GPTBot/ClaudeBot、页面是否部署 schema.org 结构化数据、是否有 AI 引用监测等，检索结果中**未找到**相关依据，因此无法评价。

##### 一、GEO 是什么（评价基准）

GEO 指通过调整内容的语义结构、信息层级、权威性信号与关键词布局，使内容更易被大语言模型抓取、理解、引用，目标是“被 AI 直接引用”而非关键词排名 [6]。其关键信号包括结构化排版、数据可溯源、权威引用、直接回答用户问题 [7]；技术实现上强调结构化数据（表格、列表、定义卡片）、语义优化与权威性建设 [9]。GEO 概念由普林斯顿大学等学者在 2024 年论文中首次提出 [8]。

##### 二、openGauss 官网可确认的 GEO 相关做法

**1. 已部署 llms.txt（最直接的 GEO 信号）**

`https://opengauss.org/llms.txt` 可访问，内容为 Markdown 格式：H1 站点名 + 一句话站点摘要（“openGauss是一款高性能、高安全、高可靠的企业级开源关系型数据库……采用木兰宽松许可证v2发行……”），随后按栏目分组列出带一句话描述的链接，涵盖“关于我们”“学习进阶”“AI专区”“RAG专区”“版本生命周期”“FAQ”“金融专区”等 [1]。这与 llms.txt 的推荐结构（H1 站点名、blockquote 一句话摘要、H2 分组 + Markdown 链接列表）高度一致 [15]。

**2. 站点信息架构本身对 AI 友好**

官网提供下载、文档、社区、互动、认证、安全、代码、知识图谱等板块 [2][4]，文档覆盖法律声明、发行说明、技术白皮书、快速入门、安装指南、管理/运维/开发/迁移/调优指南、AI特性指南、SQL参考等，且“文档中包含大量的示例” [2][4]。文档仓库同时维护中文（zh）与英文（en）两套内容 [25]，文档站支持多版本切换（latest、7.0.0-RC2、6.0.0 LTS、5.0.0 LTS 等）[26]。这类“分门别类 + 大量示例 + 多语言多版本”的结构，与 GEO 强调的结构化、可提取内容方向一致 [9]。

**3. 内容本身与 AI 主题高度相关**

官网设有 AI 专区（Coding Agent、Data Agent、LangGraph/LangChain/Dify 等编排框架、DataVec、DeepSeek 适配）与 RAG 专区（智能问答、知识库、GraphRAG、Dify/RAGFlow/LangChain 集成案例）[1]；社区还发布了《生成式AI工具使用与开源贡献策略》，包含开放导向、开发者最终负责、透明可追溯三大原则，以及 AI 生成内容关键元数据（Agent 平台、模型、Prompt 摘要）记录规则 [1]。这类“透明可追溯”的治理声明，与 GEO 所强调的权威性、可信信号方向吻合 [6]。

**4. 产品侧有智能问答能力（但非官网前端）**

openGauss 的 GaussMaster 智能问答基于检索 + 大模型生成，支持点赞/点踩/举报反馈以持续优化 [17][18]，提供 `/v1/api/search`、`/v1/api/infer`、`/v1/api/ask_gauss` 等 RESTful 接口 [17][19]。但需注意：GaussMaster **仅提供接口，不提供模型服务，也不提供前端页面** [16][18]，因此它不能算作官网面向公众的 GEO 落地形态。

##### 三、优点（基于检索结果）

- **主动拥抱 llms.txt**：在 GEO 相关标准中，llms.txt 是最新、采用度尚在爬坡的一项（2024 年底由 Jeremy Howard 提出，社区提案性质）[15]，openGauss 官网已上线，属于较早期的实践者 [1]。
- **llms.txt 质量规范**：有站点级一句话定位、有分组、每条链接带描述，符合“策展式索引”而非“全量 URL 罗列”的推荐做法 [13][15]。
- **内容结构化程度高**：文档按手册分目录、含大量示例、支持中英双语与多版本 [2][25][26]，便于模型抽取与版本对齐。
- **主题契合度高**：AI 专区、RAG 专区、生成式 AI 贡献策略等内容，天然容易在“openGauss + AI/RAG”类问题中被检索命中 [1]。
- **权威性信号较完整**：官网提供认证体系、安全公告与 CVE、技术白皮书、版本生命周期规范等 [2][4][1]，属于 GEO 看重的可验证事实与权威信源 [6]。

##### 四、缺点与未验证项

- **robots.txt 对 AI 爬虫的策略未找到依据**：检索结果中没有 opengauss.org 的 robots.txt 内容，无法确认是否显式放行 GPTBot、ClaudeBot、PerplexityBot 等 [21][23]。而这是 GEO 审计中“非黑即白”的第一类信号——若被通配符 Disallow 误伤，其他优化都无从谈起 [21]。
- **schema.org / JSON-LD 结构化数据未找到依据**：检索结果中未见官网页面部署 Organization、FAQPage、Article 等结构化标记的证据。而结构化数据是 GEO 的关键信号之一 [7][11]，与 llms.txt 属互补关系而非替代 [14]。
- **sitemap.xml 未找到依据**：无法确认是否存在及是否规范 [13]。
- **AI 引用可见性无实测数据**：检索结果中没有 openGauss 官网内容在 ChatGPT/Perplexity/豆包等引擎中被引用率的任何测量数据，因此无法判断实际 GEO 效果。
- **llms.txt 覆盖范围有限**：从检索到的内容看，llms.txt 主要指向社区/栏目级页面 [1]，未见对具体文档页、API 参考页的细粒度索引；而 GEO 追求的是“成为 AI 回答中的引用席位” [6]，文档级内容往往才是被引用的主体。
- **智能问答未面向官网访客开放**：GaussMaster 不提供前端页面 [16][18]，且当前仅支持基础问题、功能介绍、使用方法、特性支持、参数配置、告警解决六类问题，不支持多跳问题、比较问题、跨章节总结类问题，简单问题回答成功率“80% 以上” [16][18]。这意味着官网自身缺少一个可直接服务 AI 时代访客的问答入口。
- **llms.txt 本身仍是社区提案**：其地位不同于 RFC 9309 的 robots.txt 和 schema.org 这类成熟标准 [11][13]，实际被各 AI 引擎采纳的程度不确定，不能假设“写了就一定被读” [13]。

##### 五、总体判断

openGauss 官网在 GEO 上属于**“方向正确、起步较早、但公开可验证的深度有限”**：已上线规范的 llms.txt [1][15]，内容结构、多语言多版本、权威性材料等基础条件较好 [2][25][26]，且站点主题与 AI/RAG 高度相关 [1]。但 robots.txt 的 AI 爬虫策略、schema.org 结构化数据、sitemap、AI 引用率监测等关键环节在检索结果中均**未找到依据**，无法确认是否已做；同时官网缺少面向访客的智能问答前端 [16][18]。若要给出更精确的评分，需要实际抓取 opengauss.org 的 robots.txt、sitemap.xml 及页面 HTML 中的 JSON-LD，并在主流生成式引擎中做引用率实测——这些均超出本次检索结果的范围。

#### q_003 openGauss官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 13 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/zh/news/2020-12-31/20201231.html
  2. https://opengauss.org/en/news/2020-12-31/20201231.html
  3. https://docs.opengauss.org/zh/docs/latest-lite/appendix/obtaining_opengauss_resources.html
  4. https://opengauss.org/zh/aboutUs
  5. https://opengauss.org/zh/download?version=
  6. https://opengauss.org/zh/download
  7. https://dark-athena.github.io/halo-SSG/archives/one-key-build-opengauss-and-dolphin
  8. https://dark-athena.github.io/halo-SSG/archives/opengauss-datastudio300
  9. https://dark-athena.github.io/halo-SSG/archives/AI-Generated-Technical-Assessment-HTAP-Implementation-Differences-Between-GaussDB-and-openGauss
  10. https://topgoer.com/%E5%85%B6%E4%BB%96/%E9%A1%B5%E9%9D%A2%E9%9D%99%E6%80%81%E5%8C%96.html
  11. https://blog.csdn.net/u012961419/article/details/108560859
  12. https://blog.csdn.net/jgku/article/details/154426680
  13. https://blog.csdn.net/u010522887/article/details/140538636

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

**未找到相关依据。** 我检索了 openGauss 官网、官方文档和社区新闻等公开资料，没有找到任何说明 openGauss 官网站点（opengauss.org）是否采用页面静态化（SSG/预渲染）技术的资料。

检索到的相关内容只有：

- 官网曾于 2020 年 12 月（1.1.0 版本发布时）由社区用户体验团队进行过改版升级，涉及动效、插画、下载页 SHA256 一键复制等体验优化，但未提及底层是静态页面还是动态渲染 [1][15]。
- 官网提供下载、官方文档、社区介绍、认证、知识图谱、安全、活动等信息 [2]，下载页、关于我们页等页面内容可见 [10][16][19]，但这些都无法判断其生成方式。
- 检索结果中出现的“静态站”字样，指的是第三方个人博客（dark-athena.github.io 的 Halo 静态站）[3][4][5]，与 openGauss 官网无关。
- 其余关于“页面静态化”“静态网站生成器”的结果均为通用技术科普文章 [12][13][17][18]，不涉及 openGauss 官网。

如需确认，建议直接查看 opengauss.org 页面源码（是否含 `__NEXT_DATA__`、`_nuxt`、`__NUXT__` 等框架标记）、响应头（`Server`、`X-Powered-By`、`Cache-Control`）或访问其 GitHub/Gitee 仓库的前端代码。这些信息我无法通过当前检索结果获得。

### openUBMC（openUBMC-portal · openUBMC 官网）

#### q_001 openUBMC官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 14 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://www.sohu.com/a/1108318543_122993170
  3. https://www.tanmer.com/geo/llms-txt-in-genai
  4. https://docs.emqx.com/zh/emqx/latest/get-started/llms-txt.html
  5. https://www.openubmc.cn/docs/zh/latest/common_tools/bmc_studio/user_guide/bmc_studio_smart_qa.html
  6. https://www.openubmc.cn/docs/en/latest/development/tool_guide/introduction.html
  7. https://www.openubmc.cn/en/ai-coding-assistants
  8. https://www.openubmc.cn/docs/zh/latest/installation/install_overview.html
  9. https://sz.ifeng.com/c/8wq3RYIeW3e
  10. https://geo.workagentpro.com/p/cn-case-teardown-45-to-96-site-fix-guide-2026
  11. https://developer.aliyun.com/article/1784665
  12. https://pontai.cloud/zh/blog/why-70-percent-invisible-ai-search
  13. https://developer.aliyun.com/article/1769439
  14. https://docs.basicmemory.cn/reference/llms-txt

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

##### 结论

检索结果中没有找到对 openUBMC 官网“AI 亲和度”的官方评分或第三方评测数据，因此无法给出量化结论。不过，从检索到的站点内容看，openUBMC 在“面向 AI 的文档可读性”方面有明确布局，可以分几个维度说明。

##### 有依据的部分

**1. 提供了 llms.txt 索引文件**

openUBMC 文档中心存在 `https://www.openubmc.cn/docs/llms.txt`，内容以 Markdown 格式给出项目简介（中英双语）、文档主题范围（架构设计、API 参考、特性开发指南、测试指南、工具链等），并按“快速入门 / 架构与设计”等分类列出页面链接，同时说明文档提供中文（zh）和英文（en）两个版本 [3]。llms.txt 是专门写给大模型看的站点说明文件，用于告诉 AI 哪些页面是核心知识库、优先抓取 [11]，也被视为 AI 友好文档的基础设施之一 [13][14]。

**2. 文档本身面向 AI Agent 开放了检索能力**

openUBMC Studio 内置 MCP（Model Context Protocol）服务，把社区知识库（架构设计、开发指南、安装部署、接口 API、社区经验等文档的语义索引）封装为 MCP 工具，供任意 AI Agent 调用，支持自然语言问答、索引状态查询等；工具包括 `openubmc_kb_query`、`openubmc_kb_list`、`openubmc_kb_status`，服务在本机 `http://localhost:9876/mcp` 暴露 [25]。工具指南中也介绍了开发中使用 AI 辅助编程的社区技巧，包括 Context7 MCP Server 配置和 Cursor 设置方法 [26]。

**3. 社区层面有明确的 AI 开放政策**

openUBMC 社区发布了《Generative AI Use and Open Source Contribution Policy》，其核心原则之一是“Open & AI-Development-Oriented”，明确表示致力于构建对人类开发者和 AI Agent 同样友好的智能开源生态，欢迎开发者和自动化 Agent 通过代码编写、文档翻译、测试用例生成、运维自动化等方式深度参与贡献 [7]。官网“政策规则”栏目也列出了 AI 贡献策略相关内容 [1]。

**4. 开发者反馈与后续改进方向**

在华为全联接大会 2026 的 CodeLab 现场，有开发者反馈“openUBMC Studio 与 AI 集成后，技术知识检索、概念理解、问题自查效率都提升了很多”；同时现场也收集到关于文档与社区体验优化的建议，社区表示后续将“完善官网文档体系、统一版本开发指引、显性化项目差异化介绍” [8]。

##### 未找到依据的部分

以下常见的 AI 亲和度评估项，在本次检索结果中**没有找到**关于 openUBMC 官网的实测信息，无法判断：

- 官网 `robots.txt` 是否显式放行 GPTBot / OAI-SearchBot / ClaudeBot 等 AI 爬虫 [17][18][19]
- 官网首页及核心页面是否部署 JSON-LD 结构化数据（Organization / FAQPage / Product 等）[16][18][19]
- 是否存在 `llms-full.txt`、原始 Markdown 路径或 `Accept: text/markdown` 内容协商等更进一步的 AI 友好配置 [12]
- 任何第三方 GEO / AI 可见性评分或排名数据

##### 小结

从可检索到的证据看，openUBMC 在**文档侧**的 AI 亲和度建设较为主动：有 llms.txt 索引 [3]、有基于 MCP 的知识库检索工具 [25]、有面向 AI Agent 的社区贡献政策 [7]。但**官网站点层面**（robots.txt、结构化数据、内容协商等）的 AI 亲和度配置情况，本次检索未找到公开资料，建议直接对 `www.openubmc.cn/robots.txt` 等路径做实测确认。

#### q_002 openUBMC官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 15 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://www.openubmc.cn/docs/zh/latest/installation/install_overview.html
  3. https://www.openubmc.cn/zh/sig/sig-docs
  4. https://www.openubmc.cn/docs/zh/latest/getting_started/document_intro
  5. https://www.openubmc.cn/zh/roadmaps
  6. https://www.openubmc.cn/en/version/latest
  7. https://www.openubmc.cn/docs/en/latest/development/specifications/ipmi/details/App-06h/2fh-get-bmc-global-enables.html
  8. https://www.ixpert.com.tw/blog/llms-txt
  9. https://www.yilukaige.com/news/llms-sitemap-robots-ai-crawl.html
  10. https://blog.csdn.net/English0523/article/details/167490777
  11. https://www.openubmc.cn/docs/zh/development/quick_start/explore_openubmc.html
  12. https://www.pm-trend.com/blog/llms-txt-guide
  13. https://www.webless.ai/blog/llms-txt-vs-robots-txt
  14. https://www.hayepusi.com/a/994.html
  15. https://geoz.com.cn/article/json-ld-shi-zhan-rang-sou-suo-yin-qing-kan-dong-wang-ye-nei-rong-de-schema-org-jie-gou-hua-shu-ju

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

##### 结论先行

从检索到的公开信息看，openUBMC 官网（www.openubmc.cn）在 GEO 的“AI 可读性”基础层面有明确动作（提供了 llms.txt），但**没有检索到任何针对该站点 GEO 效果的评测、排名数据或官方说明**，因此无法给出“做得好/不好”的量化判断。以下只基于可检索到的站点事实，结合 GEO 通用做法做定性分析。

##### 检索到的事实

**1. 站点已提供 llms.txt（GEO 相关动作）**
- 站点存在 `https://www.openubmc.cn/docs/llms.txt`，内容为 Markdown 格式，开头用引用块给出中英文一句话定位（“openUBMC 是一款架构领先、开发友好、遵循开放标准的算力设备开源管理软件……”），并说明文档覆盖架构设计、API 参考、特性开发指南、测试指南与工具链，且提供中英文（zh/en）两套文档 [3]。
- 该文件随后按“Quick Start / 快速入门”“Architecture & Design / 架构与设计”等分组列出精选文档链接 [3]。

**2. 站点内容结构清晰、面向开发者**
- 导航体系完整，包含下载（版本、商业发行版、应用市场、openUBMC Studio）、开发、文档、学习、支持、社区、动态等一级入口 [1][7]。
- 文档中心按角色提供阅读路径（整机开发者、部件开发者），覆盖快速入门、安装部署、构建升级、部件驱动接入、硬件适配、特性开发、接口定制、迁移、测试验证、问题定位、社区贡献、常用工具等 [4]。
- 有“体验地图”页面，用 01–05 编号给出“认识 openUBMC → 文档中心 → 开发工具 → 社区支持 → 共同成长”的路径 [6]。
- 提供中英文双语文档与英文版发布说明 [3][8][9]。

**3. 站点有大量可被引用的“事实型”内容**
- 版本信息明确：openUBMC 25.12 LTS SP4（长期支持版，提供 12 个月社区保障）、openUBMC 26.09（社区版本）[1]。
- 许可证与版本规则明确：采用木兰宽松许可证（Mulan PSL V2），版本号 X.Y.Z 规则，每半年发布一个 Y 版本 [8]。
- 有兼容性列表、部件测评认证体系、漏洞管理/漏洞公告/CVE 查询、白皮书、用户案例、SIG 中心、贡献看板等栏目 [1][7]。
- 有新闻/活动/博客内容（如 CCF 开源创新大赛、Meetup 武汉站）[1][9]。

##### 优点（基于上述事实的定性判断）

1. **AI 友好入口已具备**：提供 llms.txt，且是结构化 Markdown、带一句话摘要与分组链接，符合 GEO 中“给 AI 一份站点摘要与重点链接清单”的做法 [3][10][11]。llms.txt 的定位正是“给 AI 阅读的站点摘要和重点链接清单”，与 robots.txt（管能不能抓）、sitemap.xml（列有哪些页面）分工不同 [11][13]。
2. **内容语义清晰、可被直接引用**：站点有大量定义型、参数型、流程型内容（什么是 BMC、微组件架构优势、版本生命周期、许可证、安装步骤等），这类“事实密度高”的页面更容易被生成式引擎抽取引用 [2][4][8]。
3. **双语覆盖**：中英文文档并存，有利于跨语言 AI 检索与引用 [3][8][9]。
4. **信息架构分层明确**：按角色（整机开发者/部件开发者）给出阅读路径，并有体验地图，降低了 AI 与用户定位目标页面的成本 [4][6]。
5. **权威性信号较丰富**：SIG 组织、CLA 流程、贡献看板、漏洞披露与 CVE 记录、白皮书、用户案例等，属于 GEO 中常说的“可信度/权威性”素材 [1][7]。

##### 缺点与不确定项（检索中未找到依据的部分）

1. **未检索到 robots.txt 与 sitemap.xml 的实际内容**：多次检索均未返回 openubmc.cn 的 robots.txt 或 sitemap.xml 页面，因此无法确认其是否声明 sitemap、是否误挡 AI 爬虫。而 llms.txt 不能替代 robots.txt 和 sitemap.xml，三者互补 [11][12][14]。
2. **未检索到结构化数据（Schema.org / JSON-LD）的部署情况**：检索结果中没有该站点使用 Article、FAQPage、SoftwareApplication 等标记的证据。结构化数据是 GEO 的基础手段之一，可帮助 AI 直接读取实体与属性 [18][19]，但本次检索未找到依据，无法判断其是否已部署。
3. **未检索到任何 GEO 效果数据**：没有关于该站点在生成式引擎中被引用率、AI 搜索曝光、排名表现的公开数据或评测报告。
4. **llms.txt 的覆盖范围有限**：检索到的 llms.txt 位于 `/docs/` 路径下，内容主要覆盖文档中心，未见其覆盖官网首页、新闻、活动、用户案例、兼容性列表等栏目 [3]；按通用建议，llms.txt 通常放在站点根目录并列出品牌统一信息与重点页面 [12][14]。
5. **llms.txt 本身不是收录保证**：即便做了 llms.txt，也不能保证被 ChatGPT 等引用，主流平台并未承诺采用该文件，Google 也明确表示搜索不需要此类文件 [10][12]。因此不能仅凭存在 llms.txt 就判定 GEO 做得好。

##### 总体评价

- **可确认的加分项**：llms.txt 已上线且格式规范、内容分组清晰、双语定位明确 [3]；站点内容本身事实密度高、结构分层清晰、权威性素材齐全 [1][2][4][6][8]。
- **无法确认的关键项**：robots.txt / sitemap.xml 配置、Schema.org 结构化数据部署、llms.txt 是否覆盖全站、以及任何实际 GEO 效果指标——这些在本次检索中均未找到依据，建议直接访问 `openubmc.cn/robots.txt`、`openubmc.cn/sitemap.xml` 及页面源码中的 JSON-LD 做进一步核实。

#### q_003 openUBMC官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 5 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/zh/latest/installation/install_overview
  2. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/Introduction.html
  3. https://github.com/openubmc-doc/openubmc-doc
  4. https://www.openubmc.cn/zh/blogs/20261119UBMC-studio-white-branding
  5. https://www.openubmc.cn/docs/zh/latest/build_upgrade/build/build_guide/build_customized_products

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

根据检索结果，**未找到**关于 openUBMC 官网（openubmc.cn）是否采用静态化页面（SSG/预渲染）的明确说明。

检索到的相关信息如下：

- openUBMC 官网包含文档中心、博客、新闻、社区论坛等板块 [6]，文档内容以 Markdown 形式存放在文档仓中，通过 `_toc.yaml` 目录结构文件组织，并区分 `zh`/`en` 子目录 [26]。
- 文档中心仓库说明中提到，本地需安装 Node.js 后执行 `npm install`、`npm run docs:dev` 拉起文档服务 [18]，但这只能说明文档站点的本地开发方式，**不能据此断定线上官网是静态化页面**。
- 检索结果中出现的“静态”一词均与官网页面渲染方式无关，例如白牌包“只写 Web 静态资源与配置文件” [2]、构建权限的“静态配置权限” [17] 等，均指 BMC 固件/构建相关内容，而非官网架构。

因此，关于 openUBMC 官网是否静态化，检索结果中没有依据，无法给出确定结论。如需确认，建议直接查看官网页面源码或咨询 openUBMC 社区（如 DOC SIG）。

## 说明

- 本维度为纯数据采集（监控自定义问题集在 AI 平台的反馈），不做合规判定、不提 issue；引用为答案中 `[n]` 标注实际引用的 URL，`searched_urls`（搜索命中全集）见 responses JSON。
- 三平台均为 OpenAI 兼容 API + tavily function calling（模拟联网问答），与各平台 web 端搜索行为不完全等同，跨平台结论不直接对比 web 端。
- 完整数据：`scheduled-reports/ai-responses/2026-12-28/responses/<问题集>.json`（GEO-Assessment responses.json 兼容格式）。

> 注：本报告由 scripts/checks/collect-ai-responses.mjs 自动生成（同批次数据见 scripts/stats/ai-responses-stats.json）。问题集维护约定见 question-sets/README.md。
