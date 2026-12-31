# AI 平台问答采集报告

- 采集时间：2026-12-31T16:36:58.229Z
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
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 10 |

引用链接：

- **deepseek-api**：
  1. https://www.mindspore.cn/llms.txt
  2. https://www.mindspore.cn/mindformers/docs/en/llms.txt
  3. https://www.mindspore.cn/lite/cloud_docs/zh-CN/llms.txt
  4. https://llmstxt.net.cn
  5. https://www.hdcourse.com/seo/llms-txt
  6. https://github.com/mindspore-ai/docs/blob/master/CONTRIBUTING_DOC.md
  7. https://github.com/mindspore-ai/docs/blob/master/README_CN.md
  8. https://www.mindspore.cn/docs/programming_guide/zh-CN/r1.5/architecture.html
  9. https://www.mindspore.cn/mindformers/docs/zh-CN/dev/index.html
  10. https://www.mindspore.cn/technology-blogs/zh/1620

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 结论

MindSpore 官网在“面向 AI/LLM 的亲和度”方面有明确的布局：站点根目录已提供 `llms.txt`，且多个文档子站点也各自提供 `llms.txt`。但检索结果中未找到对其 AI 亲和度的官方评分或第三方评测数据，因此无法给出量化评价。

##### 具体依据

**1. 已部署 llms.txt（最直接的 AI 亲和信号）**

- 官网根目录存在 `https://www.mindspore.cn/llms.txt`，内容为 Markdown 格式的站点导读，包含框架简介以及“安装 / 学习 / 资源 / 社区 / 动态 / News”等分组链接 [21]。
- 子文档站点同样提供，例如 MindSpore Transformers 英文文档 `https://www.mindspore.cn/mindformers/docs/en/llms.txt` [22]，以及 MindSpore Lite 云侧推理文档 `https://www.mindspore.cn/lite/cloud_docs/zh-CN/llms.txt` [23]。

按 llms.txt 规范，该文件应放在网站根路径，用 Markdown 组织信息，为 LLM 提供简要背景、指引及指向详细 Markdown 文件的链接 [13]；其价值在于让 AI 不必解析夹杂导航、广告和 JavaScript 的复杂 HTML 页面 [13][15]。MindSpore 的做法与这一提案方向一致。

**2. 文档本身为 Markdown 源文件，便于机器读取**

MindSpore 文档仓库支持以 Markdown 和 reStructuredText 格式贡献文档，可创建 `.md` 或 `.rst` 文件 [26]；官网呈现的安装指南、教程、文档源文件均来自该 docs 工程 [29]。文档页面还提供“查看源文件”入口 [18]，便于追溯原始文本。

**3. 站点信息架构对检索友好**

官网按“核心框架 / 大模型套件 / 科学计算套件 / 领域套件 / 工具 / 模型库 / 生态资源 / 技术学习”等分类组织文档入口 [6]，并设有知识地图、教程、视频课程、FAQ、PyTorch 与 MindSpore API 映射表等快捷链接 [6]。官方博客也提到官网文档结构经过重构，以提升资料查阅的准确性和易用性 [8]。

**4. 未找到的部分**

- 检索结果中未发现 MindSpore 官网 AI 亲和度的官方指标、评分或第三方测评报告。
- 未找到 MindSpore 文档页面提供“在 URL 后追加 `.md` 获取纯净 Markdown 版本”这一做法的证据（该做法是 llms.txt 提案中的进一步建议 [13]），因此无法确认其是否支持。
- 未找到 MindSpore 官网对 AI 爬虫（如 GPTBot、ClaudeBot 等）的 robots.txt 策略说明。

##### 小结

从可验证的事实看，MindSpore 官网已具备 llms.txt 这一当前主流的 LLM 友好基础设施，且文档以 Markdown 为源、分类结构清晰，整体对 AI 抓取与理解较为友好 [21][22][23][26][29]。但“亲和度”缺乏公开的量化评测依据，上述判断仅基于站点结构与文件存在性，不代表实际抓取效果或模型引用表现。

#### q_002 MindSpore官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 18 |

引用链接：

- **deepseek-api**：
  1. https://zhuanlan.zhihu.com/p/2033194085658444164
  2. https://m.tech.china.com/articles/20261022/202610221967833.html
  3. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  4. https://geo.fkw.com/blog/1288076.html
  5. https://www.qdgrowth.cn/whitepaper-detail.html
  6. https://terrahq.com/zh/blog/guide-to-schema-markup
  7. https://www.mindspore.cn/docs/zh-CN/r2.0/index.html
  8. https://www.mindspore.cn/docs/zh-CN/r2.2/index.html
  9. https://www.mindspore.cn/news/zh/2822
  10. https://www.mindspore.cn
  11. https://www.mindspore.cn/en?source=about_page-------------------------------------
  12. https://www.mindspore.cn/docs/zh-CN/r2.3.0/index.html
  13. https://www.mindspore.cn/docs/zh-CN/r2.4.0/search.html
  14. https://www.mindspore.cn/docs/zh-CN/r2.0.0-alpha/index.html
  15. https://www.mindspore.cn/docs/programming_guide/zh-CN/r1.3/quick_start/quick_video/mindArmour_differential_privacy.html
  16. https://www.mindspore.cn/docs/zh-CN/r2.2//api_python/ops/mindspore.ops.ROIAlign.html
  17. https://www.codepulse.com.tw/zh-tw/article/302
  18. https://www.geqitech.com/blog/google-seo-structured-data-guide

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

#### MindSpore 官网 GEO 表现评估

先说明一点：**检索结果中没有找到任何针对 MindSpore 官网（mindspore.cn）GEO 表现的第三方评测或官方说明**，也没有找到该站点的 robots.txt、sitemap、Schema 标记等具体技术配置信息。因此下面只能基于检索到的站点内容特征，对照 GEO 的通用方法论做推断性分析，无法给出量化结论。

##### 一、GEO 的评判维度（检索所得）

GEO（Generative Engine Optimization，生成式引擎优化）是 2024 年由普林斯顿大学等机构在论文中首次系统提出的概念，目标是让 ChatGPT、DeepSeek、豆包、Kimi 等生成式 AI 在回答时引用并推荐你的内容 [7][8]。它与传统 SEO 的核心差异在于：SEO 是让算法"找到并排名"你，GEO 是让模型"信任并引用"你 [6]。

GEO 的关键信号包括：结构化排版、数据可溯源、权威引用、直接回答用户问题 [6]；落地路径主要是语义深度适配、权威信源强化、结构化内容重构 [10]。其中结构化数据（Schema.org + JSON-LD）被视为 GEO 最基础、最可落地的技术动作，能让 AI 直接准确提取字段，降低信息错乱风险 [15][13]。

##### 二、MindSpore 官网的有利条件（优点）

**1. 内容体量大、主题高度聚焦，语义匹配度高**
站点承载了完整的技术文档体系，涵盖设计、模型库、API、API 映射、迁移指南、语法支持、FAQ、Release Notes 等 [1][2]。这种"一个主题下极深的内容覆盖"有利于 AI 在回答 MindSpore 相关问题时命中该域名。

