# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-10

- 运行时间：2026-12-10T09:00:57.683Z｜模式：--site=MindSpore-portal --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| MindSpore-portal | —→c5ccf54bb4 | 1 | 25 | 0 | 2 | 2 | tdk:created jsonld:created |

## MindSpore 官网（MindSpore-portal）

- 源码：`—` → `c5ccf54bb4`（geo-incremental-test）｜状态：analyzed
- dist 页面 2352 个（无 main 兜底 8，路由归并异常 0）｜本轮单页检查 26 页（错误页 3·告警页 23·干净 0）

### 增量页 TDK 缺失（台账 2 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/geo-test/` | title 跨页重复（与 /news/detail/）："MindSpore官网"；description 跨页重复（与 /、/news/detail/）："华为开源自研AI框架MindSpore。自动微分、并行加持，一次训练，可多场景部署。支持端边云全场景的深度学习训练推理框…" | 2026-12-10 | `c5ccf54bb4` |
| `/summit/summit2025/legal/` | title 跨页重复（与 /summit/summit2025/privacy/）："昇思AI框架峰会2025隐私政策 \\| 峰会 \\| 昇思MindSpore社区"；description 跨页重复（与 /summit/summit2025/privacy/）："昇思人工智能框架峰会2025隐私政策，详细说明华为如何收集、使用、披露和保护参会者个人信息，涵盖报名、签到、摄影摄像等场…" | 2026-12-10 | `c5ccf54bb4` |

### 增量页 JSON-LD 硬性错误（台账 2 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/activities/` | @context 异常：@context 异常: "https://schema.org" | 2026-12-10 | `c5ccf54bb4` |
| `/geo-test/` | @context 异常：@context 异常: 缺失 | 2026-12-10 | `c5ccf54bb4` |

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/geo-test/` | jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；image-alt:1 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；tdk:keywords 跨页重复（与 /news/detail/）："MindSpore,MindSpore官网,pynative,MindSpore教程,MindSpore开源,MindS…" |
| `/activities/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:Event 缺 Google 必填属性 location；jsonld:Event 缺 Google 必填属性 location；jsonld:Event 缺 Google 必填属性 startDate |
| `/news/en/3412/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/sig/LLM Inference Serving/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:WebSite：缺少 inLanguage(中文站应为 zh-CN)；image-alt:1 个 img 无 alt 属性 |
| `/sig/Parallel Training System/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url |
| `/technology-blogs/en/3438/` | jsonld:本页无 JSON-LD 合法块；image-alt:7 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
| `/technology-blogs/en/3442/` | jsonld:本页无 JSON-LD 合法块；image-alt:9 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
| `/version-updates/en/1080/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/version-updates/en/3446/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/activities/zh/saudi-china-opensource-exchange-2025/` | jsonld:Event 缺 Google 必填属性 location；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；image-alt:2 个 img 无 alt 属性；image-alt:1 个 img alt 为空串 |
| `/news/en/3613/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/sig/MindSpore Transformers/` | jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization 缺 Google 必填属性 url；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/summit/summit2025/legal/` | jsonld:本页无 JSON-LD 合法块；image-alt:1 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；tdk:keywords 跨页重复（与 /summit/summit2025/privacy/）："隐私政策,峰会2025,个人信息保护,华为,MindSpore" |
| `/technology-blogs/en/3440/` | jsonld:本页无 JSON-LD 合法块；image-alt:17 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:3 个 h1（应唯一） |
| `/technology-blogs/zh/971/` | jsonld:本页无 JSON-LD 合法块；image-alt:18 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
| `/version-updates/en/3734/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/activities/zh/summit-2023/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；image-alt:1 个 img 无 alt 属性；image-alt:1 个 img alt 为空串 |
| `/news/zh/946/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/sig/AKG/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；jsonld:WebSite：缺少 inLanguage(中文站应为 zh-CN)；image-alt:1 个 img 无 alt 属性 |
| `/technology-blogs/en/3441/` | jsonld:本页无 JSON-LD 合法块；image-alt:3 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
