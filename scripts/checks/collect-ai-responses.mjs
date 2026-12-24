import { writeFile, mkdir, readdir, readFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadProjects } from '../lib/config.mjs';
import { writeStats, now } from '../lib/report.mjs';
import {
  PLATFORM_IDS,
  ApiAuthError,
  askPlatformWithTavily,
  resolvePlatformConfig,
  resolveTavilyKey,
} from '../lib/ai-platforms.mjs';

// AI 平台问答采集（维度 ai-responses，不提 issue）：
// 对 question-sets/*.json 中的自定义问题集，在 deepseek / 豆包 / 千问三个平台做
// "平台 API + tavily 联网搜索"问答（lib/ai-platforms.mjs，移植自 GEO-Assessment 的
// ask-deepseek-api.py + run-platform-chat.py），收集回复与引用链接，按日期归档。
//   - 平台间并行（每平台一条顺序 lane），题内多轮 function calling；
//   - 每题每平台完成即写回 responses/<set>.json（断点续采：同日重跑跳过已 success/timeout 的
//     (question_id, platform) 条目；--force 忽略已有条目全量重采）；
//   - 产物：scheduled-reports/ai-responses/<date>/responses/<set>.json + report.md（汇总与明细）；
//     机器数据 scripts/stats/ai-responses-stats.json。
// 该维度为纯数据采集（监控问题集反馈），无合规判定口径，不向项目仓库提 issue。

const startedAt = now();
const dateStr = startedAt.slice(0, 10);

// ---- CLI（手工解析，无依赖库） ----

function parseArgs(argv) {
  const args = { platforms: null, set: null, max: 0, timeoutSec: 90, force: false, dryRun: false };
  for (const a of argv) {
    if (a.startsWith('--set=')) args.set = a.split('=').slice(1).join('=');
    else if (a.startsWith('--platforms=')) args.platforms = a.split('=')[1];
    else if (a.startsWith('--max=')) args.max = Number.parseInt(a.split('=')[1], 10) || 0;
    else if (a.startsWith('--timeout=')) args.timeoutSec = Number.parseInt(a.split('=')[1], 10) || 90;
    else if (a === '--force') args.force = true;
    else if (a === '--dry-run') args.dryRun = true;
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));

if (args.platforms !== null) {
  const wanted = args.platforms.split(',').map((p) => p.trim()).filter(Boolean);
  const bad = wanted.filter((p) => !PLATFORM_IDS.includes(p));
  if (bad.length) {
    console.error(`[ai] 未知平台: ${bad.join('、')}（可选：${PLATFORM_IDS.join(' / ')}）`);
    process.exit(1);
  }
  if (!wanted.length) {
    console.error('[ai] --platforms= 不能为空');
    process.exit(1);
  }
  args.platforms = wanted;
} else {
  args.platforms = PLATFORM_IDS;
}

// ---- 本地 .env 加载（存在则注入，不覆盖已有环境变量；CI 由 secrets 注入） ----

function loadLocalEnv(root) {
  const envPath = resolve(root, '.env');
  if (!existsSync(envPath)) return;
  const text = readFileSync(envPath, 'utf8');
  for (const line of text.split('\n')) {
    const l = line.trim();
    if (!l || l.startsWith('#')) continue;
    const eq = l.indexOf('=');
    if (eq <= 0) continue;
    const k = l.slice(0, eq).trim();
    const v = l.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (k && process.env[k] === undefined) process.env[k] = v;
  }
}

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..', '..');
loadLocalEnv(ROOT);
const SETS_DIR = resolve(ROOT, 'question-sets');
const dir = resolve(ROOT, 'scheduled-reports', 'ai-responses', dateStr);
const responsesDir = resolve(dir, 'responses');
if (!args.dryRun) await mkdir(responsesDir, { recursive: true });

// ---- 问题集加载（question-sets/*.json，按项目分组，自定义维护） ----

function validateSet(file, data) {
  const errors = [];
  if (!data || typeof data !== 'object') {
    return { errors: ['内容不是 JSON 对象'] };
  }
  if (!Array.isArray(data.questions)) errors.push('缺少 questions 数组');
  else {
    const seen = new Set();
    data.questions.forEach((q, i) => {
      if (!q || typeof q !== 'object') {
        errors.push(`questions[${i}] 不是对象`);
        return;
      }
      if (!q.id || typeof q.id !== 'string') errors.push(`questions[${i}] 缺少 id`);
      else if (seen.has(q.id)) errors.push(`问题 id 重复: ${q.id}`);
      else seen.add(q.id);
      if (!q.question || typeof q.question !== 'string' || !q.question.trim()) errors.push(`${q.id || `questions[${i}]`} 的 question 为空`);
    });
  }
  return { errors };
}

