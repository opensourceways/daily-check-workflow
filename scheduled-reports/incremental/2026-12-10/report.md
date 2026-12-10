# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-10

- 运行时间：2026-12-10T09:06:40.083Z｜模式：--site=MindSpore-portal --submit-issues conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| MindSpore-portal | —→af1f4718d8 | 0 | 28 | 0 | 3 | 2 | tdk:updated jsonld:updated |

## MindSpore 官网（MindSpore-portal）

- 源码：`—` → `af1f4718d8`（geo-incremental-test）｜状态：analyzed
- dist 页面 2352 个（无 main 兜底 8，路由归并异常 0）｜本轮单页检查 28 页（错误页 1·告警页 27·干净 0）

### 增量页 TDK 缺失（台账 3 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/geo-test/` | title 跨页重复（与 /news/detail/）："MindSpore官网"；description 跨页重复（与 /、/news/detail/）："华为开源自研AI框架MindSpore。自动微分、并行加持，一次训练，可多场景部署。支持端边云全场景的深度学习训练推理框…" | 2026-12-10 | `c5ccf54bb4` |
| `/summit/summit2024/achievement-privacy/` | title 跨页重复（与 /summit/summit2025/privacy/、/summit/summit2025/legal/）："昇思AI框架峰会2025隐私政策 \\| 峰会 \\| 昇思MindSpore社区"；description 跨页重复（与 /summit/summit2025/privacy/、/summit/summit2025/legal/）："昇思人工智能框架峰会2025隐私政策，详细说明华为如何收集、使用、披露和保护参会者个人信息，涵盖报名、签到、摄影摄像等场…" | 2026-12-10 | `af1f4718d8` |
| `/summit/summit2025/legal/` | title 跨页重复（与 /summit/summit2025/privacy/）："昇思AI框架峰会2025隐私政策 \\| 峰会 \\| 昇思MindSpore社区"；description 跨页重复（与 /summit/summit2025/privacy/）："昇思人工智能框架峰会2025隐私政策，详细说明华为如何收集、使用、披露和保护参会者个人信息，涵盖报名、签到、摄影摄像等场…" | 2026-12-10 | `c5ccf54bb4` |

### 增量页 JSON-LD 硬性错误（台账 2 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/activities/` | @context 异常：@context 异常: "https://schema.org" | 2026-12-10 | `c5ccf54bb4` |
| `/geo-test/` | @context 异常：@context 异常: 缺失 | 2026-12-10 | `c5ccf54bb4` |

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/activities/zh/summit-2025/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；image-alt:1 个 img 无 alt 属性；image-alt:1 个 img alt 为空串 |
| `/news/en/3412/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/952/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/970/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/summit/summit2024/achievement-privacy/` | jsonld:本页无 JSON-LD 合法块；image-alt:1 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；tdk:keywords 跨页重复（与 /summit/summit2025/privacy/、/summit/summit2025/legal/）："隐私政策,峰会2025,个人信息保护,华为,MindSpore" |
| `/technology-blogs/en/1077/` | jsonld:本页无 JSON-LD 合法块；image-alt:5 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
| `/technology-blogs/zh/957/` | jsonld:本页无 JSON-LD 合法块；image-alt:7 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
| `/version-updates/en/1080/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/version-updates/en/3446/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/activities/zh/evangelist-2025-06/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；image-alt:3 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:5 个 h1（应唯一） |
| `/activities/zh/mindspore-internship/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；image-alt:1 个 img 无 alt 属性；image-alt:1 个 img alt 为空串 |
| `/news/` | jsonld:本页无 JSON-LD 合法块；image-alt:1 个 img 无 alt 属性；image-alt:2 个 img alt 为空串 |
| `/news/zh/964/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/news/zh/975/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/version-updates/en/3602/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/version-updates/` | jsonld:本页无 JSON-LD 合法块；image-alt:1 个 img 无 alt 属性；image-alt:2 个 img alt 为空串 |
| `/activities/zh/gosim-hangzhou-2025-sglang/` | jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL)；image-alt:3 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:3 个 h1（应唯一） |
| `/news/zh/966/` | jsonld:WebPage 缺 Google 必填属性 url；jsonld:WebPage 缺 Google 必填属性 name；jsonld:WebPage：缺少 inLanguage(中文站应为 zh-CN)；jsonld:Organization：缺少 logo(推荐 ≥112px、ImageObject、绝对 URL) |
| `/technology-blogs/zh/955/` | jsonld:本页无 JSON-LD 合法块；image-alt:133 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
| `/technology-blogs/zh/973/` | jsonld:本页无 JSON-LD 合法块；image-alt:24 个 img 无 alt 属性；image-alt:1 个 img alt 为空串；structure:2 个 h1（应唯一） |
