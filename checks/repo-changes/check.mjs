#!/usr/bin/env node
// check-repo-changes.mjs — incrementalCheck 项目「构建产物内容指纹」增量页面检测（现有维度增量检查的调度前置）
//
// 每项目流程（缓存根 = prepare-repo.mjs 的 destRoot()，默认 /tmp/.cache/geo-bot/projects）：
//   1) 未克隆 → prepare-repo.mjs 首次 blobless clone（按存在最新提交处理）
//   2) 已存在 → ls-remote 远端分支 tip vs 本地 refs/remotes/origin/<branch>：
//      一致且与 state.head 齐平 → no-change 零成本结束（不构建、不触碰工作区）；
//      不一致 → 有新提交 → 走构建（工作区对齐复用 prepare-repo.mjs：fetch+checkout，未提交改动全部丢弃）
//   3) 遍历 distDir 全部 *.html → <main> 元素纯文本（lib/html.mjs extractMainText，无 main 全文兜底）
//      → MD5（lib/page-hash.mjs，worker_threads 分片并发）
//   4) 与基线（baselines/html-md5/<项目id>.json，进 git 的各项目页面最新指纹表）逐路由比对：
//      基线无此路由 → added；md5 不同 → changed；基线有而本次 dist 无 → removed（单列）
//   5) 基线写回（pages 按路由排序保证 git diff 稳定）；构建+指纹+比对+写回全部成功才推进 state.head，
//      失败保持原 head、下次自动重试
//   6) runPageChecks：对 added+changed 增量页读 dist HTML，跑现有维度口径的单页投影检查
//      （lib/page-checks.mjs：tdk 缺失/jsonld 单页/a-tag/image-alt/structure；--checks 选维、--max-checks 上限）
//      + 跨页判重（lib/tdk-dup.mjs 与全量 TDK 维度同源：非空值分组、canonical 豁免、tdkWhitelist 剔除；
//      title/description 重复=error 入台账，keywords=warn；增量页仅携带自己命中的重复组；
//      全量判重分组每轮还用于重估台账存量"跨页重复"明细——重复对端下架/修复时，未变化页也销账/更新）
//
// 与旧版（deps 图反查）的差异：不再解析 .geo dump / git log 改动文件——构建产物即真值，
// 框架无关（vitepress/nuxt 同路径），无 v8 格式与构建端 node 版本耦合，也不依赖站方 dump 插件质量。
// 首轮无基线 → baseline-init：全量落盘指纹，不计入增量清单（避免全页 added 噪声，页级检查同跳过）。
// 本轮不写 reports、提单归属口径（并入原维度 or 本维度前缀）待定。
//
// 用法：node checks/repo-changes/check.mjs [--site=ID] [--no-build] [--force-build] [--skip-build] [--conc=N] [--checks=a,b] [--max-checks=N]

import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { now } from '../lib/report.mjs';
import { loadProjects, findProject } from '../lib/config.mjs';
import { hashDist } from '../lib/page-hash.mjs';
import { checkPageHtml, PAGE_CHECK_DIMS } from '../lib/page-checks.mjs';
import { buildTdkWhitelistMatchers, buildFieldMaps, splitDuplicateGroups, TDK_FIELDS, DUP_ISSUE_FIELDS } from '../lib/tdk-dup.mjs';
import { parseOwnerRepo, findIssuesByTitlePrefix, reconcileIssue, closeIssueCommentBody, hasToken } from '../lib/atomgit.mjs';
import { destRoot as getDestRoot, resolvePlan, syncProject } from './prepare-repo.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const BASELINE_DIR = resolve(__dirname, '..', '..', 'baselines', 'html-md5');
const LEDGER_DIR = resolve(__dirname, '..', '..', 'baselines', 'incremental-issues');
const GIT_ENV = { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_LFS_SKIP_SMUDGE: '1' };
// 提单前缀（查重键，开始提单后不可变更）：滚动单，正文=问题台账全量视图
const ISSUE_PREFIXES = { tdk: '[GEO Incremental TDK]', jsonld: '[GEO Incremental JSON-LD]' };
const DIM_LABELS = { tdk: '增量页 TDK 缺失', jsonld: '增量页 JSON-LD 硬性错误' };
// 进入台账（提单）的维度=原维度现行会提单的硬性口径；a-tag/image-alt/structure 原维度不提单，
// 增量投影只记 stats 告警，不开提单通道
const SUBMIT_DIMS = Object.keys(ISSUE_PREFIXES);

