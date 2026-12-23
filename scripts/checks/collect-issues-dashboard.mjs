// GEO issue 看板采集脚本：拉取各项目 AtomGit 仓库中标题以 "[GEO " 开头的**全量** issue（未关闭 + 已闭环），
// 把状态（累计/已闭环/未关闭、含是否关联 PR）刷新到 dashboard/issues-dashboard.md。
// 口径说明：
//   - 全量口径：未关闭与已闭环 issue 都采集——总览给出 累计 / 已闭环 / 未关闭（剩余）/ 闭环率，
//     并按检查维度（标题 `[GEO <维度>]` 前缀解析）跨项目聚合；看板每次全量重生成。
//   - 闭环判定：state=closed 或有 closed_at/finished_at（AtomGit 闭环时间为 finished_at）；已删除的 issue 无法追溯、不计入累计。
//   - 关联 PR 判定：扫本仓库 open/merged PR 的标题+正文里的 `#<编号>` 与 `/issues/<编号>` 引用，
//     命中 GEO issue 编号即视为该 issue 关联了该 PR（已闭环 issue 常由已合并 PR 关闭，同样展示关联）。
//   - 列表接口 per_page=100 翻页采集：单项目单状态最多 10 页（1000 条），超出截断并在分区标注
//     （openEuler/openGauss 官网 closed issue 量级已达 4~5 页，必须翻页，勿改回首页截断）。
//   - 某项目查询失败时该项目分区写"采集失败"；失败项目在上次记录里的 issue 行同样被移除（全量重生成口径）。
// CLI：--site=ID（只采集单个项目，其余项目分区与总览行沿用上次看板内容；
//      合计行与"按检查维度统计"表为跨项目聚合，单项目模式下沿用上次全量结果，待全量运行时重算）。
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadProjects, findProject } from '../lib/config.mjs';
import { parseOwnerRepo, listIssues, listPullRequests } from '../lib/atomgit.mjs';
import { writeStats, now } from '../lib/report.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..', '..');
const OUTPUT = resolve(ROOT, 'dashboard', 'issues-dashboard.md');

const PREFIX = '[GEO ';
const DIM_RE = /^\[GEO ([^\]]+)\]/;
const MAX_PAGES = 10; // 单项目单状态最多翻 10 页（1000 条），超出截断并在分区标注
const PAGE_DELAY_MS = 300; // 翻页间隔节流（匿名限流较紧）

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function arg(name) {
  const p = process.argv.find((a) => a.startsWith(`--${name}=`));
  return p ? p.slice(name.length + 3) : '';
}

function esc(cell) {
  return String(cell ?? '').replace(/\|/g, '\\|');
}

function dateOnly(iso) {
  return iso ? String(iso).slice(0, 10) : '-';
}

function dimOf(title) {
  const m = DIM_RE.exec(title || '');
  return m ? m[1] : '?';
}

// 从 PR 标题+正文提取其引用的 issue 编号集合
function referencedIssueNumbers(pr) {
  const text = `${pr.title || ''}\n${pr.body || ''}`;
  const nums = new Set();
  for (const m of text.matchAll(/#(\d+)/g)) nums.add(m[1]);
  for (const m of text.matchAll(/\/issues\/(\d+)(?![\d/])/g)) nums.add(m[1]);
  return nums;
}

// 429/5xx 退避重试（AtomGit 匿名限流较紧）
async function withRetry(fn, tries = 4) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const msg = String(err?.message || err);
      if (attempt < tries && /\b(429|5\d\d)\b/.test(msg)) {
        await sleep(1500 * attempt);
        continue;
      }
      throw err;
    }
  }
}

// 翻页拉取某状态（open/closed）下全部 issue，本地过滤 [GEO 前缀（列表按创建时间倒序，翻满即止）
async function fetchGeoIssues(target, state) {
  const out = [];
  let truncated = false;
  for (let page = 1; page <= MAX_PAGES; page++) {
    if (page > 1) await sleep(PAGE_DELAY_MS);
    const batch = await withRetry(() => listIssues({ ...target, state, page }));
    for (const i of batch) {
      if (typeof i.title === 'string' && i.title.startsWith(PREFIX) && !i.pull_request) out.push(i);
    }
    if (batch.length < 100) break;
    if (page === MAX_PAGES) truncated = true;
  }
  return { issues: out, truncated };
}

