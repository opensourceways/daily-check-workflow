# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-31

- 运行时间：2026-12-31T15:07:02.867Z｜模式：incrementalCheck 全部项目 --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| openEuler-portal | —→fa4b338756 | 3 | 1855 | 0 | 6 | 0 | tdk:created jsonld:none |
| openGauss-portal | —→47b57eba4e | 0 | 5 | 0 | 10 | 0 | tdk:updated jsonld:none |
| MindSpore-portal | —→ac6e7ee39a | 0 | 22 | 0 | 1 | 4 | tdk:unchanged jsonld:unchanged |
| openUBMC-portal | —→ceecb4ef16 | 6 | 289 | 0 | 28 | 0 | tdk:query-failed jsonld:none |
| HiFloat | —→11929539e9 | 0 | 0 | 0 | 2 | 1 | tdk:unchanged jsonld:unchanged |

## openEuler 官网（openEuler-portal）

- 源码：`—` → `fa4b338756`（master）｜状态：analyzed
- dist 页面 1884 个（无 main 兜底 29，路由归并异常 0）｜本轮单页检查 500 页（错误页 6·告警页 494·干净 0）

### 增量页 TDK 缺失（台账 6 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/compatibility/ai-card/report/` | description 跨页重复（与 /en/download/archive/）："openEuler is an open source, free Linux distribution platfor…" | 2026-12-31 | `fa4b338756` |
| `/en/download/archive/` | description 跨页重复（与 /en/compatibility/ai-card/report/）："openEuler is an open source, free Linux distribution platfor…" | 2026-12-31 | `fa4b338756` |
| `/whitepaper/html/openEuler 24.03 LTS SP5 技术白皮书.files/header.htm` | title 元素缺失；description 元素缺失 | 2026-12-31 | `fa4b338756` |
| `/whitepaper/html/openEuler 24.03 LTS SP5 技术白皮书.html` | title 元素缺失；description 元素缺失 | 2026-12-31 | `fa4b338756` |
| `/zh/news/20230303-zhongyi/20230303-zhongyi.html` | description 存在但内容为空 | 2026-12-31 | `fa4b338756` |
| `/zh/other/projects/nestos/` | title 跨页重复（与 /zh/nestos/）："NestOS \\| 项目 \\| openEuler社区"；description 跨页重复（与 /zh/nestos/）："NestOS 是基于 openEuler 打造的云底座操作系统，推出整合 NestOS For Container 与 …" | 2026-12-31 | `fa4b338756` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/whitepaper/html/openEuler 24.03 LTS SP5 技术白皮书.files/header.htm` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；structure:无 h1；structure:无 main 元素 |
| `/whitepaper/html/openEuler 24.03 LTS SP5 技术白皮书.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:11 个空/# href；a-tag:4 个 _blank 外链缺 rel=noopener |
| `/zh/whitepaper/openEuler-24.03-LTS-SP5-Technical-White-Paper.html` | jsonld:TechArticle 缺 Google 必填属性 headline；jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:SoftwareApplication 缺 Google 必填属性 operatingSystem |
| `/en/approve/approve-info/` | jsonld:WebSite：缺少 inLanguage(中文站应为 zh-CN)；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href；a-tag:13 个 _blank 外链缺 rel=noopener |
| `/en/blog/03-DeepSeek2/2.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:2 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/2022-08-23/use-canonical-maas-deploy-openeuler-test.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/2022-10-12 ziyuan/ziyuan.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/2022-10-20-renwu/renwu.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/2022-11-12-06/06.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/2022-12-16-eBPF/ebpf.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/20220701-centos/20220701.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/20220722-embedded-fenbushi/fenbushi.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/20220809-startovirt-xiniwangka/stratovirt-xuniwangka.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/20230113-segear/secGear.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/20230118-ziyuan/ziyuan.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/20230224-A-Ops/20230224-A-Ops.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/20230320-Aops/20230320-Aops.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/20230428-isulad/20230428-isulad.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/20230512-sysMaster/20230512-sysMaster.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |
| `/en/blog/20230529-zhongyi/20230529-zhongyi.html` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:1 个非语义链接文案（如"More"）；a-tag:1 个空/# href |

## openGauss 官网（openGauss-portal）

- 源码：`—` → `47b57eba4e`（v2）｜状态：analyzed
- dist 页面 1266 个（无 main 兜底 2，路由归并异常 0）｜本轮单页检查 5 页（错误页 0·告警页 5·干净 0）

### 增量页 TDK 缺失（台账 10 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/zh/events/2021-01-15/2021-01-15-PostgreSQL.html` | description 跨页重复（与 /en/events/2021-01-15/2021-01-15-PostgreSQL.html）："openGauss将参加第十届PostgreSQL中国技术大会，分享Keynote、Session。" | 2026-12-16 | `10339c4c6c` |
| `/zh/events/2021-08-17/findBug.html` | description 跨页重复（与 /zh/events/2022-09-05/findBug.html）："参与openGauss资料捉虫活动，发现或解决资料中的待改进点，提交有效的问题（Issue）或修改方法（PR,Pull …" | 2026-12-16 | `119d23ab41` |
| `/zh/events/2022-06-15/meetup.html` | description 跨页重复（与 /zh/events/2022-04-23/meetup.html）："主题：打造最具创新力开源数据库社区 把企业级的数据库能力带给用户" | 2026-12-21 | `0ca256e382` |
| `/zh/events/2022-09-05/findBug.html` | description 跨页重复（与 /zh/events/2021-08-17/findBug.html）："参与openGauss资料捉虫活动，发现或解决资料中的待改进点，提交有效的问题（Issue）或修改方法（PR,Pull …" | 2026-12-21 | `0ca256e382` |
| `/zh/events/2022-09-10/meetup.html` | description 跨页重复（与 /zh/events/2022-10-13/meetup.html、/zh/events/2022-08-25/Meetup.html）："主题：把企业级的数据库能力带给用户，共筑计算新生态共赢数字新时代" | 2026-12-16 | `47b57eba4e` |
| `/zh/events/2022-10-13/meetup.html` | description 跨页重复（与 /zh/events/2022-08-25/Meetup.html、/zh/events/2022-09-10/meetup.html）："主题：把企业级的数据库能力带给用户，共筑计算新生态共赢数字新时代" | 2026-12-21 | `0ca256e382` |
| `/zh/user-practice/ai/kunpeng-rag/` | title 跨页重复（与 /zh/user-practice/ai/qingbaosoubao/、/zh/user-practice/energy/biandianzhan/）："某公司 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `47b57eba4e` |
| `/zh/user-practice/ai/qingbaosoubao/` | title 跨页重复（与 /zh/user-practice/energy/biandianzhan/、/zh/user-practice/ai/kunpeng-rag/）："某公司 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `47b57eba4e` |
| `/zh/user-practice/carrier/liantong2/` | title 跨页重复（与 /zh/user-practice/carrier/zhongguoliantong/）："中国联通 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `842c9b7d4b` |
| `/zh/user-practice/energy/biandianzhan/` | title 跨页重复（与 /zh/user-practice/ai/qingbaosoubao/、/zh/user-practice/ai/kunpeng-rag/）："某公司 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `47b57eba4e` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 5 页）

