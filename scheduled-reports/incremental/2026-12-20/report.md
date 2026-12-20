# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-20

- 运行时间：2026-12-20T13:05:11.921Z｜模式：incrementalCheck 全部项目 --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| openUBMC-portal | —→0f8437faf4 | 0 | 3 | 0 | 25 | 0 | tdk:unchanged jsonld:none |
| HiFloat | —→0472bb5915 | 0 | 54 | 0 | 2 | 1 | tdk:query-failed jsonld:updated |

## openUBMC 官网（openUBMC-portal）

- 源码：`—` → `0f8437faf4`（main）｜状态：analyzed
- dist 页面 291 个（无 main 兜底 9，路由归并异常 0）｜本轮单页检查 3 页（错误页 0·告警页 3·干净 0）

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
| `/zh/version/26.09/` | description 跨页重复（与 /zh/version/latest/）："作为26年第3个创新版本，openUBMC 26.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `e364ef00a3` |
| `/zh/version/latest/` | description 跨页重复（与 /zh/version/26.09/）："作为26年第3个创新版本，openUBMC 26.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `f0d3edf1c6` |
| `/zh/whitepapers/openUBMC 26.12 LTS 白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："openUBMC" | 2026-12-15 | `b6818e88ad` |
| `/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 26.12 LTS 白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 LTS 白皮书/）："openUBMC" | 2026-12-15 | `b6818e88ad` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 3 页）

| 页面 | 告警 |
|------|------|
| `/en/sig/apply/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener |
| `/en/version/25-12-LTS-SP3/` | jsonld:本页无 JSON-LD 合法块；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/zh/sig/apply/` | a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性；structure:2 个 h1（应唯一） |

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
