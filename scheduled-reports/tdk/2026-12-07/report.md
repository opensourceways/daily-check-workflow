# TDK 重复性检查报告

- 检查时间：2026-12-07T13:57:17.225Z
- 检查方式：按 sitemap 全量页面逐页请求 HTML 分组判重（title/description/keywords），数据与 JSON-LD 维度共用同一份抓取（脚本已合并为 check-tdk-jsonld.mjs）
- 判重字段：title（`<title>` 文本）、description（`<meta name="description">`）、keywords（`<meta name="keywords">`），按去空格后的原文精确分组，同值对应 ≥2 个页面即记为重复组；空值/缺失不参与判重，单独计入"TDK 缺失检查"（区分元素缺失/内容为空）
- 分级说明（2026-11 起）：keywords 重复降级为告警——重复组明细仍列于各项目报告及 stats JSON，供整改参考，但不计入提单触发条件；提单触发 = title/description 重复（canonical 豁免后）或三字段任一缺失
- canonical 豁免：同值组内所有页面均声明 `<link rel="canonical">` 且指向同一规范版本时，视为站点主动指定规范版本（搜索引擎仅索引规范版本），不计重复；豁免组数与明细单列于各项目报告的"canonical 豁免组"章节及 stats JSON 的 canonicalExempt 字段
- 白名单跳过：URL 命中项目配置的 `tdkWhitelist`（projects.config.json）或 `--tdk-whitelist` 参数（两者并集；以 `/` 开头的条目按 URL 路径前缀匹配、其余按正则匹配（完整 URL 与 pathname 任一命中），`--tdk-whitelist=` 传空整体关闭）的页面整页不参与判重与缺失检查；跳过明细见各项目报告"TDK 白名单跳过页面"章节及 stats JSON 的 whitelistSkipped 字段；仅影响 TDK 维度，JSON-LD 维度不受影响
- 运行模式：提 issue（--submit-issues）；本次维度：tdk、jsonld
- 特殊约定：默认跳过 openEuler-docs、openGauss-docs、MindSpore-docs 三个 docs 项目（与 JSON-LD 维度共用同一跳过清单）；如需检查可用 --skip= 传空覆盖；配置 newVersions 的 docs 项目仅收集匹配版本的子 sitemap 页面
- 本次白名单跳过：openGauss-portal 跳过 982 页（规则：`^/(?:zh|en)/(?:news|blogs)/.+`）；MindSpore-portal 跳过 2237 页（规则：`^/(?:activities|news|technology-blogs|version-updates)/(?:zh|en)/`、`^/courses/detail(/en)?/?`、`^/(?:docs|view)`）
- 完整重复组与缺失数据见：scripts/stats/tdk-duplicate-stats.json

## 总览

| 项目 | sitemap 页面数 | 成功抓取 | 抓取失败 | title 重复组/页 | description 重复组/页 | keywords 重复组/页 | 缺失页 t/d/k | 结论 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| openEuler 官网（openEuler-portal） | - | - | - | - | - | - | - | ⏭️ 跳过 |
| openEuler 文档（openEuler-docs） | - | - | - | - | - | - | - | ⏭️ 跳过 |
| openGauss 官网（openGauss-portal） | 1345 | 1345 | 0 | 5/10 | 60/125 | 6/63 | 0/0/0 | ⚠️ 存在重复，[issue](https://atomgit.com/jwzmiao/opengauss-website/issues/1) |
| openGauss 文档（openGauss-docs） | - | - | - | - | - | - | - | ⏭️ 跳过 |
| MindSpore 官网（MindSpore-portal） | 2342 | 2340 | 2 | 0/0 | 0/0 | 1/11 | 0/0/0 | ⚠️ keywords 重复（告警级，不触发提单） |
| MindSpore 文档（MindSpore-docs） | - | - | - | - | - | - | - | ⏭️ 跳过 |
| openUBMC 官网（openUBMC-portal） | - | - | - | - | - | - | - | ⏭️ 跳过 |
| openUBMC 文档（openUBMC-docs） | - | - | - | - | - | - | - | ⏭️ 跳过 |
| UnifiedBus（UnifiedBus） | - | - | - | - | - | - | - | ⏭️ 跳过 |
| UnifiedBus-docs（UnifiedBus-docs） | 696 | 696 | 0 | 0/0 | 17/130 | 19/696 | 0/0/0 | ⚠️ 存在重复，[issue](https://atomgit.com/unifiedbus/docs/issues/9) |
| HiFloat（HiFloat） | - | - | - | - | - | - | - | ⏭️ 跳过 |

## 各项目明细

（提 issue 模式下本汇总报告仅保留总览，各项目完整明细见本目录 `<项目ID>-full.md`）
- openGauss 官网（openGauss-portal）：`openGauss-portal-full.md`，issue：https://atomgit.com/jwzmiao/opengauss-website/issues/1（已提单）
- UnifiedBus-docs（UnifiedBus-docs）：`UnifiedBus-docs-full.md`，issue：https://atomgit.com/unifiedbus/docs/issues/9（已提单）
