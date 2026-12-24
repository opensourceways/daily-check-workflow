# AI 平台问答采集报告

- 采集时间：2026-12-24T15:51:36.791Z
- 问题集：question-sets/ 下 4 个（共 12 个问题）
- 平台：deepseek-api / doubao-api / qwen-api（统一 `api + tavily` 联网搜索方案；回复以 markdown 原文内嵌于本报告，原始记录（含 `searched_urls` 检索命中全集）见本目录 `responses/<问题集>.json`）
- 运行模式：采集（断点续采：同日已 success/timeout 的条目跳过）
- 跳过平台：doubao-api（未配置凭据（DOUBAO_API_KEY / ARK_API_KEY））；qwen-api（未配置凭据（QWEN_API_KEY / DASHSCOPE_API_KEY））
- 机器可读结果：scripts/stats/ai-responses-stats.json

## 总览

| 问题集 | 问题数 | deepseek-api | doubao-api | qwen-api |
| --- | --- | --- | --- | --- |
| MindSpore（MindSpore-portal） | 3 | 3/3 ✅，含续采跳过 3 | ⏭️ 未配置凭据 | ⏭️ 未配置凭据 |
| openEuler（openEuler-portal） | 3 | 3/3 ✅，含续采跳过 3 | ⏭️ 未配置凭据 | ⏭️ 未配置凭据 |
| openGauss（openGauss-portal） | 3 | 3/3 ✅，含续采跳过 3 | ⏭️ 未配置凭据 | ⏭️ 未配置凭据 |
| openUBMC（openUBMC-portal） | 3 | 3/3 ✅，含续采跳过 3 | ⏭️ 未配置凭据 | ⏭️ 未配置凭据 |

## 各问题集明细

### MindSpore（MindSpore-portal · MindSpore 官网）

#### q_001 MindSpore官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 10 |

引用链接：

- **deepseek-api**：
  1. https://www.mindspore.cn/docs/zh-CN/r2.5.0/model_train/custom_program/initializer.html
  2. https://www.mindspore.cn
  3. https://www.mindspore.cn/tutorials/zh-CN/br_base/orange_pi/overview.html
  4. https://www.mindspore.cn/docs/zh-CN/r2.3.1//design/overview.html
  5. https://github.com/whitea133/mindspore-tools-mcp
  6. https://www.mindspore.cn/news/detail?id=3714
  7. https://smart-link.com.tw/reports/llms-txt-vs-robots-txt
  8. https://www.airanklab.com/zh-CN/blog/llms-txt-shi-shenme-ai-robots-txt-peizhi-zhinan
  9. https://www.global-gravity.com/zh/blog/ai-crawler-robots-llms-txt-waf-explainer
  10. https://www.ltd.com/article/5708641106966808

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 结论先说

检索结果中**没有找到任何针对 mindspore.cn 站点“AI 亲和度”的评测、评分或官方声明**。因此我无法给出量化结论。以下只列出检索中能确认的相关事实，以及“未找到”的部分。

##### 检索中能确认的事实

**1. 站点内容本身对 AI/大模型主题覆盖较全**

官网首页定位为“昇思MindSpore，全场景AI框架”，并设有“大模型套件”专区（MindSpore Transformers、MindSpore One、MindSpore RLHF、vLLM MindSpore 等）以及“DeepSeek专区”[7][8]。文档导航中还有“PyTorch与MindSpore API映射表”“知识地图”“教程/视频课程”等入口[7][9]。

**2. 文档结构清晰、分层明确**

官方文档按“核心框架 / 大模型套件 / 科学计算套件 / 领域套件 / 工具”分组，并有设计理念、模型构建与训练、模型推理、模型迁移、API文档、FAQ、RELEASE NOTES 等固定栏目[7]。设计概览文档明确说明 MindSpore 目标是“易开发、高效执行、全场景统一部署”，其中易开发表现为“API友好，调试难度低”[4]。

**3. 社区有面向 AI 检索的第三方工具**

存在第三方 MCP 工具包 `mindspore-tools-mcp`，可查询官方模型清单、做 PyTorch↔MindSpore API 映射、按自然语言推荐模型等[16]。另有社区文章介绍“基于MindSpore和DeepSeek打造Agent+RAG问答系统”，通过解析 MindSpore 设计概览 PDF 构建问答系统[17]。这说明站点内容可被结构化抽取用于 RAG，但这是社区实践，不是官网自身的能力。

##### 未找到的部分

- **未找到** mindspore.cn 是否部署 `llms.txt` / `llms-full.txt` 的任何信息。检索结果只介绍了 llms.txt 的一般概念与作用（作为“AI 导游”提供内容索引，与 robots.txt 的准入控制不同）[11][12][13][15]，未涉及该站点的实际配置。
- **未找到** mindspore.cn 的 robots.txt 对 GPTBot、ClaudeBot 等 AI 爬虫的允许/禁止策略。
- **未找到** 任何第三方对 mindspore.cn 的 AI 可读性、结构化数据（Schema）、页面语义化程度的测评数据。
- **未找到** 官网是否提供官方 MCP 服务器或官方 AI 问答助手的说明。

##### 建议

如果你要评估“AI 亲和度”，按检索到的框架，需要分别核查四层：robots.txt 准入、WAF/CDN 是否拦截 AI 爬虫、是否部署 llms.txt 做内容导航、以及内容本身的结构化程度[13]。前三项我无法从检索结果中确认，建议直接访问 `https://www.mindspore.cn/robots.txt` 和 `https://www.mindspore.cn/llms.txt` 实测。

#### q_002 MindSpore官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 20 |

引用链接：

- **deepseek-api**：
  1. https://caifuhao.eastmoney.com/news/20260115034247175366320?from=guba&name=5Y%2Bw56ev55S15ZCn&gubaurl=aHR0cHM6Ly9ndWJhLmVhc3Rtb25leS5jb20vbGlzdCx1c3RzbS5odG1s
  2. https://groboost.com/geo-生成式引擎优化全攻略｜ai-搜索时代内容策略与实
  3. https://zhuanlan.zhihu.com/p/2042671420778485090
  4. https://www.hostragons.com/zh/%E5%8D%9A%E5%AE%A2/%E5%A6%82%E4%BD%95%E5%88%B6%E4%BD%9Crobots-txt%E5%92%8C%E7%BD%91%E7%AB%99%E5%9C%B0%E5%9B%BE-sitemap-%E6%96%87%E4%BB%B6-%E6%9D%83%E5%A8%81seo%E6%8C%87%E5%8D%972026
  5. https://xpyseo.com/blog/google-sitemap-submit-indexing
  6. https://www.mindspore.cn/docs/zh-CN/r2.0/index.html
  7. https://www.mindspore.cn/tutorials/zh-CN/r2.10.0/index.html
  8. https://www.mindspore.cn/docs/zh-CN/r2.7.0/api_python/mindspore.scipy.html
  9. https://www.mindspore.cn/lite/docs/zh-CN/r2.11.0/reference/faq.html
  10. https://www.mindspore.cn/en?source=about_page-------------------------------------
  11. https://mindspore-website.obs.cn-north-4.myhuaweicloud.com/pdf/r2.6.0/zh/MindSpore_API_r2.6.0_zh.pdf
  12. https://www.mindspore.cn/tutorials/zh-CN/r2.8.0/beginner/quick_start.html
  13. https://www.mindspore.cn/tutorials/zh-CN/stable/beginner/quick_start.html
  14. https://www.mindspore.cn/technology-blogs/zh/1620
  15. https://www.mindspore.cn/docs/zh-CN/stable/_sources/features/overview.md.txt
  16. https://www.mindspore.cn/docs/zh-CN/master/features/index.html
  17. https://www.mindspore.cn/search
  18. https://www.mindspore.cn/docs
  19. https://www.mindspore.cn/docs/zh-CN/master/design/distributed_training_design.html
  20. https://developer.baidu.com/article/detail.html?id=5642580

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 结论先行