async function collectProject(project) {
  const entry = { projectId: project.id, projectName: project.name, repo: project.repo || '', issues: [], error: '', truncated: false };
  const target = parseOwnerRepo(project.repo);
  if (!target) {
    entry.error = `repo 无法解析 owner/repo：${project.repo || '未配置'}`;
    return entry;
  }
  let openRes, closedRes;
  try {
    openRes = await fetchGeoIssues(target, 'open');
    closedRes = await fetchGeoIssues(target, 'closed');
  } catch (err) {
    entry.error = `查询 issue 失败：${err.message}`;
    return entry;
  }
  entry.truncated = openRes.truncated || closedRes.truncated;
  // 两状态间可能有个别 issue 状态切换（open→closed）：closed 查询在后，同号以 closed 记录为准
  const byNumber = new Map();
  for (const i of openRes.issues) byNumber.set(String(i.number), i);
  for (const i of closedRes.issues) byNumber.set(String(i.number), i);
  const geo = [...byNumber.values()];
  const numberSet = new Set(geo.map((i) => String(i.number)));

  // 扫 open + merged PR，建立 issue 编号 -> 关联 PR 列表
  const linked = new Map();
  let prScanFailed = '';
  for (const state of ['open', 'merged']) {
    try {
      const pulls = await listPullRequests({ ...target, state });
      for (const pr of pulls) {
        for (const num of referencedIssueNumbers(pr)) {
          if (!numberSet.has(num)) continue;
          if (!linked.has(num)) linked.set(num, []);
          linked.get(num).push({ number: pr.number, url: pr.html_url || `https://atomgit.com/${target.owner}/${target.repo}/pulls/${pr.number}`, state });
        }
      }
    } catch (err) {
      prScanFailed = `查询 PR 列表失败（${state}）：${err.message}`;
    }
  }

  entry.issues = geo.map((i) => {
    const closedAt = i.closed_at || i.finished_at || null;
    const prs = linked.get(String(i.number)) || [];
    return {
      number: i.number,
      title: i.title,
      dim: dimOf(i.title),
      url: i.html_url || `https://atomgit.com/${target.owner}/${target.repo}/issues/${i.number}`,
      closed: String(i.state || '').toLowerCase() === 'closed' || !!closedAt,
      createdAt: i.created_at,
      updatedAt: i.updated_at || i.created_at,
      closedAt,
      prs,
    };
  });
  if (prScanFailed) entry.prError = prScanFailed;
  return entry;
}

function projectStats(r) {
  const total = r.issues.length;
  const closed = r.issues.filter((i) => i.closed).length;
  const openWithPr = r.issues.filter((i) => !i.closed && i.prs.length).length;
  return { total, closed, open: total - closed, openWithPr };
}

function renderSection(r) {
  const lines = [];
  lines.push(`## ${r.projectName}（${r.projectId}）`);
  lines.push('');
  if (r.error) {
    lines.push(`> ⚠️ 本次采集失败：${r.error}（上次记录的问题行已随全量重生成移除，下次采集成功后恢复）`);
    lines.push('');
    return lines.join('\n');
  }
  if (!r.issues.length) {
    lines.push('_该仓库尚无 `[GEO *]` issue 记录（含已闭环）。_');
    lines.push('');
    return lines.join('\n');
  }
  lines.push('| 维度 | Issue | 状态 | 关联 PR | 创建时间 | 闭环时间 | 最后更新 |');
  lines.push('|------|-------|------|---------|----------|----------|----------|');
  const sorted = [...r.issues].sort((a, b) => String(a.dim).localeCompare(String(b.dim)) || a.number - b.number);
  for (const i of sorted) {
    const prCell = i.prs.length
      ? i.prs.map((p) => `[!${p.number}](${p.url})（${p.state === 'open' ? '进行中' : '已合并'}）`).join('<br>')
      : '—';
    lines.push(`| ${esc(i.dim)} | [#${i.number}](${i.url}) ${esc(i.title.replace(DIM_RE, '').trim()) || '(无标题)'} | ${i.closed ? '已闭环' : 'open（未关闭）'} | ${prCell} | ${dateOnly(i.createdAt)} | ${i.closed ? dateOnly(i.closedAt) : '—'} | ${dateOnly(i.updatedAt)} |`);
  }
  lines.push('');
  if (r.truncated) lines.push(`> ⚠️ issue 超过 ${MAX_PAGES * 100} 条被截断，计数为部分统计。`, '');
  if (r.prError) lines.push(`> ⚠️ ${r.prError}，关联 PR 状态可能不完整。`, '');
  return lines.join('\n');
}