// ── CLI（照仓库手工解析风格）──
const opts = { site: '', noBuild: false, forceBuild: false, skipBuild: false, conc: 4, checks: [...PAGE_CHECK_DIMS], maxChecks: 500, submitIssues: false, dryRun: false };
for (const a of process.argv.slice(2)) {
  if (a === '-h' || a === '--help') {
    console.log('用法: node checks/repo-changes/check.mjs [--site=ID] [--no-build] [--force-build] [--skip-build] [--conc=N] [--checks=a,b] [--max-checks=N] [--submit-issues] [--dry-run]');
    console.log(`单页检查维度 --checks 可选：${PAGE_CHECK_DIMS.join(',')}（传空整体关闭）；默认全部、增量页上限 ${opts.maxChecks}（--max-checks 覆盖）`);
    console.log('提单：--submit-issues 按问题台账滚动写回双前缀 [GEO Incremental TDK] / [GEO Incremental JSON-LD]；--dry-run 只打印；--skip-build 调试轮绝不写回');
    process.exit(0);
  } else if (a.startsWith('--site=')) opts.site = a.slice(7);
  else if (a.startsWith('--conc=')) opts.conc = Math.max(1, parseInt(a.slice(7), 10) || 1);
  else if (a.startsWith('--checks=')) opts.checks = a.slice(9).split(',').map((s) => s.trim()).filter((s) => PAGE_CHECK_DIMS.includes(s));
  else if (a.startsWith('--max-checks=')) opts.maxChecks = Math.max(1, parseInt(a.slice(13), 10) || 1);
  else if (a === '--no-build') opts.noBuild = true;
  else if (a === '--force-build') opts.forceBuild = true;
  else if (a === '--skip-build') opts.skipBuild = true;
  else if (a === '--submit-issues') opts.submitIssues = true;
  else if (a === '--dry-run') opts.dryRun = true;
  else {
    console.error(`未知参数: ${a}`);
    process.exit(2);
  }
}

const short = (h) => (h ? h.slice(0, 10) : '—');
const dimsDesc = () => opts.checks.join('/');
const modeDesc = [
  opts.site ? `--site=${opts.site}` : 'incrementalCheck 全部项目',
  opts.noBuild && '--no-build',
  opts.forceBuild && '--force-build',
  opts.skipBuild && '--skip-build',
  opts.submitIssues && '--submit-issues',
  opts.dryRun && '--dry-run',
  `conc=${opts.conc}`,
].filter(Boolean).join(' ');

function git(cwd, args) {
  const r = spawnSync('git', ['-C', cwd, ...args], { encoding: 'utf8', env: GIT_ENV });
  return { code: r.status ?? 1, out: (r.stdout || '').trim() };
}

const headOf = (cwd, ref) => {
  const r = git(cwd, ['rev-parse', '--verify', '--quiet', ref]);
  return r.code === 0 && r.out ? r.out : null;
};

// 远端 tip；branch 传空 = 解析远端默认分支（ls-remote --symref HEAD）
function remoteTip(cwd, branch) {
  const r = branch
    ? git(cwd, ['ls-remote', 'origin', `refs/heads/${branch}`])
    : git(cwd, ['ls-remote', '--symref', 'origin', 'HEAD']);
  if (r.code !== 0 || !r.out) return { branch: branch || null, tip: null };
  if (branch) {
    const line = r.out.split('\n').find((l) => l.includes(`refs/heads/${branch}`));
    return { branch, tip: line ? line.split(/\s+/)[0] : null };
  }
  const sym = /ref: refs\/heads\/(\S+)/.exec(r.out);
  const shaLine = r.out.split('\n').find((l) => !l.startsWith('ref:') && l.includes('\tHEAD'));
  return { branch: sym ? sym[1] : null, tip: shaLine ? shaLine.split(/\s+/)[0] : null };
}

function loadState() {
  try {
    return JSON.parse(readFileSync(resolve(__dirname, 'state', 'repo-changes-state.json'), 'utf8'));
  } catch {
    return {};
  }
}

// ── 基线：baselines/html-md5/<id>.json（进 git，脚本生成物只许改本脚本后重跑）──
// 结构：{ version, updatedAt, sourceCommit, pages: { [route]: { md5, firstSeen, lastChanged, commit } } }

function baselineFile(id) {
  return resolve(BASELINE_DIR, `${id}.json`);
}

function loadBaseline(id) {
  try {
    const b = JSON.parse(readFileSync(baselineFile(id), 'utf8'));
    return b && b.pages ? b : null;
  } catch {
    return null;
  }
}

function comparePages(basePages, current) {
  const added = [];
  const changed = [];
  const removed = [];
  let same = 0;
  for (const [route, cur] of current) {
    const old = basePages[route];
    if (!old) added.push({ route, md5: cur.md5, file: cur.file });
    else if (old.md5 !== cur.md5) changed.push({ route, from: old.md5, to: cur.md5, file: cur.file });
    else same++;
  }
  for (const [route, old] of Object.entries(basePages)) {
    if (!current.has(route)) removed.push({ route, md5: old.md5 });
  }
  return { added, changed, removed, same };
}

function buildBaseline(oldPages, current, cmp, commit) {
  const ts = now();
  const bumped = new Map();
  for (const a of cmp.added) bumped.set(a.route, { md5: a.md5, firstSeen: ts, lastChanged: ts, commit });
  for (const c of cmp.changed) {
    bumped.set(c.route, { md5: c.to, firstSeen: oldPages[c.route]?.firstSeen ?? ts, lastChanged: ts, commit });
  }
  const pages = {};
  for (const [route] of [...current].sort((x, y) => x[0].localeCompare(y[0]))) {
    pages[route] = bumped.get(route) ?? oldPages[route];
  }
  return { version: 1, updatedAt: ts, sourceCommit: commit, pages };
}

function saveBaseline(id, base) {
  mkdirSync(BASELINE_DIR, { recursive: true });
  writeFileSync(baselineFile(id), `${JSON.stringify(base, null, 2)}\n`, 'utf8');
}

