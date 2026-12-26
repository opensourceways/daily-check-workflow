# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-26

- 运行时间：2026-12-26T13:59:06.348Z｜模式：incrementalCheck 全部项目 --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| openGauss-portal | —→af12dbb36e | 0 | 4 | 0 | 34 | 0 | tdk:unchanged jsonld:none |
| MindSpore-portal | —→3dd45c53ad | 0 | 22 | 0 | 1 | 4 | tdk:updated jsonld:updated |
| openUBMC-portal | —→906a6594db | 2 | 208 | 0 | 26 | 0 | tdk:query-failed jsonld:none |
| HiFloat | —→0472bb5915 | 0 | 8 | 0 | 2 | 1 | tdk:unchanged jsonld:unchanged |

## openGauss 官网（openGauss-portal）

- 源码：`—` → `af12dbb36e`（v2）｜状态：analyzed
- dist 页面 1260 个（无 main 兜底 2，路由归并异常 0）｜本轮单页检查 4 页（错误页 0·告警页 4·干净 0）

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

### 告警参考（未入台账，前 4 页）

| 页面 | 告警 |
|------|------|
| `/en/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:2 个非语义链接文案（如"Learn More"）；a-tag:5 个 javascript: href；image-alt:24 个 img 无 alt 属性 |
| `/zh/` | jsonld:SoftwareApplication 缺 Google 必填属性 operatingSystem；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:WebSite：缺少 inLanguage(中文站应为 zh-CN)；a-tag:5 个 javascript: href |
| `/zh/member/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url |
| `/en/member/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url |

## MindSpore 官网（MindSpore-portal）

- 源码：`—` → `3dd45c53ad`（master）｜状态：analyzed
- dist 页面 2356 个（无 main 兜底 8，路由归并异常 0）｜本轮单页检查 22 页（错误页 1·告警页 21·干净 0）

### 增量页 TDK 缺失（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/` | description 跨页重复（与 /news/detail/）："华为开源自研AI框架MindSpore。自动微分、并行加持，一次训练，可多场景部署。支持端边云全场景的深度学习训练推理框…" | 2026-12-15 | `3dd45c53ad` |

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
| `/activities/zh/mindspore-internship/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/activities/zh/summit-achievement-2024/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/news/zh/975/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/en/3442/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:11 个 img 无 alt 属性 |
| `/technology-blogs/zh/961/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:8 个 img 无 alt 属性 |
| `/version-updates/en/2_8_en/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:191 个 img 无 alt 属性 |
| `/technology-blogs/zh/973/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:26 个 img 无 alt 属性 |
| `/version-updates/en/2_10_en/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:17 个 img 无 alt 属性 |
| `/version-updates/en/3233/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/version-updates/en/3817/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/zh/1040/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:24 个 img 无 alt 属性 |
| `/technology-blogs/zh/957/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:9 个 img 无 alt 属性 |
| `/version-updates/en/1080/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/version-updates/en/2_11_en/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:10 个 img 无 alt 属性 |
| `/activities/zh/mindspore-internship-2025-09/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:8 个 img 无 alt 属性 |
| `/calendar/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:4 个 img 无 alt 属性 |
| `/news/en/3614/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/945/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/zh/971/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:20 个 img 无 alt 属性 |

## openUBMC 官网（openUBMC-portal）

- 源码：`—` → `906a6594db`（main）｜状态：analyzed
- dist 页面 300 个（无 main 兜底 10，路由归并异常 0）｜本轮单页检查 210 页（错误页 14·告警页 196·干净 0）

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
| `/zh/blogs/cla/` | description 跨页重复（与 /en/blogs/cla/）："CLA 是 Contributor License Agreement 的缩写，一般翻译为贡献者许可协议。" | 2026-12-15 | `906a6594db` |
| `/zh/blogs/contribution-guide/` | description 跨页重复（与 /en/blogs/contribution-guide/）："注册openUBMC账号，成为社区的一员" | 2026-12-15 | `906a6594db` |
| `/zh/blogs/sig-meeting-guide/` | description 跨页重复（与 /en/blogs/sig-meeting-guide/）："openUBMC 开源社区按照不同的SIG（Special Interest Group）来组织开发及版本相关工作。" | 2026-12-15 | `906a6594db` |
| `/zh/download/community/detail/openUBMC 25.12 LTS SP4/` | description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 白皮书/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/ 等 4 页）："openUBMC" | 2026-12-15 | `906a6594db` |
| `/zh/news/202511-docs-update/` | description 跨页重复（与 /zh/news/202611-docs-update/）："快来看看文档中心11月又做了哪些更新吧！" | 2026-12-15 | `906a6594db` |
| `/zh/news/202611-docs-update/` | description 跨页重复（与 /zh/news/202511-docs-update/）："快来看看文档中心11月又做了哪些更新吧！" | 2026-12-15 | `906a6594db` |
| `/zh/news/community-operation-report1-3/` | description 跨页重复（与 /zh/news/community-opration-report4/）："2026年第一季度，openUBMC社区在技术迭代与生态建设上取得扎实进展。" | 2026-12-15 | `906a6594db` |
| `/zh/news/community-opration-report4/` | description 跨页重复（与 /zh/news/community-operation-report1-3/）："2026年第一季度，openUBMC社区在技术迭代与生态建设上取得扎实进展。" | 2026-12-15 | `906a6594db` |
| `/zh/version/1.0.0/` | description 跨页重复（与 /en/version/1.0.0/、/en/version/latest/）："openUBMC 是一款架构领先、开发友好、开放标准的开源 BMC。采用协议“木兰宽松许可证”（Mulan PSL V2…" | 2026-12-15 | `906a6594db` |
| `/zh/version/25-12-LTS-SP4/` | description 跨页重复（与 /zh/version/latest/）："openUBMC 25.12 LTS SP4 版本是基于 openUBMC 25.12 LTS SP3 发布的补丁版本，…" | 2026-12-24 | `906a6594db` |
| `/zh/version/25.03/` | description 跨页重复（与 /en/version/25.03/）："作为25年首版本，openUBMC 25.03 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以自由复制…" | 2026-12-15 | `906a6594db` |
| `/zh/version/25.06/` | description 跨页重复（与 /en/version/25.06/）："作为25年第二个创新版本，openUBMC 25.06 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `906a6594db` |
| `/zh/version/25.09/` | description 跨页重复（与 /en/version/25.09/）："作为25年第三个创新版本，openUBMC 25.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `906a6594db` |
| `/zh/version/latest/` | description 跨页重复（与 /zh/version/25-12-LTS-SP4/）："openUBMC 25.12 LTS SP4 版本是基于 openUBMC 25.12 LTS SP3 发布的补丁版本，…" | 2026-12-15 | `906a6594db` |
| `/zh/whitepapers/openUBMC 26.12 白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/、/zh/whitepapers/openUBMC 管理系统技术白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/ 等 4 页）："openUBMC" | 2026-12-25 | `c51cc42c21` |
| `/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 26.12 LTS 白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 LTS 白皮书/）："openUBMC" | 2026-12-15 | `b6818e88ad` |
| `/zh/whitepapers/openUBMC 管理系统技术白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 26.12 白皮书/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 白皮书/ 等 4 页）："openUBMC" | 2026-12-25 | `c51cc42c21` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/zh/news/20261224-wangxun-nic-adaptation/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN) |
| `/zh/news/20261225-annual-meeting-recap/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN) |
| `/zh/ai-coding-assistants/` | jsonld:Article 缺 Google 必填属性 image；jsonld:Article 缺 Google 必填属性 datePublished；jsonld:Article 缺 Google 必填属性 author；jsonld:WebPage 缺 Google 必填属性 url |
| `/zh/blogs/20250726/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/202508071/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/202508072/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/20250815/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/20260605UBMC/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/20260723UBMC/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/20260903UBMC-baiao/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/20260929UBMC-ruantonghuafang/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/20261112UBMC-component-score/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/20261116UBMC-bootraid-b310n/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization 缺 Google 必填属性 url |
| `/zh/blogs/20261119UBMC-studio-white-branding/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization 缺 Google 必填属性 url |
| `/zh/blogs/20261123UBMC-local-firmware-store/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/20261217UBMC-multi-chip-support/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/2506-bmc-studio/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/Algorithm Explained/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/BMC-supernode/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/Migration_system/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |

## HiFloat（HiFloat）

- 源码：`—` → `0472bb5915`（main）｜状态：analyzed
- dist 页面 73 个（无 main 兜底 11，路由归并异常 0）｜本轮单页检查 8 页（错误页 0·告警页 8·干净 0）

### 增量页 TDK 缺失（台账 2 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/zh/news/20260610/` | description 跨页重复（与 /zh/news/20260626-ICME/）："随着大语言模型和多模态生成模型不断演进，算力成本、显存占用和能源效率成为规模化应用过程中无法回避的重要问题。如何在保障模…" | 2026-12-20 | `0472bb5915` |
| `/zh/news/20260626-ICME/` | description 跨页重复（与 /zh/news/20260610/）："随着大语言模型和多模态生成模型不断演进，算力成本、显存占用和能源效率成为规模化应用过程中无法回避的重要问题。如何在保障模…" | 2026-12-20 | `0472bb5915` |

### 增量页 JSON-LD 硬性错误（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/space/` | @context 异常：@context 异常: 缺失 | 2026-12-12 | `0472bb5915` |

### 告警参考（未入台账，前 8 页）

| 页面 | 告警 |
|------|------|
| `/en/events/co-creation/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:4 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/en/news/20260707/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20260828/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener；image-alt:1 个 alt 为占位词（如"img"） |
| `/en/news/20260901/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20260924/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20261010/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20261026/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20261202/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