**2. 信息架构清晰，导航层级明确**
官网改版时按"安装 → 学习 → 文档 → 资源 → 社区"的开发者使用路径重构了信息架构，并为导航、首页、安装、学习、社区等重点页面构筑了更清晰的结构 [17]。首页也提供了知识地图、教程学习、快速入门、图像分类、情感分析等直接面向问题的入口 [19]。这种"直接回答用户问题"的组织方式契合 GEO 的关键信号 [6]。

**3. 官方域名承载 + 权威信源属性**
站点是昇思 MindSpore 的官方社区官网 [19]，并设有中英文双语版本 [19][20]。GEO 方法论强调"被官方域名承载、信息准确一致的页面，其 GEO 权重远高于无结构的自媒体短文" [15]，这一点 MindSpore 官网天然占优。

**4. 文档版本化、可溯源**
文档按版本组织（如 r2.0、r2.2、r2.3.0、r2.4.0、r2.10.0 等），并提供 Release Notes 说明版本特性与 API 变更 [1][2][29]。版本化内容便于 AI 判断信息时效性与适用范围。

**5. 站内搜索能力**
文档站提供搜索页面 [26]，说明站点具备内容检索基础设施。

##### 三、可能存在的短板（缺点/风险）

**1. 结构化数据标记情况未知**
检索结果中**未找到** MindSpore 官网使用 Schema.org / JSON-LD 标记的任何证据。而结构化数据被普遍视为 GEO 的基础动作 [15][13]，若缺失，AI 提取 API 名称、参数、版本号等字段时只能依赖语义推理，准确率会受影响 [15]。

**2. 多版本内容可能造成"信息冲突"**
站点同时存在大量历史版本文档（r1.3、r2.0、r2.0.0-alpha、r2.2、r2.3.0、r2.4.0、r2.7.x、r2.10.0 等）[1][2][3][27][28][29]。GEO 强调"信息准确一致" [15]，同一 API 在不同版本页面上的差异，可能让 AI 在引用时产生版本混淆。

**3. 部分内容依赖 JavaScript 渲染**
文档搜索页明确提示"请启用 JavaScript 以便使用搜索功能" [26]。若页面主体内容也依赖 JS 渲染，爬虫与 AI 抓取器可能无法完整获取内容——检索是索引的前提，抓取受阻则后续环节无从发生 [21]。

**4. 缺少面向 AI 的问答式内容形态**
检索到的页面以文档目录、API 列表、教程为主 [1][2][19]，**未找到** FAQ 结构化标记、问答对（Q&A）式页面或针对自然语言提问优化的内容块。而 GEO 强调"直接回答用户问题"和 FAQ 类结构化内容 [6][14]。

**5. robots.txt / sitemap 配置未知**
检索结果中**未找到** mindspore.cn 的 robots.txt 或 sitemap.xml 信息。这两者分别决定"爬虫能否进入"和"爬虫是否知道页面存在" [21]，是收录效率的基础，但无法从现有资料判断其配置状况。

##### 四、结论

基于检索结果，**无法对 MindSpore 官网的 GEO 水平给出量化评价**。可以确认的是：该站在内容深度、信息架构清晰度、官方权威性、版本可溯源等方面具备较好的 GEO 基础条件 [1][2][17][19]；但在结构化数据标记、多版本信息一致性、JS 渲染可抓取性、问答式内容形态等方面，检索结果中**未找到**支持其已做优化的证据，这些是潜在的改进空间 [15][21][26]。

如需准确评估，建议直接检查 mindspore.cn 的 robots.txt、sitemap.xml、页面 HTML 中的 JSON-LD 标记，以及用 ChatGPT/DeepSeek 等引擎实测 MindSpore 相关问题的引用来源。

#### q_003 MindSpore官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 4 |

引用链接：

- **deepseek-api**：
  1. https://developer.huaweicloud.com/tags/200751/post_1
  2. https://www.sphinx-doc.org/zh-cn/master/usage/quickstart.html
  3. https://www.biaodianfu.com/sphinx.html
  4. https://www.mindspore.cn/news/zh/2822

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/mindspore.json`）：

##### 结论

**未找到**关于 MindSpore 官网（www.mindspore.cn）是否采用静态化页面（静态站点生成）的明确说明。检索结果中没有任何资料直接描述该网站的部署方式或渲染架构。

##### 检索到的相关信息

**1. 文档部分确实由 Sphinx 生成静态 HTML**

MindSpore 的文档仓库使用 Sphinx 构建，开发者可在 `docs/docs/api/_python/` 目录下执行 `make html` 生成 `build/_zh_cn` 的 API 文档目录 [12]。Sphinx 的 `make html` 会在指定输出目录生成 HTML 文档 [13]，输出为纯静态文件，可部署到任意 Web 服务器或文档托管服务 [14]。MindSpore 推理教程的源文件结构中也包含 `Makefile`、`conf.py`、`index.rst` 等 Sphinx 工程文件 [12]。

因此，**文档站点（如 /docs/、/tutorials/ 路径下的页面）很可能是 Sphinx 生成的静态 HTML**，但检索结果未明确说明这些文件是否直接以静态方式对外提供服务。

**2. 官网整体改版情况**

MindSpore 官网曾进行全新改版升级，官网体验团队对整体架构、导航、首页、安装、学习、社区等重点页面重新构筑了信息架构，并建立了统一的视觉设计体系 [15]。但该公告只涉及信息架构与视觉设计，**未提及静态化、SSR/CSR 或具体前端技术栈**。

**3. 未找到的内容**

- 官网首页、新闻、社区等页面的渲染方式（静态生成 / 服务端渲染 / 客户端渲染）
- 官网使用的框架（如 Next.js、VuePress、Hugo 等）
- 官网的 CDN / 部署架构

如需确认，建议直接查看页面源码（是否含 `__NEXT_DATA__`、`window.__INITIAL_STATE__` 等标记）或查阅 MindSpore 官网仓库的构建配置。

### openEuler（openEuler-portal · openEuler 官网）

#### q_001 openEuler官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 11 |

引用链接：

- **deepseek-api**：
  1. https://www.openeuler.org/llms.txt
  2. https://toolkitslab.com/tools/llms-txt-generator
  3. https://arte.itlibra.com/ja/articles/what-is-llms-txt-guide
  4. https://www.openeuler.org/zh/news/20260902-openEuler-Monthly%20Bulletin-August/20260902-openEuler-Monthly%20Bulletin-August.html
  5. https://openeuler.csdn.net/6aab61dfcf836948fcd29f2c.html
  6. https://www.openeuler.org/zh/news/openEuler/20250410-odd4/20250410-odd4.html
  7. https://www.openeuler.org/zh/projects/intelligence
  8. https://docs.openeuler.org/zh/docs/24.03_LTS_SP1/server/releasenotes/releasenotes/key_features.html
  9. https://docs.openeuler.org/zh/docs/24.09/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html
  10. https://docs.openeuler.org/zh/docs/25.03/server/releasenotes/releasenotes/key-features.html
  11. https://docs.openeuler.org/zh/docs/24.03_LTS/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

##### 结论

openEuler 官网在“AI 亲和度”（即内容是否便于 AI 检索、抓取和引用）方面已有明确投入，但检索结果中**未找到任何公开的量化评分或第三方评测报告**，因此无法给出分数式结论。以下为可查证的具体举措。

##### 已落地的 AI 友好举措

**1. 站点根目录提供 llms.txt**
openEuler 官网存在 `https://www.openeuler.org/llms.txt`，以 Markdown 形式列出站点核心页面清单与一句话说明，涵盖版本发布、OSV 技术测评、社区章程、AI 算力卡兼容性列表、模型验证报告等条目 [7]。llms.txt 是 2024 年 9 月由 Answer.AI/fast.ai 联合创始人 Jeremy Howard 提出的约定，用于向 AI 代理和聊天机器人说明站点结构，放在站点根目录，包含站点名、概要、重要页面链接 [19]。不过需注意：有实测文章指出“放置 llms.txt 就能被 AI 引用”缺乏数据与官方背书，Google 也明确表示 AI Overviews 不需要 AI 专用文本文件 [18]。