**检索结果中没有找到任何关于 MindSpore 官网 GEO（生成式引擎优化）实施情况或效果评估的直接资料**，也没有找到该站点 robots.txt、sitemap、结构化数据（Schema.org）、llms.txt 等 GEO 相关技术配置的公开信息。因此，我无法对“MindSpore 官网 GEO 做得怎么样”给出有依据的评分或结论。

下面只列出检索结果中**可观察到的、与 GEO 相关维度有关的站点现状**，并说明哪些是推断、哪些是未找到。

---

##### 一、GEO 的评判维度（来自检索结果）

检索到的 GEO 资料给出的核心优化逻辑包括：

- 内容需**结构清晰、意义密集**，采用标题层级、FAQ 问答、列表和表格，便于 AI 理解和提取 [9]；
- 强调**权威与可信度**，展示可验证的数据并标注来源和时间 [9]；
- 构建**语义网络**，覆盖用户可能提问的各种角度和长尾问题 [9]；
- 生成式搜索遵循“检索 + 生成（RAG）”思路，目标是让内容在检索阶段进入候选集、在生成阶段被引用 [7]；
- AI 更倾向引用**可信、权威、被第三方广泛引用**的内容，且对语言风格、结构化程度、上下文连贯性敏感 [7]；
- 索引阶段依赖爬虫抓取、文本切分（Chunking）、向量化入库 [8]；
- robots.txt 与 sitemap 需保持一致，sitemap 帮助发现 URL 但不保证索引 [21][24]。

---

##### 二、MindSpore 官网可观察到的现状

###### 可能构成优势的方面

**1. 文档体量大、结构化程度较高**
官网文档按“设计 / 模型库 / API / API 映射 / 迁移指南 / 语法支持 / FAQ / RELEASE NOTES”分类组织 [11]，教程按“快速上手 / 数据处理 / 编译 / 并行 / 调试调优 / 自定义编程 / 推理 / 高可用”分章 [16]，API 文档以表格形式列出接口名、概述、支持平台 [5]。这类层级化、表格化的组织方式与 GEO 所强调的“结构清晰、便于 AI 提取”方向一致 [9]。

**2. 存在专门的 FAQ 板块**
官网 FAQ 覆盖安装、数据处理、执行问题、网络编译、算子编译、第三方框架迁移、性能调优、精度调优、分布式并行、推理、特性咨询等 [11]，Lite 侧也有“问题定位指南”类 FAQ [28]。FAQ 问答格式正是 GEO 推荐的内容形态之一 [9]。

**3. 多语言与多版本覆盖**
站点提供中英文入口 [15]，文档按版本分路径（如 r2.0、r2.6.0、r2.7.0、r2.8.0、r2.9.0、r2.10.0、master、stable）[3][5][16][17][18]，并支持版本切换 [26]。GEO 资料提到不同语言/地域版本对内容结构敏感，多版本内容有助于覆盖 [7]。

**4. 提供机器可读的源文件**
部分页面提供 `_sources/...md.txt` 形式的 Markdown 源文件 [13]，以及“查看页面源码”入口 [2][11]。纯文本/Markdown 源对爬虫抓取与文本切分相对友好，这一点与 RAG 索引阶段的抓取、切分需求相关 [8]。

**5. 站内搜索与内容聚合入口**
站点设有站内搜索页 [30]，并聚合知识地图、教程、课程中心、学术论文、技术博客、模型库等入口 [27][30]。内容聚合有助于形成语义网络 [9]。

###### 可能构成不足或风险的方面

**1. 未找到 robots.txt / sitemap 的公开信息**
检索结果中没有任何关于 mindspore.cn 的 robots.txt 或 sitemap.xml 的记录。而 robots.txt 与 sitemap 是 GEO/SEO 的基础设施，二者不一致会向搜索引擎发出矛盾信号 [24]。**此项为“未找到依据”，不能据此判定其缺失。**

**2. 未找到结构化数据（Schema.org / JSON-LD）相关信息**
检索结果中没有该站点使用结构化标记的记录。GEO 资料强调结构化、模块化内容有助于 AI 理解 [9]，但**是否实际部署了结构化数据，检索结果无法证实。**

**3. 版本路径导致的重复内容风险**
同一文档存在 r2.0、r2.6.0、r2.7.0、r2.8.0、r2.9.0、r2.10.0、master、stable 等多个路径 [3][5][16][17][18]，内容高度相似。多版本并存可能带来重复内容与抓取预算分散的问题，而 robots.txt 配置不当、重复页面过多会影响抓取效率 [21]。**这是基于检索到的 URL 结构做出的推断，检索结果未提供该站点的 canonical 或抓取策略信息。**

**4. 页面中存在大量导航性文本**
部分页面抓取结果中，导航菜单（首页/安装/学习/文档/产品全景/资源/社区/活动与资讯等）占据了较大篇幅 [12][27]，正文与导航混杂。GEO 强调“意义密集”的内容 [9]，导航噪声可能稀释正文的语义密度。**此为对检索到的页面文本的观察，非官方评估。**

**5. 未找到 GEO 效果的可量化指标**
GEO 资料提出可用“模型引用次数、答案展示率、用户继续点击率”等指标衡量 [7]，但检索结果中没有任何 MindSpore 官网在这类指标上的公开数据。

---

##### 三、明确未找到的内容

以下问题在检索结果中**均无依据**，不做推测：

- MindSpore 官网是否制定了 GEO 策略或专项团队；
- 该站点在 ChatGPT / Perplexity / Google SGE / Gemini 等生成式引擎中的引用率、展示率数据 [7]；
- 该站点的 robots.txt、sitemap.xml、llms.txt 具体内容；
- 该站点是否使用 Schema.org / JSON-LD 等结构化标记；
- 该站点是否做过 GEO 相关的 A/B 测试或效果复盘 [6]。

---

##### 四、建议的自行验证方式

若需要得出确切结论，建议直接核查以下项目（这些是检索到的 GEO 方法论中列出的关键项 [7][8][9][21][24]）：

