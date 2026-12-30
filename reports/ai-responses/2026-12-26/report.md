# AI 平台问答采集报告

- 采集时间：2026-12-26T15:02:06.795Z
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
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 8 |

引用链接：

- **deepseek-api**：
  1. https://www.mindspore.cn/llms.txt
  2. https://k.sina.com.cn/article_5812119316_15a6de71400101k15a.html?from=tech
  3. https://blog.csdn.net/LuJuGEO/article/details/163586433
  4. https://www.mindspore.cn/docs//zh-CN/r2.3.0rc2/design/overview.html
  5. https://infrasys-ai.github.io/aisystem-docs/05Framework01Foundation/05MindSpore.html
  6. https://www.mindspore.cn/reinforcement/docs/zh-CN/r0.3/index.html
  7. https://mindspore.cn/lite/docs/zh-CN/r1.6/object_detection_lite.html
  8. https://www.tanmer.com/geo/llms-txt-in-genai

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 结论：MindSpore 官网具备基础的 AI 亲和度配置，但公开检索到的证据有限

###### 已确认的 AI 友好配置

**1. 已部署 llms.txt**
MindSpore 官网根目录下确实存在 `https://www.mindspore.cn/llms.txt` 文件 [7]。该文件以 Markdown 格式组织，开头用一句话概括站点定位（“昇思MindSpore是华为开源的深度学习框架，提供高性能、易开发的AI开发体验，支持Ascend、GPU、CPU等多种硬件平台”），并按“安装 / 学习 / 资源 / 社区 / 动态 / News”分类列出核心页面入口 [7]。

llms.txt 的作用是告诉大模型爬虫“本站哪些页面属于可信知识源、内容主题是什么、阅读优先级如何”，帮助模型优先抓取权威页面而非随机抓取新闻、公告等杂讯 [10]。在实测中，420 个站点里有效部署率不足 6% [6]，因此 MindSpore 属于少数已做此项配置的站点。

**2. 文档内容本身对 AI 友好**
官网文档以结构化 HTML 呈现，包含清晰的层级标题、架构分层说明（模型层 / 表达层 / 编译优化 / 运行时）等，语义结构明确 [5][17]。文档站导航体系完整，覆盖核心框架、大模型套件、科学计算套件、领域套件、工具等分类 [16][19]，便于模型建立站点知识图谱。

###### 检索中未找到依据的部分

以下项目在本次检索结果中**未找到**明确证据，无法判断：

- 官网是否部署了 `robots.txt` 及其中是否声明 sitemap 位置
- 是否部署了 `sitemap.xml`
- 是否使用 Schema.org 结构化数据标记
- 是否有面向 AI 的问答接口或 MCP 服务

###### 需要注意的局限

llms.txt 只是“抓取指引”，属于加分项而非保证被引用的通行证，最终能否被 AI 准确引用仍取决于内容事实准确、语义结构清晰、与用户提问意图匹配 [10]。此外，llms.txt 目前仍是开放协议草案，尚未获得标准认证 [9]。

**建议**：如需完整评估，可直接访问 `https://www.mindspore.cn/robots.txt` 和 `https://www.mindspore.cn/sitemap.xml` 验证，并检查页面源码中是否存在 `application/ld+json` 结构化数据标记。

#### q_002 MindSpore官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 22 |

引用链接：

- **deepseek-api**：
  1. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  2. https://m.tech.china.com/articles/20261022/202610221967833.html
  3. https://blog.csdn.net/snowball_li/article/details/157028278
  4. https://blog.csdn.net/2502_94212856/article/details/154682944
  5. https://juejin.cn/post/7678949411313729570
  6. https://www.pongo.com.tw/llms-txt-should-you-do-it
  7. https://www.mindspore.cn/docs/zh-CN/r2.1/index.html
  8. https://www.mindspore.cn/docs/zh-CN/r2.4.1/migration_guide/faq.html
  9. https://www.mindspore.cn/docs/zh-CN/r2.3.1/migration_guide/faq.html
  10. https://mindspore.cn/docs/zh-CN/stable/faq/implement_problem.html
  11. https://www.mindspore.cn/tutorials/zh-CN/r2.10.0/index.html
  12. https://www.mindspore.cn/docs/zh-CN/r2.10.0/features/overview.html
  13. https://www.mindspore.cn/docs/zh-CN/r2.2/search.html
  14. https://www.mindspore.cn/docs/zh-CN/r2.2/note/api_mapping/pytorch_diff/any.html
  15. https://www.mindspore.cn/search
  16. https://docs.sistine.dev/metadata
  17. https://www.geqitech.com/blog/google-seo-structured-data-guide
  18. https://smart-link.com.tw/reports/llms-txt-vs-robots-txt
  19. https://llms-txt.io/blog/robots-txt-vs-llms-txt
  20. https://www.mindspore.cn/tutorials/zh-CN/r2.0/beginner/introduction.html
  21. https://www.mindspore.cn/docs/programming_guide/zh-CN/r1.3/quick_start/quick_video/ascend910_operator_development.html
  22. https://www.mindspore.cn

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 先说明检索边界

我检索了 MindSpore 官网（mindspore.cn）的页面内容，以及 GEO 的定义与常见做法。**检索结果中没有找到任何针对 MindSpore 官网 GEO 表现的第三方评测、审计报告或官方声明**，因此无法给出“做得好/不好”的量化结论。以下只能基于官网实际呈现的页面特征，对照 GEO 的通用方法论做定性分析。

---

##### 一、GEO 的评判标准（作为对照基准）

GEO（Generative Engine Optimization，生成式引擎优化）是让大模型在生成答案时愿意引用你内容的一套方法论，由普林斯顿大学团队在 2024 年正式提出 [6][7]。它与 SEO 的关键差异在于：SEO 是让算法“找到并排名”你，GEO 是让模型“信任并引用”你 [6]。

GEO 的常见优化手段包括：结构化排版（H1/H2/H3 明确段落边界）、问答式标题与 FAQ 块、开头精炼摘要、列表/表格/项目符号、权威来源与数据可溯源、schema.org 结构化数据（JSON-LD）、以及 llms.txt 这类面向 AI 的内容索引 [8][9][16][14]。

---

##### 二、MindSpore 官网在 GEO 维度上的优点

**1. 文档层级结构清晰，便于模型切分与抽取**
文档站采用“设计 / 模型库 / API / API映射 / 迁移指南 / 语法支持 / FAQ / RELEASE NOTES”的固定分类导航，每个板块都有明确的一级入口 [1]。这种层级化目录符合 GEO 强调的“清晰层级结构、明确段落边界”的要求 [8]。