**2. 文档试点 GEO 结构化改造**
社区以《openEuler 24.03 LTS SP4 快速入门》为试点落地 GEO（生成式引擎优化）结构化改造，目标是“优化文档适配性，实现易检索、易抓取，打造 AI 友好型内容” [6][10]。具体做法包括：分层结构适配 AI 抓取、新增故障 FAQ 便于 AI 检索排障方案、补充导航表格助力 AI 关联配套内容 [10]。同期还优化了开发者服务体验，推进该文档改版及 AI 友好型内容建设 [6]。

**3. 文档中心重构，改善检索体验**
2025 年 4 月文档中心改版，按业务场景和用户角色重构架构，拆分为 6 大业务场景、7 个工具模块、70+ 本手册，并优化视觉效果、交互方式、搜索体验与评分机制，提升文档内搜索结果准确率 [14]。

**4. 面向 AI 的社区治理规范**
社区已发布《社区生成式AI工具使用与开源贡献策略》，要求 AI 辅助贡献通过 Agent 平台/模型/Prompt 摘要等元数据完整披露，坚持开放导向、开发者最终负责与透明可追溯三大原则 [7]。

##### 内容侧的 AI 相关资源密度

官网/文档中 AI 主题内容较为丰富，包括：智能化解决方案专题页（一键部署、构建本地知识库、智能调优、智能运维、工作流编排、MCP 精通等）[1]；各版本发行说明中的“AI 专项”，涵盖 OS for AI（兼容 CANN、CUDA 及 TensorFlow、PyTorch、MindSpore 等框架，提供 SDK/AI 框架/模型应用三类容器镜像）与 AI for OS（openEuler Copilot System 智能问答、智能调优、智能诊断、RAG、语料治理）[2][3][4][5]；以及 AI 算力卡详情、AI 算力卡收录记录、模型验证报告等兼容性数据页面 [7]。

##### 未找到依据的部分

- 未检索到 openEuler 官网 AI 亲和度/可访问性/SEO-GEO 的**量化评分、排名或第三方测评报告**。
- 未检索到官网是否部署 Schema.org 结构化数据（FAQ/Article 等）的明确说明。
- 未检索到 AI 爬虫对 openEuler 官网的实际抓取或引用率数据。

如需更精确判断，建议直接核查站点 `robots.txt`、页面源码中的结构化数据标记，并在主流 AI 搜索中实测引用情况。

#### q_002 openEuler官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 22 |

引用链接：

- **deepseek-api**：
  1. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  2. https://zhuanlan.zhihu.com/p/2033194085658444164
  3. https://m.tech.china.com/articles/20261022/202610221967833.html
  4. https://geo.fkw.com/blog/1288076.html
  5. https://llmtxt.info/comparison
  6. https://alexturik.com/blog/llms-txt-vs-robots-txt
  7. https://agenticweb.wiki/compare/sitemap-xml-vs-llms-txt
  8. https://www.openeuler.org/zh/wiki/about/introduce
  9. https://www.openeuler.org/zh/showcase/others/rongze
  10. https://juejin.cn/post/7581251003330560026
  11. https://www.openeuler.org/zh/blog/20230303-docs/20230303-docs.html
  12. https://www.openeuler.org/zh/blog/20230303-docs/20230303-docs
  13. https://docs.openeuler.org/zh/docs/24.03_LTS_SP1/server/releasenotes/releasenotes/key_features.html
  14. https://docs.openeuler.org/zh/docs/24.09/docs/Releasenotes/%E5%85%B3%E9%94%AE%E7%89%B9%E6%80%A7.html
  15. https://www.openeuler.org/zh/projects/intelligence
  16. https://juejin.cn/post/7579849892614897700
  17. https://openschemas.github.io
  18. https://schemaorg.github.io/docsite
  19. https://www.openeuler.org/zh/compatibility/software-info?id=
  20. https://www.openeuler.org/zh/news/20210715.html
  21. https://www.openeuler.org/zh/blog/robell_openEuler_SBOM_Practice.html
  22. https://www.openeuler.org/en/wiki/about/quick-start

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

#### openEuler 官网 GEO 表现评估

##### 先说明检索范围的局限

本次检索**没有找到任何针对 openEuler 官网（openeuler.org）GEO 表现的第三方评测、审计报告或官方 GEO 策略说明**。因此无法给出"官方 GEO 做得怎么样"的权威结论。以下只能基于检索到的官网页面实际内容，对照 GEO 的通行方法论（结构化排版、数据可溯源、权威引用、直接回答用户问题等关键信号 [6]）做间接推断。

##### 一、GEO 的基本判据

GEO（Generative Engine Optimization，生成式引擎优化）由普林斯顿大学等机构于 2024 年 6 月在论文中首次系统提出，目标是让品牌内容被 ChatGPT、DeepSeek、豆包、Kimi 等生成式 AI 平台识别、理解并在回答中优先引用 [7][8]。其关键信号包括结构化排版、数据可溯源、权威引用、直接回答用户问题 [6]；落地路径通常概括为语义深度适配、权威信源强化、结构化内容重构 [10]。技术侧常见的配套文件是 `robots.txt`（爬取规则）、`sitemap.xml`（站点全量地址）与 `llms.txt`（面向大模型的精选 Markdown 资源地图），三者职责不同、互不替代 [27][29][30]。

##### 二、从检索结果看 openEuler 官网的有利因素

**1. 内容本身具备较强的"可引用性"基础**

- 官网项目介绍页对 openEuler 给出了明确定义：由开放原子开源基金会孵化及运营的开源项目，面向数字基础设施，支持服务器、云计算、边缘计算、嵌入式等场景，支持 ARM、x86、RISC-V、loongArch、PowerPC、SW-64 等多样性计算架构 [2]。这类"是什么/支持什么"的直白陈述，正是 AI 引擎容易直接摘取的事实型内容 [6]。
- 官网设有大量案例页（如荣泽科技案例），以"为什么选择 openEuler"的问答式结构列出理由 [14]，属于 GEO 推荐的"直接回答用户问题"的排版形态 [6]。
- 文档体系完整且版本可切换：文档门户支持在 22.03 LTS、23.09 等版本间一键切换，确保用户查到与系统版本精确匹配的文档 [17]；文档地图按服务器、桌面、嵌入式、云计算等使用场景分类，并提供搜索功能 [16][18]。结构化的版本化文档对 AI 检索阶段的召回是有利的 [6]。
- 文档遵循"文档即代码"理念，源文件为 Markdown 且工具链开源，URL 路径与 Git 仓库路径可对应 [17]。Markdown 源文对模型友好，是 llms.txt 类方案所倡导的形态 [30]。

