# 开发者 Issue 闭环看板

> 本文件由 `dashboards/collect-developer-issues.mjs` 自动生成（GitHub Action 定时执行，默认每 3 小时：北京时间 07 / 10 / 13 / 16 / 19 / 22 点），请勿手动编辑。
> 生成时间：2027-01-02T11:58:59.783Z
> 统计窗口：**2026-11-01**（北京时间当日 00:00）起创建的 issue；窗口起点与 SLA 阈值在 `checks/config/issue-sla.json` 配置。
> 仓库范围：`checks/config/services.json`（源自 项目信息.xlsx）；github.com 仓库走 GitHub API，gitcode / gitee / atomgit 仓库按 AtomGit 同名镜像采集。
> 关键词划归：标题/正文命中 `checks/config/issue-routing.json` 规则的 issue（如 [GEO *] / 【GEO】）计入规则指定的责任人，不再计入原仓库责任人。
> 与 [GEO Issue 看板](issues-dashboard.md) 相互独立：本看板面向**全部 issue** 的开发者闭环考核，而非 `[GEO *]` 整改 issue。

## 责任人总览

| 责任人 | 仓库 | 窗口内 issue | 未关闭 | 已闭环 | 闭环率（≥80%） | 响应≤24h² | 平均响应 | 超时未响应 | 闭环≤120h³ | 平均闭环 | 超时未闭环 | 综合 |
|------|------|------|------|------|------|------|------|------|------|------|------|------|
| 黄世俊<br>[@HuangSJ-TY](https://github.com/HuangSJ-TY) · [@persimmonzzz](https://atomgit.com/persimmonzzz) | 6 | 98 | 22 | 76 | 78%（76/98）❌ | 89%（24/27） | 10.9h | 20 | 75%（57/76） | 3.7d | 17 | ❌ |
| 黄泽麟<br>[@cctvcat](https://github.com/cctvcat) · [@cctvcat](https://atomgit.com/cctvcat) | 6 | 75 | 18 | 57 | 76%（57/75）❌ | 88%（14/16） | 9.7h | 18 | 81%（46/57） | 2.5d | 11 | ❌ |
| 刘勇<br>[@liuy2000139](https://github.com/liuy2000139) · [@liuyong2000139](https://atomgit.com/liuyong2000139) | 7 | 162 | 34 | 128 | 79%（128/162）❌ | 88%（51/58） | 20.3h | 22 | 87%（111/128） | 40.6h | 29 | ❌ |
| 吴培聪<br>[@piecong](https://github.com/piecong) · [@piecong](https://atomgit.com/piecong) | 3 | 23 | 8 | 15 | 65%（15/23）❌ | 100%（8/8） | 0.0h | 4 | 67%（10/15） | 8.3d | 4 | ❌ |
| 张峻玮<br>[@zjwmiao](https://github.com/zjwmiao) · [@jwzmiao](https://atomgit.com/jwzmiao) | 5（🔄7） | 127 | 34 | 93 | 73%（93/127）❌ | 63%（5/8） | 2.7d | 34 | 83%（77/93） | 2.6d | 33 | ❌ |
| 周琪<br>[@sky-winter](https://github.com/sky-winter) · [@sky-winter](https://atomgit.com/sky-winter) | 6 | 150 | 45 | 105 | 70%（105/150）❌ | 87%（20/23） | 10.6h | 43 | 90%（94/105） | 2.7d | 11 | ❌ |
| 龚壮邦<br>[@gzbang](https://github.com/gzbang) · [@gzbang](https://atomgit.com/gzbang) | 0 | 0 | 0 | 0 | — | — | — | 0 | — | — | 0 | — |
| 贾森森<br>[@wuming230](https://github.com/wuming230) · [@jiasensen](https://atomgit.com/jiasensen) | 0 | 0 | 0 | 0 | — | — | — | 0 | — | — | 0 | — |

> ² 响应达标率 = 首次响应 ≤ 24h 的 issue / 已响应 issue（分母不含评论拉取失败者；目标 100%）。
> ³ 闭环达标率 = 闭环时长 ≤ 120h 的 issue / 已闭环 issue（目标 100%）。
> 仓库列（🔄n）= 另有 n 个非名下仓库的 issue 按关键词划归计入本行指标（规则：checks/config/issue-routing.json）。
> 综合标记：❌ 闭环率 < 80% ｜ 🟡 闭环率达标但存在超时未响应 / 超时未闭环 ｜ ✅ 全部达标 ｜ ⚠️ 名下仓库全部采集失败 ｜ — 窗口内无 issue。

## 黄世俊

> 平台账号：GitHub [@HuangSJ-TY](https://github.com/HuangSJ-TY) · AtomGit [@persimmonzzz](https://atomgit.com/persimmonzzz)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

### openEuler 官网（openeuler/openEuler-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 6 条 issue 已按关键词划归他人（🔄→ 责任人），不计入本仓责任人指标

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#378](https://atomgit.com/openeuler/openEuler-portal/issues/378) [GEO TDK Duplicate] openEuler 官网（openEuler-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 未关闭 | 2026-11-02 | —（未响应） | — | — | 开启 61.0d | 🔴 超24h未响应；超120h未闭环 |
| [#379](https://atomgit.com/openeuler/openEuler-portal/issues/379) [GEO Link Check] openEuler 官网（openEuler-portal）：发现 638 个失效链接 🔄→张峻玮 | 未关闭 | 2026-11-03 | —（未响应） | — | — | 开启 60.8d | 🔴 超24h未响应；超120h未闭环 |
| [#386](https://atomgit.com/openeuler/openEuler-portal/issues/386) AI chatbot | 未关闭 | 2026-11-10 | 2026-11-12 | @persimmonzzz | 45.2h | 开启 53.0d | 🔴 响应超24h；超120h未闭环 |
| [#389](https://atomgit.com/openeuler/openEuler-portal/issues/389) [GEO llms.txt] openEuler 官网（openEuler-portal）：llms.txt 规范问题（1 项） 🔄→张峻玮 | 未关闭 | 2026-11-11 | —（未响应） | — | — | 开启 52.0d | 🔴 超24h未响应；超120h未闭环 |
| [#390](https://atomgit.com/openeuler/openEuler-portal/issues/390) [GEO HTML Semantic] openEuler 官网（openEuler-portal）：抽样页面 HTML 语义化检查发现 20 处规范问题 🔄→张峻玮 | 未关闭 | 2026-11-11 | —（未响应） | — | — | 开启 52.0d | 🔴 超24h未响应；超120h未闭环 |
| [#393](https://atomgit.com/openeuler/openEuler-portal/issues/393) 【需求】官网新增算力卡与模型适配信息页面 | 未关闭 | 2026-11-18 | —（未响应） | — | — | 开启 45.1d | 🔴 超24h未响应；超120h未闭环 |
| [#394](https://atomgit.com/openeuler/openEuler-portal/issues/394) 【需求】官网新增算力卡与模型适配信息页面 | 未关闭 | 2026-11-19 | —（未响应） | — | — | 开启 44.0d | 🔴 超24h未响应；超120h未闭环 |
| [#412](https://atomgit.com/openeuler/openEuler-portal/issues/412) 设计元旦节日官网banner | 未关闭 | 2026-12-07 | 2026-12-07 | @persimmonzzz | 1.6h | 开启 26.1d | 🔴 超120h未闭环 |
| [#418](https://atomgit.com/openeuler/openEuler-portal/issues/418) [Bug/UX] AI 算力卡详情页缺少 id 参数时展示冗余选择页 | 未关闭 | 2026-12-24 | —（未响应） | — | — | 开启 9.4d | 🔴 超24h未响应；超120h未闭环 |
| [#419](https://atomgit.com/openeuler/openEuler-portal/issues/419) [i18n] 更新兼容性列表主页与 AI 算力专区正式英文文案及 SEO 元数据 | 未关闭 | 2026-12-24 | —（未响应） | — | — | 开启 9.4d | 🔴 超24h未响应；超120h未闭环 |
| [#422](https://atomgit.com/openeuler/openEuler-portal/issues/422) 构建优化、sitemap优化 | 未关闭 | 2026-12-24 | —（未响应） | — | — | 开启 9.0d | 🔴 超24h未响应；超120h未闭环 |
| [#432](https://atomgit.com/openeuler/openEuler-portal/issues/432) 更新官网社区简介PPT | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 3.4d | 🔴 超24h未响应 |
| [#434](https://atomgit.com/openeuler/openEuler-portal/issues/434) 规范同步脚本适配上游 main 分支新目录结构 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 3.0d | 🔴 超24h未响应 |
| [#435](https://atomgit.com/openeuler/openEuler-portal/issues/435) 替换移动端年报入口切图 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 3.0d | 🔴 超24h未响应 |
| [#436](https://atomgit.com/openeuler/openEuler-portal/issues/436) [GEO Incremental TDK] openEuler 官网（openEuler-portal）：6 个增量页面存在 title/description 缺失 🔄→张峻玮 | 未关闭 | 2026-12-31 | —（未响应） | — | — | 开启 44.6h | 🔴 超24h未响应 |
| [#437](https://atomgit.com/openeuler/openEuler-portal/issues/437) CVE-2026-162278 | 未关闭 | 2027-01-01 | —（未响应） | — | — | 开启 38.9h | 🔴 超24h未响应 |
| [#374](https://atomgit.com/openeuler/openEuler-portal/issues/374) CVE-2026-118764 | 已闭环 | 2026-11-01 | 2026-11-02 | @persimmonzzz | 35.8h | 18.3d | 🔴 响应超24h；闭环超120h |
| [#375](https://atomgit.com/openeuler/openEuler-portal/issues/375) 十月json提交 | 已闭环 | 2026-11-02 | —（未响应） | — | — | 1.1h | ✅ |
| [#376](https://atomgit.com/openeuler/openEuler-portal/issues/376) @opendesign-plus/components和@opensig/opendesign升级 | 已闭环 | 2026-11-02 | 2026-11-02 | @sky-winter | 0.0h | 31.0h | ✅ |
| [#377](https://atomgit.com/openeuler/openEuler-portal/issues/377) 下线官网首页【分享你的openEuler开发实践经验， 赢专属好礼!】banner | 已闭环 | 2026-11-02 | 2026-11-02 | @persimmonzzz | 0.0h | 8.1h | ✅ |
| [#380](https://atomgit.com/openeuler/openEuler-portal/issues/380) openEuler官网内容更新—成员单位（捐赠人）变更 | 已闭环 | 2026-11-03 | 2026-11-03 | @persimmonzzz | 2.1h | 34.0d | 🔴 闭环超120h |
| [#381](https://atomgit.com/openeuler/openEuler-portal/issues/381) 开源组件升级 | 已闭环 | 2026-11-05 | 2026-11-05 | @sky-winter | 0.0h | 30.3h | ✅ |
| [#382](https://atomgit.com/openeuler/openEuler-portal/issues/382) 会议活动日程以及嘉宾开发 | 已闭环 | 2026-11-06 | —（未响应） | — | — | 2.6d | ✅ |
| [#383](https://atomgit.com/openeuler/openEuler-portal/issues/383) [GEO JSON-LD] openEuler 官网（openEuler-portal）：JSON-LD 规范问题（2 类） 🔄→张峻玮 | 已闭环 | 2026-11-09 | 2026-11-20 | @jwzmiao | 10.9d | 10.9d | 🔴 响应超24h；闭环超120h |
| [#384](https://atomgit.com/openeuler/openEuler-portal/issues/384) [测试] openEuler官网新增AI南北向支持的页面 | 已闭环 | 2026-11-10 | —（未响应） | — | — | 8.0d | 🔴 闭环超120h |
| [#385](https://atomgit.com/openeuler/openEuler-portal/issues/385) 活动直播更新 | 已闭环 | 2026-11-10 | —（未响应） | — | — | 29.2h | ✅ |
| [#387](https://atomgit.com/openeuler/openEuler-portal/issues/387) 活动嘉宾和活动日程更新 | 已闭环 | 2026-11-11 | —（未响应） | — | — | 3.9h | ✅ |
| [#388](https://atomgit.com/openeuler/openEuler-portal/issues/388) 活动直播埋点上报 | 已闭环 | 2026-11-11 | —（未响应） | — | — | 18.1h | ✅ |
| [#391](https://atomgit.com/openeuler/openEuler-portal/issues/391) nss 评分模块修改以及活动日程tab设置 | 已闭环 | 2026-11-13 | —（未响应） | — | — | 1.0h | ✅ |
| [#392](https://atomgit.com/openeuler/openEuler-portal/issues/392) 修改nss评分模块 | 已闭环 | 2026-11-16 | —（未响应） | — | — | 3.5h | ✅ |
| [#395](https://atomgit.com/openeuler/openEuler-portal/issues/395) 支持子服务直接从官网获取导航数据 | 已闭环 | 2026-11-20 | —（未响应） | — | — | 11.3d | 🔴 闭环超120h |
| [#396](https://atomgit.com/openeuler/openEuler-portal/issues/396) 失效链接处理 | 已闭环 | 2026-11-20 | —（未响应） | — | — | 2.6h | ✅ |
| [#397](https://atomgit.com/openeuler/openEuler-portal/issues/397) 【需求】官网openEuler案例集刷新 | 已闭环 | 2026-11-23 | 2026-11-24 | @persimmonzzz | 34.4h | 4.4d | 🔴 响应超24h |
| [#398](https://atomgit.com/openeuler/openEuler-portal/issues/398) openEuler官网新增2026年荣誉墙 | 已闭环 | 2026-11-24 | 2026-11-24 | @persimmonzzz | 4.8h | 3.1d | ✅ |
| [#399](https://atomgit.com/openeuler/openEuler-portal/issues/399) 白皮书以及发布博客新闻失效链接修改 | 已闭环 | 2026-11-24 | —（未响应） | — | — | 0.4h | ✅ |
| [#400](https://atomgit.com/openeuler/openEuler-portal/issues/400) 全站页面 title 三段式整改并同步 JSON-LD 标题镜像字段 | 已闭环 | 2026-11-26 | —（未响应） | — | — | 5.9h | ✅ |
| [#401](https://atomgit.com/openeuler/openEuler-portal/issues/401) 运营可自助修改预览 | 已闭环 | 2026-11-27 | —（未响应） | — | — | 33.3d | 🔴 闭环超120h |
| [#402](https://atomgit.com/openeuler/openEuler-portal/issues/402) openEuler官网更新——成员单位Arm logo更新替换 | 已闭环 | 2026-11-30 | —（未响应） | — | — | 4.0d | ✅ |
| [#403](https://atomgit.com/openeuler/openEuler-portal/issues/403) 11月json提交 | 已闭环 | 2026-12-01 | —（未响应） | — | — | 6.6h | ✅ |
| [#404](https://atomgit.com/openeuler/openEuler-portal/issues/404) 【10-12月】openEuler 官网活动日历及活动列表内容刷新 | 已闭环 | 2026-12-02 | 2026-12-02 | @persimmonzzz | 0.1h | 2.4d | ✅ |
| [#405](https://atomgit.com/openeuler/openEuler-portal/issues/405) 修改新闻/博客 | 已闭环 | 2026-12-02 | —（未响应） | — | — | 2.1d | ✅ |
| [#406](https://atomgit.com/openeuler/openEuler-portal/issues/406) 基金会更名，网站配套内容需同步修改 | 已闭环 | 2026-12-04 | —（未响应） | — | — | 10.6h | ✅ |
| [#407](https://atomgit.com/openeuler/openEuler-portal/issues/407) openEuler官网更新——开放原子基金会名称&logo更新 | 已闭环 | 2026-12-04 | 2026-12-04 | @persimmonzzz | 2.6h | 9.7h | ✅ |
| [#408](https://atomgit.com/openeuler/openEuler-portal/issues/408) CVE-2026-144408 | 已闭环 | 2026-12-07 | 2026-12-07 | @persimmonzzz | 13.4h | 15.4h | ✅ |
| [#410](https://atomgit.com/openeuler/openEuler-portal/issues/410) CVE-2026-144407 | 已闭环 | 2026-12-07 | 2026-12-07 | @persimmonzzz | 13.4h | 15.4h | ✅ |
| [#409](https://atomgit.com/openeuler/openEuler-portal/issues/409) CVE-2026-144406 | 已闭环 | 2026-12-07 | 2026-12-07 | @persimmonzzz | 13.4h | 15.4h | ✅ |
| [#411](https://atomgit.com/openeuler/openEuler-portal/issues/411) 官网简介更新 | 已闭环 | 2026-12-07 | 2026-12-07 | @persimmonzzz | 0.2h | 2.4h | ✅ |
| [#413](https://atomgit.com/openeuler/openEuler-portal/issues/413) 替换白皮书 | 已闭环 | 2026-12-10 | 2026-12-10 | @persimmonzzz | 0.0h | 0.7h | ✅ |
| [#414](https://atomgit.com/openeuler/openEuler-portal/issues/414) 测试面整改：补测试入口与 jsdom 依赖，vitest 升 3→5，测试分两层并新增产物检查与测试规范文档 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 8.5h | ✅ |
| [#415](https://atomgit.com/openeuler/openEuler-portal/issues/415) 技能载体统一到 .agents/skills 并登记 skills-lock.json | 已闭环 | 2026-12-17 | —（未响应） | — | — | 8.6h | ✅ |
| [#416](https://atomgit.com/openeuler/openEuler-portal/issues/416) 按实际数据动态展示 AI 镜像构建说明并移除冗余空态 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 1.2h | ✅ |
| [#417](https://atomgit.com/openeuler/openEuler-portal/issues/417) CVE-2026-139876 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 15.5h | ✅ |
| [#420](https://atomgit.com/openeuler/openEuler-portal/issues/420) 提交新闻/博客 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 2.9h | ✅ |
| [#421](https://atomgit.com/openeuler/openEuler-portal/issues/421) 课程中心移动端布局显示异常修复 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 0.4h | ✅ |
| [#423](https://atomgit.com/openeuler/openEuler-portal/issues/423) 新增新闻/博客/用户案例 | 已闭环 | 2026-12-25 | —（未响应） | — | — | 0.3h | ✅ |
| [#424](https://atomgit.com/openeuler/openEuler-portal/issues/424) 更新Linux Magazine PDF内容 | 已闭环 | 2026-12-28 | —（未响应） | — | — | 3.4h | ✅ |
| [#425](https://atomgit.com/openeuler/openEuler-portal/issues/425) 下架峰会 banner | 已闭环 | 2026-12-28 | —（未响应） | — | — | 0.4h | ✅ |
| [#426](https://atomgit.com/openeuler/openEuler-portal/issues/426) 更新编辑插件 sdk 版本 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 0.7h | ✅ |
| [#427](https://atomgit.com/openeuler/openEuler-portal/issues/427) feat:添加插件部署脚本构建命令 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 0.8h | ✅ |
| [#428](https://atomgit.com/openeuler/openEuler-portal/issues/428) 发布openEuler LTS SP5 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 2.2d | ✅ |
| [#429](https://atomgit.com/openeuler/openEuler-portal/issues/429) 官网linux magazine更新 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 1.4h | ✅ |
| [#430](https://atomgit.com/openeuler/openEuler-portal/issues/430) 年报入口 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 8.4h | ✅ |
| [#431](https://atomgit.com/openeuler/openEuler-portal/issues/431) 升级编辑插件 sdk | 已闭环 | 2026-12-30 | —（未响应） | — | — | 0.5h | ✅ |
| [#433](https://atomgit.com/openeuler/openEuler-portal/issues/433) 添加插件审核名单 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 0.3h | ✅ |

### openEuler 软件中心（openeuler/easy-software · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#149](https://atomgit.com/openeuler/easy-software/issues/149) 【Easysoftware-test】 | 未关闭 | 2026-11-19 | —（未响应） | — | — | 开启 44.3d | 🔴 超24h未响应；超120h未闭环 |
| [#150](https://atomgit.com/openeuler/easy-software/issues/150) 【Easysoftware-test】测试 | 未关闭 | 2026-11-19 | —（未响应） | — | — | 开启 44.3d | 🔴 超24h未响应；超120h未闭环 |
| [#151](https://atomgit.com/openeuler/easy-software/issues/151) 【EasysoftwareTest】【RPM】redis-7.2.14-1.oe2403sp4 | 未关闭 | 2026-11-19 | —（未响应） | — | — | 开启 44.3d | 🔴 超24h未响应；超120h未闭环 |
| [#154](https://atomgit.com/openeuler/easy-software/issues/154) 【EasySoftware】【IMAGE】openjdk-28_19-oe2403sp4 | 未关闭 | 2026-12-21 | —（未响应） | — | — | 开启 12.4d | 🔴 超24h未响应；超120h未闭环 |
| [#146](https://atomgit.com/openeuler/easy-software/issues/146) 开源软件升级 | 已闭环 | 2026-11-05 | —（未响应） | — | — | 28.1h | ✅ |
| [#147](https://atomgit.com/openeuler/easy-software/issues/147) OpenStack 对应的url修改 | 已闭环 | 2026-11-09 | —（未响应） | — | — | 7.7h | ✅ |
| [#148](https://atomgit.com/openeuler/easy-software/issues/148) nss 评分模块修改 | 已闭环 | 2026-11-13 | —（未响应） | — | — | 0.4h | ✅ |
| [#152](https://atomgit.com/openeuler/easy-software/issues/152) 开放原子logo替换 | 已闭环 | 2026-12-04 | —（未响应） | — | — | 1.3h | ✅ |
| [#153](https://atomgit.com/openeuler/easy-software/issues/153) 开源软件升级 | 已闭环 | 2026-12-08 | —（未响应） | — | — | 4.5h | ✅ |

### openEuler 软件包贡献（opensourceways/software-package-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#213](https://github.com/opensourceways/software-package-website/issues/213) package.json 声明了 husky 钩子管理，但仓库没有任何钩子配置 | 未关闭 | 2026-12-17 | —（未响应） | — | — | 开启 16.4d | 🔴 超24h未响应；超120h未闭环 |
| [#216](https://github.com/opensourceways/software-package-website/issues/216) [任务]: 测试基建整改（vitest 4→5、测试依赖归位、守卫与产物契约层） | 未关闭 | 2026-12-17 | —（未响应） | — | — | 开启 16.2d | 🔴 超24h未响应；超120h未闭环 |
| [#217](https://github.com/opensourceways/software-package-website/issues/217) [任务]: 技能统一到 .agents/skills 并登记 skills-lock.json | 未关闭 | 2026-12-17 | —（未响应） | — | — | 开启 16.2d | 🔴 超24h未响应；超120h未闭环 |
| [#208](https://github.com/opensourceways/software-package-website/issues/208) [任务]: 开放原子logo替换 | 已闭环 | 2026-12-04 | —（未响应） | — | — | 2.8d | ✅ |
| [#210](https://github.com/opensourceways/software-package-website/issues/210) CVE-2026-144407 | 已闭环 | 2026-12-06 | 2026-12-07 | @HuangSJ-TY | 14.2h | 6.0d | 🔴 闭环超120h |
| [#211](https://github.com/opensourceways/software-package-website/issues/211) CVE-2026-144408 | 已闭环 | 2026-12-06 | 2026-12-07 | @HuangSJ-TY | 14.2h | 7.4d | 🔴 闭环超120h |
| [#212](https://github.com/opensourceways/software-package-website/issues/212) CVE-2026-144406 | 已闭环 | 2026-12-06 | 2026-12-07 | @HuangSJ-TY | 14.2h | 3.0d | ✅ |
| [#218](https://github.com/opensourceways/software-package-website/issues/218) CVE-2026-140097 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 9.0d | 🔴 闭环超120h |
| [#219](https://github.com/opensourceways/software-package-website/issues/219) CVE-2026-139876 | 已闭环 | 2026-12-23 | —（未响应） | — | — | 8.0d | 🔴 闭环超120h |
| [#220](https://github.com/opensourceways/software-package-website/issues/220) CVE-2026-144616 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 7.0d | 🔴 闭环超120h |

### openEuler lfs大文件服务（opensourceways/lfs-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#108](https://github.com/opensourceways/lfs-website/issues/108) [任务]: 更新开放原子国际开源基金会 | 已闭环 | 2026-12-04 | —（未响应） | — | — | 2.7d | ✅ |
| [#111](https://github.com/opensourceways/lfs-website/issues/111) CVE-2026-144408 | 已闭环 | 2026-12-06 | 2026-12-07 | @HuangSJ-TY | 14.2h | 2.0d | ✅ |
| [#110](https://github.com/opensourceways/lfs-website/issues/110) CVE-2026-144407 | 已闭环 | 2026-12-06 | 2026-12-07 | @HuangSJ-TY | 14.2h | 12.0d | 🔴 闭环超120h |
| [#112](https://github.com/opensourceways/lfs-website/issues/112) CVE-2026-144406 | 已闭环 | 2026-12-06 | 2026-12-07 | @HuangSJ-TY | 14.2h | 15.1d | 🔴 闭环超120h |
| [#114](https://github.com/opensourceways/lfs-website/issues/114) CVE-2026-139876 | 已闭环 | 2026-12-23 | —（未响应） | — | — | 8.0d | 🔴 闭环超120h |
| [#115](https://github.com/opensourceways/lfs-website/issues/115) CVE-2026-144616 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 7.0d | 🔴 闭环超120h |

### openEuler 会议转文字服务（opensourceways/easywhisperx-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#94](https://github.com/opensourceways/easywhisperx-website/issues/94) CVE-2026-139876 | 未关闭 | 2026-12-23 | —（未响应） | — | — | 开启 9.6d | 🔴 超24h未响应；超120h未闭环 |
| [#96](https://github.com/opensourceways/easywhisperx-website/issues/96) CVE-2026-144616 | 未关闭 | 2026-12-24 | —（未响应） | — | — | 开启 8.6d | 🔴 超24h未响应；超120h未闭环 |

### 基础设施服务 通用会议（opensourceways/meeting-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#200](https://github.com/opensourceways/meeting-website/issues/200) [任务]: 新增2026年报入口 | 未关闭 | 2026-12-28 | —（未响应） | — | — | 开启 5.3d | 🔴 超24h未响应；超120h未闭环 |
| [#201](https://github.com/opensourceways/meeting-website/issues/201) [任务]: CANN/Ascend/Boostkit/Hpckit会议平台从接口获取 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 4.2d | 🔴 超24h未响应 |
| [#185](https://github.com/opensourceways/meeting-website/issues/185) [任务]: 主题固定light，不随外部变化 | 已闭环 | 2026-11-06 | 2026-11-06 | @HuangSJ-TY | 0.0h | 6.8d | 🔴 闭环超120h |
| [#188](https://github.com/opensourceways/meeting-website/issues/188) CVE-2026-128071 | 已闭环 | 2026-11-17 | —（未响应） | — | — | 3.0d | ✅ |
| [#190](https://github.com/opensourceways/meeting-website/issues/190) CVE-2026-128076 | 已闭环 | 2026-11-17 | —（未响应） | — | — | 3.0d | ✅ |
| [#189](https://github.com/opensourceways/meeting-website/issues/189) CVE-2026-128075 | 已闭环 | 2026-11-17 | —（未响应） | — | — | 3.0d | ✅ |
| [#191](https://github.com/opensourceways/meeting-website/issues/191) [任务]: 修复首页日历列表在部份屏幕宽度下抖动的问题 | 已闭环 | 2026-11-26 | 2026-11-26 | @HuangSJ-TY | 0.0h | 5.7d | 🔴 闭环超120h |
| [#193](https://github.com/opensourceways/meeting-website/issues/193) CVE-2026-144408 | 已闭环 | 2026-12-06 | 2026-12-07 | @HuangSJ-TY | 14.2h | 23.9h | ✅ |
| [#194](https://github.com/opensourceways/meeting-website/issues/194) CVE-2026-144406 | 已闭环 | 2026-12-06 | 2026-12-07 | @HuangSJ-TY | 14.2h | 3.0d | ✅ |
| [#195](https://github.com/opensourceways/meeting-website/issues/195) CVE-2026-144407 | 已闭环 | 2026-12-06 | 2026-12-07 | @HuangSJ-TY | 14.2h | 2.0d | ✅ |
| [#196](https://github.com/opensourceways/meeting-website/issues/196) CVE-2026-140097 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 9.0d | 🔴 闭环超120h |
| [#197](https://github.com/opensourceways/meeting-website/issues/197) CVE-2026-139876 | 已闭环 | 2026-12-23 | —（未响应） | — | — | 7.0d | 🔴 闭环超120h |
| [#198](https://github.com/opensourceways/meeting-website/issues/198) CVE-2026-144616 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 6.0d | 🔴 闭环超120h |

## 黄泽麟

> 平台账号：GitHub [@cctvcat](https://github.com/cctvcat) · AtomGit [@cctvcat](https://atomgit.com/cctvcat)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

### openEuler 文档（openeuler/docs-website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 1 条 issue 已按关键词划归他人（🔄→ 责任人），不计入本仓责任人指标

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#94](https://atomgit.com/openeuler/docs-website/issues/94) 测试面整改：vitest 升 4→5，恢复无法运行的测试文件，新增产物检查与测试文档 | 未关闭 | 2026-12-17 | —（未响应） | — | — | 开启 16.4d | 🔴 超24h未响应；超120h未闭环 |
| [#95](https://atomgit.com/openeuler/docs-website/issues/95) 技能载体统一到 .agents/skills 并登记 skills-lock.json | 未关闭 | 2026-12-17 | —（未响应） | — | — | 开启 16.4d | 🔴 超24h未响应；超120h未闭环 |
| [#98](https://atomgit.com/openeuler/docs-website/issues/98) 替换移动端年报切图 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 3.0d | 🔴 超24h未响应 |
| [#83](https://atomgit.com/openeuler/docs-website/issues/83) docs-ci增加对跨目录资源引用的检查 | 已闭环 | 2026-11-10 | 2026-11-10 | @cctvcat | 2.6h | 5.6h | ✅ |
| [#84](https://atomgit.com/openeuler/docs-website/issues/84) 构建内存不够 | 已闭环 | 2026-11-10 | 2026-11-10 | @cctvcat | 0.0h | 0.6h | ✅ |
| [#85](https://atomgit.com/openeuler/docs-website/issues/85) [GEO Sitemap] openEuler 文档（openEuler-docs）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） 🔄→张峻玮 | 已闭环 | 2026-11-12 | 2026-11-20 | @jwzmiao | 7.8d | 7.8d | 🔴 响应超24h；闭环超120h |
| [#86](https://atomgit.com/openeuler/docs-website/issues/86) 更新停维版本 | 已闭环 | 2026-11-13 | 2026-11-13 | @cctvcat | 0.7h | 14.0d | 🔴 闭环超120h |
| [#87](https://atomgit.com/openeuler/docs-website/issues/87) 从官网的构建产物获取导航数据 | 已闭环 | 2026-11-20 | —（未响应） | — | — | 12.9d | 🔴 闭环超120h |
| [#88](https://atomgit.com/openeuler/docs-website/issues/88) docs-ci支持单仓库配置、支持frontmatter-check | 已闭环 | 2026-11-26 | —（未响应） | — | — | 22.2h | ✅ |
| [#89](https://atomgit.com/openeuler/docs-website/issues/89) 文档组件落地 | 已闭环 | 2026-11-27 | 2026-11-27 | @cctvcat | 0.6h | 3.0d | ✅ |
| [#90](https://atomgit.com/openeuler/docs-website/issues/90) 修复构建拉取源失败的问题、优化单篇文档显示 | 已闭环 | 2026-11-30 | —（未响应） | — | — | 0.1h | ✅ |
| [#91](https://atomgit.com/openeuler/docs-website/issues/91) 所有菜单没有子节点时不显示一键展开收起图标 | 已闭环 | 2026-12-01 | —（未响应） | — | — | 10.0h | ✅ |
| [#92](https://atomgit.com/openeuler/docs-website/issues/92) 构建拉取依赖失败 | 已闭环 | 2026-12-02 | —（未响应） | — | — | 0.5h | ✅ |
| [#93](https://atomgit.com/openeuler/docs-website/issues/93) 优化链接检查中的锚点判断、优化对公式块识别避免引起MD056误报 | 已闭环 | 2026-12-09 | —（未响应） | — | — | 1.3h | ✅ |
| [#96](https://atomgit.com/openeuler/docs-website/issues/96) 2403-lts-sp5 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 1.0h | ✅ |
| [#97](https://atomgit.com/openeuler/docs-website/issues/97) 年报入口 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 1.2h | ✅ |

### openEuler 文档插件（opensourceways/vscode-doc-tools · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#193](https://github.com/opensourceways/vscode-doc-tools/issues/193) [任务]: 优化锚点判断、修复某些版本的vscode fetch永远无法返回数据的问题 | 未关闭 | 2026-12-19 | —（未响应） | — | — | 开启 14.2d | 🔴 超24h未响应；超120h未闭环 |
| [#195](https://github.com/opensourceways/vscode-doc-tools/issues/195) CVE-2026-162270 | 未关闭 | 2026-12-31 | —（未响应） | — | — | 开启 38.8h | 🔴 超24h未响应 |
| [#196](https://github.com/opensourceways/vscode-doc-tools/issues/196) CVE-2026-162274 | 未关闭 | 2026-12-31 | —（未响应） | — | — | 开启 38.8h | 🔴 超24h未响应 |
| [#198](https://github.com/opensourceways/vscode-doc-tools/issues/198) CVE-2026-162268 | 未关闭 | 2026-12-31 | —（未响应） | — | — | 开启 38.8h | 🔴 超24h未响应 |
| [#197](https://github.com/opensourceways/vscode-doc-tools/issues/197) CVE-2026-162277 | 未关闭 | 2026-12-31 | —（未响应） | — | — | 开启 38.8h | 🔴 超24h未响应 |
| [#183](https://github.com/opensourceways/vscode-doc-tools/issues/183) CVE-2026-118773 | 已闭环 | 2026-10-31 | —（未响应） | — | — | 48.0h | ✅ |
| [#184](https://github.com/opensourceways/vscode-doc-tools/issues/184) [任务]: 优化对L+数字形式的锚点判断 | 已闭环 | 2026-11-02 | 2026-11-03 | @cctvcat | 22.7h | 22.7h | ✅ |
| [#186](https://github.com/opensourceways/vscode-doc-tools/issues/186) [任务]: release: 0.1.26 | 已闭环 | 2026-11-04 | 2026-11-04 | @cctvcat | 0.0h | 9.0d | 🔴 闭环超120h |
| [#188](https://github.com/opensourceways/vscode-doc-tools/issues/188) CVE-2026-137196 | 已闭环 | 2026-12-01 | —（未响应） | — | — | 8.0d | 🔴 闭环超120h |
| [#189](https://github.com/opensourceways/vscode-doc-tools/issues/189) CVE-2026-144291 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 3.0d | ✅ |
| [#190](https://github.com/opensourceways/vscode-doc-tools/issues/190) CVE-2026-144407 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 3.0d | ✅ |
| [#192](https://github.com/opensourceways/vscode-doc-tools/issues/192) CVE-2026-144406 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 2.0d | ✅ |
| [#191](https://github.com/opensourceways/vscode-doc-tools/issues/191) CVE-2026-144408 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 3.0d | ✅ |

### openGauss 文档（opengauss/docs-website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#49](https://atomgit.com/opengauss/docs-website/issues/49) [任务]: 测试面整改：vitest 升级至 5.x，新增测试自检与产物检查，补测试文档 | 未关闭 | 2026-12-17 | —（未响应） | — | — | 开启 16.4d | 🔴 超24h未响应；超120h未闭环 |
| [#50](https://atomgit.com/opengauss/docs-website/issues/50) [任务]: 技能载体统一到 .agents/skills 并登记 skills-lock.json | 未关闭 | 2026-12-17 | —（未响应） | — | — | 开启 16.4d | 🔴 超24h未响应；超120h未闭环 |
| [#43](https://atomgit.com/opengauss/docs-website/issues/43) [任务]: 停维标签与官网同步 | 已闭环 | 2026-11-11 | —（未响应） | — | — | 6.4d | 🔴 闭环超120h |
| [#44](https://atomgit.com/opengauss/docs-website/issues/44) [任务]: 导航峰会链接替换 | 已闭环 | 2026-11-24 | —（未响应） | — | — | 0.1h | ✅ |
| [#45](https://atomgit.com/opengauss/docs-website/issues/45) [任务]:文档组件落地 | 已闭环 | 2026-11-27 | 2026-11-27 | @cctvcat | 0.6h | 2.8d | ✅ |
| [#46](https://atomgit.com/opengauss/docs-website/issues/46) [任务]: 优化单篇文档显示 | 已闭环 | 2026-11-30 | —（未响应） | — | — | 0.7h | ✅ |
| [#47](https://atomgit.com/opengauss/docs-website/issues/47) [任务]: cookie提示对齐新版文档站OCookieNotice组件 | 已闭环 | 2026-12-08 | —（未响应） | — | — | 1.6h | ✅ |
| [#48](https://atomgit.com/opengauss/docs-website/issues/48) [任务]: 优化在单本指南里面的搜索结果 | 已闭环 | 2026-12-11 | —（未响应） | — | — | 3.8h | ✅ |
| [#51](https://atomgit.com/opengauss/docs-website/issues/51) [任务]: 修复 cve | 已闭环 | 2026-12-24 | —（未响应） | — | — | 6.2d | 🔴 闭环超120h |
| [#52](https://atomgit.com/opengauss/docs-website/issues/52) [任务]:年报入口 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 2.2h | ✅ |

### MindSpore 官网（mindspore/mindspore-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 6 条 issue 已按关键词划归他人（🔄→ 责任人），不计入本仓责任人指标

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#317](https://atomgit.com/mindspore/mindspore-portal/issues/317) [GEO Link Check] MindSpore 官网（MindSpore-portal）：发现 962 个失效链接 🔄→张峻玮 | 未关闭 | 2026-11-03 | —（未响应） | — | — | 开启 60.8d | 🔴 超24h未响应；超120h未闭环 |
| [#322](https://atomgit.com/mindspore/mindspore-portal/issues/322) [GEO Sitemap] MindSpore 官网（MindSpore-portal）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） 🔄→张峻玮 | 未关闭 | 2026-11-13 | —（未响应） | — | — | 开启 50.0d | 🔴 超24h未响应；超120h未闭环 |
| [#332](https://atomgit.com/mindspore/mindspore-portal/issues/332) [任务]: gitcode action门禁流程 | 未关闭 | 2026-12-02 | —（未响应） | — | — | 开启 31.1d | 🔴 超24h未响应；超120h未闭环 |
| [#339](https://atomgit.com/mindspore/mindspore-portal/issues/339) [任务]: 设计社区官网元旦banner图 | 未关闭 | 2026-12-09 | —（未响应） | — | — | 开启 24.1d | 🔴 超24h未响应；超120h未闭环 |
| [#340](https://atomgit.com/mindspore/mindspore-portal/issues/340) [任务]: 落地页脚组件 | 未关闭 | 2026-12-10 | —（未响应） | — | — | 开启 23.2d | 🔴 超24h未响应；超120h未闭环 |
| [#341](https://atomgit.com/mindspore/mindspore-portal/issues/341) [GEO Incremental TDK] MindSpore 官网（MindSpore-portal）：1 个增量页面存在 title/description 缺失 🔄→张峻玮 | 未关闭 | 2026-12-15 | —（未响应） | — | — | 开启 18.3d | 🔴 超24h未响应；超120h未闭环 |
| [#346](https://atomgit.com/mindspore/mindspore-portal/issues/346) [任务]: 修复插件显示问题 | 未关闭 | 2026-12-17 | —（未响应） | — | — | 开启 16.4d | 🔴 超24h未响应；超120h未闭环 |
| [#349](https://atomgit.com/mindspore/mindspore-portal/issues/349) [GEO Incremental JSON-LD] MindSpore 官网（MindSpore-portal）：4 个增量页面存在 JSON-LD 硬性错误 🔄→张峻玮 | 未关闭 | 2026-12-22 | —（未响应） | — | — | 开启 10.9d | 🔴 超24h未响应；超120h未闭环 |
| [#352](https://atomgit.com/mindspore/mindspore-portal/issues/352) [任务]: 昇思MindSpore官网增加电信专区专属页面 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 4.0d | 🔴 超24h未响应 |
| [#355](https://atomgit.com/mindspore/mindspore-portal/issues/355) CVE-2026-162278 | 未关闭 | 2027-01-01 | —（未响应） | — | — | 开启 39.0h | 🔴 超24h未响应 |
| [#315](https://atomgit.com/mindspore/mindspore-portal/issues/315) [GEO TDK Duplicate] MindSpore 官网（MindSpore-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 已闭环 | 2026-11-02 | —（未响应） | — | — | 16.9d | 🔴 闭环超120h |
| [#316](https://atomgit.com/mindspore/mindspore-portal/issues/316) [任务]: 优化新闻博客相关代码 | 已闭环 | 2026-11-02 | —（未响应） | — | — | 0.4h | ✅ |
| [#318](https://atomgit.com/mindspore/mindspore-portal/issues/318) [任务]: 优化首页zone英文版本的的内容 | 已闭环 | 2026-11-04 | 2026-11-04 | @cctvcat | 0.2h | 5.9h | ✅ |
| [#319](https://atomgit.com/mindspore/mindspore-portal/issues/319) [任务]:限制对社区规则制度相关的文件修改 | 已闭环 | 2026-11-04 | —（未响应） | — | — | 21.6h | ✅ |
| [#320](https://atomgit.com/mindspore/mindspore-portal/issues/320) [缺陷]:nuxtlink点击跳转同一个项目里的页面链接title没有变化 | 已闭环 | 2026-11-10 | 2026-11-10 | @cctvcat | 0.3h | 27.5h | ✅ |
| [#321](https://atomgit.com/mindspore/mindspore-portal/issues/321) [任务]: 搜索结果页组件落地 | 已闭环 | 2026-11-10 | 2026-11-10 | @cctvcat | 0.0h | 2.7d | ✅ |
| [#323](https://atomgit.com/mindspore/mindspore-portal/issues/323) [任务]:优化搜索页面 | 已闭环 | 2026-11-16 | —（未响应） | — | — | 1.0h | ✅ |
| [#324](https://atomgit.com/mindspore/mindspore-portal/issues/324) [任务]: 移除pangu相关内容 | 已闭环 | 2026-11-17 | —（未响应） | — | — | 0.6h | ✅ |
| [#325](https://atomgit.com/mindspore/mindspore-portal/issues/325) [任务]: 首页热点与动态 tab 调整，DeepSeek 移至第三位 | 已闭环 | 2026-11-19 | —（未响应） | — | — | 0.4h | ✅ |
| [#326](https://atomgit.com/mindspore/mindspore-portal/issues/326) [任务]: 批量替换多个英文页面title的品牌后缀 | 已闭环 | 2026-11-20 | —（未响应） | — | — | 7.6h | ✅ |
| [#327](https://atomgit.com/mindspore/mindspore-portal/issues/327) [GEO TDK Duplicate] MindSpore 官网（MindSpore-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 已闭环 | 2026-11-20 | 2026-11-20 | @jwzmiao | 0.3h | 0.3h | ✅ |
| [#328](https://atomgit.com/mindspore/mindspore-portal/issues/328) [任务]: 社区动态楼层组件落地 | 已闭环 | 2026-11-23 | —（未响应） | — | — | 6.3h | ✅ |
| [#329](https://atomgit.com/mindspore/mindspore-portal/issues/329) [任务]: 文档全景页加速引擎卡片并入核心框架 | 已闭环 | 2026-11-25 | 2026-11-25 | @cctvcat | 0.0h | 5.4h | ✅ |
| [#330](https://atomgit.com/mindspore/mindspore-portal/issues/330) [任务]: 修复全站语言切换失效及知识地图卡片箭头错位 | 已闭环 | 2026-11-25 | 2026-11-25 | @cctvcat | 0.0h | 2.5h | ✅ |
| [#331](https://atomgit.com/mindspore/mindspore-portal/issues/331) [任务]: 落地页脚组件 | 已闭环 | 2026-11-30 | 2026-11-30 | @cctvcat | 0.0h | 10.3d | 🔴 闭环超120h |
| [#333](https://atomgit.com/mindspore/mindspore-portal/issues/333) [任务]: 修改ds专区卡片 | 已闭环 | 2026-12-04 | —（未响应） | — | — | 0.8h | ✅ |
| [#334](https://atomgit.com/mindspore/mindspore-portal/issues/334) CVE-2026-144292 | 已闭环 | 2026-12-05 | —（未响应） | — | — | 6.1d | 🔴 闭环超120h |
| [#335](https://atomgit.com/mindspore/mindspore-portal/issues/335) CVE-2026-140391 | 已闭环 | 2026-12-05 | —（未响应） | — | — | 6.1d | 🔴 闭环超120h |
| [#336](https://atomgit.com/mindspore/mindspore-portal/issues/336) CVE-2026-144406 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 4.1d | ✅ |
| [#337](https://atomgit.com/mindspore/mindspore-portal/issues/337) CVE-2026-144407 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 4.1d | ✅ |
| [#338](https://atomgit.com/mindspore/mindspore-portal/issues/338) CVE-2026-144408 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 4.1d | ✅ |
| [#342](https://atomgit.com/mindspore/mindspore-portal/issues/342) [任务]:MindSpore社区官网刷新：新增一名TC委员 | 已闭环 | 2026-12-15 | 2026-12-15 | @cctvcat | 6.3h | 21.2h | ✅ |
| [#343](https://atomgit.com/mindspore/mindspore-portal/issues/343) [任务]:更新MindSpore官网“热点与动态”下的标题和顺序 | 已闭环 | 2026-12-15 | 2026-12-19 | @cctvcat | 3.8d | 7.0d | 🔴 响应超24h；闭环超120h |
| [#344](https://atomgit.com/mindspore/mindspore-portal/issues/344) [任务]: 更新MindSpore官网的banner内容和顺序 | 已闭环 | 2026-12-16 | —（未响应） | — | — | 9.8d | 🔴 闭环超120h |
| [#345](https://atomgit.com/mindspore/mindspore-portal/issues/345) [任务]: 接入编辑插件sdk | 已闭环 | 2026-12-16 | —（未响应） | — | — | 0.4h | ✅ |
| [#347](https://atomgit.com/mindspore/mindspore-portal/issues/347) CVE-2026-140097 | 已闭环 | 2026-12-18 | 2026-12-19 | @cctvcat | 30.7h | 4.5d | 🔴 响应超24h |
| [#348](https://atomgit.com/mindspore/mindspore-portal/issues/348) [任务]:升级vitest5 | 已闭环 | 2026-12-19 | —（未响应） | — | — | 0.0h | ✅ |
| [#350](https://atomgit.com/mindspore/mindspore-portal/issues/350) CVE-2026-139876 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 6.8h | ✅ |
| [#351](https://atomgit.com/mindspore/mindspore-portal/issues/351) [任务]: 修改文档图片宽度 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 0.2h | ✅ |
| [#353](https://atomgit.com/mindspore/mindspore-portal/issues/353) [任务]: 2.12.0安装命令 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 0.8h | ✅ |
| [#354](https://atomgit.com/mindspore/mindspore-portal/issues/354) [任务]:年报+元旦banner | 已闭环 | 2026-12-30 | —（未响应） | — | — | 7.1h | ✅ |

### MindSpore 文档（mindspore/website-docs · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### 基础设施服务 vLLM看板（opensourceways/vLLM-dashboard-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#104](https://github.com/opensourceways/vLLM-dashboard-website/issues/104) CVE-2026-139876 | 未关闭 | 2026-12-23 | —（未响应） | — | — | 开启 9.6d | 🔴 超24h未响应；超120h未闭环 |
| [#106](https://github.com/opensourceways/vLLM-dashboard-website/issues/106) CVE-2026-144616 | 未关闭 | 2026-12-24 | —（未响应） | — | — | 开启 8.6d | 🔴 超24h未响应；超120h未闭环 |

## 刘勇

> 平台账号：GitHub [@liuy2000139](https://github.com/liuy2000139) · AtomGit [@liuyong2000139](https://atomgit.com/liuyong2000139)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

### openEuler Quick Issue（openeuler/quick-issue · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#49](https://atomgit.com/openeuler/quick-issue/issues/49) 原子基金会更名 | 已闭环 | 2026-12-04 | 2026-12-04 | @liuyong2000139 | 0.3h | 1.8h | ✅ |
| [#50](https://atomgit.com/openeuler/quick-issue/issues/50) CVE-2026-144407 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 11.0h | ✅ |
| [#51](https://atomgit.com/openeuler/quick-issue/issues/51) CVE-2026-144408 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 11.0h | ✅ |
| [#52](https://atomgit.com/openeuler/quick-issue/issues/52) CVE-2026-144406 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 11.0h | ✅ |
| [#53](https://atomgit.com/openeuler/quick-issue/issues/53) CVE-2026-144616 | 已闭环 | 2026-12-25 | —（未响应） | — | — | 6.5d | 🔴 闭环超120h |

### openEuler 兼容性测评（opensourceways/certification-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#172](https://github.com/opensourceways/certification-website/issues/172) [任务]: 原子基金会更名 | 已闭环 | 2026-12-04 | 2026-12-04 | @liuy2000139 | 0.3h | 2.0h | ✅ |
| [#174](https://github.com/opensourceways/certification-website/issues/174) CVE-2026-144407 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 7.4h | ✅ |
| [#175](https://github.com/opensourceways/certification-website/issues/175) CVE-2026-144408 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 7.4h | ✅ |
| [#176](https://github.com/opensourceways/certification-website/issues/176) CVE-2026-144406 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 7.4h | ✅ |
| [#178](https://github.com/opensourceways/certification-website/issues/178) CVE-2026-139876 | 已闭环 | 2026-12-23 | —（未响应） | — | — | 6.2d | 🔴 闭环超120h |
| [#179](https://github.com/opensourceways/certification-website/issues/179) CVE-2026-144616 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 5.2d | 🔴 闭环超120h |

### openUBMC 官网（openUBMC/website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 4 条 issue 已按关键词划归他人（🔄→ 责任人），不计入本仓责任人指标

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#330](https://atomgit.com/openUBMC/website/issues/330) [GEO Link Check] openUBMC 官网（openUBMC-portal）：发现 116 个失效链接 🔄→张峻玮 | 未关闭 | 2026-11-03 | —（未响应） | — | — | 开启 60.8d | 🔴 超24h未响应；超120h未闭环 |
| [#340](https://atomgit.com/openUBMC/website/issues/340) [LinkChecker][openUBMC] 1 broken link(s) with HTTP 404 (2026-11-16) | 未关闭 | 2026-11-16 | 2026-11-17 | @liuyong2000139 | 15.1h | 开启 47.1d | 🔴 超120h未闭环 |
| [#352](https://atomgit.com/openUBMC/website/issues/352) [LinkChecker][openUBMC] 1 broken link(s) with HTTP 404 (2026-11-23) | 未关闭 | 2026-11-23 | 2026-11-24 | @liuyong2000139 | 13.5h | 开启 40.0d | 🔴 超120h未闭环 |
| [#358](https://atomgit.com/openUBMC/website/issues/358) [GEO TDK Duplicate] openUBMC 官网（openUBMC-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 未关闭 | 2026-11-27 | —（未响应） | — | — | 开启 36.4d | 🔴 超24h未响应；超120h未闭环 |
| [#359](https://atomgit.com/openUBMC/website/issues/359) [任务]: 修复多个页面 meta description 重复问题 | 未关闭 | 2026-11-27 | —（未响应） | — | — | 开启 36.4d | 🔴 超24h未响应；超120h未闭环 |
| [#362](https://atomgit.com/openUBMC/website/issues/362) [LinkChecker][openUBMC] 1 broken link(s) with HTTP 404 (2026-11-30) | 未关闭 | 2026-11-30 | —（未响应） | — | — | 开启 33.0d | 🔴 超24h未响应；超120h未闭环 |
| [#366](https://atomgit.com/openUBMC/website/issues/366) 测试面整改：恢复 17 个无法运行的测试文件，新增构建产物检查命令 | 未关闭 | 2026-12-03 | —（未响应） | — | — | 开启 30.3d | 🔴 超24h未响应；超120h未闭环 |
| [#367](https://atomgit.com/openUBMC/website/issues/367) 技能载体统一到 .agents/skills 并登记 skills-lock.json | 未关闭 | 2026-12-03 | —（未响应） | — | — | 开启 30.3d | 🔴 超24h未响应；超120h未闭环 |
| [#369](https://atomgit.com/openUBMC/website/issues/369) [需求]: openUBMC白皮书需要区分版本 | 未关闭 | 2026-12-03 | 2026-12-14 | @liuyong2000139 | 10.6d | 开启 30.0d | 🔴 响应超24h；超120h未闭环 |
| [#376](https://atomgit.com/openUBMC/website/issues/376) [LinkChecker][openUBMC] 4 broken link(s) with HTTP 404 (2026-12-07) | 未关闭 | 2026-12-07 | —（未响应） | — | — | 开启 26.0d | 🔴 超24h未响应；超120h未闭环 |
| [#380](https://atomgit.com/openUBMC/website/issues/380) [任务]: FE Pipeline 门禁流水线引入（审计锚点） | 未关闭 | 2026-12-08 | —（未响应） | — | — | 开启 25.0d | 🔴 超24h未响应；超120h未闭环 |
| [#385](https://atomgit.com/openUBMC/website/issues/385) [任务]: 运营可自助工具编辑页面 | 未关闭 | 2026-12-11 | —（未响应） | — | — | 开启 22.1d | 🔴 超24h未响应；超120h未闭环 |
| [#389](https://atomgit.com/openUBMC/website/issues/389) [LinkChecker][openUBMC] 4 broken link(s) with HTTP 404 (2026-12-14) | 未关闭 | 2026-12-15 | —（未响应） | — | — | 开启 18.7d | 🔴 超24h未响应；超120h未闭环 |
| [#398](https://atomgit.com/openUBMC/website/issues/398) CVE-2026-140097 | 未关闭 | 2026-12-18 | 2026-12-18 | @liuyong2000139 | 9.0h | 开启 15.7d | 🔴 超120h未闭环 |
| [#400](https://atomgit.com/openUBMC/website/issues/400) [GEO Incremental TDK] openUBMC 官网（openUBMC-portal）：25 个增量页面存在 title/description 缺失 🔄→张峻玮 | 未关闭 | 2026-12-18 | —（未响应） | — | — | 开启 14.9d | 🔴 超24h未响应；超120h未闭环 |
| [#401](https://atomgit.com/openUBMC/website/issues/401) [任务]: fix：修复可编辑插件全部撤销弹框样式问题 | 未关闭 | 2026-12-19 | —（未响应） | — | — | 开启 14.3d | 🔴 超24h未响应；超120h未闭环 |
| [#411](https://atomgit.com/openUBMC/website/issues/411) CVE-2026-139876 | 未关闭 | 2026-12-24 | 2026-12-24 | @liuyong2000139 | 8.8h | 开启 9.7d | 🔴 超120h未闭环 |
| [#416](https://atomgit.com/openUBMC/website/issues/416) [任务]: 版本发布说明的“木兰宽松许可证 2.0（Mulan PSL v2）”跳转链接打不开 | 未关闭 | 2026-12-25 | 2026-12-25 | @liuyong2000139 | 3.3h | 开启 8.2d | 🔴 超120h未闭环 |
| [#418](https://atomgit.com/openUBMC/website/issues/418) [任务]: 刷新 25.12 LTS SP4 源码包制品元数据（制品重传后实测值） | 未关闭 | 2026-12-28 | —（未响应） | — | — | 开启 5.4d | 🔴 超24h未响应；超120h未闭环 |
| [#419](https://atomgit.com/openUBMC/website/issues/419) [任务]: 新增 2027 元旦首页 banner | 未关闭 | 2026-12-28 | —（未响应） | — | — | 开启 5.2d | 🔴 超24h未响应；超120h未闭环 |
| [#420](https://atomgit.com/openUBMC/website/issues/420) [任务]: 2026 开源年会 banner 下掉「立即报名」按钮 | 未关闭 | 2026-12-28 | —（未响应） | — | — | 开启 5.1d | 🔴 超24h未响应；超120h未闭环 |
| [#422](https://atomgit.com/openUBMC/website/issues/422) [任务]: 峰会页下掉「立即报名」按钮、兼容页协议版本筛选支持输入、导航动态快捷卡更新 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 4.0d | 🔴 超24h未响应 |
| [#423](https://atomgit.com/openUBMC/website/issues/423) [任务]: openUBMC 26.12 版本上线配套（首页 banner、版本说明、下载数据、GEO 配套） | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 3.3d | 🔴 超24h未响应 |
| [#424](https://atomgit.com/openUBMC/website/issues/424) [任务]: 文档中心英文页改版 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 3.2d | 🔴 超24h未响应 |
| [#426](https://atomgit.com/openUBMC/website/issues/426) [任务]:贡献攻略地图第一步，注册账号要改成和文字版一致，改成AtomGit | 未关闭 | 2026-12-31 | —（未响应） | — | — | 开启 2.4d | 🔴 超24h未响应 |
| [#329](https://atomgit.com/openUBMC/website/issues/329) [GEO TDK Duplicate] openUBMC 官网（openUBMC-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 已闭环 | 2026-11-02 | —（未响应） | — | — | 24.0d | 🔴 闭环超120h |
| [#331](https://atomgit.com/openUBMC/website/issues/331) [任务]: 新增2026年度openUBMC社区贡献之星评选公告 | 已闭环 | 2026-11-03 | 2026-11-03 | @liuyong2000139 | 0.7h | 6.1h | ✅ |
| [#332](https://atomgit.com/openUBMC/website/issues/332) [任务]:贡献之星banner上线 | 已闭环 | 2026-11-03 | 2026-11-03 | @liuyong2000139 | 2.8h | 6.6h | ✅ |
| [#333](https://atomgit.com/openUBMC/website/issues/333) [任务]: 限制对社区规则制度相关的文件修改 | 已闭环 | 2026-11-03 | —（未响应） | — | — | 0.0h | ✅ |
| [#334](https://atomgit.com/openUBMC/website/issues/334) [任务]: 10月文档更新banner&新闻 | 已闭环 | 2026-11-04 | 2026-11-04 | @liuyong2000139 | 0.7h | 23.6h | ✅ |
| [#335](https://atomgit.com/openUBMC/website/issues/335) [LinkChecker][openUBMC] 74 broken link(s) with HTTP 404 (2026-11-09) | 已闭环 | 2026-11-09 | 2026-11-09 | @liuyong2000139 | 3.1h | 7.7d | 🔴 闭环超120h |
| [#336](https://atomgit.com/openUBMC/website/issues/336) [任务]: 修复隐私声明等md页面渲染问题 | 已闭环 | 2026-11-11 | 2026-11-11 | @liuyong2000139 | 0.3h | 23.2h | ✅ |
| [#337](https://atomgit.com/openUBMC/website/issues/337) [任务]: 新闻板块新增一篇10月运作月报 | 已闭环 | 2026-11-11 | —（未响应） | — | — | 20.3h | ✅ |
| [#338](https://atomgit.com/openUBMC/website/issues/338) [任务]: 发布博客《一条命令，量化你的部件管理能力 — openUBMC 部件兼容性评分工具实战指南》 | 已闭环 | 2026-11-16 | 2026-11-16 | @liuyong2000139 | 0.4h | 10.0h | ✅ |
| [#339](https://atomgit.com/openUBMC/website/issues/339) [任务]: 搜索结果页落地 | 已闭环 | 2026-11-16 | 2026-11-16 | @liuyong2000139 | 0.1h | 10.3d | 🔴 闭环超120h |
| [#341](https://atomgit.com/openUBMC/website/issues/341) [任务]: 发布博客《打破存储管理边界：百信信息基于openUBMC的BootRAID卡适配实践》 | 已闭环 | 2026-11-17 | 2026-11-17 | @liuyong2000139 | 10.6h | 2.1d | ✅ |
| [#342](https://atomgit.com/openUBMC/website/issues/342) CVE-2026-128076 | 已闭环 | 2026-11-18 | 2026-11-18 | @liuyong2000139 | 6.5h | 35.8h | ✅ |
| [#343](https://atomgit.com/openUBMC/website/issues/343) CVE-2026-128071 | 已闭环 | 2026-11-18 | 2026-11-18 | @liuyong2000139 | 6.5h | 35.8h | ✅ |
| [#344](https://atomgit.com/openUBMC/website/issues/344) CVE-2026-128074 | 已闭环 | 2026-11-18 | 2026-11-18 | @liuyong2000139 | 6.5h | 35.8h | ✅ |
| [#345](https://atomgit.com/openUBMC/website/issues/345) CVE-2026-128075 | 已闭环 | 2026-11-18 | 2026-11-18 | @liuyong2000139 | 6.5h | 35.8h | ✅ |
| [#346](https://atomgit.com/openUBMC/website/issues/346) [任务]: 还原修复隐私声明类似页面的markdown css | 已闭环 | 2026-11-18 | 2026-11-19 | @liuyong2000139 | 23.3h | 25.7h | ✅ |
| [#347](https://atomgit.com/openUBMC/website/issues/347) [任务]: 发布新闻《openUBMC Meetup 深圳站圆满举办：聚焦技术落地实践，赋能全产业链开发者》 | 已闭环 | 2026-11-18 | 2026-11-19 | @liuyong2000139 | 18.3h | 25.5h | ✅ |
| [#348](https://atomgit.com/openUBMC/website/issues/348) [任务]: 发布博客《openUBMC Studio 白牌定制：24 个定制项，一屏填完，一键出包》 | 已闭环 | 2026-11-20 | 2026-11-23 | @liuyong2000139 | 2.9d | 3.9d | 🔴 响应超24h |
| [#349](https://atomgit.com/openUBMC/website/issues/349) [任务]: 发布新闻《从带外管理到开源共建：openUBMC 走进华南高校》 | 已闭环 | 2026-11-20 | 2026-11-23 | @liuyong2000139 | 2.9d | 3.2d | 🔴 响应超24h |
| [#350](https://atomgit.com/openUBMC/website/issues/350) [任务]: 为新闻内容页新增和更换卡片封面 | 已闭环 | 2026-11-20 | 2026-11-23 | @liuyong2000139 | 2.8d | 3.8d | 🔴 响应超24h |
| [#351](https://atomgit.com/openUBMC/website/issues/351) [任务]: 将OpenUBMC替换为openUBMC | 已闭环 | 2026-11-23 | 2026-11-23 | @liuyong2000139 | 0.0h | 1.5h | ✅ |
| [#353](https://atomgit.com/openUBMC/website/issues/353) [任务]: openUBMC守护 | 已闭环 | 2026-11-24 | —（未响应） | — | — | 1.6h | ✅ |
| [#354](https://atomgit.com/openUBMC/website/issues/354) [任务]: 发布博客《从固件留存到版本对齐：openUBMC 备件更换升级方案》+封面修改+文章分类转移 | 已闭环 | 2026-11-24 | —（未响应） | — | — | 5.0h | ✅ |
| [#355](https://atomgit.com/openUBMC/website/issues/355) [任务]: 页脚模板落地 | 已闭环 | 2026-11-26 | 2026-11-26 | @liuyong2000139 | 0.6h | 2.4h | ✅ |
| [#356](https://atomgit.com/openUBMC/website/issues/356) [任务]: 升级opendesignplus版本 | 已闭环 | 2026-11-26 | —（未响应） | — | — | 0.4h | ✅ |
| [#357](https://atomgit.com/openUBMC/website/issues/357) [任务]: 兼容性列表 | 已闭环 | 2026-11-26 | 2026-11-27 | @liuyong2000139 | 13.8h | 3.9d | ✅ |
| [#360](https://atomgit.com/openUBMC/website/issues/360) [任务]: 发布新闻《探秘服务器带外管理：openUBMC 走进华北高校》 | 已闭环 | 2026-11-27 | —（未响应） | — | — | 0.8h | ✅ |
| [#361](https://atomgit.com/openUBMC/website/issues/361) [任务]: 25.12 LTS SP4版本发布 | 已闭环 | 2026-11-30 | 2026-11-30 | @liuyong2000139 | 2.7h | 3.1d | ✅ |
| [#363](https://atomgit.com/openUBMC/website/issues/363) [任务]: 用户案例上新-昆仑技术 | 已闭环 | 2026-11-30 | 2026-11-30 | @liuyong2000139 | 0.0h | 0.2h | ✅ |
| [#364](https://atomgit.com/openUBMC/website/issues/364) [任务]:兼容性列表路径调整->去掉/list | 已闭环 | 2026-12-01 | 2026-12-01 | @liuyong2000139 | 0.3h | 0.5h | ✅ |
| [#365](https://atomgit.com/openUBMC/website/issues/365) [任务]: 用户案例上新-宝德计算机基于openUBMC构建BMC端侧AI助手 | 已闭环 | 2026-12-01 | —（未响应） | — | — | 0.3h | ✅ |
| [#368](https://atomgit.com/openUBMC/website/issues/368) [任务]: 用户案例更新-宝德 打造3D可视化服务器管理界面 | 已闭环 | 2026-12-03 | —（未响应） | — | — | 0.6h | ✅ |
| [#370](https://atomgit.com/openUBMC/website/issues/370) CVE-2026-144407 | 已闭环 | 2026-12-07 | 2026-12-07 | @liuyong2000139 | 13.5h | 41.9h | ✅ |
| [#371](https://atomgit.com/openUBMC/website/issues/371) CVE-2026-144408 | 已闭环 | 2026-12-07 | 2026-12-07 | @liuyong2000139 | 13.5h | 41.9h | ✅ |
| [#372](https://atomgit.com/openUBMC/website/issues/372) CVE-2026-144406 | 已闭环 | 2026-12-07 | 2026-12-07 | @liuyong2000139 | 13.5h | 41.9h | ✅ |
| [#373](https://atomgit.com/openUBMC/website/issues/373) [任务]: 发布新闻《openUBMC 25.12 LTS SP4 版本正式发布》 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 22.9h | ✅ |
| [#374](https://atomgit.com/openUBMC/website/issues/374) [任务]: summit 2026 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 3.1h | ✅ |
| [#375](https://atomgit.com/openUBMC/website/issues/375) [任务]: 新增活动《2026 openUBMC 开源年会邀请函》 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 22.0h | ✅ |
| [#377](https://atomgit.com/openUBMC/website/issues/377) [任务]:运营可自助修改 | 已闭环 | 2026-12-08 | —（未响应） | — | — | 3.1d | ✅ |
| [#378](https://atomgit.com/openUBMC/website/issues/378) [任务]: 修复搜索建议被OTab遮挡的问题 | 已闭环 | 2026-12-08 | —（未响应） | — | — | 2.1d | ✅ |
| [#379](https://atomgit.com/openUBMC/website/issues/379) [任务]: 课程合集-合肥meetup、深圳meetup | 已闭环 | 2026-12-08 | —（未响应） | — | — | 2.3h | ✅ |
| [#381](https://atomgit.com/openUBMC/website/issues/381) [任务]: 2026.11文档更新banner&新闻 | 已闭环 | 2026-12-10 | —（未响应） | — | — | 1.0h | ✅ |
| [#382](https://atomgit.com/openUBMC/website/issues/382) [任务]:调整首页楼层间距 | 已闭环 | 2026-12-10 | —（未响应） | — | — | 0.2h | ✅ |
| [#383](https://atomgit.com/openUBMC/website/issues/383) [任务]:增加构建内存 | 已闭环 | 2026-12-10 | —（未响应） | — | — | 0.3h | ✅ |
| [#384](https://atomgit.com/openUBMC/website/issues/384) [任务]:  硬件适配banner | 已闭环 | 2026-12-11 | —（未响应） | — | — | 0.4h | ✅ |
| [#386](https://atomgit.com/openUBMC/website/issues/386) [任务]: 优化运营可自助openubmc 提交门禁逻辑 | 已闭环 | 2026-12-11 | —（未响应） | — | — | 2.7d | ✅ |
| [#387](https://atomgit.com/openUBMC/website/issues/387) [任务]: 添加运营可自助工具审核人员名单 | 已闭环 | 2026-12-14 | —（未响应） | — | — | 2.4h | ✅ |
| [#388](https://atomgit.com/openUBMC/website/issues/388) [任务]: summit图片更换（开发 -> 开放） | 已闭环 | 2026-12-14 | —（未响应） | — | — | 0.3h | ✅ |
| [#390](https://atomgit.com/openUBMC/website/issues/390) [任务]:白皮书导航更新 | 已闭环 | 2026-12-15 | —（未响应） | — | — | 9.0h | ✅ |
| [#391](https://atomgit.com/openUBMC/website/issues/391) [任务]: 升级运营可自助插件依赖版本 | 已闭环 | 2026-12-15 | —（未响应） | — | — | 0.1h | ✅ |
| [#392](https://atomgit.com/openUBMC/website/issues/392) [任务]: 发布新闻《openUBMC 社区 2026 年 11 月运作报告》 | 已闭环 | 2026-12-16 | —（未响应） | — | — | 42.2h | ✅ |
| [#393](https://atomgit.com/openUBMC/website/issues/393) [任务]: 发布新闻《开放自接入，让创新直达用户｜2026 openUBMC 开源年会亮点抢先看》 | 已闭环 | 2026-12-16 | —（未响应） | — | — | 42.0h | ✅ |
| [#394](https://atomgit.com/openUBMC/website/issues/394) [任务]: 回退博客页面的3种轮播封面 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 43.9h | ✅ |
| [#395](https://atomgit.com/openUBMC/website/issues/395) [任务]: fix: 修复在线编辑工具显示异常 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 0.7h | ✅ |
| [#396](https://atomgit.com/openUBMC/website/issues/396) [任务]: 模板落地 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 2.2h | ✅ |
| [#397](https://atomgit.com/openUBMC/website/issues/397) [任务]: fix: 升级运营可自助插件版本依赖 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 21.4h | ✅ |
| [#399](https://atomgit.com/openUBMC/website/issues/399) [任务]: 补充yaml注释 | 已闭环 | 2026-12-18 | —（未响应） | — | — | 0.4h | ✅ |
| [#402](https://atomgit.com/openUBMC/website/issues/402) [任务]: 修复遗留样式问题 | 已闭环 | 2026-12-19 | —（未响应） | — | — | 1.3h | ✅ |
| [#403](https://atomgit.com/openUBMC/website/issues/403) [任务]: 补充yaml字段注释 | 已闭环 | 2026-12-21 | —（未响应） | — | — | 7.0d | 🔴 闭环超120h |
| [#404](https://atomgit.com/openUBMC/website/issues/404) [任务]: 新增百敖openUBMC 26.06商业发行版 | 已闭环 | 2026-12-21 | —（未响应） | — | — | 6.6d | 🔴 闭环超120h |
| [#405](https://atomgit.com/openUBMC/website/issues/405) [任务]: 新增学习课程视频 | 已闭环 | 2026-12-21 | —（未响应） | — | — | 6.6d | 🔴 闭环超120h |
| [#406](https://atomgit.com/openUBMC/website/issues/406) [任务]: 发布多芯片博客及年会新闻3篇 | 已闭环 | 2026-12-22 | —（未响应） | — | — | 10.0h | ✅ |
| [#407](https://atomgit.com/openUBMC/website/issues/407) [任务]: 版本说明页面，版本选择 下拉框 中的版本号要和我们下载页面的版本号保持一致，比如openUBMC 25.12应该改成openUBMC 25.12 LTS，请统一排查。 | 已闭环 | 2026-12-22 | 2026-12-28 | @liuyong2000139 | 5.8d | 5.8d | 🔴 响应超24h；闭环超120h |
| [#408](https://atomgit.com/openUBMC/website/issues/408) 课程中心列表增加分类筛选，详情页展示分类文案 | 已闭环 | 2026-12-22 | —（未响应） | — | — | 5.6d | 🔴 闭环超120h |
| [#409](https://atomgit.com/openUBMC/website/issues/409) [任务]: 发布新闻《从独立适配到产业协同：华鲲振宇携手 openUBMC 加速智算上层创新》 | 已闭环 | 2026-12-23 | —（未响应） | — | — | 24.6h | ✅ |
| [#410](https://atomgit.com/openUBMC/website/issues/410) [任务]: 完善 2026 openUBMC 开源年会活动页完整议程 | 已闭环 | 2026-12-23 | —（未响应） | — | — | 22.6h | ✅ |
| [#412](https://atomgit.com/openUBMC/website/issues/412) [任务] 2026 openUBMC 开源年会页（summit2026）直播/议程/嘉宾更新 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 8.5h | ✅ |
| [#413](https://atomgit.com/openUBMC/website/issues/413) [任务]: 兼容性页「支持版本」文案改为「协议版本」 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 2.9h | ✅ |
| [#414](https://atomgit.com/openUBMC/website/issues/414) [任务]: 兼容性页部件列表新增「支持版本」列（firstSupportedVersion） | 已闭环 | 2026-12-24 | —（未响应） | — | — | 3.8d | ✅ |
| [#415](https://atomgit.com/openUBMC/website/issues/415) [任务]: 发布新闻《开放自接入，让创新直达用户｜2026 openUBMC 开源年会成功举办》等 2 篇 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 45.2h | ✅ |
| [#417](https://atomgit.com/openUBMC/website/issues/417) 白皮书拆分：管理系统技术白皮书改回原名，openUBMC 26.12 LTS 白皮书上架 | 已闭环 | 2026-12-25 | —（未响应） | — | — | 2.7d | ✅ |
| [#421](https://atomgit.com/openUBMC/website/issues/421) [任务]: 发布新闻《服务器管理南向接口规范落地，首批 11 家部件厂商通过 openUBMC 社区南向部件自适配测评》等 2 篇 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 2.3d | ✅ |
| [#425](https://atomgit.com/openUBMC/website/issues/425) [任务]:年报入口 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 24.5h | ✅ |
| [#427](https://atomgit.com/openUBMC/website/issues/427) 发布新闻《openUBMC 2026 年度贡献报告上线》 | 已闭环 | 2026-12-31 | —（未响应） | — | — | 0.4h | ✅ |

### openUBMC 文档（openUBMC/docs-website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 1 条 issue 已按关键词划归他人（🔄→ 责任人），不计入本仓责任人指标

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#28](https://atomgit.com/openUBMC/docs-website/issues/28) [GEO TDK Duplicate] openUBMC 文档（openUBMC-docs）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 未关闭 | 2026-11-02 | —（未响应） | — | — | 开启 61.0d | 🔴 超24h未响应；超120h未闭环 |
| [#33](https://atomgit.com/openUBMC/docs-website/issues/33) 技能载体统一到 .agents/skills 并登记 skills-lock.json | 未关闭 | 2026-12-03 | —（未响应） | — | — | 开启 30.4d | 🔴 超24h未响应；超120h未闭环 |
| [#34](https://atomgit.com/openUBMC/docs-website/issues/34) 测试面整改：恢复无法运行的测试文件，补测试规范与自检用例 | 未关闭 | 2026-12-03 | —（未响应） | — | — | 开启 30.3d | 🔴 超24h未响应；超120h未闭环 |
| [#35](https://atomgit.com/openUBMC/docs-website/issues/35) CVE-2026-144406 | 未关闭 | 2026-12-07 | 2026-12-07 | @liuyong2000139 | 13.6h | 开启 26.7d | 🔴 超120h未闭环 |
| [#36](https://atomgit.com/openUBMC/docs-website/issues/36) CVE-2026-144408 | 未关闭 | 2026-12-07 | 2026-12-07 | @liuyong2000139 | 13.6h | 开启 26.7d | 🔴 超120h未闭环 |
| [#37](https://atomgit.com/openUBMC/docs-website/issues/37) CVE-2026-144407 | 未关闭 | 2026-12-07 | 2026-12-07 | @liuyong2000139 | 13.6h | 开启 26.7d | 🔴 超120h未闭环 |
| [#38](https://atomgit.com/openUBMC/docs-website/issues/38) CVE-2026-144409 | 未关闭 | 2026-12-07 | 2026-12-07 | @liuyong2000139 | 13.6h | 开启 26.7d | 🔴 超120h未闭环 |
| [#39](https://atomgit.com/openUBMC/docs-website/issues/39) [任务]: 修复md渲染内容重复的问题 | 未关闭 | 2026-12-08 | —（未响应） | — | — | 开启 25.4d | 🔴 超24h未响应；超120h未闭环 |
| [#40](https://atomgit.com/openUBMC/docs-website/issues/40) [任务]:文档中心，分版本下拉框中，在研版本修改为 latest (DEV) | 未关闭 | 2026-12-23 | —（未响应） | — | — | 开启 10.2d | 🔴 超24h未响应；超120h未闭环 |
| [#41](https://atomgit.com/openUBMC/docs-website/issues/41) CVE-2026-139876 | 未关闭 | 2026-12-24 | 2026-12-30 | @liuyong2000139 | 6.3d | 开启 9.7d | 🔴 响应超24h；超120h未闭环 |
| [#42](https://atomgit.com/openUBMC/docs-website/issues/42) CVE-2026-144616 | 未关闭 | 2026-12-25 | 2026-12-30 | @liuyong2000139 | 5.3d | 开启 8.7d | 🔴 响应超24h；超120h未闭环 |
| [#43](https://atomgit.com/openUBMC/docs-website/issues/43) [任务]: 修复英文文档站 header 导航 SSG 预渲染为中文的问题 | 未关闭 | 2026-12-26 | —（未响应） | — | — | 开启 7.4d | 🔴 超24h未响应；超120h未闭环 |
| [#45](https://atomgit.com/openUBMC/docs-website/issues/45) [任务]: 适配文档场景化改版英文版 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 3.1d | 🔴 超24h未响应 |
| [#29](https://atomgit.com/openUBMC/docs-website/issues/29) [任务]: openUBMC文档缺少jsonld配置，需补充 | 已闭环 | 2026-11-14 | —（未响应） | — | — | 4.7d | ✅ |
| [#30](https://atomgit.com/openUBMC/docs-website/issues/30) [任务]:页脚模板落地 | 已闭环 | 2026-11-26 | 2026-11-26 | @liuyong2000139 | 0.4h | 4.0h | ✅ |
| [#31](https://atomgit.com/openUBMC/docs-website/issues/31) [任务]: 搜索结果模板落地 | 已闭环 | 2026-11-26 | 2026-11-26 | @liuyong2000139 | 0.4h | 2.3h | ✅ |
| [#32](https://atomgit.com/openUBMC/docs-website/issues/32) [任务]: 修复表格渲染&上下一篇 | 已闭环 | 2026-11-26 | —（未响应） | — | — | 0.3h | ✅ |
| [#44](https://atomgit.com/openUBMC/docs-website/issues/44) [任务]: 修复 markdown 预处理反引号配对错位导致代码块大括号被转义 | 已闭环 | 2026-12-26 | —（未响应） | — | — | 5.3d | 🔴 闭环超120h |

### UnifiedBus 官网（unifiedbus/UnifiedBus-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 2 条 issue 已按关键词划归他人（🔄→ 责任人），不计入本仓责任人指标

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#122](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/122) [GEO TDK Duplicate] UnifiedBus（UnifiedBus）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 未关闭 | 2026-11-02 | —（未响应） | — | — | 开启 61.0d | 🔴 超24h未响应；超120h未闭环 |
| [#128](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/128) [GEO Sitemap] UnifiedBus（UnifiedBus）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） 🔄→张峻玮 | 未关闭 | 2026-11-12 | —（未响应） | — | — | 开启 51.0d | 🔴 超24h未响应；超120h未闭环 |
| [#123](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/123) [需求]: 限制对社区规则制度相关的文件修改 | 已闭环 | 2026-11-03 | 2026-11-03 | @liuyong2000139 | 0.1h | 0.6h | ✅ |
| [#124](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/124) CVE-2026-119200 | 已闭环 | 2026-11-05 | 2026-11-05 | @liuyong2000139 | 6.1h | 2.0d | ✅ |
| [#125](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/125) [任务]: openeuler summit 2026 banner | 已闭环 | 2026-11-05 | 2026-11-05 | @liuyong2000139 | 0.6h | 7.2d | 🔴 闭环超120h |
| [#126](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/126) [任务]: 增加文档站的sitemap地址、llmstxt引用 | 已闭环 | 2026-11-05 | 2026-11-05 | @liuyong2000139 | 0.2h | 21.6h | ✅ |
| [#127](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/127) [任务]: 文档中心 | 已闭环 | 2026-11-12 | 2026-11-12 | @liuyong2000139 | 4.4h | 5.8d | 🔴 闭环超120h |
| [#129](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/129) [任务]:新闻详情页上一篇/下一篇排序口径修复 | 已闭环 | 2026-11-13 | 2026-11-13 | @liuyong2000139 | 0.0h | 3.3d | ✅ |
| [#130](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/130) CVE-2026-128075 | 已闭环 | 2026-11-18 | 2026-11-18 | @liuyong2000139 | 4.5h | 5.1h | ✅ |
| [#131](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/131) CVE-2026-128076 | 已闭环 | 2026-11-18 | 2026-11-18 | @liuyong2000139 | 4.5h | 5.1h | ✅ |
| [#133](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/133) CVE-2026-128074 | 已闭环 | 2026-11-18 | 2026-11-18 | @liuyong2000139 | 4.5h | 5.1h | ✅ |
| [#132](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/132) CVE-2026-128071 | 已闭环 | 2026-11-18 | 2026-11-18 | @liuyong2000139 | 4.5h | 5.1h | ✅ |
| [#134](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/134) [任务]: 修改文档站llms.txt的链接路径 | 已闭环 | 2026-11-19 | 2026-11-19 | @liuyong2000139 | 1.9h | 2.5h | ✅ |
| [#135](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/135) [任务]: 移除主题配置 | 已闭环 | 2026-11-24 | 2026-11-24 | @liuyong2000139 | 6.6h | 6.8h | ✅ |
| [#136](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/136) [任务]: 预渲染 llms.txt 引用的 /raw markdown 并容错空 description | 已闭环 | 2026-11-24 | —（未响应） | — | — | 4.2h | ✅ |
| [#137](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/137) [任务]: 优化导航数据处理 | 已闭环 | 2026-11-26 | —（未响应） | — | — | 0.4h | ✅ |
| [#138](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/138) 技能载体统一到 .agents/skills 并登记 skills-lock.json | 已闭环 | 2026-12-03 | —（未响应） | — | — | 6.0d | 🔴 闭环超120h |
| [#139](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/139) CVE-2026-144407 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 23.9h | ✅ |
| [#140](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/140) CVE-2026-144408 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 23.9h | ✅ |
| [#141](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/141) CVE-2026-144406 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 23.9h | ✅ |
| [#142](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/142) [任务]: 更新隐私声明 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 0.1h | ✅ |
| [#143](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/143) CVE-2026-140097 | 已闭环 | 2026-12-18 | —（未响应） | — | — | 7.5d | 🔴 闭环超120h |
| [#144](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/144) CVE-2026-139876 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 36.9h | ✅ |
| [#145](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/145) CVE-2026-144616 | 已闭环 | 2026-12-25 | —（未响应） | — | — | 12.9h | ✅ |
| [#146](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/146) 升级 axios 至 1.22.0、vite 至 7.3.8/8.3.7 修复依赖安全漏洞 | 已闭环 | 2026-12-25 | —（未响应） | — | — | 0.7h | ✅ |
| [#147](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/147) [任务]: 首页新增2026灵衢互联技术与应用挑战赛banner | 已闭环 | 2026-12-26 | —（未响应） | — | — | 2.1d | ✅ |
| [#148](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/148) [任务]: 滑块验证码校验方式调整 | 已闭环 | 2026-12-31 | —（未响应） | — | — | 0.8h | ✅ |
| [#149](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/149) [任务]: 升级传递依赖 js-yaml 4.3.2 → 4.3.3 | 已闭环 | 2026-12-31 | 2026-12-31 | @liuyong2000139 | 0.2h | 0.6h | ✅ |
| [#150](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/150) [任务]: icsl同步main分支代码 | 已闭环 | 2026-12-31 | —（未响应） | — | — | 0.2h | ✅ |
| [#151](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/151) [任务]: 新增两本文档 | 已闭环 | 2026-12-31 | —（未响应） | — | — | 8.1h | ✅ |

### UnifiedBus 资源（unifiedbus/resources · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#7](https://atomgit.com/unifiedbus/resources/issues/7) [任务]: openeuler summit 2026 md | 已闭环 | 2026-11-12 | 2026-11-12 | @liuyong2000139 | 3.5h | 3.7h | ✅ |
| [#8](https://atomgit.com/unifiedbus/resources/issues/8) 技能载体统一到 .agents/skills 并登记 skills-lock.json | 已闭环 | 2026-12-03 | —（未响应） | — | — | 6.0d | 🔴 闭环超120h |

### 基础设施服务 CLA服务（opensourceways/app-cla-webui · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#108](https://github.com/opensourceways/app-cla-webui/issues/108) [任务]: 签署企业导出 | 已闭环 | 2026-11-10 | —（未响应） | — | — | 0.3h | ✅ |
| [#109](https://github.com/opensourceways/app-cla-webui/issues/109) [任务]: 优化员工和个人签署跳转逻辑 | 已闭环 | 2026-11-10 | —（未响应） | — | — | 0.3h | ✅ |
| [#112](https://github.com/opensourceways/app-cla-webui/issues/112) [安全整改] app-cla-webui — 已确认漏洞 1 条（致命0/高危0） | 已闭环 | 2026-11-12 | 2026-11-12 | @liuy2000139 | 3.3h | 17.6h | ✅ |
| [#117](https://github.com/opensourceways/app-cla-webui/issues/117) CVE-2026-144408 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 7.4h | ✅ |
| [#116](https://github.com/opensourceways/app-cla-webui/issues/116) CVE-2026-144407 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 7.4h | ✅ |
| [#118](https://github.com/opensourceways/app-cla-webui/issues/118) CVE-2026-144406 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 7.4h | ✅ |
| [#121](https://github.com/opensourceways/app-cla-webui/issues/121) [任务]: CLA优化需求 | 已闭环 | 2026-12-19 | —（未响应） | — | — | 9.1d | 🔴 闭环超120h |
| [#126](https://github.com/opensourceways/app-cla-webui/issues/126) CVE-2026-139876 | 已闭环 | 2026-12-23 | —（未响应） | — | — | 4.6d | ✅ |
| [#127](https://github.com/opensourceways/app-cla-webui/issues/127) CVE-2026-144616 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 3.6d | ✅ |

## 吴培聪

> 平台账号：GitHub [@piecong](https://github.com/piecong) · AtomGit [@piecong](https://atomgit.com/piecong)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

### HiFloat 官网（hifloat/hifloat-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 3 条 issue 已按关键词划归他人（🔄→ 责任人），不计入本仓责任人指标

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#56](https://atomgit.com/hifloat/hifloat-portal/issues/56) feat: [任务]:卡片样式修改 | 未关闭 | 2026-11-02 | 2026-11-02 | @piecong | 0.1h | 开启 61.4d | 🔴 超120h未闭环 |
| [#57](https://atomgit.com/hifloat/hifloat-portal/issues/57) feat: [任务]:下拉列表样式修改 | 未关闭 | 2026-11-02 | 2026-11-02 | @piecong | 0.2h | 开启 61.3d | 🔴 超120h未闭环 |
| [#58](https://atomgit.com/hifloat/hifloat-portal/issues/58) feat: [任务]:下拉弹框暗色模式颜色不正确 | 未关闭 | 2026-11-02 | 2026-11-02 | @piecong | 0.0h | 开启 61.2d | 🔴 超120h未闭环 |
| [#59](https://atomgit.com/hifloat/hifloat-portal/issues/59) [GEO TDK Duplicate] HiFloat（HiFloat）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 未关闭 | 2026-11-02 | —（未响应） | — | — | 开启 61.0d | 🔴 超24h未响应；超120h未闭环 |
| [#69](https://atomgit.com/hifloat/hifloat-portal/issues/69) [GEO Incremental JSON-LD] HiFloat（HiFloat）：1 个增量页面存在 JSON-LD 硬性错误 🔄→张峻玮 | 未关闭 | 2026-12-13 | —（未响应） | — | — | 开启 20.5d | 🔴 超24h未响应；超120h未闭环 |
| [#71](https://atomgit.com/hifloat/hifloat-portal/issues/71) [GEO Incremental TDK] HiFloat（HiFloat）：2 个增量页面存在 title/description 缺失 🔄→张峻玮 | 未关闭 | 2026-12-22 | —（未响应） | — | — | 开启 11.8d | 🔴 超24h未响应；超120h未闭环 |
| [#72](https://atomgit.com/hifloat/hifloat-portal/issues/72) 【任务】新增社区成员展示 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 4.0d | 🔴 超24h未响应 |
| [#73](https://atomgit.com/hifloat/hifloat-portal/issues/73) 【任务】社区活动展示优化 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 4.0d | 🔴 超24h未响应 |
| [#76](https://atomgit.com/hifloat/hifloat-portal/issues/76) 首页「技术博客」改版为三张横排图文卡片并与「技术直播」对齐（验证自动化交付链路） | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 3.1d | 🔴 超24h未响应 |
| [#78](https://atomgit.com/hifloat/hifloat-portal/issues/78) 首页首屏 Hero 区域排版优化（验证自动化交付链路） | 未关闭 | 2026-12-31 | —（未响应） | — | — | 开启 2.1d | 🔴 超24h未响应 |
| [#55](https://atomgit.com/hifloat/hifloat-portal/issues/55) 【测试载体】页脚版权行补充组织名（zh/en 双语同步） | 已闭环 | 2026-11-02 | —（未响应） | — | — | 43.4d | 🔴 闭环超120h |
| [#60](https://atomgit.com/hifloat/hifloat-portal/issues/60) feat: [任务]:调整标题顺序 | 已闭环 | 2026-11-03 | 2026-11-03 | @piecong | 0.0h | 2.2h | ✅ |
| [#61](https://atomgit.com/hifloat/hifloat-portal/issues/61) 页脚相关链接分组优化（标题国际化 + 新增开源仓库入口）——组织 fork 交接链路验证轮 | 已闭环 | 2026-11-03 | —（未响应） | — | — | 42.0d | 🔴 闭环超120h |
| [#62](https://atomgit.com/hifloat/hifloat-portal/issues/62) [smoke] README 顶部加注释（implement 冒烟） | 已闭环 | 2026-11-25 | —（未响应） | — | — | 12.6h | ✅ |
| [#63](https://atomgit.com/hifloat/hifloat-portal/issues/63) [smoke] 首页「本周热门」栏目需求梳理（requirement 冒烟） | 已闭环 | 2026-11-25 | —（未响应） | — | — | 12.6h | ✅ |
| [#64](https://atomgit.com/hifloat/hifloat-portal/issues/64) [smoke] 登录页极简 DEMO（ux-design 冒烟） | 已闭环 | 2026-11-25 | —（未响应） | — | — | 12.6h | ✅ |
| [#65](https://atomgit.com/hifloat/hifloat-portal/issues/65) [smoke] 检视 PR #256（delivery-review 冒烟） | 已闭环 | 2026-11-25 | —（未响应） | — | — | 12.6h | ✅ |
| [#66](https://atomgit.com/hifloat/hifloat-portal/issues/66) [smoke] 门户首页概念 DEMO（ux-design 收尾轮） | 已闭环 | 2026-11-26 | —（未响应） | — | — | 19.2d | 🔴 闭环超120h |
| [#67](https://atomgit.com/hifloat/hifloat-portal/issues/67) [任务]: 页脚相关链接分组优化（标题国际化 + 新增开源仓库入口） | 已闭环 | 2026-12-07 | —（未响应） | — | — | 8.0d | 🔴 闭环超120h |
| [#68](https://atomgit.com/hifloat/hifloat-portal/issues/68) 页脚「关于我们」分组新增团队博客入口（验证自动化交付链路） | 已闭环 | 2026-12-07 | —（未响应） | — | — | 8.0d | 🔴 闭环超120h |
| [#70](https://atomgit.com/hifloat/hifloat-portal/issues/70) 页脚「关于我们」分组新增「加入我们」入口（验证自动化交付链路） | 已闭环 | 2026-12-14 | —（未响应） | — | — | 22.6h | ✅ |

### HiFloat 资源（hifloat/resources · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#9](https://atomgit.com/hifloat/resources/issues/9) 删除和回退这个提交的修改 | 未关闭 | 2026-11-03 | 2026-11-03 | @piecong | 0.0h | 开启 60.0d | 🔴 超120h未闭环 |
| [#10](https://atomgit.com/hifloat/resources/issues/10) 解决合并冲突 | 已闭环 | 2026-11-04 | 2026-11-04 | @piecong | 0.0h | 2.2h | ✅ |
| [#11](https://atomgit.com/hifloat/resources/issues/11) 文档格式显示异常修改 | 已闭环 | 2026-11-04 | 2026-11-04 | @piecong | 0.0h | 14.5h | ✅ |

### HiFloat 文档（hifloat/docs-website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#20](https://atomgit.com/hifloat/docs-website/issues/20) [任务]:修改markdown文章内容显示异常 | 已闭环 | 2026-11-02 | 2026-11-02 | @piecong | 0.0h | 12.7h | ✅ |
| [#21](https://atomgit.com/hifloat/docs-website/issues/21) （GEO）JSON-LD 构建时注入与 description 自动补全 | 已闭环 | 2026-11-26 | —（未响应） | — | — | 0.6h | ✅ |

## 张峻玮

> 平台账号：GitHub [@zjwmiao](https://github.com/zjwmiao) · AtomGit [@jwzmiao](https://atomgit.com/jwzmiao)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

### openEuler 消息中心（opensourceways/message-manager-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#154](https://github.com/opensourceways/message-manager-website/issues/154) [任务]: 基金会更名、更换logo | 未关闭 | 2026-12-04 | —（未响应） | — | — | 开启 29.2d | 🔴 超24h未响应；超120h未闭环 |
| [#150](https://github.com/opensourceways/message-manager-website/issues/150) [安全整改] message-manager-website（黄世俊）— 已确认漏洞 1 条（致命0/高危0/中危1） | 已闭环 | 2026-11-12 | —（未响应） | — | — | 11.7d | 🔴 闭环超120h |
| [#151](https://github.com/opensourceways/message-manager-website/issues/151) [任务]: 修复axios cve | 已闭环 | 2026-11-19 | —（未响应） | — | — | 14.8d | 🔴 闭环超120h |
| [#157](https://github.com/opensourceways/message-manager-website/issues/157) CVE-2026-144407 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 4.1d | ✅ |
| [#158](https://github.com/opensourceways/message-manager-website/issues/158) CVE-2026-144408 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 14.0d | 🔴 闭环超120h |
| [#159](https://github.com/opensourceways/message-manager-website/issues/159) CVE-2026-144406 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 3.0d | ✅ |
| [#160](https://github.com/opensourceways/message-manager-website/issues/160) CVE-2026-139876 | 已闭环 | 2026-12-23 | —（未响应） | — | — | 7.0d | 🔴 闭环超120h |
| [#161](https://github.com/opensourceways/message-manager-website/issues/161) CVE-2026-144616 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 6.0d | 🔴 闭环超120h |

### openEuler 贡献看板（openeuler/opendesign-datastat · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#9](https://atomgit.com/openeuler/opendesign-datastat/issues/9) 修复 vue-i18n cve | 已闭环 | 2026-11-03 | —（未响应） | — | — | 17.3d | 🔴 闭环超120h |
| [#10](https://atomgit.com/openeuler/opendesign-datastat/issues/10) 基金会更名、更换logo | 已闭环 | 2026-12-04 | —（未响应） | — | — | 2.7h | ✅ |
| [#11](https://atomgit.com/openeuler/opendesign-datastat/issues/11) 升级axios、vue-i18n，修复CVE漏洞 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 7.0d | 🔴 闭环超120h |

### openGauss 官网（opengauss/website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 4 条 issue 已按关键词划归他人（🔄→ 责任人），不计入本仓责任人指标

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#464](https://atomgit.com/opengauss/website/issues/464) [GEO Link Check] openGauss 官网（openGauss-portal）：发现 111 个失效链接 🔄→张峻玮 | 未关闭 | 2026-11-03 | —（未响应） | — | — | 开启 60.8d | 🔴 超24h未响应；超120h未闭环 |
| [#477](https://atomgit.com/opengauss/website/issues/477) [GEO TDK Duplicate] openGauss 官网（openGauss-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 未关闭 | 2026-11-20 | —（未响应） | — | — | 开启 43.2d | 🔴 超24h未响应；超120h未闭环 |
| [#495](https://atomgit.com/opengauss/website/issues/495) [任务]: 修复测试基建并统一 agent 技能载体 | 未关闭 | 2026-12-08 | —（未响应） | — | — | 开启 25.2d | 🔴 超24h未响应；超120h未闭环 |
| [#501](https://atomgit.com/opengauss/website/issues/501) [任务]:新增官网元旦节日banner图 | 未关闭 | 2026-12-09 | —（未响应） | — | — | 开启 24.4d | 🔴 超24h未响应；超120h未闭环 |
| [#510](https://atomgit.com/opengauss/website/issues/510) [任务]:社区用户案例页面组件升级&补充新的用户案例 | 未关闭 | 2026-12-10 | —（未响应） | — | — | 开启 23.1d | 🔴 超24h未响应；超120h未闭环 |
| [#520](https://atomgit.com/opengauss/website/issues/520) [GEO Incremental TDK] openGauss 官网（openGauss-portal）：10 个增量页面存在 title/description 缺失 🔄→张峻玮 | 未关闭 | 2026-12-16 | —（未响应） | — | — | 开启 17.4d | 🔴 超24h未响应；超120h未闭环 |
| [#526](https://atomgit.com/opengauss/website/issues/526) [任务]:修复审阅模式不能正常显示图片 | 未关闭 | 2026-12-18 | —（未响应） | — | — | 开启 15.2d | 🔴 超24h未响应；超120h未闭环 |
| [#528](https://atomgit.com/opengauss/website/issues/528) [任务]: 更新6和7版本生命周期到4年 | 未关闭 | 2026-12-22 | —（未响应） | — | — | 开启 11.2d | 🔴 超24h未响应；超120h未闭环 |
| [#461](https://atomgit.com/opengauss/website/issues/461) [任务]: 更新发行版认证列表 | 已闭环 | 2026-11-02 | —（未响应） | — | — | 1.0h | ✅ |
| [#462](https://atomgit.com/opengauss/website/issues/462) [GEO TDK Duplicate] openGauss 官网（openGauss-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 已闭环 | 2026-11-02 | —（未响应） | — | — | 15.7d | 🔴 闭环超120h |
| [#463](https://atomgit.com/opengauss/website/issues/463) [任务]: 替换栅格系统变量 | 已闭环 | 2026-11-02 | 2026-11-02 | @jwzmiao | 0.0h | 3.0d | ✅ |
| [#465](https://atomgit.com/opengauss/website/issues/465) [任务]:新闻博客页面padv端保持卡片里的图片和封面是上下布局 | 已闭环 | 2026-11-03 | —（未响应） | — | — | 23.1h | ✅ |
| [#466](https://atomgit.com/opengauss/website/issues/466) [任务]: 更新首页文案 | 已闭环 | 2026-11-03 | 2026-11-03 | @jwzmiao | 0.0h | 23.6h | ✅ |
| [#467](https://atomgit.com/opengauss/website/issues/467) [任务]:限制对社区规则制度相关的文件修改 | 已闭环 | 2026-11-04 | —（未响应） | — | — | 21.6h | ✅ |
| [#468](https://atomgit.com/opengauss/website/issues/468) [任务]: 贡献攻略页面升级 | 已闭环 | 2026-11-05 | —（未响应） | — | — | 2.9h | ✅ |
| [#469](https://atomgit.com/opengauss/website/issues/469) [任务]: sig 详情页数据不正确 | 已闭环 | 2026-11-09 | —（未响应） | — | — | 1.6h | ✅ |
| [#470](https://atomgit.com/opengauss/website/issues/470) [任务]: 修改中英文 seo 元数据内的描述以符合首页文案 | 已闭环 | 2026-11-09 | —（未响应） | — | — | 1.0h | ✅ |
| [#471](https://atomgit.com/opengauss/website/issues/471) [任务]: 修复导航语言切换显示问题、开发者日历锚点 | 已闭环 | 2026-11-09 | —（未响应） | — | — | 22.6h | ✅ |
| [#472](https://atomgit.com/opengauss/website/issues/472) [任务]: 修复全版本下载页面停维标记不正确 | 已闭环 | 2026-11-10 | —（未响应） | — | — | 5.0h | ✅ |
| [#473](https://atomgit.com/opengauss/website/issues/473) [缺陷]:博客列表页面在尺寸400-600时看不到卡片背景 | 已闭环 | 2026-11-10 | —（未响应） | — | — | 4.4h | ✅ |
| [#474](https://atomgit.com/opengauss/website/issues/474) [任务]: 修改全站页面title格式、新增自动同步seo/geo相关规范、skill的脚本和规则 | 已闭环 | 2026-11-11 | —（未响应） | — | — | 6.8d | 🔴 闭环超120h |
| [#475](https://atomgit.com/opengauss/website/issues/475) [任务]: 新增3篇新闻博客以及1篇客户案例 | 已闭环 | 2026-11-17 | 2026-11-17 | @jwzmiao | 0.0h | 0.0h | ✅ |
| [#476](https://atomgit.com/opengauss/website/issues/476) [任务]: 修复博客图片错误引用 | 已闭环 | 2026-11-18 | —（未响应） | — | — | 4.1h | ✅ |
| [#478](https://atomgit.com/opengauss/website/issues/478) [任务]: 删除重复的用户案例文章 | 已闭环 | 2026-11-23 | 2026-11-23 | @jwzmiao | 0.0h | 21.1d | 🔴 闭环超120h |
| [#479](https://atomgit.com/opengauss/website/issues/479) [任务]: 新增2026峰会 | 已闭环 | 2026-11-24 | —（未响应） | — | — | 1.9h | ✅ |
| [#480](https://atomgit.com/opengauss/website/issues/480) [任务]: 2026峰会时间、文案修改 | 已闭环 | 2026-11-25 | —（未响应） | — | — | 0.7h | ✅ |
| [#481](https://atomgit.com/opengauss/website/issues/481) [任务]: refactor: 多个页面数据抽取至 .content 目录 | 已闭环 | 2026-11-26 | —（未响应） | — | — | 4.0d | ✅ |
| [#482](https://atomgit.com/opengauss/website/issues/482) [任务]: 修复首页用户案例点击ISV导致渲染失败 | 已闭环 | 2026-11-27 | —（未响应） | — | — | 0.5h | ✅ |
| [#483](https://atomgit.com/opengauss/website/issues/483) [任务]: 补建 10 条纯外链案例的 md 页，恢复重构前案例数据总量 | 已闭环 | 2026-11-27 | —（未响应） | — | — | 0.2h | ✅ |
| [#484](https://atomgit.com/opengauss/website/issues/484) [任务]: 首页用户实践用 officialPath 兜底，消除无详情页案例死链 | 已闭环 | 2026-11-28 | —（未响应） | — | — | 2.1d | ✅ |
| [#485](https://atomgit.com/opengauss/website/issues/485) [任务]: ogmemory页面硬编码数据抽取至 .content/ogmemory yaml | 已闭环 | 2026-12-01 | —（未响应） | — | — | 1.8h | ✅ |
| [#486](https://atomgit.com/opengauss/website/issues/486) [任务]:  修复全局反馈的按钮、评分条样式 | 已闭环 | 2026-12-01 | —（未响应） | — | — | 24.1h | ✅ |
| [#487](https://atomgit.com/opengauss/website/issues/487) [任务]: 首页2026峰会轮播图增加按钮 | 已闭环 | 2026-12-02 | —（未响应） | — | — | 2.9h | ✅ |
| [#488](https://atomgit.com/opengauss/website/issues/488) [任务]: FE Pipeline 门禁流水线引入（审计锚点） | 已闭环 | 2026-12-03 | —（未响应） | — | — | 18.2d | 🔴 闭环超120h |
| [#489](https://atomgit.com/opengauss/website/issues/489) CVE-2026-144292 | 已闭环 | 2026-12-05 | —（未响应） | — | — | 3.0d | ✅ |
| [#490](https://atomgit.com/opengauss/website/issues/490) CVE-2026-140391 | 已闭环 | 2026-12-05 | —（未响应） | — | — | 3.0d | ✅ |
| [#491](https://atomgit.com/opengauss/website/issues/491) CVE-2026-144407 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 23.9h | ✅ |
| [#492](https://atomgit.com/opengauss/website/issues/492) CVE-2026-144408 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 23.9h | ✅ |
| [#493](https://atomgit.com/opengauss/website/issues/493) CVE-2026-144406 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 23.9h | ✅ |
| [#494](https://atomgit.com/opengauss/website/issues/494) [任务]: 峰会 2026 议程与活动嘉宾楼层按设计稿落地 | 已闭环 | 2026-12-07 | —（未响应） | — | — | 0.9h | ✅ |
| [#496](https://atomgit.com/opengauss/website/issues/496) [任务]: 运营可自助修改 | 已闭环 | 2026-12-08 | —（未响应） | — | — | 0.3h | ✅ |
| [#497](https://atomgit.com/opengauss/website/issues/497) [任务]: 构建问题修复 | 已闭环 | 2026-12-08 | —（未响应） | — | — | 0.4h | ✅ |
| [#498](https://atomgit.com/opengauss/website/issues/498) [任务]: 更新峰会议程数据 | 已闭环 | 2026-12-08 | —（未响应） | — | — | 0.4h | ✅ |
| [#499](https://atomgit.com/opengauss/website/issues/499) [任务]: 升级插件依赖 | 已闭环 | 2026-12-09 | —（未响应） | — | — | 0.1h | ✅ |
| [#500](https://atomgit.com/opengauss/website/issues/500) [任务]: 修复编辑模式问题 | 已闭环 | 2026-12-09 | —（未响应） | — | — | 0.0h | ✅ |
| [#502](https://atomgit.com/opengauss/website/issues/502) [任务]: 修复分论坛不能点击 | 已闭环 | 2026-12-09 | —（未响应） | — | — | 0.1h | ✅ |
| [#503](https://atomgit.com/opengauss/website/issues/503) [任务]: 修复峰会日程卡片深色模式视觉问题 | 已闭环 | 2026-12-09 | —（未响应） | — | — | 0.9h | ✅ |
| [#504](https://atomgit.com/opengauss/website/issues/504) [任务]: 峰会共建单位楼层新增支持单位 | 已闭环 | 2026-12-09 | —（未响应） | — | — | 0.3h | ✅ |
| [#505](https://atomgit.com/opengauss/website/issues/505) [任务]: 修复峰会部分视觉检视问题 | 已闭环 | 2026-12-09 | —（未响应） | — | — | 0.3h | ✅ |
| [#506](https://atomgit.com/opengauss/website/issues/506) [任务]: 新增支持单位、修复峰会页面banner深色模式下偏暗 | 已闭环 | 2026-12-09 | —（未响应） | — | — | 1.0h | ✅ |
| [#507](https://atomgit.com/opengauss/website/issues/507) [任务]: 议程卡片背景蒙版缩放与卡片高度解耦、新增峰会嘉宾 | 已闭环 | 2026-12-09 | —（未响应） | — | — | 0.1h | ✅ |
| [#508](https://atomgit.com/opengauss/website/issues/508) [任务]: 补充峰会嘉宾列表 | 已闭环 | 2026-12-10 | —（未响应） | — | — | 1.2h | ✅ |
| [#509](https://atomgit.com/opengauss/website/issues/509) [任务]: 修复峰会会议日程数据格式 | 已闭环 | 2026-12-10 | —（未响应） | — | — | 2.4h | ✅ |
| [#511](https://atomgit.com/opengauss/website/issues/511) [任务]: 修复2026峰会、往年峰会、其他存量页面检视问题 | 已闭环 | 2026-12-11 | —（未响应） | — | — | 0.8h | ✅ |
| [#512](https://atomgit.com/opengauss/website/issues/512) [任务]: 修复 pnpm-lock | 已闭环 | 2026-12-11 | —（未响应） | — | — | 0.2h | ✅ |
| [#513](https://atomgit.com/opengauss/website/issues/513) [任务]: 修复插件提交分支问题 | 已闭环 | 2026-12-15 | —（未响应） | — | — | 0.3h | ✅ |
| [#514](https://atomgit.com/opengauss/website/issues/514) [任务]: 修复提交分支拉取代码问题 | 已闭环 | 2026-12-15 | —（未响应） | — | — | 0.1h | ✅ |
| [#515](https://atomgit.com/opengauss/website/issues/515) [任务]:修复提交分支拉取代码问题 | 已闭环 | 2026-12-15 | —（未响应） | — | — | 0.0h | ✅ |
| [#516](https://atomgit.com/opengauss/website/issues/516) [任务]: 2026峰会直播 | 已闭环 | 2026-12-15 | —（未响应） | — | — | 0.4h | ✅ |
| [#517](https://atomgit.com/opengauss/website/issues/517) [任务]: 隐藏峰会直播未开始时底部白线 | 已闭环 | 2026-12-15 | —（未响应） | — | — | 0.3h | ✅ |
| [#518](https://atomgit.com/opengauss/website/issues/518) [任务]: 视觉检视问题修复 | 已闭环 | 2026-12-15 | —（未响应） | — | — | 0.2h | ✅ |
| [#519](https://atomgit.com/opengauss/website/issues/519) [任务]: 修复构建失败 | 已闭环 | 2026-12-15 | —（未响应） | — | — | 0.3h | ✅ |
| [#521](https://atomgit.com/opengauss/website/issues/521) [任务]: 补充分论坛日程数据 | 已闭环 | 2026-12-16 | —（未响应） | — | — | 17.5h | ✅ |
| [#522](https://atomgit.com/opengauss/website/issues/522) [任务]: 用户案例 + 存量页面视觉问题修复 | 已闭环 | 2026-12-16 | —（未响应） | — | — | 0.3h | ✅ |
| [#523](https://atomgit.com/opengauss/website/issues/523) [任务]: 修复首页动态、用户案例楼层窄屏视觉问题 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 2.6h | ✅ |
| [#524](https://atomgit.com/opengauss/website/issues/524) [任务]: 修复登录态检测时序竞态导致通知页反复跳转登录页 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 1.9h | ✅ |
| [#525](https://atomgit.com/opengauss/website/issues/525) [任务]: 头部字段注释统一为 summit 样式（字段: 说明） | 已闭环 | 2026-12-18 | —（未响应） | — | — | 0.3h | ✅ |
| [#527](https://atomgit.com/opengauss/website/issues/527) [任务]: 批量修复页面视觉问题、重构项目 | 已闭环 | 2026-12-21 | —（未响应） | — | — | 1.9h | ✅ |
| [#529](https://atomgit.com/opengauss/website/issues/529) CVE-2026-139876 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 10.4h | ✅ |
| [#530](https://atomgit.com/opengauss/website/issues/530) [任务]: 构建优化、sitemap优化 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 3.2h | ✅ |
| [#531](https://atomgit.com/opengauss/website/issues/531) [任务]: 下载专区、RAG专区、SIG中心、移动端导航视觉问题修复 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 2.4h | ✅ |
| [#532](https://atomgit.com/opengauss/website/issues/532) [任务]: 将 /zh/internship/ 页面静态数据提取为 .content YAML | 已闭环 | 2026-12-25 | —（未响应） | — | — | 2.5h | ✅ |
| [#533](https://atomgit.com/opengauss/website/issues/533) [任务]: 修复移动端悬浮按钮颜色、距离底部间距不正确问题 | 已闭环 | 2026-12-25 | —（未响应） | — | — | 1.0h | ✅ |
| [#534](https://atomgit.com/opengauss/website/issues/534) [任务]: 移除重复用户案例文档、修复首页用户案例文档分类tab初始选中第二项问题 | 已闭环 | 2026-12-28 | —（未响应） | — | — | 7.3h | ✅ |
| [#535](https://atomgit.com/opengauss/website/issues/535) [任务]: fix: 开源实习页面增加实习步骤内容的数据抽取 | 已闭环 | 2026-12-28 | —（未响应） | — | — | 0.2h | ✅ |
| [#536](https://atomgit.com/opengauss/website/issues/536) [任务]: 移除首页banner26峰会报名按钮；峰会页面报名按钮该精彩回顾 | 已闭环 | 2026-12-28 | —（未响应） | — | — | 2.1h | ✅ |
| [#537](https://atomgit.com/opengauss/website/issues/537) [任务]: <修改30篇新闻> | 已闭环 | 2026-12-28 | 2026-12-31 | @jwzmiao | 2.9d | 2.9d | 🔴 响应超24h |
| [#538](https://atomgit.com/opengauss/website/issues/538) [任务]: 新增2027元旦首页banner | 已闭环 | 2026-12-29 | —（未响应） | — | — | 28.0h | ✅ |
| [#539](https://atomgit.com/opengauss/website/issues/539) [任务]: 窄屏时会初始渲染桌面端header样式 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 0.2h | ✅ |
| [#540](https://atomgit.com/opengauss/website/issues/540) [任务]: 生命周期页面英文版翻译 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 13.1h | ✅ |
| [#541](https://atomgit.com/opengauss/website/issues/541) [任务]: 年报入口 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 2.2h | ✅ |
| [#542](https://atomgit.com/opengauss/website/issues/542) [任务]: 规范同步改从 daily-check-workflow 的 main 分支 specs/ 目录拉取 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 2.5h | ✅ |
| [#543](https://atomgit.com/opengauss/website/issues/543) [任务]: 英文版元旦banner点击跳转年报英文地址 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 0.2h | ✅ |
| [#544](https://atomgit.com/opengauss/website/issues/544) [任务]: 修复隐私声明/cookie等页面背景色不连贯问题 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 0.1h | ✅ |
| [#545](https://atomgit.com/opengauss/website/issues/545) [任务]: 首页2027元旦banner暗色模式降对比度 | 已闭环 | 2026-12-31 | —（未响应） | — | — | 5.2h | ✅ |

### openGauss 博客（opengauss/blog · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### 基础设施服务 对内贡献看板（opensourceways/datastat-manage-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#738](https://github.com/opensourceways/datastat-manage-website/issues/738) CI执行时间说明 P90 与实际取数口径（平均）不符 | 未关闭 | 2026-11-02 | —（未响应） | — | — | 开启 61.0d | 🔴 超24h未响应；超120h未闭环 |
| [#740](https://github.com/opensourceways/datastat-manage-website/issues/740) 蓝区自助诊断页支持 CodeHub（codehub.devcloud.*）链接 | 未关闭 | 2026-11-03 | —（未响应） | — | — | 开启 60.4d | 🔴 超24h未响应；超120h未闭环 |
| [#741](https://github.com/opensourceways/datastat-manage-website/issues/741) 脱敏蓝区诊断页 CodeHub 示例与测试用例（内网地址不入公开仓） | 未关闭 | 2026-11-03 | —（未响应） | — | — | 开启 60.4d | 🔴 超24h未响应；超120h未闭环 |
| [#745](https://github.com/opensourceways/datastat-manage-website/issues/745) 问数历史记录：无法查看完整答案 + 记录可能因 U+0000 报错 | 未关闭 | 2026-11-06 | —（未响应） | — | — | 开启 57.3d | 🔴 超24h未响应；超120h未闭环 |
| [#781](https://github.com/opensourceways/datastat-manage-website/issues/781) 智能问数状态卡问数中：/wren/log 被 WAF 当 SQL 注入拦截（sql_text 明文） | 未关闭 | 2026-12-18 | —（未响应） | — | — | 开启 15.4d | 🔴 超24h未响应；超120h未闭环 |
| [#783](https://github.com/opensourceways/datastat-manage-website/issues/783) ttfhw 4 页路由守卫加 datastatTTFHW_View 权限 | 未关闭 | 2026-12-19 | —（未响应） | — | — | 开启 14.2d | 🔴 超24h未响应；超120h未闭环 |
| [#788](https://github.com/opensourceways/datastat-manage-website/issues/788) CVE-2026-144616 | 未关闭 | 2026-12-24 | —（未响应） | — | — | 开启 8.6d | 🔴 超24h未响应；超120h未闭环 |
| [#754](https://github.com/opensourceways/datastat-manage-website/issues/754) [安全整改] datastat-manage-website — 已确认漏洞 2 条（致命0/高危1/中危1） | 已闭环 | 2026-11-12 | —（未响应） | — | — | 7.9d | 🔴 闭环超120h |

### openEuler 官网（openeuler/openEuler-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 非本责任人名下仓库，仅展示关键词划归 issue（规则：checks/config/issue-routing.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#378](https://atomgit.com/openeuler/openEuler-portal/issues/378) [GEO TDK Duplicate] openEuler 官网（openEuler-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 未关闭 | 2026-11-02 | —（未响应） | — | — | 开启 61.0d | 🔴 超24h未响应；超120h未闭环 |
| [#379](https://atomgit.com/openeuler/openEuler-portal/issues/379) [GEO Link Check] openEuler 官网（openEuler-portal）：发现 638 个失效链接 🔄→张峻玮 | 未关闭 | 2026-11-03 | —（未响应） | — | — | 开启 60.8d | 🔴 超24h未响应；超120h未闭环 |
| [#389](https://atomgit.com/openeuler/openEuler-portal/issues/389) [GEO llms.txt] openEuler 官网（openEuler-portal）：llms.txt 规范问题（1 项） 🔄→张峻玮 | 未关闭 | 2026-11-11 | —（未响应） | — | — | 开启 52.0d | 🔴 超24h未响应；超120h未闭环 |
| [#390](https://atomgit.com/openeuler/openEuler-portal/issues/390) [GEO HTML Semantic] openEuler 官网（openEuler-portal）：抽样页面 HTML 语义化检查发现 20 处规范问题 🔄→张峻玮 | 未关闭 | 2026-11-11 | —（未响应） | — | — | 开启 52.0d | 🔴 超24h未响应；超120h未闭环 |
| [#436](https://atomgit.com/openeuler/openEuler-portal/issues/436) [GEO Incremental TDK] openEuler 官网（openEuler-portal）：6 个增量页面存在 title/description 缺失 🔄→张峻玮 | 未关闭 | 2026-12-31 | —（未响应） | — | — | 开启 44.6h | 🔴 超24h未响应 |
| [#383](https://atomgit.com/openeuler/openEuler-portal/issues/383) [GEO JSON-LD] openEuler 官网（openEuler-portal）：JSON-LD 规范问题（2 类） 🔄→张峻玮 | 已闭环 | 2026-11-09 | 2026-11-20 | @jwzmiao | 10.9d | 10.9d | 🔴 响应超24h；闭环超120h |

### openEuler 文档（openeuler/docs-website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 非本责任人名下仓库，仅展示关键词划归 issue（规则：checks/config/issue-routing.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#85](https://atomgit.com/openeuler/docs-website/issues/85) [GEO Sitemap] openEuler 文档（openEuler-docs）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） 🔄→张峻玮 | 已闭环 | 2026-11-12 | 2026-11-20 | @jwzmiao | 7.8d | 7.8d | 🔴 响应超24h；闭环超120h |

### MindSpore 官网（mindspore/mindspore-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 非本责任人名下仓库，仅展示关键词划归 issue（规则：checks/config/issue-routing.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#317](https://atomgit.com/mindspore/mindspore-portal/issues/317) [GEO Link Check] MindSpore 官网（MindSpore-portal）：发现 962 个失效链接 🔄→张峻玮 | 未关闭 | 2026-11-03 | —（未响应） | — | — | 开启 60.8d | 🔴 超24h未响应；超120h未闭环 |
| [#322](https://atomgit.com/mindspore/mindspore-portal/issues/322) [GEO Sitemap] MindSpore 官网（MindSpore-portal）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） 🔄→张峻玮 | 未关闭 | 2026-11-13 | —（未响应） | — | — | 开启 50.0d | 🔴 超24h未响应；超120h未闭环 |
| [#341](https://atomgit.com/mindspore/mindspore-portal/issues/341) [GEO Incremental TDK] MindSpore 官网（MindSpore-portal）：1 个增量页面存在 title/description 缺失 🔄→张峻玮 | 未关闭 | 2026-12-15 | —（未响应） | — | — | 开启 18.3d | 🔴 超24h未响应；超120h未闭环 |
| [#349](https://atomgit.com/mindspore/mindspore-portal/issues/349) [GEO Incremental JSON-LD] MindSpore 官网（MindSpore-portal）：4 个增量页面存在 JSON-LD 硬性错误 🔄→张峻玮 | 未关闭 | 2026-12-22 | —（未响应） | — | — | 开启 10.9d | 🔴 超24h未响应；超120h未闭环 |
| [#315](https://atomgit.com/mindspore/mindspore-portal/issues/315) [GEO TDK Duplicate] MindSpore 官网（MindSpore-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 已闭环 | 2026-11-02 | —（未响应） | — | — | 16.9d | 🔴 闭环超120h |
| [#327](https://atomgit.com/mindspore/mindspore-portal/issues/327) [GEO TDK Duplicate] MindSpore 官网（MindSpore-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 已闭环 | 2026-11-20 | 2026-11-20 | @jwzmiao | 0.3h | 0.3h | ✅ |

### openUBMC 官网（openUBMC/website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 非本责任人名下仓库，仅展示关键词划归 issue（规则：checks/config/issue-routing.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#330](https://atomgit.com/openUBMC/website/issues/330) [GEO Link Check] openUBMC 官网（openUBMC-portal）：发现 116 个失效链接 🔄→张峻玮 | 未关闭 | 2026-11-03 | —（未响应） | — | — | 开启 60.8d | 🔴 超24h未响应；超120h未闭环 |
| [#358](https://atomgit.com/openUBMC/website/issues/358) [GEO TDK Duplicate] openUBMC 官网（openUBMC-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 未关闭 | 2026-11-27 | —（未响应） | — | — | 开启 36.4d | 🔴 超24h未响应；超120h未闭环 |
| [#400](https://atomgit.com/openUBMC/website/issues/400) [GEO Incremental TDK] openUBMC 官网（openUBMC-portal）：25 个增量页面存在 title/description 缺失 🔄→张峻玮 | 未关闭 | 2026-12-18 | —（未响应） | — | — | 开启 14.9d | 🔴 超24h未响应；超120h未闭环 |
| [#329](https://atomgit.com/openUBMC/website/issues/329) [GEO TDK Duplicate] openUBMC 官网（openUBMC-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 已闭环 | 2026-11-02 | —（未响应） | — | — | 24.0d | 🔴 闭环超120h |

### openUBMC 文档（openUBMC/docs-website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 非本责任人名下仓库，仅展示关键词划归 issue（规则：checks/config/issue-routing.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#28](https://atomgit.com/openUBMC/docs-website/issues/28) [GEO TDK Duplicate] openUBMC 文档（openUBMC-docs）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 未关闭 | 2026-11-02 | —（未响应） | — | — | 开启 61.0d | 🔴 超24h未响应；超120h未闭环 |

### UnifiedBus 官网（unifiedbus/UnifiedBus-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 非本责任人名下仓库，仅展示关键词划归 issue（规则：checks/config/issue-routing.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#122](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/122) [GEO TDK Duplicate] UnifiedBus（UnifiedBus）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 未关闭 | 2026-11-02 | —（未响应） | — | — | 开启 61.0d | 🔴 超24h未响应；超120h未闭环 |
| [#128](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/128) [GEO Sitemap] UnifiedBus（UnifiedBus）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） 🔄→张峻玮 | 未关闭 | 2026-11-12 | —（未响应） | — | — | 开启 51.0d | 🔴 超24h未响应；超120h未闭环 |

### HiFloat 官网（hifloat/hifloat-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 非本责任人名下仓库，仅展示关键词划归 issue（规则：checks/config/issue-routing.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#59](https://atomgit.com/hifloat/hifloat-portal/issues/59) [GEO TDK Duplicate] HiFloat（HiFloat）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 未关闭 | 2026-11-02 | —（未响应） | — | — | 开启 61.0d | 🔴 超24h未响应；超120h未闭环 |
| [#69](https://atomgit.com/hifloat/hifloat-portal/issues/69) [GEO Incremental JSON-LD] HiFloat（HiFloat）：1 个增量页面存在 JSON-LD 硬性错误 🔄→张峻玮 | 未关闭 | 2026-12-13 | —（未响应） | — | — | 开启 20.5d | 🔴 超24h未响应；超120h未闭环 |
| [#71](https://atomgit.com/hifloat/hifloat-portal/issues/71) [GEO Incremental TDK] HiFloat（HiFloat）：2 个增量页面存在 title/description 缺失 🔄→张峻玮 | 未关闭 | 2026-12-22 | —（未响应） | — | — | 开启 11.8d | 🔴 超24h未响应；超120h未闭环 |

## 周琪

> 平台账号：GitHub [@sky-winter](https://github.com/sky-winter) · AtomGit [@sky-winter](https://atomgit.com/sky-winter)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

### openEuler 官网（openeuler/openEuler-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json） ｜ 🔄 6 条 issue 已按关键词划归他人（🔄→ 责任人），不计入本仓责任人指标

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#378](https://atomgit.com/openeuler/openEuler-portal/issues/378) [GEO TDK Duplicate] openEuler 官网（openEuler-portal）：TDK title/description/keywords 存在重复或缺失 🔄→张峻玮 | 未关闭 | 2026-11-02 | —（未响应） | — | — | 开启 61.0d | 🔴 超24h未响应；超120h未闭环 |
| [#379](https://atomgit.com/openeuler/openEuler-portal/issues/379) [GEO Link Check] openEuler 官网（openEuler-portal）：发现 638 个失效链接 🔄→张峻玮 | 未关闭 | 2026-11-03 | —（未响应） | — | — | 开启 60.8d | 🔴 超24h未响应；超120h未闭环 |
| [#386](https://atomgit.com/openeuler/openEuler-portal/issues/386) AI chatbot | 未关闭 | 2026-11-10 | 2026-11-12 | @persimmonzzz | 45.2h | 开启 53.0d | 🔴 响应超24h；超120h未闭环 |
| [#389](https://atomgit.com/openeuler/openEuler-portal/issues/389) [GEO llms.txt] openEuler 官网（openEuler-portal）：llms.txt 规范问题（1 项） 🔄→张峻玮 | 未关闭 | 2026-11-11 | —（未响应） | — | — | 开启 52.0d | 🔴 超24h未响应；超120h未闭环 |
| [#390](https://atomgit.com/openeuler/openEuler-portal/issues/390) [GEO HTML Semantic] openEuler 官网（openEuler-portal）：抽样页面 HTML 语义化检查发现 20 处规范问题 🔄→张峻玮 | 未关闭 | 2026-11-11 | —（未响应） | — | — | 开启 52.0d | 🔴 超24h未响应；超120h未闭环 |
| [#393](https://atomgit.com/openeuler/openEuler-portal/issues/393) 【需求】官网新增算力卡与模型适配信息页面 | 未关闭 | 2026-11-18 | —（未响应） | — | — | 开启 45.1d | 🔴 超24h未响应；超120h未闭环 |
| [#394](https://atomgit.com/openeuler/openEuler-portal/issues/394) 【需求】官网新增算力卡与模型适配信息页面 | 未关闭 | 2026-11-19 | —（未响应） | — | — | 开启 44.0d | 🔴 超24h未响应；超120h未闭环 |
| [#412](https://atomgit.com/openeuler/openEuler-portal/issues/412) 设计元旦节日官网banner | 未关闭 | 2026-12-07 | 2026-12-07 | @persimmonzzz | 1.6h | 开启 26.1d | 🔴 超120h未闭环 |
| [#418](https://atomgit.com/openeuler/openEuler-portal/issues/418) [Bug/UX] AI 算力卡详情页缺少 id 参数时展示冗余选择页 | 未关闭 | 2026-12-24 | —（未响应） | — | — | 开启 9.4d | 🔴 超24h未响应；超120h未闭环 |
| [#419](https://atomgit.com/openeuler/openEuler-portal/issues/419) [i18n] 更新兼容性列表主页与 AI 算力专区正式英文文案及 SEO 元数据 | 未关闭 | 2026-12-24 | —（未响应） | — | — | 开启 9.4d | 🔴 超24h未响应；超120h未闭环 |
| [#422](https://atomgit.com/openeuler/openEuler-portal/issues/422) 构建优化、sitemap优化 | 未关闭 | 2026-12-24 | —（未响应） | — | — | 开启 9.0d | 🔴 超24h未响应；超120h未闭环 |
| [#432](https://atomgit.com/openeuler/openEuler-portal/issues/432) 更新官网社区简介PPT | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 3.4d | 🔴 超24h未响应 |
| [#434](https://atomgit.com/openeuler/openEuler-portal/issues/434) 规范同步脚本适配上游 main 分支新目录结构 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 3.0d | 🔴 超24h未响应 |
| [#435](https://atomgit.com/openeuler/openEuler-portal/issues/435) 替换移动端年报入口切图 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 3.0d | 🔴 超24h未响应 |
| [#436](https://atomgit.com/openeuler/openEuler-portal/issues/436) [GEO Incremental TDK] openEuler 官网（openEuler-portal）：6 个增量页面存在 title/description 缺失 🔄→张峻玮 | 未关闭 | 2026-12-31 | —（未响应） | — | — | 开启 44.6h | 🔴 超24h未响应 |
| [#437](https://atomgit.com/openeuler/openEuler-portal/issues/437) CVE-2026-162278 | 未关闭 | 2027-01-01 | —（未响应） | — | — | 开启 38.9h | 🔴 超24h未响应 |
| [#374](https://atomgit.com/openeuler/openEuler-portal/issues/374) CVE-2026-118764 | 已闭环 | 2026-11-01 | 2026-11-02 | @persimmonzzz | 35.8h | 18.3d | 🔴 响应超24h；闭环超120h |
| [#375](https://atomgit.com/openeuler/openEuler-portal/issues/375) 十月json提交 | 已闭环 | 2026-11-02 | —（未响应） | — | — | 1.1h | ✅ |
| [#376](https://atomgit.com/openeuler/openEuler-portal/issues/376) @opendesign-plus/components和@opensig/opendesign升级 | 已闭环 | 2026-11-02 | 2026-11-02 | @sky-winter | 0.0h | 31.0h | ✅ |
| [#377](https://atomgit.com/openeuler/openEuler-portal/issues/377) 下线官网首页【分享你的openEuler开发实践经验， 赢专属好礼!】banner | 已闭环 | 2026-11-02 | 2026-11-02 | @persimmonzzz | 0.0h | 8.1h | ✅ |
| [#380](https://atomgit.com/openeuler/openEuler-portal/issues/380) openEuler官网内容更新—成员单位（捐赠人）变更 | 已闭环 | 2026-11-03 | 2026-11-03 | @persimmonzzz | 2.1h | 34.0d | 🔴 闭环超120h |
| [#381](https://atomgit.com/openeuler/openEuler-portal/issues/381) 开源组件升级 | 已闭环 | 2026-11-05 | 2026-11-05 | @sky-winter | 0.0h | 30.3h | ✅ |
| [#382](https://atomgit.com/openeuler/openEuler-portal/issues/382) 会议活动日程以及嘉宾开发 | 已闭环 | 2026-11-06 | —（未响应） | — | — | 2.6d | ✅ |
| [#383](https://atomgit.com/openeuler/openEuler-portal/issues/383) [GEO JSON-LD] openEuler 官网（openEuler-portal）：JSON-LD 规范问题（2 类） 🔄→张峻玮 | 已闭环 | 2026-11-09 | 2026-11-20 | @jwzmiao | 10.9d | 10.9d | 🔴 响应超24h；闭环超120h |
| [#384](https://atomgit.com/openeuler/openEuler-portal/issues/384) [测试] openEuler官网新增AI南北向支持的页面 | 已闭环 | 2026-11-10 | —（未响应） | — | — | 8.0d | 🔴 闭环超120h |
| [#385](https://atomgit.com/openeuler/openEuler-portal/issues/385) 活动直播更新 | 已闭环 | 2026-11-10 | —（未响应） | — | — | 29.2h | ✅ |
| [#387](https://atomgit.com/openeuler/openEuler-portal/issues/387) 活动嘉宾和活动日程更新 | 已闭环 | 2026-11-11 | —（未响应） | — | — | 3.9h | ✅ |
| [#388](https://atomgit.com/openeuler/openEuler-portal/issues/388) 活动直播埋点上报 | 已闭环 | 2026-11-11 | —（未响应） | — | — | 18.1h | ✅ |
| [#391](https://atomgit.com/openeuler/openEuler-portal/issues/391) nss 评分模块修改以及活动日程tab设置 | 已闭环 | 2026-11-13 | —（未响应） | — | — | 1.0h | ✅ |
| [#392](https://atomgit.com/openeuler/openEuler-portal/issues/392) 修改nss评分模块 | 已闭环 | 2026-11-16 | —（未响应） | — | — | 3.5h | ✅ |
| [#395](https://atomgit.com/openeuler/openEuler-portal/issues/395) 支持子服务直接从官网获取导航数据 | 已闭环 | 2026-11-20 | —（未响应） | — | — | 11.3d | 🔴 闭环超120h |
| [#396](https://atomgit.com/openeuler/openEuler-portal/issues/396) 失效链接处理 | 已闭环 | 2026-11-20 | —（未响应） | — | — | 2.6h | ✅ |
| [#397](https://atomgit.com/openeuler/openEuler-portal/issues/397) 【需求】官网openEuler案例集刷新 | 已闭环 | 2026-11-23 | 2026-11-24 | @persimmonzzz | 34.4h | 4.4d | 🔴 响应超24h |
| [#398](https://atomgit.com/openeuler/openEuler-portal/issues/398) openEuler官网新增2026年荣誉墙 | 已闭环 | 2026-11-24 | 2026-11-24 | @persimmonzzz | 4.8h | 3.1d | ✅ |
| [#399](https://atomgit.com/openeuler/openEuler-portal/issues/399) 白皮书以及发布博客新闻失效链接修改 | 已闭环 | 2026-11-24 | —（未响应） | — | — | 0.4h | ✅ |
| [#400](https://atomgit.com/openeuler/openEuler-portal/issues/400) 全站页面 title 三段式整改并同步 JSON-LD 标题镜像字段 | 已闭环 | 2026-11-26 | —（未响应） | — | — | 5.9h | ✅ |
| [#401](https://atomgit.com/openeuler/openEuler-portal/issues/401) 运营可自助修改预览 | 已闭环 | 2026-11-27 | —（未响应） | — | — | 33.3d | 🔴 闭环超120h |
| [#402](https://atomgit.com/openeuler/openEuler-portal/issues/402) openEuler官网更新——成员单位Arm logo更新替换 | 已闭环 | 2026-11-30 | —（未响应） | — | — | 4.0d | ✅ |
| [#403](https://atomgit.com/openeuler/openEuler-portal/issues/403) 11月json提交 | 已闭环 | 2026-12-01 | —（未响应） | — | — | 6.6h | ✅ |
| [#404](https://atomgit.com/openeuler/openEuler-portal/issues/404) 【10-12月】openEuler 官网活动日历及活动列表内容刷新 | 已闭环 | 2026-12-02 | 2026-12-02 | @persimmonzzz | 0.1h | 2.4d | ✅ |
| [#405](https://atomgit.com/openeuler/openEuler-portal/issues/405) 修改新闻/博客 | 已闭环 | 2026-12-02 | —（未响应） | — | — | 2.1d | ✅ |
| [#406](https://atomgit.com/openeuler/openEuler-portal/issues/406) 基金会更名，网站配套内容需同步修改 | 已闭环 | 2026-12-04 | —（未响应） | — | — | 10.6h | ✅ |
| [#407](https://atomgit.com/openeuler/openEuler-portal/issues/407) openEuler官网更新——开放原子基金会名称&logo更新 | 已闭环 | 2026-12-04 | 2026-12-04 | @persimmonzzz | 2.6h | 9.7h | ✅ |
| [#408](https://atomgit.com/openeuler/openEuler-portal/issues/408) CVE-2026-144408 | 已闭环 | 2026-12-07 | 2026-12-07 | @persimmonzzz | 13.4h | 15.4h | ✅ |
| [#410](https://atomgit.com/openeuler/openEuler-portal/issues/410) CVE-2026-144407 | 已闭环 | 2026-12-07 | 2026-12-07 | @persimmonzzz | 13.4h | 15.4h | ✅ |
| [#409](https://atomgit.com/openeuler/openEuler-portal/issues/409) CVE-2026-144406 | 已闭环 | 2026-12-07 | 2026-12-07 | @persimmonzzz | 13.4h | 15.4h | ✅ |
| [#411](https://atomgit.com/openeuler/openEuler-portal/issues/411) 官网简介更新 | 已闭环 | 2026-12-07 | 2026-12-07 | @persimmonzzz | 0.2h | 2.4h | ✅ |
| [#413](https://atomgit.com/openeuler/openEuler-portal/issues/413) 替换白皮书 | 已闭环 | 2026-12-10 | 2026-12-10 | @persimmonzzz | 0.0h | 0.7h | ✅ |
| [#414](https://atomgit.com/openeuler/openEuler-portal/issues/414) 测试面整改：补测试入口与 jsdom 依赖，vitest 升 3→5，测试分两层并新增产物检查与测试规范文档 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 8.5h | ✅ |
| [#415](https://atomgit.com/openeuler/openEuler-portal/issues/415) 技能载体统一到 .agents/skills 并登记 skills-lock.json | 已闭环 | 2026-12-17 | —（未响应） | — | — | 8.6h | ✅ |
| [#416](https://atomgit.com/openeuler/openEuler-portal/issues/416) 按实际数据动态展示 AI 镜像构建说明并移除冗余空态 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 1.2h | ✅ |
| [#417](https://atomgit.com/openeuler/openEuler-portal/issues/417) CVE-2026-139876 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 15.5h | ✅ |
| [#420](https://atomgit.com/openeuler/openEuler-portal/issues/420) 提交新闻/博客 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 2.9h | ✅ |
| [#421](https://atomgit.com/openeuler/openEuler-portal/issues/421) 课程中心移动端布局显示异常修复 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 0.4h | ✅ |
| [#423](https://atomgit.com/openeuler/openEuler-portal/issues/423) 新增新闻/博客/用户案例 | 已闭环 | 2026-12-25 | —（未响应） | — | — | 0.3h | ✅ |
| [#424](https://atomgit.com/openeuler/openEuler-portal/issues/424) 更新Linux Magazine PDF内容 | 已闭环 | 2026-12-28 | —（未响应） | — | — | 3.4h | ✅ |
| [#425](https://atomgit.com/openeuler/openEuler-portal/issues/425) 下架峰会 banner | 已闭环 | 2026-12-28 | —（未响应） | — | — | 0.4h | ✅ |
| [#426](https://atomgit.com/openeuler/openEuler-portal/issues/426) 更新编辑插件 sdk 版本 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 0.7h | ✅ |
| [#427](https://atomgit.com/openeuler/openEuler-portal/issues/427) feat:添加插件部署脚本构建命令 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 0.8h | ✅ |
| [#428](https://atomgit.com/openeuler/openEuler-portal/issues/428) 发布openEuler LTS SP5 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 2.2d | ✅ |
| [#429](https://atomgit.com/openeuler/openEuler-portal/issues/429) 官网linux magazine更新 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 1.4h | ✅ |
| [#430](https://atomgit.com/openeuler/openEuler-portal/issues/430) 年报入口 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 8.4h | ✅ |
| [#431](https://atomgit.com/openeuler/openEuler-portal/issues/431) 升级编辑插件 sdk | 已闭环 | 2026-12-30 | —（未响应） | — | — | 0.5h | ✅ |
| [#433](https://atomgit.com/openeuler/openEuler-portal/issues/433) 添加插件审核名单 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 0.3h | ✅ |

### openEuler 个人中心（opensourceways/oneid-workbench-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#197](https://github.com/opensourceways/oneid-workbench-website/issues/197) [任务]: 组件升级以及样式修改 | 已闭环 | 2026-11-03 | —（未响应） | — | — | 4.0h | ✅ |
| [#198](https://github.com/opensourceways/oneid-workbench-website/issues/198) [任务]: 将release分支合回main分支 | 已闭环 | 2026-11-03 | —（未响应） | — | — | 0.2h | ✅ |
| [#200](https://github.com/opensourceways/oneid-workbench-website/issues/200) [任务]: 会议问题修改 | 已闭环 | 2026-11-09 | —（未响应） | — | — | 3.6d | ✅ |
| [#202](https://github.com/opensourceways/oneid-workbench-website/issues/202) [安全整改] oneid-workbench-website — 已确认漏洞 1 条（致命0/高危0） | 已闭环 | 2026-11-12 | 2026-11-13 | @sky-winter | 16.8h | 16.8h | ✅ |
| [#204](https://github.com/opensourceways/oneid-workbench-website/issues/204) CVE-2026-128074 | 已闭环 | 2026-11-17 | —（未响应） | — | — | 2.4d | ✅ |
| [#203](https://github.com/opensourceways/oneid-workbench-website/issues/203) CVE-2026-128071 | 已闭环 | 2026-11-17 | —（未响应） | — | — | 2.4d | ✅ |
| [#205](https://github.com/opensourceways/oneid-workbench-website/issues/205) CVE-2026-128075 | 已闭环 | 2026-11-17 | —（未响应） | — | — | 2.4d | ✅ |
| [#206](https://github.com/opensourceways/oneid-workbench-website/issues/206) CVE-2026-128076 | 已闭环 | 2026-11-17 | —（未响应） | — | — | 2.4d | ✅ |
| [#208](https://github.com/opensourceways/oneid-workbench-website/issues/208) [任务]: release 合回main分支 | 已闭环 | 2026-11-20 | —（未响应） | — | — | 2.8d | ✅ |
| [#211](https://github.com/opensourceways/oneid-workbench-website/issues/211) [任务]: mindspore 页头宽度调整 | 已闭环 | 2026-11-26 | —（未响应） | — | — | 3.8d | ✅ |
| [#212](https://github.com/opensourceways/oneid-workbench-website/issues/212) [任务]: 开放原子国际开源基金会 logo 替换 | 已闭环 | 2026-12-04 | —（未响应） | — | — | 1.2h | ✅ |
| [#214](https://github.com/opensourceways/oneid-workbench-website/issues/214) CVE-2026-144407 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 7.3d | 🔴 闭环超120h |
| [#216](https://github.com/opensourceways/oneid-workbench-website/issues/216) CVE-2026-144406 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 2.0d | ✅ |
| [#215](https://github.com/opensourceways/oneid-workbench-website/issues/215) CVE-2026-144408 | 已闭环 | 2026-12-06 | —（未响应） | — | — | 4.5d | ✅ |
| [#220](https://github.com/opensourceways/oneid-workbench-website/issues/220) nuxt.config 把整包 process.env 写进 runtimeConfig.public，构建产物泄漏构建机全部环境变量 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 3.8d | ✅ |
| [#224](https://github.com/opensourceways/oneid-workbench-website/issues/224) [任务]: 测试基建整改（vitest 3→5、测试守卫与产物契约层、AGENTS 指南） | 已闭环 | 2026-12-17 | —（未响应） | — | — | 4.0d | ✅ |
| [#225](https://github.com/opensourceways/oneid-workbench-website/issues/225) [任务]: 技能统一到 .agents/skills 并登记 skills-lock.json | 已闭环 | 2026-12-17 | —（未响应） | — | — | 4.0d | ✅ |
| [#227](https://github.com/opensourceways/oneid-workbench-website/issues/227) [任务]: 周期会议平台禁用逻辑对齐组件库并支持dingtalk | 已闭环 | 2026-12-22 | —（未响应） | — | — | 2.0d | ✅ |
| [#228](https://github.com/opensourceways/oneid-workbench-website/issues/228) CVE-2026-139876 | 已闭环 | 2026-12-23 | —（未响应） | — | — | 13.2h | ✅ |
| [#230](https://github.com/opensourceways/oneid-workbench-website/issues/230) [任务]: nuxt 配置修改 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 2.1h | ✅ |
| [#232](https://github.com/opensourceways/oneid-workbench-website/issues/232) [任务]: release 合回main分支 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 0.6h | ✅ |

### 基础设施服务 通用会议（opensourceways/meeting-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#200](https://github.com/opensourceways/meeting-website/issues/200) [任务]: 新增2026年报入口 | 未关闭 | 2026-12-28 | —（未响应） | — | — | 开启 5.3d | 🔴 超24h未响应；超120h未闭环 |
| [#201](https://github.com/opensourceways/meeting-website/issues/201) [任务]: CANN/Ascend/Boostkit/Hpckit会议平台从接口获取 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 4.2d | 🔴 超24h未响应 |
| [#185](https://github.com/opensourceways/meeting-website/issues/185) [任务]: 主题固定light，不随外部变化 | 已闭环 | 2026-11-06 | 2026-11-06 | @HuangSJ-TY | 0.0h | 6.8d | 🔴 闭环超120h |
| [#188](https://github.com/opensourceways/meeting-website/issues/188) CVE-2026-128071 | 已闭环 | 2026-11-17 | —（未响应） | — | — | 3.0d | ✅ |
| [#190](https://github.com/opensourceways/meeting-website/issues/190) CVE-2026-128076 | 已闭环 | 2026-11-17 | —（未响应） | — | — | 3.0d | ✅ |
| [#189](https://github.com/opensourceways/meeting-website/issues/189) CVE-2026-128075 | 已闭环 | 2026-11-17 | —（未响应） | — | — | 3.0d | ✅ |
| [#191](https://github.com/opensourceways/meeting-website/issues/191) [任务]: 修复首页日历列表在部份屏幕宽度下抖动的问题 | 已闭环 | 2026-11-26 | 2026-11-26 | @HuangSJ-TY | 0.0h | 5.7d | 🔴 闭环超120h |
| [#193](https://github.com/opensourceways/meeting-website/issues/193) CVE-2026-144408 | 已闭环 | 2026-12-06 | 2026-12-07 | @HuangSJ-TY | 14.2h | 23.9h | ✅ |
| [#194](https://github.com/opensourceways/meeting-website/issues/194) CVE-2026-144406 | 已闭环 | 2026-12-06 | 2026-12-07 | @HuangSJ-TY | 14.2h | 3.0d | ✅ |
| [#195](https://github.com/opensourceways/meeting-website/issues/195) CVE-2026-144407 | 已闭环 | 2026-12-06 | 2026-12-07 | @HuangSJ-TY | 14.2h | 2.0d | ✅ |
| [#196](https://github.com/opensourceways/meeting-website/issues/196) CVE-2026-140097 | 已闭环 | 2026-12-17 | —（未响应） | — | — | 9.0d | 🔴 闭环超120h |
| [#197](https://github.com/opensourceways/meeting-website/issues/197) CVE-2026-139876 | 已闭环 | 2026-12-23 | —（未响应） | — | — | 7.0d | 🔴 闭环超120h |
| [#198](https://github.com/opensourceways/meeting-website/issues/198) CVE-2026-144616 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 6.0d | 🔴 闭环超120h |

### 基础设施服务 华为账号（opensourceways/hwid-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#88](https://github.com/opensourceways/hwid-website/issues/88) CVE-2026-139876 | 未关闭 | 2026-12-23 | —（未响应） | — | — | 开启 9.6d | 🔴 超24h未响应；超120h未闭环 |
| [#90](https://github.com/opensourceways/hwid-website/issues/90) CVE-2026-144616 | 未关闭 | 2026-12-24 | —（未响应） | — | — | 开启 8.6d | 🔴 超24h未响应；超120h未闭环 |

### 基础设施服务 账号服务（opensourceways/oneid-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#388](https://github.com/opensourceways/oneid-website/issues/388) CVE-2026-159117 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 3.6d | 🔴 超24h未响应 |
| [#389](https://github.com/opensourceways/oneid-website/issues/389) CVE-2026-161164 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 3.6d | 🔴 超24h未响应 |
| [#390](https://github.com/opensourceways/oneid-website/issues/390) CVE-2026-159116 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 3.6d | 🔴 超24h未响应 |
| [#391](https://github.com/opensourceways/oneid-website/issues/391) CVE-2026-159119 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 3.6d | 🔴 超24h未响应 |
| [#392](https://github.com/opensourceways/oneid-website/issues/392) CVE-2026-159084 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 3.6d | 🔴 超24h未响应 |
| [#394](https://github.com/opensourceways/oneid-website/issues/394) CVE-2026-159118 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 3.6d | 🔴 超24h未响应 |
| [#393](https://github.com/opensourceways/oneid-website/issues/393) CVE-2026-159115 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 3.6d | 🔴 超24h未响应 |
| [#395](https://github.com/opensourceways/oneid-website/issues/395) CVE-2026-161288 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#397](https://github.com/opensourceways/oneid-website/issues/397) CVE-2026-159083 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#396](https://github.com/opensourceways/oneid-website/issues/396) CVE-2026-161285 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#398](https://github.com/opensourceways/oneid-website/issues/398) CVE-2026-161304 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#400](https://github.com/opensourceways/oneid-website/issues/400) CVE-2026-161316 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#399](https://github.com/opensourceways/oneid-website/issues/399) CVE-2026-161319 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#401](https://github.com/opensourceways/oneid-website/issues/401) CVE-2026-161305 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#403](https://github.com/opensourceways/oneid-website/issues/403) CVE-2026-161320 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#402](https://github.com/opensourceways/oneid-website/issues/402) CVE-2026-161306 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#404](https://github.com/opensourceways/oneid-website/issues/404) CVE-2026-161290 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#405](https://github.com/opensourceways/oneid-website/issues/405) CVE-2026-161318 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#406](https://github.com/opensourceways/oneid-website/issues/406) CVE-2026-159085 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#408](https://github.com/opensourceways/oneid-website/issues/408) CVE-2026-161284 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#407](https://github.com/opensourceways/oneid-website/issues/407) CVE-2026-161308 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#409](https://github.com/opensourceways/oneid-website/issues/409) CVE-2026-161292 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#411](https://github.com/opensourceways/oneid-website/issues/411) CVE-2026-161283 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#410](https://github.com/opensourceways/oneid-website/issues/410) CVE-2026-161286 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#412](https://github.com/opensourceways/oneid-website/issues/412) CVE-2026-161312 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#414](https://github.com/opensourceways/oneid-website/issues/414) CVE-2026-161317 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#413](https://github.com/opensourceways/oneid-website/issues/413) CVE-2026-161315 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#415](https://github.com/opensourceways/oneid-website/issues/415) CVE-2026-161291 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#416](https://github.com/opensourceways/oneid-website/issues/416) CVE-2026-161314 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 2.6d | 🔴 超24h未响应 |
| [#339](https://github.com/opensourceways/oneid-website/issues/339) CVE-2026-118775 | 已闭环 | 2026-10-31 | —（未响应） | — | — | 2.5d | ✅ |
| [#338](https://github.com/opensourceways/oneid-website/issues/338) CVE-2026-118777 | 已闭环 | 2026-10-31 | —（未响应） | — | — | 2.5d | ✅ |
| [#340](https://github.com/opensourceways/oneid-website/issues/340) CVE-2026-118780 | 已闭环 | 2026-10-31 | —（未响应） | — | — | 2.5d | ✅ |
| [#341](https://github.com/opensourceways/oneid-website/issues/341) CVE-2026-118781 | 已闭环 | 2026-10-31 | —（未响应） | — | — | 2.5d | ✅ |
| [#343](https://github.com/opensourceways/oneid-website/issues/343) CVE-2026-118782 | 已闭环 | 2026-10-31 | —（未响应） | — | — | 2.5d | ✅ |
| [#342](https://github.com/opensourceways/oneid-website/issues/342) CVE-2026-118779 | 已闭环 | 2026-10-31 | —（未响应） | — | — | 2.5d | ✅ |
| [#344](https://github.com/opensourceways/oneid-website/issues/344) CVE-2026-119187 | 已闭环 | 2026-10-31 | —（未响应） | — | — | 2.5d | ✅ |
| [#346](https://github.com/opensourceways/oneid-website/issues/346) CVE-2026-118778 | 已闭环 | 2026-10-31 | —（未响应） | — | — | 2.5d | ✅ |
| [#345](https://github.com/opensourceways/oneid-website/issues/345) CVE-2026-119190 | 已闭环 | 2026-10-31 | —（未响应） | — | — | 2.5d | ✅ |
| [#348](https://github.com/opensourceways/oneid-website/issues/348) CVE-2026-119188 | 已闭环 | 2026-10-31 | —（未响应） | — | — | 2.5d | ✅ |
| [#347](https://github.com/opensourceways/oneid-website/issues/347) CVE-2026-119186 | 已闭环 | 2026-10-31 | —（未响应） | — | — | 2.5d | ✅ |
| [#350](https://github.com/opensourceways/oneid-website/issues/350) [任务]: 隐私声明弹窗样式修改 | 已闭环 | 2026-11-03 | —（未响应） | — | — | 4.3h | ✅ |
| [#351](https://github.com/opensourceways/oneid-website/issues/351) [任务]: release分支合回main分支 | 已闭环 | 2026-11-03 | —（未响应） | — | — | 0.2h | ✅ |
| [#355](https://github.com/opensourceways/oneid-website/issues/355) CVE-2026-125332 | 已闭环 | 2026-11-11 | —（未响应） | — | — | 30.7h | ✅ |
| [#356](https://github.com/opensourceways/oneid-website/issues/356) CVE-2026-125333 | 已闭环 | 2026-11-11 | —（未响应） | — | — | 30.7h | ✅ |
| [#357](https://github.com/opensourceways/oneid-website/issues/357) CVE-2026-125334 | 已闭环 | 2026-11-11 | —（未响应） | — | — | 30.7h | ✅ |
| [#358](https://github.com/opensourceways/oneid-website/issues/358) CVE-2026-125335 | 已闭环 | 2026-11-11 | —（未响应） | — | — | 30.7h | ✅ |
| [#359](https://github.com/opensourceways/oneid-website/issues/359) [安全整改] oneid-website — 已确认漏洞 4 条（致命0/高危2） | 已闭环 | 2026-11-12 | 2026-11-13 | @sky-winter | 16.4h | 16.4h | ✅ |
| [#362](https://github.com/opensourceways/oneid-website/issues/362) [任务]: 第三方登陆connid修改以及滑块修改 | 已闭环 | 2026-11-20 | —（未响应） | — | — | 2.6d | ✅ |
| [#364](https://github.com/opensourceways/oneid-website/issues/364) CVE-2026-140099 | 已闭环 | 2026-12-02 | —（未响应） | — | — | 4.5d | ✅ |
| [#372](https://github.com/opensourceways/oneid-website/issues/372) [任务]: 测试基建整改（vitest 3→5、测试守卫与产物契约层、AGENTS 指南） | 已闭环 | 2026-12-17 | —（未响应） | — | — | 3.8d | ✅ |
| [#373](https://github.com/opensourceways/oneid-website/issues/373) [任务]: 技能统一到 .agents/skills 并登记 skills-lock.json | 已闭环 | 2026-12-17 | —（未响应） | — | — | 3.8d | ✅ |
| [#374](https://github.com/opensourceways/oneid-website/issues/374) [任务]: 能效工作台名字修改 | 已闭环 | 2026-12-21 | —（未响应） | — | — | 15.7h | ✅ |
| [#377](https://github.com/opensourceways/oneid-website/issues/377) CVE-2026-139876 | 已闭环 | 2026-12-23 | —（未响应） | — | — | 15.3h | ✅ |
| [#382](https://github.com/opensourceways/oneid-website/issues/382) [任务]: release 合回main分支 | 已闭环 | 2026-12-24 | —（未响应） | — | — | 0.6h | ✅ |
| [#385](https://github.com/opensourceways/oneid-website/issues/385) [任务]: 补充用户名背景色修改 | 已闭环 | 2026-12-26 | —（未响应） | — | — | 1.6h | ✅ |

### 基础设施服务 论坛（opensourceways/discourse-fully · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#59](https://github.com/opensourceways/discourse-fully/issues/59) [任务]: 页头对齐样式修改 | 未关闭 | 2026-11-23 | —（未响应） | — | — | 开启 40.2d | 🔴 超24h未响应；超120h未闭环 |

## 龚壮邦

> 平台账号：GitHub [@gzbang](https://github.com/gzbang) · AtomGit [@gzbang](https://atomgit.com/gzbang)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

## 贾森森

> 平台账号：GitHub [@wuming230](https://github.com/wuming230) · AtomGit [@jiasensen](https://atomgit.com/jiasensen)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

## 状态与口径说明

- **闭环率**：已闭环 / 窗口内 issue 总数，目标 ≥ 80%；**首次响应**：机器人账号排除后，责任人平台 ID 已配置时仅统计责任人账号的首条回复（其自建 issue 上的本人操作评论如 /accept 也计为响应），未配置时降级为任意非创建者首条评论；**闭环时长**：创建 → 闭环（AtomGit 的 finished_at / GitHub 的 closed_at）。
- **超时未响应**：未关闭、无响应、龄期 > 24h；**超时未闭环**：未关闭、龄期 > 120h。评论拉取失败的 issue 响应指标按「未知」处理（详情表 ⚠️），不计入超时。
- 多责任人服务（如 openMind 官网）计入每位责任人的指标，详情表在各自分区重复展示；PR 不计入。
- **关键词划归**：标题/正文命中 `checks/config/issue-routing.json` 规则的 issue 计入规则指定的责任人（如 [GEO *] / 【GEO】 GEO 整改 issue），不再计入原仓库责任人；首次响应按规则责任人的平台账号归因，详情表以 🔄 标注划归去向。
- 采集失败常见原因：GitHub 私有仓（需 repo secret `HSJ_GITHUB_TOKEN`——HSJ 账号且有 opensourceways 组织读权限的 PAT）；AtomGit 私有仓（需 repo secret `HSJ_ATOMGIT_TOKEN`）；AtomGit 404 = github / gitee 源仓库无同名镜像。
- 单仓库 issue 超过 1000 条时截断并在服务分区标注（现量级不会触及）。

## 相关入口

- [服务清单](../checks/config/services.json)（服务名 / 责任人 / 仓库）· [责任人平台 ID 映射](../checks/config/developers.json) · [SLA 配置](../checks/config/issue-sla.json) · [关键词划归规则](../checks/config/issue-routing.json)
- [采集脚本](../dashboards/collect-developer-issues.mjs) · [定时 workflow](../.github/workflows/developer-issues-dashboard.yml)
- [GEO Issue 看板](issues-dashboard.md) · [GEO 整改看板](dashboard.md) · [总索引](../index.md)

## 更新方式

```bash
# 全量采集并生成看板（本地无 token 时私有仓会标采集失败）
node dashboards/collect-developer-issues.mjs

# 临时覆盖统计窗口起点
node dashboards/collect-developer-issues.mjs --since=2026-11-01

# 只采集某责任人名下服务 / 单个服务（调试）
node dashboards/collect-developer-issues.mjs --developer=刘勇
node dashboards/collect-developer-issues.mjs --service=atomgit/openeuler/openEuler-portal
```
