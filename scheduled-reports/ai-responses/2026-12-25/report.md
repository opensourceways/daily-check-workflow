# AI 平台问答采集报告

- 采集时间：2026-12-25T15:53:40.577Z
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
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 7 |

引用链接：

- **deepseek-api**：
  1. https://blog.csdn.net/Kenji_Shinji/article/details/126221498
  2. https://zhuanlan.zhihu.com/p/562778149
  3. https://zhuanlan.zhihu.com/p/505794142
  4. https://www.mindspore.cn/technology-blogs/zh/1620
  5. https://www.mindspore.cn/news/detail?id=3714
  6. https://www.mindspore.cn/docs/zh-CN/master/features/overview.html
  7. https://www.mindspore.cn/news/newschildren?id=734

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

关于“MindSpore 官网站点的 AI 亲和度”，检索结果中**未找到**对官网整体 AI 亲和度（如 AI 搜索、智能问答入口、AI 生成内容等）的官方评估或量化数据，因此无法给出结论性评价。以下是检索到的、与官网 AI 相关能力有关的事实：

**1. 官网提供智能问答机器人项目（易点通）**
- MindSpore 易用性 SIG 发起了开源项目“MindSpore 易点通机器人”，目标是面向 MindSpore 开发者提供智能机器人服务，接受用户问题查询并自动帮助开发者找到答案，覆盖 80% 以上常见问题 [10]。
- 该机器人可回答关于 MindSpore 官网/资料/指南的问题，例如“图像分类相关的教程有哪些”“PyTorch 某 API 对应的 MindSpore API 是什么”“精度问题如何定位”等 [10]。
- 其实现基于相似度模型（all-MiniLM-L6-v2）做问答匹配：相似度超过 70% 返回最匹配答案，低于 70% 返回相似度最高的两个问题作为推荐提问 [19]。
- 该机器人整合了 MindSpore 资料文档、教程和 FAQ 等学习资料，通过问答交互让用户快速获取答案 [18]。

**2. 官网文档具备搜索与分类导航能力**
- 官网文档结构经过改版，将 MindSpore 与各套件文档分类展示，鼠标悬停“文档”按钮即可看到分类 [12]。
- 文档页面提供搜索框，可快速查询想了解的 API 文档，并支持各版本文档切换 [12]。
- 官网提供 TensorFlow、PyTorch 的 API 映射表与迁移指南，以及定期更新的 FAQ [12]。

**3. 官网有基于大模型/RAG 的问答系统实践文章**
- 官网新闻栏目发布过《基于 MindSpore 和 DeepSeek 打造 Agent+RAG 问答系统》，通过解析 MindSpore 设计概览 PDF 文档构建智能问答系统，展示大语言模型在专业领域文档理解和信息提取方面的能力 [6]。
- 该文指出通用大模型存在知识滞后、幻觉、数据安全等问题，RAG 技术用于解决这些问题 [6]。

**4. 官网内容本身涉及 AI 亲和（但指框架对硬件的亲和，非站点 AI 亲和度）**
- MindSpore Core 提供“昇腾亲和的图算融合优化与运行时加速技术” [7]；HyperParallel 面向昇腾超节点架构提供 HSDP 等“亲和并行技术” [7]。
- 1.5 版本推出“亲和算法库 MindSpore Boost”，包含数据、网络、通信、训练策略和优化器等维度的加速算法 [1]。

**结论**：检索结果只能说明 MindSpore 社区在官网生态中做过智能问答机器人（易点通）和 RAG 问答系统等 AI 应用实践 [10][18][19][6]，以及官网文档具备搜索、分类导航、API 映射等能力 [12]；但**没有**关于“官网站点 AI 亲和度”的官方评分、评测或明确描述，无法据此判断其高低。如需该结论，建议查阅官网自身的 AI 功能入口或官方评测报告。

#### q_002 MindSpore官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 21 |

引用链接：

- **deepseek-api**：
  1. https://www.mindspore.cn/llms.txt
  2. https://www.mindspore.cn/mindformers/docs/en/llms.txt
  3. https://developer.cloud.tencent.com/article/2681143
  4. https://www.mindspore.cn/docs/zh-CN/r2.3.1/migration_guide/faq.html
  5. https://www.mindspore.cn/docs/zh-CN/r2.8.0/faq/installation.html
  6. https://www.mindspore.cn/docs/faq/zh-CN/r1.6/installation.html
  7. https://serpsboost.com/geo-foreign-trade-website-2026
  8. https://www.mindspore.cn/tutorials/zh-CN/r2.10.0/index.html
  9. https://www.mindspore.cn/tutorials/zh-CN/master/index.html
  10. https://www.mindspore.cn/docs/zh-CN/r2.2//api_python/ops/mindspore.ops.ROIAlign.html
  11. https://versionman.com/blog/tools/geo-generative-engine-optimization-guide.html
  12. https://geoz.com.cn/article/geo%E6%98%AF%E4%BB%80%E4%B9%882026%E5%B9%B4%E7%94%9F%E6%88%90%E5%BC%8F%E5%BC%95%E6%93%8E%E4%BC%98%E5%8C%96%E6%9C%80%E6%96%B0%E7%AD%96%E7%95%A5%E6%8C%87%E5%8D%97
  13. https://www.mindspore.cn/tutorial/zh-CN/r1.2/introduction.html
  14. https://www.mindspore.cn/tutorials/zh-CN/r1.10/beginner/introduction.html
  15. https://www.mindspore.cn/view
  16. https://www.mindspore.cn/mindinsight/docs/zh-CN/master/mindinsight_install.html
  17. https://www.mindspore.cn/docs/zh-CN/r0.7/FAQ.html
  18. https://www.mindspore.cn/docs/programming_guide/zh-CN/r1.3/quick_start/quick_video/ascend910_operator_development.html
  19. https://book.khb.com/geo-optimization-guide
  20. https://www.mindspore.cn/tutorials/zh-CN/r1.3/introduction.html
  21. https://www.huawei.com/cn/open-source/press-events/press/2024/h3-h4/mindspore-0724-6h

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

#### MindSpore 官网 GEO 表现评估

先说明：检索结果中没有找到任何针对 MindSpore 官网的第三方 GEO 评测或评分报告，因此以下评估是我依据检索到的官网实际内容，对照 GEO 通用优化要点（结构化数据、llms.txt、FAQ、内容结构等）所做的推断性分析，并非官方或权威评测结论。

##### 一、做得较好的方面

**1. 已部署 llms.txt（这是 GEO 的关键加分项）**
官网根目录存在 `https://www.mindspore.cn/llms.txt`，内容以 Markdown 形式列出站点核心栏目（安装、学习、资源、社区、动态、News 等）及简介 [21]。子产品也有对应文件，例如 MindSpore Transformers 文档站提供 `llms.txt`，按章节列出 Quick Start、Installation Guide、Training Guide、FAQ 等条目 [22]。GEO 实践中，在根目录放置 llms.txt 可直接告知 AI 核心页面与内容，是低成本提升被识别概率的手段 [12]。

