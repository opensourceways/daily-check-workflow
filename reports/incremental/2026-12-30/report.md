# 增量页面检查（check-repo-changes）汇总报告 — 2026-12-30

- 运行时间：2026-12-30T03:32:49.379Z｜模式：--site=HiFloat --submit-issues --dry-run conc=4

| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |
|------|------|------|------|------|----------|--------------|----------|
| HiFloat | —→11929539e9 | 8 | 22 | 0 | 2 | 1 | tdk:dry-run jsonld:dry-run |

## HiFloat（HiFloat）

- 源码：`—` → `11929539e9`（main）｜状态：analyzed
- dist 页面 73 个（无 main 兜底 11，路由归并异常 0）｜本轮单页检查 30 页（错误页 1·告警页 29·干净 0）

### 增量页 TDK 缺失（台账 2 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/zh/news/20260610/` | description 跨页重复（与 /zh/news/20260626-ICME/）："随着大语言模型和多模态生成模型不断演进，算力成本、显存占用和能源效率成为规模化应用过程中无法回避的重要问题。如何在保障模…" | 2026-12-20 | `0472bb5915` |
| `/zh/news/20260626-ICME/` | description 跨页重复（与 /zh/news/20260610/）："随着大语言模型和多模态生成模型不断演进，算力成本、显存占用和能源效率成为规模化应用过程中无法回避的重要问题。如何在保障模…" | 2026-12-20 | `0472bb5915` |

### 增量页 JSON-LD 硬性错误（台账 1 页）

| 页面 | 问题 | 起始 | 最近确认 commit |
|------|------|------|-----------------|
| `/en/space/` | @context 异常：@context 异常: 缺失 | 2026-12-12 | `11929539e9` |

### 告警参考（未入台账，前 20 页）

| 页面 | 告警 |
|------|------|
| `/en/news/20261202_2/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20261203/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20261205/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/en/news/20261210/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/news/20261202_2/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/news/20261203/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/news/20261205/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
| `/zh/news/20261210/` | tdk:keywords 元素缺失；jsonld:本页无 JSON-LD 合法块；a-tag:3 个 _blank 外链缺 rel=noopener |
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