**2. FAQ 与问答式内容体量大**
官网有专门的 FAQ 板块，覆盖安装、数据处理、执行问题、网络编译、算子编译、第三方框架迁移、性能调优、精度调优、分布式并行、推理、特性咨询等 [1]。迁移指南下也有独立的“常见问题”章节，采用 `Q: ... / A: ...` 的显式问答格式 [26][27]；执行问题页面同样是逐条 Q&A 结构 [29]。这正是 GEO 推荐的“问答式标题和 FAQ 块，方便 AI 识别‘用户提问→回答’结构” [8]。

**3. 大量表格与列表形态的内容**
API 映射表（PyTorch/TensorFlow 与 MindSpore 对照）以表格形式组织 [1]，教程按“快速上手 / 数据处理 / 编译 / 并行 / 调试调优 / 自定义编程 / 推理 / 高可用”分块列举 [28]。列表与表格是 GEO 明确推荐的结构化表达形式 [8]。

**4. 内容权威性与可溯源信号较强**
文档页面提供“查看页面源码”入口 [1]，并标注具体版本号（如 r2.1、r2.2、r2.10.0、master 等）[1][5][23]，版本切换与多语言（简体中文 / English）切换明确 [24]。版本化、可追溯的文档体系有助于建立“可信来源”信号 [9]。

**5. 站内搜索与知识地图**
官网提供独立搜索页，并列出“知识地图 / 教程 / 课程中心 / 学术论文 / 安装FAQ / API映射表 / 文档全景”等聚合入口 [22]，有利于内容被发现和聚合。

---

##### 三、MindSpore 官网在 GEO 维度上的不足（或未验证项）

**1. 未检索到 schema.org / JSON-LD 结构化数据的证据**
GEO 实践中，JSON-LD 结构化数据（Article、FAQPage、HowTo 等）被普遍认为是“帮 AI 理解”的基础设施，能让 AI 抽取成本骤降 [16][17][18]。但本次检索结果中**没有任何页面显示 MindSpore 官网部署了 schema.org 标记**，也未找到相关说明。此项属于“未找到依据”，不能断言其没有，但至少无法从公开检索结果中确认。

**2. 未检索到 llms.txt**
llms.txt 是面向 LLM 的内容索引文件，用 Markdown 列出网站希望 AI 优先理解的页面与说明 [11][12][14]。检索结果中**未发现 mindspore.cn 存在 llms.txt 的任何记录**。需要说明的是，llms.txt 目前无官方强制标准，多数平台未承诺读取 [11]，因此缺失它并不等于 GEO 失败，但属于一个可补齐的加分项。

**3. 搜索功能依赖 JavaScript**
文档搜索页明确提示“请启用 JavaScript 以便使用搜索功能” [23]。对纯文本抓取型爬虫而言，JS 依赖可能降低内容可获取性；不过这一判断是基于页面提示的推断，检索结果未提供爬虫实测数据。

**4. 版本碎片化可能稀释权威信号**
官网同时存在 r1.3、r2.0、r2.1、r2.2、r2.3.1、r2.4.1、r2.9.0、r2.10.0、master 等多个版本文档 [1][4][5][23][24][25][26][27][29]，同一主题内容在多版本间重复。GEO 强调“权威可信的内容体系”和“避免信息冲突” [8]，多版本并存可能让模型在检索时拿到不同版本的答案，影响引用一致性。此为基于检索到的版本列表所做的推断，检索结果中无实测数据支撑。

**5. 缺少面向 AI 的摘要式入口**
GEO 建议“在文章开头或结尾提供精炼摘要，方便模型快速抓取核心” [8]。官网首页以导航和入口卡片为主 [3]，文档首页以目录列表为主 [1]，检索结果中未见统一的“TL;DR / 摘要”区块。此项同样属于未找到依据。

---

##### 四、结论

- **可以确认的优点**：MindSpore 官网在内容结构上天然契合 GEO 的核心要求——清晰的层级导航、大量 Q&A 形态的 FAQ、表格化的 API 映射、版本化可溯源的文档体系 [1][8][22][26][28]。
- **可以确认的缺口或未验证项**：未检索到 schema.org 结构化数据、llms.txt 的部署证据；站内搜索依赖 JavaScript [23]；多版本文档并存可能带来引用一致性问题。
- **无法回答的部分**：MindSpore 官网 GEO 的实际效果（如被 ChatGPT、豆包、DeepSeek 等引用的频次、AI 可见性份额）在检索结果中**没有任何数据**，因此无法给出量化评价。若需要该结论，建议做实际的 AI 引擎引用测试或查找第三方 GEO 审计报告。

#### q_003 MindSpore官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 7 |

引用链接：

- **deepseek-api**：
  1. https://www.mindspore.cn/tutorials/zh-CN/r2.3.1/beginner/accelerate_with_static_graph.html
  2. https://infrasys-ai.github.io/aisystem-docs/05Framework01Foundation/05MindSpore.html
  3. https://www.mindspore.cn/docs/zh-CN/master/features/overview.html
  4. https://gitlink.org.cn/selinax/docs
  5. https://openi.pcl.ac.cn/MindSpore/docs
  6. https://www.mindspore.cn/docs/zh-CN/stable/api_python/mindspore.scipy.html
  7. https://www.mindspore.cn/docs/zh-CN/stable/api_python/mindspore.runtime.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

根据检索结果，**没有找到**关于 MindSpore 官网站点是否采用静态化页面的直接说明。检索到的资料主要涉及 MindSpore 框架本身的“静态图”概念，与网站静态化无关 [1][2][3]。

不过，检索结果中有一些间接线索：

- MindSpore 的教程和 API 文档由 **Sphinx 工具生成**，构建后会输出 HTML 网页文件（如 `build_zh_cn/html/index.html`）[11][13]。
- 文档页面底部标注“利用 Sphinx 构建，使用的主题由 Read the Docs 开发”[12][15]，说明文档部分是基于 Sphinx 静态站点生成器构建的。

因此，可以推断 MindSpore 官网的**文档部分**很可能是静态生成的 HTML 页面 [11][12][15]，但关于官网首页、社区等其他部分是否静态化，检索结果中**未找到**相关依据，无法确认。

### openEuler（openEuler-portal · openEuler 官网）

#### q_001 openEuler官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 10 |

引用链接：