**2. FAQ 内容体量大、覆盖高频问题**
官网提供专门的 FAQ 页面，且按版本维护，例如 2.3.1 版迁移指南 FAQ 覆盖环境准备、API 支持度、dataset 转换等 [16]；安装 FAQ 覆盖 pip 报错、SSL 证书、Protobuf 版本、源码编译等具体问题 [19][20]。GEO 指南指出，FAQ 模块覆盖行业高频问答、用简洁肯定句式，在 AI 问答场景中引用率最高 [12]，FAQPage 类结构化问答对是 LLM 处理信息时验证内容结构化的最高标准 [14]。

**3. 内容结构清晰、层级分明**
教程页采用“快速上手 / 数据处理 / 编译 / 并行 / 调试调优 / 自定义编程 / 推理 / 高可用”等 H2 级分类，每类下附一句话说明 [8][10]；文档页有明确的版本切换列表（master、2.7.1、2.7.0、2.6.0 等）[27]。GEO 要点强调清晰的 H1—H2—H3 层级和列表格式便于 AI 定位与提取 [11][13]。

**4. 事实密集、定义式表达充分**
如“MindSpore 是一个全场景深度学习框架，旨在实现易开发、高效执行、全场景覆盖三大目标”这类开头直给定义的表述 [6]，以及三层 API（High/Medium/Low-Level）的明确划分 [6][7]，符合 GEO 提倡的“定义式表达”和“结论前置” [13]。

**5. 产品全景页信息结构化程度高**
产品全景页以“核心框架 / 大模型套件 / 科学计算套件 / 领域套件 / 工具”分类，每个条目附一句定位说明和“文档/代码仓”链接 [5]，属于“类目—参数—场景—优势”式的结构化呈现 [12]。

**6. 中英文双语 + 多版本归档**
官网提供 EN 切换 [2]，且历史版本文档长期可访问（r0.7 至 master 均有页面）[17][29]，有利于 AI 检索到不同版本的技术细节。

##### 二、存在的不足或风险

**1. 未检索到 Schema.org 结构化数据的证据**
GEO 指南将 FAQPage、TechArticle、HowTo、BreadcrumbList 等 Schema 标记列为最高优先级 [11][14][15]，并指出部署 Article + FAQ Schema 的页面被 AI 引用概率高出 28%–30% [14]。但本次检索结果中没有任何页面显示 MindSpore 官网使用了 JSON-LD 或 Schema 标记，无法确认其是否部署——这是需要实际查看页面源码才能验证的关键缺口。

**2. 版本碎片化可能干扰 AI 判断“当前有效信息”**
同一主题存在大量版本页面（如 FAQ 有 r0.7、r1.6、r2.3.1、r2.8.0 等多个版本 [16][17][19][20]，教程有 r1.2、r1.3、r1.10、r2.10.0、master [6][7][8][9][10]），且旧版本内容中部分信息已过时（如 r0.7 FAQ 建议 Python 3.7.5 [17]，而新版已不同）。GEO 强调内容需“可被验证”、避免模糊与冲突 [11][15]，多版本并存若无明确的“最新版优先”标注，可能降低 AI 引用准确率。

**3. 导航与页面文本噪声较多**
多个页面抓取结果中夹杂大量导航菜单、Cookie 提示、图片占位（Image 1、Image 2…）等非正文内容 [1][2][5][27]，正文与导航的区分度不高，可能稀释 AI 对核心内容的提取效率。

**4. 部分内容以图片承载**
官网多处关键信息以图片形式呈现（如架构图、产品全景图 [5]），GEO 建议为图像补充结构化标签与文字信息以适配多模态大模型 [12]，检索结果中未见相关替代文本或文字化说明。

**5. 缺少可验证的数据与统计型内容**
GEO 指南建议多用具体数字（如“2025 年有 67% 的用户…”）以提升被引用概率 [11][13]。MindSpore 官网内容以功能描述和操作步骤为主，检索结果中较少见到性能数据、用户规模等可引用统计。

**6. 未检索到 GEO 效果监测相关证据**
GEO 落地框架建议部署监测工具跟踪引用率、推荐频次并月度复盘 [12]，检索结果中未见 MindSpore 官网有此类公开信息。

##### 三、总体判断

MindSpore 官网在 **llms.txt 部署、FAQ 覆盖度、内容层级结构、定义式表达** 这几项 GEO 基础项上表现较好 [8][12][16][21][22]；主要不确定项在于 **Schema 结构化标记是否部署**（检索结果无证据）、**多版本文档的信息冲突风险** 以及 **图片承载信息与页面噪声** 问题 [1][5][17]。由于缺乏第三方 GEO 评测数据，无法给出量化评分，建议直接查看官网页面源码确认 Schema 部署情况后再做完整评估。

#### q_003 MindSpore官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 7 |

引用链接：

- **deepseek-api**：
  1. https://github.com/mindspore-ai/docs/blob/master/README_CN.md
  2. https://www.mindspore.cn/docs/zh-CN/stable/api_python/mindspore.scipy.html
  3. https://www.mindspore.cn/docs/zh-CN/r2.3.0/index.html
  4. https://www.mindspore.cn/tutorials/experts/zh-CN/r2.0/debug/pynative.html
  5. https://www.biaodianfu.com/sphinx
  6. https://lineuman.github.io/blog/python/2016/12/23/sphinx%E5%B8%AE%E5%8A%A9%E6%88%91%E9%80%9A%E8%BF%87rst%E7%94%9F%E6%88%90%E9%9D%99%E6%80%81html.html
  7. https://www.mindspore.cn/docs/zh-CN/r2.0.0-alpha/design/overview.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 结论

检索结果中**没有**直接说明 MindSpore 官网（mindspore.cn）整体是否采用"静态化页面"（静态站点生成）的官方说明。但可以确认的是：**官网的文档/教程部分是用 Sphinx 构建生成的静态 HTML 页面**。

##### 有依据的部分

- MindSpore 的教程和 API 文档均可由 Sphinx 工具生成，构建后输出到 `build_zh_cn/html`、`build_en/html` 等目录，其中存放生成后的文档网页，打开 `index.html` 即可查看 [15]。
- 官网文档页面底部明确标注"利用 Sphinx 构建，使用的主题由 Read the Docs 开发" [12]，说明这些页面是由 Sphinx 静态生成的 HTML。
- 文档页面提供"查看页面源码"链接 [4][19]，这是 Sphinx/Read the Docs 主题的典型特征，也印证了文档为静态生成页面。
- Sphinx 的 `make html` 命令生成的是静态 HTML 文档，适用于网页发布 [13][14]。

