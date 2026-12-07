// 单页 HTML 页面级检查（现有维度口径的"单页投影"，check-repo-changes 增量调度用）：
// 输入一段 HTML 字符串，输出 { issues:[{dim,level,detail}], metrics }。
// 口径对齐 scripts/checks 各原维度脚本，判定分级沿用各维度现行标准：
//   - tdk 缺失：title/description 区分 noElement/empty 均 error；keywords 缺失 warn（对齐 2026-11 降级）
//   - jsonld 单页：语法无效/@context 异常 error；无合法块/重复块/Google 必填缺失/结构推荐项 warn
//     （站点级"整站无合法块"属硬性错误，单页缺失仅告警——列表/栏目页可不带）
//   - a-tag/image-alt/structure：轻量统计维度，原脚本无错误级判定，这里按告警级触发
// BAD_LINK_TEXT/BAD_ALT 单一来源在此（check-a-tag / check-image-alt 反向引用），避免口径漂移。
import { extractTitle, extractMeta, extractAllLinks, extractAllImages, countHeadings, extractSemanticTags } from './html.mjs';
import { createJsonLdAnalyzer } from './jsonld.mjs';
import { isAbsoluteUrl } from './http.mjs';

export const BAD_LINK_TEXT = ['点击这里', '点击这儿', '更多', '这里', '这儿', 'learn more', 'click here', 'read more', 'more', 'here'];
export const BAD_ALT = ['图片', 'image', 'photo', 'img', '截图', 'screenshot', '未命名', 'untitled'];

export const PAGE_CHECK_DIMS = ['tdk', 'jsonld', 'a-tag', 'image-alt', 'structure'];

function checkTdk(html) {
  const issues = [];
  const fields = {};
  for (const [name, getter, level] of [
    ['title', () => extractTitle(html), 'error'],
    ['description', () => extractMeta(html, 'description'), 'error'],
    ['keywords', () => extractMeta(html, 'keywords'), 'warn'],
  ]) {
    const v = getter();
    if (v === null || v === undefined) {
      fields[name] = 'noElement';
      issues.push({ level, detail: `${name} 元素缺失` });
    } else if (v === '') {
      fields[name] = 'empty';
      issues.push({ level, detail: `${name} 存在但内容为空` });
    } else {
      fields[name] = 'ok';
    }
  }
  return { issues, fields };
}

function checkJsonLd(html, route) {
  const analyzer = createJsonLdAnalyzer();
  analyzer.addPage(route, html);
  const c = analyzer.checks();
  const issues = [];
  if (c.invalidCount > 0) issues.push({ level: 'error', detail: `${c.invalidCount} 个 ld+json 块 JSON 语法无效` });
  if (c.contextErrorCount > 0) {
    for (const e of c.contextErrors.slice(0, 3)) issues.push({ level: 'error', detail: `@context 异常：${e.detail}` });
  }
  if (c.jsonLdCount === 0) issues.push({ level: 'warn', detail: '本页无 JSON-LD 合法块' });
  if (c.duplicateBlockCount > 0) issues.push({ level: 'warn', detail: `本页 ${c.duplicateBlockCount} 个语义重复块` });
  for (const r of c.requiredMissing.slice(0, 8)) issues.push({ level: 'warn', detail: `${r.type} 缺 Google 必填属性 ${r.prop}` });
  for (const n of c.nestedIssues.slice(0, 8)) issues.push({ level: 'warn', detail: `${n.type}：${n.issue}` });
  return { issues, blocks: c.jsonLdCount, types: c.perPage[0]?.types ?? [] };
}

function checkATag(html) {
  const links = extractAllLinks(html);
  const badText = links.filter((l) => BAD_LINK_TEXT.includes(l.text.toLowerCase()));
  const jsHref = links.filter((l) => l.href && l.href.startsWith('javascript:'));
  const emptyHref = links.filter((l) => !l.href || l.href === '#' || l.href === '');
  const externalNoNoopener = links.filter(
    (l) => l.target === '_blank' && l.href && isAbsoluteUrl(l.href) && (!l.rel || !l.rel.includes('noopener'))
  );
  const issues = [];
  if (badText.length) issues.push({ level: 'warn', detail: `${badText.length} 个非语义链接文案（如"${badText[0].text}"）` });
  if (jsHref.length) issues.push({ level: 'warn', detail: `${jsHref.length} 个 javascript: href` });
  if (emptyHref.length) issues.push({ level: 'warn', detail: `${emptyHref.length} 个空/# href` });
  if (externalNoNoopener.length) issues.push({ level: 'warn', detail: `${externalNoNoopener.length} 个 _blank 外链缺 rel=noopener` });
  return { issues, total: links.length, sampleBadLinks: badText.slice(0, 5).map((l) => ({ text: l.text, href: l.href })) };
}

function checkImageAlt(html) {
  const imgs = extractAllImages(html);
  const altMissing = imgs.filter((i) => !i.hasAlt);
  const altEmpty = imgs.filter((i) => i.hasAlt && i.alt === '');
  const badAlt = imgs.filter((i) => i.hasAlt && i.alt && BAD_ALT.includes(i.alt.toLowerCase()));
  const issues = [];
  if (altMissing.length) issues.push({ level: 'warn', detail: `${altMissing.length} 个 img 无 alt 属性` });
  if (altEmpty.length) issues.push({ level: 'warn', detail: `${altEmpty.length} 个 img alt 为空串` });
  if (badAlt.length) issues.push({ level: 'warn', detail: `${badAlt.length} 个 alt 为占位词（如"${badAlt[0].alt}"）` });
  return { issues, total: imgs.length, sampleMissingSrc: altMissing.slice(0, 5).map((i) => i.src) };
}

function checkStructure(html) {
  const headings = countHeadings(html);
  const semantic = extractSemanticTags(html);
  const divCount = (html.match(/<div[^>]*>/gi) || []).length;
  const semanticTotal = Object.values(semantic).reduce((a, b) => a + b, 0);
  const issues = [];
  const h1 = headings.h1 || 0;
  if (h1 === 0) issues.push({ level: 'warn', detail: '无 h1' });
  else if (h1 > 1) issues.push({ level: 'warn', detail: `${h1} 个 h1（应唯一）` });
  if (!semantic.main) issues.push({ level: 'warn', detail: '无 main 元素' });
  return {
    issues,
    h1,
    semantic,
    divCount,
    semanticRatio: divCount + semanticTotal > 0 ? +(semanticTotal / (divCount + semanticTotal)).toFixed(3) : 0,
  };
}

/**
 * 单页全量检查入口。dims ⊆ PAGE_CHECK_DIMS（默认全部）。
 * 返回 { issues: [{dim, level, detail}...], metrics }；调用方按 issues 聚合统计。
 */
export function checkPageHtml(html, route, dims = PAGE_CHECK_DIMS) {
  const issues = [];
  const metrics = {};
  const run = (dim, fn) => {
    if (!dims.includes(dim)) return;
    const r = fn();
    for (const i of r.issues) issues.push({ dim, ...i });
    delete r.issues;
    metrics[dim] = r;
  };
  run('tdk', () => checkTdk(html));
  run('jsonld', () => checkJsonLd(html, route));
  run('a-tag', () => checkATag(html));
  run('image-alt', () => checkImageAlt(html));
  run('structure', () => checkStructure(html));
  return { issues, metrics };
}
