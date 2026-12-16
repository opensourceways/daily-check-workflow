# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-16

- 运行时间：2026-12-16T02:50:37.792Z｜模式：incrementalCheck 全部项目 --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| openGauss-portal | —→119d23ab41 | 1 | 1289 | 0 | 46 | 0 | tdk:created jsonld:none |
| MindSpore-portal | —→a5e45dc94a | 0 | 20 | 0 | 1 | 0 | tdk:unchanged jsonld:none |
| openUBMC-portal | —→f0d3edf1c6 | 0 | 281 | 0 | 25 | 0 | tdk:query-failed jsonld:none |
| HiFloat | —→cf9946521c | 0 | 15 | 0 | 0 | 1 | tdk:none jsonld:unchanged |

## openGauss 官网（openGauss-portal）

- 源码：`—` → `119d23ab41`（v2）｜状态：analyzed
- dist 页面 1292 个（无 main 兜底 2，路由归并异常 0）｜本轮单页检查 500 页（错误页 46·告警页 454·干净 0）

### 增量页 TDK 缺失（台账 46 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/user-practice/bigbusiness/caizhengting/` | description 跨页重复（与 /zh/user-practice/bigbusiness/caizhengting/）："为预算管理一体化核心业务系统打造企业级分布式数据库平台" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/bigbusiness/qixiangju/` | description 跨页重复（与 /zh/user-practice/bigbusiness/qixiangju/）："为四川气象提供稳定气象服务保障，提升气象精度" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/bigbusiness/yangguangwang/` | description 跨页重复（与 /zh/user-practice/bigbusiness/yangguangwang/）："国产数据库快速平滑迁移，综合性能提升30%" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/carrier/chinatower/` | description 跨页重复（与 /zh/user-practice/carrier/chinatower/）："IT系统数据库自主创新实践，高性能高并发处理应对多样化场景。" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/carrier/guangdongyidong/` | description 跨页重复（与 /zh/user-practice/carrier/guangdongyidong/）："中国移动广东公司新一代核心系统集中式数据库创新实践，日均90亿条计费话单的采集分拣和结算处理，以及日均2000万条账单的…" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/carrier/hebeiyidong/` | description 跨页重复（与 /zh/user-practice/carrier/hebeiyidong/）："openGauss助力河北移动核心应用系统升级" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/carrier/neimengguyidong/` | description 跨页重复（与 /zh/user-practice/carrier/neimengguyidong/）："内蒙古移动BOSS数据库升级改造项目，磐维数据库助力BOSS系统计费帐处，实现全生命周期智化支撑。" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/carrier/xinjiangyidong/` | description 跨页重复（与 /zh/user-practice/carrier/xinjiangyidong/）："新疆移动业务周期管理平台为新疆公司B域、M域各业务系统提供海量业务数据的低成本存储与低时延的查询能力。而面向结构化数据存…" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/carrier/zhejiangyidong/` | description 跨页重复（与 /zh/user-practice/carrier/zhejiangyidong/）："openGauss助力浙江移动CRM系统升级" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/carrier/zhongguoliantong/` | description 跨页重复（与 /zh/user-practice/carrier/zhongguoliantong/）："支撑运营商基础设施数智化升级" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/dbv/vastdata/` | description 跨页重复（与 /zh/user-practice/dbv/vastdata/）："使用openGauss做海量数据库Vastbase商业发行版，部署openGauss服务器节点数为50个以上。" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/education/beidayanjiushengyuan/` | description 跨页重复（与 /zh/user-practice/education/beidayanjiushengyuan/）："Vastbase提供良好的地理信息数据处理能力支持" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/energy/guojianengyuan/` | description 跨页重复（与 /zh/user-practice/energy/guojianengyuan/）："基于国能磐石关系型数据库创新实践，承载用户规模30万人，业务满意度高。" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/energy/guowanghenan/` | description 跨页重复（与 /zh/user-practice/energy/guowanghenan/）："国网河南省电力公司信息通信分公司国产数据库适配改造项目，满足了在多个关键业务系统（企业门户、短信平台、指标中心系统、检修…" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/finance/changchenghuaxiyinhang/` | description 跨页重复（与 /zh/user-practice/finance/changchenghuaxiyinhang/）："GBASE助力长城华西银行身份核查系统" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/finance/chengdebank/` | description 跨页重复（与 /zh/user-practice/finance/chengdebank/）："数据库采用基于用 openGauss 的发行版海量数据 Vastbase，在基础环境方面全面采用国内标准构建，摒弃了以美…" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/finance/haerbing/` | description 跨页重复（与 /zh/user-practice/finance/haerbing/）："MogDB 助力银行保障数据安全，应对业务新挑战" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/finance/hezhong/` | description 跨页重复（与 /zh/user-practice/finance/hezhong/）："MogDB 全方位护航公司合规工作管理平台和风险管理系统" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/finance/huabaojijin/` | description 跨页重复（与 /zh/user-practice/finance/huabaojijin/）："华宝基金选择了云和恩墨MogDB开启自研系统的数据库替换工作。MogDB配套的自动部署工具PTK、兼容性分析工具SCA、…" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/finance/jshbank/` | description 跨页重复（与 /zh/user-practice/finance/jshbank/）："晋商银行根据上线业务系统的重要程度，采用一主一备或一主多备等架构部署 openGauss 商业发行版 — MogDB 数…" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/finance/sichuantianfuyinhang/` | description 跨页重复（与 /zh/user-practice/finance/sichuantianfuyinhang/）："MogDB容器化创新应用，实现数据库集群持久化全栈部署管理新模式" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/finance/xingyebank/` | description 跨页重复（与 /zh/user-practice/finance/xingyebank/）："支撑跨境支付清算和统一积分项目的openGauss数据库管理平台，成功支持行内百余套业务系统，系统客户基数超过5000万…" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/finance/youzheng/` | description 跨页重复（与 /zh/user-practice/finance/youzheng/）："基于鲲鹏全栈构筑新核心系统率先上线，加速数字银行建设" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/internet/dingding/` | description 跨页重复（与 /zh/user-practice/internet/dingding/）："钉钉专属AI助理，openGauss+DataVec一体化，简化部署运维。" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/manufacture/biyadi/` | description 跨页重复（与 /zh/user-practice/manufacture/biyadi/）："制造核心数据库，性能整体提升50%" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/manufacture/xinpian/` | description 跨页重复（与 /zh/user-practice/manufacture/xinpian/）："核心数据库应用，助力国产芯片稳健智造" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/medical/nanjingweijianwei/` | description 跨页重复（与 /zh/user-practice/medical/nanjingweijianwei/）："Vastbase助力医疗行业信息化升级" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/others/smartx/` | description 跨页重复（与 /zh/user-practice/others/smartx/）："SmartX 携手 openGauss 社区发布联合方案评测与性能最佳实践" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/others/xxzw/` | description 跨页重复（与 /zh/user-practice/others/xxzw/）："2024年度西咸政务云升级改造，覆盖了14个厅局单位的三十多个业务系统，满足多领域政务服务需求。" | 2026-12-16 | `119d23ab41` |
| `/en/user-practice/others/zjpost/` | description 跨页重复（与 /zh/user-practice/others/zjpost/）："浙江邮政已经成功上线干线运输系统、全流程分环节损益系统、采购评审专家及代理机构管理系统、邮件理赔集中管控系统等4个系统。…" | 2026-12-16 | `119d23ab41` |
| `/zh/events/2021-08-17/findBug.html` | description 跨页重复（与 /zh/events/2022-09-05/findBug.html）："参与openGauss资料捉虫活动，发现或解决资料中的待改进点，提交有效的问题（Issue）或修改方法（PR,Pull …" | 2026-12-16 | `119d23ab41` |
| `/zh/events/2022-09-10/meetup.html` | description 跨页重复（与 /zh/events/2022-08-25/Meetup.html、/zh/events/2022-10-13/meetup.html）："主题：把企业级的数据库能力带给用户，共筑计算新生态共赢数字新时代" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/bigbusiness/xiaofeiyun/` | description 跨页重复（与 /en/user-practice/bigbusiness/xiaofeiyun/）："支撑消费者云数据库分布式云化改造" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/carrier/fujianyidong/` | description 跨页重复（与 /en/user-practice/carrier/fujianyidong/）："福建移动根据集团试点工作要求，同时结合省内自主创新改造工作的规划，目前已有12套数据库计划选型磐维数据库，其中计费日志库…" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/carrier/jiangxiyidong/` | description 跨页重复（与 /en/user-practice/carrier/jiangxiyidong/）："江西移动省公司智慧网格数据库自主创新迁移项目，在运营商领域的核心业务系统中发挥关键作用。" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/carrier/yidong/` | description 跨页重复（与 /en/user-practice/carrier/yidong/）："基于磐维数据库的生态研发和创新实践，为行业应用提供高兼容、高可靠、高性能、无开源传染风险的OLTP数据库及配套工具。" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/dbv/enmotech/` | description 跨页重复（与 /en/user-practice/dbv/enmotech/）："云和恩墨基于openGauss内核进行增强提升，推出的商业发行版MogDB，MogDB是一款安稳易用的企业级关系型数据库…" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/energy/szzhonghaiyou/` | description 跨页重复（与 /en/user-practice/energy/szzhonghaiyou/）："智能一体化管理系统升级实践，覆盖多个核心业务系统（非常规业务支持系统SuperModel企业绩效管理系统、油化事业部实验…" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/finance/chengdebank2/` | description 跨页重复（与 /en/user-practice/finance/chengdebank2/）："交易级总账系统创新升级实践，2023年至今首批部署30套，解决交易级总账系统等核心系统GCH转型中的数据库迁移问题。" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/finance/hmccb/` | description 跨页重复（与 /en/user-practice/finance/hmccb/）："哈密市商业银行的基于 openGauss 商业发行版 — MogDB 数据库改造项目主要涉及新建 A 类超级柜台系统的应…" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/finance/minshengbank/` | description 跨页重复（与 /en/user-practice/finance/minshengbank/）："中国民生银行数据库规模化自主创新实践，支持全行各类系统模块200+，系统客户基数超过7000万。" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/finance/xingyebank/` | description 跨页重复（与 /en/user-practice/finance/xingyebank/）："支撑跨境支付清算和统一积分项目的openGauss数据库管理平台，成功支持行内百余套业务系统，系统客户基数超过5000万…" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/finance/youzheng/` | description 跨页重复（与 /en/user-practice/finance/youzheng/）："基于鲲鹏全栈构筑新核心系统率先上线，加速数字银行建设" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/manufacture/biyadi/` | description 跨页重复（与 /en/user-practice/manufacture/biyadi/）："制造核心数据库，性能整体提升50%" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/medical/nanjingweijianwei/` | description 跨页重复（与 /en/user-practice/medical/nanjingweijianwei/）："Vastbase助力医疗行业信息化升级" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/others/xxzw/` | description 跨页重复（与 /en/user-practice/others/xxzw/）："2024年度西咸政务云升级改造，覆盖了14个厅局单位的三十多个业务系统，满足多领域政务服务需求。" | 2026-12-16 | `119d23ab41` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/zh/news/2026-12-09/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/en/about-us/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img alt 为空串 |
| `/en/blogs/2022/A-Leap-of-openGauss-from-Standalone-System-to-Distributed-System.html` | jsonld:本页无 JSON-LD 合法块；a-tag:4 个空/# href；image-alt:4 个 img alt 为空串 |
| `/en/blogs/2022/Compilation-Guide-for-openGauss-Under-Heterogeneous-Conditions.html` | jsonld:本页无 JSON-LD 合法块；a-tag:6 个空/# href；image-alt:3 个 img alt 为空串 |
| `/en/blogs/2022/Discussion-on-openGauss-Memory-Management.html` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；image-alt:3 个 img alt 为空串 |
| `/en/blogs/2022/Guide-to-Adapting-HAProxy-to-openGauss.html` | jsonld:本页无 JSON-LD 合法块；a-tag:3 个空/# href；a-tag:1 个 _blank 外链缺 rel=noopener；image-alt:4 个 img alt 为空串 |
| `/en/blogs/2022/Permission-Management-Model-of-the-openGauss-Database-(Continued).html` | jsonld:本页无 JSON-LD 合法块；a-tag:25 个空/# href；image-alt:4 个 img alt 为空串 |
| `/en/blogs/2022/Setting-up-One-Primary-and-Two-Standby-openGauss-Databases-on-Kubernetes.html` | jsonld:本页无 JSON-LD 合法块；a-tag:32 个空/# href；image-alt:3 个 img alt 为空串 |
| `/en/blogs/2022/Using-Ora2Pg-to-Migrate-Data-from-Oracle-to-openGauss.html` | jsonld:本页无 JSON-LD 合法块；a-tag:6 个空/# href；image-alt:9 个 img alt 为空串 |
| `/en/blogs/2022/Ustore-Rebuilding-the-Soul-of-openGauss-Data-Storage.html` | jsonld:本页无 JSON-LD 合法块；a-tag:4 个空/# href；image-alt:7 个 img alt 为空串 |
| `/en/blogs/2022/openGauss-Log-Consensus-Framework.html` | jsonld:本页无 JSON-LD 合法块；a-tag:4 个空/# href；image-alt:6 个 img alt 为空串 |
| `/en/blogs/` | image-alt:4 个 img alt 为空串 |
| `/en/charter/` | image-alt:4 个 img alt 为空串 |
| `/en/cookies/` | a-tag:6 个 _blank 外链缺 rel=noopener；image-alt:3 个 img alt 为空串 |
| `/en/download/archive/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/en/events/2021-03-26/meetup.html` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；image-alt:1 个 img 无 alt 属性；image-alt:3 个 img alt 为空串；structure:无 h1 |
| `/en/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:4 个非语义链接文案（如"Learn More"）；image-alt:15 个 img 无 alt 属性；image-alt:4 个 img alt 为空串 |
| `/en/news/2020-06-15/20200615.html` | jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/en/news/2021-01-07/cloudsbrain.html` | jsonld:Organization 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/en/notifications/` | jsonld:WebSite：缺少 inLanguage(中文站应为 zh-CN)；image-alt:3 个 img alt 为空串；structure:无 h1；tdk:keywords 跨页重复（与 /404.html）："openGauss,开源数据库,openGauss社区官网,开源社区" |

## MindSpore 官网（MindSpore-portal）

- 源码：`—` → `a5e45dc94a`（master）｜状态：analyzed
- dist 页面 2352 个（无 main 兜底 8，路由归并异常 0）｜本轮单页检查 20 页（错误页 0·告警页 20·干净 0）

### 增量页 TDK 缺失（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/` | description 跨页重复（与 /news/detail/）："华为开源自研AI框架MindSpore。自动微分、并行加持，一次训练，可多场景部署。支持端边云全场景的深度学习训练推理框…" | 2026-12-15 | `a5e45dc94a` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/activities/zh/summit-2023/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/news/zh/952/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/zh/973/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:26 个 img 无 alt 属性 |
| `/version-updates/en/3817/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/activities/zh/summit-2025/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/news/zh/964/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/975/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/zh/947/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:19 个 img 无 alt 属性 |
| `/activities/zh/mindspore-internship/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/activities/zh/msg-shanghai-2024-11/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:4 个 img 无 alt 属性 |
| `/news/zh/945/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/965/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/zh/949/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:14 个 img 无 alt 属性 |
| `/technology-blogs/zh/961/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:8 个 img 无 alt 属性 |
| `/activities/zh/saudi-china-opensource-exchange-2025/` | jsonld:Event 缺 Google 必填属性 location；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener |
| `/calendar/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:4 个 img 无 alt 属性 |
| `/news/zh/946/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/966/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/en/3441/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:5 个 img 无 alt 属性 |
| `/version-updates/zh/1462/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |

## openUBMC 官网（openUBMC-portal）

- 源码：`—` → `f0d3edf1c6`（main）｜状态：analyzed
- dist 页面 289 个（无 main 兜底 9，路由归并异常 0）｜本轮单页检查 281 页（错误页 23·告警页 258·干净 0）

### 增量页 TDK 缺失（台账 25 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/blogs/cla/` | description 跨页重复（与 /zh/blogs/cla/）："CLA 是 Contributor License Agreement 的缩写，一般翻译为贡献者许可协议。" | 2026-12-16 | `f0d3edf1c6` |
| `/en/blogs/contribution-guide/` | description 跨页重复（与 /zh/blogs/contribution-guide/）："注册openUBMC账号，成为社区的一员" | 2026-12-16 | `f0d3edf1c6` |
| `/en/blogs/sig-meeting-guide/` | description 跨页重复（与 /zh/blogs/sig-meeting-guide/）："openUBMC 开源社区按照不同的SIG（Special Interest Group）来组织开发及版本相关工作。" | 2026-12-16 | `f0d3edf1c6` |
| `/en/download/community/detail/openUBMC 25.12 LTS SP4/` | description 跨页重复（与 /zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 LTS 白皮书/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："openUBMC" | 2026-12-16 | `f0d3edf1c6` |
| `/en/version/1.0.0/` | description 跨页重复（与 /en/version/latest/、/zh/version/1.0.0/）："openUBMC 是一款架构领先、开发友好、开放标准的开源 BMC。采用协议“木兰宽松许可证”（Mulan PSL V2…" | 2026-12-16 | `f0d3edf1c6` |
| `/en/version/25.03/` | description 跨页重复（与 /zh/version/25.03/）："作为25年首版本，openUBMC 25.03 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以自由复制…" | 2026-12-16 | `f0d3edf1c6` |
| `/en/version/25.06/` | description 跨页重复（与 /zh/version/25.06/）："作为25年第二个创新版本，openUBMC 25.06 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-16 | `f0d3edf1c6` |
| `/en/version/25.09/` | description 跨页重复（与 /zh/version/25.09/）："作为25年第三个创新版本，openUBMC 25.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-16 | `f0d3edf1c6` |
| `/en/version/latest/` | description 跨页重复（与 /en/version/1.0.0/、/zh/version/1.0.0/）："openUBMC 是一款架构领先、开发友好、开放标准的开源 BMC。采用协议“木兰宽松许可证”（Mulan PSL V2…" | 2026-12-16 | `f0d3edf1c6` |
| `/zh/blogs/cla/` | description 跨页重复（与 /en/blogs/cla/）："CLA 是 Contributor License Agreement 的缩写，一般翻译为贡献者许可协议。" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/blogs/contribution-guide/` | description 跨页重复（与 /en/blogs/contribution-guide/）："注册openUBMC账号，成为社区的一员" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/blogs/sig-meeting-guide/` | description 跨页重复（与 /en/blogs/sig-meeting-guide/）："openUBMC 开源社区按照不同的SIG（Special Interest Group）来组织开发及版本相关工作。" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/download/community/detail/openUBMC 25.12 LTS SP4/` | description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 LTS 白皮书/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："openUBMC" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/news/202511-docs-update/` | description 跨页重复（与 /zh/news/202611-docs-update/）："快来看看文档中心11月又做了哪些更新吧！" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/news/202611-docs-update/` | description 跨页重复（与 /zh/news/202511-docs-update/）："快来看看文档中心11月又做了哪些更新吧！" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/news/community-operation-report1-3/` | description 跨页重复（与 /zh/news/community-opration-report4/）："2026年第一季度，openUBMC社区在技术迭代与生态建设上取得扎实进展。" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/news/community-opration-report4/` | description 跨页重复（与 /zh/news/community-operation-report1-3/）："2026年第一季度，openUBMC社区在技术迭代与生态建设上取得扎实进展。" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/version/1.0.0/` | description 跨页重复（与 /en/version/1.0.0/、/en/version/latest/）："openUBMC 是一款架构领先、开发友好、开放标准的开源 BMC。采用协议“木兰宽松许可证”（Mulan PSL V2…" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/version/25.03/` | description 跨页重复（与 /en/version/25.03/）："作为25年首版本，openUBMC 25.03 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以自由复制…" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/version/25.06/` | description 跨页重复（与 /en/version/25.06/）："作为25年第二个创新版本，openUBMC 25.06 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/version/25.09/` | description 跨页重复（与 /en/version/25.09/）："作为25年第三个创新版本，openUBMC 25.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/version/26.09/` | description 跨页重复（与 /zh/version/latest/）："作为26年第3个创新版本，openUBMC 26.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/version/latest/` | description 跨页重复（与 /zh/version/26.09/）："作为26年第3个创新版本，openUBMC 26.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/whitepapers/openUBMC 26.12 LTS 白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："openUBMC" | 2026-12-15 | `b6818e88ad` |
| `/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 26.12 LTS 白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 LTS 白皮书/）："openUBMC" | 2026-12-15 | `b6818e88ad` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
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
| `/en/contribution/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:2 个 img 无 alt 属性 |
| `/en/cookies/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:2 个 img 无 alt 属性 |

## HiFloat（HiFloat）

- 源码：`—` → `cf9946521c`（main）｜状态：analyzed
- dist 页面 65 个（无 main 兜底 11，路由归并异常 0）｜本轮单页检查 15 页（错误页 1·告警页 14·干净 0）

### 增量页 TDK 缺失（台账 0 页）

（无）

### 增量页 JSON-LD 硬性错误（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/space/` | @context 异常：@context 异常: 缺失 | 2026-12-12 | `cf9946521c` |

### 告警参考（未入台账，前 15 页）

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
| `/en/search/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/space/` | a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:TechArticle 缺 Google 必填属性 author |
| `/zh/news/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/search/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/space/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url |
| `/zh/technical/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