async function loadQuestionSets() {
  if (!existsSync(SETS_DIR)) return [];
  const files = (await readdir(SETS_DIR)).filter((f) => f.endsWith('.json')).sort();
  const sets = [];
  for (const f of files) {
    const stem = f.replace(/\.json$/, '');
    let data;
    try {
      data = JSON.parse(await readFile(resolve(SETS_DIR, f), 'utf8'));
    } catch (e) {
      sets.push({ file: f, stem, loadError: `JSON 解析失败: ${e.message}` });
      continue;
    }
    const { errors } = validateSet(f, data);
    if (errors.length) {
      sets.push({ file: f, stem, loadError: errors.join('; ') });
      continue;
    }
    sets.push({ file: f, stem, name: data.name || stem, project: data.project || '', questions: data.questions, loadError: null });
  }
  return sets;
}

const projects = await loadProjects();
const allSets = await loadQuestionSets();
const sets = args.set
  ? allSets.filter((s) => s.stem.toLowerCase() === args.set.toLowerCase() || (s.project || '').toLowerCase() === args.set.toLowerCase())
  : allSets;

if (args.set && !sets.length) {
  console.error(`[ai] 未匹配到问题集: --set=${args.set}（question-sets/ 下可用的 stem: ${allSets.map((s) => s.stem).join('、') || '（无）'}）`);
  process.exit(1);
}

// ---- 平台配置解析 ----

const tavilyKey = resolveTavilyKey();
const platformStats = new Map(); // platformId → { authFailed, asked, ... }（跨问题集累积）
const skippedPlatforms = [];
const enabledPlatforms = [];
if (!tavilyKey) skippedPlatforms.push({ id: '(tavily)', reason: '未配置 TAVILY_API_KEY，无法联网搜索，全部平台跳过' });
for (const id of args.platforms) {
  const cfg = resolvePlatformConfig(id);
  if (cfg.missingEnv) {
    skippedPlatforms.push({ id, reason: `未配置凭据（${cfg.missingEnv}）` });
  } else {
    enabledPlatforms.push(cfg);
    platformStats.set(id, { authFailed: false, authError: '' });
  }
}
for (const s of skippedPlatforms) console.log(`[ai] 平台跳过: ${s.id} — ${s.reason}`);

// ---- responses.json 读写（与 GEO-Assessment 兼容：{ metadata, responses[] }，按 (question_id, platform) 合并） ----

const writeChains = new Map(); // path → 串行写队列（平台 lane 并发时避免交叉写坏文件）

function enqueueWrite(path, fn) {
  const prev = writeChains.get(path) || Promise.resolve();
  const run = prev.then(fn, fn);
  writeChains.set(
    path,
    run.catch(() => {})
  );
  return run;
}

async function readResponses(path) {
  try {
    const data = JSON.parse(await readFile(path, 'utf8'));
    if (Array.isArray(data)) return data;
    if (data && typeof data === 'object' && Array.isArray(data.responses)) return data.responses;
  } catch {
    /* 文件不存在或损坏 → 空集重写 */
  }
  return [];
}

async function persistResponses(path, setMeta, responses) {
  const platforms = [...new Set(responses.map((r) => r.platform))].sort();
  const qids = new Set(responses.map((r) => r.question_id));
  const payload = {
    metadata: {
      set: setMeta.stem,
      name: setMeta.name,
      project: setMeta.project,
      platforms,
      total_questions: qids.size,
      total_responses: responses.length,
      sampled_at: startedAt,
    },
    responses,
  };
  await writeFile(path, JSON.stringify(payload, null, 2) + '\n', 'utf8');
}

function mergeResult(responses, newResult) {
  const key = (r) => `${r.question_id}\u0000${r.platform}`;
  const newKey = key(newResult);
  let replaced = false;
  const out = responses.map((r) => {
    if (key(r) === newKey) {
      replaced = true;
      return newResult;
    }
    return r;
  });
  if (!replaced) out.push(newResult);
  return out;
}

// ---- 采集执行 ----