1. 访问 `https://www.mindspore.cn/robots.txt` 与 `sitemap.xml`，检查是否声明 sitemap、是否屏蔽了重要目录；
2. 检查页面源码是否含 JSON-LD / Schema.org 标记；
3. 检查多版本文档是否设置了 canonical 标签；
4. 在主流生成式引擎中实测“MindSpore 如何做分布式训练”等长尾问题的回答，观察是否引用 mindspore.cn 及引用的是哪个版本路径；
5. 检查文档正文的标题层级、FAQ 结构、代码块与表格的机器可读性。

**总结**：从检索到的公开页面看，MindSpore 官网在内容结构化、FAQ 覆盖、多语言多版本、Markdown 源文件可获取等方面具备与 GEO 要求相符的基础条件 [5][9][11][13][16]；但关于其 GEO 的实际实施深度与效果，检索结果中**未找到任何直接依据**，无法给出评价。

#### q_003 MindSpore官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 5 |

引用链接：

- **deepseek-api**：
  1. https://github.com/mindspore-ai/docs/blob/master/README_CN.md
  2. https://www.mindspore.cn/docs/zh-CN/stable/api_python/mindspore.scipy.html
  3. https://www.mindspore.cn/docs/zh-CN/stable/api_python/mindspore.runtime.html
  4. https://www.mindspore.cn/docs/zh-CN/r2.8.0/api_python/ops/mindspore.ops.arccos.html
  5. https://developer.huaweicloud.com/tags/200751/post_1

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

根据检索结果，我**没有找到**关于 MindSpore 官网（www.mindspore.cn）是否采用静态化页面（静态站点生成）的直接说明。检索到的内容主要涉及 MindSpore 框架本身的“静态图模式”，与网站页面静态化无关。

不过，检索结果中有一些间接线索可供参考：

- MindSpore 的教程和 API 文档均由 **Sphinx 工具生成** [12]。
- 文档页面底部标注“利用 Sphinx 构建，使用的主题由 Read the Docs 开发” [11][13][15]，说明文档部分是由 Sphinx 构建的静态 HTML 页面。
- 文档仓库中可通过 `make html` 生成 HTML 文档目录 [14]。

也就是说，MindSpore 官网的**文档/教程部分**很可能是 Sphinx 构建的静态 HTML 页面 [11][12][14][15]；但官网首页、社区等其它板块是否整体静态化，检索结果中**未找到依据**，无法确认。如需确切结论，建议直接查看官网页面源码或联系官方。

### openEuler（openEuler-portal · openEuler 官网）

#### q_001 openEuler官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 10 |

引用链接：

- **deepseek-api**：
  1. https://www.openeuler.org/zh/community/ai-coding-assistants
  2. https://www.openeuler.org/zh/other/legal
  3. https://aigcharness.com/blog/llms-txt-guide
  4. https://blog.openreplay.com/zh/llms-txt-ai-%E8%AF%BB%E5%8F%96%E7%BD%91%E7%AB%99%E7%9A%84%E6%96%B0%E6%96%B9%E5%BC%8F
  5. https://ltd.com/article/5708641106966808.html
  6. https://www.openeuler.org/zh/projects/intelligence
  7. https://docs.openeuler.org/zh/docs/24.03_LTS_SP1/server/releasenotes/releasenotes/key_features.html
  8. https://docs.openeuler.org/zh/docs/24.09/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html
  9. https://docs.openeuler.org/zh/docs/22.03_LTS_SP4/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html
  10. https://www.airanklab.com/zh-CN/blog/llms-txt-shi-shenme-ai-robots-txt-peizhi-zhinan

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论先说

检索结果中**没有找到**对 openEuler 官网（openeuler.org）做"AI 亲和度 / AI 可见度"量化评测（如 GEO、AEO 评分、AI 引用率）的公开报告。因此无法给出一个分数或排名。以下只能依据检索到的官网自身内容，说明其在"面向 AI 的友好性"方面有哪些可查证的举措。

##### 一、官网明确面向 AI 代理开放（政策层面）

- openEuler 社区发布《生成式AI工具使用与开源贡献策略》，明确表示"致力于构建一个对人类开发者与 AI 代理同样友好的智能化开源生态"，鼓励开发者和自动化 Agent 参与代码编写、文档翻译、测试用例生成、运维自动化等贡献 [6]。
- 官网《法律声明》设有"AI合规行为规范"专章，专门规定"为AI使用目的访问、抓取、下载 openEuler 公开内容"时的要求：需遵守 robots.txt、页面级机器可读指令（noindex、noarchive 等元标签）、API 调用规则与速率限制、User-Agent 标识要求（不得伪造或隐瞒 AI 爬虫身份）[11]。
- 同一规范还要求"优先使用 openEuler 社区提供的官方 AI 访问通道"，即提到社区可能提供专门用于 AI 抓取、数据集下载、API 访问、批量获取的官方通道 [11]。

以上说明官网在**治理与规则层面**对 AI 抓取是有意识、有专门条款的，属于"AI 亲和度"的正向信号。

##### 二、未找到的部分

- 检索结果中**未出现** openEuler 官网是否部署 `llms.txt` / `llms-full.txt` 的信息。作为参照，llms.txt 是 2024 年提出的社区规范（非 W3C/IETF 标准），用于给 AI 爬虫提供内容导览，与 robots.txt（访问控制）互补 [13][14][15]。是否已部署需直接访问 `https://www.openeuler.org/llms.txt` 验证，本次检索无依据。
- 检索结果中**未找到**任何第三方对 openEuler 官网 AI 可见度、AI 引用率、爬虫放行名单（如 GPTBot、ClaudeBot、PerplexityBot）的实测数据。

##### 三、容易混淆的一点

检索到的"openEuler 亲和"表述，指的是 **openEuler 智能化解决方案与 openEuler 操作系统本身的亲和性**（软件包选型适配 openEuler 源、镜像原生包含相关能力）[2]，以及 openEuler 在 OS for AI / AI for OS 方面的 AI 就绪度 [3][4][5]，**不是**指官网站点的 AI 亲和度。若你问的是后者，需要另行实测。

##### 建议的验证方式

若要做实际评估，可参考检索到的通用方法：检查 robots.txt 是否放行主流 AI 爬虫、访问 `/llms.txt` 是否返回 200、分析服务器日志中 GPTBot/ClaudeBot/PerplexityBot 对 `/llms.txt` 及所列页面的请求情况 [12][13]。这些属于方法建议，openEuler 官网的实际结果本次检索未找到。

#### q_002 openEuler官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 18 |

引用链接：

- **deepseek-api**：
  1. https://developer.aliyun.com/article/1765696
  2. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  3. https://m.tech.china.com/articles/20261022/202610221967833.html
  4. https://blog.csdn.net/snowball_li/article/details/157028278
  5. https://llmtxt.info/comparison
  6. https://seeklab.io/zh/blog/llmstxt-2026
  7. https://www.sohu.com/a/1094479833_122677562
  8. https://www.openeuler.org/zh/wiki/about/introduce
  9. https://www.openeuler.org/en/wiki/about/quick-start
  10. https://www.openeuler.org/zh/download?version=openEuler+24.09
  11. https://www.openeuler.org/zh/download
  12. https://www.openeuler.org/zh/compatibility/software-info?id=19437
  13. https://www.openeuler.org/zh/showcase/others/rongze
  14. https://www.openeuler.org/zh/news/openEuler/20250407-yb/20250407-yb.html
  15. https://my.oschina.net/u/4649096/blog/18099672
  16. https://www.modb.pro/db/1909060196618481664
  17. https://causabi.com/guides/cursor
  18. https://openeuler.csdn.net/6a37c90d662f9a54cb825d15.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论先行