// ── 问题台账：baselines/incremental-issues/<id>.json（进 git，issue 滚动更新的依据）──
// 结构 { version, updatedAt, dims: { tdk: { [route]: { details[], since, commit } }, jsonld: {...} } }
// 入/销账规则：增量页本轮 error → 记账（保留原 since，刷新 commit）；本轮复检无 error → 销账；
// removed 页（产物中已消失）→ 销账（页面本体已移除，问题不复存在；路由若回归再按增量重检入账）；
// "跨页重复"入账项每轮按全量判重分组补偿重估明细（重复成立与否取决于对端页，对端下架/修复无需本页指纹变化）；
// 页不可读/未进增量集（且非重复明细）→ 不动（无法判定，防误销）。台账非空=有 issue；清空=可 /close。

function ledgerFile(id) {
  return resolve(LEDGER_DIR, `${id}.json`);
}

function loadLedger(id) {
  try {
    const l = JSON.parse(readFileSync(ledgerFile(id), 'utf8'));
    if (l && l.dims) {
      for (const d of SUBMIT_DIMS) l.dims[d] ??= {};
      return l;
    }
  } catch {
    /* 首轮 */
  }
  return { version: 1, updatedAt: null, dims: Object.fromEntries(SUBMIT_DIMS.map((d) => [d, {}])) };
}

function saveLedger(id, ledger) {
  ledger.updatedAt = now();
  for (const d of SUBMIT_DIMS) {
    ledger.dims[d] = Object.fromEntries(Object.entries(ledger.dims[d]).sort((a, b) => a[0].localeCompare(b[0])));
  }
  mkdirSync(LEDGER_DIR, { recursive: true });
  writeFileSync(ledgerFile(id), `${JSON.stringify(ledger, null, 2)}\n`, 'utf8');
}

function applyLedgerUpdate(ledger, pc, commit, removedRoutes) {
  let dirty = false;
  const ts = now();
  for (const p of pc.pages) {
    if (p.error) continue; // 页不可读：无法判定，保持台账原状
    for (const dim of SUBMIT_DIMS) {
      const details = (p.issues || []).filter((i) => i.dim === dim && i.level === 'error').map((i) => i.detail);
      const old = ledger.dims[dim][p.route];
      if (details.length) {
        if (!old || old.details.join('|') !== details.join('|') || old.commit !== commit) {
          ledger.dims[dim][p.route] = { details, since: old?.since ?? ts, commit };
          dirty = true;
        }
      } else if (old) {
        delete ledger.dims[dim][p.route];
        dirty = true;
      }
    }
  }
  // removed 页销账：产物中已无此路由，问题随页面本体消失，直接清账（下轮若回归且仍 error 会重新入账）
  for (const route of removedRoutes || []) {
    for (const dim of SUBMIT_DIMS) {
      if (ledger.dims[dim][route]) {
        delete ledger.dims[dim][route];
        dirty = true;
      }
    }
  }
  return dirty;
}

// 跨页重复销账补偿：重复结论取决于全量产物分组，而台账页只有自身指纹变化才会进增量集复检——
// 典型盲区：重复对端页被下架/修复后本页未变，存量"跨页重复（与 X）"明细永不销账
// （openGauss issue520 bohai 案，2026-12 批量下架 user-practice 对端页后 14 行滞留）。
// 处理：每轮用全量 dupIndex 重估台账存量 tdk 条目的重复明细——对端失效→移除该明细（整条为空即销账）、
// 组构成变化→刷新明细（保留原 since）；"缺失"类自证明明细在本页指纹未变时结论不变，原样保留；
// 本轮 dist 不可读（error）的页整体不动，防误销。
const DUP_DETAIL_RE = /跨页重复（与/;

function reconcileDupLedger(ledger, dupMap, commit, skipRoutes) {
  if (!dupMap) return false;
  let dirty = false;
  for (const [route, e] of Object.entries(ledger.dims.tdk)) {
    if (skipRoutes?.has(route)) continue;
    const self = e.details.filter((d) => !DUP_DETAIL_RE.test(d));
    const dup = (dupMap.get(route) || []).filter((i) => i.level === 'error').map((i) => i.detail);
    const merged = [...self, ...dup];
    if (merged.join('|') !== e.details.join('|')) {
      if (merged.length) ledger.dims.tdk[route] = { details: merged, since: e.since, commit };
      else delete ledger.dims.tdk[route];
      dirty = true;
    }
  }
  return dirty;
}

const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const startedAt = now();
const dateStr = startedAt.slice(0, 10);
const reportRows = [];

function reportUrlFor(file) {
  const ghRepo = process.env.GITHUB_REPOSITORY || 'opensourceways/daily-check-workflow';
  const refName = process.env.GITHUB_REF_NAME || 'main';
  return `https://github.com/${ghRepo}/blob/${refName}/reports/incremental/${dateStr}/${file}`;
}

function ledgerTable(dim, ledger) {
  const lines = [`| 页面 | 问题 | 起始 | 最近确认 commit |`, `|------|------|------|-----------------|`];
  for (const [route, e] of Object.entries(ledger.dims[dim])) {
    lines.push(`| \`${route}\` | ${e.details.map(cell).join('；')} | ${e.since.slice(0, 10)} | \`${e.commit.slice(0, 10)}\` |`);
  }
  return lines;
}

function issueTitle(dim, project, count) {
  return `${ISSUE_PREFIXES[dim]} ${project.name}（${project.id}）：${count} 个增量页面存在${dim === 'tdk' ? ' title/description 缺失' : ' JSON-LD 硬性错误'}`;
}