##### 未找到依据的部分

- 官网首页、社区、活动、模型库等非文档板块（如导航中的"产品全景""资源""社区""活动与资讯"等 [17]）是否同样为静态化页面，检索结果中**未找到**相关说明。
- 官网整体部署架构（是否使用 CDN、SSR、静态站点生成器等）在检索结果中**未找到**官方披露。

如需确认官网整体是否静态化，建议直接查看页面响应头或官方仓库的部署配置。

### openEuler（openEuler-portal · openEuler 官网）

#### q_001 openEuler官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 9 |

引用链接：

- **deepseek-api**：
  1. https://www.openeuler.org/llms.txt
  2. https://developer.aliyun.com/article/1751383
  3. https://cloud.baidu.com/article/9419850
  4. https://cloud.tencent.com/developer/article/2732163?policyId=1004
  5. https://www.openeuler.org/zh/projects/intelligence
  6. https://www.openeuler.org/en/projects/intelligence
  7. https://docs.openeuler.org/zh/docs/24.03_LTS_SP1/server/releasenotes/releasenotes/key_features.html
  8. https://docs.openeuler.org/zh/docs/24.09/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html
  9. https://docs.openeuler.org/zh/docs/22.03_LTS_SP4/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论先说

从检索结果看，openEuler 官网（openeuler.org）在“AI 亲和度”上**有明确的动作，但检索结果中没有找到任何官方发布的量化评分或第三方评测报告**，因此无法给出“高/低”的评级结论，只能列出可验证的事实。

##### 可验证的事实

**1. 官网已部署 llms.txt（面向大模型的核心信号）**

检索结果中直接命中了 `https://www.openeuler.org/llms.txt` 这一文件 [6]。该文件以 Markdown 清单形式列出站点核心页面及一句话说明，例如 OSV 技术测评报告、社区生成式 AI 工具使用与开源贡献策略、AI 算力卡详情、AI 镜像详情、模型验证报告、板卡兼容性列表等 [6]。

llms.txt 是放在站点根目录的 Markdown 清单，用于告诉大模型“我是谁、哪些页面最重要、去哪里读细节”，属于 GEO（生成式引擎优化）实践中的关键文件 [14]。它不替代 robots.txt，而是为 AI 提供结构化的内容索引 [11][15]。因此，openEuler 官网在这一点上属于**已按业界实践做了 AI 可读性优化**的站点。

**2. 站点内容本身高度 AI 相关**

官网设有“openEuler 智能化解决方案”专题页，并明确宣传“openEuler 亲和”——镜像中原生包含该方案的全部能力，软件包选型适配 openEuler 源版本 [2]。英文站对应页面为 openEuler Intelligence，定位为基于 openEuler 的 LLM 平台，支持 OpenAI API 集成、本地知识库、MCP 服务注册与 Agent 应用编排 [10]。

**3. 文档侧有完整的 AI 专项说明**

多个版本的 release notes 均设有“AI 专项”章节，包含 OS for AI（兼容 CANN、CUDA 及 TensorFlow、PyTorch、MindSpore 等框架，提供 SDK/框架/模型应用三类容器镜像）与 AI for OS（openEuler Copilot System 的智能问答、智能调优、智能诊断等）[3][4][5]。

**4. 社区层面有生成式 AI 治理规范**

llms.txt 中收录了“社区生成式 AI 工具使用与开源贡献策略”，要求 AI 辅助贡献通过 Agent 平台/模型/Prompt 摘要等元数据完整披露，遵循 CLA 框架与禁止行为清单 [6]。

##### 未找到依据的部分

- 检索结果中**没有** openEuler 官网的 AI 亲和度/GEO 评分、AI 爬虫访问日志统计、或第三方对 openeuler.org 的 AI 可读性测评数据。
- 检索结果中**没有**关于 openeuler.org 的 robots.txt 是否放行 GPTBot、OAI-SearchBot 等 AI 爬虫的说明。
- 检索结果中**没有**关于官网是否提供 llms-full.txt、结构化数据（Schema.org）或 MCP 服务端点的信息。

##### 一句话总结

openEuler 官网在“面向 AI 的内容供给”上做得比较扎实（有 llms.txt、有 AI 专题页、有 AI 专项文档、有生成式 AI 治理规范）[2][3][6][10]，但“AI 亲和度”作为一个可量化的指标，检索结果中未找到任何评分或评测依据，无法给出数值化判断。

#### q_002 openEuler官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 16 |

引用链接：

- **deepseek-api**：
  1. https://jianshu.com/p/9d12214fffc6
  2. https://yonglun.me/geo
  3. https://www.geoly.ai/zh/blog/princeton-geo-paper-generative-engine-optimization-guide
  4. https://openeuler.org/zh/faq
  5. https://www.openeuler.org/zh/wiki/about/introduce
  6. https://www.openeuler.org/whitepaper/openEuler%2026.09%20%E6%8A%80%E6%9C%AF%E7%99%BD%E7%9A%AE%E4%B9%A6.pdf
  7. https://www.openeuler.org/zh/news/openEuler/20240612-24fb/20240612-24fb.html
  8. https://juejin.cn/post/7579849892614897700
  9. https://www.znbo.com/post/1445.html
  10. https://www.geqitech.com/blog/google-seo-structured-data-guide
  11. https://www.openeuler.org/zh/showcase/others/rongze
  12. https://www.openeuler.org/zh/compatibility/software-info?id=19437
  13. https://www.openeuler.org/zh/news/openEuler/20240617-rmyd.html
  14. https://www.openeuler.org/zh/blog/20240112-huhu.html
  15. https://www.openeuler.org/zh/news/20230925-HC/20230925-HC.html
  16. https://www.guangsuan.com/post/如何利用-schema-标记（结构化数据）提升-faq-页面点击率

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论先说

**检索结果中没有找到任何针对 openEuler 官网 GEO（生成式引擎优化）的评测、报告或官方说明**，因此无法给出"做得好/不好"的权威结论。下面只能基于检索到的官网页面特征，对照 GEO 的通用方法论做**间接推断**，并明确标注哪些是"未找到依据"。

---

##### 一、GEO 的评判维度（检索所得）

GEO 是"AI 时代的 SEO"，核心目标是提升品牌信息在生成式 AI 答案中的出现率和推荐位 [6]。与传统 SEO 的关键差异在于：

- **衡量指标**：GEO 关注 AI 引用率、AI 带来的流量占比、答案中引用片段的质量权重，而非排名与点击率 [8]。
- **内容形式**：GEO 鼓励以自然语言问答形式组织内容，突出事实陈述和明确结论，并配以结构化标记（FAQ 模板、Schema.org 标签），使 AI 可直接提取关键信息 [8]。
- **有效策略**：普林斯顿等机构的研究显示，增加引文、权威语录和统计数据等策略可将内容在 AI 生成答案中的可见性提升最高约 40% [8][10]；关键词堆砌在 AI 时代失效甚至起反作用 [10]。
- **前提条件**：良好的 SEO 基础（高质量内容、权威外链）往往也是 GEO 的前提，权威站点更容易被 AI 判定可信并引用 [8]。