**2. 已具备 AI 问答能力（但属于产品侧，非站点 GEO）**

openEuler 已推出 Copilot System 智能问答平台，支持 web 和智能 shell 两个入口，采用 RAG 技术适配多种文档格式，并通过片段关系提取、片段衍生物构建、OCR 等语料治理手段提升查询命中率 [22][25]；官网还设有"openEuler 智能化解决方案"页面，介绍 RAG 知识问答、工作流、智能体等能力 [21]。这说明社区在"让 AI 理解 openEuler 知识"上有投入，但检索结果未显示这些能力被用于优化官网自身在外部生成式引擎中的可见度。

**3. 站点可访问性表现尚可**

第三方评测称官网首页设计简洁、下载入口醒目，在 100Mbps 宽带下完整加载不超过 3 秒 [11]；文档搜索响应迅速、内容与当前版本同步 [11]。加载性能属于传统 SEO 信号，也间接影响 AI 爬虫的抓取效率 [6]。

##### 三、从检索结果看的不利因素与缺口

**1. 未检索到任何 GEO 专项技术配置的证据**

检索结果中**没有出现** openEuler 官网的 `llms.txt`、`sitemap.xml`、`robots.txt` 内容，也没有 schema.org 结构化标记（如 Event、Dataset 等类型）的使用说明 [19][20]。而 llms.txt 被普遍视为面向大模型与 Agent 的"精选资源地图"，与 sitemap 分工明确 [27][30]。**是否已部署这些文件，本次检索未找到依据，无法判断。**

**2. 页面内容存在明显的"空壳化"与噪声**

- 兼容性信息页在检索抓取时显示"暂无数据"，配置表、驱动表均为空 [4]；新闻页正文仅剩"关键特性列表"标题，无实质内容 [5]。这类页面若被 AI 抓取，属于低信息密度内容，不利于被采信 [6]。
- 多个页面夹杂大量模板化噪声：Cookie 同意弹窗文案、满意度反馈浮层、页脚导航与友情链接列表在抓取结果中反复出现 [2][4][5][14][15]。这些内容会稀释正文的语义密度，增加模型抽取事实的难度。
- 博客页附有"本文仅代表作者本人观点……不对准确性、可靠性或完整性提供任何明示或暗示的保证"的免责声明 [15]。此类表述在 GEO 语境下会削弱内容的权威性信号 [6]。

**3. 权威性与可溯源信号不明确**

GEO 强调数据可溯源与权威引用 [6]。检索到的官网页面中，除项目介绍 [2]、案例 [14]、文档 [16][17] 外，未见系统性的引用来源标注、作者署名或更新时间戳的说明（仅博客页有日期与 CC-BY-SA 转载协议 [15]）。**官网是否在页面层面提供结构化元数据（作者、发布日期、版本号等），检索结果未找到依据。**

**4. 缺乏面向 AI 引擎的"直接回答"型内容**

官网内容以导航式、目录式为主（如 Wiki 快速链接列表 [1]、页脚分类导航 [2]），而 GEO 更青睐能直接回答具体问题的段落 [6][10]。检索到的页面中，除案例页的"为什么选择"结构 [14] 外，缺少 FAQ 式的问答块、对比表、要点摘要等形态。

##### 四、结论

| 维度 | 判断 | 依据 |
|---|---|---|
| 内容事实密度与定义清晰度 | 较好 | 项目介绍、案例页表述明确 [2][14] |
| 文档结构化与版本化 | 较好 | 版本切换、场景分类、文档即代码 [16][17] |
| 站点性能 | 尚可 | 加载 <3 秒、文档搜索响应快 [11] |
| AI 问答能力（产品侧） | 有投入 | Copilot System、RAG、语料治理 [21][22][25] |
| GEO 专项技术配置（llms.txt / schema 标记） | **未找到依据** | 检索结果无相关记录 [27][30] |
| 页面信息密度与噪声控制 | 存在明显问题 | 空数据页 [4]、空正文页 [5]、模板噪声 [2][4][5] |
| 权威性与可溯源信号 | **未找到依据** | 检索结果无元数据/引用标注说明 |

**总体判断**：openEuler 官网在"内容资产"层面（定义清晰、文档完备、版本化、案例丰富）具备较好的 GEO 基础，且社区在 AI 问答产品上有实质投入；但**本次检索未发现其针对生成式引擎做过专项优化的公开证据**，同时存在空数据页面、模板噪声、免责声明削弱权威性等不利于被 AI 采信的问题。由于缺乏第三方 GEO 评测数据，无法给出量化结论——如需准确评估，建议直接核查 `openeuler.org/llms.txt`、`/sitemap.xml`、`/robots.txt` 的实际响应，并用 ChatGPT、DeepSeek、豆包等引擎实测 openEuler 相关问题的引用情况。

#### q_003 openEuler官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 5 |

引用链接：

- **deepseek-api**：
  1. https://xinetzone.github.io/SpecWeave/knowledge/tech/openkylin/openeuler-comparison/index.html
  2. https://xinetzone.github.io/SpecWeave/knowledge/tech/openkylin/openeuler-comparison/concepts/02-governance-and-ecosystem.html
  3. https://www.maxada.cn?post=453
  4. https://openeuler.csdn.net/6a338c3d10ee7a33f27f462a.html
  5. https://openeuler.csdn.net/69f2553754b52172bc70da56.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openeuler.json`）：

根据检索结果，**未找到**关于 openEuler 官网站点是否采用静态化页面的直接说明或官方技术架构披露。检索到的资料中没有任何来源明确描述 openeuler.org 的页面生成方式（如 SSG、SSR 或纯静态托管）。

不过，检索结果中有两点间接线索可供参考：

1. openEuler 官网首页包含“实时统计”数据（贡献者数、代码仓库数、SIG 数、社区用户数等），且两次抓取数值存在差异，被描述为“动态页面数据”[13][20]。这说明官网首页至少部分内容并非固定不变的静态文本，而是随数据变化的 [13][20]。

2. 检索结果中出现的“静态站点”“静态网页”相关内容，均是关于在 openEuler 系统上部署 Nginx 托管静态站点的教程 [1][6]，或 Next.js 的 SSG/SSR 渲染模式科普 [15]，与 openEuler 官网自身的技术实现无关。

因此，仅凭现有检索结果无法确认 openEuler 官网是否静态化；如需确切答案，建议查阅 openEuler 官网前端源码仓库或官方基础设施说明。

### openGauss（openGauss-portal · openGauss 官网）

#### q_001 openGauss官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 4 |

引用链接：

- **deepseek-api**：
  1. https://opengauss.org/llms.txt
  2. https://opengauss.org/zh/news/2026-09-03
  3. https://blog.csdn.net/hzbluu110/article/details/170925010
  4. https://blog.csdn.net/riyuexinzhu/article/details/162039417

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

##### 结论

