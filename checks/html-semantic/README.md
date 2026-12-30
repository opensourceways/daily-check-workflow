# HTML 语义化维度（检查实现）

> 对外规范见 specs/10-html-semantic/specification.md（另参 06/07/08 规范）；进展跟踪见 docs/progress/。本文合并原「检测方式」与「工具与脚本」两份文档（2026-12 布局重构），面向本仓维护者。

> 定时入口：`.github/workflows/`；通用 CLI：`--site=<id> --conc=<N> --max=<N> --skip=<列表> --submit-issues --dry-run --force`（手工解析，无参数库）。


---

## 检测方式

### 检测项（规范.md「检查细节」）

| 组 | 检测项 | 检测方式 | 预期结果 | 自动化 |
|----|--------|----------|----------|--------|
| `<header>`/`<footer>` | 缺失 | 顶层候选 = 非 Sectioning Content（article/aside/main/section）或 `<nav>` 后代的元素；无顶层候选记缺失 | 各有顶层 1 个 | ✅ 脚本 |
| `<header>`/`<footer>` | 重复 | 顶层候选中同时可见的数量 >1（可见 = 自身及祖先无 aria-hidden≠false、无 hidden、无行内 display:none） | 同一时刻仅 1 个可见 | ✅ 脚本 |
| `<header>`/`<footer>` | 层级结构 | 元素的祖先链中存在 `<header>` 或 `<footer>` 即为自嵌套 | 无互嵌 | ✅ 脚本 |
| `<main>` | 缺失 | 可见 `<main>` 数为 0 | 有 1 个 | ✅ 脚本 |
| `<main>` | 重复 | 可见 `<main>` 数 >1 | 同一时刻仅 1 个可见 | ✅ 脚本 |
| `<main>` | 层级结构 | `<main>` 的祖先链中存在 `<main>` | 无自嵌套 | ✅ 脚本 |
| `<h1>~<h6>` | 缺失 | 无可见 `<h1>`，或所有可见 `<h1>` 内无可见文本 | 有 1 个含文本的 h1 | ✅ 脚本 |
| `<h1>~<h6>` | 重复 | 可见 `<h1>` 数 >1 | 仅 1 个 | ✅ 脚本 |
| `<h1>~<h6>` | 层级结构 | 文档顺序出现 hN→hN+2 及更深的跳级；标题标签互相嵌套 | 递进不跳级、无互嵌 | ✅ 脚本 |
| `img alt` | 缺失 | `<img>` 完全不存在 alt 属性（`alt=""` 与裸 `alt` 均视为装饰图，合规） | 全部有 alt | ✅ 脚本 |
| `<a>` | 缺失（href） | `<a>` 完全不存在 href 属性 | 全部有 href | ✅ 脚本 |
| `<a>` | 缺失（文本） | `<a>` 内无可见文本，或仅含 `<img>` 且 img 无 alt 属性 | 均有可访问名称 | ✅ 脚本 |
| `<a>` | 值 | href 为空串（非合法 URL）或以 `javascript:` 开头 | 合法 URL | ✅ 脚本 |

### 与 06/07/08 的关系

- 本措施「检查细节」是核心检查，取代 06/07/08 中同类判定（如原「缺 main/footer 区块」「a 无 href」「imgLink 无 alt」「h1 计数」）。
- 06/07/08 仍保留「检查细节」未覆盖的**附加项**：06 黑名单链接文本、外链 noopener、失效锚点；07 多个 `<nav>` 的 `aria-label`/`aria-labelledby` 标注、客户端渲染壳；08 无意义/超长/重复 alt。检查脚本同一并输出，报告中区分「10 检查细节」与「附加」。

### 自动化检查

