# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-15

- 运行时间：2026-12-15T03:18:00.081Z｜模式：incrementalCheck 全部项目 --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| MindSpore-portal | —→a5e45dc94a | 1 | 21 | 0 | 1 | 0 | tdk:created jsonld:none |
| openUBMC-portal | —→b6818e88ad | 2 | 202 | 0 | 16 | 0 | tdk:query-failed jsonld:none |
| HiFloat | —→cf9946521c | 0 | 7 | 0 | 0 | 1 | tdk:none jsonld:unchanged |

## MindSpore 官网（MindSpore-portal）

- 源码：`—` → `a5e45dc94a`（master）｜状态：analyzed
- dist 页面 2352 个（无 main 兜底 8，路由归并异常 0）｜本轮单页检查 22 页（错误页 1·告警页 21·干净 0）

### 增量页 TDK 缺失（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/` | description 跨页重复（与 /news/detail/）："华为开源自研AI框架MindSpore。自动微分、并行加持，一次训练，可多场景部署。支持端边云全场景的深度学习训练推理框…" | 2026-12-15 | `a5e45dc94a` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/technology-blogs/zh/2026-12-14/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:7 个 img 无 alt 属性 |
| `/activities/zh/mindspore-internship-2025-09/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:8 个 img 无 alt 属性 |
| `/calendar/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:4 个 img 无 alt 属性 |
| `/technology-blogs/zh/1040/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:24 个 img 无 alt 属性 |
| `/technology-blogs/zh/951/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:14 个 img 无 alt 属性 |
| `/version-updates/zh/1462/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/activities/zh/summit-achievement-2024/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/technology-blogs/zh/949/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:14 个 img 无 alt 属性 |
| `/technology-blogs/zh/961/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:8 个 img 无 alt 属性 |
| `/activities/zh/gosim-hangzhou-2025-sglang/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:5 个 img 无 alt 属性 |
| `/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:191 个 img 无 alt 属性 |
| `/news/en/3412/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/970/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/en/1077/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:7 个 img 无 alt 属性 |
| `/technology-blogs/en/3442/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:11 个 img 无 alt 属性 |
| `/technology-blogs/zh/955/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:135 个 img 无 alt 属性 |
| `/technology-blogs/zh/973/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:26 个 img 无 alt 属性 |
| `/version-updates/en/3817/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/activities/zh/summit-2025/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/news/en/3612/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |

## openUBMC 官网（openUBMC-portal）

- 源码：`—` → `b6818e88ad`（main）｜状态：analyzed
- dist 页面 289 个（无 main 兜底 9，路由归并异常 0）｜本轮单页检查 204 页（错误页 16·告警页 188·干净 0）

### 增量页 TDK 缺失（台账 16 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/zh/blogs/cla/` | description 跨页重复（与 /en/blogs/cla/）："CLA 是 Contributor License Agreement 的缩写，一般翻译为贡献者许可协议。" | 2026-12-15 | `b6818e88ad` |
| `/zh/blogs/contribution-guide/` | description 跨页重复（与 /en/blogs/contribution-guide/）："注册openUBMC账号，成为社区的一员" | 2026-12-15 | `b6818e88ad` |
| `/zh/blogs/sig-meeting-guide/` | description 跨页重复（与 /en/blogs/sig-meeting-guide/）："openUBMC 开源社区按照不同的SIG（Special Interest Group）来组织开发及版本相关工作。" | 2026-12-15 | `b6818e88ad` |
| `/zh/download/community/detail/openUBMC 25.12 LTS SP4/` | description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 LTS 白皮书/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："openUBMC" | 2026-12-15 | `b6818e88ad` |
| `/zh/news/202511-docs-update/` | description 跨页重复（与 /zh/news/202611-docs-update/）："快来看看文档中心11月又做了哪些更新吧！" | 2026-12-15 | `b6818e88ad` |
| `/zh/news/202611-docs-update/` | description 跨页重复（与 /zh/news/202511-docs-update/）："快来看看文档中心11月又做了哪些更新吧！" | 2026-12-15 | `b6818e88ad` |
| `/zh/news/community-operation-report1-3/` | description 跨页重复（与 /zh/news/community-opration-report4/）："2026年第一季度，openUBMC社区在技术迭代与生态建设上取得扎实进展。" | 2026-12-15 | `b6818e88ad` |
| `/zh/news/community-opration-report4/` | description 跨页重复（与 /zh/news/community-operation-report1-3/）："2026年第一季度，openUBMC社区在技术迭代与生态建设上取得扎实进展。" | 2026-12-15 | `b6818e88ad` |
| `/zh/version/1.0.0/` | description 跨页重复（与 /en/version/1.0.0/、/en/version/latest/）："openUBMC 是一款架构领先、开发友好、开放标准的开源 BMC。采用协议“木兰宽松许可证”（Mulan PSL V2…" | 2026-12-15 | `b6818e88ad` |
| `/zh/version/25.03/` | description 跨页重复（与 /en/version/25.03/）："作为25年首版本，openUBMC 25.03 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以自由复制…" | 2026-12-15 | `b6818e88ad` |
| `/zh/version/25.06/` | description 跨页重复（与 /en/version/25.06/）："作为25年第二个创新版本，openUBMC 25.06 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `b6818e88ad` |
| `/zh/version/25.09/` | description 跨页重复（与 /en/version/25.09/）："作为25年第三个创新版本，openUBMC 25.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `b6818e88ad` |
| `/zh/version/26.09/` | description 跨页重复（与 /zh/version/latest/）："作为26年第3个创新版本，openUBMC 26.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `b6818e88ad` |
| `/zh/version/latest/` | description 跨页重复（与 /zh/version/26.09/）："作为26年第3个创新版本，openUBMC 26.09 采用木兰宽松许可证 2.0（Mulan PSL v2），用户可以…" | 2026-12-15 | `b6818e88ad` |
| `/zh/whitepapers/openUBMC 26.12 LTS 白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/）："openUBMC" | 2026-12-15 | `b6818e88ad` |
| `/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/` | title 跨页重复（与 /zh/whitepapers/openUBMC 26.12 LTS 白皮书/）："白皮书详情 \\| 白皮书 \\| openUBMC社区"；description 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/download/community/detail/openUBMC 25.12 LTS SP4/、/zh/whitepapers/openUBMC 26.12 LTS 白皮书/）："openUBMC" | 2026-12-15 | `b6818e88ad` |

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/zh/whitepapers/openUBMC 26.12 LTS 白皮书/` | jsonld:本页无 JSON-LD 合法块；structure:无 h1；structure:无 main 元素；tdk:keywords 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/en/version/25-12-LTS-SP4/、/zh/course/ 等 5 页）："openUBMC" |
| `/zh/whitepapers/openUBMC 服务器硬件遥测技术白皮书/` | jsonld:本页无 JSON-LD 合法块；structure:无 h1；structure:无 main 元素；tdk:keywords 跨页重复（与 /en/download/community/detail/openUBMC 25.12 LTS SP4/、/en/version/25-12-LTS-SP4/、/zh/course/ 等 5 页）："openUBMC" |
| `/en/sig/apply/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener |
| `/en/version/25-12-LTS-SP3/` | jsonld:本页无 JSON-LD 合法块；a-tag:2 个空/# href；a-tag:9 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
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
| `/zh/blogs/2506-bmc-studio/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/Algorithm Explained/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |
| `/zh/blogs/BMC-supernode/` | jsonld:BlogPosting 缺 Google 必填属性 image；jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:TechArticle：publisher 缺少 logo |

## HiFloat（HiFloat）

- 源码：`—` → `cf9946521c`（main）｜状态：analyzed
- dist 页面 65 个（无 main 兜底 11，路由归并异常 0）｜本轮单页检查 7 页（错误页 1·告警页 6·干净 0）

### 增量页 TDK 缺失（台账 0 页）

（无）

### 增量页 JSON-LD 硬性错误（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/space/` | @context 异常：@context 异常: 缺失 | 2026-12-12 | `cf9946521c` |

### 告警参考（未入台账，前 7 页）

| 页面 | 告警 |
|------|------|
| `/en/search/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/space/` | a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/technical/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/activity/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:3 个 _blank 外链缺 rel=noopener；image-alt:4 个 img alt 为空串 |
| `/zh/search/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/space/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url |
| `/zh/technical/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