openGauss 官网在“AI 亲和度”上做了明确的主动建设，但公开可查的证据主要集中在**站点侧的准备动作**（llms.txt、AI 专区、GEO 优化），**没有检索到任何第三方对其 AI 亲和度的量化评测或评分**。

##### 一、已确认的 AI 亲和度建设动作

**1. 已部署 llms.txt**
openGauss 官网根目录存在 `https://opengauss.org/llms.txt`，内容为 Markdown 格式的站点导读，包含站点简介（“openGauss是一款高性能、高安全、高可靠的企业级开源关系型数据库”）和按栏目组织的目录索引，覆盖“关于我们”“学习进阶”“AI专区”“RAG专区”“生成式AI工具使用与开源贡献策略”等条目 [1]。

**2. 设有专门的 AI 内容专区**
官网 AI 专区展示 openGauss 在 AI Agent 领域的技术生态全景，涵盖 Coding Agent、Data Agent 等应用，以及 LangGraph、LangChain、Dify 等编排框架和 openGauss DataVec、DeepSeek 等模型服务的适配集成方案 [1]。另有 RAG 专区，介绍检索增强生成技术及智能问答、知识库、GraphRAG 等应用 [1]。

**3. 社区层面明确在做“AI 友好型官网 GEO 优化”**
社区 2026 年 8 月运作报告提到，当月《openGauss 开源技术说》第三期直播分享了“AI代码合规追溯与度量及AI友好型官网GEO优化”，并配有《一图读懂 | openGauss 社区 AI 亲和有哪些新变化？》一文 [3]。

**4. 有面向 AI 生成内容的社区治理规则**
官网收录了《openGauss社区生成式AI工具使用与开源贡献策略》，涵盖开放导向、开发者最终负责、透明可追溯三大原则，以及 CLA 合规、AI 生成内容关键元数据（Agent 平台、模型、Prompt 摘要）记录、禁止行为与审查合入规则 [1]。

##### 二、需要提醒的边界

- **llms.txt 本身不是正式标准**：它由 Answer.AI 的 Jeremy Howard 于 2024 年 9 月提出，至今仍是社区提议，不是 IETF 或 W3C 标准 [7]。
- **“发布了”不等于“被读取”**：有分析指出，Anthropic、Google、Perplexity 等发布自己的 llms.txt 属于供给侧行为，不等于其爬虫会读取其他网站的 llms.txt；国内主流大模型厂商（百度文心、字节豆包、阿里通义、讯飞星火、MiniMax、DeepSeek 等）在官方文档和爬虫声明中对 llms.txt 没有任何提及，该文判断国内大模型爬虫读取 llms.txt 的概率接近于零 [9]。该文认为 llms.txt 唯一有效的场景是 AI 编程助手 [9]。
- **格式合规性存疑**：按现行提议，llms.txt 的每个条目必须是 Markdown 链接 `[名称](网址)`，只有中文名称、没有网址的纯文本列表并不符合现行格式 [7]。检索到的 openGauss llms.txt 片段中，目录条目呈现为“关于我们 | openGauss社区介绍: …”这类纯文本形式，未见 Markdown 链接语法 [1]——不过检索结果可能已剥离链接，无法据此断定实际文件不合规。

##### 三、未找到的信息

以下内容在检索结果中**未找到依据**，不做推测：

- 任何机构对 openGauss 官网 AI 亲和度/GEO 表现的量化评分、排名或对比测试；
- openGauss 官网是否部署了 Schema.org / JSON-LD 结构化数据（FAQPage、HowTo、Article 等）——检索结果只提到社区做了“AI友好型官网GEO优化”这一动作 [3]，未披露具体技术手段；
- 官网是否提供面向大模型的机器可读文档接口（如 MCP server、API 化的文档检索）。

##### 小结

从可查证据看，openGauss 官网的 AI 亲和度属于**“主动布局、动作齐全、效果未验证”**的状态：llms.txt、AI/RAG 专区、GEO 优化、AI 贡献治理规则都已落地 [1][3]，但 llms.txt 的行业有效性本身存在争议 [7][9]，且没有任何公开的第三方评测数据支撑其实际 AI 可见度表现。

#### q_002 openGauss官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 18 |

引用链接：

- **deepseek-api**：
  1. https://www.diosapp.com.cn/ai-tutorial/geo-generative-engine-optimization-guide
  2. https://beket.ai/blog/llms-txt-vs-robots-txt-vs-schema-markup
  3. https://isimplifyme.com/blog/llms-txt
  4. https://zerokit.dev/blog/three-files-ai-ready-site-2026.html
  5. https://opengauss.org/llms.txt
  6. https://docs.opengauss.org/zh/docs/7.0.0-lite/getting_started/understanding_opengauss.html
  7. https://opengauss.org/zh/faq
  8. https://docs.opengauss.org/zh/docs/common/faq/faq.html
  9. https://docs.opengauss.org/zh/docs/6.0.0/docs/Appendix/%E5%B8%B8%E8%A7%81%E9%97%AE%E9%A2%98%E8%A7%A3%E7%AD%94FAQ.html
  10. https://docs.opengauss.org/zh/docs/7.0.0-RC3/appendix/obtaining_opengauss_resources.html
  11. https://docs.opengauss.org/zh/docs/3.1.1/docs/BriefTutorial/openGauss%E8%B5%84%E6%BA%90%E8%8E%B7%E5%8F%96.html
  12. https://docs.opengauss.org/zh/docs/latest/appendix/opengauss_resource_acquisition.html
  13. https://opengauss.org/zh/blogs/20260325_openGauss%20AI%20Pipeline/20260325_openGauss%20AI%20Pipeline.html
  14. https://www.launchpist.com/blog/gptbot-claudebot-perplexitybot-which-ai-crawlers-to-allow-in-robots-txt-zh
  15. https://czlytech.com/news/ai-crawler-robots-policy-decision-2026.html
  16. https://ai.ud.hk/aeo-auditor/zh-CN/blog/ai-crawlers-robots-guide
  17. https://llmtxt.info/comparison
  18. https://seeklab.io/zh/blog/llmstxt-2026

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

#### openGauss 官网 GEO 现状评估

##### 一、先明确 GEO 的评判维度

GEO（Generative Engine Optimization，生成式引擎优化）是让大语言模型在生成答案时愿意引用你内容的一套优化方法，其关键信号包括结构化排版、数据可溯源、权威引用、直接回答用户问题等 [6]。落地层面通常涉及 robots.txt（爬虫放行）、llms.txt（给 LLM 的站点导读）、schema.org 结构化数据（页面级实体标注）这几类机器可读设施 [11][12][15]。其中 llms.txt 是 2024 年底由 Jeremy Howard 提出、在 llmstxt.org 形式化的社区提案，用 Markdown 列出站点最重要的页面及一句话描述 [15]。

##### 二、检索到的 openGauss 官网 GEO 相关事实

