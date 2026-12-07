export function extractTitle(html) {
  const m = /<title[^>]*>([^<]*)<\/title>/i.exec(html);
  return m ? m[1].trim() : null;
}

// 标签切分的闭合 `>` 只认引号外（`[^>]*` 会在属性值内未转义的 `>` 处截断，
// 如 description 含 "Lane<j,i>" 时误判 meta 缺失，浏览器宽容解析亦如此处理）
export function extractMeta(html, name) {
  const key = String(name).toLowerCase();
  const tagRe = /<meta\b(?:"[^"]*"|'[^']*'|[^>])*>/gi;
  let m;
  while ((m = tagRe.exec(html)) !== null) {
    const tag = m[0];
    const metaKey = extractAttr(tag, 'name') || extractAttr(tag, 'property');
    if (!metaKey || metaKey.toLowerCase() !== key) continue;
    const content = extractAttr(tag, 'content');
    if (content !== null) return content;
  }
  return null;
}

// 提取 <link rel="canonical" href="..."> 的规范化目标 URL（TDK 重复维度的 canonical 豁免用）。
// - rel 按空格分词精确匹配 canonical（避免误中 rel="prev canonical-x" 之类畸形值）；href 在 rel 前后均可
// - 多个 canonical 标签时按搜索引擎惯例取第一个非空 href
// - 相对路径基于页面 URL 解析为绝对地址；解析失败（非法 URL）视为无 canonical
// - 去掉 hash 片段（canonical 指向同页带锚点与不带锚点应视为同一目标）
export function extractCanonical(html, baseUrl) {
  const re = /<link\b(?:"[^"]*"|'[^']*'|[^>])*>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const tag = m[0];
    const rel = extractAttr(tag, 'rel');
    if (!rel || !rel.toLowerCase().split(/\s+/).includes('canonical')) continue;
    const href = extractAttr(tag, 'href');
    if (!href) continue;
    try {
      const u = new URL(href, baseUrl);
      if (!/^https?:$/.test(u.protocol)) return null;
      u.hash = '';
      return u.href;
    } catch {
      return null;
    }
  }
  return null;
}

export function extractJsonLd(html) {
  const blocks = [];
  for (const raw of extractJsonLdRaw(html)) {
    try {
      blocks.push({ valid: true, data: JSON.parse(raw) });
    } catch {
      blocks.push({ valid: false, data: raw });
    }
  }
  return blocks;
}

// ld+json 块原文列表（未解析；内容指纹需要原始文本，解析后再序列化会引入键序/格式噪声）
export function extractJsonLdRaw(html) {
  const out = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) out.push(m[1].trim());
  return out;
}

export function extractAllLinks(html) {
  const links = [];
  const re = /<a\s+([^>]*)>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const attrs = m[1];
    const text = stripTags(m[2]).trim();
    const href = extractAttr(attrs, 'href');
    const rel = extractAttr(attrs, 'rel');
    const target = extractAttr(attrs, 'target');
    links.push({ href, rel, target, text });
  }
  return links;
}

export function extractAllImages(html) {
  const imgs = [];
  const re = /<img\s+([^>]*)\/?>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const attrs = m[1];
    const alt = extractAttr(attrs, 'alt');
    const src = extractAttr(attrs, 'src');
    imgs.push({ src, alt, hasAlt: alt !== null });
  }
  return imgs;
}

export function countHeadings(html) {
  const counts = {};
  for (let i = 1; i <= 6; i++) {
    const re = new RegExp(`<h${i}[^>]*>`, 'gi');
    counts[`h${i}`] = (html.match(re) || []).length;
  }
  return counts;
}

export function extractSemanticTags(html) {
  const tags = ['header', 'nav', 'main', 'article', 'section', 'aside', 'footer'];
  const counts = {};
  for (const tag of tags) {
    const re = new RegExp(`<${tag}[^>]*>`, 'gi');
    counts[tag] = (html.match(re) || []).length;
  }
  return counts;
}

function extractAttr(attrString, attrName) {
  const re = new RegExp(`(?<![\\w:-])${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
  const m = re.exec(attrString);
  if (!m) return null;
  return (m[1] ?? m[2]).trim();
}

function stripTags(html) {
  return html.replace(/<[^>]*>/g, '').trim();
}

// ── 页面正文文本提取（构建产物内容指纹用，check-repo-changes）──
// 只做"稳定归一"不做"还原渲染"：实体不解码——同模板写法跨构建恒定，哈希稳定性不依赖解码；
// 站方改实体写法（如 &copy; → ©）本就属源码文案变更，报 changed 是正确触发。

/**
 * HTML 片段 → 归一化纯文本（供内容指纹）：剥 script/style/注释 → 标签替换为空格（防跨标签粘连）
 * → 连续空白并为单空格。script/style 内联 JSON（如 Nuxt 水合 payload）与构建期注释是文本哈希
 * 抖动的主要来源，必须先于去标签剥除。
 */
export function htmlToText(html) {
  return String(html)
    .replace(/<script\b[\s\S]*?<\/script\s*>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style\s*>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * 提取 <main> 元素内容的纯文本；无 main 返回 null（调用方决定全文兜底）。
 * - 开标签闭合 `>` 只认引号外（同 extractMeta 口径）
 * - 多个 main 取第一个（内容指纹不重复计；"多个同时可见 main"属语义维度检查项）
 */
export function extractMainText(html) {
  const m = /<main\b(?:"[^"]*"|'[^']*'|[^>])*>([\s\S]*?)<\/main\s*>/i.exec(html);
  return m ? htmlToText(m[1]) : null;
}