const RESULTS = []; // 每问题集一份 { stem, name, project, loadError, questions, responses, platformAgg }
const quotaState = { tavilyExhausted: false }; // tavily 配额耗尽（三平台共享）→ 跳过所有剩余题目，额度恢复后重跑自动补采（error 条目不算已完成）

for (const set of sets) {
  const entry = {
    stem: set.stem,
    name: set.name || set.stem,
    project: set.project || '',
    loadError: set.loadError,
    questions: set.questions || [],
    responses: [],
    platformAgg: {},
  };
  RESULTS.push(entry);
  if (set.loadError) {
    console.error(`[ai] 问题集 ${set.file} 加载失败: ${set.loadError}`);
    continue;
  }
  const projectName = entry.project ? projects.find((p) => p.id === entry.project)?.name || entry.project : '';

  const outPath = resolve(responsesDir, `${set.stem}.json`);
  let existing = args.force ? [] : await readResponses(outPath);
  entry.responses = [...existing];
  if (existing.length) console.log(`[ai] ${set.stem}: 断点续采，已有 ${existing.length} 条记录${args.force ? '（--force 忽略）' : ''}`);
  // 只有 success/timeout 算已完成；error 条目（如 tavily 配额耗尽、超时前的错误）重跑时自动重采
  const doneKeys = new Set(
    existing.filter((r) => r.status === 'success' || r.status === 'timeout').map((r) => `${r.question_id}\u0000${r.platform}`)
  );

  const questions = args.max > 0 ? set.questions.slice(0, args.max) : set.questions;
  entry.processedCount = questions.length;
  console.log(`[ai] ===== ${set.stem}（${entry.name}${projectName ? ` · ${projectName}` : ''}）：${questions.length} 题 × ${enabledPlatforms.length} 平台 =====`);

  // 平台 lane：平台间并行，平台内逐题顺序（与 GEO-Assessment 的"分批顺序采样"一致，避免限流）
  await Promise.all(
    enabledPlatforms.map(async (cfg) => {
      const agg = { asked: 0, success: 0, timeout: 0, error: 0, skippedExisting: 0, skippedAuth: 0, skippedQuota: 0 };
      entry.platformAgg[cfg.id] = agg;
      const stats = platformStats.get(cfg.id);

      for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        const key = `${q.id}\u0000${cfg.id}`;
        if (doneKeys.has(key)) {
          agg.skippedExisting++;
          continue;
        }
        if (stats.authFailed) {
          agg.skippedAuth++;
          continue;
        }
        if (quotaState.tavilyExhausted) {
          agg.skippedQuota++;
          continue;
        }
        const prefix = `  [${cfg.id} ${i + 1}/${questions.length}] ${q.id}:`;
        console.log(`${prefix} ${String(q.question).slice(0, 50)}…`);
        const t0 = Date.now();
        const result = await askPlatformWithTavily({
          questionId: q.id,
          question: q.question,
          config: cfg,
          tavilyKey,
          timeoutSec: args.timeoutSec,
          log: (m) => console.log(`    ${m}`),
        });
        agg.asked++;
        const nCite = (result.citations || []).length;
        if (result.status === 'success') {
          agg.success++;
          console.log(`    ✓ ${q.id} ${cfg.id} — ${nCite} citations | ${((Date.now() - t0) / 1000).toFixed(1)}s`);
        } else if (result.status === 'timeout') {
          agg.timeout++;
          console.log(`    ⚠ ${q.id} ${cfg.id} — timeout | ${((Date.now() - t0) / 1000).toFixed(1)}s`);
        } else {
          agg.error++;
          console.log(`    ✗ ${q.id} ${cfg.id} — ${result.error || 'unknown'} | ${((Date.now() - t0) / 1000).toFixed(1)}s`);
          if (/ApiAuthError/.test(result.error || '')) {
            stats.authFailed = true;
            stats.authError = result.error;
            console.log(`    [ai] ${cfg.id} 认证失败，跳过该平台剩余问题`);
          }
          if (/ApiQuotaError/.test(result.error || '') && /tavily\.com/.test(result.error || '')) {
            quotaState.tavilyExhausted = true;
            console.log(`    [ai] tavily 配额/限流耗尽，跳过所有平台剩余题目（额度恢复后重跑自动补采）`);
          }
        }
        if (args.dryRun) continue;
        await enqueueWrite(outPath, async () => {
          const fresh = await readResponses(outPath);
          const merged = mergeResult(fresh, result);
          entry.responses = merged;
          await persistResponses(outPath, entry, merged);
        });
      }
    })
  );
}