**1. 已部署 llms.txt（明显加分项）**
openGauss 官网根目录确实存在 `https://opengauss.org/llms.txt`，内容为 Markdown 格式：H1 标题为“openGauss社区官网 - 企业级开源关系型数据库”，随后是一句 blockquote 式简介（高性能、高安全、高可靠、木兰宽松许可证 v2、融合华为数据库经验），再按栏目分组列出链接与一句话描述，涵盖“关于我们”“学习进阶”“AI专区”“RAG专区”“openGauss社区生成式AI工具使用与开源贡献策略”“大咖之声”“openGauss品牌概述”“版本生命周期”“openGauss FAQ”“金融专区”“社区荣誉”等 [1]。这一结构符合 llms.txt 的推荐写法（H1 + 摘要 + H2 分组 + 带描述的链接列表）[15]。

**2. 文档站提供 Markdown 版本（对 LLM 友好）**
openGauss 文档页面中出现了面向模型的提示：“Are you an LLM? You can read better optimized documentation at /zh/docs/7.0.0-lite/getting_started/understanding_opengauss.md for this page in Markdown format” [28]。即文档站为页面提供了 Markdown 格式的优化版本，这是典型的 AI 可读性改造。

**3. 内容本身高度结构化、问答化**
官网 FAQ 页面以“问题 + 分点答案”的形式组织，例如“openGauss 有哪些版本？”“openGauss 分布式部署方案是什么？”“openGauss 支持的连接方式有哪些？”等，答案直接给出要点并指向官网具体栏目 [26]；文档站也有对应的常见问题页 [25][27]。这种直接回答用户问题的结构正是 GEO 强调的关键信号 [6]。

**4. 站点信息架构完整、可溯源**
官网提供下载、文档、社区、互动、认证、安全、代码（Gitee/GitHub）、知识图谱等板块 [3][4][5]，文档中包含大量示例 [3]，并设有知识图谱（集群管理、数据库工具、数据库内核、数据库驱动）[3][4]。内容覆盖面广、有官方权威出处，有利于被模型当作可信证据采纳 [6]。

**5. 站点自身在 AI 领域有内容纵深**
官网设有 AI 专区（Coding Agent、Data Agent、LangGraph/LangChain/Dify 等编排框架、DataVec、DeepSeek 适配）和 RAG 专区（智能问答、知识库、GraphRAG、Dify/RAGFlow/LangChain 集成案例）[1]，并有 openGauss AI Pipeline 等技术博客 [19]。这类内容与 AI 检索场景高度相关，容易被生成式引擎召回。

##### 三、优点小结

- **已上线 llms.txt**，且结构规范（标题、摘要、分组、描述），在开源数据库官网中属于较领先的做法 [1][15]。
- **文档站提供 Markdown 优化版本**并显式提示 LLM 读取，降低模型解析成本 [28]。
- **FAQ 高度问答化**，问题即用户 query，答案分点直给，符合 GEO 的“直接回答”信号 [26][6]。
- **信息架构完整、权威可溯源**，有官方文档、白皮书、知识图谱、CVE 安全公告等一手信源 [3][4][5]。
- **AI/RAG 主题内容丰富**，与生成式引擎的检索意图天然匹配 [1][19]。

##### 四、缺点与待改进（基于检索结果的判断）

- **未检索到 robots.txt 对 AI 爬虫的放行策略**：检索结果中没有 openGauss 官网 robots.txt 的具体内容，无法确认是否显式允许 GPTBot、ClaudeBot、PerplexityBot 等 [20][21][23]。而 robots.txt 是 AI 可见性的第一道闸门，若存在笼统的 `User-agent: * / Disallow: /` 会连带封掉 AI 爬虫 [23]；WAF/CDN 的机器人管理也可能误伤 AI 爬虫并返回 403 [23]。**此项未找到依据，建议实测确认。**
- **未检索到页面级 schema.org / JSON-LD 结构化数据**：检索结果中没有 openGauss 官网使用 schema.org 标注（Organization、FAQPage、Article 等）的证据。schema.org 负责页面级实体含义，与 llms.txt 互补而非替代 [12][14][15]，缺失会削弱单页被模型精确抽取事实的能力。
- **未检索到 llms-full.txt**：对于文档/知识密集型站点，建议在 llms.txt 之外补充 llms-full.txt [14]。检索结果中只见到 llms.txt [1]。
- **llms.txt 覆盖深度有限**：从检索到的内容看，llms.txt 主要列出栏目级入口（如“RAG专区”“openGauss FAQ”），未见对具体文档页、版本页的细粒度索引 [1]；而 llms.txt 的常见误区之一正是“列出每个 URL”或反之过于笼统 [13]，如何在栏目级与页面级之间取得平衡值得优化。
- **缺少可量化的 GEO 效果数据**：检索结果中未找到 openGauss 官方披露的 AI 引擎引用率、AI 搜索流量占比等指标，无法评估实际效果。

##### 五、总体判断

从可检索到的证据看，openGauss 官网在 GEO 上**已做出实质性投入**：上线了结构规范的 llms.txt [1]、文档站提供 Markdown 优化版本并提示 LLM 读取 [28]、FAQ 高度问答化 [26]、信源权威且信息架构完整 [3][4][5]，整体处于开源数据库官网中较靠前的位置。主要短板在于**页面级结构化数据（schema.org）与 robots.txt 的 AI 爬虫策略在检索结果中均无依据**，且 llms.txt 的索引粒度偏栏目级 [1]，效果度量数据也未见公开。需要说明的是，以上“缺点”部分是基于检索结果中**未找到相关证据**作出的推断，并非确认其不存在，建议直接抓取 `opengauss.org/robots.txt` 与页面源码进一步核实。

#### q_003 openGauss官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 1 |

引用链接：

- **deepseek-api**：
  1. https://github.com/opengauss-mirror/website/blob/feature/3.0/README.md

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/opengauss.json`）：

根据检索到的 openGauss 官网仓库说明，可以确认：**官网基本采用静态化方式，但并非完全静态**。

##### 检索到的依据

openGauss 官网仓库（opengauss-mirror/website）的 README 明确说明：

> 官网使用 `vitepress` 作为基础框架搭建，采用 `vue3` + `typescript`。**大部分功能仅通过静态文件渲染，只有少部分功能模块（日历、CVE、搜索、筛选）需要后端部署配合运行。** [16]

仓库目录结构也印证了这一点：`public` 目录存放“静态资源文件，不参与打包编译”，业务代码按 `en`/`zh` 分语言页面组织 [16]。

##### 结论

- **是静态化为主**：官网基于 VitePress（Vue 3 + TypeScript）构建，绝大多数页面在构建阶段预渲染为静态文件，通过静态托管即可访问 [16]。
- **但存在少量动态依赖**：日历、CVE 查询、搜索、筛选这几个功能模块需要后端服务配合，属于动态接口调用 [16]。

##### 未找到依据的部分

关于官网当前线上版本的部署方式（如是否走 CDN、是否使用 ISR/SSR 混合渲染）、以及是否对文档站（docs.opengauss.org）做了同样的静态化处理，检索结果中**未找到**相关说明，无法确认。

### openUBMC（openUBMC-portal · openUBMC 官网）

#### q_001 openUBMC官网站点的AI亲和度怎么样？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 13 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://blog.csdn.net/hzbluu110/article/details/170925010
  3. https://apifox.com/apiskills/what-is-llms-txt
  4. https://blog.csdn.net/riyuexinzhu/article/details/162039417
  5. https://www.openubmc.cn/docs/zh/latest/getting_started/document_intro
  6. https://www.openubmc.cn/docs/zh/latest/installation/install_overview.html
  7. https://www.openubmc.cn/en/ai-coding-assistants
  8. https://www.openubmc.cn/zh/ai-coding-assistants
  9. https://www.openubmc.cn/zh/news/community-operation%20report7
  10. https://www.openubmc.cn/en/sig/sig-ai
  11. https://www.openubmc.cn/zh/news/20261225-annual-meeting-recap
  12. https://www.eefocus.com/article/2117265.html
  13. https://sz.ifeng.com/c/8wq3RYIeW3e

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

##### 结论

从检索结果看，openUBMC 官网在“AI 亲和度”上做了不少针对性建设，但检索结果中**没有找到任何对官网 AI 亲和度的量化评分或第三方评测**，因此只能基于可观察到的具体举措做定性判断。

##### 已检索到的 AI 亲和度相关举措

**1. 提供面向大模型的文档索引文件**

官网文档中心提供了 `https://www.openubmc.cn/docs/llms.txt`，其中包含项目简介（中英双语）、文档覆盖范围说明，以及按“快速入门 / 架构与设计”等分组组织的 Markdown 链接列表 [3]。llms.txt 是 Answer.AI 于 2024 年 9 月提出的社区提议，用于告诉大模型“这个网站是什么、最重要的内容在哪”，常见用途正是软件文档场景下供编程助手查找 API 说明和教程 [12][13]。

