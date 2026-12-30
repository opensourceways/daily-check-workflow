# 项目布局重构计划

> 状态：**核心决策已确认（2026-12-29）**，待最终评审后开工。实施载体：`refactor/layout` 分支按 §5 阶段进行，验证全绿后合入 main。
> 已确认：D1 报告保留（2026-12-31 修订为引用驱动，见 §7）、D3 stats/writeStats **全移除**、D4 陈旧内容**全部删除**（例外：`measures/09-internal-link/` 于 2026-12-30 确认整体保留，迁 `tools/internal-link/`）、skill 不上提顶层而是留在 `specs/<dim>/skills/`（specs/ 接替 specifications 分支成为对外克隆源，终结两处维护）、节奏 = **先评审计划，评审通过再动代码**。
> 待评审确认：D2 看板取舍、D5 零依赖、D6 命名、D7 分支策略。
> 本文档实施完成后归档到 `docs/`，或直接删除（历史在 git log）。

## 1. 项目概览（功能块盘点）

项目从功能上分为 **5 个功能块 + 1 个元层**，与现有目录的对应关系：

| # | 功能块 | 说明 | 现有载体 | 体积 |
|---|--------|------|----------|------|
| A | 规范体系 | 各维度 GEO 规范定义、项目侧实现指引、配套整改 skill（供外部项目克隆使用） | `measures/`（五件套混杂）＋ `specifications` 分支（另一套 `NN-dim/specification.md + skills/`，即对外克隆源） | 6.1M＋分支 |
| B | 自动化检查 | 定时/手动检查脚本、公共库、规则配置、PR 门禁 | `scripts/checks、lib、config、pr-gate-checks` ＋ `.github/workflows/`（10 个） | 1.8M |
| C | 检查产物 | 定时报告、指纹基线/增量台账、易失 stats | `scheduled-reports/`（8.7M）、`baselines/`（1.6M，进 git）、`scripts/stats/`（gitignore，14 个 json） | ~10M |
| D | 看板与运营 | 整体看板、GEO Issue 看板、开发者 Issue 看板、总览/分工/项目清单、人工复盘 | `dashboard/`、`index.md`、`projects.md`、`分工表.md`、`manual-review/`（5.1M）、`archive/` | ~5.5M |
| E | 采集输入资产 | AI 平台问答自定义问题集 | `question-sets/` | 24K |
| F | 仓库元层 | 项目配置（唯一数据源）、Agent 文档、开发 skill、锁文件 | `projects.config.json`、`README.md`、`AGENTS.md`、`.agents/`、`package.json` | — |

补充事实（影响重构方案）：

- 实施时确认：本地 `v2`/`main`（782da7a）**落后于**远端 main——bot 已在其上追加约 50 笔产物提交；squash 时以真实 origin/main 为基并承接其 `scheduled-reports/` 增量产物（12-24→12-29）至 `reports/`。
- `specifications` 分支在独立 worktree `../daily-check-workflow-wt` 检出，定位是**给外部项目克隆的规范+skill 交付源**（`NN-dim/specification.md + implementation.md + skills/`），与 main 的 `measures/*/规范.md` 同源分叉（07 规范分支较新、05-tdk main 侧有未提交改动），**不能盲目覆盖，需逐文件三向比对**；本次重构将其并入 main 的 `specs/`，终结两处维护。
- 10 个 workflow 全部硬编码 `scripts/checks/*.mjs`、`scheduled-reports/<dim>`、`dashboard/*.md`、`baselines/` 路径；约 15 个脚本内部硬编码相对路径常量；`.agents/skills/daily-check-dim-flow/SKILL.md` 也大量引用 `measures/` 五件套约定。**移动目录必须同步改齐这些引用面（见 §6 影响清单）**。
- cron 只在默认分支生效，workflow 改动必须在分支上用 `workflow_dispatch` 验证后合入。

## 2. 现存问题

