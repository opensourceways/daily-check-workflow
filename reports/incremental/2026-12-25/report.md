# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-25

- 运行时间：2026-12-25T14:34:16.970Z｜模式：incrementalCheck 全部项目 --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| openEuler-portal | —→c48f308f14 | 17 | 1 | 0 | 0 | 0 | tdk:none jsonld:none |
| openGauss-portal | —→f548e7377c | 0 | 2 | 0 | 34 | 0 | tdk:unchanged jsonld:none |
| MindSpore-portal | —→db265f1eb2 | 0 | 29 | 0 | 1 | 4 | tdk:unchanged jsonld:unchanged |
| openUBMC-portal | —→c51cc42c21 | 2 | 26 | 1 | 26 | 0 | tdk:query-failed jsonld:none |
| HiFloat | —→0472bb5915 | 8 | 9 | 0 | 2 | 1 | tdk:unchanged jsonld:unchanged |

## openEuler 官网（openEuler-portal）

- 源码：`—` → `c48f308f14`（master）｜状态：analyzed
- dist 页面 1878 个（无 main 兜底 26，路由归并异常 0）｜本轮单页检查 18 页（错误页 0·告警页 18·干净 0）

### 增量页 TDK 缺失（台账 0 页）

（无）

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 18 页）

| 页面 | 告警 |
|------|------|
| `/en/news/20261224-openEuler and the Finance Industry/20261224-openEuler and the Finance Industry.html` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；a-tag:1 个非语义链接文案（如"More"） |
| `/zh/blog/20261207-openEuler Agent Infra-05/20261207-openEuler Agent Infra-05.html` | jsonld:BlogPosting 缺 Google 必填属性 image；a-tag:1 个空/# href；a-tag:21 个 _blank 外链缺 rel=noopener；image-alt:5 个 img 无 alt 属性 |
| `/zh/blog/20261224-openEuler-AI/20261224-openEuler-AI.html` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN) |
| `/zh/news/20261103-openEuler-RISC-V-2026/20261103-openEuler-RISC-V-2026.html` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；a-tag:1 个空/# href |
| `/zh/news/20261209-openEuler Hong Kong-Lingnan University/20261209-openEuler Hong Kong-Lingnan University.html` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；a-tag:1 个空/# href |
| `/en/news/20261224-What’s New in openEuler 24.03 LTS SP4/20261224-What’s New in openEuler 24.03 LTS SP4.html` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；a-tag:1 个非语义链接文案（如"More"） |
| `/zh/blog/20261204-openEuler-openPangu-2.0-Flash-Int8/20261204-openEuler-openPangu-2.0-Flash-Int8.html` | jsonld:BlogPosting 缺 Google 必填属性 image；a-tag:1 个空/# href；a-tag:18 个 _blank 外链缺 rel=noopener；image-alt:5 个 img 无 alt 属性 |
| `/zh/blog/20261216-openEuler IB-Robot/20261216-openEuler IB-Robot.html` | jsonld:BlogPosting 缺 Google 必填属性 image；a-tag:1 个空/# href；a-tag:18 个 _blank 外链缺 rel=noopener；image-alt:5 个 img 无 alt 属性 |
| `/zh/news/20261208-openEuler-Monthly-Bulletin-11/20261208-openEuler-Monthly-Bulletin-11.html` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；a-tag:1 个空/# href |
| `/zh/showcase/finance/20261225-Chongqing Bank Case/20261225-Chongqing Bank Case.html` | jsonld:Article 缺 Google 必填属性 image；jsonld:Article 缺 Google 必填属性 datePublished；jsonld:Article 缺 Google 必填属性 author；jsonld:Organization 缺 Google 必填属性 url |
| `/en/news/20261224-An Operating System for the Telecom Industry/20261224-An Operating System for the Telecom Industry.html` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；a-tag:1 个非语义链接文案（如"More"） |
| `/zh/blog/20261027-openEuler SkillHub/20261027-openEuler SkillHub.html` | jsonld:BlogPosting 缺 Google 必填属性 image；a-tag:1 个空/# href；a-tag:20 个 _blank 外链缺 rel=noopener；image-alt:5 个 img 无 alt 属性 |
| `/zh/blog/20261215-openEuler Agent Infra-06/20261215-openEuler Agent Infra-06.html` | jsonld:BlogPosting 缺 Google 必填属性 image；a-tag:1 个空/# href；a-tag:23 个 _blank 外链缺 rel=noopener；image-alt:5 个 img 无 alt 属性 |
| `/zh/news/20261123-openEuler-Hong Kong/20261123-openEuler-Hong Kong.html` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；a-tag:1 个空/# href |
| `/zh/news/26261221-openEuler-Q4/26261221-openEuler-Q4.html` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；a-tag:1 个空/# href |
| `/zh/blog/20261208-openEuler-vLLM-Ascend-Kimi K3.1 Pro/20261208-openEuler-vLLM-Ascend-Kimi K3.1 Pro.html` | jsonld:BlogPosting 缺 Google 必填属性 image；a-tag:1 个空/# href；a-tag:18 个 _blank 外链缺 rel=noopener；image-alt:5 个 img 无 alt 属性 |
| `/zh/news/20261214-openEuler HECOS 1.0/20261214-openEuler HECOS 1.0.html` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；a-tag:1 个空/# href |
| `/zh/news/20261104-openEuler-Monthly-Bulletin-10/20261104-openEuler-Monthly-Bulletin-10.html` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；a-tag:1 个空/# href |