// 按检查维度跨项目聚合（标题 `[GEO <维度>]` 前缀解析）
function renderDimStats(results) {
  const map = new Map();
  for (const r of results) {
    if (r.error) continue;
    for (const i of r.issues) {
      const d = map.get(i.dim) || { total: 0, closed: 0, open: 0 };
      d.total++;
      if (i.closed) d.closed++;
      else d.open++;
      map.set(i.dim, d);
    }
  }
  const rows = [...map.entries()]
    .map(([dim, v]) => ({ dim, ...v }))
    .sort((a, b) => b.open - a.open || b.total - a.total || String(a.dim).localeCompare(String(b.dim)));
  const lines = [];
  lines.push('| 维度 | 累计 issue | 已闭环 | 未关闭 |');
  lines.push('|------|-----------|--------|--------|');
  for (const r of rows) lines.push(`| ${esc(r.dim)} | ${r.total} | ${r.closed} | ${r.open} |`);
  return lines.join('\n');
}

// 解析上次看板：总览数据行（key=项目单元格文本）与项目分区（key=## 标题文本），供 --site 单项目模式合并
// 总览行含"合计"行（key=合计），合计行与"按检查维度统计"分区均为跨项目聚合，单项目模式下原样沿用。
function extractPrevious(mdText) {
  const overviewRows = new Map();
  const sections = [];
  const lines = mdText.split('\n');
  let i = 0;
  for (; i < lines.length; i++) {
    if (lines[i].startsWith('| ')) {
      const cells = lines[i].split('|').map((c) => c.trim());
      if (cells.length >= 5 && cells[1] && !cells[1].includes('项目') && !cells[1].startsWith('---')) overviewRows.set(cells[1], lines[i]);
    }
    if (lines[i].startsWith('## ') && !lines[i].startsWith('## 总览')) break;
  }
  while (i < lines.length) {
    if (!lines[i].startsWith('## ')) { i++; continue; }
    const key = lines[i].slice(3).trim();
    const start = i;
    i++;
    while (i < lines.length && !lines[i].startsWith('## ')) i++;
    sections.push({ key, text: lines.slice(start, i).join('\n').trimEnd() });
  }
  return { overviewRows, sections };
}

const projects = await loadProjects();
const siteId = arg('site');
let selected = projects;
if (siteId) {
  const p = findProject(projects, siteId);
  if (!p) {
    console.error(`[issues-dashboard] 未找到项目 ${siteId}，可选：${projects.map((x) => x.id).join(', ')}`);
    process.exit(1);
  }
  selected = [p];
}

console.log(`[issues-dashboard] 采集 ${selected.length} 个项目的全量（未关闭 + 已闭环）[GEO] issue...`);
const results = [];
for (const project of selected) {
  const r = await collectProject(project);
  results.push(r);
  const s = projectStats(r);
  console.log(
    `[issues-dashboard] ${project.id}: ${r.error ? '失败（' + r.error + '）' : `累计 GEO issue ${s.total} 个（已闭环 ${s.closed}，未关闭 ${s.open}，其中关联 PR ${s.openWithPr}${r.truncated ? '，⚠️截断' : ''}）`}`
  );
}

const ranKeys = new Set(results.map((r) => `${r.projectName}（${r.projectId}）`));
let prevOverviewRows = new Map();
let prevSections = [];
if (siteId) {
  try {
    const prev = extractPrevious(await readFile(OUTPUT, 'utf8'));
    prevOverviewRows = new Map([...prev.overviewRows].filter(([k]) => !ranKeys.has(k)));
    prevSections = prev.sections.filter((s) => !ranKeys.has(s.key));
  } catch {
    console.log('[issues-dashboard] 无历史看板可合并（首次生成），仅写入本次采集项目');
  }
}