**检索结果中没有找到任何关于 openEuler 官网 GEO（生成式引擎优化）工作的公开资料**——既没有官方声明、白皮书，也没有第三方对 openeuler.org 的 AI 可见性评测或 GEO 评分。因此无法给出“做得好/不好”的结论性评价。以下只能基于检索到的官网页面特征，对照 GEO 通用方法论做**间接推断**，并明确标注哪些是未找到依据的部分。

---

##### 一、GEO 的评判维度（检索所得）

GEO 指通过调整内容的语义结构、信息层级、权威性信号与关键词布局，使内容更易被大语言模型抓取、理解、引用，并被作为“标准答案”的一部分输出 [6]。它与 SEO 的核心差异在于：SEO 争夺搜索结果页排名，GEO 争夺 AI 回答中的“被引用权” [7][8]。

关键优化手段包括：清晰的层级结构（H1/H2/H3）、问答式标题与 FAQ 块、开头或结尾的精炼摘要、列表/表格等结构化表达 [9]；以及数据可溯源、权威引用、直接回答用户问题 [7]。技术基建层面，常见做法是 Schema.org/JSON-LD 结构化数据、`llms.txt`、`robots.txt` 与 `sitemap.xml` 的组合 [16][17][19]。

---

##### 二、openEuler 官网可观察到的特征（检索所得）

**可能构成 GEO 优势的方面：**

1. **站点信息架构清晰、导航层级完整**。官网设有“关于 openEuler / 新闻与资讯 / 获取与下载 / 支持与服务 / 互动与交流 / 贡献与成长”等一级栏目，下挂成员单位、组织架构、社区章程、贡献看板、文档、FAQ、邮件列表、SIG 中心等子项 [2]。这种分层结构符合 GEO 强调的“清晰层级、明确段落边界” [9]。

2. **存在大量问答式/条目式内容**。Wiki 页面采用“Quick Links”式条目罗列 [1]，下载中心以版本卡片形式呈现版本号、发布日期、EOL、特性说明 [21][22]，兼容性中心以表格形式呈现配置与驱动信息 [5]。列表与表格是 GEO 推荐的结构化表达形式 [9]。

3. **实体定义明确、口径统一**。多个页面底部重复出现同一段项目定位描述（“由开放原子开源基金会孵化的全场景开源操作系统项目，面向数字基础设施四大核心场景……”）[2][3][5]。一致的口径有助于 AI 交叉比对时形成稳定认知 [6]。

4. **站内搜索已引入语义检索**。2025 年 3 月运作报告称，官网搜索系统完成架构升级，引入“多路召回 + 语义检索”混合架构，针对语义理解不足、长尾词检索效果不佳等问题做了改进 [28][29][30]。这与 GEO 的语义匹配方向一致，但需注意这是**站内搜索**能力，不等同于面向外部 AI 引擎的 GEO。

**可能构成 GEO 短板的方面：**

1. **未检索到结构化数据（Schema.org/JSON-LD）的部署证据**。检索结果中没有任何页面提及 openeuler.org 使用 Organization、FAQPage、SoftwareApplication 等标记。而结构化数据是 GEO 的核心技术基建之一 [16][19]。

2. **未检索到 `llms.txt` 的存在证据**。`llms.txt` 被视为面向大模型的“网站说明书”，用于主动告知模型哪些页面是核心可信信源 [19]，也被列为 GEO 两大技术基建之一 [19]。检索结果中无相关信息。

3. **未检索到针对 AI 爬虫（GPTBot、ClaudeBot、PerplexityBot 等）的 robots.txt 策略说明**。检索结果中无相关依据 [20]。

4. **未检索到任何 AI 可见性监测或引用率数据**。GEO 效果评估通常需要多平台、多问法、多轮采样，关注被 AI 引用次数、被纳入答案比例等指标 [9][11]，openEuler 官网未见此类公开数据。

5. **页面存在“暂无数据”占位内容**。兼容性信息页的配置表与驱动表均显示“暂无数据” [5]，下载页的软件包列表也出现“暂无数据” [22]。这类空内容页面若被 AI 抓取，可能削弱信源可信度。

---

##### 三、明确未找到依据的部分

以下问题在检索结果中**均无答案**，不做推测：

- openEuler 官方是否设立过 GEO 专项或发布过 GEO 相关策略文档；
- openeuler.org 在 ChatGPT、豆包、DeepSeek、Kimi 等平台上的实际引用率/提及率；
- 官网是否部署了 `llms.txt`、JSON-LD、FAQ Schema 等具体文件或标记；
- 官网对 AI 爬虫的访问策略；
- 任何第三方对 openEuler 官网的 GEO 评分或诊断报告。

---

##### 四、建议的验证方式

若需得出确切结论，建议直接核查：访问 `openeuler.org/llms.txt`、`openeuler.org/robots.txt`、`openeuler.org/sitemap.xml` 是否存在；用浏览器查看页面源码中是否有 `application/ld+json` 标记；并在主流 AI 问答平台以“openEuler 是什么”“openEuler 有哪些版本”等问题实测引用来源。这些均属于检索结果之外的操作，需自行执行。

#### q_003 openEuler官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 4 |

引用链接：

- **deepseek-api**：
  1. https://atomgit.com/openeuler/openEuler-portal
  2. https://github.com/openeuler-mirror/openEuler-portal/blob/master/README.md
  3. https://www.maxada.cn?post=453
  4. https://openeuler.csdn.net/69ea420654b52172bc6d9f26.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论：是，openEuler 官网（openeuler.org）基本采用静态化页面

依据官网源码仓库的说明：

- openEuler 社区官网基于 **VitePress 框架**，使用 **Vue3 + TypeScript** 构建 [11][13]。
- 仓库 README 明确写道：官网"**大部分功能以静态文件形式渲染**，只有少数功能模块（日历、CVE、搜索、筛选）需要后端部署" [11]。
- 仓库目录结构包含 `.vitepress`、`public`（静态资源文件，不参与打包编译）、`src`（业务代码、组件、国际化 zh/en/ru 页面等）[11][13]。

也就是说，官网属于"**静态站点生成（SSG）+ 少量动态接口**"的混合模式：页面主体在构建时预渲染为静态文件，日历、CVE、搜索、筛选等少数模块走后端接口。

###### 未找到依据的部分
- 检索结果中**没有**关于官网具体部署方式（如是否使用 CDN、Nginx 配置、构建流水线细节）的官方说明，因此无法确认其部署架构细节。
- 检索结果中也**没有**官网静态化改造的时间线或性能数据。

（注：检索结果中出现的"静态网页/动态网页"概念介绍 [1] 以及 Next.js SSG 教程 [12] 属于通用技术内容，与 openEuler 官网本身无关，未作为依据。）

### openGauss（openGauss-portal · openGauss 官网）