需要说明的边界：llms.txt 至今仍是社区提议，不是 IETF/W3C 正式标准；且“文档站里的助手会读”不等于 ChatGPT、Perplexity、Gemini 等平台已公开确认会读取 [12]。另有分析指出，国内主流大模型厂商对 llms.txt 均无公开提及，其唯一较有效的场景是 AI 编程助手 [14]。

**2. 文档本身面向 AI 辅助开发做了组织**

文档中心按“整机开发者 / 部件开发者”等角色给出阅读路径，覆盖快速入门、安装部署、构建升级、核心开发场景、测试、问题定位、工具与参考等分类 [4]。官网还提供 openUBMC Studio 可视化开发工具，支持模型配置与检查、CSR 可视化配置、一键出包等 [1]。

**3. 社区层面有明确的 AI 贡献政策**

官网“政策规则”栏目发布了《生成式AI工具使用与开源贡献策略》，核心原则包括：以开放、面向 AI 开发为导向，欢迎人类开发者与自动化 Agent 参与代码编写、文档翻译、测试用例生成、运维自动化等贡献 [7][15]；同时要求人类贡献者对 AI 辅助产出的正确性、安全性、合规性承担最终责任 [7][15]；并要求在 PR 与 Commit Message 中显式披露 Agent 平台、模型名称版本、Prompt 摘要等元数据 [15]。该策略于 2026 年 7 月正式发布 [16]。

**4. 设有 AI SIG 与 AI 相关技术方向**

社区设有 AI SIG [17]。技术方向上，社区提出 AI 原生正推动 BMC 从 Agent Friendly（亲和）向 Agent Native（原生）演进 [6]；并探索“BMC Agentic”路径，未来依托 Agent Runtime 支持 LLM、MCP、A2A 等协议 [10]。社区还提到多 Agent 规划已完成、skill 技能数量增至 67 个 [16]。

**5. 开发者反馈中的 AI 体验**

在华为全联接大会 2026 的现场反馈中，有开发者表示“openUBMC Studio 与 AI 集成后，技术知识检索、概念理解、问题自查效率都提升了很多” [8]。同时现场也收集到关于文档与社区体验优化的建设性建议，社区表示将“完善官网文档体系、统一版本开发指引” [8]。

##### 未找到依据的部分

- 未检索到 openUBMC 官网 AI 亲和度的**量化评分、评测报告或排名**。
- 未检索到官网是否提供全站 `.md` 版本页面、Schema.org 结构化数据、robots.txt/sitemap 配置等具体技术细节的说明。
- 未检索到官网是否提供 AI 问答/智能客服入口的说明。

如需更精确的评估，建议直接检查 `https://www.openubmc.cn/robots.txt`、`/sitemap.xml` 以及页面是否支持 `.md` 后缀访问。

#### q_002 openUBMC官网站点的GEO（Generative Engine Optimization）做的怎么样？有哪些优缺点？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 20 |

引用链接：

- **deepseek-api**：
  1. https://www.openubmc.cn/docs/llms.txt
  2. https://www.xingchuda.com/blog/llms-txt-complete-guide
  3. https://aigcharness.com/blog/llms-txt-guide
  4. https://www.openubmc.cn/docs/zh/development/quick_start/explore_openubmc.html
  5. https://www.openubmc.cn/docs/zh/latest/getting_started/explore_openubmc
  6. https://blog.csdn.net/deepseek_GEO/article/details/156047098
  7. https://www.27sem.com/article/23761
  8. https://www.openubmc.cn/docs/en/latest/development/images/archiving/readme
  9. https://www.openubmc.cn/docs/zh/latest/installation/install_overview.html
  10. https://www.openubmc.cn/zh/download/community/detail/openUBMC%2025.12%20LTS
  11. https://www.openubmc.cn/zh/blogs/BMC-supernode
  12. https://www.openubmc.cn/docs/en/latest/development/specifications/bmc_cli/bmc_cli_dict/ipmcget-trap-version.html
  13. https://www.openubmc.cn/docs/en/latest/development/specifications/bmc_cli/bmc_cli_dict/ipmcset-storage-addld.html
  14. http://ltd.com/article_detail/5708627080285815
  15. https://www.66700.cn/structured-data-and-schema-markup.html
  16. https://搜索引擎优化.中国/guide-to-use-schema-org
  17. https://www.openubmc.cn/docs/zh/latest/release_designs/openUBMC%20libmcpp%E7%89%B9%E6%80%A7%E8%AE%BE%E8%AE%A1%E8%AF%B4%E6%98%8E%E4%B9%A6.html
  18. https://www.openubmc.cn/docs/en/latest/development/specifications/bmc_cli/bmc_cli_dict/ipmcget-maintenance-poweronlock.html
  19. https://www.yige-tech.com/article/what-is-geo.html
  20. https://www.sohu.com/a/977055875_122594767

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

#### openUBMC 官网 GEO 表现评估

需要先说明：检索结果中没有 openUBMC 官方发布的 GEO 评估报告，也没有第三方对 openubmc.cn 的 GEO 专项测评。以下仅依据检索到的站点实际内容，对照 GEO 的通用做法做推断性分析，属于"基于可观察事实的判断"，而非官方结论。

##### 一、做得较好的方面

**1. 已部署 llms.txt，这是 GEO 最直接的信号**
站点存在 `https://www.openubmc.cn/docs/llms.txt`，内容为 Markdown 结构，包含站点一句话定位（中英双语）、文档覆盖主题说明、以及按"Quick Start / Architecture & Design"等分区的页面链接清单 [3]。llms.txt 是 2024 年由 Jeremy Howard 提出的社区规范，用于告诉 LLM 哪些页面值得优先理解与引用，被视为 GEO 的关键基础设施 [13][12]。openUBMC 在文档子路径下提供了该文件，说明团队对 AI 可读性有意识投入。