- 检查脚本：`checks/html-semantic/check.mjs`（先剔除 script/style/注释，再做 token 级元素树解析，支持祖先/后代/可见性判定）
- 抽样范围：门户类 = 首页（meta-refresh 自动跟随）+ sitemap 抽至多 4 个栏目页；文档类仅查 /zh/、/en/ 文档首页；MindSpore-docs 默认跳过（`--skip=` 传空可强制）
- 执行方式：`node checks/html-semantic/check.mjs`；提 issue 模式加 `--submit-issues`（可配 `--dry-run`、`--force`、`--site=ID`）
- 提 issue 流程（照 TDK 模板，查重/写回为 `checks/lib/atomgit.mjs` 公共实现）：扫描前按标题前缀 `[GEO HTML Semantic]` 查目标 AtomGit 仓库未关闭 issue，有则跳过该项目扫描+提单；存在 **error 级**问题时在 `reports/semantic/<date>/` 目录写 `<ID>-full.md` 完全版并提 1 个 issue（正文=内嵌简短版+完全版链接+口径与误报说明）；提 issue 模式下当日汇总报告仅保留总览+指针
- 强制执行模式（`--force`，对应 workflow 手动输入的 `force_check`）：查重命中不再拦截扫描；复检仍有 error 级问题 → PATCH 就地更新原 issue 标题与正文（标题中的问题数同步刷新，不新建）；问题已消除且至少一个抽样页抓取成功（有效复检）→ 对原 issue 评论 `/close` 自动关闭；抽样页全部不可访问时不下"已修复"结论、不评论
- GitHub Action：`.github/workflows/html-semantic-check.yml`（每周三 05:30 UTC + workflow_dispatch 支持 `site`/`dry_run`/`force_check`），报告 commit 回本仓库
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）

### 判定局限

- 可见性仅能静态识别 aria-hidden / hidden / 行内 `style="display:none"`；class、媒体查询控制的显隐无法判定，「多个同时可见」存在误报可能，需人工复核。
- 仅检查已渲染 HTML；CSR 壳页面单列附加项「客户端渲染壳」。


---

## 工具与脚本

### 相关脚本

| 脚本 | 路径 | 功能 | 使用方式 |
|------|------|------|----------|
| semantic-spec-check（当前主要） | checks/html-semantic/check.mjs | 以本措施「检查细节」为核心（header/footer/main/h1~h6/img alt/a 的缺失·重复·层级结构判定，含元素树解析与可见性判定），并输出 06/07/08 附加项；`--submit-issues` 支持提单（前缀 `[GEO HTML Semantic]`，完全版挂链，查重跳过；`--force` 强制执行时对原未关闭 issue 更新/评论 /close 写回）；生成 reports 抽查报告 | `node checks/html-semantic/check.mjs [--site=ID] [--skip=] [--submit-issues] [--dry-run] [--force]` |

### GitHub Action

- Workflow：`.github/workflows/html-semantic-check.yml`（每周三 05:30 UTC 定时 + `workflow_dispatch` 手动，inputs：`site`/`dry_run`/`force_check`——勾选 force_check 后透传 `--force` 强制执行，跳过查重拦截并写回原 issue）
- 运行：`--submit-issues`，环境变量 `ATOMGIT_TOKEN`（secrets）；报告 commit 回本仓库 `reports/semantic/<YYYY-MM-DD>/`
- 注意：cron 定时仅在默认分支（main）生效，archive 分支合入 main 前用 workflow_dispatch 验证

### 使用说明

```bash
# 抽查全部项目（抽样页面，输出问题报告到 reports/semantic/<YYYY-MM-DD>/）
node checks/html-semantic/check.mjs

# 提单模式（需 ATOMGIT_TOKEN；已有未关闭同前缀 issue 的项目跳过扫描；--dry-run 只打印正文不写回）
node checks/html-semantic/check.mjs --submit-issues [--site=ID] [--dry-run]

# 强制执行（修复后立即复核：已有未关闭 issue 不再跳过，仍有问题更新原 issue，已无问题评论 /close）
node checks/html-semantic/check.mjs --submit-issues --force --site=ID
```

### 报告输出

- 抽查报告：`reports/semantic/YYYY-MM-DD/report.md`（总览 + 问题类型汇总 + 各项目逐页明细 + 共性问题概览）；提单模式完全版为同目录 `<ID>-full.md`
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）
- 产物按日期分目录：`reports/semantic/<YYYY-MM-DD>/`（汇总报告 + 提单模式 `<ID>-full.md`）

