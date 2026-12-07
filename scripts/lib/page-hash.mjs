// 构建产物 HTML 内容指纹（check-repo-changes 专用）：
// 遍历 dist 下全部 .html → <main> 文本（无 main 全文兜底）→ MD5；worker_threads 分片并发，
// 小批量/单并发自动退化主线程（省 worker 启动开销）。
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { normalize, relative, resolve } from 'node:path';
import { Worker } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { extractMainText, htmlToText, extractTitle, extractMeta, extractJsonLdRaw, extractAllLinks, extractAllImages, extractCanonical, countHeadings } from './html.mjs';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const WORKER_FILE = resolve(__dirname, 'page-hash-worker.mjs');

// 递归收集 *.html / *.htm
export function listHtmlFiles(dir) {
  const out = [];
  const walk = (d) => {
    for (const ent of readdirSync(d, { withFileTypes: true })) {
      const p = resolve(d, ent.name);
      if (ent.isDirectory()) walk(p);
      else if (ent.isFile() && /\.html?$/i.test(ent.name)) out.push(p);
    }
  };
  walk(dir);
  return out;
}

// 产物文件 → 站点路由 key（与 sitemap URL 路径对齐）：index.html 归并为目录/根路径
export function distRouteOf(distDir, file) {
  const rel = normalize(relative(distDir, file)).replace(/\\/g, '/').replace(/(^|\/)index\.html?$/i, '$1');
  return '/' + rel;
}

// 单页指纹：payload = 正文文本(main 优先，无 main 全文兜底计 noMain) + TDK 值 + ld+json 块原文
// + 检查维度相关语义签名（a 标签 href/rel/target/文案、img src/alt、h1-h6 计数）——
// runPageChecks(lib/page-checks.mjs) 的每个输入都必须进 payload，否则该维度的变更对增量集不可见
// （如删 alt、加 h1、title 移除都属"文本不变但检查结果变"）。
// 不纳入整页 HTML：chunk 哈希名等构建噪声会导致全页假差异。新增检查维度时须同步扩 payload。
// title/description/keywords/canonical 随结果带出（跨页判重复用同一遍提取，零额外读取）；domain 供 canonical 归一。
export function hashPage(distDir, file, domain = '') {
  const html = readFileSync(file, 'utf8');
  const main = extractMainText(html);
  const links = extractAllLinks(html);
  const imgs = extractAllImages(html);
  const headings = countHeadings(html);
  const title = extractTitle(html) ?? '';
  const description = extractMeta(html, 'description') ?? '';
  const keywords = extractMeta(html, 'keywords') ?? '';
  const route = distRouteOf(distDir, file);
  const payload = [
    main ?? htmlToText(html),
    title,
    description,
    keywords,
    extractJsonLdRaw(html).join('\n'),
    links.map((l) => `${l.href}|${l.rel}|${l.target}|${l.text}`).join('\n'),
    imgs.map((i) => `${i.src}|alt:${i.hasAlt ? i.alt : '\u2205'}`).join('\n'),
    Object.entries(headings).filter(([, n]) => n > 0).map(([t, n]) => `${t}:${n}`).join(','),
  ].join('\u0000');
  return {
    route,
    md5: createHash('md5').update(Buffer.from(payload, 'utf8')).digest('hex'),
    noMain: main === null,
    file: normalize(relative(distDir, file)).replace(/\\/g, '/'),
    title,
    description,
    keywords,
    canonical: domain ? extractCanonical(html, domain + route) : null,
  };
}

/**
 * distDir 全量指纹。opts: { conc = 4, chunkMin = 240, domain = '' }——页面数 ≤ chunkMin 或 conc=1 时
 * 主线程内联；否则起 min(conc, floor(页数/chunkMin)) 个 worker 轮转分片；domain 用于 canonical 归一。
 * 返回 { pages: Map<route,{md5,noMain,file,title,description,keywords,canonical}>, files, noMain, dupRoutes, workers, ms }；
 * dupRoutes = 不同文件归并到同一路由（foo.html 与 foo/index.html 并存）——站点产物异常信号，报出供核对。
 */
export async function hashDist(distDir, { conc = 4, chunkMin = 240, domain = '' } = {}) {
  const t0 = Date.now();
  const files = listHtmlFiles(distDir);
  const workerCount = conc > 1 && files.length > chunkMin
    ? Math.min(conc, Math.floor(files.length / chunkMin))
    : 1;
  const results = workerCount > 1
    ? await hashWithWorkers(files, distDir, workerCount, domain)
    : files.map((f) => hashPage(distDir, f, domain));
  const pages = new Map();
  let dupRoutes = 0;
  let noMain = 0;
  for (const r of results) {
    if (pages.has(r.route)) dupRoutes++;
    if (r.noMain) noMain++;
    pages.set(r.route, r);
  }
  return { pages, files: files.length, noMain, dupRoutes, workers: workerCount, ms: Date.now() - t0 };
}

function hashWithWorkers(files, distDir, workerCount, domain) {
  const chunks = Array.from({ length: workerCount }, () => []);
  files.forEach((f, i) => chunks[i % workerCount].push(f));
  return new Promise((res, rej) => {
    const all = [];
    let done = 0;
    let failed = null;
    for (const chunk of chunks) {
      const worker = new Worker(WORKER_FILE, { workerData: { distDir, files: chunk, domain } });
      worker.once('message', (msg) => all.push(...msg));
      worker.once('error', (e) => { failed ??= e; });
      worker.once('exit', () => {
        if (++done < workerCount) return;
        if (all.length === files.length) res(all);
        else rej(failed ?? new Error(`worker 分片丢失: ${all.length}/${files.length}`));
      });
    }
  });
}
