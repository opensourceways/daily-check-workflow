# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-10

- 运行时间：2026-12-10T09:22:03.758Z｜模式：--site=MindSpore-portal --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| MindSpore-portal | —→2ee478b8cf | 0 | 31 | 0 | 0 | 1 | tdk:close-commented jsonld:unchanged |

## MindSpore 官网（MindSpore-portal）

- 源码：`—` → `2ee478b8cf`（geo-incremental-test）｜状态：analyzed
- dist 页面 2351 个（无 main 兜底 8，路由归并异常 0）｜本轮单页检查 31 页（错误页 0·告警页 31·干净 0）

### 增量页 TDK 缺失（台账 0 页）

（无）

### 增量页 JSON-LD 硬性错误（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/activities/` | @context 异常：@context 异常: "https://schema.org" | 2026-12-10 | `c5ccf54bb4` |

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/news/en/3018/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/1039/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/965/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/zh/894/` | jsonld:本页无 JSON-LD 合法块；image-alt:18 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
| `/technology-blogs/zh/951/` | jsonld:本页无 JSON-LD 合法块；image-alt:12 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
| `/version-updates/en/3734/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/version-updates/zh/1462/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/activities/zh/summit-2023/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；image-alt:1 个 img 无 alt 属性；image-alt:1 个 img alt 为空串 |
| `/news/en/2973/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/en/3412/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/952/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/970/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/en/1077/` | jsonld:本页无 JSON-LD 合法块；image-alt:5 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
| `/technology-blogs/en/3442/` | jsonld:本页无 JSON-LD 合法块；image-alt:9 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
| `/technology-blogs/zh/947/` | jsonld:本页无 JSON-LD 合法块；image-alt:17 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
| `/technology-blogs/zh/957/` | jsonld:本页无 JSON-LD 合法块；image-alt:7 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
| `/version-updates/en/1080/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/activities/zh/saudi-china-opensource-exchange-2025/` | jsonld:Event 缺 Google 必填属性 location；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；image-alt:2 个 img 无 alt 属性；image-alt:1 个 img alt 为空串 |
| `/news/en/3285/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/966/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