---

##### 二、openEuler 官网在 GEO 相关维度上的表现（基于检索到的页面）

###### 可能构成优势的方面

1. **有独立的 FAQ 页面，且采用问答式组织**。官网存在 `/zh/faq` 页面，内容为"openEuler 是什么？""支持哪些架构？""多久发布一次新版本？"等一问一答结构 [28]。这与 GEO 推荐的"问答块"内容形式一致 [8]。

2. **事实性、结论性表述密集**。例如 FAQ 中明确给出"LTS 版本每两年发布一版，提供四年社区支持" [28]，项目介绍页给出支持的架构清单（ARM、x86、RISC-V、loongArch、PowerPC、SW-64）[2]。这类可直接引用的确定性陈述有利于 AI 抽取 [8]。

3. **权威信源属性较强**。官网发布新闻、博客、白皮书、技术白皮书 PDF [2][30]，并有大量社区数据（如"5136 名社区开发者参与版本开发"）[24]，符合 GEO 中"权威站点更易被引用"的前提 [8]。

4. **站点可访问性尚可**。有第三方评测称官网首页加载在 100Mbps 环境下不超过 3 秒 [26]，而页面加载速度等体验因素会间接帮助 AI 抓取 [8]。

###### 可能构成不足的方面

1. **未找到结构化数据（Schema.org / JSON-LD）部署的证据**。检索结果中没有出现 openEuler 官网使用 FAQPage、Article、Organization 等 Schema 标记的任何信息。而结构化标记是 GEO 明确推荐的做法 [8]，也是提升搜索结果展示效果的常见手段 [12][13]。**此项为"未找到依据"，不能断言其未部署，但公开检索中无迹可寻。**

2. **页面存在大量模板化、重复的样板文本**。多个页面（如案例页、兼容性页）底部重复出现同一段项目介绍与导航区块 [3][5]，这类重复内容对 AI 抽取有效信息的价值有限。

3. **部分页面内容为空或"暂无数据"**。兼容性信息页出现"暂无数据"的配置与驱动表格 [5]，这类空壳页面被 AI 引用的价值很低。

4. **未找到任何关于官网 AI 引用率、AI 流量占比等 GEO 指标的公开数据**。GEO 的效果评估依赖 AI 引用率等新指标 [8]，但检索结果中完全没有 openEuler 官网在这方面的监测或披露。

5. **未找到官网针对生成式引擎的专门优化说明**。检索到的"AI 相关"内容均指 openEuler 操作系统本身的 AI 能力（如 EulerCopilot、OS for AI 理念）[21][22][25]，与"官网的 GEO"是两回事，不能混为一谈。

---

##### 三、需要说明的检索局限

- 检索结果中**没有任何第三方对 openEuler 官网 GEO 水平的评测**，也没有 openEuler 官方关于 GEO 的表述。
- 上述"优势/不足"是基于官网页面形态与 GEO 通用方法论的**对照推断**，并非实测结论；尤其"是否部署 Schema 标记""AI 引用率如何"等关键问题，**检索结果中找不到依据**，需通过实际抓取页面源码、在主流 AI 助手中实测提问等方式另行验证。
- 另外需注意，Google 已自 2026 年 5 月 7 日起停止展示 FAQ 富结果 [15]，因此"加 FAQPage 标记以获取搜索富摘要"这一传统动机已弱化，但 FAQ 内容本身对 AI 抽取仍有价值 [15]。

#### q_003 openEuler官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 2 |

引用链接：

- **deepseek-api**：
  1. https://atomgit.com/openeuler/openEuler-portal
  2. https://gitee.com/openeuler/website

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

**结论：是，openEuler 官网以静态化页面为主，但并非完全静态。**

依据 openEuler 官网源码仓库 openEuler-portal 的说明：

- 官网基于 `vue3` + `typescript`，构建在 `vitepress` 框架之上，因此**大部分功能以静态文件形式渲染** [20]。
- 但**少数功能模块需要后端部署**，具体包括日历（calendar）、CVE、搜索（search）和筛选（filtering）[20]。

补充说明：

- 该仓库目录结构中包含 `public`（静态资源文件，不打包编译）、`src/api`（API 接口）、`src/views`（业务 Vue 文件）等，也印证了“静态为主 + 少量后端接口”的混合形态 [20]。
- 官网早期版本（gitee 上的 openEuler/website 仓库）使用 Hugo 类静态站点结构（含 `content`、`static`、`themes`、`config.toml` 等目录），该项目已迁移至 AtomGit [21]。

因此，更准确的说法是：openEuler 官网是**基于 VitePress 的静态化站点（SSG）**，绝大多数页面在构建时预渲染为静态文件，仅日历、CVE、搜索、筛选等少数模块依赖后端服务 [20]。

### openGauss（openGauss-portal · openGauss 官网）

#### q_001 openGauss官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 6 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://blog.csdn.net/hzbluu110/article/details/170925010
  3. https://opengauss.org/zh/ai-coding-assistants
  4. https://opengauss.org/en/ai-coding-assistants
  5. https://opengauss.org/zh/news/2026-09-03
  6. https://forkpoint.github.io/agent-lighthouse/audits/machine-discovery/llms-full-txt

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

##### 结论概览

从检索结果看，openGauss 官网在“AI 亲和度”（即面向大模型和 AI Agent 的可读性、可发现性）方面做了不少基础建设，但**未检索到任何官方发布的量化评分或第三方测评数据**，因此只能基于可观察到的配置做定性判断。

##### 已具备的 AI 友好配置

**1. 已部署 `/llms.txt`**
openGauss 官网根目录提供了 `https://opengauss.org/llms.txt` [5]。该文件采用 Markdown 格式，包含一级标题（站点名称）、引用块（一句话定位：“openGauss是一款高性能、高安全、高可靠的企业级开源关系型数据库”），以及按栏目分组的链接列表，覆盖“关于我们”“学习进阶”“AI专区”“RAG专区”“兼容性列表”“社区贡献指南”等条目 [5]。这符合 llms.txt 现行提议的基本结构要求 [8]。

**2. 站点内容本身高度 AI 相关**
官网设有专门的 **AI 专区**（展示 Coding Agent、Data Agent 等应用，以及 LangGraph、LangChain、Dify 等编排框架，openGauss DataVec、DeepSeek 等模型服务适配方案）和 **RAG 专区**（智能问答、知识库、GraphRAG 等）[5]。