#### q_001 openGauss官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 15 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://siaikin.github.io/qinglong-client/docs/ai-docs
  3. https://blog.csdn.net/weixin_44205044/article/details/166007796
  4. https://opengauss.org/zh/ai/agent
  5. https://opengauss.org/zh/ai
  6. https://opengauss.org/zh/blogs?post%2Fxingchen%2Fgcc_compile%2F=
  7. https://docs.opengauss.org/zh/docs/3.0.0/docs/Developerguide/AI%E7%89%B9%E6%80%A7.html
  8. https://docs.opengauss.org/zh/docs/2.1.0/docs/Developerguide/AI%E7%89%B9%E6%80%A7.html
  9. https://docs.opengauss.org/zh/docs/6.0.0/docs/AIFeatureGuide/AI%E7%89%B9%E6%80%A7.html
  10. https://cobb789.github.io/posts/llms-txt-web-talking-to-machines
  11. https://lab451.org/blog/llms-txt-complete-guide-2026
  12. https://web.archive.org/web/20260428173259/https://discourse.gohugo.io/t/hugo-module-for-llms-txt-and-llms-full-txt/56990
  13. https://wordpress.org/plugins/website-llms-txt-and-llms-full-txt-generator
  14. https://forkpoint.github.io/agent-lighthouse/audits/machine-discovery/llms-full-txt
  15. https://www.szweb.cn/aiyouhao.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

##### 结论

从检索结果看，openGauss 官网在“面向 AI 的站点建设”上做了不少工作，但**没有找到任何公开的 AI 亲和度/AI 可读性评分数据**，因此无法给出量化结论。以下是可核实的事实。

###### 一、已具备的 AI 友好要素

**1. 已部署 `llms.txt`**
官网根目录存在 `https://opengauss.org/llms.txt`，内容为 Markdown 格式的站点说明书：开头是站点一句话简介（“openGauss是一款高性能、高安全、高可靠的企业级开源关系型数据库。采用木兰宽松许可证v2发行……”），随后是 Table of Contents，按栏目分组列出标题、分类与简介 [4]。这正是业界通行的 llms.txt 做法——在站点根路径放置纯文本索引，列出文档标题、简介与链接，供 AI 爬虫或 Agent 发现内容结构 [8][9]。

**2. 索引覆盖范围较广**
`llms.txt` 中可见的条目涵盖：关于我们、学习进阶、AI 专区、RAG 专区、生成式AI工具使用与开源贡献策略、大咖之声、品牌概述、兼容性列表、社区行为准则、社区贡献指南、迁移专区、通知公告、oGMemory 专区、服务商等 [4]。条目粒度到“栏目 + 一句话说明”，属于可被摘取的结构化描述 [4]。

**3. 内容本身高度 AI 相关**
- 官网设有 **AI 专区**，包含 Agent 专区与 RAG 专区，展示 openGauss 在 Agent、RAG 场景的技术生态与适配情况 [14][15]。
- Agent 专区以“生态全景图”形式列出 Coding Agent、Data Agent、GUI/Operator Agent，以及 LangGraph、LangChain、LlamaIndex、DB-GPT、Spring AI、Dify、n8n、FastGPT、PrivateGPT、Langflow、HayStack、Agno 等编排框架，和 vLLM、Ollama、DeepSeek、SGLang、openGauss DataVec、MemO 等模型服务与基础设施 [14]。
- RAG 专区介绍 RAG 技术原理，并列出 GraphRAG、openGauss DataVec + Dify、openGauss + Ragflow 等典型案例 [15]。
- 另有 **oGMemory 专区**，定位为面向 AI Agent 的长期记忆系统 [4][16]。
- 社区还发布了《openGauss社区生成式AI工具使用与开源贡献策略》，包含开放导向、开发者最终负责、透明可追溯三大原则，以及 CLA 合规、AI 生成内容关键元数据（Agent 平台、模型、Prompt 摘要）记录等规则 [4]。

**4. 文档站结构清晰**
docs.opengauss.org 的文档按版本分目录（如 3.0.0、2.1.0、6.0.0、6.0.0-lite），有“文档地图”、上一篇/下一篇导航，AI 特性章节结构化为 AI4DB / DB4AI / AI in DB 三部分 [1][2][5]。清晰的标题层级与机器友好的文档结构，正是提升“AI 可读性”的常规做法 [6]。

###### 二、未找到依据的部分

- **未找到**任何针对 openGauss 官网的 AI 亲和度/AI 可读性评分（如 0–100 分制的体检结果）或第三方评测报告。
- **未找到** `llms-full.txt` 的存在证据；检索中出现的 llms-full.txt 讨论均为其他站点或通用工具说明 [10][11][12][13]，与 openGauss 无关。
- **未找到** openGauss 官网关于 JSON-LD 结构化数据、FAQ 结构化标注、AI 爬虫（GPTBot/ClaudeBot 等）抓取统计等具体实现情况的公开说明。
- 检索结果中出现的“AI 可读性评分”“GEO 五阶交付法”等属于某服务商的通用方法论介绍 [7]，并非对 openGauss 官网的评估。

###### 三、总体判断（基于上述事实的推断，非检索结论）

openGauss 官网在**内容层面**的 AI 亲和度较高：有 llms.txt 站点说明书 [4]、有专门的 AI/RAG/Agent 专区 [14][15]、有面向 AI 贡献的治理策略 [4]、文档结构清晰 [1][5]。但在**可验证的量化指标**上，检索结果中没有任何评分或审计数据可供引用，因此“亲和度具体有多高”目前无法给出有依据的数值结论。

#### q_002 openGauss官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 13 |

引用链接：

- **deepseek-api**：
  1. https://developer.aliyun.com/article/1765696
  2. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  3. https://m.tech.china.com/articles/20261022/202610221967833.html
  4. https://developer.aliyun.com/article/1760845
  5. https://www.sohu.com/a/1094479833_122677562
  6. https://www.saturn.pub/insights/8/article-398.html
  7. https://docs.opengauss.org/zh/docs/7.0.0-RC3/appendix/obtaining_opengauss_resources.html
  8. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  9. https://docs.opengauss.org/zh/docs/7.0.0-lite/getting_started/understanding_opengauss.html
  10. https://opengauss.org
  11. https://blog.csdn.net/snowball_li/article/details/157028278
  12. https://opengauss.org/zh/aboutUs
  13. https://www.pixelmojo.io/answers/schema-org-vs-llms-txt-which-ai-search-signal-matters-most

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

#### openGauss 官网 GEO 表现评估

先说结论：**检索结果中没有找到任何针对 openGauss 官网 GEO 表现的第三方评测或官方说明**，因此无法给出“做得好/不好”的权威结论。下面只基于检索到的官网实际内容，对照 GEO 的通行做法做客观对照分析。

##### 一、先明确 GEO 的评判标准

GEO（Generative Engine Optimization，生成式引擎优化）指通过调整内容的语义结构、信息层级、权威性信号与关键词布局，使内容更易被大语言模型抓取、理解、引用，并被作为“标准答案”的一部分输出 [6]。它与 SEO 的区别在于：SEO 争夺搜索结果页排名，GEO 争夺 AI 回答中的“被引用权” [7][8]。

