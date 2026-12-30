# 开发者 Issue 闭环看板

> 本文件由 `dashboards/collect-developer-issues.mjs` 自动生成（GitHub Action 定时执行，默认每 3 小时：北京时间 07 / 10 / 13 / 16 / 19 / 22 点），请勿手动编辑。
> 生成时间：2026-12-30T03:34:19.403Z
> 统计窗口：**2026-12-28**（北京时间当日 00:00）起创建的 issue；窗口起点与 SLA 阈值在 `checks/config/issue-sla.json` 配置。
> 仓库范围：`checks/config/services.json`（源自 项目信息.xlsx）；github.com 仓库走 GitHub API，gitcode / gitee / atomgit 仓库按 AtomGit 同名镜像采集。
> 关键词划归：标题/正文命中 `checks/config/issue-routing.json` 规则的 issue（如 [GEO *] / 【GEO】）计入规则指定的责任人，不再计入原仓库责任人。
> 与 [GEO Issue 看板](issues-dashboard.md) 相互独立：本看板面向**全部 issue** 的开发者闭环考核，而非 `[GEO *]` 整改 issue。

## 责任人总览

| 责任人 | 仓库 | 窗口内 issue | 未关闭 | 已闭环 | 闭环率（≥80%） | 响应≤24h² | 平均响应 | 超时未响应 | 闭环≤120h³ | 平均闭环 | 超时未闭环 | 综合 |
|------|------|------|------|------|------|------|------|------|------|------|------|------|
| 黄世俊<br>[@HuangSJ-TY](https://github.com/HuangSJ-TY) · [@persimmonzzz](https://atomgit.com/persimmonzzz) | 6 | 11 | 5 | 6 | 55%（6/11）❌ | — | — | 1 | 100%（6/6） | 1.2h | 0 | ❌ |
| 黄泽麟<br>[@cctvcat](https://github.com/cctvcat) · [@cctvcat](https://atomgit.com/cctvcat) | 6 | 4 | 2 | 2 | 50%（2/4）❌ | — | — | 0 | 100%（2/2） | 0.5h | 0 | ❌ |
| 刘勇<br>[@liuy2000139](https://github.com/liuy2000139) · [@liuyong2000139](https://atomgit.com/liuyong2000139) | 7 | 5 | 5 | 0 | 0%（0/5）❌ | — | — | 4 | — | — | 0 | ❌ |
| 吴培聪<br>[@piecong](https://github.com/piecong) · [@piecong](https://atomgit.com/piecong) | 3 | 2 | 2 | 0 | 0%（0/2）❌ | — | — | 0 | — | — | 0 | ❌ |
| 张峻玮<br>[@zjwmiao](https://github.com/zjwmiao) · [@jwzmiao](https://atomgit.com/jwzmiao) | 5 | 7 | 2 | 5 | 71%（5/7）❌ | — | — | 1 | 100%（5/5） | 4.6h | 0 | ❌ |
| 周琪<br>[@sky-winter](https://github.com/sky-winter) · [@sky-winter](https://atomgit.com/sky-winter) | 6 | 18 | 12 | 6 | 33%（6/18）❌ | — | — | 1 | 100%（6/6） | 1.2h | 0 | ❌ |
| 龚壮邦<br>[@gzbang](https://github.com/gzbang) · [@gzbang](https://atomgit.com/gzbang) | 0 | 0 | 0 | 0 | — | — | — | 0 | — | — | 0 | — |
| 贾森森<br>[@wuming230](https://github.com/wuming230) · [@jiasensen](https://atomgit.com/jiasensen) | 0 | 0 | 0 | 0 | — | — | — | 0 | — | — | 0 | — |

> ² 响应达标率 = 首次响应 ≤ 24h 的 issue / 已响应 issue（分母不含评论拉取失败者；目标 100%）。
> ³ 闭环达标率 = 闭环时长 ≤ 120h 的 issue / 已闭环 issue（目标 100%）。
> 仓库列（🔄n）= 另有 n 个非名下仓库的 issue 按关键词划归计入本行指标（规则：checks/config/issue-routing.json）。
> 综合标记：❌ 闭环率 < 80% ｜ 🟡 闭环率达标但存在超时未响应 / 超时未闭环 ｜ ✅ 全部达标 ｜ ⚠️ 名下仓库全部采集失败 ｜ — 窗口内无 issue。

## 黄世俊

> 平台账号：GitHub [@HuangSJ-TY](https://github.com/HuangSJ-TY) · AtomGit [@persimmonzzz](https://atomgit.com/persimmonzzz)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

### openEuler 官网（openeuler/openEuler-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#428](https://atomgit.com/openeuler/openEuler-portal/issues/428) 发布openEuler LTS SP5 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 20.2h | 🟢 |
| [#430](https://atomgit.com/openeuler/openEuler-portal/issues/430) 年报入口 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 0.9h | 🟢 |
| [#432](https://atomgit.com/openeuler/openEuler-portal/issues/432) 更新官网社区简介PPT | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 0.4h | 🟢 |
| [#424](https://atomgit.com/openeuler/openEuler-portal/issues/424) 更新Linux Magazine PDF内容 | 已闭环 | 2026-12-28 | —（未响应） | — | — | 3.4h | ✅ |
| [#425](https://atomgit.com/openeuler/openEuler-portal/issues/425) 下架峰会 banner | 已闭环 | 2026-12-28 | —（未响应） | — | — | 0.4h | ✅ |
| [#426](https://atomgit.com/openeuler/openEuler-portal/issues/426) 更新编辑插件 sdk 版本 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 0.7h | ✅ |
| [#427](https://atomgit.com/openeuler/openEuler-portal/issues/427) feat:添加插件部署脚本构建命令 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 0.8h | ✅ |
| [#429](https://atomgit.com/openeuler/openEuler-portal/issues/429) 官网linux magazine更新 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 1.4h | ✅ |
| [#431](https://atomgit.com/openeuler/openEuler-portal/issues/431) 升级编辑插件 sdk | 已闭环 | 2026-12-30 | —（未响应） | — | — | 0.5h | ✅ |

### openEuler 软件中心（openeuler/easy-software · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### openEuler 软件包贡献（opensourceways/software-package-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### openEuler lfs大文件服务（opensourceways/lfs-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### openEuler 会议转文字服务（opensourceways/easywhisperx-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### 基础设施服务 通用会议（opensourceways/meeting-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#200](https://github.com/opensourceways/meeting-website/issues/200) [任务]: 新增2026年报入口 | 未关闭 | 2026-12-28 | —（未响应） | — | — | 开启 47.8h | 🔴 超24h未响应 |
| [#201](https://github.com/opensourceways/meeting-website/issues/201) [任务]: CANN/Ascend/Boostkit/Hpckit会议平台从接口获取 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 20.4h | 🟢 |

## 黄泽麟

> 平台账号：GitHub [@cctvcat](https://github.com/cctvcat) · AtomGit [@cctvcat](https://atomgit.com/cctvcat)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

### openEuler 文档（openeuler/docs-website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### openEuler 文档插件（opensourceways/vscode-doc-tools · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### openGauss 文档（opengauss/docs-website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### MindSpore 官网（mindspore/mindspore-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#352](https://atomgit.com/mindspore/mindspore-portal/issues/352) [任务]: 昇思MindSpore官网增加电信专区专属页面 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 16.5h | 🟢 |
| [#354](https://atomgit.com/mindspore/mindspore-portal/issues/354) [任务]:年报+元旦banner | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 1.8h | 🟢 |
| [#351](https://atomgit.com/mindspore/mindspore-portal/issues/351) [任务]: 修改文档图片宽度 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 0.2h | ✅ |
| [#353](https://atomgit.com/mindspore/mindspore-portal/issues/353) [任务]: 2.12.0安装命令 | 已闭环 | 2026-12-30 | —（未响应） | — | — | 0.8h | ✅ |

### MindSpore 文档（mindspore/website-docs · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### 基础设施服务 vLLM看板（opensourceways/vLLM-dashboard-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

## 刘勇

> 平台账号：GitHub [@liuy2000139](https://github.com/liuy2000139) · AtomGit [@liuyong2000139](https://atomgit.com/liuyong2000139)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

### openEuler Quick Issue（openeuler/quick-issue · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### openEuler 兼容性测评（opensourceways/certification-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### openUBMC 官网（openUBMC/website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#418](https://atomgit.com/openUBMC/website/issues/418) [任务]: 刷新 25.12 LTS SP4 源码包制品元数据（制品重传后实测值） | 未关闭 | 2026-12-28 | —（未响应） | — | — | 开启 2.1d | 🔴 超24h未响应 |
| [#419](https://atomgit.com/openUBMC/website/issues/419) [任务]: 新增 2027 元旦首页 banner | 未关闭 | 2026-12-28 | —（未响应） | — | — | 开启 43.8h | 🔴 超24h未响应 |
| [#420](https://atomgit.com/openUBMC/website/issues/420) [任务]: 2026 开源年会 banner 下掉「立即报名」按钮 | 未关闭 | 2026-12-28 | —（未响应） | — | — | 开启 43.1h | 🔴 超24h未响应 |
| [#421](https://atomgit.com/openUBMC/website/issues/421) [任务]: 发布新闻《服务器管理南向接口规范落地，首批 11 家部件厂商通过 openUBMC 社区南向部件自适配测评》等 2 篇 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 25.9h | 🔴 超24h未响应 |
| [#422](https://atomgit.com/openUBMC/website/issues/422) [任务]: 峰会页下掉「立即报名」按钮、兼容页协议版本筛选支持输入、导航动态快捷卡更新 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 16.4h | 🟢 |

### openUBMC 文档（openUBMC/docs-website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### UnifiedBus 官网（unifiedbus/UnifiedBus-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### UnifiedBus 资源（unifiedbus/resources · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### 基础设施服务 CLA服务（opensourceways/app-cla-webui · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

## 吴培聪

> 平台账号：GitHub [@piecong](https://github.com/piecong) · AtomGit [@piecong](https://atomgit.com/piecong)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

### HiFloat 官网（hifloat/hifloat-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#72](https://atomgit.com/hifloat/hifloat-portal/issues/72) 【任务】新增社区成员展示 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 16.6h | 🟢 |
| [#73](https://atomgit.com/hifloat/hifloat-portal/issues/73) 【任务】社区活动展示优化 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 16.6h | 🟢 |

### HiFloat 资源（hifloat/resources · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### HiFloat 文档（hifloat/docs-website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

## 张峻玮

> 平台账号：GitHub [@zjwmiao](https://github.com/zjwmiao) · AtomGit [@jwzmiao](https://atomgit.com/jwzmiao)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

### openEuler 消息中心（opensourceways/message-manager-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### openEuler 贡献看板（openeuler/opendesign-datastat · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### openGauss 官网（opengauss/website · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#537](https://atomgit.com/opengauss/website/issues/537) [任务]: <修改30篇新闻> | 未关闭 | 2026-12-28 | —（未响应） | — | — | 开启 42.2h | 🔴 超24h未响应 |
| [#538](https://atomgit.com/opengauss/website/issues/538) [任务]: 新增2027元旦首页banner | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 19.9h | 🟢 |
| [#534](https://atomgit.com/opengauss/website/issues/534) [任务]: 移除重复用户案例文档、修复首页用户案例文档分类tab初始选中第二项问题 | 已闭环 | 2026-12-28 | —（未响应） | — | — | 7.3h | ✅ |
| [#535](https://atomgit.com/opengauss/website/issues/535) [任务]: fix: 开源实习页面增加实习步骤内容的数据抽取 | 已闭环 | 2026-12-28 | —（未响应） | — | — | 0.2h | ✅ |
| [#536](https://atomgit.com/opengauss/website/issues/536) [任务]: 移除首页banner26峰会报名按钮；峰会页面报名按钮该精彩回顾 | 已闭环 | 2026-12-28 | —（未响应） | — | — | 2.1h | ✅ |
| [#539](https://atomgit.com/opengauss/website/issues/539) [任务]: 窄屏时会初始渲染桌面端header样式 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 0.2h | ✅ |
| [#540](https://atomgit.com/opengauss/website/issues/540) [任务]: 生命周期页面英文版翻译 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 13.1h | ✅ |

### openGauss 博客（opengauss/blog · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### 基础设施服务 对内贡献看板（opensourceways/datastat-manage-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

## 周琪

> 平台账号：GitHub [@sky-winter](https://github.com/sky-winter) · AtomGit [@sky-winter](https://atomgit.com/sky-winter)（ID 在 checks/config/developers.json 维护，未配置时首次响应按降级口径）

### openEuler 官网（openeuler/openEuler-portal · atomgit）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#428](https://atomgit.com/openeuler/openEuler-portal/issues/428) 发布openEuler LTS SP5 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 20.2h | 🟢 |
| [#430](https://atomgit.com/openeuler/openEuler-portal/issues/430) 年报入口 | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 0.9h | 🟢 |
| [#432](https://atomgit.com/openeuler/openEuler-portal/issues/432) 更新官网社区简介PPT | 未关闭 | 2026-12-30 | —（未响应） | — | — | 开启 0.4h | 🟢 |
| [#424](https://atomgit.com/openeuler/openEuler-portal/issues/424) 更新Linux Magazine PDF内容 | 已闭环 | 2026-12-28 | —（未响应） | — | — | 3.4h | ✅ |
| [#425](https://atomgit.com/openeuler/openEuler-portal/issues/425) 下架峰会 banner | 已闭环 | 2026-12-28 | —（未响应） | — | — | 0.4h | ✅ |
| [#426](https://atomgit.com/openeuler/openEuler-portal/issues/426) 更新编辑插件 sdk 版本 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 0.7h | ✅ |
| [#427](https://atomgit.com/openeuler/openEuler-portal/issues/427) feat:添加插件部署脚本构建命令 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 0.8h | ✅ |
| [#429](https://atomgit.com/openeuler/openEuler-portal/issues/429) 官网linux magazine更新 | 已闭环 | 2026-12-29 | —（未响应） | — | — | 1.4h | ✅ |
| [#431](https://atomgit.com/openeuler/openEuler-portal/issues/431) 升级编辑插件 sdk | 已闭环 | 2026-12-30 | —（未响应） | — | — | 0.5h | ✅ |

### openEuler 个人中心（opensourceways/oneid-workbench-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### 基础设施服务 通用会议（opensourceways/meeting-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#200](https://github.com/opensourceways/meeting-website/issues/200) [任务]: 新增2026年报入口 | 未关闭 | 2026-12-28 | —（未响应） | — | — | 开启 47.8h | 🔴 超24h未响应 |
| [#201](https://github.com/opensourceways/meeting-website/issues/201) [任务]: CANN/Ascend/Boostkit/Hpckit会议平台从接口获取 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 20.4h | 🟢 |

### 基础设施服务 华为账号（opensourceways/hwid-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

### 基础设施服务 账号服务（opensourceways/oneid-website · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

| Issue | 状态 | 创建时间 | 首次响应 | 响应人 | 响应时长 | 闭环时长 / 龄期 | SLA |
|------|------|----------|----------|--------|----------|----------------|-----|
| [#388](https://github.com/opensourceways/oneid-website/issues/388) CVE-2026-159117 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 6.7h | 🟢 |
| [#389](https://github.com/opensourceways/oneid-website/issues/389) CVE-2026-161164 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 6.7h | 🟢 |
| [#390](https://github.com/opensourceways/oneid-website/issues/390) CVE-2026-159116 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 6.7h | 🟢 |
| [#391](https://github.com/opensourceways/oneid-website/issues/391) CVE-2026-159119 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 6.7h | 🟢 |
| [#392](https://github.com/opensourceways/oneid-website/issues/392) CVE-2026-159084 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 6.7h | 🟢 |
| [#394](https://github.com/opensourceways/oneid-website/issues/394) CVE-2026-159118 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 6.7h | 🟢 |
| [#393](https://github.com/opensourceways/oneid-website/issues/393) CVE-2026-159115 | 未关闭 | 2026-12-29 | —（未响应） | — | — | 开启 6.7h | 🟢 |

### 基础设施服务 论坛（opensourceways/discourse-fully · github）

> 首次响应口径：责任人账号首条回复（归因模式，其自建 issue 的本人操作评论如 /accept 也计为响应；ID 见 checks/config/developers.json）

_统计窗口内无 issue。_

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