**3. 社区层面有明确的 AI 治理策略**
社区发布了《生成式AI工具使用与开源贡献策略》，确立“开放导向、开发者最终负责、透明可追溯”三大原则，并对 AI 生成内容的 Agent 平台、模型、Prompt 摘要等关键元数据做完整记录 [14][15]。配套措施包括 PR 模板引导声明 AI 使用情况、仓库 `AGENTS.md` 中以 Agent 可理解可执行的形式沉淀提交规范、CI 自动校验 AI 使用声明与 Commit Message 中 Co-Authored-By 的一致性 [16]。该策略于 2026 年 8 月发布 [16]。

##### 需要注意的局限

- **llms.txt 格式存在瑕疵**：检索到的内容显示，其条目多为“中文名称 | 栏目: 描述”的纯文本形式，而非现行提议要求的 `[名称](网址)` Markdown 链接格式 [5][8]。按规范，只有中文名称、没有网址的纯文本列表并不符合现行格式 [8]。
- **未检索到 `llms-full.txt`**：多次检索未发现 openGauss 官网提供该文件。需说明的是，`llms-full.txt` 本身不在 llms.txt 规范内，属于社区扩展，采纳率很低（Tranco 前 1000 站点中仅 1.5%）[12]。
- **llms.txt 的作用边界**：它至今是社区提议而非正式标准，且“文档站里的助手会读”不等于 ChatGPT、Perplexity、Gemini 等平台已公开确认会读取 [8]。
- **未检索到** openGauss 官网的 Schema 结构化标记、`.md` 同址版本、`rel="alternate" type="text/markdown"` 等配置情况，无法判断。

##### 综合判断

openGauss 官网在 AI 亲和度上属于**“有意识布局、基础配置到位、细节待打磨”**的状态：已提供 llms.txt 入口、内容侧有 AI/RAG 专区、社区侧有配套的 AI 贡献治理机制，这在开源数据库社区中属于较积极的做法；但 llms.txt 的链接格式规范性、是否提供全文版与 Markdown 同址版本等，检索结果中未见证据支持。**没有找到任何官方或第三方的 AI 亲和度评分数据**，如需量化评估，建议直接抓取站点做实测。

#### q_002 openGauss官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 21 |

引用链接：

- **deepseek-api**：
  1. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  2. https://www.lzydai.com/geo-generative-engine-optimization-guide.html
  3. https://blog.csdn.net/snowball_li/article/details/157028278
  4. https://opengauss.org/llms.txt
  5. https://developer.aliyun.com/article/1760845
  6. https://www.sohu.com/a/1094479833_122677562
  7. https://forkpoint.github.io/agent-lighthouse/audits/machine-discovery/llms-txt-exists
  8. https://docs.opengauss.org/zh/docs/7.0.0-RC3/appendix/obtaining_opengauss_resources.html
  9. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  10. https://opengauss.org/zh/aboutUs
  11. https://docs.opengauss.org/zh/docs/6.0.0/docs/ReleaseNotes/%E7%94%A8%E6%88%B7%E9%A1%BB%E7%9F%A5.html
  12. https://opengauss.org/zh/search?search=%E8%BF%81%E7%A7%BB
  13. https://docs.opengauss.org/zh/docs/latest/characteristic_description/aifeature_guide/intelligent_response.html
  14. https://www.saturn.pub/insights/8/article-398.html
  15. https://forkpoint.github.io/agent-lighthouse/audits/machine-discovery/llms-txt-link-descriptions
  16. https://lossless-group.github.io/context-v-corpus/corpus/lossless-monorepo/habits/maintain-llm-txt-standard-across-significant-sites--splash-pages
  17. https://www.pixelmojo.io/answers/schema-org-vs-llms-txt-which-ai-search-signal-matters-most
  18. https://zhubao315.github.io/uSkill/skills-from-vault/s3/uskill-aeo-optimizer/SKILL
  19. https://opengauss.org/zh/docs/latest/getting_started/understanding_opengauss.html
  20. https://docs.opengauss.org/zh/docs/3.1.1/docs/BriefTutorial/openGauss%E8%B5%84%E6%BA%90%E8%8E%B7%E5%8F%96.html
  21. https://opengauss.org/zh/docs/3.0.0-lite/docs/Releasenotes/%E7%89%88%E6%9C%AC%E4%BB%8B%E7%BB%8D.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

#### openGauss 官网 GEO 现状评估

##### 一、先明确评估口径

GEO（Generative Engine Optimization，生成式引擎优化）是针对 ChatGPT、豆包、DeepSeek 等生成式 AI 引擎的内容优化方法，核心目标是让品牌内容在 AI 生成答案中被引用和推荐，而不是让用户在搜索结果中翻找 [6][9]。它与传统 SEO 的关键差异在于：SEO 让内容“被找到”，GEO 让内容“被信任、被采用”，关键信号包括结构化排版、数据可溯源、权威引用、直接回答用户问题 [6][8]。

需要说明的是：**检索结果中没有任何针对 openGauss 官网 GEO 表现的第三方评测或官方自评**，以下分析是基于检索到的官网实际内容，对照 GEO 通用方法论做出的推断，而非现成结论。

##### 二、做得好的地方（优点）

**1. 已部署 llms.txt，属于国内站点中较领先的做法**

openGauss 官网根目录确实存在 `/llms.txt` 文件，内容包含站点定位描述（“openGauss是一款高性能、高安全、高可靠的企业级开源关系型数据库。采用木兰宽松许可证v2发行……”）以及按栏目组织的链接索引，涵盖关于我们、学习进阶、AI专区、RAG专区、兼容性列表、社区贡献指南等 [20]。llms.txt 是面向 AI 爬虫的站点级索引文件，作用是声明站点结构、帮助大模型高效抓取与理解全站内容 [11]，相当于主动给大模型一份“优先阅读清单” [12]。从行业数据看，llms.txt 在 Tranco 前 1000 域名中的采用率约 8.7% [22]，openGauss 属于较早跟进的一批。

**2. 内容本身具备较强的“可引用性”**

GEO 强调内容要结构化、有明确实体标识、能直接回答用户问题 [8]。openGauss 官网及文档站在这方面基础较好：

- 官网按下载、文档、社区、互动、认证、安全、代码、知识等模块清晰划分，每块都有明确说明 [2][4]；
- 文档体系完整，包含快速入门、安装指南、数据库管理指南、性能调优指南、AI特性指南、SQL参考等，且“文档中包含大量的示例” [2]；
- 提供了知识图谱（集群管理、数据库工具、数据库内核、数据库驱动）[2]，实体关系明确，利于 AI 建立语义关联。

**3. 权威信源属性强**

GEO 的核心策略之一是构建权威可信的内容体系、引用权威来源 [8]。openGauss 官网作为开源社区官方站点，提供版本发布策略（LTS 每 2 年、创新版每 0.5 年）[1][28]、安全公告与 CVE 入口 [2]、兼容性认证列表 [19] 等一手信息，天然具备“官网作为唯一权威信源”的条件 [12]。