> 06/07/08 的旧基线脚本（check-a-tag / check-tag-structure / check-image-alt，仅站点首页聚合统计）见各自「工具与脚本.md」。


---

## 06-a-tag-semantics 附加项参考（原独立轻量维度，已并入本脚本检查） · 检测方式

### 检测项

| 检测项 | 检测方式 | 预期结果 | 自动化 |
|--------|----------|----------|--------|
| 无语义链接文本 | 解析 a 标签文本，匹配黑名单词（"点击这里""更多""这里""learn more"） | 无匹配 | ✅ 脚本 |
| href 有效性 | 检查 href 非空、非 `#`、非 `javascript:` | 全部有效 | ✅ 脚本 |
| 外链 rel 规范 | 检查 target=_blank 的 a 标签是否有 rel="noopener" | 全部符合 | ✅ 脚本 |
| 锚点有效性 | 校验站内锚点指向的 id 存在 | 全部有效 | ✅ 脚本 |
| 图片链接 alt | 检查仅含 img 的 a 标签，img 是否有 alt | 全部有 alt | ✅ 脚本 |

### 自动化检查

#### 规范抽查（当前主要）

- 检查脚本：`checks/html-semantic/check.mjs`（抽样范围与解析口径见 checks/html-semantic/README.md）
- 执行方式：`node checks/html-semantic/check.mjs`
- **a 的核心判定（href 缺失、无可见文本或仅含无 alt 的 img、href 空/`javascript:` 值非法）已由 measures/10-HTML-semantic-check「检查细节」统一接管**（a.noHref / a.noText / a.badHref / a.jsHref），原 a.invalidHref、a.imgLinkNoAlt 已并入
- 本措施保留的附加项口径：
  - 无语义链接文本（a.badText）：链接可见文本去空格转小写后**整串精确匹配**黑名单（`check-rules.json` 的 `badLinkTextBlacklist`）
  - href 为 `#` 占位（a.placeholder）：`#`、`#!`、`####`
  - 外链缺 noopener（a.extNoRel，建议级）：跨源 http(s) 链接且 `target="_blank"` 且 rel 不含 `noopener`（仅 `noreferrer` 也计问题）
  - 锚点有效性（a.brokenAnchor，建议级）：`#fragment`（`#top` 除外）在本页找不到对应 id
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）

#### 基线统计（仅站点首页）

- 原独立脚本 check-a-tag.mjs 已删除（2026-12 重构），判定并入 `checks/html-semantic/check.mjs` 附加项
- 执行方式：随 HTML 语义化维度定时（html-semantic-check.yml，每周三）一并执行
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）

### 人工检查要点

- 链接文本是否描述目标页内容
- 导航/列表组件中的链接文本是否语义化


---

## 07-tag-structure-semantics 附加项参考（原独立轻量维度，已并入本脚本检查） · 检测方式

### 检测项

| 检测项 | 检测方式 | 预期结果 | 自动化 |
|--------|----------|----------|--------|
| h1 唯一性 | 统计页面 `<h1>` 数量 | 有且仅有一个 | ✅ 脚本 |
| 标题层级跳级 | 按顺序检查 h1→h6 层级 | 无跳级 | ✅ 脚本 |
| 语义区块标签使用 | 检查 header/nav/main/footer/article/section 存在 | 关键区块使用语义标签 | ✅ 脚本 |
| div 滥用 | 检查 div 数量占比及可替换为语义标签的 div | div 占比合理 | ✅ 脚本 |
| 列表语义 | 检查是否用 div 模拟列表 | 使用 ul/ol | ✅ 脚本 |
| 表格语义 | 检查是否用 div 模拟表格 | 使用 table | ✅ 脚本 |

### 自动化检查

#### 规范抽查（当前主要）