1. **目录结构乱、命名不达意**：`measures/`（措施？）一个目录混装规范、进展、检测方式、工具文档、skill、旧分析脚本；`dashboard/`、`scheduled-reports/`、`scripts/`、`baselines/`、`archive/` 平铺，看不出功能块边界。
2. **规范双头维护**：`measures/*/规范.md` 与 `specifications` 分支 `*/specification.md` 内容分叉，无明确主从。
3. **大量陈旧内容**：
   - `manual-review/` 5.1M 的一次性人工核查记录（2026-10 前后）；
   - 被取代的旧脚本：`run-all.mjs`、`check-tdk.mjs`（并入 check-tdk-jsonld）、`check-sitemap.mjs`（旧轻量版，被 sitemap-spec-check 取代）、`check-a-tag/check-tag-structure/check-image-alt`（仅写 stats，判定项已由 semantic-spec-check 以 06/07/08 附加项覆盖）、`fetch-prs.mjs`＋`pr-summary.md`（被 issues-dashboard 取代）；
   - ~~`measures/09-internal-link/scripts|results`~~（按项目写死的旧分析器 332K + 既有 HTML 报告 5.2M，虽被 check-links 覆盖同类能力，**2026-12-30 决策保留**，整体迁 `tools/internal-link/`，见 Phase 2 / D4）；
   - `scripts/stats/*.json`：整体看板的原料，实际很少用、口径不准，且看板即将手工化。
4. **仓库体积持续增长**：定时维度每日写 `scheduled-reports/<dim>/<date>/`，无保留策略（robotstxt/sitemap 各已 61 个日期目录），.git 已 11M。
5. **文档与结构漂移**：README/index/scripts README/SKILL 描述的目录结构、脚本清单需随迁移全量改写，否则新维度接入（照 TDK 模板抄）会被误导。

## 3. 重构原则

- **按功能块组织顶层目录**：A 规范（含对外整改 skill）→ `specs/`；B 检查 → `checks/`；C 产物 → `reports/`＋`baselines/`；D 看板 → `dashboards/`；E 采集 → `question-sets/`；总览/跟踪类文档 → `docs/`。
- **每个检查维度一个目录**：脚本 + 该维度的"检测方式/工具与脚本"文档（合并为目录内 `README.md`）放一起；规范文档单独在 `specs/`。
- **git mv 与内容修改分开提交**：保证 `git log --follow` 与 diff 可读；每个 Phase 一个可独立回滚的提交簇。
- **不改动的外部契约**（避免行为漂移）：issue 标题前缀 `[GEO *]`（查重键）、cron 时间、`projects.config.json` schema、`check-rules.json` 口径、`baselines/` 文件格式（CI 回写兼容）、AtomGit/GitHub API 行为、`reports` 各维度子目录名（`tdk/jsonld/llms/robotstxt/sitemap/semantic/links/incremental/ai-responses` 保持不变，仅顶层目录改名）。
- **删除即删除**：陈旧内容直接 `git rm`（git 历史即归档），不做仓内 `archive/` 二次堆积；例外有二：单文件历史文档挪 `docs/archive.md`；用户决策保留的维度材料（`measures/09-internal-link`，整体迁 `tools/internal-link/`，不删）。
- **保持零依赖**（回应原稿"要不要装 npm 库"）：**维持现状，不引入运行时依赖**。理由：① pr-gate-checks 要整目录复制到被检项目裸跑，装依赖会破坏自包含；② Actions/runner 现在无 install 步骤，引入依赖要重排 10 个 workflow；③ 现有手写 lib（html 解析、sitemap 解析、并发抓取）量小且稳定，替换 cheerio/commander 收益为负。例外：`tools/html-tools/` 是独立子项目（自带 package.json），允许保留其依赖；本地 `.agents/` 工具不在仓库依赖范围。

## 4. 目标目录结构

