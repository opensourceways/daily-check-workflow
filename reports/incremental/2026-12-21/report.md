# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-21

- 运行时间：2026-12-21T16:42:09.675Z｜模式：incrementalCheck 全部项目 --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| openGauss-portal | —→0ca256e382 | 0 | 1258 | 0 | 34 | 0 | tdk:updated jsonld:none |
| openUBMC-portal | —→76d733e65b | 2 | 280 | 2 | 25 | 0 | tdk:query-failed jsonld:none |
| HiFloat | —→0472bb5915 | 0 | 54 | 0 | 2 | 1 | tdk:created jsonld:unchanged |

## openGauss 官网（openGauss-portal）

- 源码：`—` → `0ca256e382`（v2）｜状态：analyzed
- dist 页面 1260 个（无 main 兜底 2，路由归并异常 0）｜本轮单页检查 500 页（错误页 9·告警页 491·干净 0）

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

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/en/ai/rag/` | jsonld:本页无 JSON-LD 合法块；image-alt:4 个 img alt 为空串 |
| `/en/blogs/2022/Basic-Principles-of-the-Patroni-for-openGauss-HA-Solution.html` | jsonld:本页无 JSON-LD 合法块；a-tag:3 个空/# href；image-alt:4 个 img alt 为空串 |
| `/en/blogs/2022/Core-Technologies-of-openGauss-Database-(II).html` | jsonld:本页无 JSON-LD 合法块；a-tag:9 个空/# href；image-alt:5 个 img alt 为空串 |
| `/en/blogs/2022/Everything-You-Want-to-Know-About-the-openGauss-Ledger-Database.html` | jsonld:本页无 JSON-LD 合法块；a-tag:27 个空/# href；image-alt:12 个 img alt 为空串 |
| `/en/blogs/2022/Introduction-to-Multi-Core-Optimization-of-openGauss-on-Kunpeng-Servers.html` | jsonld:本页无 JSON-LD 合法块；a-tag:3 个空/# href；image-alt:13 个 img alt 为空串 |
| `/en/blogs/2022/SQL-Engine-Source-Parsing.html` | jsonld:本页无 JSON-LD 合法块；a-tag:726 个空/# href；image-alt:4 个 img 无 alt 属性；image-alt:26 个 img alt 为空串 |
| `/en/blogs/2022/Transaction-Mechanism-Source-Code-Analysis.html` | jsonld:本页无 JSON-LD 合法块；a-tag:435 个空/# href；image-alt:26 个 img 无 alt 属性；image-alt:28 个 img alt 为空串 |
| `/en/blogs/2022/Using-pgloader-to-Migrate-Data-from-MySQL-to-openGauss.html` | jsonld:本页无 JSON-LD 合法块；a-tag:7 个空/# href；image-alt:9 个 img alt 为空串 |
| `/en/blogs/2022/openGauss-AI4DB-and-DB4AI.html` | jsonld:本页无 JSON-LD 合法块；a-tag:3 个空/# href；image-alt:9 个 img alt 为空串 |
| `/en/blogs/RDMA/RDMA_Network_Guide.html` | jsonld:本页无 JSON-LD 合法块；a-tag:130 个空/# href；a-tag:1 个 _blank 外链缺 rel=noopener；image-alt:17 个 img alt 为空串 |
| `/en/brand/` | image-alt:1 个 img 无 alt 属性；image-alt:5 个 img alt 为空串 |
| `/en/contribution/detail.html` | jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:WebSite：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:59 个 _blank 外链缺 rel=noopener |
| `/en/cve/` | image-alt:5 个 img alt 为空串 |
| `/en/download/life-cycle/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url |
| `/en/events/bootcamp.html` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；image-alt:3 个 img 无 alt 属性；image-alt:3 个 img alt 为空串；structure:无 h1 |
| `/en/member/detail/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url |
| `/en/news/2020-10-12/20201012.html` | jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/en/news/2021-09-30/20210930.html` | jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/en/online-communication/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；image-alt:4 个 img 无 alt 属性；image-alt:4 个 img alt 为空串 |
| `/en/security-advisories/detail/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:BreadcrumbList：第 1 项缺少 name；image-alt:3 个 img alt 为空串 |

## openUBMC 官网（openUBMC-portal）

- 源码：`—` → `76d733e65b`（main）｜状态：analyzed
- dist 页面 291 个（无 main 兜底 9，路由归并异常 0）｜本轮单页检查 282 页（错误页 23·告警页 259·干净 0）

### 增量页 TDK 缺失（台账 25 页）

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
| `/zh/download/community/detail/openUBMC 25.12 LTS SP4/` | description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 LTS 白皮书/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："openUBMC" | 2026-12-15 | `76d733e65b` |
| `/zh/news/202511-docs-update/` | description 跨页重复（与 /zh/news/202611-docs-update/）："快来看看文档中心11月又做了哪些更新吧！" | 2026-12-15 | `76d733e65b` |
| `/zh/news/202611-docs-update/` | description 跨页重复（与 /zh/news/202511-docs-update/）："快来看看文档中心11月又做了哪些更新吧！" | 2026-12-15 | `76d733e65b` |
| `/zh/news/community-operation-report1-3/` | description 跨页重复（与 /zh/news/community-opration-report4/）："2026年第一季度，openUBMC社区在技术迭代与生态建设上取得扎实进展。" | 2026-12-15 | `76d733e65b` |
| `/zh/news/community-opration-report4/` | description 跨页重复（与 /zh/news/community-operation-report1-3/）："2026年第一季度，openUBMC社区在技术迭代与生态建设上取得扎实进展。" | 2026-12-15 | `76d733e65b` |
| `/zh/version/1.0.0/` | description 跨页重复（与 /en/version/1.0.0/、/en/version/latest/）："openUBMC 是一款架构领先、开发友好、开放标准的开源 BMC。采用协议“木兰宽松许可证”（Mulan PSL V2…" | 2026-12-15 | `76d733e65b` |
| `/zh/version/25.03/` | description 跨页重复（与 /en/version/25.03/）："作为25年首版本，openUBMC 25.03 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以自由复制…" | 2026-12-15 | `76d733e65b` |
| `/zh/version/25.06/` | description 跨页重复（与 /en/version/25.06/）："作为25年第二个创新版本，openUBMC 25.06 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `76d733e65b` |
| `/zh/version/25.09/` | description 跨页重复（与 /en/version/25.09/）："作为25年第三个创新版本，openUBMC 25.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `76d733e65b` |
| `/zh/version/26.09/` | description 跨页重复（与 /zh/version/latest/）："作为26年第3个创新版本，openUBMC 26.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `76d733e65b` |
| `/zh/version/latest/` | description 跨页重复（与 /zh/version/26.09/）："作为26年第3个创新版本，openUBMC 26.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `76d733e65b` |
| `/zh/whitepapers/openUBMC 26.12 LTS 白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："openUBMC" | 2026-12-15 | `b6818e88ad` |
| `/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 26.12 LTS 白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 LTS 白皮书/）："openUBMC" | 2026-12-15 | `b6818e88ad` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/zh/course/northbound_access_demo/` | jsonld:本页无 JSON-LD 合法块；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/zh/course/southbound_adaptation_demo/` | jsonld:本页无 JSON-LD 合法块；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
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
| `/en/blogs/start_openUBMC/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/en/charter/` | jsonld:Article 缺 Google 必填属性 image；jsonld:Article 缺 Google 必填属性 datePublished；jsonld:Article 缺 Google 必填属性 author；jsonld:WebPage 缺 Google 必填属性 url |
| `/en/code-of-conduct/` | jsonld:Article 缺 Google 必填属性 image；jsonld:Article 缺 Google 必填属性 datePublished；jsonld:Article 缺 Google 必填属性 author；jsonld:WebPage 缺 Google 必填属性 url |
| `/en/contact-us/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:2 个 img 无 alt 属性 |