- 检查脚本：`checks/html-semantic/check.mjs`（抽样范围与解析口径见 checks/html-semantic/README.md）
- 执行方式：`node checks/html-semantic/check.mjs`
- **h1 唯一性/可见文本、标题跳级、main/header/footer 的缺失·重复·自嵌套判定已由 measures/10-HTML-semantic-check「检查细节」统一接管**（s.h1.missing / s.h1.duplicate / s.heading.skip / s.main.* / s.header.* / s.footer.*），原 s.h1Count、s.noMain、s.noFooter 已并入
- 本措施保留的附加项口径：
  - 多个 `<nav>` 标注（s.navMulti.label / s.navMulti.dupValue，必选级）：不要求页面必须有 `<nav>`，仅一个 `<nav>` 时也不检查；存在多个 `<nav>` 时每个须有 `aria-label` 或 `aria-labelledby`（空值视同缺失）区分用途，且同类属性的值不得跨 nav 重复（`aria-label` 与 `aria-labelledby` 之间互不比较）——原「缺 `<nav>` 区块（s.noNav）」检查已按要求移除
  - 客户端渲染壳（s.clientShell，必选）：静态 HTML 无链接/图片/实质 DOM（CSR SPA），语义结构对搜索引擎/AI 不可见
  - `<div>` 数与 7 类区块数在报告"规模"行输出，供人工评估 div 滥用
  - 列表/表格 div 模拟：脚本不自动判定，见下方人工检查要点
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）

#### 基线统计（仅站点首页）

- 原独立脚本 check-tag-structure.mjs 已删除（2026-12 重构），判定并入 `checks/html-semantic/check.mjs` 附加项
- 执行方式：随 HTML 语义化维度定时（html-semantic-check.yml，每周三）一并执行
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）

### 人工检查要点

- 自定义组件是否使用语义标签包裹
- 标题层级是否在动态内容中跳级


---

## 08-image-alt 附加项参考（原独立轻量维度，已并入本脚本检查） · 检测方式

### 检测项

| 检测项 | 检测方式 | 预期结果 | 自动化 |
|--------|----------|----------|--------|
| alt 属性存在 | 解析所有 `<img>` | 每个 img 都有 alt 属性 | ✅ 脚本 |
| alt 缺失率 | 统计缺失 alt 的 img 占比 | 缺失率为 0 | ✅ 脚本 |
| 无意义 alt | 匹配黑名单词（"图片""image""photo""截图"等） | 无匹配 | ✅ 脚本 |
| alt 文本长度 | 检查 alt 长度 | 不超过 125 字符 | ✅ 脚本 |
| 装饰图处理 | 检查背景图/CSS 图是否用了 img 且 alt="" | 装饰图用空 alt | ✅ 脚本 |
| alt 重复 | 检查同页面 alt 是否大量重复 | 无大量重复 | ✅ 脚本 |

### 自动化检查

#### 规范抽查（当前主要）

- 检查脚本：`checks/html-semantic/check.mjs`（抽样范围与解析口径见 checks/html-semantic/README.md）
- 执行方式：`node checks/html-semantic/check.mjs`
- **img 的 alt 缺失判定（i.noAlt，`<img>` 完全不存在 alt 属性；`alt=""` 与裸 `alt` 均视为装饰图、不计缺失）已由 measures/10-HTML-semantic-check「检查细节」统一接管**；「a 内仅含 img 且 img 无 alt」并入 10 的 a.noText（原 a.imgLinkNoAlt）
- 本措施保留的附加项口径：
  - 无意义 alt（i.badAlt，必选）：alt 去空格转小写后**整串精确匹配**黑名单（`checks/config/check-rules.json` 的 `badAltBlacklist`）
  - alt 超长（i.longAlt，建议）：alt 超过 125 字符
  - 同页 alt 重复（i.dupAlt，建议）：同一非空 alt 出现 ≥3 次
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）

#### 基线统计（仅站点首页）

- 原独立脚本 check-image-alt.mjs 已删除（2026-12 重构），判定并入 `checks/html-semantic/check.mjs` 附加项
- 执行方式：随 HTML 语义化维度定时（html-semantic-check.yml，每周三）一并执行
- 产物说明：stats JSON 已随布局重构移除，明细以当日 `reports/<dim>/<date>/` 报告为准（超出展示上限部分仅计数）

### 人工检查要点

- alt 文本是否准确描述图片内容
- 图表/示意图是否有详细 alt
- 装饰性图片是否正确使用空 alt