// 单一版正文（对齐 robots 维度例外）：issue 直接嵌台账明细，尾部链当日汇总 report.md
function issueBodyFor(dim, project, ledger) {
  const lines = [];
  lines.push(`本 issue 由 GEO 专项检查**滚动维护**：上游新提交 → 本机构建 → 产物内容指纹比对 → 新增/变更页面跑既有维度单页检查；正文即当前问题台账全量视图。`);
  lines.push('');
  lines.push(`页面修复合并后，其内容必然变化并被下轮增量（每日 07:00 UTC）自动复检**销账**；跨页重复类问题若对端页面已下架/修复，本页即使未变化也会在下轮按全量判重自动重估销账；台账清空后本 issue 将自动评论 \`/close\` 关闭，期间不因新问题重复开单。`);
  lines.push('');
  lines.push(...ledgerTable(dim, ledger));
  lines.push('');
  lines.push('## 处理说明');
  lines.push(dim === 'tdk'
    ? '- 缺失类问题：为上述页面补齐 `<title>` 与 `<meta name="description">`；跨页重复类问题：使重复的 title/description 恢复页面间互异（构建产物口径，源码侧即模板/page meta 配置）'
    : '- 修复上述页面 JSON-LD 的语法错误 / `@context` 异常（硬性项口径与 [GEO JSON-LD] 维度一致）');
  lines.push('- 告警级明细（Google 必填属性、重复块、链接文案/alt/结构类）不计入本台账，见当日汇总报告：[report.md](' + reportUrlFor('report.md') + ')');
  lines.push('- issue 未关闭期间同台账内容有更新会直接刷新本单正文；误报请评论说明后关闭');
  return lines.join('\n');
}

async function submitLedgerIssues(project, id, rec) {
  const ledger = loadLedger(id);
  const pc = rec.pageChecks || { pages: [] }; // 本轮仅 removed（或无增量）时无复检页，台账仍要销账+判重补偿
  let dirty = applyLedgerUpdate(ledger, pc, rec.newHead, (rec.removed || []).map((x) => x.route));
  const unreadable = new Set(pc.pages.filter((p) => p.error).map((p) => p.route));
  if (reconcileDupLedger(ledger, rec.dupMap, rec.newHead, unreadable)) dirty = true;
  if (dirty) saveLedger(id, ledger);
  rec.ledgerCounts = Object.fromEntries(SUBMIT_DIMS.map((d) => [d, Object.keys(ledger.dims[d]).length]));
  const target = parseOwnerRepo(project.repo);
  // verifiedClean：本函数仅在「构建+指纹+(单页检查或 removed/判重补偿)全部成功执行到步骤 7」路径被调用（任一步失败都已提前 return，
  // 且 --skip-build/--no-build 走不到这里），故本轮得出"台账空=无问题"结论是可靠的。
  // ⚠️ 不可写 rec.status === 'analyzed'——status 在 analyzeProject 末尾才置，早于此调用（历史 bug，R3 实测暴露）。
  const verifiedClean = true;
  rec.issueActions = {};
  for (const dim of SUBMIT_DIMS) {
    const logPrefix = `[incremental:${dim}] ${id}`;
    if (!target) {
      rec.issueActions[dim] = 'no-owner-repo';
      console.log(`${logPrefix}: repo 无法解析 owner/repo，无法提单`);
      continue;
    }
    let existing = [];
    try {
      existing = await findIssuesByTitlePrefix({ ...target, prefix: ISSUE_PREFIXES[dim], state: 'open' });
    } catch (e) {
      rec.issueActions[dim] = 'query-failed';
      console.log(`${logPrefix}: ⚠️ 查询未关闭 issue 失败（${e.message}），为避免重复写回本维度跳过`);
      continue;
    }
    const hasIssue = Object.keys(ledger.dims[dim]).length > 0;
    if (!hasIssue && !existing.length) {
      rec.issueActions[dim] = 'none';
      continue;
    }
    if (hasIssue && existing.length && !dirty) {
      rec.issueActions[dim] = 'unchanged'; // 台账无变化且已挂单，不重复 PATCH
      continue;
    }
    const count = Object.keys(ledger.dims[dim]).length;
    const outcome = await reconcileIssue({
      target,
      existing,
      canWrite: hasToken(),
      hasIssue,
      verifiedClean,
      title: hasIssue ? issueTitle(dim, project, count) : '',
      body: hasIssue ? issueBodyFor(dim, project, ledger) : '',
      closeBody: closeIssueCommentBody(`${DIM_LABELS[dim]}滚动检查`, dateStr),
      dryRun: opts.dryRun,
      logPrefix,
    });
    rec.issueActions[dim] = outcome.action;
    if (outcome.url) rec.issueUrls = { ...(rec.issueUrls || {}), [dim]: outcome.url };
  }
  reportRows.push({ project, id, rec, ledger });
}