```
daily-check-workflow/
├── .github/workflows/            # 10 个定时 Action（改路径引用 + 加报告保留清理步骤）
├── .agents/skills/               # 本仓开发 skill（daily-check-dim-flow 按新约定改写）
├── specs/                        # ① 规范块：规范说明 + 实现指引 + 整改 skill，**接替原 specifications 分支，供外部项目克隆使用**（单一来源，不再两处维护）
│   ├── 01-robots-txt/specification.md [+ implementation.md]
│   ├── 02-llms-txt/ … 08-image-alt/         # 带 skill 的维度留在维度目录内：<dim>/skills/（llms-txt-deploy、fix-tdk、img-alt-fix、04 json-ld skill 等）
│   ├── 09-internal-link/                    # 规范 + skill 留此；旧分析脚本/报告见 tools/internal-link/
│   ├── 10-html-semantic/ 11-broken-link/ 12-repo-changes/ 13-ai-responses/
│   └── _template/                # 新维度规范模板（从五件套瘦身为规范+skill 模板）
├── checks/                       # ② 检查脚本大目录
│   ├── lib/                      #   公共库（原 scripts/lib，含 prepare-repo.sh）
│   ├── config/                   #   check-rules / issue-sla / services / developers / issue-routing
│   ├── robots-txt/check.mjs + README.md
│   ├── llms-txt/check.mjs + README.md
│   ├── sitemap/check.mjs + README.md          # 原 sitemap-spec-check.mjs
│   ├── tdk-jsonld/check.mjs + README.md       # 原 check-tdk-jsonld.mjs（模板维度）
│   ├── html-semantic/check.mjs + README.md    # 原 semantic-spec-check.mjs（含 06/07/08 附加项）
│   ├── broken-link/check.mjs + README.md      # 原 check-links.mjs
│   ├── repo-changes/check.mjs + README.md + state/   # state/ 为 gitignore 的本机缓存
│   ├── ai-responses/collect.mjs + README.md   # 原 collect-ai-responses.mjs
│   └── pr-gate/                  #   原 scripts/pr-gate-checks（保持自包含）+ bootstrap.sh
├── dashboards/                   # ③ 看板产物 + 生成脚本
│   ├── issues-dashboard.md + collect-issues.mjs
│   ├── developer-issues-dashboard.md + collect-developer-issues.mjs
│   └── README.md                 #   整体看板改为手工维护的说明（原 dashboard.md 移除）
├── reports/                      # ④ 定时报告（原 scheduled-reports，子目录名不变，引用驱动清理）
│   └── <dim>/<YYYY-MM-DD>/…
├── baselines/                    # ⑤ 指纹基线 + 增量台账（不变，CI 回写）
├── question-sets/                # ⑥ AI 问答问题集（不变）
├── tools/                        # ⑦ 辅助工具
│   ├── html-tools/               #   从 specifications 分支并入（独立子项目）
│   └── internal-link/            #   09 维度旧分析器 scripts/ + 既有报告 results/（整体保留迁入，不删）
├── docs/                         # ⑧ 总览与人工跟踪
│   ├── index.md / projects.md / 分工表.md
│   ├── progress/<NN-dim>/进展.md + 各项目差异点.md
│   └── archive.md                #   原 archive/SEO标准及覆盖情况.md
├── README.md  AGENTS.md  projects.config.json  package.json
```

## 5. 实施步骤

> 前提：**计划评审通过后才开始动代码**（节奏决策）。

### Phase 0 — 准备与安全网（不改结构）

- [ ] 提交现有 WIP：`measures/05-tdk/{工具与脚本,检测方式}.md` + `scripts/checks/check-tdk-jsonld.mjs`（先按旧结构提交，避免与移动混在一个 diff 里）；`scripts/pr-gate-checks/build-scrpit.sh` 一并提交并顺手改名 `bootstrap.sh`（或明确作废，先问用户）。
- [ ] `.gitignore` 追加 `.playwright-cli/`、`.vscode/`；本地删掉 `.playwright-cli/` 残留日志。
- [ ] `git checkout -b refactor/layout`（自 main）。
- [ ] 记录验证基线：当天各维度最近一期 `scheduled-reports/<dim>/<date>/` 的输出样例（重构后对照用）。
- **DoD**：工作区干净、分支就绪。

### Phase 1 — 删除陈旧内容（git rm）