**2. 内容天然适合被 AI 抽取**
站点内容以技术文档为主，结构清晰、定义明确。例如"什么是 BMC"一节用分层小标题解释 BMC 的定位（离线管理核心、连接管理员与硬件的桥梁、硬件稳定运行的守护者）[2][7]，这类"概念定义 + 分点解释"的写法正是 GEO 所强调的结构化、语义密度高的内容形态 [26][29]。文档还提供中英文双语版本 [3][20]，有利于跨语言检索召回。

**3. 主题权威性建设有基础**
站点覆盖版本说明、白皮书、兼容性列表、漏洞公告/CVE、SIG 中心、用户案例、博客等板块 [1][5]，并持续产出技术长文（如《openUBMC：超节点时代的 BMC 新范式》）[9]。GEO 评估体系将"主题权威性"作为核心维度 [26]，这种成体系的专业内容积累有助于提升被 AI 引用的概率。

**4. 文档元信息较完整**
文档页带有"更新时间"字段（如 2026/07/30）[22][23]，并提供"在 AtomGit 上查看源码"的溯源链接 [2][22]，有利于 AI 判断内容时效性与信源归属——而"信源归属"正是 GEO 的核心评价指标之一 [29]。

##### 二、存在的不足与风险

**1. llms.txt 位置与覆盖范围存疑**
检索到的 llms.txt 位于 `/docs/llms.txt` 而非站点根目录 [3]。按社区规范，llms.txt 应放在域名根目录（`/llms.txt`）以便爬虫自动探测 [12]。检索结果中未发现根目录版本的 llms.txt，这可能削弱其被 AI 平台主动发现的效果。同时该文件内容偏"文档目录索引"，对站点整体（下载、社区、博客、活动等板块）的覆盖有限 [3]。

**2. 未检索到 robots.txt 与结构化数据的相关证据**
检索结果中未找到 openubmc.cn 的 robots.txt 内容，也未找到该站点使用 Schema.org / JSON-LD 结构化标记的证据。而 robots.txt 与 llms.txt 是互补关系——前者管抓取权限、后者管内容指引，两者"缺一不可" [13][14]；结构化数据则帮助引擎理解页面内容类型与属性 [15][16]。这两项是否已部署，检索结果无法确认，属于需要进一步核实的空白点。

**3. 页面存在大量重复的导航/模板文本**
多个文档页的检索摘要中反复出现相同的侧边栏与页脚内容（版本列表、SIG 中心、CLA 签署、活动资讯等）[20][21][22][23][24]。这类模板噪声会稀释正文的语义密度，对 RAG 管线的片段提取与重排序不利——GEO 强调内容需便于模型"有效提取并回答用户查询" [29]。

**4. 缺乏面向 AI 的问答式/摘要式内容形态**
GEO 实践建议内容采用对话式、可直接回答问题的形态，并建设知识图谱与品牌声明文件 [28]。检索到的站点内容以传统文档手册为主，未发现专门的 FAQ 结构化问答集或面向 AI 的品牌事实声明文件（站点虽有"常见问题"入口 [1]，但检索结果未展示其内容形态）。

**5. 效果无法量化验证**
GEO 的评估指标包括 AI 引用率、答案权重、多模态覆盖等 [27]，或"被引用率、信源归属、答案位次" [29]。检索结果中没有任何 openUBMC 在这些指标上的公开数据，因此无法判断其 GEO 投入的实际转化效果。

##### 三、总体判断

从可检索到的证据看，openUBMC 官网在 GEO 上属于**"有意识、有基础投入，但体系化程度待验证"**的状态：已部署 llms.txt [3]、内容结构化和双语化程度较好 [2][3][20]、主题权威性有积累 [9]，这些是明确优点；但 llms.txt 未置于根目录 [3][12]、robots.txt 与结构化数据部署情况无法确认、页面模板噪声较重 [22][23]、缺少问答式内容形态，以及缺乏可量化的 AI 引用效果数据，是主要短板。

**需要说明**：以上关于"不足"的判断中，第 2 点（robots.txt、结构化数据）属于"检索未找到依据"，不能等同于"确定未部署"，建议直接访问 `openubmc.cn/robots.txt` 及页面源码进一步核实。

#### q_003 openUBMC官网站点在静态化页面吗？

| 平台 | 状态 | 模型 | 引用数 |
| --- | --- | --- | --- |
| deepseek-api | ✅ success | `deepseek-chat (api+tavily)` | 9 |

引用链接：

- **deepseek-api**：
  1. https://github.com/openubmc-doc/openubmc-doc
  2. https://www.openubmc.cn/docs/llms.txt
  3. https://blog.csdn.net/vvilkim/article/details/148902518
  4. https://blog.csdn.net/weixin_27603469/article/details/160168716
  5. https://blog.csdn.net/boyzhaotian/article/details/147719771
  6. https://suichentree.github.io/blogs/VitePress/VitePress%E7%AC%94%E8%AE%B01.html
  7. https://blog.csdn.net/hellolilia/article/details/118978814
  8. https://vampireachao.github.io/2025/07/10/Jekyll
  9. https://houbb.github.io/blog-other/posts/blogs/2016-04-13-blog-engine-06-pelican-01-intro.html

---

**deepseek-api 完整回复**（`deepseek-chat (api+tavily)`，原始记录见 `responses/openubmc.json`）：

根据检索结果，**未找到** openUBMC 官网（openubmc.cn）是否采用静态化页面（SSG/静态站点生成）的明确说明。

检索到的相关信息仅有以下几点，均不足以判断官网的渲染方式：

- openUBMC 社区文档中心有独立的文档仓库（openUBMC-DOC/openUBMC-doc），文档以 Markdown 编写，本地通过 `npm run docs:dev` 拉起文档服务 [15]；但该仓库说明未提及是否在构建时预渲染为静态 HTML。
- 官网提供 `/docs/llms.txt` 这类面向大模型的纯文本索引文件 [3]，但这只能说明站点内容可被索引，不能证明页面是静态生成的。
- 检索结果中关于 SSG（静态站点生成）的内容均为通用技术文章（如 Nuxt、VitePress、Jekyll 等介绍）[10][11][12][13][14][18][19]，与 openUBMC 官网无关。

因此，关于"openUBMC 官网站点是否在静态化页面"这一问题，现有检索结果中**没有依据**，无法给出结论。如需确认，建议直接查看 openUBMC 官网前端仓库的构建配置，或通过浏览器开发者工具检查页面响应头与 HTML 内容是否在服务端预渲染。

## 说明

- 本维度为纯数据采集（监控自定义问题集在 AI 平台的反馈），不做合规判定、不提 issue；引用为答案中 `[n]` 标注实际引用的 URL，`searched_urls`（搜索命中全集）见 responses JSON。
- 三平台均为 OpenAI 兼容 API + tavily function calling（模拟联网问答），与各平台 web 端搜索行为不完全等同，跨平台结论不直接对比 web 端。
- 完整数据：`reports/ai-responses/2026-12-31/responses/<问题集>.json`（GEO-Assessment responses.json 兼容格式）。

> 注：本报告由 checks/ai-responses/collect.mjs 自动生成。问题集维护约定见 question-sets/README.md。