// 当日汇总报告（单一版维度例外：汇总含全量明细，issue 正文同源）
function buildSummaryMd() {
  const lines = [];
  lines.push(`# 增量页面检查（check-repo-changes）汇总报告 — ${dateStr}`, '');
  lines.push(`- 运行时间：${startedAt}｜模式：${modeDesc}`, '');
  lines.push('| 项目 | 检测 | 新增 | 变更 | 移除 | 台账 TDK | 台账 JSON-LD | 提单动作 |', '|------|------|------|------|------|----------|--------------|----------|');
  for (const { id, rec } of reportRows) {
    const r = rec;
    const acts = SUBMIT_DIMS.map((d) => `${d}:${r.issueActions?.[d] ?? '-'}`).join(' ');
    lines.push(`| ${id} | ${short(r.oldHead)}→${short(r.newHead)} | ${(r.added || []).length} | ${(r.changed || []).length} | ${(r.removed || []).length} | ${r.ledgerCounts?.tdk ?? '-'} | ${r.ledgerCounts?.jsonld ?? '-'} | ${acts} |`);
  }
  for (const { project, id, rec, ledger } of reportRows) {
    lines.push('', `## ${project.name}（${id}）`, '');
    lines.push(`- 源码：\`${short(rec.oldHead)}\` → \`${short(rec.newHead)}\`（${rec.branch || '默认分支'}）｜状态：${rec.status}`);
    lines.push(`- dist 页面 ${rec.distFiles} 个（无 main 兜底 ${rec.noMain}，路由归并异常 ${rec.dupRoutes}）｜本轮单页检查 ${rec.pageChecks?.checked ?? 0} 页（错误页 ${rec.pageChecks?.errorPages ?? 0}·告警页 ${rec.pageChecks?.warnPages ?? 0}·干净 ${rec.pageChecks?.cleanPages ?? 0}）`);
    for (const dim of SUBMIT_DIMS) {
      const entries = Object.entries(ledger.dims[dim]);
      lines.push('', `### ${DIM_LABELS[dim]}（台账 ${entries.length} 页）`);
      if (!entries.length) lines.push('', '（无）');
      else lines.push('', ...ledgerTable(dim, ledger));
    }
    const warnPages = (rec.pageChecks?.pages || []).filter((p) => p.issues?.length);
    if (warnPages.length) {
      lines.push('', `### 告警参考（未入台账，前 ${warnPages.length > 20 ? 20 : warnPages.length} 页）`);
      lines.push('', '| 页面 | 告警 |', '|------|------|');
      for (const p of warnPages.slice(0, 20)) {
        const warns = p.issues.filter((i) => i.level === 'warn').slice(0, 4).map((i) => `${i.dim}:${i.detail}`).join('；');
        if (warns) lines.push(`| \`${p.route}\` | ${cell(warns)} |`);
      }
    }
  }
  return `${lines.join('\n')}\n`;
}

// 打印截断清单（added/changed/removed 通用）
function printList(label, items, pick) {
  if (!items.length) return;
  console.log(`   ${label} ${items.length} 个:`);
  for (const it of items.slice(0, 6)) console.log(`     - ${pick(it)}`);
  if (items.length > 6) console.log(`     … 其余 ${items.length - 6} 个未展示`);
}

// ── 跨页判重（全量产物分组，口径与 [GEO TDK Duplicate] 同源，实现收敛在 lib/tdk-dup.mjs）──
// 增量页只"携带"自己命中的重复组：title/description 重复=error（入台账提单），keywords=warn；
// canonical 豁免组与项目 tdkWhitelist 命中页按原口径剔除。分组基于 dist 全部页面（判重是整体语义）。
function buildDupIndex(project, hashed) {
  const matchers = buildTdkWhitelistMatchers(project.tdkWhitelist || []);
  const pages = [];
  for (const [route, p] of hashed.pages) {
    if (matchers.some((m) => m.match(route))) continue;
    pages.push({ route, title: p.title, description: p.description, keywords: p.keywords, canonical: p.canonical });
  }
  const maps = buildFieldMaps(pages);
  const map = new Map(); // route -> issues[]
  let groups = 0;
  let exempted = 0;
  for (const field of TDK_FIELDS) {
    const split = splitDuplicateGroups(maps.get(field));
    exempted += split.exempted.length;
    const level = DUP_ISSUE_FIELDS.includes(field) ? 'error' : 'warn';
    for (const [value, members] of split.duplicates) {
      groups++;
      const brief = value.length > 60 ? `${value.slice(0, 60)}…` : value;
      for (const m of members) {
        const others = members.filter((x) => x.route !== m.route).map((x) => x.route);
        const list = others.slice(0, 3).join('、') + (others.length > 3 ? ` 等 ${others.length} 页` : '');
        const arr = map.get(m.route) || [];
        arr.push({ dim: 'tdk', level, detail: `${field} 跨页重复（与 ${list}）："${cell(brief)}"` });
        map.set(m.route, arr);
      }
    }
  }
  return { map, groups, exempted, excluded: hashed.pages.size - pages.length };
}

// ── 增量页单页检查（现有维度口径的单页投影，判定收敛在 lib/page-checks.mjs）──
// 输入 = 基线比对出的 added+changed 页面（removed 无产物页，仅计数供核对）；读本地 dist HTML。
// dupIndex（buildDupIndex.map）命中的重复组问题一并并入（dims 含 tdk 时）。
async function runPageChecks(project, distDir, cmp, hashed, dims, maxChecks, dupIndex) {
  const targets = [
    ...cmp.added.map((a) => ({ ...a, kind: 'added' })),
    ...cmp.changed.map((c) => ({ ...c, kind: 'changed' })),
  ];
  const truncated = targets.length > maxChecks;
  const pages = [];
  let errorPages = 0;
  let warnPages = 0;
  let dupHits = 0;
  for (const t of truncated ? targets.slice(0, maxChecks) : targets) {
    const file = t.file ?? hashed.pages.get(t.route)?.file;
    let html;
    try {
      html = readFileSync(resolve(distDir, file), 'utf8');
    } catch {
      pages.push({ route: t.route, kind: t.kind, error: 'dist 文件不可读' });
      continue;
    }
    const { issues: base, metrics } = checkPageHtml(html, t.route, dims);
    const issues = [...base];
    if (dims.includes('tdk') && dupIndex?.has(t.route)) {
      issues.push(...dupIndex.get(t.route));
      dupHits++;
    }
    if (issues.some((i) => i.level === 'error')) errorPages++;
    else if (issues.length) warnPages++;
    const page = { route: t.route, kind: t.kind, file, issueCount: issues.length };
    if (issues.length) {
      page.issues = issues;
      page.metrics = metrics;
    }
    pages.push(page);
  }
  return {
    dims,
    checked: pages.length,
    skippedByCap: truncated ? targets.length - maxChecks : 0,
    errorPages,
    warnPages,
    dupHits,
    cleanPages: pages.length - errorPages - warnPages,
    removedCount: cmp.removed.length,
    pages,
  };
}