| 页面 | 告警 |
|------|------|
| `/zh/news/2026-12-12/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/news/2026-11-28/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/` | jsonld:SoftwareApplication 缺 Google 必填属性 operatingSystem；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:WebSite：缺少 inLanguage(中文站应为 zh-CN)；a-tag:5 个 javascript: href |
| `/zh/news/2026-12-18/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/news/` | image-alt:12 个 img 无 alt 属性；image-alt:4 个 img alt 为空串 |

## MindSpore 官网（MindSpore-portal）

- 源码：`—` → `ac6e7ee39a`（master）｜状态：analyzed
- dist 页面 2357 个（无 main 兜底 8，路由归并异常 0）｜本轮单页检查 22 页（错误页 0·告警页 22·干净 0）

### 增量页 TDK 缺失（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/` | description 跨页重复（与 /news/detail/）："华为开源自研AI框架MindSpore。自动微分、并行加持，一次训练，可多场景部署。支持端边云全场景的深度学习训练推理框…" | 2026-12-15 | `ac6e7ee39a` |

### 增量页 JSON-LD 硬性错误（台账 4 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/activities/` | @context 异常：@context 异常: "https://schema.org" | 2026-12-23 | `3dd45c53ad` |
| `/lite/` | @context 异常：@context 异常: "https://schema.org" | 2026-12-22 | `851c83b833` |
| `/sig/DVM/` | 1 个 ld+json 块 JSON 语法无效 | 2026-12-22 | `851c83b833` |
| `/sig/Security %26 Trusted AI/` | 1 个 ld+json 块 JSON 语法无效 | 2026-12-22 | `851c83b833` |

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/activities/zh/mindspore-internship/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/news/en/3613/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/en/1077/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:7 个 img 无 alt 属性 |
| `/technology-blogs/en/3442/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:11 个 img 无 alt 属性 |
| `/technology-blogs/zh/949/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:14 个 img 无 alt 属性 |
| `/version-updates/en/3602/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/activities/zh/mindspore-internship-2025-09/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:8 个 img 无 alt 属性 |
| `/calendar/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:4 个 img 无 alt 属性 |
| `/news/zh/978/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/zh/894/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:20 个 img 无 alt 属性 |
| `/technology-blogs/zh/951/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:14 个 img 无 alt 属性 |
| `/technology-blogs/zh/971/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:20 个 img 无 alt 属性 |
| `/version-updates/en/3734/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/en/3612/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/952/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/en/3441/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:5 个 img 无 alt 属性 |
| `/technology-blogs/zh/1040/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:24 个 img 无 alt 属性 |
| `/technology-blogs/zh/947/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:19 个 img 无 alt 属性 |
| `/news/en/1078/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/en/3412/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |

## openUBMC 官网（openUBMC-portal）

- 源码：`—` → `ceecb4ef16`（main）｜状态：analyzed
- dist 页面 305 个（无 main 兜底 10，路由归并异常 0）｜本轮单页检查 295 页（错误页 25·告警页 270·干净 0）

### 增量页 TDK 缺失（台账 28 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/blogs/cla/` | description 跨页重复（与 /zh/blogs/cla/）："CLA 是 Contributor License Agreement 的缩写，一般翻译为贡献者许可协议。" | 2026-12-16 | `ceecb4ef16` |
| `/en/blogs/contribution-guide/` | description 跨页重复（与 /zh/blogs/contribution-guide/）："注册openUBMC账号，成为社区的一员" | 2026-12-16 | `ceecb4ef16` |
| `/en/blogs/sig-meeting-guide/` | description 跨页重复（与 /zh/blogs/sig-meeting-guide/）："openUBMC 开源社区按照不同的SIG（Special Interest Group）来组织开发及版本相关工作。" | 2026-12-16 | `ceecb4ef16` |
| `/en/download/community/detail/openUBMC 25.12 LTS SP4/` | title 跨页重复（与 /en/download/community/detail/openUBMC 26.12/）："openUBMC Community"；description 跨页重复（与 /en/download/community/detail/openUBMC 26.12/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 26.12/ 等 6 页）："openUBMC" | 2026-12-16 | `ceecb4ef16` |
| `/en/download/community/detail/openUBMC 26.12/` | title 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/）："openUBMC Community"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 26.12/ 等 6 页）："openUBMC" | 2026-12-31 | `ceecb4ef16` |
| `/en/version/1.0.0/` | description 跨页重复（与 /en/version/latest/、/zh/version/1.0.0/）："openUBMC 是一款架构领先、开发友好、开放标准的开源 BMC。采用协议“木兰宽松许可证”（Mulan PSL V2…" | 2026-12-16 | `ceecb4ef16` |
| `/en/version/25.03/` | description 跨页重复（与 /zh/version/25.03/）："作为25年首版本，openUBMC 25.03 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以自由复制…" | 2026-12-16 | `ceecb4ef16` |
| `/en/version/25.06/` | description 跨页重复（与 /zh/version/25.06/）："作为25年第二个创新版本，openUBMC 25.06 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-16 | `ceecb4ef16` |
| `/en/version/25.09/` | description 跨页重复（与 /zh/version/25.09/）："作为25年第三个创新版本，openUBMC 25.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-16 | `ceecb4ef16` |
| `/en/version/latest/` | description 跨页重复（与 /en/version/1.0.0/、/zh/version/1.0.0/）："openUBMC 是一款架构领先、开发友好、开放标准的开源 BMC。采用协议“木兰宽松许可证”（Mulan PSL V2…" | 2026-12-16 | `ceecb4ef16` |
| `/zh/blogs/cla/` | description 跨页重复（与 /en/blogs/cla/）："CLA 是 Contributor License Agreement 的缩写，一般翻译为贡献者许可协议。" | 2026-12-15 | `ceecb4ef16` |
| `/zh/blogs/contribution-guide/` | description 跨页重复（与 /en/blogs/contribution-guide/）："注册openUBMC账号，成为社区的一员" | 2026-12-15 | `ceecb4ef16` |
| `/zh/blogs/sig-meeting-guide/` | description 跨页重复（与 /en/blogs/sig-meeting-guide/）："openUBMC 开源社区按照不同的SIG（Special Interest Group）来组织开发及版本相关工作。" | 2026-12-15 | `ceecb4ef16` |
| `/zh/download/community/detail/openUBMC 25.12 LTS SP4/` | title 跨页重复（与 /zh/download/community/detail/openUBMC 26.12/）："openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/en/download/community/detail/openUBMC 26.12/、/zh/download/community/detail/openUBMC 26.12/ 等 6 页）："openUBMC" | 2026-12-15 | `ceecb4ef16` |
| `/zh/download/community/detail/openUBMC 26.12/` | title 跨页重复（与 /zh/download/community/detail/openUBMC 25.12 LTS SP4/）："openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/en/download/community/detail/openUBMC 26.12/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/ 等 6 页）："openUBMC" | 2026-12-31 | `ceecb4ef16` |
| `/zh/news/202511-docs-update/` | description 跨页重复（与 /zh/news/202611-docs-update/）："快来看看文档中心11月又做了哪些更新吧！" | 2026-12-15 | `ceecb4ef16` |
| `/zh/news/202611-docs-update/` | description 跨页重复（与 /zh/news/202511-docs-update/）："快来看看文档中心11月又做了哪些更新吧！" | 2026-12-15 | `ceecb4ef16` |
| `/zh/news/community-operation-report1-3/` | description 跨页重复（与 /zh/news/community-opration-report4/）："2026年第一季度，openUBMC社区在技术迭代与生态建设上取得扎实进展。" | 2026-12-15 | `ceecb4ef16` |
| `/zh/news/community-opration-report4/` | description 跨页重复（与 /zh/news/community-operation-report1-3/）："2026年第一季度，openUBMC社区在技术迭代与生态建设上取得扎实进展。" | 2026-12-15 | `ceecb4ef16` |
| `/zh/version/1.0.0/` | description 跨页重复（与 /en/version/1.0.0/、/en/version/latest/）："openUBMC 是一款架构领先、开发友好、开放标准的开源 BMC。采用协议“木兰宽松许可证”（Mulan PSL V2…" | 2026-12-15 | `ceecb4ef16` |
| `/zh/version/25.03/` | description 跨页重复（与 /en/version/25.03/）："作为25年首版本，openUBMC 25.03 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以自由复制…" | 2026-12-15 | `ceecb4ef16` |
| `/zh/version/25.06/` | description 跨页重复（与 /en/version/25.06/）："作为25年第二个创新版本，openUBMC 25.06 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `ceecb4ef16` |
| `/zh/version/25.09/` | description 跨页重复（与 /en/version/25.09/）："作为25年第三个创新版本，openUBMC 25.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `ceecb4ef16` |
| `/zh/version/26_12/` | description 跨页重复（与 /zh/version/latest/）："openUBMC 26.12 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以自由复制、使用、修改、分发…" | 2026-12-31 | `ceecb4ef16` |
| `/zh/version/latest/` | description 跨页重复（与 /zh/version/26_12/）："openUBMC 26.12 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以自由复制、使用、修改、分发…" | 2026-12-15 | `ceecb4ef16` |
| `/zh/whitepapers/openUBMC 26.12 白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/、/zh/whitepapers/openUBMC 管理系统技术白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/en/download/community/detail/openUBMC 26.12/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/ 等 6 页）："openUBMC" | 2026-12-25 | `ceecb4ef16` |
| `/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 26.12 白皮书/、/zh/whitepapers/openUBMC 管理系统技术白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/en/download/community/detail/openUBMC 26.12/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/ 等 6 页）："openUBMC" | 2026-12-15 | `ceecb4ef16` |
| `/zh/whitepapers/openUBMC 管理系统技术白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 26.12 白皮书/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/en/download/community/detail/openUBMC 26.12/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/ 等 6 页）："openUBMC" | 2026-12-25 | `ceecb4ef16` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/en/download/community/detail/openUBMC 26.12/` | jsonld:本页无 JSON-LD 合法块；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:2 个 img 无 alt 属性 |
| `/zh/download/community/detail/openUBMC 26.12/` | jsonld:本页无 JSON-LD 合法块；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/zh/news/20261228-southbound-standard/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN) |
| `/zh/news/20261229-northbound-co-creation/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN) |
| `/zh/news/20261231-contribution-report/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN) |
| `/zh/version/26_12/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:TechArticle 缺 Google 必填属性 author；jsonld:SoftwareApplication 缺 Google 必填属性 operatingSystem |
| `/en/ai-coding-assistants/` | jsonld:Article 缺 Google 必填属性 image；jsonld:Article 缺 Google 必填属性 datePublished；jsonld:Article 缺 Google 必填属性 author；jsonld:WebPage 缺 Google 必填属性 url |
| `/en/blogs/20250726/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：headline 118 字符超上限 110 |
| `/en/blogs/202508071/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/en/blogs/202508072/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/en/blogs/20250815/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/en/blogs/Migration_system/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/en/blogs/author/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/en/blogs/cla/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/en/blogs/contribution-guide/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/en/blogs/hi3093-dev-board-i2c/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/en/blogs/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:11 个 img 无 alt 属性 |
| `/en/blogs/pki-cert-service-guide/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/en/blogs/secure-and-reliable-application/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/en/blogs/sig-meeting-guide/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |

## HiFloat（HiFloat）

- 源码：`—` → `11929539e9`（main）｜状态：analyzed
- dist 页面 73 个（无 main 兜底 11，路由归并异常 0）｜本轮单页检查 0 页（错误页 0·告警页 0·干净 0）

### 增量页 TDK 缺失（台账 2 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/zh/news/20260610/` | description 跨页重复（与 /zh/news/20260626-ICME/）："随着大语言模型和多模态生成模型不断演进，算力成本、显存占用和能源效率成为规模化应用过程中无法回避的重要问题。如何在保障模…" | 2026-12-20 | `0472bb5915` |
| `/zh/news/20260626-ICME/` | description 跨页重复（与 /zh/news/20260610/）："随着大语言模型和多模态生成模型不断演进，算力成本、显存占用和能源效率成为规模化应用过程中无法回避的重要问题。如何在保障模…" | 2026-12-20 | `0472bb5915` |

### 增量页 JSON-LD 硬性错误（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/space/` | @context 异常：@context 异常: 缺失 | 2026-12-12 | `11929539e9` |