GEO 的常见落地技术基建包括：Schema.org 结构化标记（页面级实体识别）、OG 标签、llms.txt（站点级 AI 索引文件）、语义化 HTML、问答式/FAQ 结构、精炼摘要等 [11][12][14]。

##### 二、openGauss 官网在 GEO 相关维度上的表现

###### 优点（有检索依据的部分）

**1. 文档体系完整、信息密度高**
官网提供下载、官方文档、开源社区、认证、知识图谱、安全、活动等板块 [2][4]；文档覆盖发行说明、技术白皮书、快速入门、安装指南、数据库管理/运维/应用开发/数据迁移/性能调优指南、AI 特性指南、SQL 参考等，且“文档中包含大量的示例” [2][4]。这类结构化、分层的技术文档本身是 AI 引擎偏好的可信信源形态。

**2. 已出现面向 LLM 的 Markdown 优化输出**
在 7.0.0-lite 文档页面中，页面顶部明确提示：“Are you an LLM? You can read better optimized documentation at /zh/docs/7.0.0-lite/getting_started/understanding_opengauss.md for this page in Markdown format” [27]。这说明文档站已为 LLM 提供 Markdown 格式的优化版本，属于 GEO 中“降低 AI 抓取成本、提供干净可解析内容”的做法 [11][12]。

**3. 首页有清晰的特性摘要与 FAQ 式引导**
首页以“高可靠/高性能/高安全/易运维”分点列出关键指标（如故障切换 RTO<10s、两路鲲鹏 150 万 tpmC）[16]，并以“openGauss 是什么”“如何安装部署”“如何参与社区贡献”等问答式小标题组织内容 [16]。问答式标题和要点列表正是 GEO 推荐的结构化形式 [9]。

**4. 实体信息一致、可溯源**
“关于我们”页给出开源历史（2019 年 9 月 19 日华为宣布开源、2020 年 6 月 30 日源代码正式开放）、版本发布周期（LTS 间隔 2 年、维护 3 年；创新版本间隔 0.5 年、维护 0.5 年）等可验证事实 [1]，符合 GEO 强调的“可验证的事实、权威信源、一致口径” [6]。

###### 缺点 / 未找到依据的部分

**1. 未找到 Schema.org / JSON-LD 结构化标记的证据**
检索结果中没有任何页面显示 openGauss 官网部署了 Schema.org 结构化数据。而 Schema 是 GEO 中“让机器读懂单页面实体”的核心信号 [11][12][14]。**此项为“未找到依据”，不能断言其不存在，但公开检索中未见相关证据。**

**2. 未找到 llms.txt 的证据**
检索结果中没有出现 opengauss.org 的 llms.txt 文件。llms.txt 被业界视为面向 AI 的站点级索引、GEO 技术基建之一 [11][12][14]。需注意：llms.txt 目前仍是 2024 年提出的建议性规范，Google 搜索忽略它，也没有主流 AI 引擎公开声明用它来选择引用 [13]，因此缺失它并不必然导致 GEO 失败，但属于“未做”的常见项。

**3. 未找到 OG 标签、语义化 HTML 等页面级优化的证据**
检索结果中无相关依据。

**4. 未找到任何 GEO 效果数据**
没有检索到 openGauss 官网在 AI 引擎中的被引用率、AI 可见性份额等指标 [9] 的公开数据，因此无法量化评估其 GEO 成效。

**5. 首页信息存在一定冗余与重复**
首页“社区动态”中出现重复条目（如“oGRAC_安装基于 DSS 和磁阵的两节点集群”连续出现两次）[16]，这类重复内容对 AI 抽取核心信息略有干扰，但影响有限。

##### 三、总体判断

基于检索结果，openGauss 官网在**内容质量、文档结构化、Markdown 面向 LLM 的优化输出、问答式信息组织**等方面具备较好的 GEO 基础 [2][4][16][27]；但在**Schema.org 结构化标记、llms.txt、OG 标签等 GEO 技术基建**方面，检索结果中**未找到任何部署证据**，且**没有任何公开的 GEO 效果评测数据**。因此，严格来说无法给出“GEO 做得好或不好”的定论——只能说其内容侧基础扎实，技术标记侧缺乏可查证的公开信息。

> 说明：以上“未找到”均指本次检索结果中无依据，不代表官网实际未部署；如需确证，建议直接检查 opengauss.org 的页面源码（JSON-LD）、/llms.txt、/robots.txt 及 OG 标签。

#### q_003 openGauss官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 5 |

引用链接：

- **deepseek-api**：
  1. https://github.com/opengauss-mirror/website
  2. https://github.com/opengauss-mirror/blog
  3. https://juejin.cn/post/7403735158492610594
  4. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  5. https://docs.opengauss.org/zh/docs/5.1.0/docs/Appendix/openGauss%E8%B5%84%E6%BA%90%E8%8E%B7%E5%8F%96.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

根据检索到的 openGauss 官网源码仓库说明，可以回答如下：

##### 结论：基本是静态化页面，但并非完全静态

openGauss 官网（opengauss.org）使用 **VitePress** 作为基础框架搭建，采用 **Vue3 + TypeScript** [11]。VitePress 属于静态站点生成器（SSG），在构建阶段预先生成静态 HTML 页面 [17][18]。

仓库说明中明确指出：**"大部分功能仅通过静态文件渲染，只有少部分功能模块（日历、CVE、搜索、筛选）需要后端部署配合运行"** [11]。也就是说：

- **静态化部分**：官网绝大多数页面（首页、关于我们、文档、社区介绍等）是构建时生成的静态文件，直接由静态服务器提供 [11]。
- **动态部分**：日历、CVE 列表、搜索、筛选等少数模块需要调用后端接口获取数据 [11]。仓库目录结构中也有 `api`（接口）目录，用于存放接口类方法 [11]。

##### 补充说明

- openGauss 官方博客站点同样使用 VitePress 框架，仓库说明中提到"站点使用了 vitepress 框架提供了更好的 SEO，及更快的加载速度" [17]，说明采用静态化的重要目的之一是 SEO 和加载性能。
- 官网内容涵盖下载、文档、社区、互动、认证、安全、代码、知识图谱等板块 [2][14]，这些内容型页面适合静态化。

##### 未找到的信息

检索结果中**未找到** openGauss 官网具体的部署架构细节（如是否使用 CDN、Nginx 静态托管、增量静态再生成 ISR 等），也**未找到**官方对"静态化"这一术语的正式表述。上述结论仅基于官网开源仓库 README 中的技术栈与渲染方式说明 [11][17]。

### openUBMC（openUBMC-portal · openUBMC 官网）

#### q_001 openUBMC官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 9 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://blog.csdn.net/hzbluu110/article/details/170925010
  3. https://www.openubmc.cn/en/ai-coding-assistants
  4. https://www.openubmc.cn/zh/ai-coding-assistants
  5. https://www.openubmc.cn/en/sig/sig-ai
  6. https://sz.ifeng.com/c/8wq3RYIeW3e
  7. https://www.openubmc.cn/zh/news/2026chengdu-meetup-review
  8. https://www.eefocus.com/article/2117265.html
  9. https://www.openubmc.cn/zh/blogs/UBMC-AI

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