// ── 主流程 ──

async function analyzeProject(planRow, destRoot, state, projects) {
  const [id, url, cfgBranch] = planRow;
  const dest = resolve(destRoot, id);
  const project = findProject(projects, id) || { id };
  const ar = typeof project.incrementalCheck === 'object' && project.incrementalCheck ? project.incrementalCheck : {};
  const rec = {
    id, dest, branch: cfgBranch || '', firstClone: false, hasNew: null, pendingRetry: false,
    oldHead: state[id]?.head || null, newHead: null,
    distFiles: null, hashMs: null, hashWorkers: null, noMain: null, dupRoutes: null,
    added: null, changed: null, removed: null, sameCount: null, baselineInit: false,
    pageChecks: null, dupMap: null, dupGroups: null, dupExempted: null, dupWhitelistExcluded: null, buildMs: null, status: '', error: null,
  };
  const prevHead = rec.oldHead || null;

  // distDir 为 incrementalCheck 必填（指纹/runPageChecks 都要用）；缺失时在克隆/构建之前快速失败防烧空跑
  if (!project.distDir) {
    rec.status = 'error';
    rec.error = '未配置 distDir（incrementalCheck 必填，构建产物目录）';
    console.log(`   !! ${rec.error}`);
    return rec;
  }

  // 1) 未克隆 → 首克隆按「存在最新提交」处理
  if (!existsSync(resolve(dest, '.git'))) {
    rec.firstClone = true;
    rec.hasNew = true;
    syncProject(id);
    rec.newHead = headOf(dest, 'HEAD');
    console.log(`   首克隆完成（按存在最新提交处理）：tip ${short(rec.newHead)}`);
  } else {
    // 2) 轻量检测：远端 tip vs 本地 origin/<branch>
    const detectBranch = () => cfgBranch || (() => {
      const r = git(dest, ['symbolic-ref', '--quiet', '--short', 'HEAD']);
      return r.code === 0 ? r.out : '';
    })();
    let b = detectBranch();
    let remote = remoteTip(dest, b);
    if (!remote.tip) {
      // 探测失败常见于被检仓换源（config repo 已改、缓存 origin 仍指旧仓，分支在旧仓不存在）；
      // 换源 set-url 本在同步步骤（检测之后）执行 → 先跑一次同步再重探测一次。
      // try 包裹：分支真不存在时 syncProject 会抛错，不重试同步则只回原错误
      try {
        console.log(`   ${b ? `origin/${b}` : '默认分支'} 探测失败，疑似 config repo 已换源而缓存 origin 未切，先同步换源再重探测`);
        syncProject(id);
        b = detectBranch();
        remote = remoteTip(dest, b);
      } catch (e) {
        console.log(`   同步换源重试失败: ${e.message}`);
      }
    }
    if (!remote.tip) {
      rec.status = 'error';
      rec.error = `远端分支不存在或 ls-remote 失败: origin/${b || 'HEAD'}`;
      console.log(`   !! ${rec.error}`);
      return rec;
    }
    rec.branch = remote.branch || b;
    const localTip = headOf(dest, `refs/remotes/origin/${rec.branch}`);
    rec.newHead = remote.tip;
    if (remote.tip === localTip && prevHead === remote.tip && !opts.forceBuild) {
      rec.hasNew = false;
      rec.status = 'no-change';
      console.log(`   无新提交（origin/${rec.branch} tip ${short(remote.tip)}），跳过构建与指纹比对`);
      return rec;
    }
    rec.hasNew = remote.tip !== localTip;
    rec.pendingRetry = !rec.hasNew; // tip 未动但上次未处理完（构建/指纹/写回失败或 --no-build 中断）
    console.log(`   ${rec.hasNew ? '存在新提交' : '上游无新提交但上次未处理完，重试'}：${short(prevHead || localTip)} → ${short(remote.tip)}`);
  }

  // 3) --no-build 只检测（不触碰工作区、不构建、不推进 head）
  if (opts.noBuild) {
    rec.status = 'detected';
    return rec;
  }
  if (!rec.hasNew && !rec.pendingRetry && !opts.forceBuild) {
    rec.status = 'no-change';
    return rec;
  }

  // 4) 构建（--skip-build 跳过对齐与构建，直接指纹盘上现有 dist——调试/首轮基线引导用，不推进 head）
  if (!opts.skipBuild) {
    syncProject(id); // 工作区对齐远端 tip（含丢弃未提交改动）
    const buildCmd = ar.buildCmd;
    if (!buildCmd) {
      rec.status = 'error';
      rec.error = '未配置 incrementalCheck.buildCmd（openGauss 仓自带 build 含 git fetch --unshallow 不可用，需与站方确认后写入 projects.config.json）';
      console.log(`   !! ${rec.error}`);
      return rec;
    }
    const installCmd = ar.installCmd ||
      (existsSync(resolve(dest, 'pnpm-lock.yaml')) ? 'pnpm install'
        : existsSync(resolve(dest, 'yarn.lock')) ? 'yarn install'
          : existsSync(resolve(dest, 'package-lock.json')) ? 'npm ci' : 'npm install');
    // PATH 注入项目 node_modules/.bin：buildCmd 可能直接调裸 bin（如 vitepress build app），
    // 不经 pnpm run/exec 时 shell 里没有项目本地 bin 目录（runner 实测 /bin/sh: vitepress: not found）
    // COREPACK_ENABLE_DOWNLOAD_PROMPT=0：installCmd 经 corepack 跑非缓存版本 pnpm 时，CI 非交互
    //   环境会卡在首下载确认（stderr 关闭 → 直接失败），置 0 允许静默下载；
    // COREPACK_NPM_REGISTRY 指 npmmirror：portal-x86 直连 registry.npmjs.org 拉 tarball 不稳定（实测 ECONNRESET）
    const buildEnv = { ...process.env, GIT_LFS_SKIP_SMUDGE: '1', COREPACK_ENABLE_DOWNLOAD_PROMPT: '0', COREPACK_NPM_REGISTRY: 'https://registry.npmmirror.com', PATH: `${resolve(dest, 'node_modules', '.bin')}:${process.env.PATH}` };
    // stdio: stdout 透传（Action 日志可查进度），stderr 收集不回显——站点构建的 engines 警告/
    // sass deprecated 等噪声量大（runlog 实测），失败判定看 exit code，错误尾部由本脚本转述
    const runCmd = (cmd) => {
      const r = spawnSync(cmd, { cwd: dest, shell: true, stdio: ['ignore', 'inherit', 'pipe'], env: buildEnv });
      const tail = (r.stderr?.toString() ?? '').trim().split('\n').filter(Boolean).slice(-15).map((l) => `   | ${l}`).join('\n');
      return { status: r.status, tail };
    };

    const t0 = Date.now();
    const install = runCmd(installCmd);
    if (install.status !== 0) {
      rec.status = 'error';
      rec.error = `install 失败: ${installCmd}（head 未推进，下次自动重试）`;
      console.log(`   !! ${rec.error}`);
      if (install.tail) console.log(`   stderr 尾部：\n${install.tail}`);
      return rec;
    }
    const build = runCmd(buildCmd);
    if (build.status !== 0) {
      rec.status = 'error';
      rec.error = `构建失败: ${buildCmd}（head 未推进，下次自动重试）`;
      console.log(`   !! ${rec.error}`);
      if (build.tail) console.log(`   stderr 尾部：\n${build.tail}`);
      return rec;
    }
    rec.buildMs = Date.now() - t0;
  } else {
    console.log('   --skip-build：跳过工作区对齐与构建，直接对盘上现有 dist 算指纹（调试用，不推进 head）');
  }

  // 5) 产物指纹 + 基线比对
  const distDir = resolve(dest, project.distDir);
  if (!existsSync(distDir)) {
    rec.status = 'error';
    rec.error = `构建产物目录不存在: ${project.distDir}（检查 distDir 配置/构建是否产出；--skip-build 需盘上已有 dist）`;
    console.log(`   !! ${rec.error}`);
    return rec;
  }
  const hashed = await hashDist(distDir, { conc: opts.conc, domain: project.domain || '' });
  rec.distFiles = hashed.files;
  rec.hashMs = hashed.ms;
  rec.hashWorkers = hashed.workers;
  rec.noMain = hashed.noMain;
  rec.dupRoutes = hashed.dupRoutes;
  console.log(`   指纹：${hashed.files} 个 HTML（main 外兜底 ${hashed.noMain}，路由归并异常 ${hashed.dupRoutes}），worker ${hashed.workers}，${hashed.ms}ms`);
  if (!hashed.files) {
    rec.status = 'error';
    rec.error = 'dist 下未找到任何 HTML';
    console.log(`   !! ${rec.error}`);
    return rec;
  }

  const base = loadBaseline(id);
  let cmp;
  if (!base) {
    rec.baselineInit = true;
    rec.added = [];
    rec.changed = [];
    rec.removed = [];
    rec.sameCount = 0;
    saveBaseline(id, buildBaseline({}, hashed.pages, {
      added: [...hashed.pages].map(([route, p]) => ({ route, md5: p.md5 })), changed: [], removed: [],
    }, rec.newHead));
    console.log(`   基线首轮初始化：${hashed.files} 页全量落盘 baselines/html-md5/${id}.json（不计增量清单）`);
  } else {
    cmp = comparePages(base.pages, hashed.pages);
    rec.added = cmp.added;
    rec.changed = cmp.changed;
    rec.removed = cmp.removed;
    rec.sameCount = cmp.same;
    printList('新增页面', cmp.added, (x) => x.route);
    printList('内容变更', cmp.changed, (x) => `${x.route} (${x.from.slice(0, 8)}→${x.to.slice(0, 8)})`);
    printList('移除页面', cmp.removed, (x) => x.route);
    console.log(`   增量：新增 ${cmp.added.length} · 变更 ${cmp.changed.length} · 移除 ${cmp.removed.length} · 不变 ${cmp.same}`);
    if (cmp.added.length || cmp.changed.length || cmp.removed.length) {
      saveBaseline(id, buildBaseline(base.pages, hashed.pages, cmp, rec.newHead));
    }
    // 6) 增量页单页检查（added+changed；removed 仅计数供核对）；跨页判重基于全量产物分组，
    //    无论本轮有无增量页都要构建——台账存量重复条目的补偿重估依赖它（对端页下架不要求本页变化）
    if (opts.checks.length) {
      const dupIndex = opts.checks.includes('tdk') ? buildDupIndex(project, hashed) : null;
      rec.dupMap = dupIndex?.map ?? null;
      if (dupIndex) {
        rec.dupGroups = dupIndex.groups;
        rec.dupExempted = dupIndex.exempted;
        rec.dupWhitelistExcluded = dupIndex.excluded;
      }
      if (cmp.added.length || cmp.changed.length) {
        rec.pageChecks = await runPageChecks(project, distDir, cmp, hashed, opts.checks, opts.maxChecks, dupIndex?.map);
        const pc = rec.pageChecks;
        console.log(`   页级检查：${pc.checked} 页（${dimsDesc()}）· 错误 ${pc.errorPages} · 告警 ${pc.warnPages} · 干净 ${pc.cleanPages}${pc.skippedByCap ? ` · 超上限未检 ${pc.skippedByCap}` : ''}${pc.removedCount ? ` · 另有移除页 ${pc.removedCount}（无产物，供死链/重定向核对）` : ''}`);
        if (dupIndex) console.log(`   跨页判重：全量分组重复组 ${dupIndex.groups}（canonical 豁免 ${dupIndex.exempted}，白名单剔除 ${dupIndex.excluded}）· 增量页命中 ${pc.dupHits}`);
        const problemPages = pc.pages.filter((p) => p.issues?.length);
        for (const p of problemPages.slice(0, 8)) {
          const errs = p.issues.filter((i) => i.level === 'error');
          const warns = p.issues.filter((i) => i.level === 'warn');
          console.log(`     - ${p.route} [${p.kind}] ${errs.length ? `⛔ ${errs.map((i) => `${i.dim}:${i.detail}`).join('；')}` : ''}${errs.length && warns.length ? ' ' : ''}${warns.length ? `⚠️ ${warns.slice(0, 3).map((i) => `${i.dim}:${i.detail}`).join('；')}${warns.length > 3 ? ` 等 ${warns.length} 项` : ''}` : ''}`);
        }
        if (problemPages.length > 8) console.log(`     … 其余 ${problemPages.length - 8} 个问题页未展示（全量见台账）`);
      } else {
        // 仅 removed（或模板改动未触及产物）轮：无页需复检，但 removed 销账与跨页重复补偿照跑
        console.log(`   本轮无增量页需复检${cmp.removed.length ? `（仅移除页 ${cmp.removed.length} 个）` : ''}，跳过单页检查，跑台账 removed 销账与跨页重复补偿重估`);
        if (dupIndex) console.log(`   跨页判重：全量分组重复组 ${dupIndex.groups}（canonical 豁免 ${dupIndex.exempted}，白名单剔除 ${dupIndex.excluded}）`);
      }
      // 7) 提单（问题台账滚动写回；--skip-build 调试轮绝不写回）
      if (opts.submitIssues && !opts.skipBuild) await submitLedgerIssues(project, id, rec);
    }
  }

  rec.status = 'analyzed';
  if (!opts.skipBuild) state[id] = { head: rec.newHead, lastRunAt: now(), buildOk: true };
  return rec;
}