## openGauss 官网（openGauss-portal）

- 源码：`—` → `f548e7377c`（v2）｜状态：analyzed
- dist 页面 1260 个（无 main 兜底 2，路由归并异常 0）｜本轮单页检查 2 页（错误页 0·告警页 2·干净 0）

### 增量页 TDK 缺失（台账 34 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/zh/events/2021-01-15/2021-01-15-PostgreSQL.html` | description 跨页重复（与 /en/events/2021-01-15/2021-01-15-PostgreSQL.html）："openGauss将参加第十届PostgreSQL中国技术大会，分享Keynote、Session。" | 2026-12-16 | `10339c4c6c` |
| `/zh/events/2021-08-17/findBug.html` | description 跨页重复（与 /zh/events/2022-09-05/findBug.html）："参与openGauss资料捉虫活动，发现或解决资料中的待改进点，提交有效的问题（Issue）或修改方法（PR,Pull …" | 2026-12-16 | `119d23ab41` |
| `/zh/events/2022-06-15/meetup.html` | description 跨页重复（与 /zh/events/2022-04-23/meetup.html）："主题：打造最具创新力开源数据库社区 把企业级的数据库能力带给用户" | 2026-12-21 | `0ca256e382` |
| `/zh/events/2022-09-05/findBug.html` | description 跨页重复（与 /zh/events/2021-08-17/findBug.html）："参与openGauss资料捉虫活动，发现或解决资料中的待改进点，提交有效的问题（Issue）或修改方法（PR,Pull …" | 2026-12-21 | `0ca256e382` |
| `/zh/events/2022-09-10/meetup.html` | description 跨页重复（与 /zh/events/2022-08-25/Meetup.html、/zh/events/2022-10-13/meetup.html）："主题：把企业级的数据库能力带给用户，共筑计算新生态共赢数字新时代" | 2026-12-16 | `119d23ab41` |
| `/zh/events/2022-10-13/meetup.html` | description 跨页重复（与 /zh/events/2022-08-25/Meetup.html、/zh/events/2022-09-10/meetup.html）："主题：把企业级的数据库能力带给用户，共筑计算新生态共赢数字新时代" | 2026-12-21 | `0ca256e382` |
| `/zh/user-practice/ai/kunpeng-rag/` | title 跨页重复（与 /zh/user-practice/ai/qingbaosoubao/、/zh/user-practice/energy/biandianzhan/）："某公司 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/ai/qingbaosoubao/` | title 跨页重复（与 /zh/user-practice/energy/biandianzhan/、/zh/user-practice/ai/kunpeng-rag/）："某公司 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `0ca256e382` |
| `/zh/user-practice/bigbusiness/xiaofeiyun/` | description 跨页重复（与 /en/user-practice/bigbusiness/xiaofeiyun/）："支撑消费者云数据库分布式云化改造" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/carrier/fujianyidong/` | description 跨页重复（与 /en/user-practice/carrier/fujianyidong/）："福建移动根据集团试点工作要求，同时结合省内自主创新改造工作的规划，目前已有12套数据库计划选型磐维数据库，其中计费日志库…" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/carrier/jiangxiyidong/` | description 跨页重复（与 /en/user-practice/carrier/jiangxiyidong/）："江西移动省公司智慧网格数据库自主创新迁移项目，在运营商领域的核心业务系统中发挥关键作用。" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/carrier/liantong-ziyuan/` | title 跨页重复（与 /zh/user-practice/carrier/liantong2/、/zh/user-practice/carrier/zhongguoliantong/）："中国联通 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/carrier/liantong2/` | title 跨页重复（与 /zh/user-practice/carrier/liantong-ziyuan/、/zh/user-practice/carrier/zhongguoliantong/）："中国联通 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/carrier/yidong/` | description 跨页重复（与 /en/user-practice/carrier/yidong/）："基于磐维数据库的生态研发和创新实践，为行业应用提供高兼容、高可靠、高性能、无开源传染风险的OLTP数据库及配套工具。" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/carrier/zhejiangyidong-crm/` | title 跨页重复（与 /zh/user-practice/carrier/zhejiangyidong/）："浙江移动 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/carrier/zhejiangyidong/）："openGauss助力浙江移动CRM系统升级" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/carrier/zhejiangyidong/` | title 跨页重复（与 /zh/user-practice/carrier/zhejiangyidong-crm/）："浙江移动 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/carrier/zhejiangyidong-crm/）："openGauss助力浙江移动CRM系统升级" | 2026-12-21 | `0ca256e382` |
| `/zh/user-practice/energy/biandianzhan/` | title 跨页重复（与 /zh/user-practice/ai/kunpeng-rag/、/zh/user-practice/ai/qingbaosoubao/）："某公司 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/energy/guojiadianwang/` | title 跨页重复（与 /zh/user-practice/energy/guojiadianwang2/）："国家电网 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/energy/guojiadianwang2/）："满足生产系统数据库高可用要求，降低监控成本和投入" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/energy/guojiadianwang2/` | title 跨页重复（与 /zh/user-practice/energy/guojiadianwang/）："国家电网 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/energy/guojiadianwang/）："满足生产系统数据库高可用要求，降低监控成本和投入" | 2026-12-16 | `0ca256e382` |
| `/zh/user-practice/finance/bohai-hegui/` | title 跨页重复（与 /zh/user-practice/finance/bohai/）："渤海财险 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/finance/bohai/）："数据合规，为企业持续经营保驾护航" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/finance/bohai/` | title 跨页重复（与 /zh/user-practice/finance/bohai-hegui/）："渤海财险 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/finance/bohai-hegui/）："数据合规，为企业持续经营保驾护航" | 2026-12-21 | `0ca256e382` |
| `/zh/user-practice/finance/huaan-pingtai/` | title 跨页重复（与 /zh/user-practice/finance/huaanzhengquan/）："华安证券 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/finance/minshengbank/` | description 跨页重复（与 /en/user-practice/finance/minshengbank/）："中国民生银行数据库规模化自主创新实践，支持全行各类系统模块200+，系统客户基数超过7000万。" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/finance/youzheng-xinhexin/` | title 跨页重复（与 /zh/user-practice/finance/youzheng/）："邮政储蓄银行 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/finance/youzheng/）："基于鲲鹏全栈构筑新核心系统率先上线，加速数字银行建设" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/finance/youzheng/` | title 跨页重复（与 /zh/user-practice/finance/youzheng-xinhexin/）："邮政储蓄银行 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/finance/youzheng-xinhexin/）："基于鲲鹏全栈构筑新核心系统率先上线，加速数字银行建设" | 2026-12-16 | `0ca256e382` |
| `/zh/user-practice/finance/zhonghua-kunpeng/` | title 跨页重复（与 /zh/user-practice/finance/zhonghua/）："中华保险 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/finance/zhonghua/）："核心系统向鲲鹏全栈迁移，性能300%提升" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/government/zhengwuyun/` | title 跨页重复（与 /zh/user-practice/others/zhengwuyun/）："某市政务云 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/others/zhengwuyun/）："数据高效处理，安全可信，打造领先的数字化政务云平台" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/manufacture/biyadi/` | title 跨页重复（与 /zh/user-practice/manufacture/biyadi2/）："比亚迪 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/manufacture/biyadi2/）："制造核心数据库，性能整体提升50%" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/manufacture/biyadi2/` | title 跨页重复（与 /zh/user-practice/manufacture/biyadi/）："比亚迪 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/manufacture/biyadi/）："制造核心数据库，性能整体提升50%" | 2026-12-16 | `0ca256e382` |
| `/zh/user-practice/medical/nanjingweijianwei/` | description 跨页重复（与 /en/user-practice/medical/nanjingweijianwei/）："Vastbase助力医疗行业信息化升级" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/medical/nanjingweijianwei2/` | title 跨页重复（与 /zh/user-practice/medical/nanjingweijianwei/）："南京卫健委 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/medical/nanjingweijianwei/）："Vastbase助力医疗行业信息化升级" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/others/xxzw/` | description 跨页重复（与 /en/user-practice/others/xxzw/）："2024年度西咸政务云升级改造，覆盖了14个厅局单位的三十多个业务系统，满足多领域政务服务需求。" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/others/zhengwuyun/` | title 跨页重复（与 /zh/user-practice/government/zhengwuyun/）："某市政务云 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/government/zhengwuyun/）："数据高效处理，安全可信，打造领先的数字化政务云平台" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/transport/liaoningjiaotong/` | title 跨页重复（与 /zh/user-practice/others/liaoningjiaotong/）："辽宁省交通运输厅 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 2 页）

| 页面 | 告警 |
|------|------|
| `/en/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:2 个非语义链接文案（如"Learn More"）；a-tag:5 个 javascript: href；image-alt:24 个 img 无 alt 属性 |
| `/zh/` | jsonld:SoftwareApplication 缺 Google 必填属性 operatingSystem；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:WebSite：缺少 inLanguage(中文站应为 zh-CN)；a-tag:5 个 javascript: href |