- [ ] `manual-review/` 整目录（5.1M，人工核查一次性记录）。
- [ ] 被取代脚本：`scripts/checks/` 下 `run-all.mjs`、`check-tdk.mjs`、`check-sitemap.mjs`、`check-a-tag.mjs`、`check-tag-structure.mjs`、`check-image-alt.mjs`、`fetch-prs.mjs`；`scripts/pr-summary.md`。
- [ ] `dashboard/generate-dashboard.mjs`、`dashboard/dashboard.md`（整体看板手工化）。
- [ ] `scripts/stats/`（含 README；易失 json 本来就不进 git，本机文件直接删）。
- [ ] 清理 `package.json` 中随之失效的短命令（`check`、`check:tdk`、`check:sitemap`、`check:a-tag`、`check:tag-structure`、`check:image-alt`、`pr-summary`）。
- **不做**：`measures/09-internal-link/`（scripts/results/skill）本阶段**不删**，整体保留，Phase 2 迁移位置（2026-12-30 决策）。
- **注意**：`lib/page-checks.mjs` 中被 check-a-tag/check-image-alt 引用的导出（`BAD_LINK_TEXT`、`BAD_ALT`）repo-changes 也在用，**保留 lib**；`lib/report.mjs` 的 `writeStats` 暂保留（Phase 3 再清理，见 §7-D3）。
- **DoD**：`node -e "import('./scripts/lib/page-checks.mjs')"` 等保留库仍可加载；无脚本 import 已删文件。

### Phase 2 — 规范整合：specifications 分支并入，measures → specs

- [ ] 逐维度 diff `specifications` 分支 `NN-dim/*` 与 `measures/NN-dim/规范.md`（可用 `git diff specifications:05-tdk/specification.md HEAD:measures/05-tdk/规范.md`），按"内容新旧 + 完整度"人工定稿；分叉处优先保留双方较新段落，不自动覆盖。
- [ ] 建 `specs/<NN-dim>/`：`规范.md` → `specification.md`；`实现方式.md`/`implementation.md` 保留为 `implementation.md`；v2 独有的 10–13 维度同样建目录（无规范文件的先占位 README）。
- [ ] `measures/*/进展.md`、`各项目差异点.md` → `docs/progress/<NN-dim>/`。
- [ ] `measures/*/检测方式.md`、`工具与脚本.md` → 暂存原地标记，Phase 3 迁入各 `checks/<dim>/README.md`（合并重写：判定口径、脚本参数表、执行流程 mermaid、报告/提单说明四节）。
- [ ] **skill 不上提顶层，留在各维度目录内**：`measures/*/skill(s)/` → `specs/<NN-dim>/skills/`（目录名统一为 `skills/`；两处分叉取较新版：05 `fix-tdk` 用 specifications 分支 11-05 更新版；09 的 SKILL.md/SKILL_nuxt.md 原样保留，是否合并留待内容级整理）。这些 skill 的用途是**被其他项目克隆到本地给整改 agent 用**，不在本仓执行。
- [ ] **specs/ 接替 specifications 分支成为对外克隆源**：新增 `specs/README.md` 说明使用方式（由"clone -b specifications"改为 clone main 后 sparse-checkout `specs/<dim>` 或直接取子目录），根 README 同步；这是"不再两处维护"的落点——合并完成后 specifications 分支冻结废弃（见 Phase 6 收尾）。
- [ ] **保留并整体迁移** `measures/09-internal-link/`：`scripts/`（4 个按项目分析器，零外部 import 可独立跑）与 `results/`（4 份 HTML 报告，5.2M）原样 `git mv` → `tools/internal-link/{scripts,results}`（目录结构不动、不删减）；该维度在 `specs/09-internal-link/` 留规范文档与 skill，`tools/internal-link/` 补一个 README 说明其为历史工具与产物、与 check-links（11-broken-link）的能力关系。
- [ ] `specifications` 分支 `html-tools/` → `tools/html-tools/`。
- [ ] `measures/_template` → `specs/_template`：瘦身为规范模板（specification.md + implementation.md 骨架 + 指向 checks 维度目录 README 的说明）。
- [ ] 删除 `measures/` 残留、`archive/SEO标准及覆盖情况.md` → `docs/archive.md`。
- **DoD**：`specs/` 只含规范/实现指引/对外 skill（无本仓执行脚本）；无 `measures/`、`manual-review/`、`archive/`；specifications 分支内容已全部并入（`git diff specifications -- tools/ specs/` 复核，分支本身 Phase 6 冻结废弃）。