- **deepseek-api**：
  1. https://www.openeuler.org/llms.txt
  2. https://almcorp.com/zh-CN/blog/google-llms-txt-chrome-lighthouse
  3. https://www.sohu.com/a/1108318543_122993170
  4. https://www.openeuler.org/zh/projects/intelligence
  5. https://www.openeuler.org/zh/download?version=openEuler+24.09
  6. https://www.openeuler.org/zh/news/openEuler/20250423-2503
  7. https://docs.openbox.ai/developer-guide/llms-txt
  8. https://www.saturn.pub/insights/34/article-1719.html
  9. https://docs.openeuler.org/zh/docs/24.03_LTS_SP1/server/releasenotes/releasenotes/key_features.html
  10. https://docs.openeuler.org/zh/docs/22.03_LTS_SP3/docs/AI/openEuler_Copilot_System/README.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论

检索结果中没有找到对 openEuler 官网“AI 亲和度”的官方评分或第三方评测。不过，从可核实的站点事实看，openEuler 官网在面向 AI 的站点建设上已有明确动作，主要体现在以下两点：

**1. 官网根目录已提供 llms.txt**

openEuler 官网确实存在 `https://www.openeuler.org/llms.txt` 文件 [20]。该文件以 Markdown 格式给出站点摘要和目录索引，内容涵盖社区年报、社区章程、贡献攻略、AI 算力卡兼容性列表、模型验证报告等条目 [20]。按业界通行理解，llms.txt 是放在网站根目录、供 AI 系统快速了解站点结构与核心页面的引导式摘要文件 [10][11]，其价值在于让机器不必抓取整站渲染页面即可定位高价值内容 [10]。

**2. 官网内容本身高度围绕 AI 组织**

官网设有“openEuler 智能化解决方案”专题页，页面明确以“openEuler 亲和”为功能特色，并列出快速入门、构建知识库、智能调优、智能运维、工作流编排、MCP 精通等 AI 相关入口 [2]。下载中心页面也把 AI 场景作为版本说明的重点，例如 26.09 版本提到 Agent 可观测、SkillHub、上下文管理、KV Cache 协同加速、模型加载优化等 [17]。此外，官网新闻中发布了 openEuler 25.03 创新版本“加速 AI 算力普惠化”的内容，介绍 DevStation 智能开发桌面、MCP 集成、RAG 知识框架等 [9]。

##### 需要说明的边界

- 检索结果中**没有**针对 openEuler 官网的 AI 亲和度量化评估、评分或对比排名，因此无法给出“高/低”的结论性判断。
- 检索结果中**没有**找到 openEuler 官网是否提供 `llms-full.txt`、`llms-ctx.txt` 或页面级 `.md` 纯文本版本的信息（这类配套文件在其他站点有实践 [23]，但 openEuler 官网未见相关记录）。
- 关于 llms.txt 的实际效果，检索结果提示它只是基础建设，不等于被 AI 平台收录或推荐，Google 方面也未将其视为官方认可的标准 [13]；因此不能仅凭存在 llms.txt 就推断 AI 亲和度表现。

##### 补充：站内 AI 能力（与“站点亲和度”相关但不等同）

openEuler 提供 openEuler Copilot System 智能问答平台，支持 Web 和智能 Shell 两个入口，Web 入口可咨询操作系统基础知识、openEuler 动态数据、运维问题解决方案、项目介绍与使用指导等 [3][25]。这属于产品侧的 AI 能力，可作为官网 AI 体验的一部分参考，但检索结果未说明其是否直接嵌入官网页面。

#### q_002 openEuler官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 20 |

引用链接：

- **deepseek-api**：
  1. https://www.openeuler.org/zh/news/openEuler/20250407-yb/20250407-yb
  2. https://www.openeuler.org/zh/wiki/about/introduce
  3. https://www.openeuler.org/zh/compatibility/software-info?id=19512
  4. https://my.oschina.net/u/4649096/blog/18099672
  5. https://www.modb.pro/db/1909060196618481664
  6. https://www.openeuler.org/zh/news/20250530-dyb/20250530-dyb
  7. https://www.openeuler.org/en/wiki/about/quick-start
  8. https://www.openeuler.org/zh/news/20210715.html
  9. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  10. https://m.tech.china.com/articles/20261022/202610221967833.html
  11. https://blog.csdn.net/snowball_li/article/details/157028278
  12. https://cloud.baidu.com/article/11253934
  13. https://www.ithome.com/0/946/387.htm
  14. https://www.tokenfind.cn/blog/geo-generative-engine-optimization-guide-2026
  15. https://www.saturn.pub/insights/8/article-398.html
  16. https://llms-txt.io/blog/robots-txt-vs-llms-txt
  17. https://www.cension.ai/blog/llms-txt-robots-txt-differences
  18. https://www.gooeyun.com/gooegeo.html
  19. https://adammiszczak.github.io/articles/llmstxt-is-not-the-new-robotstxt
  20. https://fanquanpp.github.io/FANDEX/html5/350-MicrodataJSONLD

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论先行

**检索结果中未找到任何针对 openEuler 官网（openeuler.org）GEO（生成式引擎优化）的公开评估、报告或官方说明。** 因此无法给出"做得好/不好"的定性结论，也无法确认其是否部署了 llms.txt、Schema.org 结构化数据、AI 爬虫策略等 GEO 关键动作。以下仅列出检索结果中与官网"可被 AI 检索/引用"相关的**间接线索**，以及 GEO 的通用评价维度，供你自行对照。

---

##### 一、检索到的 openEuler 官网相关事实（间接线索）

1. **官网定位与内容体量**：openEuler 官网是社区核心门户，承载社区治理、技术资源、动态消息等全方位信息 [26]。官网设有"关于 openEuler / 新闻与资讯 / 获取与下载 / 支持与服务 / 互动与交流 / 贡献与成长"等栏目，并提供文档、FAQ、博客、白皮书、论坛、邮件列表等入口 [2][4]。

2. **官网搜索系统已做语义化升级**：2025 年 3 月，openEuler 基础设施团队对官网搜索进行架构升级，针对"语义理解不足、长尾词检索效果不佳"等问题，引入**多路召回 + 语义检索的混合架构**，提升了搜索精准性与用户体验 [26][27][29]。这是与"语义理解"最相关的一项公开改进，但属于站内搜索，并非面向外部大模型的 GEO。

3. **文档中心做过信息架构优化**：2025 年 4 月，openEuler 文档中心针对用户反馈的"查找困难、内容冗杂、更新滞后、逻辑混乱"进行系统性优化，改进文档生产机制与信息架构 [30]。

4. **官网提供中英文双语页面**（如 `/zh/` 与 `/en/` 路径）[1][2]，并设有兼容性中心等结构化数据页面 [4]。

5. **官网存在 Cookie 同意弹窗与满意度反馈弹窗** [5]，这类交互元素可能影响爬虫/模型对正文的抽取效率（此为基于检索到的页面形态的推断，非检索结论）。

