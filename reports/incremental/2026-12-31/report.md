# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-31

- 运行时间：2026-12-31T07:58:27.634Z｜模式：--site=openGauss-portal --force-build --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| openGauss-portal | —→842c9b7d4b | 0 | 2 | 0 | 10 | 0 | tdk:updated jsonld:none |

## openGauss 官网（openGauss-portal）

- 源码：`—` → `842c9b7d4b`（v2）｜状态：analyzed
- dist 页面 1266 个（无 main 兜底 2，路由归并异常 0）｜本轮单页检查 2 页（错误页 0·告警页 2·干净 0）

### 增量页 TDK 缺失（台账 10 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/zh/events/2021-01-15/2021-01-15-PostgreSQL.html` | description 跨页重复（与 /en/events/2021-01-15/2021-01-15-PostgreSQL.html）："openGauss将参加第十届PostgreSQL中国技术大会，分享Keynote、Session。" | 2026-12-16 | `10339c4c6c` |
| `/zh/events/2021-08-17/findBug.html` | description 跨页重复（与 /zh/events/2022-09-05/findBug.html）："参与openGauss资料捉虫活动，发现或解决资料中的待改进点，提交有效的问题（Issue）或修改方法（PR,Pull …" | 2026-12-16 | `119d23ab41` |
| `/zh/events/2022-06-15/meetup.html` | description 跨页重复（与 /zh/events/2022-04-23/meetup.html）："主题：打造最具创新力开源数据库社区 把企业级的数据库能力带给用户" | 2026-12-21 | `0ca256e382` |
| `/zh/events/2022-09-05/findBug.html` | description 跨页重复（与 /zh/events/2021-08-17/findBug.html）："参与openGauss资料捉虫活动，发现或解决资料中的待改进点，提交有效的问题（Issue）或修改方法（PR,Pull …" | 2026-12-21 | `0ca256e382` |
| `/zh/events/2022-09-10/meetup.html` | description 跨页重复（与 /zh/events/2022-08-25/Meetup.html、/zh/events/2022-10-13/meetup.html）："主题：把企业级的数据库能力带给用户，共筑计算新生态共赢数字新时代" | 2026-12-16 | `119d23ab41` |
| `/zh/events/2022-10-13/meetup.html` | description 跨页重复（与 /zh/events/2022-08-25/Meetup.html、/zh/events/2022-09-10/meetup.html）："主题：把企业级的数据库能力带给用户，共筑计算新生态共赢数字新时代" | 2026-12-21 | `0ca256e382` |
| `/zh/user-practice/ai/kunpeng-rag/` | title 跨页重复（与 /zh/user-practice/energy/biandianzhan/、/zh/user-practice/ai/qingbaosoubao/）："某公司 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `842c9b7d4b` |
| `/zh/user-practice/ai/qingbaosoubao/` | title 跨页重复（与 /zh/user-practice/ai/kunpeng-rag/、/zh/user-practice/energy/biandianzhan/）："某公司 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `842c9b7d4b` |
| `/zh/user-practice/carrier/liantong2/` | title 跨页重复（与 /zh/user-practice/carrier/zhongguoliantong/）："中国联通 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `842c9b7d4b` |
| `/zh/user-practice/energy/biandianzhan/` | title 跨页重复（与 /zh/user-practice/ai/kunpeng-rag/、/zh/user-practice/ai/qingbaosoubao/）："某公司 \\| 用户案例 \\| openGauss社区" | 2026-12-16 | `10339c4c6c` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 2 页）

| 页面 | 告警 |
|------|------|
| `/zh/` | jsonld:SoftwareApplication 缺 Google 必填属性 operatingSystem；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:WebSite：缺少 inLanguage(中文站应为 zh-CN)；a-tag:5 个 javascript: href |
| `/en/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:2 个非语义链接文案（如"Learn More"）；a-tag:5 个 javascript: href；image-alt:25 个 img 无 alt 属性 |