##### 结论

从检索到的资料看，openUBMC 官网（www.openubmc.cn）在“AI 亲和度”上属于**主动拥抱型**：它既提供了面向 AI 的机器可读文档入口，也公开了 AI 贡献政策与 Agent 规范提示词，社区层面还有 AI SIG。不过，检索结果中没有找到对官网 AI 亲和度的**量化评分或第三方评测**，以下只是基于可查证据的定性判断。

##### 一、机器可读文档：有 llms.txt

- 官网文档中心提供了 `https://www.openubmc.cn/docs/llms.txt`，其中包含项目名称、中英文一句话简介、文档覆盖范围（架构设计、API 参考、特性开发指南、测试指南、工具链等），以及按“快速入门 / 架构与设计”等分组的中英文链接列表 [3]。
- 按现行 llms.txt 提议，文件可放在根路径或子路径（如 `/docs/llms.txt`）以覆盖该路径下的页面，结构上要求一级标题、引用块说明和 Markdown 链接分组 [12]。openUBMC 的这份文件在形式上与这一约定一致 [3][12]。
- 需要说明的是，llms.txt 至今仍是社区提议，并非 IETF/W3C 正式标准；而且“文档站助手会读”不等于 ChatGPT、Perplexity、Gemini 等平台已公开确认会读取 [12]。因此，不能据此断言主流大模型一定消费了这份文件。

##### 二、AI 贡献政策与 Agent 规范

- 社区设有《生成式AI工具使用与开源贡献策略》，明确“开放、面向 AI 开发”的核心原则，欢迎人类开发者与自动化 Agent 通过写代码、文档翻译、测试用例生成、运维自动化等方式深度参与 [6]。
- 同时强调“开发者最终责任”：AI 只是辅助工具，人类贡献者对提交内容的准确性、安全性、合规性与质量承担最终责任 [6]。
- 政策还给出了面向 AI 编程助手和自动化 Agent 的**系统级提示词规范（Standard Prompt for Agents）**，要求生成代码清晰、人类可读、可 Review，禁止黑盒逻辑；并要求在 PR 与 Commit Message 中显式披露 Agent 平台、模型名称与版本、Prompt 摘要、`Co-Authored-By` 等元数据 [15]。
- 政策列出了禁止或高风险行为，如未经人工审查的 AI 输出、AI Agent 自动批量提交、贡献者无法解释或无法确认来源的代码等 [15]。
- 社区还设有 AI SIG [16]。

##### 三、AI 能力与开发者反馈

- 官网新闻提到，openUBMC Studio 与 AI 集成后，开发者反馈“技术知识检索、概念理解、问题自查效率都提升了很多”，现场评价称“AI 辅助和可视化配置大大降低了门槛” [7]。
- 社区 Meetup 中有“openUBMC Agent：从缺陷定位到升级验证的全链路工作流实践”分享，被描述为“openUBMC + AI 从概念走向可复现的生产力” [9]。
- 技术方向上，openUBMC 探索“BMC Agentic”演进路径，未来将依托 Agent Runtime 支持 LLM、MCP、A2A 等协议 [8]；官网博客也有基于 BMC 的 AI 故障预测系统实践 [10]。

##### 四、未找到依据的部分

- 检索结果中**没有**官网 AI 亲和度的量化评分、第三方评测报告或“AI 可读性”打分数据。
- 检索结果中**没有**官网是否提供 `llms-full.txt`、各页面 `.md` 同址版本或 `rel="alternate" type="text/markdown"` 标注的信息 [3][12]。
- 检索结果中**没有**官网 robots.txt 对 AI 爬虫（如 GPTBot 等）的抓取策略说明。

##### 总体评价

综合来看，openUBMC 官网在“AI 亲和度”上的强项是**制度与文档入口**：有 llms.txt 导读文件 [3]、有明确的 AI 贡献政策与 Agent 系统提示词规范 [15]、有 AI SIG [16]，并在产品侧推进 AI 辅助开发与 Agent 工作流 [7][9]。短板在于缺少可验证的量化评测数据，以及 llms.txt 之外的机器可读增强（如 Markdown 同址版本、llms-full.txt）在检索结果中未见证据 [12]。

#### q_002 openUBMC官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 19 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://cloud.tencent.com/developer/article/2732163?policyId=1004
  3. https://www.xingchuda.com/blog/llms-txt-complete-guide
  4. https://cloud.baidu.com/article/9419850
  5. https://www.openubmc.cn/docs/en/latest/development/specifications/ipmi/details/App-06h/2fh-get-bmc-global-enables.html
  6. https://www.openubmc.cn/docs/zh/latest/general_faq/common_faq
  7. https://www.openubmc.cn/docs/zh/latest/overview/release_intro.html
  8. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/documentation_writing_templates/faq_writing_template
  9. https://www.openubmc.cn/docs/zh/latest/overview/overview_faq.html
  10. https://www.openubmc.cn/docs/zh/development/quick_start/explore_openubmc.html
  11. https://www.openubmc.cn/docs/zh/latest/getting_started/explore_openubmc
  12. https://www.openubmc.cn/en/roadmaps
  13. https://www.openubmc.cn/docs/zh/latest/installation/install_overview
  14. https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/snmp_custom/snmp_spec/2.235.1.1.42/configuration
  15. https://cn.linkedin.com/pulse/generative-engine-optimization-geo-how-make-your-content-butti-pgo2f?tl=zh
  16. https://versionman.com/blog/tools/geo-generative-engine-optimization-guide.html
  17. https://nuxtseo.cn/docs/nuxt-seo/getting-started/introduction
  18. https://www.likacloud.com/zh-hans/guide/seo/wordpress-seo-optimize
  19. https://www.openubmc.cn/docs/zh/latest/build_upgrade/build/build_guide/schema

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

#### openUBMC 官网 GEO（生成式引擎优化）现状评估

需要先说明：检索结果中没有 openUBMC 官方对自身 GEO 策略的说明，也没有第三方对 openubmc.cn 的 GEO 专项评测。以下仅依据检索到的站点实际内容，对照检索到的 GEO 通用实践要点做推断性分析，未检索到的部分会明确标注。

##### 一、做得较好的方面

**1. 已部署 llms.txt，这是 GEO 的核心抓手**

openubmc.cn 存在 `/docs/llms.txt` 文件，采用 Markdown 格式，包含站点简介（中英双语）、文档覆盖范围说明（架构设计、API 参考、特性开发指南、测试指南、工具链），以及按"快速入门 / 架构与设计"等分组的页面索引，并注明文档同时提供中文（zh）和英文（en）版本 [3]。这符合 GEO 实践中"在站点提供面向大模型的 Markdown 结构化内容清单、降低 HTML 噪声、帮助模型快速建立站点认知"的做法 [10][11][14]。

**2. 文档内容本身对 AI 抽取友好**