### Phase 3 — checks 重构（目录化 + 改名 + 路径修正）

- [ ] `git mv scripts/lib checks/lib`、`scripts/config checks/config`、`scripts/pr-gate-checks checks/pr-gate`。
- [ ] 各脚本按 §4 映射 `git mv` 到 `checks/<dim>/check.mjs`（目录名对应关系：robots-txt、llms-txt、sitemap、tdk-jsonld、html-semantic、broken-link、repo-changes、ai-responses）。
- [ ] 逐脚本改内容（独立提交）：
  - 相对 import 深度变化（`../lib/` → `../lib/` 保持，注意 ai-responses/collect.mjs 等）；
  - 路径常量：`'scheduled-reports'`→`'reports'`、`'scripts/config'`→`'checks/config'`、semantic-spec-check 内 `'measures/10-…'` 提示语→`'specs/…'`、collect-* 的 `'dashboard'`→`'dashboards'`；
  - 移除 `writeStats` 调用（除 repo-changes：其 state 文件迁到 `checks/repo-changes/state/`，gitignore；注意 self-hosted runner 上的旧缓存路径会失效一次，属预期，基线仍以 `baselines/` 为准）；
  - `lib/report.mjs` 视清理结果瘦身；`lib/prepare-repo.sh` 头注释路径更新。
- [ ] 写 `checks/README.md`（原 scripts/README.md 重写：脚本一览新路径表 + 维度接入新约定）；各维度目录补 `README.md`（吸收原"检测方式/工具与脚本"）。
- [ ] `checks/pr-gate/bootstrap.sh` 内 clone 后的复制路径 `scripts/pr-gate-checks/` → `checks/pr-gate/`；pr-gate README 同步。
- **DoD**：所有保留脚本能 `node checks/<dim>/check.mjs --site=HiFloat --dry-run --max=3` 跑通（ai-responses 无 key 时按缺凭据跳过路径验证）；`grep -rn "scripts/" checks/ | grep -v pr-gate` 无残留（例外见 §7-D5）。

### Phase 4 — 产物目录与保留策略

- [ ] `git mv scheduled-reports reports`、`git mv dashboard dashboards`（collect-issues-dashboard.mjs / collect-developer-issues.mjs 移入 `dashboards/` 并改名 `collect-issues.mjs` / `collect-developer-issues.mjs`，改其输出常量）。
- [ ] 新增 `checks/lib/prune-reports.mjs`：`node checks/lib/prune-reports.mjs --dim=<dim> --days=90`，按目录日期删除 90 天前的报告目录。
- [ ] 每个写报告的 workflow 在 `git add reports/<dim>` 前加一步 prune（默认 90 天；各维度可在 yml 里单独收紧）。
- [ ] 一次性清理：按 90 天窗口删已有超期目录（现存数据最早 2026-10-16，本轮删除量有限；作用是**封顶后续增长**——报告体积将稳定在 ~10M 量级不再上涨，若嫌大后续把 `--days` 调小即可，成本只有 workflow 一行参数）。
- **DoD**：`reports/` 子目录名不变；prune 步骤在 dispatch 验证中生效；历史体积不变（不改写 git 历史，属预期）。

### Phase 5 — 引用面同步（与 Phase 3/4 内容修改可交叉，合入前必须全绿）

按 §6 清单逐行核对：10 个 workflow、根 `package.json`、`README.md`、`AGENTS.md`、`docs/index.md`、`docs/分工表.md`、`docs/projects.md`、`.agents/skills/daily-check-dim-flow/SKILL.md`、`.gitignore`。

- [ ] SKILL.md 重点改：五件套约定 → "specs 规范 + checks/<dim>/README 检测文档"两段式；模板维度路径；接入 checklist 增加"报告保留步骤"一项。
- [ ] README.md：目录结构图、快速开始（去掉 run-all 示例）、维度表脚本路径。
- [ ] AGENTS.md：关键入口、坑位（`scripts/stats` 条目改写为 `checks/repo-changes/state`；"重成本维度不进 run-all"条目随 run-all 删除而改写）。
- **DoD**：`grep -rn "measures/\|scheduled-reports/\|scripts/checks\|manual-review" --include='*.md' --include='*.yml' --include='*.json' --include='*.mjs' .` 除 restructure 计划文档本身外无命中。