let md = `# GEO Issue 看板

> 本文件由 \`scripts/checks/collect-issues-dashboard.mjs\` 自动生成（GitHub Action 每日定时执行），请勿手动编辑。
> 生成时间：${now()}
> 口径：各项目 AtomGit 仓库中标题以 \`[GEO \` 开头的**全量** issue（未关闭 + 已闭环），每次全量重生成——已删除的 issue 不计（无法追溯）。
> 闭环判定：state=closed 或有 closed_at/finished_at（AtomGit 闭环时间为 finished_at）。
> 关联 PR：以本仓库 open/merged PR 标题或正文引用 issue 编号（\`#N\` / \`/issues/N\`）判定。
${siteId ? `> 注：本次为单项目采集（--site=${siteId}），其余项目分区与总览行沿用上次记录；合计行与"按检查维度统计"表为上次全量结果，待全量运行时重算。\n` : ''}
## 总览

| 项目 | 累计 GEO issue | 已闭环 | 未关闭（剩余） | 闭环率 | 未关闭·已关联 PR | 未关闭·未关联 PR |
|------|----------------|--------|----------------|--------|------------------|------------------|
`;
for (const r of results) {
  const s = projectStats(r);
  const rate = r.error || !s.total ? '—' : `${Math.round((s.closed / s.total) * 100)}%`;
  md += `| ${esc(r.projectName)}（${r.projectId}） | ${r.error ? '⚠️ 采集失败（原因见下方分区）' : s.total} | ${r.error ? '-' : s.closed} | ${r.error ? '-' : s.open} | ${rate} | ${r.error ? '-' : s.openWithPr} | ${r.error ? '-' : s.open - s.openWithPr} |\n`;
}
for (const row of prevOverviewRows.values()) md += `${row}\n`;
if (!siteId) {
  // 合计行与"按检查维度统计"表为跨项目聚合：全量运行时现算；--site 单项目模式沿用上次记录（合计行经
  // prevOverviewRows 携带、维度表经 prevSections 携带），避免只按单项目数据重算出片面结果。
  const okResults = results.filter((r) => !r.error);
  const totals = okResults.reduce(
    (acc, r) => {
      const s = projectStats(r);
      acc.total += s.total;
      acc.closed += s.closed;
      acc.open += s.open;
      acc.openWithPr += s.openWithPr;
      return acc;
    },
    { total: 0, closed: 0, open: 0, openWithPr: 0 }
  );
  md += `| **合计**${okResults.length < results.length ? '（部分）' : ''} | **${totals.total}** | **${totals.closed}** | **${totals.open}** | **${totals.total ? Math.round((totals.closed / totals.total) * 100) + '%' : '—'}** | **${totals.openWithPr}** | **${totals.open - totals.openWithPr}** |\n`;
  if (okResults.length < results.length) {
    md += `\n> ⚠️ 有 ${results.length - okResults.length} 个项目本次采集失败，合计与维度统计仅覆盖成功的 ${okResults.length} 个项目（原因见各分区），失败项目待下次采集成功后计入。\n`;
  }
  md += `\n## 按检查维度统计\n\n> 跨项目聚合各检查维度（issue 标题 \`[GEO <维度>]\` 前缀解析）的全量 issue 状态。\n\n${renderDimStats(results)}\n`;
}
const sectionParts = [...results.map((r) => renderSection(r).trimEnd()), ...prevSections.map((s) => s.text)];
if (sectionParts.length) md += '\n\n' + sectionParts.join('\n\n');
md += '\n';

await mkdir(dirname(OUTPUT), { recursive: true });
await writeFile(OUTPUT, md, 'utf8');
const statsPath = await writeStats('issues-dashboard', { timestamp: now(), siteFilter: siteId || null, results });
console.log(`[issues-dashboard] 看板已写入 ${OUTPUT}`);
console.log(`[issues-dashboard] stats 已写入 ${statsPath}`);
