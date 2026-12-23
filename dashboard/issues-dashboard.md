# GEO Issue 看板

> 本文件由 `scripts/checks/collect-issues-dashboard.mjs` 自动生成（GitHub Action 每日定时执行），请勿手动编辑。
> 生成时间：2026-12-23T01:42:53.496Z
> 口径：各项目 AtomGit 仓库中标题以 `[GEO ` 开头的**全量** issue（未关闭 + 已闭环），每次全量重生成——已删除的 issue 不计（无法追溯）。
> 闭环判定：state=closed 或有 closed_at/finished_at（AtomGit 闭环时间为 finished_at）。
> 关联 PR：以本仓库 open/merged PR 标题或正文引用 issue 编号（`#N` / `/issues/N`）判定。

## 总览

| 项目 | 累计 GEO issue | 已闭环 | 未关闭（剩余） | 闭环率 | 未关闭·已关联 PR | 未关闭·未关联 PR |
|------|----------------|--------|----------------|--------|------------------|------------------|
| openEuler 官网（openEuler-portal） | 59 | 55 | 4 | 93% | 1 | 3 |
| openEuler 文档（openEuler-docs） | 7 | 6 | 1 | 86% | 1 | 0 |
| openGauss 官网（openGauss-portal） | 43 | 39 | 4 | 91% | 0 | 4 |
| openGauss 文档（openGauss-docs） | 6 | 2 | 4 | 33% | 0 | 4 |
| MindSpore 官网（MindSpore-portal） | 17 | 10 | 7 | 59% | 1 | 6 |
| MindSpore 文档（MindSpore-docs） | 2 | 0 | 2 | 0% | 0 | 2 |
| openUBMC 官网（openUBMC-portal） | 17 | 1 | 16 | 6% | 0 | 16 |
| openUBMC 文档（openUBMC-docs） | 4 | 0 | 4 | 0% | 0 | 4 |
| UnifiedBus（UnifiedBus） | 5 | 2 | 3 | 40% | 0 | 3 |
| UnifiedBus-docs（UnifiedBus-docs） | 3 | 0 | 3 | 0% | 0 | 3 |
| HiFloat（HiFloat） | 7 | 0 | 7 | 0% | 0 | 7 |
| **合计** | **170** | **115** | **55** | **68%** | **3** | **52** |

## 按检查维度统计

> 跨项目聚合各检查维度（issue 标题 `[GEO <维度>]` 前缀解析）的全量 issue 状态。

| 维度 | 累计 issue | 已闭环 | 未关闭 |
|------|-----------|--------|--------|
| Daily Check | 105 | 96 | 9 |
| HTML Semantic | 10 | 1 | 9 |
| TDK Duplicate | 11 | 4 | 7 |
| llms.txt | 9 | 2 | 7 |
| JSON-LD | 11 | 5 | 6 |
| Sitemap | 10 | 4 | 6 |
| Incremental TDK | 4 | 0 | 4 |
| Link Check | 4 | 0 | 4 |
| Incremental JSON-LD | 2 | 0 | 2 |
| 优化 | 1 | 0 | 1 |
| test | 3 | 3 | 0 |


## openEuler 官网（openEuler-portal）