---

##### 二、GEO 的通用评价维度（检索结果中的方法论）

GEO 指针对 ChatGPT、Perplexity、Gemini、豆包等生成式 AI 平台的内容优化，目标是让内容被 AI 生成答案时**引用和推荐**，而非仅获得搜索排名 [6][7][8][11]。官网 GEO 优化的核心工作包括：URL 结构梳理与爬虫抓取诊断、Schema 标记与结构化数据嵌入、语义标签体系优化、加载速度与多端适配 [15]。

可对照的检查项：

| 维度 | 具体做法 | 来源 |
|---|---|---|
| 结构化数据 | 嵌入 JSON-LD（schema.org），FAQPage / HowTo / Product / SoftwareApplication 等类型最实用 | [16][17] |
| 语义 HTML | 使用 `<article>`、`<time datetime>`、`<figure>+<figcaption>` 等语义标签 | [17] |
| llms.txt | 网站根目录部署 Markdown 格式的 llms.txt，列出核心内容链接 | [17][21][22] |
| 内容结构 | 问答式标题、FAQ 块、开头精炼摘要、列表/表格 | [8][13] |
| 权威性与可溯源 | 引用权威来源与数据、避免夸大宣传 | [8][11] |
| 爬虫可访问性 | 允许 AI 爬虫抓取（robots.txt 中相关 User-agent 策略） | [11][23] |
| 直接答案 | 每个核心问题先用 2–4 句给出明确答案再展开 | [13] |

---

##### 三、基于检索结果的"优缺点"说明

**优点（有检索依据的部分）**
- 官网内容体系完整、栏目与导航清晰，覆盖介绍、下载、文档、FAQ、博客、白皮书等，具备成为"答案源"的内容基础 [2][4]。
- 站内搜索已引入语义检索与多路召回，说明团队在语义理解方向有投入 [26][27]。
- 文档中心已做信息架构与生产机制优化，有助于内容质量与更新时效 [30]。
- 提供中英双语站点，利于跨语言 AI 检索覆盖 [1][2]。

**缺点 / 待验证项（检索结果中未找到依据）**
- 未检索到 openEuler 官网部署 Schema.org / JSON-LD 结构化数据的任何公开信息 [16][17] 所述做法是否落地，**未找到依据**。
- 未检索到 openEuler 官网存在 `llms.txt` 的公开信息 [17][21]。
- 未检索到 openEuler 官网针对 AI 爬虫（如 OAI-SearchBot、ClaudeBot 等）的 robots.txt 策略说明 [23]。
- 未检索到 openEuler 官方发布过 GEO 相关的目标、指标（如 AI 引用率、品牌提及率）或效果数据 [11]。
- 未检索到任何第三方对 openEuler 官网 AI 可见度（AI visibility）的测评。

---

##### 建议

若你需要确切结论，建议直接做技术核查：访问 `https://www.openeuler.org/robots.txt`、`https://www.openeuler.org/llms.txt`，并用 Schema.org Validator / Rich Results Test 检测首页与文档页的结构化数据 [20]，再向 ChatGPT、豆包、DeepSeek 等提问"openEuler 是什么/如何安装"观察是否引用官网。这些实测结果比任何二手资料都可靠。

#### q_003 openEuler官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 2 |

引用链接：

- **deepseek-api**：
  1. https://atomgit.com/openeuler/openEuler-portal
  2. https://gitcode.com/openeuler/openEuler-portal/issues/77

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

是的，openEuler 官网（openeuler.org）基本采用静态化方式构建。

根据 openEuler 官网源码仓库 openEuler-portal 的说明，openEuler 社区官网基于 `vue3` 和 `typescript`，构建在 `vitepress` 框架之上；因此其大部分功能以静态文件形式渲染，只有少数功能模块（日历、CVE、搜索等）例外 [25]。该仓库的描述也明确称其为“基于 VitePress 与 Vue3+TypeScript 的社区官网项目” [25][27]。

需要说明的是，检索结果只给出了“大部分功能静态渲染、少数模块例外”的表述，并未列出这些例外模块的完整清单，也未说明具体的部署或缓存细节，因此这部分内容无法进一步确认。

### openGauss（openGauss-portal · openGauss 官网）

#### q_001 openGauss官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 7 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://www.sohu.com/a/1108318543_122993170
  3. https://blog.csdn.net/weixin_44205044/article/details/166007796
  4. http://opengauss.org
  5. https://opengauss.org/zh/news/2026-09-03
  6. https://opengauss.org/zh/news/2026-04-15/0415_March%20Monthly%20Report.html
  7. https://blog.csdn.net/hzbluu110/article/details/170925010

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

##### 结论

从检索结果看，openGauss 官网在“AI 亲和度”（即面向 AI 爬虫、大模型和 Agent 的可读性与可引用性）方面已有明确投入，属于**主动建设、有专门举措**的状态，但检索结果中**未找到**对其 AI 亲和度的量化评分或第三方评测数据。

##### 具体依据

**1. 已部署 llms.txt（面向 AI 的站点导读文件）**

openGauss 官网根路径已提供 `https://opengauss.org/llms.txt`，内容包含站点一句话简介（“openGauss是一款高性能、高安全、高可靠的企业级开源关系型数据库……”）以及按栏目组织的目录索引，涵盖“关于我们”“学习进阶”“AI专区”“RAG专区”“生成式AI工具使用与开源贡献策略”“兼容性列表”“社区贡献指南”等条目 [1]。按业界通行做法，llms.txt 是放在站点根目录、用 Markdown 写给 AI 大模型看的“网站说明书”，用于告诉 AI 哪些页面是核心知识库、优先抓取 [6][7]；openGauss 的该文件即采用这种“标题 + 引用块简介 + 分组链接列表”的结构 [1]。

**2. 官网设有专门的 AI 相关专区**

llms.txt 索引显示，官网设有“AI专区”（展示 openGauss 在 AI Agent 领域的技术生态全景图，涵盖 Coding Agent、Data Agent 等应用，以及 LangGraph、LangChain、Dify 等编排框架和 openGauss DataVec、DeepSeek 等适配集成方案）和“RAG专区”（介绍检索增强生成技术、RAG 软件生态及 Dify、RAGFlow、LangChain 等部署集成案例）[1]。官网首页也挂有 AI Pipeline、oG-Memory 等 AI 相关动态 [18]。

**3. 社区明确在做“AI 友好型官网 GEO 优化”**