**4. 站内已有 AI 能力实践**

openGauss 自身提供 GaussMaster 智能问答，采用“检索模块召回上下文 → 拼接 prompt → 大模型判断并生成”的 RAG 流程，并支持点赞/点踩/举报反馈来优化后续回答 [16]。这说明社区对 RAG 与 AI 检索机制有实际工程理解，理论上有利于反向优化官网内容结构。

##### 三、不足与风险（缺点）

**1. 未检索到 Schema.org 结构化数据的部署证据**

GEO 技术基建通常由 Schema 结构化标记 + OG 标签 + llms.txt 三件套构成，其中 Schema 作用在单页面内部，解决“页面内容怎么被 AI 读懂” [11][12]。检索结果中**未找到 openGauss 官网部署 JSON-LD / Schema.org 标记（如 Article、FAQPage、Organization）的任何信息**，无法确认其是否具备这一层。若缺失，则 AI 对单页实体（产品版本、发布日期、认证信息等）的解析效率会打折扣 [11][14]。

**2. llms.txt 的索引粒度偏粗，且缺少 llms-full.txt**

从检索到的 llms.txt 内容看，条目以栏目级链接为主（如“关于我们”“AI专区”“RAG专区”），每条附一句描述 [20]。按 llms.txt 规范，链接描述是可选字段 [24]，openGauss 已填写，这点做得不错；但**未检索到 `/llms-full.txt`**（即把全站正文 Markdown 拼接、附标题/来源/更新时间元数据的版本）[23]。对于文档量极大的数据库站点，缺少 full 版本意味着 AI 仍需逐页抓取，抓取成本较高 [11]。

**3. llms.txt 的实际收益存在不确定性**

需要客观指出：**没有任何 AI 厂商公开声明会在运行时读取网站的 llms.txt**，Google Search 也明确忽略它，目前它更适合被视为“遵循约定的信号”而非可见性信号 [13][22]。因此 openGauss 部署 llms.txt 是加分项，但不能据此推断其 AI 引用率已有实质提升。

**4. 内容以“功能罗列”为主，问答式结构不足**

GEO 建议采用问答式标题和 FAQ 块，方便 AI 识别“用户提问→回答”结构，并在开头提供精炼摘要 [8][15]。检索到的官网页面（如“关于我们”“了解openGauss”）多为陈述性长文与特性罗列 [1][5]，**未检索到系统化的 FAQ 结构化区块**。官网虽有“常见问题”入口 [19]，但检索结果未展示其是否采用 Q&A 结构化排版。

**5. 站点存在多域名/多版本分散问题**

检索结果显示 openGauss 内容分布在 `opengauss.org`、`docs.opengauss.org`、`opengauss.org/zh/docs/...` 等多个路径，且文档存在 3.1.1、6.0.0、7.0.0-RC2/R C3、latest 等多个版本并存的情况 [2][3][4][27][28]。GEO 强调统一实体信息、避免版本杂乱导致 AI 采信失真 [12]，多版本并行可能让 AI 难以判断哪份是当前权威版本（尽管智能问答 API 已支持按 `version` 参数过滤知识库文档 [16]，但这是站内能力，不等于外部 AI 引擎能感知）。

##### 四、总体判断

| 维度 | 评价 |
|---|---|
| llms.txt 部署 | ✅ 已部署，含站点描述与栏目索引，属国内领先 [20] |
| Schema.org 结构化数据 | ❓ 未检索到证据，无法确认 [11] |
| llms-full.txt | ❌ 未检索到 [23] |
| 内容权威性/一手信源 | ✅ 强，版本策略、CVE、认证等均为官方一手信息 [2][28] |
| 问答式/摘要式结构 | ⚠️ 偏弱，以陈述性罗列为主 [1][5] |
| 实体一致性 | ⚠️ 多版本、多域名并存，存在分散风险 [2][3][4] |
| 第三方 GEO 评测 | ❌ 未检索到任何公开评测数据 |

**结论**：openGauss 官网在 GEO 的“站点级声明”层面（llms.txt）起步较早、做得比较规范，内容权威性和文档完备度也构成良好基础；但在“页面级结构化标记”（Schema.org）、问答式内容组织、以及多版本文档的实体统一方面，检索结果中未见明确证据，属于可改进空间。需要再次强调，以上判断基于官网公开内容与 GEO 通用方法论的对照，**并非来自任何实测的 AI 引用率数据**——检索结果中未找到 openGauss 在 ChatGPT/豆包/DeepSeek 等引擎中的可见度实测报告。

#### q_003 openGauss官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 4 |

引用链接：

- **deepseek-api**：
  1. https://github.com/opengauss-mirror/website
  2. https://doc.pursue.pub/07.%E5%89%8D%E7%AB%AF/00.%E5%9F%BA%E7%A1%80/9.%E5%B7%A5%E7%A8%8B%E5%8C%96/02.%E5%89%8D%E7%AB%AF%E9%A1%B5%E9%9D%A2%E6%B8%B2%E6%9F%93%E6%96%B9%E5%BC%8F
  3. https://opengauss.org/zh/news/2025-12-30-603/index.html
  4. https://opengauss.org/zh/aboutUs

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

根据检索到的 openGauss 官网源码仓库说明，可以确认：**openGauss 官网基本采用静态化页面，但并非完全静态**。

##### 关键依据

官网源码仓库（opengauss-mirror/website）明确说明：

- 官网使用 **VitePress** 作为基础框架搭建，采用 **Vue3 + TypeScript** [11]。
- **"大部分功能仅通过静态文件渲染，只有少部分功能模块（日历、CVE、搜索、筛选）需要后端部署配合运行"** [11]。

##### 结论解读

1. **主体是静态化的**：VitePress 属于静态站点生成（SSG）框架，构建时预生成 HTML 页面，部署后直接返回静态文件 [11][13]。官网的目录结构也印证了这一点——`public` 目录存放"静态资源文件，不参与打包编译"，页面按 `zh`/`en` 分语言组织 [11]。

2. **存在少量动态/后端依赖模块**：日历、CVE、搜索、筛选这几类功能需要后端服务配合，无法纯静态化 [11]。

3. 从官网实际页面（如新闻页、关于我们页）的 URL 形式（如 `/zh/news/2025-12-30-603/index.html`）看，也符合静态生成的路径特征 [19][9]。

##### 未找到的信息

检索结果中**未找到** openGauss 官方对官网"静态化"策略的正式说明文档或性能优化公告，上述结论仅基于官网开源仓库 README 的技术描述 [11]。如需更权威的确认，建议直接查看该仓库的部署/构建文档或联系社区。

### openUBMC（openUBMC-portal · openUBMC 官网）