| 维度 | Issue | 状态 | 关联 PR | 创建时间 | 闭环时间 | 最后更新 |
|------|-------|------|---------|----------|----------|----------|
| Daily Check | [#163](https://atomgit.com/openeuler/openEuler-portal/issues/163) openeuler/openEuler-portal: 22项检查未通过 | 已闭环 | — | 2026-06-16 | 2026-06-25 | 2026-07-02 |
| Daily Check | [#182](https://atomgit.com/openeuler/openEuler-portal/issues/182) openeuler/openEuler-portal: 24项检查未通过 | 已闭环 | — | 2026-07-03 | 2026-07-03 | 2026-07-03 |
| Daily Check | [#184](https://atomgit.com/openeuler/openEuler-portal/issues/184) openeuler/openEuler-portal: [sitemap-tdk] 44项检查未通过 | 已闭环 | — | 2026-07-04 | 2026-08-07 | 2026-08-07 |
| Daily Check | [#185](https://atomgit.com/openeuler/openEuler-portal/issues/185) openeuler/openEuler-portal: [sitemap-schema] 242项检查未通过 | 已闭环 | — | 2026-07-04 | 2026-08-31 | 2026-08-31 |
| Daily Check | [#186](https://atomgit.com/openeuler/openEuler-portal/issues/186) openeuler/openEuler-portal: [sitemap-priority] 1项检查未通过 | 已闭环 | — | 2026-07-04 | 2026-07-22 | 2026-07-22 |
| Daily Check | [#187](https://atomgit.com/openeuler/openEuler-portal/issues/187) openeuler/openEuler-portal: [ssr-rendering] 1项检查未通过 | 已闭环 | — | 2026-07-04 | 2026-08-07 | 2026-08-07 |
| Daily Check | [#188](https://atomgit.com/openeuler/openEuler-portal/issues/188) openeuler/openEuler-portal: [link-anchor-check / 导航栏] 2项检查未通过 | 已闭环 | — | 2026-07-04 | 2026-07-28 | 2026-07-28 |
| Daily Check | [#189](https://atomgit.com/openeuler/openEuler-portal/issues/189) openeuler/openEuler-portal: [link-anchor-check / 轮播图] 1项检查未通过 | 已闭环 | — | 2026-07-04 | 2026-07-28 | 2026-07-28 |
| Daily Check | [#190](https://atomgit.com/openeuler/openEuler-portal/issues/190) openeuler/openEuler-portal: [link-anchor-check / 卡片列表] 6项检查未通过 | 已闭环 | — | 2026-07-04 | 2026-07-28 | 2026-07-28 |
| Daily Check | [#191](https://atomgit.com/openeuler/openEuler-portal/issues/191) openeuler/openEuler-portal: [link-anchor-check / 搜索] 3项检查未通过 | 已闭环 | — | 2026-07-04 | 2026-07-28 | 2026-07-28 |
| Daily Check | [#192](https://atomgit.com/openeuler/openEuler-portal/issues/192) openeuler/openEuler-portal: [link-anchor-check / 日历] 1项检查未通过 | 已闭环 | — | 2026-07-06 | 2026-07-24 | 2026-07-24 |
| Daily Check | [#193](https://atomgit.com/openeuler/openEuler-portal/issues/193) openeuler/openEuler-portal: [link-anchor-check / 按钮组] 4项检查未通过 | 已闭环 | — | 2026-07-06 | 2026-07-24 | 2026-07-24 |
| Daily Check | [#194](https://atomgit.com/openeuler/openEuler-portal/issues/194) openeuler/openEuler-portal: [tdk-schema-semantic] 10项检查未通过 | 已闭环 | — | 2026-07-06 | 2026-07-24 | 2026-07-24 |
| Daily Check | [#202](https://atomgit.com/openeuler/openEuler-portal/issues/202) openeuler/openEuler-portal: [link-anchor-check / 其他] 2项检查未通过 | 已闭环 | — | 2026-07-08 | 2026-07-28 | 2026-07-28 |
| Daily Check | [#207](https://atomgit.com/openeuler/openEuler-portal/issues/207) openeuler/openEuler-portal: [link-anchor-check / 侧边栏] 9项检查未通过 | 已闭环 | — | 2026-07-13 | 2026-07-24 | 2026-07-24 |
| Daily Check | [#215](https://atomgit.com/openeuler/openEuler-portal/issues/215) openeuler/openEuler-portal: [link-anchor-check / 迁移页面] 5项检查未通过 | 已闭环 | — | 2026-07-23 | 2026-07-28 | 2026-07-28 |
| Daily Check | [#216](https://atomgit.com/openeuler/openEuler-portal/issues/216) openeuler/openEuler-portal: [link-anchor-check / 活动/直播] 5项检查未通过 | 已闭环 | — | 2026-07-23 | 2026-07-28 | 2026-07-28 |
| Daily Check | [#217](https://atomgit.com/openeuler/openEuler-portal/issues/217) openeuler/openEuler-portal: [tdk-schema-semantic] 3项检查未通过 | 已闭环 | — | 2026-07-24 | 2026-07-29 | 2026-07-29 |
| Daily Check | [#219](https://atomgit.com/openeuler/openEuler-portal/issues/219) openeuler/openEuler-portal: [link-anchor-check / 按钮组] 3项检查未通过 | 已闭环 | — | 2026-07-25 | 2026-07-28 | 2026-07-28 |
| Daily Check | [#223](https://atomgit.com/openeuler/openEuler-portal/issues/223) openeuler/openEuler-portal: [link-anchor-check / 导航栏] 3项检查未通过 | 已闭环 | — | 2026-07-30 | 2026-08-02 | 2026-08-02 |
| Daily Check | [#224](https://atomgit.com/openeuler/openEuler-portal/issues/224) openeuler/openEuler-portal: [link-anchor-check / 卡片列表] 4项检查未通过 | 已闭环 | — | 2026-07-30 | 2026-08-02 | 2026-08-02 |
| Daily Check | [#225](https://atomgit.com/openeuler/openEuler-portal/issues/225) openeuler/openEuler-portal: [link-anchor-check / 按钮组] 2项检查未通过 | 已闭环 | — | 2026-07-30 | 2026-08-02 | 2026-08-02 |
| Daily Check | [#227](https://atomgit.com/openeuler/openEuler-portal/issues/227) openeuler/openEuler-portal: [link-anchor-check / 搜索] 1项检查未通过 | 已闭环 | — | 2026-07-31 | 2026-08-02 | 2026-08-02 |
| Daily Check | [#229](https://atomgit.com/openeuler/openEuler-portal/issues/229) openeuler/openEuler-portal: [link-anchor-check / 轮播图] 1项检查未通过 | 已闭环 | — | 2026-08-01 | 2026-08-02 | 2026-08-02 |
| Daily Check | [#230](https://atomgit.com/openeuler/openEuler-portal/issues/230) openeuler/openEuler-portal: [link-anchor-check / 导航栏] 6项检查未通过 | 已闭环 | — | 2026-08-03 | 2026-08-06 | 2026-08-06 |
| Daily Check | [#231](https://atomgit.com/openeuler/openEuler-portal/issues/231) openeuler/openEuler-portal: [link-anchor-check / 轮播图] 1项检查未通过 | 已闭环 | — | 2026-08-03 | 2026-08-08 | 2026-08-08 |
| Daily Check | [#232](https://atomgit.com/openeuler/openEuler-portal/issues/232) openeuler/openEuler-portal: [link-anchor-check / 搜索] 3项检查未通过 | 已闭环 | — | 2026-08-03 | 2026-08-06 | 2026-08-06 |
| Daily Check | [#233](https://atomgit.com/openeuler/openEuler-portal/issues/233) openeuler/openEuler-portal: [link-anchor-check / 其他] 4项检查未通过 | 已闭环 | — | 2026-08-03 | 2026-08-04 | 2026-08-04 |
| Daily Check | [#234](https://atomgit.com/openeuler/openEuler-portal/issues/234) openeuler/openEuler-portal: [link-anchor-check / 卡片列表] 6项检查未通过 | 已闭环 | — | 2026-08-03 | 2026-08-08 | 2026-08-08 |
| Daily Check | [#235](https://atomgit.com/openeuler/openEuler-portal/issues/235) openeuler/openEuler-portal: [link-anchor-check / 按钮组] 2项检查未通过 | 已闭环 | — | 2026-08-04 | 2026-08-08 | 2026-08-08 |
| Daily Check | [#238](https://atomgit.com/openeuler/openEuler-portal/issues/238) openeuler/openEuler-portal: [link-anchor-check / 其他] 7项检查未通过 | 已闭环 | — | 2026-08-05 | 2026-08-06 | 2026-08-06 |
| Daily Check | [#241](https://atomgit.com/openeuler/openEuler-portal/issues/241) openeuler/openEuler-portal: [link-anchor-check / 其他] 1项检查未通过 | 已闭环 | — | 2026-08-07 | 2026-08-08 | 2026-08-08 |
| Daily Check | [#242](https://atomgit.com/openeuler/openEuler-portal/issues/242) openeuler/openEuler-portal: [link-anchor-check / 搜索] 1项检查未通过 | 已闭环 | — | 2026-08-07 | 2026-08-08 | 2026-08-08 |
| Daily Check | [#243](https://atomgit.com/openeuler/openEuler-portal/issues/243) openeuler/openEuler-portal: [tdk-schema-semantic] 5项检查未通过 | 已闭环 | — | 2026-08-07 | 2026-08-09 | 2026-08-09 |
| Daily Check | [#249](https://atomgit.com/openeuler/openEuler-portal/issues/249) openeuler/openEuler-portal: [link-anchor-check / 导航栏] 2项检查未通过 | 已闭环 | — | 2026-08-10 | 2026-08-27 | 2026-08-27 |
| Daily Check | [#250](https://atomgit.com/openeuler/openEuler-portal/issues/250) openeuler/openEuler-portal: [link-anchor-check / 卡片列表] 11项检查未通过 | 已闭环 | — | 2026-08-10 | 2026-08-11 | 2026-08-11 |
| Daily Check | [#251](https://atomgit.com/openeuler/openEuler-portal/issues/251) openeuler/openEuler-portal: [link-anchor-check / 搜索] 2项检查未通过 | 已闭环 | — | 2026-08-10 | 2026-08-27 | 2026-08-27 |
| Daily Check | [#252](https://atomgit.com/openeuler/openEuler-portal/issues/252) openeuler/openEuler-portal: [link-anchor-check / 轮播图] 3项检查未通过 | 已闭环 | — | 2026-08-10 | 2026-08-27 | 2026-08-27 |
| Daily Check | [#253](https://atomgit.com/openeuler/openEuler-portal/issues/253) openeuler/openEuler-portal: [link-anchor-check / 用户组] 6项检查未通过 | 已闭环 | — | 2026-08-10 | 2026-08-11 | 2026-08-11 |
| Daily Check | [#254](https://atomgit.com/openeuler/openEuler-portal/issues/254) openeuler/openEuler-portal: [link-anchor-check / 其他] 22项检查未通过 | 已闭环 | — | 2026-08-10 | 2026-08-27 | 2026-08-27 |
| Daily Check | [#255](https://atomgit.com/openeuler/openEuler-portal/issues/255) openeuler/openEuler-portal: [link-anchor-check / 日历] 3项检查未通过 | 已闭环 | — | 2026-08-10 | 2026-08-27 | 2026-08-27 |
| Daily Check | [#283](https://atomgit.com/openeuler/openEuler-portal/issues/283) openeuler/openEuler-portal: [sitemap-schema] 4项检查未通过 | 已闭环 | — | 2026-09-01 | 2026-10-26 | 2026-10-26 |
| Daily Check | [#284](https://atomgit.com/openeuler/openEuler-portal/issues/284) openeuler/openEuler-portal: [ssr-rendering] 1项检查未通过 | 已闭环 | — | 2026-09-01 | 2026-09-02 | 2026-09-02 |
| Daily Check | [#295](https://atomgit.com/openeuler/openEuler-portal/issues/295) openeuler/openEuler-portal: [ssr-rendering] 1项检查未通过 | 已闭环 | — | 2026-09-21 | 2026-09-22 | 2026-09-22 |
| Daily Check | [#324](https://atomgit.com/openeuler/openEuler-portal/issues/324) openeuler/openEuler-portal: [ssr-rendering] 1项检查未通过 | 已闭环 | — | 2026-10-03 | 2026-10-04 | 2026-10-04 |
| Daily Check | [#335](https://atomgit.com/openeuler/openEuler-portal/issues/335) openeuler/openEuler-portal: [ssr-rendering] 1项检查未通过 | 已闭环 | — | 2026-10-13 | 2026-10-14 | 2026-10-14 |
| Daily Check | [#340](https://atomgit.com/openeuler/openEuler-portal/issues/340) openeuler/openEuler-portal: [ssr-rendering] 1项检查未通过 | 已闭环 | — | 2026-10-15 | 2026-10-16 | 2026-10-16 |
| Daily Check | [#357](https://atomgit.com/openeuler/openEuler-portal/issues/357) openeuler/openEuler-portal: [ssr-rendering] 2项检查未通过 | 已闭环 | — | 2026-10-22 | 2026-10-26 | 2026-10-26 |
| HTML Semantic | [#368](https://atomgit.com/openeuler/openEuler-portal/issues/368) openEuler 官网（openEuler-portal）：抽样页面 HTML 语义化检查发现 127 处规范问题 | 已闭环 | [!3358](https://atomgit.com/openeuler/openEuler-portal/merge_requests/3358)（已合并）<br>[!3352](https://atomgit.com/openeuler/openEuler-portal/merge_requests/3352)（已合并） | 2026-10-28 | 2026-11-11 | 2026-11-12 |
| HTML Semantic | [#390](https://atomgit.com/openeuler/openEuler-portal/issues/390) openEuler 官网（openEuler-portal）：抽样页面 HTML 语义化检查发现 20 处规范问题 | open（未关闭） | — | 2026-11-11 | — | 2026-11-11 |
| JSON-LD | [#363](https://atomgit.com/openeuler/openEuler-portal/issues/363) openEuler 官网（openEuler-portal）：JSON-LD 规范问题（2 类） | 已闭环 | [!3345](https://atomgit.com/openeuler/openEuler-portal/merge_requests/3345)（已合并） | 2026-10-24 | 2026-11-09 | 2026-11-10 |
| JSON-LD | [#383](https://atomgit.com/openeuler/openEuler-portal/issues/383) openEuler 官网（openEuler-portal）：JSON-LD 规范问题（2 类） | 已闭环 | — | 2026-11-09 | 2026-11-20 | 2026-11-20 |
| Link Check | [#379](https://atomgit.com/openeuler/openEuler-portal/issues/379) openEuler 官网（openEuler-portal）：发现 638 个失效链接 | open（未关闭） | — | 2026-11-03 | — | 2026-11-03 |
| llms.txt | [#362](https://atomgit.com/openeuler/openEuler-portal/issues/362) openEuler 官网（openEuler-portal）：llms.txt 规范问题（1 项） | 已闭环 | — | 2026-10-24 | 2026-11-11 | 2026-11-11 |
| llms.txt | [#389](https://atomgit.com/openeuler/openEuler-portal/issues/389) openEuler 官网（openEuler-portal）：llms.txt 规范问题（1 项） | open（未关闭） | — | 2026-11-11 | — | 2026-11-11 |
| TDK Duplicate | [#378](https://atomgit.com/openeuler/openEuler-portal/issues/378) openEuler 官网（openEuler-portal）：TDK title/description/keywords 存在重复或缺失 | open（未关闭） | [!3378](https://atomgit.com/openeuler/openEuler-portal/merge_requests/3378)（已合并）<br>[!3372](https://atomgit.com/openeuler/openEuler-portal/merge_requests/3372)（已合并）<br>[!3371](https://atomgit.com/openeuler/openEuler-portal/merge_requests/3371)（已合并） | 2026-11-02 | — | 2026-11-20 |
| test | [#109](https://atomgit.com/openeuler/openEuler-portal/issues/109) probe — v2 | 已闭环 | — | 2026-05-13 | 2026-05-26 | 2026-05-26 |
| test | [#110](https://atomgit.com/openeuler/openEuler-portal/issues/110) permission probe 2 | 已闭环 | — | 2026-05-13 | 2026-05-26 | 2026-05-26 |
| test | [#111](https://atomgit.com/openeuler/openEuler-portal/issues/111) repo-scoped probe | 已闭环 | — | 2026-05-13 | 2026-05-26 | 2026-05-26 |

## openEuler 文档（openEuler-docs）

| 维度 | Issue | 状态 | 关联 PR | 创建时间 | 闭环时间 | 最后更新 |
|------|-------|------|---------|----------|----------|----------|
| Daily Check | [#34](https://atomgit.com/openeuler/docs-website/issues/34) openeuler/docs-website: 1项检查未通过 | 已闭环 | — | 2026-06-27 | 2026-07-28 | 2026-07-28 |
| Daily Check | [#37](https://atomgit.com/openeuler/docs-website/issues/37) openeuler/docs-website: [ssr-rendering] 1项检查未通过 | 已闭环 | — | 2026-07-04 | 2026-10-27 | 2026-10-27 |
| HTML Semantic | [#82](https://atomgit.com/openeuler/docs-website/issues/82) openEuler 文档（openEuler-docs）：抽样页面 HTML 语义化检查发现 4 处规范问题 | open（未关闭） | [!201](https://atomgit.com/openeuler/docs-website/merge_requests/201)（进行中） | 2026-10-28 | — | 2026-12-16 |
| JSON-LD | [#78](https://atomgit.com/openeuler/docs-website/issues/78) openEuler 文档（openEuler-docs）：JSON-LD 规范问题（2 类） | 已闭环 | — | 2026-10-24 | 2026-11-11 | 2026-11-11 |
| llms.txt | [#77](https://atomgit.com/openeuler/docs-website/issues/77) openEuler 文档（openEuler-docs）：llms.txt 规范问题（1 项） | 已闭环 | — | 2026-10-24 | 2026-11-11 | 2026-11-11 |
| Sitemap | [#76](https://atomgit.com/openeuler/docs-website/issues/76) openEuler 文档（openEuler-docs）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） | 已闭环 | [!200](https://atomgit.com/openeuler/docs-website/merge_requests/200)（已合并） | 2026-10-23 | 2026-11-12 | 2026-11-12 |
| Sitemap | [#85](https://atomgit.com/openeuler/docs-website/issues/85) openEuler 文档（openEuler-docs）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） | 已闭环 | — | 2026-11-12 | 2026-11-20 | 2026-11-20 |

## openGauss 官网（openGauss-portal）

| 维度 | Issue | 状态 | 关联 PR | 创建时间 | 闭环时间 | 最后更新 |
|------|-------|------|---------|----------|----------|----------|
| Daily Check | [#249](https://atomgit.com/opengauss/website/issues/249) opengauss/website: [sitemap-schema] 12项检查未通过 | 已闭环 | — | 2026-07-03 | 2026-07-20 | 2026-07-20 |
| Daily Check | [#252](https://atomgit.com/opengauss/website/issues/252) opengauss/website: [ssr-rendering] 6项检查未通过 | 已闭环 | — | 2026-07-03 | 2026-08-10 | 2026-08-10 |
| Daily Check | [#253](https://atomgit.com/opengauss/website/issues/253) opengauss/website: [link-anchor-check / 导航栏] 4项检查未通过 | 已闭环 | — | 2026-07-03 | 2026-07-29 | 2026-07-29 |
| Daily Check | [#254](https://atomgit.com/opengauss/website/issues/254) opengauss/website: [link-anchor-check / 卡片列表] 5项检查未通过 | 已闭环 | — | 2026-07-03 | 2026-07-29 | 2026-07-29 |
| Daily Check | [#255](https://atomgit.com/opengauss/website/issues/255) opengauss/website: [link-anchor-check / 其他] 1项检查未通过 | 已闭环 | — | 2026-07-03 | 2026-07-29 | 2026-07-29 |
| Daily Check | [#257](https://atomgit.com/opengauss/website/issues/257) opengauss/website: [link-anchor-check / 搜索] 2项检查未通过 | 已闭环 | — | 2026-07-03 | 2026-07-29 | 2026-07-29 |
| Daily Check | [#258](https://atomgit.com/opengauss/website/issues/258) opengauss/website: [link-anchor-check / 按钮组] 4项检查未通过 | 已闭环 | — | 2026-07-03 | 2026-07-29 | 2026-07-29 |
| Daily Check | [#265](https://atomgit.com/opengauss/website/issues/265) opengauss/website: [link-anchor-check / 标签页] 1项检查未通过 | 已闭环 | — | 2026-07-13 | 2026-07-28 | 2026-07-28 |
| Daily Check | [#266](https://atomgit.com/opengauss/website/issues/266) opengauss/website: [link-anchor-check / 轮播图] 1项检查未通过 | 已闭环 | — | 2026-07-14 | 2026-07-29 | 2026-07-29 |
| Daily Check | [#298](https://atomgit.com/opengauss/website/issues/298) opengauss/website: [link-anchor-check / 面包屑] 1项检查未通过 | 已闭环 | — | 2026-07-28 | 2026-07-29 | 2026-08-06 |
| Daily Check | [#303](https://atomgit.com/opengauss/website/issues/303) opengauss/website: [sitemap-schema] 1项检查未通过 | 已闭环 | — | 2026-07-29 | 2026-07-30 | 2026-08-06 |
| Daily Check | [#304](https://atomgit.com/opengauss/website/issues/304) opengauss/website: [tdk-schema-semantic] 1项检查未通过 | 已闭环 | — | 2026-07-29 | 2026-07-31 | 2026-08-06 |
| Daily Check | [#315](https://atomgit.com/opengauss/website/issues/315) opengauss/website: [tdk-schema-semantic] 6项检查未通过 | 已闭环 | — | 2026-08-01 | 2026-08-02 | 2026-08-03 |
| Daily Check | [#316](https://atomgit.com/opengauss/website/issues/316) opengauss/website: [link-anchor-check / 卡片列表] 5项检查未通过 | 已闭环 | — | 2026-08-02 | 2026-08-03 | 2026-08-06 |
| Daily Check | [#317](https://atomgit.com/opengauss/website/issues/317) opengauss/website: [link-anchor-check / 按钮组] 2项检查未通过 | 已闭环 | — | 2026-08-02 | 2026-08-03 | 2026-08-06 |
| Daily Check | [#318](https://atomgit.com/opengauss/website/issues/318) opengauss/website: [link-anchor-check / 搜索] 1项检查未通过 | 已闭环 | — | 2026-08-02 | 2026-08-03 | 2026-08-06 |
| Daily Check | [#321](https://atomgit.com/opengauss/website/issues/321) opengauss/website: [link-anchor-check / 导航栏] 5项检查未通过 | 已闭环 | — | 2026-08-04 | 2026-08-05 | 2026-08-06 |
| Daily Check | [#322](https://atomgit.com/opengauss/website/issues/322) opengauss/website: [link-anchor-check / 卡片列表] 1项检查未通过 | 已闭环 | — | 2026-08-04 | 2026-08-05 | 2026-08-06 |
| Daily Check | [#323](https://atomgit.com/opengauss/website/issues/323) opengauss/website: [tdk-schema-semantic] 2项检查未通过 | 已闭环 | — | 2026-08-04 | 2026-08-06 | 2026-08-06 |
| Daily Check | [#324](https://atomgit.com/opengauss/website/issues/324) opengauss/website: [link-anchor-check / 轮播图] 2项检查未通过 | 已闭环 | — | 2026-08-06 | 2026-08-08 | 2026-08-08 |
| Daily Check | [#325](https://atomgit.com/opengauss/website/issues/325) opengauss/website: [link-anchor-check / 搜索] 2项检查未通过 | 已闭环 | — | 2026-08-06 | 2026-08-07 | 2026-08-07 |
| Daily Check | [#326](https://atomgit.com/opengauss/website/issues/326) opengauss/website: [link-anchor-check / 卡片列表] 5项检查未通过 | 已闭环 | — | 2026-08-06 | 2026-08-08 | 2026-08-08 |
| Daily Check | [#327](https://atomgit.com/opengauss/website/issues/327) opengauss/website: [link-anchor-check / 按钮组] 1项检查未通过 | 已闭环 | — | 2026-08-06 | 2026-08-07 | 2026-08-07 |
| Daily Check | [#328](https://atomgit.com/opengauss/website/issues/328) opengauss/website: [link-anchor-check / 其他] 1项检查未通过 | 已闭环 | — | 2026-08-06 | 2026-08-07 | 2026-08-07 |
| Daily Check | [#329](https://atomgit.com/opengauss/website/issues/329) opengauss/website: [link-anchor-check / 导航栏] 4项检查未通过 | 已闭环 | — | 2026-08-07 | 2026-08-07 | 2026-08-13 |
| Daily Check | [#330](https://atomgit.com/opengauss/website/issues/330) opengauss/website: [tdk-schema-semantic] 5项检查未通过 | 已闭环 | — | 2026-08-07 | 2026-08-07 | 2026-08-13 |
| Daily Check | [#331](https://atomgit.com/opengauss/website/issues/331) opengauss/website: [link-anchor-check / 其他] 2项检查未通过 | 已闭环 | — | 2026-08-07 | 2026-08-08 | 2026-08-13 |
| Daily Check | [#333](https://atomgit.com/opengauss/website/issues/333) opengauss/website: [link-anchor-check / 导航栏] 3项检查未通过 | 已闭环 | — | 2026-08-10 | 2026-08-27 | 2026-08-27 |
| Daily Check | [#334](https://atomgit.com/opengauss/website/issues/334) opengauss/website: [tdk-schema-semantic] 4项检查未通过 | 已闭环 | — | 2026-08-10 | 2026-08-28 | 2026-08-28 |
| Daily Check | [#355](https://atomgit.com/opengauss/website/issues/355) opengauss/website: [link-anchor-check / 轮播图] 2项检查未通过 | 已闭环 | — | 2026-08-26 | 2026-08-27 | 2026-09-03 |
| Daily Check | [#356](https://atomgit.com/opengauss/website/issues/356) opengauss/website: [link-anchor-check / 卡片列表] 4项检查未通过 | 已闭环 | — | 2026-08-26 | 2026-08-27 | 2026-09-03 |
| Daily Check | [#357](https://atomgit.com/opengauss/website/issues/357) opengauss/website: [link-anchor-check / 其他] 1项检查未通过 | 已闭环 | — | 2026-08-26 | 2026-08-27 | 2026-09-03 |
| Daily Check | [#360](https://atomgit.com/opengauss/website/issues/360) opengauss/website: [ssr-rendering] 1项检查未通过 | 已闭环 | — | 2026-08-27 | 2026-10-20 | 2026-10-20 |
| Daily Check | [#367](https://atomgit.com/opengauss/website/issues/367) opengauss/website: [url-access] 162项检查未通过 | 已闭环 | — | 2026-09-01 | 2026-10-27 | 2026-10-27 |
| Daily Check | [#399](https://atomgit.com/opengauss/website/issues/399) opengauss/website: [sitemap-coverage] 4项检查未通过 | 已闭环 | — | 2026-09-30 | 2026-10-01 | 2026-10-01 |
| Daily Check | [#404](https://atomgit.com/opengauss/website/issues/404) opengauss/website: [sitemap-schema] 4项检查未通过 | 已闭环 | — | 2026-10-01 | 2026-10-27 | 2026-10-27 |
| Daily Check | [#442](https://atomgit.com/opengauss/website/issues/442) opengauss/website: [ssr-rendering] 4项检查未通过 | 已闭环 | — | 2026-10-21 | 2026-10-27 | 2026-10-27 |
| HTML Semantic | [#455](https://atomgit.com/opengauss/website/issues/455) openGauss 官网（openGauss-portal）：抽样页面 HTML 语义化检查发现 25 处规范问题 | open（未关闭） | — | 2026-10-28 | — | 2026-10-28 |
| Incremental TDK | [#520](https://atomgit.com/opengauss/website/issues/520) openGauss 官网（openGauss-portal）：34 个增量页面存在 title/description 缺失 | open（未关闭） | — | 2026-12-16 | — | 2026-12-22 |
| JSON-LD | [#448](https://atomgit.com/opengauss/website/issues/448) openGauss 官网（openGauss-portal）：JSON-LD 规范问题（1 类） | 已闭环 | — | 2026-10-24 | 2026-11-27 | 2026-11-27 |
| Link Check | [#464](https://atomgit.com/opengauss/website/issues/464) openGauss 官网（openGauss-portal）：发现 111 个失效链接 | open（未关闭） | — | 2026-11-03 | — | 2026-11-03 |
| TDK Duplicate | [#462](https://atomgit.com/opengauss/website/issues/462) openGauss 官网（openGauss-portal）：TDK title/description/keywords 存在重复或缺失 | 已闭环 | [!1873](https://atomgit.com/opengauss/website/merge_requests/1873)（已合并） | 2026-11-02 | 2026-11-18 | 2026-11-18 |
| TDK Duplicate | [#477](https://atomgit.com/opengauss/website/issues/477) openGauss 官网（openGauss-portal）：TDK title/description/keywords 存在重复或缺失 | open（未关闭） | — | 2026-11-20 | — | 2026-11-20 |

## openGauss 文档（openGauss-docs）

| 维度 | Issue | 状态 | 关联 PR | 创建时间 | 闭环时间 | 最后更新 |
|------|-------|------|---------|----------|----------|----------|
| Daily Check | [#12](https://atomgit.com/opengauss/docs-website/issues/12) opengauss/docs-website: 1项检查未通过 | 已闭环 | — | 2026-06-27 | 2026-07-28 | 2026-07-28 |
| Daily Check | [#14](https://atomgit.com/opengauss/docs-website/issues/14) opengauss/docs-website: [ssr-rendering] 1项检查未通过 | 已闭环 | — | 2026-07-04 | 2026-10-27 | 2026-10-27 |
| HTML Semantic | [#40](https://atomgit.com/opengauss/docs-website/issues/40) openGauss 文档（openGauss-docs）：抽样页面 HTML 语义化检查发现 21 处规范问题 | open（未关闭） | — | 2026-10-28 | — | 2026-12-16 |
| JSON-LD | [#37](https://atomgit.com/opengauss/docs-website/issues/37) openGauss 文档（openGauss-docs）：JSON-LD 规范问题（1 类） | open（未关闭） | — | 2026-10-24 | — | 2026-12-16 |
| llms.txt | [#36](https://atomgit.com/opengauss/docs-website/issues/36) openGauss 文档（openGauss-docs）：llms.txt 规范问题（1 项） | open（未关闭） | — | 2026-10-24 | — | 2026-12-16 |
| Sitemap | [#35](https://atomgit.com/opengauss/docs-website/issues/35) openGauss 文档（openGauss-docs）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） | open（未关闭） | — | 2026-10-23 | — | 2026-12-16 |

## MindSpore 官网（MindSpore-portal）

| 维度 | Issue | 状态 | 关联 PR | 创建时间 | 闭环时间 | 最后更新 |
|------|-------|------|---------|----------|----------|----------|
| Daily Check | [#186](https://atomgit.com/mindspore/mindspore-portal/issues/186) mindspore/mindspore-portal: [sitemap-tdk] 5项检查未通过 | 已闭环 | — | 2026-08-07 | 2026-10-27 | 2026-10-27 |
| Daily Check | [#187](https://atomgit.com/mindspore/mindspore-portal/issues/187) mindspore/mindspore-portal: [sitemap-schema] 52项检查未通过 | 已闭环 | — | 2026-08-07 | 2026-10-27 | 2026-10-27 |
| Daily Check | [#188](https://atomgit.com/mindspore/mindspore-portal/issues/188) mindspore/mindspore-portal: [url-access] 4项检查未通过 | 已闭环 | — | 2026-08-07 | 2026-10-27 | 2026-10-27 |
| Daily Check | [#210](https://atomgit.com/mindspore/mindspore-portal/issues/210) mindspore/mindspore-portal: [ssr-rendering] 1项检查未通过 | 已闭环 | — | 2026-08-27 | 2026-08-28 | 2026-08-28 |
| Daily Check | [#211](https://atomgit.com/mindspore/mindspore-portal/issues/211) mindspore/mindspore-portal: [tdk-schema-semantic] 3项检查未通过 | 已闭环 | — | 2026-08-27 | 2026-08-28 | 2026-08-28 |
| Daily Check | [#234](https://atomgit.com/mindspore/mindspore-portal/issues/234) mindspore/mindspore-portal: [ssr-rendering] 1项检查未通过 | 已闭环 | — | 2026-09-20 | 2026-09-21 | 2026-09-21 |
| Daily Check | [#267](https://atomgit.com/mindspore/mindspore-portal/issues/267) mindspore/mindspore-portal: [ssr-rendering] 1项检查未通过 | 已闭环 | — | 2026-10-10 | 2026-10-11 | 2026-10-11 |
| HTML Semantic | [#305](https://atomgit.com/mindspore/mindspore-portal/issues/305) MindSpore 官网（MindSpore-portal）：抽样页面 HTML 语义化检查发现 199 处规范问题 | open（未关闭） | [!1985](https://atomgit.com/mindspore/mindspore-portal/merge_requests/1985)（已合并） | 2026-10-28 | — | 2026-10-28 |
| Incremental JSON-LD | [#349](https://atomgit.com/mindspore/mindspore-portal/issues/349) MindSpore 官网（MindSpore-portal）：3 个增量页面存在 JSON-LD 硬性错误 | open（未关闭） | — | 2026-12-22 | — | 2026-12-22 |
| Incremental TDK | [#341](https://atomgit.com/mindspore/mindspore-portal/issues/341) MindSpore 官网（MindSpore-portal）：1 个增量页面存在 title/description 缺失 | open（未关闭） | — | 2026-12-15 | — | 2026-12-22 |
| JSON-LD | [#298](https://atomgit.com/mindspore/mindspore-portal/issues/298) MindSpore 官网（MindSpore-portal）：JSON-LD 规范问题（2 类） | open（未关闭） | — | 2026-10-26 | — | 2026-10-26 |
| Link Check | [#317](https://atomgit.com/mindspore/mindspore-portal/issues/317) MindSpore 官网（MindSpore-portal）：发现 962 个失效链接 | open（未关闭） | — | 2026-11-03 | — | 2026-11-03 |
| llms.txt | [#314](https://atomgit.com/mindspore/mindspore-portal/issues/314) MindSpore 官网（MindSpore-portal）：llms.txt 规范问题（1 项） | open（未关闭） | — | 2026-10-30 | — | 2026-10-30 |
| Sitemap | [#294](https://atomgit.com/mindspore/mindspore-portal/issues/294) MindSpore 官网（MindSpore-portal）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） | 已闭环 | [!2024](https://atomgit.com/mindspore/mindspore-portal/merge_requests/2024)（已合并） | 2026-10-23 | 2026-11-13 | 2026-11-13 |
| Sitemap | [#322](https://atomgit.com/mindspore/mindspore-portal/issues/322) MindSpore 官网（MindSpore-portal）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） | open（未关闭） | — | 2026-11-13 | — | 2026-11-13 |
| TDK Duplicate | [#315](https://atomgit.com/mindspore/mindspore-portal/issues/315) MindSpore 官网（MindSpore-portal）：TDK title/description/keywords 存在重复或缺失 | 已闭环 | [!2027](https://atomgit.com/mindspore/mindspore-portal/merge_requests/2027)（已合并） | 2026-11-02 | 2026-11-19 | 2026-11-19 |
| TDK Duplicate | [#327](https://atomgit.com/mindspore/mindspore-portal/issues/327) MindSpore 官网（MindSpore-portal）：TDK title/description/keywords 存在重复或缺失 | 已闭环 | — | 2026-11-20 | 2026-11-20 | 2026-11-20 |

## MindSpore 文档（MindSpore-docs）

| 维度 | Issue | 状态 | 关联 PR | 创建时间 | 闭环时间 | 最后更新 |
|------|-------|------|---------|----------|----------|----------|
| JSON-LD | [#2](https://atomgit.com/mindspore/website-docs/issues/2) MindSpore 文档（MindSpore-docs）：JSON-LD 规范问题（2 类） | open（未关闭） | — | 2026-10-24 | — | 2026-10-24 |
| llms.txt | [#1](https://atomgit.com/mindspore/website-docs/issues/1) MindSpore 文档（MindSpore-docs）：llms.txt 规范问题（1 项） | open（未关闭） | — | 2026-10-24 | — | 2026-10-24 |

## openUBMC 官网（openUBMC-portal）

| 维度 | Issue | 状态 | 关联 PR | 创建时间 | 闭环时间 | 最后更新 |
|------|-------|------|---------|----------|----------|----------|
| Daily Check | [#151](https://atomgit.com/openUBMC/website/issues/151) openUBMC/website: [sitemap-schema] 27项检查未通过 | open（未关闭） | — | 2026-08-07 | — | 2026-10-27 |
| Daily Check | [#152](https://atomgit.com/openUBMC/website/issues/152) openUBMC/website: [sitemap-tdk] 3项检查未通过 | open（未关闭） | — | 2026-08-07 | — | 2026-10-22 |
| Daily Check | [#153](https://atomgit.com/openUBMC/website/issues/153) openUBMC/website: [url-access] 209项检查未通过 | open（未关闭） | — | 2026-08-07 | — | 2026-10-22 |
| Daily Check | [#154](https://atomgit.com/openUBMC/website/issues/154) openUBMC/website: [link-anchor-check / 导航栏] 5项检查未通过 | open（未关闭） | — | 2026-08-07 | — | 2026-10-22 |
| Daily Check | [#155](https://atomgit.com/openUBMC/website/issues/155) openUBMC/website: [link-anchor-check / 侧边栏] 1项检查未通过 | open（未关闭） | — | 2026-08-07 | — | 2026-10-22 |
| Daily Check | [#156](https://atomgit.com/openUBMC/website/issues/156) openUBMC/website: [link-anchor-check / 搜索] 4项检查未通过 | open（未关闭） | — | 2026-08-07 | — | 2026-10-22 |
| Daily Check | [#157](https://atomgit.com/openUBMC/website/issues/157) openUBMC/website: [link-anchor-check / 卡片列表] 1项检查未通过 | open（未关闭） | — | 2026-08-07 | — | 2026-10-22 |
| Daily Check | [#158](https://atomgit.com/openUBMC/website/issues/158) openUBMC/website: [link-anchor-check / 轮播图] 2项检查未通过 | open（未关闭） | — | 2026-08-10 | — | 2026-10-22 |
| Daily Check | [#185](https://atomgit.com/openUBMC/website/issues/185) openUBMC/website: [ssr-rendering] 1项检查未通过 | open（未关闭） | — | 2026-08-30 | — | 2026-10-22 |
| HTML Semantic | [#318](https://atomgit.com/openUBMC/website/issues/318) openUBMC 官网（openUBMC-portal）：抽样页面 HTML 语义化检查发现 15 处规范问题 | open（未关闭） | — | 2026-10-28 | — | 2026-10-28 |
| Incremental TDK | [#400](https://atomgit.com/openUBMC/website/issues/400) openUBMC 官网（openUBMC-portal）：25 个增量页面存在 title/description 缺失 | open（未关闭） | — | 2026-12-18 | — | 2026-12-18 |
| JSON-LD | [#312](https://atomgit.com/openUBMC/website/issues/312) openUBMC 官网（openUBMC-portal）：JSON-LD 规范问题（1 类） | open（未关闭） | — | 2026-10-24 | — | 2026-11-13 |
| Link Check | [#330](https://atomgit.com/openUBMC/website/issues/330) openUBMC 官网（openUBMC-portal）：发现 116 个失效链接 | open（未关闭） | — | 2026-11-03 | — | 2026-11-03 |
| Sitemap | [#308](https://atomgit.com/openUBMC/website/issues/308) openUBMC 官网（openUBMC-portal）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） | open（未关闭） | — | 2026-10-23 | — | 2026-11-13 |
| TDK Duplicate | [#329](https://atomgit.com/openUBMC/website/issues/329) openUBMC 官网（openUBMC-portal）：TDK title/description/keywords 存在重复或缺失 | 已闭环 | [!449](https://atomgit.com/openUBMC/website/merge_requests/449)（已合并） | 2026-11-02 | 2026-11-26 | 2026-11-26 |
| TDK Duplicate | [#358](https://atomgit.com/openUBMC/website/issues/358) openUBMC 官网（openUBMC-portal）：TDK title/description/keywords 存在重复或缺失 | open（未关闭） | — | 2026-11-27 | — | 2026-11-27 |
| 优化 | [#285](https://atomgit.com/openUBMC/website/issues/285) ：内链整改：入口薄弱页面补链 + 正文断链修复 | open（未关闭） | — | 2026-10-15 | — | 2026-10-15 |

## openUBMC 文档（openUBMC-docs）

| 维度 | Issue | 状态 | 关联 PR | 创建时间 | 闭环时间 | 最后更新 |
|------|-------|------|---------|----------|----------|----------|
| HTML Semantic | [#25](https://atomgit.com/openUBMC/docs-website/issues/25) openUBMC 文档（openUBMC-docs）：抽样页面 HTML 语义化检查发现 2 处规范问题 | open（未关闭） | — | 2026-10-28 | — | 2026-10-28 |
| JSON-LD | [#24](https://atomgit.com/openUBMC/docs-website/issues/24) openUBMC 文档（openUBMC-docs）：JSON-LD 规范问题（1 类） | open（未关闭） | — | 2026-10-26 | — | 2026-10-26 |
| llms.txt | [#23](https://atomgit.com/openUBMC/docs-website/issues/23) openUBMC 文档（openUBMC-docs）：llms.txt 规范问题（1 项） | open（未关闭） | — | 2026-10-24 | — | 2026-10-24 |
| TDK Duplicate | [#28](https://atomgit.com/openUBMC/docs-website/issues/28) openUBMC 文档（openUBMC-docs）：TDK title/description/keywords 存在重复或缺失 | open（未关闭） | — | 2026-11-02 | — | 2026-11-02 |

## UnifiedBus（UnifiedBus）

| 维度 | Issue | 状态 | 关联 PR | 创建时间 | 闭环时间 | 最后更新 |
|------|-------|------|---------|----------|----------|----------|
| HTML Semantic | [#118](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/118) UnifiedBus（UnifiedBus）：抽样页面 HTML 语义化检查发现 9 处规范问题 | open（未关闭） | — | 2026-10-28 | — | 2026-10-28 |
| JSON-LD | [#113](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/113) UnifiedBus（UnifiedBus）：JSON-LD 规范问题（1 类） | 已闭环 | — | 2026-10-24 | 2026-10-26 | 2026-10-26 |
| Sitemap | [#109](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/109) UnifiedBus（UnifiedBus）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） | 已闭环 | [!663](https://atomgit.com/unifiedbus/UnifiedBus-portal/merge_requests/663)（已合并） | 2026-10-23 | 2026-11-12 | 2026-11-12 |
| Sitemap | [#128](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/128) UnifiedBus（UnifiedBus）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） | open（未关闭） | — | 2026-11-12 | — | 2026-11-12 |
| TDK Duplicate | [#122](https://atomgit.com/unifiedbus/UnifiedBus-portal/issues/122) UnifiedBus（UnifiedBus）：TDK title/description/keywords 存在重复或缺失 | open（未关闭） | — | 2026-11-02 | — | 2026-11-02 |

## UnifiedBus-docs（UnifiedBus-docs）

| 维度 | Issue | 状态 | 关联 PR | 创建时间 | 闭环时间 | 最后更新 |
|------|-------|------|---------|----------|----------|----------|
| llms.txt | [#11](https://atomgit.com/unifiedbus/docs/issues/11) UnifiedBus-docs（UnifiedBus-docs）：llms.txt 规范问题（1 项） | open（未关闭） | — | 2026-12-08 | — | 2026-12-08 |
| Sitemap | [#10](https://atomgit.com/unifiedbus/docs/issues/10) UnifiedBus-docs（UnifiedBus-docs）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） | open（未关闭） | — | 2026-12-07 | — | 2026-12-07 |
| TDK Duplicate | [#9](https://atomgit.com/unifiedbus/docs/issues/9) UnifiedBus-docs（UnifiedBus-docs）：TDK title/description/keywords 存在重复或缺失 | open（未关闭） | — | 2026-12-07 | — | 2026-12-07 |

## HiFloat（HiFloat）

| 维度 | Issue | 状态 | 关联 PR | 创建时间 | 闭环时间 | 最后更新 |
|------|-------|------|---------|----------|----------|----------|
| HTML Semantic | [#47](https://atomgit.com/hifloat/hifloat-portal/issues/47) HiFloat（HiFloat）：抽样页面 HTML 语义化检查发现 22 处规范问题 | open（未关闭） | — | 2026-10-28 | — | 2026-10-28 |
| Incremental JSON-LD | [#69](https://atomgit.com/hifloat/hifloat-portal/issues/69) HiFloat（HiFloat）：1 个增量页面存在 JSON-LD 硬性错误 | open（未关闭） | — | 2026-12-13 | — | 2026-12-20 |
| Incremental TDK | [#71](https://atomgit.com/hifloat/hifloat-portal/issues/71) HiFloat（HiFloat）：2 个增量页面存在 title/description 缺失 | open（未关闭） | — | 2026-12-22 | — | 2026-12-22 |
| JSON-LD | [#46](https://atomgit.com/hifloat/hifloat-portal/issues/46) HiFloat（HiFloat）：JSON-LD 规范问题（1 类） | open（未关闭） | — | 2026-10-26 | — | 2026-10-26 |
| llms.txt | [#45](https://atomgit.com/hifloat/hifloat-portal/issues/45) HiFloat（HiFloat）：llms.txt 规范问题（1 项） | open（未关闭） | — | 2026-10-24 | — | 2026-10-24 |
| Sitemap | [#44](https://atomgit.com/hifloat/hifloat-portal/issues/44) HiFloat（HiFloat）：sitemap 属性规范问题（错误 0 类 / 告警 1 类） | open（未关闭） | — | 2026-10-23 | — | 2026-10-23 |
| TDK Duplicate | [#59](https://atomgit.com/hifloat/hifloat-portal/issues/59) HiFloat（HiFloat）：TDK title/description/keywords 存在重复或缺失 | open（未关闭） | — | 2026-11-02 | — | 2026-11-02 |