### Phase 6 — 验证与合入

- [ ] 本地 dry-run 矩阵（一律 `--dry-run --site=HiFloat --max=3`，无 token 天然不写回）：

  | 脚本 | 命令 |
  |------|------|
  | robots-txt / llms-txt / sitemap / html-semantic / broken-link / tdk-jsonld | `node checks/<dim>/check.mjs --site=HiFloat --dry-run` |
  | repo-changes | 本机跑需构建环境，可跳过，靠 dispatch |
  | dashboards/collect-issues / collect-developer-issues | `node dashboards/collect-issues.mjs --site=HiFloat --dry-run`（验证输出路径） |

- [ ] `workflow_dispatch` 全 10 个 workflow（分支上触发，`dry_run=true`；repo-changes 走 `portal-x86` self-hosted；link/developer 用 HSJ secrets 的照常触发验证路径）。
- [ ] 合入 main（建议直接 merge commit，保留分支线；cron 立即生效，观察次日 daily run 的 commit 回写是否正常）。
- [ ] 收尾：**先冻结远端 `specifications` 分支**（`specs/README.md` 公告新获取方式，观察一段时间，确认无外部消费方仍 `clone -b specifications` / sparse 引用旧分支）再删除该分支与 `../daily-check-workflow-wt` worktree、本地 `v2` 分支；远端陈旧分支（`geo-issue-tracking-refresh`、`geo-issues-full-dashboard`、`linkcheck`、`test/repo-changes-fork`、`zjw`、dependabot）**先逐个与用户确认再删**；本计划文档归档或删除并告知。
- [ ] 保留 `refactor/layout` 分支到下一个周一维度（tdk-jsonld）run 成功之后。
- **DoD**：合入后连续 2 天所有定时 Action 绿 + 回写产物落在新路径。

## 6. 影响清单（引用面索引，实施时逐条核对）

| 位置 | 需改内容 |
|------|----------|
| `.github/workflows/tdk-jsonld-check.yml` | 脚本路径；`git add scheduled-reports/{tdk,jsonld}`→reports；加 prune |
| `.github/workflows/sitemap-spec-check.yml`、`robots-txt-check.yml`、`llms-txt-check.yml`、`html-semantic-check.yml`、`link-check.yml`、`ai-responses-check.yml` | 同上（各自脚本与报告路径、prune） |
| `.github/workflows/repo-changes-check.yml` | 脚本路径；`git add baselines/... scheduled-reports/incremental`→reports；注释 |
| `.github/workflows/issues-dashboard.yml`、`developer-issues-dashboard.yml` | 脚本新路径（dashboards/）；`dashboard/*.md`→`dashboards/*.md` |
| `package.json` scripts | 全部路径重写；删除失效命令（见 Phase 1） |
| 脚本内路径常量 | `check-links`(L36,41)、`check-llms-txt`(L27)、`check-repo-changes`(L40,41,700)、`check-robots`(L54)、`check-tdk-jsonld`(L92)、`collect-ai-responses`(L82,83)、`collect-developer-issues`(L45)、`collect-issues-dashboard`(L19)、`semantic-spec-check`(L13,607,615)、`sitemap-spec-check`(L592)、`lib/report.mjs`(L6)、`lib/prepare-repo.sh`(注释) |
| `checks/pr-gate/bootstrap.sh` + `pr-gate-checks/README.md` | 复制目录 `scripts/pr-gate-checks`→`checks/pr-gate` |
| `README.md` / `index.md`(→docs) / `projects.md`(→docs) / `分工表.md`(→docs) / `scripts/README.md`(→checks/README) | 结构图、示例命令、链接 |
| `AGENTS.md`、`.agents/skills/daily-check-dim-flow/SKILL.md` | 全部目录约定（含"新增维度五件套"流程改两段式） |
| `.gitignore` | 去 `scripts/stats/*` 规则，加 `.playwright-cli/`、`.vscode/`、`checks/repo-changes/state/` |
| `docs/progress/**`、`specs/**`（含各维度 skills）内文互链 | measures 相对链接 |