#### q_001 openUBMC官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 8 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://blog.csdn.net/LuJuGEO/article/details/163586433
  3. https://blog.csdn.net/Baihai_IDP/article/details/147133949
  4. https://apifox.com/apiskills/what-is-llms-txt
  5. https://blog.csdn.net/hzbluu110/article/details/170925010
  6. https://www.openubmc.cn/zh/ai-coding-assistants
  7. https://juejin.cn/post/7708588716030312457
  8. https://sz.ifeng.com/c/8wq3RYIeW3e

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

##### 结论

检索结果中**没有找到**对 openUBMC 官网“AI 亲和度”的第三方量化评测或评分数据，因此无法给出打分式结论。不过从站点自身的技术配置和社区政策看，可以确认它在多个方面做了面向 AI 的适配。

##### 有明确依据的 AI 友好举措

**1. 提供 llms.txt 索引文件**
openUBMC 文档站确实存在 `https://www.openubmc.cn/docs/llms.txt`，其中包含项目简介（中英双语）、文档覆盖范围说明，以及按“快速入门 / 架构与设计”等分组的链接列表，并注明文档同时提供中文（zh）和英文（en）版本 [3]。llms.txt 是面向大模型推理引擎优化的 Markdown 导读文件，用于告诉模型站点是什么、重要内容在哪，避免模型在导航栏、样式表等噪音中“迷路” [11][12][14]。按现行提议，该文件可放在根路径或子路径（如 `/docs/llms.txt`）覆盖该路径下页面 [13]。

**2. 社区政策明确“AI 开发导向”**
openUBMC 社区将生成式 AI 与智能 Agent 视为推动技术演进的重要生产力，核心原则之一是“保持开放，AI 开发导向”，致力于构建“对人类开发者与 AI 代理同样友好”的智能化开源生态，鼓励开发者和自动化 Agent 参与代码编写、文档翻译、测试用例生成、运维自动化等贡献 [15]。同时要求开发者最终负责、透明可追溯，并对 AI 生成内容的关键元数据（Agent 平台、模型、Prompt 摘要等）做完整记录 [15]。

**3. 设有 sig-ai 专项组**
社区 2026 年 10 月运作报告显示，sig-ai 围绕 AI 辅助研发、知识中台与评测、BMC AI 应用等方向推进，包括以 Studio 为统一入口通过插件接入不同 Coding Agent、建设知识中台与 Benchmark 等 [17]。

**4. 开发者侧的实际反馈**
在华为全联接大会 2026 的 CodeLab 现场，有开发者反馈“openUBMC Studio 与 AI 集成后，技术知识检索、概念理解、问题自查效率都提升了很多” [7]。同时社区也表示后续将“完善官网文档体系、统一版本开发指引、显性化项目差异化介绍”，以持续优化开发者体验 [7]。

##### 需要说明的边界

- llms.txt 目前仍是社区提议，**不是** IETF/W3C 正式标准；且“文档站里的助手会读”并不等于 ChatGPT、Perplexity、Gemini 等平台已公开确认会在生成回答时读取 [13]。因此不能据此断言主流 AI 搜索已实际收录该站点。
- 检索结果中未找到 openUBMC 官网在 robots.txt、Schema.org 结构化数据、Markdown 版页面（URL 加 `.md`）等方面的具体配置信息，也未找到任何 AI 亲和度/可发现性的评分报告。

如果你需要，我可以进一步检索 openUBMC 官网的 robots.txt、sitemap 或页面 Markdown 版本支持情况，做更细的核查。

#### q_002 openUBMC官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 16 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://www.pm-trend.com/blog/llms-txt-guide
  3. https://www.codepulse.com.tw/zh-tw/llms-txt-guide
  4. https://www.openubmc.cn/docs/en/latest/development/specifications/ipmi/details/App-06h/2fh-get-bmc-global-enables.html
  5. https://www.openubmc.cn/docs/zh/development/quick_start/explore_openubmc.html
  6. https://www.openubmc.cn/docs/zh/latest/getting_started/explore_openubmc
  7. https://www.openubmc.cn/docs/zh/latest/installation/install_overview
  8. https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/snmp_custom/snmp_spec/2.235.1.1.42/configuration
  9. https://www.openubmc.cn/docs/zh/latest/installation/install_overview.html
  10. https://www.openubmc.cn/zh/roadmaps
  11. https://www.66700.cn/structured-data-and-schema-markup.html
  12. https://www.geqitech.com/blog/google-seo-structured-data-guide
  13. https://www.zixueya.com/riji/727.html
  14. https://www.ixpert.com.tw/geo-knowledge/llms-txt
  15. https://www.yilukaige.com/news/llms-sitemap-robots-ai-crawl.html
  16. https://domain-bannin.jp/blog/llms-txt-toha

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

##### 结论先行

从检索到的公开信息看，openUBMC 官网（www.openubmc.cn）在 GEO 方面**有明确动作，但可验证的证据有限**：能确认的主要是站点提供了面向 AI 的 `llms.txt` 文档索引，以及中英双语、结构清晰的文档体系；至于 robots.txt、sitemap、Schema.org 结构化数据、AI 爬虫策略等关键项，检索结果中**未找到依据**，无法评价。

---

##### 一、能确认的 GEO 相关做法（优点）

**1. 提供了 `llms.txt`，主动面向 AI 引擎做内容导航**

站点存在 `https://www.openubmc.cn/docs/llms.txt`，内容为 Markdown 格式，开头用引用块给出中英文双语的项目定位摘要（"openUBMC 是一款架构领先、开发友好、遵循开放标准的算力设备开源管理软件……" / "openUBMC is an open-source BMC management software with leading architecture, developer-friendly design, and open standard compliance."），随后按 "Quick Start / 快速入门""Architecture & Design / 架构与设计" 等分组列出重点文档链接，并说明文档覆盖架构设计、API 参考、特性开发指南、测试指南与工具链，且提供中英文两种语言 [3]。

这符合 llms.txt 的典型用法：它不是收录申请，而是给 AI 工具的一份"网站摘要 + 精选重点页清单"，帮助读取工具少走几步 [13]；其定位是"精"而非"全"，与 sitemap 的"全"互补 [14]。openUBMC 的这份文件按主题分组、附一句话说明，属于较规范的写法 [3][14]。

**2. 中英双语内容，利于跨语言检索与引用**

llms.txt 明确标注文档同时提供中文（zh）与英文（en）版本 [3]；站点也确实存在英文文档路径，例如英文版 IPMI 规范页面 [9]。双语覆盖扩大了可被不同语言 AI 引擎检索和引用的内容面。

**3. 内容本身具备"可被引用"的问答式结构**