## HiFloat（HiFloat）

- 源码：`—` → `0472bb5915`（main）｜状态：analyzed
- dist 页面 65 个（无 main 兜底 11，路由归并异常 0）｜本轮单页检查 54 页（错误页 3·告警页 51·干净 0）

### 增量页 TDK 缺失（台账 2 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/zh/news/20260610/` | description 跨页重复（与 /zh/news/20260626-ICME/）："随着大语言模型和多模态生成模型不断演进，算力成本、显存占用和能源效率成为规模化应用过程中无法回避的重要问题。如何在保障模…" | 2026-12-20 | `0472bb5915` |
| `/zh/news/20260626-ICME/` | description 跨页重复（与 /zh/news/20260610/）："随着大语言模型和多模态生成模型不断演进，算力成本、显存占用和能源效率成为规模化应用过程中无法回避的重要问题。如何在保障模…" | 2026-12-20 | `0472bb5915` |

### 增量页 JSON-LD 硬性错误（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/space/` | @context 异常：@context 异常: 缺失 | 2026-12-12 | `0472bb5915` |

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/en/activity/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:3 个 _blank 外链缺 rel=noopener；image-alt:4 个 img alt 为空串 |
| `/en/blogs/20251121-HiFloat8/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/blogs/20251219-HiFloat8/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener；image-alt:2 个 img 无 alt 属性 |
| `/en/blogs/20260226-HiFloat8/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/blogs/20260916/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/blogs/20260922/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/blogs/20261030/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/events/co-creation/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:4 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/en/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:TechArticle 缺 Google 必填属性 author |
| `/en/news/20260707/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20260828/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener；image-alt:1 个 alt 为占位词（如"img"） |
| `/en/news/20260901/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20260924/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20261010/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20261026/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20261202/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/search/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/space/` | a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/technical/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