## MindSpore 官网（MindSpore-portal）

- 源码：`—` → `db265f1eb2`（master）｜状态：analyzed
- dist 页面 2356 个（无 main 兜底 8，路由归并异常 0）｜本轮单页检查 29 页（错误页 0·告警页 29·干净 0）

### 增量页 TDK 缺失（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/` | description 跨页重复（与 /news/detail/）："华为开源自研AI框架MindSpore。自动微分、并行加持，一次训练，可多场景部署。支持端边云全场景的深度学习训练推理框…" | 2026-12-15 | `a5e45dc94a` |

### 增量页 JSON-LD 硬性错误（台账 4 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/activities/` | @context 异常：@context 异常: "https://schema.org" | 2026-12-23 | `851c83b833` |
| `/lite/` | @context 异常：@context 异常: "https://schema.org" | 2026-12-22 | `851c83b833` |
| `/sig/DVM/` | 1 个 ld+json 块 JSON 语法无效 | 2026-12-22 | `851c83b833` |
| `/sig/Security %26 Trusted AI/` | 1 个 ld+json 块 JSON 语法无效 | 2026-12-22 | `851c83b833` |

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/news/en/3612/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/technology-blogs/zh/1040/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:24 个 img 无 alt 属性 |
| `/technology-blogs/zh/957/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:9 个 img 无 alt 属性 |
| `/version-updates/en/1080/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/version-updates/en/2_11_en/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:10 个 img 无 alt 属性 |
| `/version-updates/en/3446/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/calendar/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:4 个 img 无 alt 属性 |
| `/news/zh/945/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/zh/971/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:20 个 img 无 alt 属性 |
| `/version-updates/en/2_9_en/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/version-updates/en/3734/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/version-updates/zh/1462/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/activities/zh/summit-achievement-2024/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/news/en/3613/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/1039/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/944/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/en/1077/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:7 个 img 无 alt 属性 |
| `/technology-blogs/en/3442/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:11 个 img 无 alt 属性 |
| `/technology-blogs/zh/961/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:8 个 img 无 alt 属性 |

## openUBMC 官网（openUBMC-portal）

- 源码：`—` → `c51cc42c21`（main）｜状态：analyzed
- dist 页面 298 个（无 main 兜底 10，路由归并异常 0）｜本轮单页检查 28 页（错误页 7·告警页 21·干净 0）

### 增量页 TDK 缺失（台账 26 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/blogs/cla/` | description 跨页重复（与 /zh/blogs/cla/）："CLA 是 Contributor License Agreement 的缩写，一般翻译为贡献者许可协议。" | 2026-12-16 | `76d733e65b` |
| `/en/blogs/contribution-guide/` | description 跨页重复（与 /zh/blogs/contribution-guide/）："注册openUBMC账号，成为社区的一员" | 2026-12-16 | `76d733e65b` |
| `/en/blogs/sig-meeting-guide/` | description 跨页重复（与 /zh/blogs/sig-meeting-guide/）："openUBMC 开源社区按照不同的SIG（Special Interest Group）来组织开发及版本相关工作。" | 2026-12-16 | `76d733e65b` |
| `/en/download/community/detail/openUBMC 25.12 LTS SP4/` | description 跨页重复（与 /zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 LTS 白皮书/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："openUBMC" | 2026-12-16 | `76d733e65b` |
| `/en/version/1.0.0/` | description 跨页重复（与 /en/version/latest/、/zh/version/1.0.0/）："openUBMC 是一款架构领先、开发友好、开放标准的开源 BMC。采用协议“木兰宽松许可证”（Mulan PSL V2…" | 2026-12-16 | `76d733e65b` |
| `/en/version/25.03/` | description 跨页重复（与 /zh/version/25.03/）："作为25年首版本，openUBMC 25.03 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以自由复制…" | 2026-12-16 | `76d733e65b` |
| `/en/version/25.06/` | description 跨页重复（与 /zh/version/25.06/）："作为25年第二个创新版本，openUBMC 25.06 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-16 | `76d733e65b` |
| `/en/version/25.09/` | description 跨页重复（与 /zh/version/25.09/）："作为25年第三个创新版本，openUBMC 25.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-16 | `76d733e65b` |
| `/en/version/latest/` | description 跨页重复（与 /en/version/1.0.0/、/zh/version/1.0.0/）："openUBMC 是一款架构领先、开发友好、开放标准的开源 BMC。采用协议“木兰宽松许可证”（Mulan PSL V2…" | 2026-12-16 | `76d733e65b` |
| `/zh/blogs/cla/` | description 跨页重复（与 /en/blogs/cla/）："CLA 是 Contributor License Agreement 的缩写，一般翻译为贡献者许可协议。" | 2026-12-15 | `76d733e65b` |
| `/zh/blogs/contribution-guide/` | description 跨页重复（与 /en/blogs/contribution-guide/）："注册openUBMC账号，成为社区的一员" | 2026-12-15 | `76d733e65b` |
| `/zh/blogs/sig-meeting-guide/` | description 跨页重复（与 /en/blogs/sig-meeting-guide/）："openUBMC 开源社区按照不同的SIG（Special Interest Group）来组织开发及版本相关工作。" | 2026-12-15 | `76d733e65b` |
| `/zh/download/community/detail/openUBMC 25.12 LTS SP4/` | description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 白皮书/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/ 等 4 页）："openUBMC" | 2026-12-15 | `c51cc42c21` |
| `/zh/news/202511-docs-update/` | description 跨页重复（与 /zh/news/202611-docs-update/）："快来看看文档中心11月又做了哪些更新吧！" | 2026-12-15 | `76d733e65b` |
| `/zh/news/202611-docs-update/` | description 跨页重复（与 /zh/news/202511-docs-update/）："快来看看文档中心11月又做了哪些更新吧！" | 2026-12-15 | `76d733e65b` |
| `/zh/news/community-operation-report1-3/` | description 跨页重复（与 /zh/news/community-opration-report4/）："2026年第一季度，openUBMC社区在技术迭代与生态建设上取得扎实进展。" | 2026-12-15 | `76d733e65b` |
| `/zh/news/community-opration-report4/` | description 跨页重复（与 /zh/news/community-operation-report1-3/）："2026年第一季度，openUBMC社区在技术迭代与生态建设上取得扎实进展。" | 2026-12-15 | `76d733e65b` |
| `/zh/version/1.0.0/` | description 跨页重复（与 /en/version/1.0.0/、/en/version/latest/）："openUBMC 是一款架构领先、开发友好、开放标准的开源 BMC。采用协议“木兰宽松许可证”（Mulan PSL V2…" | 2026-12-15 | `76d733e65b` |
| `/zh/version/25-12-LTS-SP4/` | description 跨页重复（与 /zh/version/latest/）："openUBMC 25.12 LTS SP4 版本是基于 openUBMC 25.12 LTS SP3 发布的补丁版本，…" | 2026-12-24 | `c51cc42c21` |
| `/zh/version/25.03/` | description 跨页重复（与 /en/version/25.03/）："作为25年首版本，openUBMC 25.03 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以自由复制…" | 2026-12-15 | `c51cc42c21` |
| `/zh/version/25.06/` | description 跨页重复（与 /en/version/25.06/）："作为25年第二个创新版本，openUBMC 25.06 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `c51cc42c21` |
| `/zh/version/25.09/` | description 跨页重复（与 /en/version/25.09/）："作为25年第三个创新版本，openUBMC 25.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `c51cc42c21` |
| `/zh/version/latest/` | description 跨页重复（与 /zh/version/25-12-LTS-SP4/）："openUBMC 25.12 LTS SP4 版本是基于 openUBMC 25.12 LTS SP3 发布的补丁版本，…" | 2026-12-15 | `c96d350164` |
| `/zh/whitepapers/openUBMC 26.12 白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/、/zh/whitepapers/openUBMC 管理系统技术白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/ 等 4 页）："openUBMC" | 2026-12-25 | `c51cc42c21` |
| `/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 26.12 LTS 白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 LTS 白皮书/）："openUBMC" | 2026-12-15 | `b6818e88ad` |
| `/zh/whitepapers/openUBMC 管理系统技术白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 26.12 白皮书/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 白皮书/ 等 4 页）："openUBMC" | 2026-12-25 | `c51cc42c21` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/zh/whitepapers/openUBMC 26.12 白皮书/` | jsonld:本页无 JSON-LD 合法块；structure:无 h1；structure:无 main 元素；tdk:keywords 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/en/version/25-12-LTS-SP4/、/zh/course/ 等 8 页）："openUBMC" |
| `/zh/whitepapers/openUBMC 管理系统技术白皮书/` | jsonld:本页无 JSON-LD 合法块；structure:无 h1；structure:无 main 元素；tdk:keywords 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/en/version/25-12-LTS-SP4/、/zh/course/ 等 8 页）："openUBMC" |
| `/zh/download/community/detail/openUBMC 25.03/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/download/community/detail/openUBMC 25.06/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/download/community/detail/openUBMC 25.09/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/download/community/detail/openUBMC 25.12 LTS/` | a-tag:4 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性；structure:无 h1 |
| `/zh/download/community/detail/openUBMC 25.12 LTS SP1/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/download/community/detail/openUBMC 25.12 LTS SP2/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/download/community/detail/openUBMC 25.12 LTS SP3/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/download/community/detail/openUBMC 25.12 LTS SP4/` | jsonld:本页无 JSON-LD 合法块；a-tag:4 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/zh/download/community/detail/openUBMC 26.03/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/download/community/detail/openUBMC 26.06/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/download/community/detail/openUBMC 26.09/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/download/community/latest/` | a-tag:10 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/zh/download/` | a-tag:10 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/zh/events/list/` | jsonld:WebSite：缺少 inLanguage(中文站应为 zh-CN)；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:15 个 img 无 alt 属性 |
| `/zh/sig/apply/` | a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性；structure:2 个 h1（应唯一） |
| `/zh/summit/summit2026/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/zh/version/25-12-LTS-SP4/` | jsonld:本页无 JSON-LD 合法块；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/zh/version/25.03/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |

## HiFloat（HiFloat）

- 源码：`—` → `0472bb5915`（main）｜状态：analyzed
- dist 页面 73 个（无 main 兜底 11，路由归并异常 0）｜本轮单页检查 17 页（错误页 1·告警页 16·干净 0）

### 增量页 TDK 缺失（台账 2 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/zh/news/20260610/` | description 跨页重复（与 /zh/news/20260626-ICME/）："随着大语言模型和多模态生成模型不断演进，算力成本、显存占用和能源效率成为规模化应用过程中无法回避的重要问题。如何在保障模…" | 2026-12-20 | `0472bb5915` |
| `/zh/news/20260626-ICME/` | description 跨页重复（与 /zh/news/20260610/）："随着大语言模型和多模态生成模型不断演进，算力成本、显存占用和能源效率成为规模化应用过程中无法回避的重要问题。如何在保障模…" | 2026-12-20 | `0472bb5915` |

### 增量页 JSON-LD 硬性错误（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/space/` | @context 异常：@context 异常: 缺失 | 2026-12-12 | `0472bb5915` |

### 告警参考（未入台账，前 17 页）

| 页面 | 告警 |
|------|------|
| `/en/news/20261202_2/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20261203/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20261205/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20261210/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/news/20261202_2/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/news/20261203/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/news/20261205/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/news/20261210/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/blogs/20251121-HiFloat8/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/blogs/20251219-HiFloat8/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener；image-alt:2 个 img 无 alt 属性 |
| `/en/blogs/20260226-HiFloat8/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:TechArticle 缺 Google 必填属性 author |
| `/en/news/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/space/` | a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:TechArticle 缺 Google 必填属性 author |
| `/zh/news/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/space/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url |
