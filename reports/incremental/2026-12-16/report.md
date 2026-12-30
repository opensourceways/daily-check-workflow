# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-16

- 运行时间：2026-12-16T17:49:59.298Z｜模式：incrementalCheck 全部项目 --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| openGauss-portal | —→10339c4c6c | 29 | 1229 | 61 | 33 | 0 | tdk:updated jsonld:none |
| openUBMC-portal | —→f0d3edf1c6 | 0 | 4 | 0 | 25 | 0 | tdk:query-failed jsonld:none |
| HiFloat | —→cf9946521c | 0 | 3 | 0 | 0 | 1 | tdk:none jsonld:unchanged |

## openGauss 官网（openGauss-portal）

- 源码：`—` → `10339c4c6c`（v2）｜状态：analyzed
- dist 页面 1260 个（无 main 兜底 2，路由归并异常 0）｜本轮单页检查 500 页（错误页 19·告警页 481·干净 0）

### 增量页 TDK 缺失（台账 33 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/zh/events/2021-01-15/2021-01-15-PostgreSQL.html` | description 跨页重复（与 /en/events/2021-01-15/2021-01-15-PostgreSQL.html）："openGauss将参加第十届PostgreSQL中国技术大会，分享Keynote、Session。" | 2026-12-16 | `10339c4c6c` |
| `/zh/events/2021-08-17/findBug.html` | description 跨页重复（与 /zh/events/2022-09-05/findBug.html）："参与openGauss资料捉虫活动，发现或解决资料中的待改进点，提交有效的问题（Issue）或修改方法（PR,Pull …" | 2026-12-16 | `119d23ab41` |
| `/zh/events/2022-09-10/meetup.html` | description 跨页重复（与 /zh/events/2022-08-25/Meetup.html、/zh/events/2022-10-13/meetup.html）："主题：把企业级的数据库能力带给用户，共筑计算新生态共赢数字新时代" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/ai/kunpeng-rag/` | title 跨页重复（与 /zh/user-practice/ai/qingbaosoubao/、/zh/user-practice/energy/biandianzhan/）："某公司 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/ai/qingbaosoubao/` | title 跨页重复（与 /zh/user-practice/ai/kunpeng-rag/、/zh/user-practice/energy/biandianzhan/）："某公司 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/bigbusiness/xiaofeiyun/` | description 跨页重复（与 /en/user-practice/bigbusiness/xiaofeiyun/）："支撑消费者云数据库分布式云化改造" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/carrier/fujianyidong/` | description 跨页重复（与 /en/user-practice/carrier/fujianyidong/）："福建移动根据集团试点工作要求，同时结合省内自主创新改造工作的规划，目前已有12套数据库计划选型磐维数据库，其中计费日志库…" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/carrier/jiangxiyidong/` | description 跨页重复（与 /en/user-practice/carrier/jiangxiyidong/）："江西移动省公司智慧网格数据库自主创新迁移项目，在运营商领域的核心业务系统中发挥关键作用。" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/carrier/liantong-ziyuan/` | title 跨页重复（与 /zh/user-practice/carrier/liantong2/、/zh/user-practice/carrier/zhongguoliantong/）："中国联通 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/carrier/liantong2/` | title 跨页重复（与 /zh/user-practice/carrier/liantong-ziyuan/、/zh/user-practice/carrier/zhongguoliantong/）："中国联通 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/carrier/yidong/` | description 跨页重复（与 /en/user-practice/carrier/yidong/）："基于磐维数据库的生态研发和创新实践，为行业应用提供高兼容、高可靠、高性能、无开源传染风险的OLTP数据库及配套工具。" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/carrier/zhejiangyidong-crm/` | title 跨页重复（与 /zh/user-practice/carrier/zhejiangyidong/）："浙江移动 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/carrier/zhejiangyidong/）："openGauss助力浙江移动CRM系统升级" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/dbv/enmotech/` | description 跨页重复（与 /en/user-practice/dbv/enmotech/）："云和恩墨基于openGauss内核进行增强提升，推出的商业发行版MogDB，MogDB是一款安稳易用的企业级关系型数据库…" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/energy/biandianzhan/` | title 跨页重复（与 /zh/user-practice/ai/kunpeng-rag/、/zh/user-practice/ai/qingbaosoubao/）："某公司 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/energy/guojiadianwang/` | title 跨页重复（与 /zh/user-practice/energy/guojiadianwang2/）："国家电网 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/energy/guojiadianwang2/）："满足生产系统数据库高可用要求，降低监控成本和投入" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/energy/guojiadianwang2/` | title 跨页重复（与 /zh/user-practice/energy/guojiadianwang/）："国家电网 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/energy/guojiadianwang/）："满足生产系统数据库高可用要求，降低监控成本和投入" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/finance/bohai-hegui/` | title 跨页重复（与 /zh/user-practice/finance/bohai/）："渤海财险 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/finance/bohai/）："数据合规，为企业持续经营保驾护航" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/finance/chengdebank2/` | description 跨页重复（与 /en/user-practice/finance/chengdebank2/）："交易级总账系统创新升级实践，2023年至今首批部署30套，解决交易级总账系统等核心系统GCH转型中的数据库迁移问题。" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/finance/hmccb/` | description 跨页重复（与 /en/user-practice/finance/hmccb/）："哈密市商业银行的基于 openGauss 商业发行版 — MogDB 数据库改造项目主要涉及新建 A 类超级柜台系统的应…" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/finance/huaan-pingtai/` | title 跨页重复（与 /zh/user-practice/finance/huaanzhengquan/）："华安证券 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/finance/minshengbank/` | description 跨页重复（与 /en/user-practice/finance/minshengbank/）："中国民生银行数据库规模化自主创新实践，支持全行各类系统模块200+，系统客户基数超过7000万。" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/finance/xingyebank/` | description 跨页重复（与 /en/user-practice/finance/xingyebank/）："支撑跨境支付清算和统一积分项目的openGauss数据库管理平台，成功支持行内百余套业务系统，系统客户基数超过5000万…" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/finance/youzheng-xinhexin/` | title 跨页重复（与 /zh/user-practice/finance/youzheng/）："邮政储蓄银行 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/finance/youzheng/）："基于鲲鹏全栈构筑新核心系统率先上线，加速数字银行建设" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/finance/youzheng/` | description 跨页重复（与 /en/user-practice/finance/youzheng/）："基于鲲鹏全栈构筑新核心系统率先上线，加速数字银行建设" | 2026-12-16 | `119d23ab41` |
| `/zh/user-practice/finance/zhonghua-kunpeng/` | title 跨页重复（与 /zh/user-practice/finance/zhonghua/）："中华保险 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/finance/zhonghua/）："核心系统向鲲鹏全栈迁移，性能300%提升" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/government/zhengwuyun/` | title 跨页重复（与 /zh/user-practice/others/zhengwuyun/）："某市政务云 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/others/zhengwuyun/）："数据高效处理，安全可信，打造领先的数字化政务云平台" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/manufacture/biyadi/` | title 跨页重复（与 /zh/user-practice/manufacture/biyadi2/）："比亚迪 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/manufacture/biyadi2/）："制造核心数据库，性能整体提升50%" | 2026-12-16 | `10339c4c6c` |
| `/zh/user-practice/manufacture/biyadi2/` | title 跨页重复（与 /zh/user-practice/manufacture/biyadi/）："比亚迪 \\| 用户案例 \\| openGauss社区"；description 跨页重复（与 /zh/user-practice/manufacture/biyadi/）："制造核心数据库，性能整体提升50%" | 2026-12-16 | `10339c4c6c` |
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
| `/zh/user-practice/ai/kunpeng-rag/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/carrier/zhongyizaixian/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/finance/xingye-zichan/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/finance/zhonghua-kunpeng/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/government/zizhuchuangxinyun/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/medical/nanjingweijianwei2/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/others/meizibeibo/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/ai/qingbaosoubao/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/energy/guojiadianwang2/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/finance/zhongtaizhengquan/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/manufacture/biyadi2/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/manufacture/tuosida/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/ai/tianyi/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/carrier/zhejiangyidong-crm/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/energy/biandianzhan/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/finance/bohai-hegui/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/finance/huaan-pingtai/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/finance/minsheng-rongzai/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/finance/shangzhengsuo/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |
| `/zh/user-practice/finance/youzheng-xinhexin/` | jsonld:TechArticle 缺 Google 必填属性 image；jsonld:TechArticle 缺 Google 必填属性 datePublished；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name |

## openUBMC 官网（openUBMC-portal）

- 源码：`—` → `f0d3edf1c6`（main）｜状态：analyzed
- dist 页面 289 个（无 main 兜底 9，路由归并异常 0）｜本轮单页检查 4 页（错误页 0·告警页 4·干净 0）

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

### 告警参考（未入台账，前 4 页）

| 页面 | 告警 |
|------|------|
| `/en/sig/apply/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener |
| `/en/version/25-12-LTS-SP3/` | jsonld:本页无 JSON-LD 合法块；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/zh/events/list/` | jsonld:WebSite：缺少 inLanguage(中文站应为 zh-CN)；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:15 个 img 无 alt 属性 |
| `/zh/sig/apply/` | a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性；structure:2 个 h1（应唯一） |

## HiFloat（HiFloat）

- 源码：`—` → `cf9946521c`（main）｜状态：analyzed
- dist 页面 65 个（无 main 兜底 11，路由归并异常 0）｜本轮单页检查 3 页（错误页 0·告警页 3·干净 0）

### 增量页 TDK 缺失（台账 0 页）

（无）

### 增量页 JSON-LD 硬性错误（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/space/` | @context 异常：@context 异常: 缺失 | 2026-12-12 | `cf9946521c` |

### 告警参考（未入台账，前 3 页）

| 页面 | 告警 |
|------|------|
| `/en/activity/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:3 个 _blank 外链缺 rel=noopener；image-alt:4 个 img alt 为空串 |
| `/en/news/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/activity/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:3 个 _blank 外链缺 rel=noopener；image-alt:4 个 img alt 为空串 |