2026 年 8 月社区运作报告提到，当月《openGauss 开源技术说》第三期直播分享了“AI代码合规追溯与度量及**AI友好型官网GEO优化**” [3]；报告同时附有“一图读懂 | openGauss 社区 AI 亲和有哪些新变化？”的原文入口 [3]。这说明官网 AI 亲和/GEO 优化是社区公开推进的工作项。

**4. 配套的 AI 治理与 Agent 可读规范**

社区发布了《生成式 AI 工具使用与开源贡献策略》，要求贡献者如实声明 AI 使用情况，并通过 PR 模板、CI 校验提升 AI 辅助贡献的透明度与可追溯性 [3]；同时在仓库 `AGENTS.md` 中以 Agent 可理解、可执行的形式沉淀社区代码提交规范，引导 AI 工具在生成并提交 PR 时遵循社区要求 [3]。此外，openGauss MCP Server 能力内置官方文档搜索工具，支持快速检索最新技术指南 [14]。

##### 未找到依据的部分

- 检索结果中**未找到**对 openGauss 官网 AI 亲和度的量化评分、排名或第三方评测结论。
- 检索结果中**未找到**官网是否提供 `llms-full.txt` 或单页 Markdown 端点的信息。
- 检索结果中**未找到**主流大模型（如 ChatGPT、Perplexity、Gemini）是否公开确认会读取 openGauss 官网 llms.txt 的说明；需注意 llms.txt 目前仍是社区提议而非正式互联网标准，配置它只是基础基建，不保证被 AI 读取或推荐 [9][6]。

#### q_002 openGauss官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 18 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  3. https://m.tech.china.com/articles/20261022/202610221967833.html
  4. https://blog.csdn.net/snowball_li/article/details/157028278
  5. https://blog.csdn.net/2502_94212856/article/details/154682944
  6. https://www.sohu.com/a/1108318543_122993170
  7. https://juejin.cn/post/7610687171235102783
  8. https://arte.itlibra.com/zh/articles/what-is-llms-txt-guide
  9. https://blog.csdn.net/hzbluu110/article/details/170925010
  10. https://docs.opengauss.org/zh/docs/7.0.0-RC3/appendix/obtaining_opengauss_resources.html
  11. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  12. https://support.huaweicloud.com/llms-pcre/zh-cn_topic_0000002728977318.html?product=supportplans
  13. https://www.0556yh.com/news/seo-faq-jiegouhu-shuju-fu-zhaiyao.html
  14. https://docs.opengauss.org/zh/docs/2.1.0/docs/Developerguide/Schema.html
  15. https://opengauss.org/zh/blogs/enmo/openGauss---Schema.html
  16. https://docs.opengauss.org/en/docs/5.1.0/docs/DatabaseAdministrationGuide/creating-and-managing-schemas.html
  17. https://llmstxtgen.com/llms-txt-vs-robots-txt
  18. https://recmoment.net/2026/11/15/llms-txt-ai-crawlers-robots-txt-gptbot-oai-searchbot

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

#### openGauss 官网 GEO 现状评估

##### 一、先说结论

从检索结果看，openGauss 官网（opengauss.org）在 GEO 方面**已经做了基础建设，但可验证的公开信息有限**。能确认的核心动作是：官网根路径已上线 `llms.txt` 文件 [1]。除此之外，关于 Schema.org 结构化标记、FAQ 富摘要、Markdown 版本页面、AI 爬虫策略（robots.txt 中 GPTBot/OAI-SearchBot 等）等 GEO 常见手段，**本次检索未找到 openGauss 官网的相关公开资料**，因此无法评价。

##### 二、GEO 的评价基准

GEO（Generative Engine Optimization，生成式引擎优化）是针对 ChatGPT、Perplexity、豆包等生成式 AI 平台的内容优化策略，目标是让品牌内容被 AI 识别为可信来源，并在生成答案中被引用和推荐 [6][7][8]。它与传统 SEO 的区别在于：SEO 让内容"被找到"，GEO 让内容"被信任、被采用" [6]。

GEO 的常见落地手段包括：结构化排版（标题层级、列表、表格）、问答式标题与 FAQ 块、精炼摘要、权威引用与数据可溯源 [8][9]。其中 `llms.txt` 被业内视为 GEO 官网的关键配置之一，作用是给大模型提供一份 Markdown 格式的站点导读，告诉 AI 哪些页面是核心知识库 [16][18]。

##### 三、openGauss 官网已做的 GEO 动作（优点）

**1. 已上线 `llms.txt`，且结构基本符合规范**

openGauss 官网根路径存在 `https://opengauss.org/llms.txt` [1]。其内容结构为：H1 标题（"openGauss社区官网 - 企业级开源关系型数据库"）+ 引用块式一句话简介（高性能、高安全、高可靠、木兰宽松许可证 v2 等）+ H2 分组（"Table of Contents"）下的条目列表 [1]。这与 llms.txt 规范要求的"H1 站点名 → blockquote 概要 → H2 章节组"结构一致 [20]，也符合"一级标题必填、引用块说明网站是什么、H2 分组链接列表"的现行提议 [19]。

**2. 覆盖内容面较广，且带有面向 AI 的栏目**

`llms.txt` 中列出的条目涵盖：关于我们、学习进阶、AI 专区（Agent 专区、LangGraph/LangChain/Dify 等编排框架、openGauss DataVec、DeepSeek 适配）、RAG 专区（智能问答、知识库、GraphRAG、RAGFlow 等）、社区生成式 AI 工具使用与开源贡献策略、版本生命周期、FAQ、金融专区、社区荣誉、兼容性列表、CVE 安全中心、发行版认证等 [1]。其中 AI 专区、RAG 专区以及"生成式 AI 工具使用与开源贡献策略"（含 Agent 平台、模型、Prompt 摘要等元数据记录规则）本身即与生成式 AI 主题高度相关，有利于被 AI 引擎在相关问答中检索到 [1]。

**3. 每条目附有描述性说明**

`llms.txt` 中每个条目都带有"栏目 | 分类: 一句话说明"形式的描述，例如"RAG专区 | 支持: RAG专区介绍检索增强生成(RAG)技术,展示openGauss结合大语言模型的RAG软件生态……" [1]。llms.txt 的最佳实践要求每个链接后跟一段描述，告知 AI 该链接里有什么 [18][20]，openGauss 的做法符合这一点。

**4. 官网本身信息架构完整，为 GEO 提供了内容基础**

官网提供下载、官方文档、开源社区介绍、官方认证、知识图谱、安全、活动等板块 [2][4]，文档包含快速入门、安装指南、管理/运维/开发/迁移/调优指南、AI 特性指南、SQL 参考等，且"文档中包含大量的示例" [2][4]。这类结构化、示例丰富的内容是 GEO 所强调的"可被提取的结构化内容"的良好素材 [8]。