文档中大量使用"什么是 BMC""openUBMC 的优势"等直接问答式标题，并给出定义性、可摘录的段落，例如 BMC 被定义为"独立运行的嵌入式管理控制器，通过带外管理机制实现对硬件设备的全生命周期监控与管理" [1][6]。这类定义清晰、结论前置的内容，天然适合被生成式引擎抽取为答案。

**4. 站点信息架构完整，主题覆盖广**

站点导航涵盖版本说明、技术白皮书、版本生命周期、SIG 中心、CLA 签署、文档中心、快速入门、常见问题、课程中心、开源实习、兼容性列表、漏洞管理/CVE、组织架构、用户案例、白皮书、社区论坛、邮件列表、活动、新闻、博客等 [2][4][25]。主题覆盖面广意味着可被检索命中的长尾问题较多。

**5. 有"体验地图"式的引导页**

站点提供体验地图页面，按"认识 openUBMC → 文档中心 → 开发工具 → 社区支持 → 与 openUBMC 共同成长"分步引导 [7]，对用户和 AI 理解站点结构都有帮助。

---

##### 二、可指出的不足与风险

**1. 关键 GEO/SEO 基础设施无法从检索结果中确认**

检索结果中**未找到** openUBMC 官网的 `robots.txt`、`sitemap.xml` 内容，也**未找到**其是否部署 Schema.org / JSON-LD 结构化数据的证据。需要说明的是，结构化数据（如 Article、FAQ、Product 等 Schema 标记）是提升搜索结果富摘要展示、帮助搜索引擎与 AI 理解内容的重要手段 [15][17][18]；而 robots.txt 负责"能不能抓"、sitemap 负责"有哪些页面"，二者与 llms.txt 互补而非互相替代 [11][13]。因此这几项的实际状况**无法评价**，建议直接核查站点根目录。

**2. llms.txt 本身的作用有上限，不能等同于 GEO 成效**

需要客观看待：llms.txt 目前仍是社群提案，没有主要平台承诺采用，Google 已明确表示搜索不需要也不会特别处理这类文件 [11][13]；做了 llms.txt 并不保证品牌会被 ChatGPT 等引用，它只是给 AI 工具的网站导览 [13]。此外，如果页面被 robots.txt 阻止、没有正文或内链混乱，单独加 llms.txt 也解决不了问题 [10]。所以 openUBMC 的 llms.txt 是一个加分项，但不足以单独支撑 GEO 结论。

**3. llms.txt 的路径与规范位置存在偏差**

按通行做法，llms.txt 应放在域名根目录 `/llms.txt`（如 `https://example.com/llms.txt`），并以 raw Markdown 形式可直接读取 [12]。而检索到的 openUBMC 文件位于 `/docs/llms.txt` [3]，**未找到**根目录 `/llms.txt` 的证据。这可能影响 AI 工具按默认约定发现该文件。

**4. 文档页面存在重复/多版本路径，可能分散权重**

检索结果显示同一主题存在多个路径，例如"探索 openUBMC"同时出现在 `/docs/zh/development/quick_start/explore_openubmc.html` [1] 与 `/docs/zh/latest/getting_started/explore_openubmc` [6]；"概述"页面也存在 `/docs/zh/latest/installation/install_overview` [2] 与 `.html` 后缀版本 [25]。多路径并存若缺乏 canonical 规范，可能造成内容重复、权重分散——但检索结果中**未找到** canonical 配置的证据，此处仅为风险提示。

**5. 大量导航性文字可能稀释正文可读性**

多个文档页面的抓取结果中，导航菜单（版本说明、SIG 中心、CLA 签署、漏洞管理、组织架构、社区论坛等）占据了相当大的篇幅 [2][4][9][25]，正文内容相对靠后。对 AI 抽取而言，这会增加噪声、降低正文密度。

**6. 缺少可验证的 GEO 效果数据**

检索结果中**未找到** openUBMC 官网在 AI 引擎中的引用率、被引用频次、AI 流量占比等任何量化数据，因此无法对其 GEO 实际效果做出评价。

---

##### 三、总体判断

- **做得好的地方**：主动部署了面向 AI 的 `llms.txt` 文档索引，且写法较规范（双语摘要 + 分组精选链接）[3]；中英双语内容 [3][9]；文档采用问答式、定义式结构，利于被生成式引擎摘录 [1][6]；站点主题覆盖完整 [2][25]。
- **待改进/待核实的地方**：llms.txt 未放在根目录 [3][12]；robots.txt、sitemap.xml、Schema.org 结构化数据等关键项在检索结果中**均未找到依据**，无法确认是否部署 [11][13][15]；存在多路径重复内容风险 [1][6][2][25]；导航噪声较大 [2][4][9]；无任何可验证的 GEO 效果数据。

**说明**：以上评价仅基于本次检索到的公开页面内容，未对站点进行实际抓取或工具检测；robots.txt、sitemap、结构化数据、AI 爬虫访问策略等项目的实际状态，建议直接访问站点根目录或使用结构化数据验证工具核实。

#### q_003 openUBMC官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 6 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/zh/latest/installation/install_overview
  2. https://www.openubmc.cn/zh/news/community-opration-report4
  3. https://www.openubmc.cn/video/sig-interface/960839819/2025-09-25
  4. https://www.openubmc.cn/zh/roadmaps
  5. https://www.openubmc.cn/docs/zh/latest/contributing/doc_submission/Introduction.html
  6. https://www.openubmc.cn/docs/llms.txt

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

根据检索结果，**未找到**关于 openUBMC 官网站点是否采用静态化页面的直接说明。

检索到的资料只涉及官网的内容与功能层面，例如官网包含文档中心、新闻资讯、博客、视频、体验地图等板块 [2][22][23][25]，文档由 openUBMC/docs 仓维护并发布到官网 [14]，官网曾完成“快捷访达”导航与内容展示板块升级 [22]，以及站点提供 llms.txt 供文档索引 [3]。这些内容均未提及站点是静态生成还是动态渲染，也未提及所用的静态站点生成器（如 Docusaurus、VitePress 等）。

如需确认，建议直接查看 openUBMC 官网相关仓库的构建配置，或向社区 Docs SIG 咨询。

## 说明

- 本维度为纯数据采集（监控自定义问题集在 AI 平台的反馈），不做合规判定、不提 issue；引用为答案中 `[n]` 标注实际引用的 URL，`searched_urls`（搜索命中全集）见 responses JSON。
- 三平台均为 OpenAI 兼容 API + tavily function calling（模拟联网问答），与各平台 web 端搜索行为不完全等同，跨平台结论不直接对比 web 端。
- 完整数据：`scheduled-reports/ai-responses/2026-12-25/responses/<问题集>.json`（GEO-Assessment responses.json 兼容格式）。

> 注：本报告由 scripts/checks/collect-ai-responses.mjs 自动生成（同批次数据见 scripts/stats/ai-responses-stats.json）。问题集维护约定见 question-sets/README.md。
