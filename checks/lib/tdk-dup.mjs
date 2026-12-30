// TDK 跨页判重公共实现（口径唯一来源）：check-tdk-jsonld 全量维度与 check-repo-changes 增量维度共用。
// 约定（与 2026-11 起现行口径一致）：
// - 判重只看非空取值（null/'' 属"缺失检查"范畴，不进分组）；
// - canonical 豁免：组内每页都声明 canonical 且归一后指向同一目标 → 豁免组（不算重复、不提单，仅供复核）；
// - title/description 重复为提单触发级（error），keywords 重复为告警级（warn，2026-11 降级）；
// - 白名单页面整组剔除：条目以 / 开头按路径前缀、否则按正则；输入兼容完整 URL 与裸路径（route/pathname）。
export const TDK_FIELDS = ['title', 'description', 'keywords'];
export const DUP_ISSUE_FIELDS = ['title', 'description'];
export const DUP_WARN_FIELDS = ['keywords'];

// 完整 URL 取 pathname；裸路径（/zh/foo/）原样返回（增量维度的页面标识是 dist 路由）
export function pathOf(u) {
  try {
    return new URL(u).pathname;
  } catch {
    return u;
  }
}

export function buildTdkWhitelistMatchers(entries, logPrefix = '[tdk-dup]') {
  return entries.map((entry) => {
    if (entry.startsWith('/')) {
      return { entry, match: (u) => pathOf(u).startsWith(entry) };
    }
    try {
      const re = new RegExp(entry);
      // 完整 URL 与 pathname 分别测试：^https://... 站点锚定与 ^/zh/sig/... 路径锚定两种写法都能命中
      return { entry, match: (u) => re.test(u) || re.test(pathOf(u)) };
    } catch {
      console.warn(`${logPrefix} 白名单条目 "${entry}" 不是合法正则，退化为完整 URL 子串匹配`);
      return { entry, match: (u) => u.includes(entry) };
    }
  });
}

// 按字段取值分组：value -> 组内页面数组（元素为调用方页面对象，需含 canonical 与判重字段）
export function buildFieldMaps(pages, fields = TDK_FIELDS) {
  const maps = new Map(fields.map((f) => [f, new Map()]));
  for (const page of pages) {
    for (const field of fields) {
      const value = page[field] ?? '';
      if (!value) continue;
      const map = maps.get(field);
      if (!map.has(value)) map.set(value, []);
      map.get(value).push(page);
    }
  }
  return maps;
}

// canonical 豁免判定：组内每一页都声明了 <link rel="canonical">，且这些 canonical 归一化后全部指向
// 同一个目标 URL，说明站点已主动指定规范版本（重复页面只是别名 URL），不算重复问题。
// 各页 canonical 指向自身（互不相同）、或部分页面没有 canonical，都不满足豁免条件。
export function isCanonicalExempt(pages) {
  const canonicalSet = new Set();
  for (const p of pages) {
    if (!p.canonical) return false;
    canonicalSet.add(p.canonical);
  }
  return canonicalSet.size === 1;
}

// 从字段分组 Map 拆出两类同值组（≥2 页）：duplicates 真重复组（计入判定）/
// exempted 统一 canonical 豁免组（仅复核）。组内按规模降序。
export function splitDuplicateGroups(map) {
  const duplicates = [];
  const exempted = [];
  for (const [value, pages] of map.entries()) {
    if (pages.length < 2) continue;
    (isCanonicalExempt(pages) ? exempted : duplicates).push([value, pages]);
  }
  const bySize = (a, b) => b[1].length - a[1].length;
  return { duplicates: duplicates.sort(bySize), exempted: exempted.sort(bySize) };
}
