# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-11

- 运行时间：2026-12-11T04:26:38.213Z｜模式：incrementalCheck 全部项目 --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| openGauss-portal | —→880eca8032 | 0 | 7 | 0 | 0 | 0 | tdk:none jsonld:none |
| MindSpore-portal | —→c4aa655a3a | 0 | 16 | 0 | 0 | 0 | tdk:none jsonld:none |

## openGauss 官网（openGauss-portal）

- 源码：`—` → `880eca8032`（v2）｜状态：analyzed
- dist 页面 1295 个（无 main 兜底 2，路由归并异常 0）｜本轮单页检查 7 页（错误页 0·告警页 7·干净 0）

### 增量页 TDK 缺失（台账 0 页）

（无）

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 7 页）

| 页面 | 告警 |
|------|------|
| `/zh/sig/role-description/` | image-alt:10 个 img alt 为空串 |
| `/zh/summit/devday2022/` | jsonld:Event 缺 Google 必填属性 location；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url |
| `/zh/` | jsonld:SoftwareApplication 缺 Google 必填属性 operatingSystem；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:WebSite：缺少 inLanguage(中文站应为 zh-CN)；image-alt:23 个 img 无 alt 属性 |
| `/zh/sig/apply/` | image-alt:3 个 img alt 为空串 |
| `/zh/sig/sig-list/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/zh/summit/summit2022/` | jsonld:Event 缺 Google 必填属性 location；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url |
| `/zh/summit/summit2026/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个 _blank 外链缺 rel=noopener；image-alt:11 个 img alt 为空串 |

## MindSpore 官网（MindSpore-portal）

- 源码：`—` → `c4aa655a3a`（master）｜状态：analyzed
- dist 页面 2351 个（无 main 兜底 8，路由归并异常 0）｜本轮单页检查 16 页（错误页 0·告警页 16·干净 0）

### 增量页 TDK 缺失（台账 0 页）

（无）

### 增量页 JSON-LD 硬性错误（台账 0 页）

（无）

### 告警参考（未入台账，前 16 页）

| 页面 | 告警 |
|------|------|
| `/activities/zh/summit-2025/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/news/en/3612/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:3 个 img 无 alt 属性 |
| `/version-updates/en/3602/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/en/3613/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/1039/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/978/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/version-updates/zh/1462/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/en/3614/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/zh/1040/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:24 个 img 无 alt 属性 |
| `/technology-blogs/zh/955/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:135 个 img 无 alt 属性 |
| `/news/en/1078/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/en/3412/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/en/1077/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:7 个 img 无 alt 属性 |
| `/technology-blogs/en/3442/` | jsonld:本页无 JSON-LD 合法块；a-tag:1 个空/# href；a-tag:2 个 _blank 外链缺 rel=noopener；image-alt:11 个 img 无 alt 属性 |
| `/version-updates/en/1080/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