## 7. 决策点（✅=已确认 2026-12-29，其余待评审）

- **D1 ✅ 报告留存**：~~按时间滚动删 90 天前的日期目录，由 workflow prune 步骤维护~~ → **2026-12-31 修订为引用驱动保留**：open `[GEO *]` issue 正文引用的目录永久保留；闭单/正文刷新孤儿化 >7 天删；从未被引用 >30 天删。集中由 `reports-retention.yml` 执行（refs = 看板采集副产物 `dashboards/report-refs.json`，异常即熔断跳过；refs 缺失期回退 90 天时间模式过渡）。修订动因：时间制会让长期 open 的 issue 报告链接先于整改失效，且闭单报告无保留价值。历史留在 git log，不做仓内归档、不改写历史。
- **D2 看板**：整体看板废弃（index.md 兼任）；`issues-dashboard`、`developer-issues-dashboard` 两个 CI 看板保留自动化。
- **D3 ✅ stats 体系**：`scripts/stats/` 与各脚本 `writeStats` 全部移除（输出单一来源 = 报告 md）；仅 repo-changes 的本机状态文件保留，迁 `checks/repo-changes/state/`。
- **D4 ✅ 删除清单**：`manual-review/`、`run-all/check-tdk/check-sitemap/check-a-tag/check-tag-structure/check-image-alt/fetch-prs` 全删（git 历史即归档）。**例外（2026-12-30 确认）**：`measures/09-internal-link/` 不删，scripts/results 整体保留迁 `tools/internal-link/`，规范与 skill 留 `specs/09-internal-link/`。所有维度的 skill 均不上提顶层，留在各自维度目录内（对外克隆交付物）。
- **D5 依赖策略**：维持零依赖自包含（理由见 §3 末条）；`tools/html-tools` 独立子项目除外。
- **D6 命名**：顶层 `specs/ checks/ reports/ dashboards/ docs/ tools/`（无顶层 skills/，整改 skill 在 `specs/<dim>/skills/`）；`baselines/`、`question-sets/` 不改名（语义已清晰，减少改动面）。
- **D7 分支策略**：`refactor/layout` 单分支分阶段提交，dispatch 验证后合 main；不合入前 cron 不受影响（只在 main 生效）。

## 8. 风险与回滚

> 存量链接补救（2026-12-31 补充实施）：重构前最终结构已打归档 tag **`legacy-layout`**（合入 squash 后重锚到重构前 main 实际末点 5bf6742，完整覆盖 12-31 前全部旧路径报告；原文"782da7a"系当时本地 main ref 滞后误判，见 §1 事实修正）。合入 main 后，存量 issue 里的旧 blob 链接（`/blob/main/scheduled-reports/...` 等）把 `/blob/main/` 换成 `/blob/legacy-layout/` 即可直接访问原文；tag 不可 dispatch/不可漂移，无旧 workflow 误触发风险。说明见 `reports/README.md`。

| 风险 | 缓解 |
|------|------|
| 合入 main 后 workflow 路径失配导致定时任务静默失败 | Phase 6 全量 dispatch 验证 + 合入后连续 2 天观察回写 |
| repo-changes 依赖 self-hosted runner 本机缓存，路径迁移致首轮全量重建 | 属预期成本（基线在 git，重建后自然收敛）；prune 不影响 baselines |
| 规范双头分叉合并取舍失误 | Phase 2 逐文件 diff 人工定稿，合入前用 `git diff specifications` 复核；specifications 分支废弃前保留 worktree |
| 外部项目仍克隆 `specifications` 分支取规范/skill，分支删除即断源 | specs/ 合入 main 后先冻结观察、README 公告 sparse-checkout 新用法，确认无引用再删 |
| 误触真实提单 | 全程 `--dry-run`，无 `ATOMGIT_TOKEN` 环境天然只打印；本地小站验证口径不变 |
| 回滚 | 分支合入前随时 `git checkout main` 即回到旧结构；合入后 `git revert -m 1 <merge>` |