// ---- stats + Markdown 报告 ----

const report = {
  timestamp: startedAt,
  measure: 'ai-responses',
  mode: `sample${args.force ? '-force' : ''}${args.dryRun ? '-dry-run' : ''}`,
  platforms: {
    enabled: enabledPlatforms.map((p) => ({ id: p.id, model: p.model })),
    skipped: skippedPlatforms,
  },
  sets: RESULTS.map((r) => ({
    set: r.stem,
    name: r.name,
    project: r.project,
    loadError: r.loadError,
    questionCount: r.questions.length,
    platformAgg: r.platformAgg,
  })),
};
const statsPath = args.dryRun ? 'scripts/stats/ai-responses-stats.json（dry-run 未写）' : await writeStats('ai-responses-stats', report);

// 回复 markdown 的 ATX 标题统一降三级（# → ####、## → #####），全部收在题目（#### q_xxx）层级之下，
// 避免打乱报告自身层级（4~6 级标题保持原样）
function demoteHeadings(md) {
  return md.replace(/^(#{1,3})\s/gm, (m) => '###' + m);
}

function platformCell(setEntry, platformId) {
  const skipped = skippedPlatforms.find((s) => s.id === platformId);
  if (skipped) return skipped.id === '(tavily)' ? '⏭️ 缺 TAVILY_API_KEY' : '⏭️ 未配置凭据';
  const agg = setEntry.platformAgg[platformId];
  if (!agg) return '-';
  const total = setEntry.processedCount ?? setEntry.questions.length;
  if (!total) return '（无问题）';
  // 覆盖率按 responses 最终数据算（含断点续采跳过的已有条目），而非只看本轮新采
  const resps = setEntry.responses.filter((r) => r.platform === platformId);
  const success = resps.filter((r) => r.status === 'success').length;
  const timeout = resps.filter((r) => r.status === 'timeout').length;
  const error = resps.filter((r) => r.status === 'error').length;
  const covered = success + timeout + error;
  const parts = [`${covered}/${total} ${covered === total ? '✅' : '⚠️'}`];
  if (error) parts.push(`失败 ${error}`);
  if (timeout) parts.push(`超时 ${timeout}`);
  if (agg.skippedAuth) parts.push(`认证中断 ${agg.skippedAuth}`);
  if (agg.skippedQuota) parts.push(`配额中断 ${agg.skippedQuota}`);
  if (agg.skippedExisting) parts.push(`含续采跳过 ${agg.skippedExisting}`);
  return parts.join('，');
}

const lines = [];
lines.push('# AI 平台问答采集报告');
lines.push('');
lines.push(`- 采集时间：${startedAt}`);
lines.push(`- 问题集：question-sets/ 下 ${sets.length} 个（共 ${RESULTS.reduce((n, r) => n + r.questions.length, 0)} 个问题）`);
lines.push(`- 平台：${args.platforms.join(' / ')}（统一 \`api + tavily\` 联网搜索方案；回复以 markdown 原文内嵌于本报告，原始记录（含 \`searched_urls\` 检索命中全集）见本目录 \`responses/<问题集>.json\`）`);
lines.push(`- 运行模式：采集${args.force ? '（--force 全量重采）' : '（断点续采：同日已 success/timeout 的条目跳过）'}${args.max > 0 ? `（--max=${args.max} 截断题数）` : ''}${args.dryRun ? '（dry-run：不写任何文件）' : ''}`);
if (args.set) lines.push(`- 指定问题集：--set=${args.set}`);
if (skippedPlatforms.length) lines.push(`- 跳过平台：${skippedPlatforms.map((s) => `${s.id}（${s.reason}）`).join('；')}`);
lines.push(`- 机器可读结果：scripts/stats/ai-responses-stats.json`);
lines.push('');
lines.push('## 总览');
lines.push('');
lines.push(`| 问题集 | 问题数 | ${args.platforms.join(' | ')} |`);
lines.push(`| --- | --- | ${args.platforms.map(() => '---').join(' | ')} |`);
for (const r of RESULTS) {
  const label = `${r.name}${r.project ? `（${r.project}）` : ''}`;
  if (r.loadError) {
    lines.push(`| ${label} | ❌ | ${args.platforms.map(() => `加载失败：${r.loadError}`).join(' | ')} |`);
    continue;
  }
  lines.push(`| ${label} | ${r.processedCount ?? r.questions.length} | ${args.platforms.map((p) => platformCell(r, p)).join(' | ')} |`);
}
lines.push('');
lines.push('## 各问题集明细');
lines.push('');
for (const r of RESULTS) {
  const projectName = r.project ? projects.find((p) => p.id === r.project)?.name || r.project : '';
  lines.push(`### ${r.name}${r.project ? `（${r.project}${projectName ? ` · ${projectName}` : ''}）` : `（${r.stem}）`}`);
  lines.push('');
  if (r.loadError) {
    lines.push(`- ❌ 问题集加载失败：${r.loadError}`);
    lines.push('');
    continue;
  }
  if (!r.responses.length) {
    lines.push('- 本轮无采集记录（平台全部跳过或问题集为空）。');
    lines.push('');
    continue;
  }
  const byQid = new Map();
  for (const resp of r.responses) {
    if (!byQid.has(resp.question_id)) byQid.set(resp.question_id, []);
    byQid.get(resp.question_id).push(resp);
  }
  for (const [qid, resps] of byQid) {
    const q = r.questions.find((x) => x.id === qid);
    lines.push(`#### ${qid} ${q ? String(q.question).slice(0, 80) : ''}`);
    lines.push('');
    lines.push('| 平台 | 状态 | 模型 | 引用数 |');
    lines.push('| --- | --- | --- | --- |');
    for (const p of args.platforms) {
      const resp = resps.find((x) => x.platform === p);
      if (!resp) continue;
      const st = resp.status === 'success' ? '✅ success' : resp.status === 'timeout' ? '⚠️ timeout' : `❌ ${resp.status}`;
      lines.push(`| ${p} | ${st} | \`${resp.model}\` | ${(resp.citations || []).length} |`);
    }
    const citedResps = resps.filter((x) => x.status === 'success' && (x.citations || []).length);
    if (citedResps.length) {
      lines.push('');
      lines.push('引用链接：');
      lines.push('');
      for (const resp of citedResps) {
        lines.push(`- **${resp.platform}**：`);
        (resp.citations || []).forEach((u, i) => lines.push(`  ${i + 1}. ${u}`));
      }
    }
    const anyError = resps.find((x) => x.status === 'error');
    if (anyError) {
      lines.push('');
      lines.push(`- ❌ ${anyError.platform}：${anyError.error || '未知错误'}`);
    }
    // 完整 markdown 回复（标题降两级适配报告层级，代码块/列表/表格原样渲染）
    const answerResps = resps.filter((x) => (x.raw_response || '').trim());
    for (const resp of answerResps) {
      lines.push('');
      lines.push('---');
      lines.push('');
      lines.push(`**${resp.platform} 完整回复**（\`${resp.model}\`，原始记录见 \`responses/${r.stem}.json\`）：`);
      lines.push('');
      lines.push(demoteHeadings(String(resp.raw_response).trim()));
    }
    lines.push('');
  }
}
lines.push('## 说明');
lines.push('');
lines.push('- 本维度为纯数据采集（监控自定义问题集在 AI 平台的反馈），不做合规判定、不提 issue；引用为答案中 `[n]` 标注实际引用的 URL，`searched_urls`（搜索命中全集）见 responses JSON。');
lines.push('- 三平台均为 OpenAI 兼容 API + tavily function calling（模拟联网问答），与各平台 web 端搜索行为不完全等同，跨平台结论不直接对比 web 端。');
lines.push(`- 完整数据：\`scheduled-reports/ai-responses/${dateStr}/responses/<问题集>.json\`（GEO-Assessment responses.json 兼容格式）。`);
lines.push('');
lines.push(`> 注：本报告由 scripts/checks/collect-ai-responses.mjs 自动生成（同批次数据见 scripts/stats/ai-responses-stats.json）。问题集维护约定见 question-sets/README.md。`);

if (!args.dryRun) {
  const reportPath = resolve(dir, 'report.md');
  await writeFile(reportPath, lines.join('\n') + '\n', 'utf8');
  console.log(`[ai] 采集完成，结果已写入 ${statsPath}`);
  console.log(`[ai] 汇总报告 -> ${reportPath}`);
} else {
  console.log('[ai] dry-run 完成，未写任何文件');
}

console.log(
  JSON.stringify(
    RESULTS.map((r) => ({
      set: r.stem,
      questions: r.questions.length,
      loadError: r.loadError,
      platforms: r.platformAgg,
      responses: r.responses.length,
    })),
    null,
    2
  )
);