console.log(`GEO 构建产物内容指纹增量检测 | ${now()} | ${modeDesc}`);

const destRoot = getDestRoot();
const plan = resolvePlan(opts.site ? 'ids' : 'incremental', opts.site ? [opts.site] : []);
if (!plan.length) {
  console.log('无可分析项目（incrementalCheck 未配置？）');
  process.exit(0);
}
const projects = await loadProjects();
const state = loadState();
const results = [];

for (const row of plan) {
  console.log(`\n── ${row[0]} (${row[2] || '默认分支'} @ ${row[1]}) → ${resolve(destRoot, row[0])}`);
  try {
    results.push(await analyzeProject(row, destRoot, state, projects));
  } catch (e) {
    results.push({ id: row[0], status: 'error', error: String(e.message || e) });
    console.log(`   !! 异常: ${e.message || e}`);
  }
}

mkdirSync(resolve(__dirname, 'state'), { recursive: true });
writeFileSync(resolve(__dirname, 'state', 'repo-changes-state.json'), JSON.stringify(state, null, 2), 'utf8');
const count = (s) => results.filter((r) => r.status === s).length;
const failed = count('error');

// 提单模式且本轮有台账写回动作 → 当日汇总报告（进 reports，由 Action commit 回写）
if (opts.submitIssues && reportRows.length) {
  const reportDir = resolve(__dirname, '..', '..', 'reports', 'incremental', dateStr);
  mkdirSync(reportDir, { recursive: true });
  writeFileSync(resolve(reportDir, 'report.md'), buildSummaryMd(), 'utf8');
  console.log(`\n汇总报告已写入 reports/incremental/${dateStr}/report.md`);
}

console.log(`\n完成: no-change ${count('no-change')} · detected ${count('detected')} · analyzed ${count('analyzed')} · 失败 ${failed}（缓存根 ${destRoot}）`);
process.exit(failed ? 1 : 0);