##### 四、可指出的不足与待验证项

**1. `llms.txt` 的链接格式存在规范性问题**

现行 llms.txt 提议要求：H2 分组下的每一项必须是 Markdown 链接 `[名称](网址)`，后面可加冒号和一句说明；"只有中文名称、没有网址的纯文本列表，并不符合现行格式" [19]。而从检索到的 openGauss `llms.txt` 内容看，条目呈现为"关于我们 | openGauss社区介绍: 了解openGauss……"这类"名称 | 分类: 说明"的纯文本形式，**未见 Markdown 链接与 URL** [1]。若确实如此，则不符合现行格式要求 [19]，AI 读取方无法据此直接定位页面。需要说明：检索结果中的文本可能经过转义或截断，此项判断存在不确定性，建议直接访问该文件核实。

**2. 未检索到 Markdown 版本页面与 `llms-full.txt`**

llms.txt 提议建议为智能体可能用到的页面提供同址 Markdown 版本（如原地址后追加 `.md`，并用 `rel="alternate" type="text/markdown"` 指向），很多站点还会额外提供 `llms-full.txt` 拼接核心页面正文 [19]。华为云帮助中心的 llms.txt 即采用"文档链接均指向 .md 文件而非 HTML 页面"的做法，并称这是 llms.txt 标准的最佳实践 [22]。**本次检索未找到 openGauss 官网提供 `.md` 页面或 `llms-full.txt` 的证据**，无法确认其是否具备。

**3. 未检索到 Schema.org 结构化数据 / FAQ 标记的证据**

GEO 强调结构化数据、实体标识、问答关系等信号 [8][9]，FAQ 结构化数据（Schema.org 的 `FAQPage` 标记）可让问答以富摘要呈现 [27]。openGauss 官网有 FAQ 栏目 [1]，但**检索结果中未找到其使用 Schema.org 标记的公开信息**（检索到的"Schema"相关结果均为 openGauss 数据库的 Schema 概念文档 [24][25][26]，与结构化数据无关）。

**4. 未检索到 robots.txt 与 AI 爬虫策略信息**

llms.txt 不是 robots.txt 的替代：robots.txt 管抓取权限，llms.txt 只提供内容导读、不控制谁可以抓、也不保证会被读取 [12][14][19]。GPTBot（训练用途）与 OAI-SearchBot（ChatGPT 搜索结果展示）的设定相互独立 [14]。**本次检索未找到 openGauss 官网 robots.txt 的内容或对 AI 爬虫的公开策略说明**，因此无法评价其抓取开放度。

**5. 需注意 llms.txt 的作用边界**

需要客观指出：llms.txt 至今是社区提议，不是 IETF/W3C 正式标准；"文档站里的助手会读"并不等于"ChatGPT、Perplexity 或 Gemini 在生成回答时已公开确认会读"，目前仍缺少这些平台的公开说明 [19]。也有观点指出，没有公开证据表明 llms.txt 本身能提升 AI 引用 [12]。因此，openGauss 上线 `llms.txt` 应视为**基础基建**而非效果保证——配置 llms.txt 不等于立刻被 AI 推荐，需配合事实统一、知识库建设才能发挥价值 [16]。

##### 五、总体评价

- **做得好的地方**：官网已上线根路径 `llms.txt`，具备 H1 + 引用块 + H2 分组的基本骨架，条目附有描述性说明，覆盖 AI 专区、RAG 专区等与生成式 AI 强相关的内容，方向正确 [1][20]。
- **存疑/不足**：条目疑似缺少 Markdown 链接与 URL，可能不符合现行 llms.txt 格式 [1][19]；`.md` 版本页面、`llms-full.txt`、Schema.org/FAQ 标记、robots.txt 中 AI 爬虫策略等均未检索到公开证据，无法确认。
- **边界提醒**：GEO 效果本身难以从公开资料验证，llms.txt 只是基础配置而非效果保证 [16][19]。

**说明**：以上关于"不足"的判断，多数基于"检索结果中未找到依据"，而非确认其不存在；建议直接访问 `https://opengauss.org/llms.txt`、`https://opengauss.org/robots.txt` 及官网页面源码进一步核实。

#### q_003 openGauss官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 3 |

引用链接：

- **deepseek-api**：
  1. https://github.com/opengauss-mirror/website
  2. https://jonny-wei.github.io/blog/architecture
  3. https://jackym06.github.io/2026/11/11/24cny-ssg

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

根据检索到的 openGauss 官网源码仓库说明，可以确认：**openGauss 官网基本是静态化渲染的，但并非完全静态**。

具体依据如下：

1. **基础框架与渲染方式**：官网源码仓库（opengauss-mirror/website）的 README 明确说明，“官网使用 `vitepress` 作为基础框架搭建，采用 `vue3` + `typescript`。大部分功能仅通过静态文件渲染，只有少部分功能模块（日历、CVE、搜索、筛选）需要后端部署配合运行” [14]。

2. **目录结构佐证**：仓库目录中包含 `.vitepress`、`public`（静态资源文件，不参与打包编译）、`src`（业务）、`api`（接口）、`views`（业务 vue 文件）、`zh`/`en`（中英文页面）等目录 [14]，这与 VitePress 静态站点生成（SSG）的典型结构一致。

3. **VitePress 的静态化特性**：VitePress 属于构建时预渲染（SSG）框架，构建时生成静态 HTML，部署后浏览器直接请求带内容的 HTML，无需服务器实时渲染 [24][26]。

**结论**：openGauss 官网采用 VitePress 搭建，大部分页面通过静态文件渲染（即静态化/预渲染），但日历、CVE、搜索、筛选等少数功能模块依赖后端接口配合运行，属于“静态为主 + 少量动态接口”的混合模式 [14]。

需要说明的是，检索结果中未找到 openGauss 官方对“是否静态化”这一问题的直接表态或专门的架构说明文档，以上结论是基于其官网源码仓库的 README 描述得出的。

### openUBMC（openUBMC-portal · openUBMC 官网）

#### q_001 openUBMC官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 10 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://blog.csdn.net/haokeji2013/article/details/167163595
  3. https://juejin.cn/post/7610687171235102783
  4. https://www.openubmc.cn/docs/zh/latest/debug_tools/ai_assisted_programming_guide.html
  5. https://www.openubmc.cn/docs/zh/latest/common_tools/bmc_studio/user_guide/bmc_studio_usage_instructions.html
  6. https://www.sohu.com/a/1082771042_104421
  7. https://www.openubmc.cn/en/ai-coding-assistants
  8. https://www.openubmc.cn/zh/ai-coding-assistants
  9. https://docs.basicmemory.cn/whats-new/ai-friendly-docs
  10. https://docs.emqx.com/zh/emqx/latest/get-started/llms-txt.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