- 文档页面普遍带有"更新时间"字段（如 2026/08/06、2026/12/01、2026/12/07 等），时效信号明确 [9][25][27]。
- 大量使用结构化表格呈现 FAQ（按"使用场景 / 问题分类 / 常见问题"组织）[25]，以及"问题现象 + 可能原因 + 处理措施"的 FAQ 写作模板 [29]，这类结构便于模型切分和引用。
- 有专门的"openUBMC 是什么""有哪些 SIG 组、如何加入"等问答式条目 [26]，属于 GEO 中推荐的"核心问答"型内容 [10]。
- 概念定义类内容详尽（如 BMC 的定义、定位、三大角色分点阐述）[1][6]，实体锚定清晰。

**3. 中英双语覆盖**

文档中心同时提供 zh 和 en 两套路径（如 `/docs/zh/...` 与 `/docs/en/...`），llms.txt 也明确声明双语 [3][9][19]，有利于跨语言生成式检索的召回。

**4. 站点信息架构完整、实体信号丰富**

导航中集中呈现版本说明、技术白皮书、生命周期、SIG 中心、CLA、兼容性列表、漏洞公告/CVE、用户案例、白皮书、组织架构、贡献看板等 [2][4]，这些是模型判断"权威实体"和"可引用事实"的重要素材。

##### 二、存在的不足或风险

**1. llms.txt 的路径与规范位置不一致**

GEO 通用实践要求 llms.txt 放在**域名根目录**（`example.com/llms.txt`）[11][13][14]。检索到的 openUBMC 文件位于 `/docs/llms.txt` [3]，而非根目录。检索结果中未发现根目录 llms.txt 的证据，这可能影响支持该规范的 AI 爬虫自动发现。

**2. 未检索到 robots.txt 与 sitemap 的相关证据**

检索结果中没有 openubmc.cn 的 robots.txt 内容，也没有 sitemap.xml 的信息。而 GEO 实践强调：需确保重要内容未被 robots.txt 屏蔽、关键页面出现在站点地图中，并可考虑对 GPTBot、CCBot、Claude-Web、Google-Extended 等 AI 爬虫配置允许规则 [12][13]。此项**未找到依据**，无法判断其实际配置情况。

**3. 未检索到结构化数据（Schema.org / JSON-LD）的证据**

GEO/SEO 实践中，Schema.org JSON-LD 用于让引擎识别页面类型与实体（文章、组织、作者等）[15][16]。检索结果中未发现 openubmc.cn 使用 JSON-LD 的证据（站点内出现的 "schema" 均指构建工程的 JSON Schema 配置校验，与 SEO 结构化数据无关 [17]）。此项**未找到依据**。

**4. 页面噪声与导航冗余较重**

从检索到的页面文本看，每个文档页都重复输出大段站点导航（获取 openUBMC、版本列表、快捷链接、社区交流、活动新闻等）[2][4][9]，正文占比被压缩。GEO 实践指出，导航模块、侧边组件等噪声会挤占模型有限的上下文预算，降低核心事实的抽取效率 [10][14]。虽然 llms.txt 可在一定程度上缓解 [10]，但页面级噪声仍存在。

**5. llms.txt 索引粒度偏粗**

检索到的 llms.txt 主要按"快速入门 / 架构与设计"等大类列出条目 [3]，未见对产品参数、典型案例、版本对比等高价值页面的精细化摘要。GEO 实践建议只挑选实体介绍、核心问答、产品参数、典型案例等关键页面，并保持摘要忠于原文、精简客观 [10]。

**6. 内容时效与版本碎片化**

站点同时存在多个版本文档路径（`/docs/zh/development/...`、`/docs/zh/latest/...` 等）[1][6]，且版本迭代频繁（25.12 LTS SP4、26.09 等）[2]。多版本并存可能让模型检索到过期内容，需要在 llms.txt 或页面中更明确地标注"最新版"指向。

##### 三、结论

**总体判断**：openUBMC 官网在 GEO 上属于"有意识、有基础动作"的水平——已部署 llms.txt、文档结构化程度高、FAQ 与概念定义内容扎实、双语覆盖完整，这些是明显的加分项 [3][25][26][29]。但检索结果中**未找到**根目录 llms.txt、robots.txt AI 爬虫白名单、sitemap.xml、Schema.org JSON-LD 等关键配置的证据，且页面导航噪声较重、llms.txt 索引粒度偏粗，属于可改进空间。

**建议方向**（基于检索到的 GEO 通用实践）：将 llms.txt 同时部署到域名根目录 [11][13]；核查 robots.txt 是否放行主流 AI 爬虫并提交 sitemap [12][13]；为关键页面补充 Schema.org JSON-LD [15][16]；精简页面导航噪声、在 llms.txt 中细化高价值页面摘要 [10][14]。

> 说明：以上"优缺点"中涉及站点实际配置的部分（robots.txt、sitemap、结构化数据）均因检索结果中无依据而标注为"未找到"，未做推测性断言。

#### q_003 openUBMC官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 8 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/zh/development/tool_guide/introduction.html
  2. https://www.openubmc.cn/docs/zh/latest/common_tools/bmc_studio/user_guide/bmc_studio_usage_instructions.html
  3. https://www.openubmc.cn/docs/zh/development/develop_guide/product_development/introduction.html
  4. https://www.openubmc.cn/zh/blogs/start_openUBMC
  5. https://www.openubmc.cn/docs/llms.txt
  6. https://www.openubmc.cn/docs/zh/latest/build_upgrade/build/build_guide/build_customized_products
  7. https://www.openubmc.cn/docs/zh/latest/feature_dev/global_properties_configuration_guide.html
  8. https://sphinxes0o0.github.io/notes/kernel/openbmc/boot_firmware_update

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

根据检索结果，**未找到**关于 openUBMC 官网站点是否采用静态化页面的任何说明。

检索到的资料中，与 openUBMC 官网相关的内容仅涉及站点上的文档、博客等页面内容本身，例如文档中心页面 [1][3][7]、社区博客 [4]、文档索引文件 llms.txt [2] 等，均未提及该站点的页面生成方式、渲染架构或是否做静态化处理。检索结果中出现的"静态"一词均与网站无关，例如构建制品中的"静态配置权限" [11]、校验机制中的"静态结构规则" [16]，以及 OpenBMC 固件 Flash 的"静态布局" [5]。

如需确认该问题，建议直接查看 openUBMC 官网页面源码或联系社区维护者。

## 说明

- 本维度为纯数据采集（监控自定义问题集在 AI 平台的反馈），不做合规判定、不提 issue；引用为答案中 `[n]` 标注实际引用的 URL，`searched_urls`（搜索命中全集）见 responses JSON。
- 三平台均为 OpenAI 兼容 API + tavily function calling（模拟联网问答），与各平台 web 端搜索行为不完全等同，跨平台结论不直接对比 web 端。
- 完整数据：`scheduled-reports/ai-responses/2026-12-24/responses/<问题集>.json`（GEO-Assessment responses.json 兼容格式）。

> 注：本报告由 scripts/checks/collect-ai-responses.mjs 自动生成（同批次数据见 scripts/stats/ai-responses-stats.json）。问题集维护约定见 question-sets/README.md。
