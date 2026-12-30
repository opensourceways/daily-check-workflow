// prune-reports.mjs —— reports/<dim>/<YYYY-MM-DD>/ 引用驱动清理（2026-12-31 由 90 天窗口制改为混合规则，决策 D1 修订）。
// 保留规则（按优先级）：
//   1. 被 open [GEO *] issue 正文引用（dashboards/report-refs.json 的 openRefs）→ 永久保留，issue 关闭前绝不删；
//   2. 未被 open 引用，但曾在 everReferenced 出现过（即"链接方已关闭/正文已刷新孤儿化"）→ 目录日期距今 > grace（默认 7 天）删；
//   3. 从未被任何 issue 引用（无问题日的汇总 report.md、ai-responses、incremental 汇总等）→ > never（默认 30 天）删。
// 熔断（任一命中即本轮跳过删除，只报告状态）：
//   - refs 文件缺失 → 回退纯时间模式 --fallback-days（默认 90 天）：> 该年龄删（refs 建立前的过渡安全网）；
//   - refs.complete=false 或 errors 非空 → 有项目采集失败，openRefs 不可信，全跳；
//   - refs.updatedAt 距今 > 36h → 看板采集断更（retention/dashboard workflow 异常），全跳。
// 7 天宽限同时覆盖"提单在当日看板采集之后"的先删后 pin 竞态（如周一 link-check 06:30 晚于看板 06:00）。
// 由 .github/workflows/reports-retention.yml 每日执行；手工：pnpm run prune:reports [--dry]。
// 退出码恒为 0（清理问题不应弄挂 retention workflow 的 commit 判定）。
import { readdirSync, rmSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = {};
for (const a of process.argv.slice(2)) {
  const m = a.match(/^--([^=]+)(?:=(.*))?$/);
  if (m) args[m[1]] = m[2] ?? true;
}
const dry = !!args.dry;
const grace = Number(args.grace || 7);
const never = Number(args.never || 30);
const fallbackDays = Number(args['fallback-days'] || 90);
const dimFilter = args.dim || '';

const reportsDir = resolve(ROOT, 'reports');
const isDateDir = (name) => /^\d{4}-\d{2}-\d{2}$/.test(name);
const today = new Date();
const ageDays = (dateStr) => Math.floor((today.getTime() - new Date(`${dateStr}T23:59:59Z`).getTime()) / 86400000);

// ---- 加载 refs ----
let refs = null;
const REFS_FILE = resolve(ROOT, 'dashboards', 'report-refs.json');
try {
  refs = JSON.parse(await import('node:fs/promises').then((fs) => fs.readFile(REFS_FILE, 'utf8')));
} catch {
  console.log('[prune] 未找到 dashboards/report-refs.json，回退纯时间模式（>' + fallbackDays + ' 天删）');
}
let mode;
if (refs) {
  const staleH = (today.getTime() - new Date(refs.updatedAt || 0).getTime()) / 3600000;
  if (refs.complete === false || (refs.errors || []).length) {
    console.log(`[prune] 熔断：refs 不完整（complete=${refs.complete}，error 项目 ${JSON.stringify(refs.errors || [])}），本轮跳过全部删除`);
    process.exit(0);
  }
  if (staleH > 36) {
    console.log(`[prune] 熔断：refs 已 ${staleH.toFixed(1)}h 未更新（>36h，看板采集疑似断更），本轮跳过全部删除`);
    process.exit(0);
  }
  mode = 'refs';
} else {
  mode = 'fallback';
}
const openSet = new Set(refs?.openRefs || []);
const everSet = new Set(refs?.everReferenced || []);

let removed = 0;
let kept = 0;
for (const dim of readdirSync(reportsDir)) {
  if (!statSync(resolve(reportsDir, dim)).isDirectory()) continue;
  if (dimFilter && dim !== dimFilter) continue;
  for (const name of readdirSync(resolve(reportsDir, dim))) {
    if (!isDateDir(name)) continue;
    const key = `${dim}/${name}`;
    if (mode === 'refs') {
      if (openSet.has(key)) { kept++; continue; }
      const limit = everSet.has(key) ? grace : never;
      if (ageDays(name) <= limit) { kept++; continue; }
    } else {
      if (ageDays(name) <= fallbackDays) { kept++; continue; }
    }
    if (dry) console.log(`[prune] 将删除 reports/${key}（${mode === 'refs' ? (everSet.has(key) ? 'closed/孤儿化' : '无引用') : 'fallback'}，${ageDays(name)} 天）`);
    else {
      rmSync(resolve(reportsDir, dim, name), { recursive: true, force: true });
      console.log(`[prune] 已删除 reports/${key}`);
    }
    removed++;
  }
}
console.log(`[prune] 模式=${mode}${mode === 'refs' ? `（open ${openSet.size} · grace ${grace}d · never ${never}d）` : `（>${fallbackDays}d）`}：保留 ${kept}，${dry ? '将删' : '已删'} ${removed}`);