##### openUBMC 官网的 AI 亲和度：整体偏高，但缺少官方量化评分

先说明一点：检索结果中**没有找到**任何对 openUBMC 官网做“AI 亲和度”量化评测或打分的资料，因此下面只能根据官网实际提供的 AI 友好设施做定性判断。

###### 一、面向 AI 爬虫/大模型的文档基础设施

- 官网文档站提供了 `llms.txt` 文件（`https://www.openubmc.cn/docs/llms.txt`），其中包含站点名称、一句话中英文摘要、文档覆盖范围说明，以及按“快速入门 / 架构与设计”等 H2 分组的中英文链接列表 [3]。这正是 llms.txt 规范所要求的“H1 站名 + 引用块摘要 + H2 分组链接”结构 [11][12]。
- 该文件同时提供中英文内容，并说明文档有 zh / en 两个语言版本 [3]。
- 不过，检索结果中**未找到** openUBMC 是否提供 `llms-full.txt`、`llms-ctx.txt` 等变体文件，也未找到其 robots.txt 是否显式放行各家 AI 爬虫的信息 [3][11]。

###### 二、面向 AI 编程助手的官方支持

- 官网文档专门设有《AI辅助编程技巧》页面，推荐使用 Context7 MCP Server 作为 AI 辅助编程核心组件，并说明“openUBMC 社区文档已经进入 Context7”，AI 能更好理解其架构、API 和开发规范 [17]。
- openUBMC Studio 提供“AI 引导环境初始化”能力：把预置 Prompt 发给 opencode、Claude Code、Cursor 等 AI Agent 后，Agent 会检测状态、诊断问题并引导完成开发环境初始化 [16]。
- 社区新闻中提到，开发者反馈“openUBMC Studio 与 AI 集成后，技术知识检索、概念理解、问题自查效率都提升了很多” [7]。

###### 三、社区层面的 AI 开放政策

- 官网设有《生成式AI工具使用与开源贡献策略》页面，明确“开放、面向 AI 开发”为核心原则之一，欢迎人类开发者与自动化 Agent 共同贡献（代码编写、文档翻译、测试用例生成、运维自动化等）[6][15]。
- 该政策还给出了面向 Agent 的**标准系统提示词（Standard Prompt for Agents）**，要求 Agent 提交 PR 时披露 Agent 平台、模型版本、Prompt 摘要，并在 Commit Message 中标注 `Co-Authored-By` [15][6]。
- 同时强调人类开发者承担最终责任，AI 仅为辅助工具 [15][6]。

###### 四、尚存的短板（检索结果中提及）

- 社区在华为全联接大会现场收集到的建议包括“文档与社区体验优化”，并提到后续将“完善官网文档体系、统一版本开发指引、显性化项目差异化介绍” [7]。
- 检索结果中**未找到**官网是否提供每页 Markdown 原文、内容协商（content negotiation）等更进一步的 AI 友好能力 [13][14]。

###### 小结

从“有 llms.txt 索引 + 文档进入 Context7 MCP + Studio 内置 AI 引导 + 官方 AI 贡献政策与 Agent 标准 Prompt”这几项看，openUBMC 官网在**面向 AI 的可发现性与可协作性**上做得比较完整，属于主动拥抱 AI 的站点 [3][15][16][17]。但**没有公开的量化评分**，且 llms-full.txt、爬虫放行策略等细节未在检索结果中出现，无法确认 [3][11]。

#### q_002 openUBMC官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 16 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://cloud.baidu.com/article/9486089
  3. https://cloud.baidu.com/article/9419850
  4. https://geoz.com.cn/article/geo-bu-shi-seo-de-ti-dai-pin-5-ge-wei-du-rang-ai-bi-xuan-ni-de-nei-rong
  5. https://developer.aliyun.com/article/1751383
  6. https://www.youfindonline.com/foreign-trade-seo/what-is-llms-txt-and-how-to-optimize-for-ai-visibility
  7. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/Introduction.html
  8. https://www.openubmc.cn/docs/zh/development/quick_start/explore_openubmc.html
  9. https://www.openubmc.cn/docs/zh/latest/getting_started/explore_openubmc
  10. https://www.openubmc.cn/en/version/latest
  11. https://www.npmjs.com/package/openubmc-portal-mcp
  12. https://www.openubmc.cn/zh/search
  13. https://www.openubmc.cn/zh/roadmaps
  14. https://www.yilukaige.com/news/llms-sitemap-robots-ai-crawl.html
  15. https://www.ixpert.com.tw/geo-knowledge/llms-txt
  16. https://www.grnet.com.tw/web-design/what-is-llms-txt-enterprise-website-n329

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

#### openUBMC 官网 GEO 现状评估

##### 先说明检索边界

本次检索**未找到**任何针对 openUBMC 官网 GEO 表现的第三方评测、审计报告或官方 GEO 策略说明，也**未检索到** openubmc.cn 的 robots.txt、sitemap.xml 具体内容（检索结果中只有 robots.txt 的通用科普，与 openUBMC 无关）。因此以下只能基于官网实际可见的站点特征，对照 GEO 通用实践做推断性评价，无法给出量化结论。

##### 优点（有检索依据的部分）

**1. 已部署 llms.txt，且内容质量较高**
官网文档中心存在 `https://www.openubmc.cn/docs/llms.txt` [3]。该文件采用 Markdown 格式，开头用中英双语给出项目一句话简介（"openUBMC 是一款架构领先、开发友好、遵循开放标准的算力设备开源管理软件"），并说明文档覆盖范围（架构设计、API 参考、特性开发指南、测试指南、工具链）[3]。这符合 GEO 实践中"总—分结构、先给简介与核心价值"的推荐写法 [16]，也符合"面向 AI 的站点说明文件"的定位 [14]。llms.txt 被普遍认为是当前成本最低、最易落地的 GEO 手段 [15][17]。

**2. 文档结构天然适合 AI 消费**
文档按"快速入门 / 架构与设计"等主题分块，列出精选链接与说明 [3]，属于"核心索引 + 分类索引"的策展式组织 [10]。GEO 相关分析指出，开发者文档往往结构清晰、层级明确，天然适合通过 llms.txt 向 AI 提供导航 [14]。

**3. 中英双语覆盖**
llms.txt 明确标注文档同时提供中文（zh）和英文（en）版本 [3]，文档仓也设有 zh / en 两个子目录 [26]。这有利于跨语言生成式引擎的引用。

**4. 内容事实密度与实体描述一致性较好**
官网多处对 openUBMC 的定位描述高度一致（"架构领先、开发友好、遵循开放标准的算力设备开源管理软件"）[2][6]，并给出具体技术事实（微组件架构、D-Bus 总线协议、Mulan PSL V2 许可证、版本号 X.Y.Z 命名规则、每半年发布一个 Y 版本等）[7]。GEO 研究认为，全网一致的品牌/实体描述与高事实密度是决定 AI 是否引用的关键因素 [15]。

**5. 面向 AI Agent 的接口化能力**
社区已发布 `openubmc-portal-mcp`（npm 包），提供 8 个工具函数，包括文档中心搜索、全站兜底搜索（支持中英文和翻页）、SIG 信息、安全公告、CVE、论坛查询等 [25]。这属于超出常规 GEO 的"AI 可调用"层面建设，对提升 AI 引用概率有正向作用。

**6. 站内搜索与体验地图等入口完善**
官网提供站内搜索页 [24] 和"体验地图"引导页 [5]，有助于爬虫与 AI 发现内容层级。

##### 缺点 / 风险（基于检索结果的推断）

**1. 未检索到 robots.txt 与 sitemap.xml 的公开证据**
检索结果中没有任何 openubmc.cn 的 robots.txt 或 sitemap.xml 内容。GEO 实践强调，AI 收录的基础仍是"可访问、可抓取、可理解、可追踪"，若页面被 robots.txt 阻止、canonical 混乱，单靠 llms.txt 无法解决问题 [11]。**此项属于"未找到依据"，不能断言缺失，但至少说明公开可验证性不足。**

**2. llms.txt 路径不在站点根目录**
检索到的 llms.txt 位于 `/docs/llms.txt` [3]，而 GEO 通行做法是放在网站根目录 [14][16]。虽然 llms.txt 本身是社区提案、非正式标准，主流平台遵守程度有限 [9][12]，但放在子路径会降低 AI 爬虫按默认约定发现的概率。

**3. llms.txt 内容存在截断与不完整迹象**
检索到的 llms.txt 文本在"Architecture & Design / 架构与设计"条目后即中断 [3]，且部分链接以 `\` 转义形式出现（如 `\新增一个组件`），格式规范性存疑。GEO 实践要求 llms.txt 严格遵循 Markdown 语法、链接有效、标题层级清晰 [14]。

**4. 缺少结构化数据（Schema/JSON-LD）的检索证据**
GEO 分析指出，结构化数据对引用率影响显著（FAQPage Schema 可使引用率从 0.8% 提升至 6.2%，Product Schema 从 1.8% 提升至 17.2%）[15]。本次检索**未找到** openubmc.cn 使用 JSON-LD / Schema 的任何证据，无法确认其是否部署。

**5. llms.txt 的效力本身有限**
需要客观指出：Google 已明确表示 llms.txt 既不会帮助也不会伤害其在 Google 搜索与生成式 AI 功能中的能见度 [12]；llms.txt 没有主要平台承诺使用 [9]。因此即便 openUBMC 做了 llms.txt，也不能等同于 GEO 效果保证。

**6. 文档存在多版本路径，可能带来重复内容问题**
检索到 `/docs/zh/latest/...` 与 `/docs/zh/development/...` 两套路径指向同一篇"探索 openUBMC"内容 [2][6]，另有 `/docs/zh/latest/getting_started/explore_openubmc` [6]。多版本/多路径并存若缺少 canonical 与重定向管理，可能分散 AI 的引用权重。文档仓中确有 `docs-redirects.yaml` 重定向文件 [26]，但检索结果未展示其具体规则。

##### 结论

openUBMC 官网在 GEO 上**已具备较好的基础**：部署了内容质量不错的双语 llms.txt [3]、文档结构清晰、实体描述一致、事实密度较高 [7][15]，并额外提供了 MCP 工具供 AI Agent 调用 [25]，这在开源项目官网中属于较领先的做法。

**主要短板**在于：llms.txt 未置于根目录且内容有截断/格式瑕疵 [3]、robots.txt 与 sitemap.xml 的公开证据缺失 [11]、结构化数据（JSON-LD/Schema）部署情况无法确认 [15]、多版本路径可能造成内容分散 [2][6]。此外需注意，llms.txt 本身并非正式标准，Google 明确表示不使用 [12]，因此不能把 llms.txt 的存在等同于 GEO 成效。

**建议**：如需准确评估，应直接抓取 `openubmc.cn/robots.txt`、`/sitemap.xml`、页面 HTML 源码中的 JSON-LD，并用多个生成式引擎实测品牌/技术问题的引用情况——这些均超出本次检索结果所能提供的范围。

#### q_003 openUBMC官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 2 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/Introduction.html
  2. https://www.openubmc.cn/docs/llms.txt

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

**结论：未找到依据。** 检索结果中没有任何资料说明 openUBMC 官网（www.openubmc.cn）是否采用静态化页面（SSG/预渲染）方式构建或部署，因此无法确认。

检索到的相关信息仅限于官网的内容组织方式，可作为间接参考：

- 官网文档中心的内容来自 openUBMC/docs 仓，docs 目录下的内容会展示于官网，其下设有 zh 和 en 两个子目录，分别存放中文与英文文档，目录结构严格参照官网呈现的目录层级规划设置 [15]。
- 文档发布机制依赖各模块的目录结构文件（_toc.yaml），这些配置文件存于 openUBMC/docs 仓，由 DOC SIG 集中管理 [15]。
- 官网提供 llms.txt 文件，用于向大模型说明文档站点内容与中英文文档入口 [3]。

以上只说明官网文档由仓库中的 Markdown 内容与目录配置驱动生成，**并未说明其渲染/部署方式是否为静态站点**。如需确认，建议直接查看官网页面源码、响应头，或查询 openUBMC 官网前端仓库的构建配置。

## 说明

- 本维度为纯数据采集（监控自定义问题集在 AI 平台的反馈），不做合规判定、不提 issue；引用为答案中 `[n]` 标注实际引用的 URL，`searched_urls`（搜索命中全集）见 responses JSON。
- 三平台均为 OpenAI 兼容 API + tavily function calling（模拟联网问答），与各平台 web 端搜索行为不完全等同，跨平台结论不直接对比 web 端。
- 完整数据：`scheduled-reports/ai-responses/2026-12-26/responses/<问题集>.json`（GEO-Assessment responses.json 兼容格式）。

> 注：本报告由 scripts/checks/collect-ai-responses.mjs 自动生成（同批次数据见 scripts/stats/ai-responses-stats.json）。问题集维护约定见 question-sets/README.md。
