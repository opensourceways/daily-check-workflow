# TDK 重复检查简短报告 · openGauss 官网（openGauss-portal）

- 检查时间：2026-12-23T10:06:37.978Z
- 检查方式：按 sitemap 全量页面逐页请求 HTML（与 JSON-LD 维度共用同一份抓取），对 title（`<title>`）、description（`<meta name="description">`）、keywords（`<meta name="keywords">`）按原文精确分组，同值 ≥2 页记为重复组；空值/缺失不参与判重，单独在"TDK 缺失检查"中列出（区分元素缺失/内容为空）
- canonical 豁免：同值组内每一页都声明了 `<link rel="canonical">` 且统一指向同一个规范版本 URL 时，视为站点已主动指定规范版本，不计重复；此类组单列在"canonical 豁免组"章节供复核
- 分级说明（2026-11 起）：keywords 重复为告警级——重复组明细仍列于本报告与 stats 供整改参考，但不触发提单；提单触发条件 = title/description 重复（canonical 豁免后）或三字段任一缺失
- 白名单跳过：URL 命中项目配置的 `tdkWhitelist`（projects.config.json）或 `--tdk-whitelist` 参数（两者并集；以 `/` 开头的条目按 URL 路径前缀匹配，其余按正则匹配（完整 URL 与 pathname 任一命中））的页面整页不参与判重与缺失检查，明细见完全版报告"TDK 白名单跳过页面"章节；仅影响 TDK 维度，JSON-LD 维度不受影响

- 检查范围：sitemap 全量页面 1310 个，成功抓取 327 个（失败 0 个不计入）
- TDK 白名单跳过 983 个页面（命中路径前缀或正则，不参与判重/缺失检查；明细见完全版报告）

**title**：12 组重复，涉及 26 个页面
- [重复 3 次] `某公司 | 用户案例 | openGauss社区`
  - https://opengauss.org/zh/user-practice/ai/kunpeng-rag/ 
  - https://opengauss.org/zh/user-practice/ai/qingbaosoubao/ 
  - https://opengauss.org/zh/user-practice/energy/biandianzhan/ 
- [重复 3 次] `中国联通 | 用户案例 | openGauss社区`
  - https://opengauss.org/zh/user-practice/carrier/liantong-ziyuan/ 
  - https://opengauss.org/zh/user-practice/carrier/liantong2/ 
  - https://opengauss.org/zh/user-practice/carrier/zhongguoliantong/ 
- [重复 2 次] `浙江移动 | 用户案例 | openGauss社区`
  - https://opengauss.org/zh/user-practice/carrier/zhejiangyidong-crm/ 
  - https://opengauss.org/zh/user-practice/carrier/zhejiangyidong/ 
- …其余 9 组见完全版报告

**description**：14 组重复，涉及 29 个页面
- [重复 3 次] `主题：把企业级的数据库能力带给用户，共筑计算新生态共赢数字新时代`
  - https://opengauss.org/zh/events/2022-08-25/Meetup.html 
  - https://opengauss.org/zh/events/2022-09-10/meetup.html 
  - https://opengauss.org/zh/events/2022-10-13/meetup.html 
- [重复 2 次] `openGauss将参加第十届PostgreSQL中国技术大会，分享Keynote、Session。`
  - https://opengauss.org/en/events/2021-01-15/2021-01-15-PostgreSQL.html 
  - https://opengauss.org/zh/events/2021-01-15/2021-01-15-PostgreSQL.html 
- [重复 2 次] `参与openGauss资料捉虫活动，发现或解决资料中的待改进点，提交有效的问题（Issue）或修改方法（PR,Pull Request），即可赢取华为平板、手表…`
  - https://opengauss.org/zh/events/2021-08-17/findBug.html 
  - https://opengauss.org/zh/events/2022-09-05/findBug.html 
- …其余 11 组见完全版报告

**keywords**（告警级，不触发提单）：13 组重复，涉及 79 个页面
- [重复 53 次] `openGauss,开源数据库,openGauss社区官网,开源社区`
  - https://opengauss.org/en/notifications/ 
  - https://opengauss.org/en/sig/RISC-V.html 
  - https://opengauss.org/zh/sig/RISC-V.html 
  - https://opengauss.org/en/sig/StorageEngine.html 
  - https://opengauss.org/zh/sig/StorageEngine.html 
  - …其余 48 个见完全版报告
- [重复 3 次] `openGauss, 开源数据库, 用户实践, 案例分享, 某公司`
  - https://opengauss.org/zh/user-practice/ai/kunpeng-rag/ 
  - https://opengauss.org/zh/user-practice/ai/qingbaosoubao/ 
  - https://opengauss.org/zh/user-practice/energy/biandianzhan/ 
- [重复 3 次] `openGauss, 开源数据库, 用户实践, 案例分享, 中国联通`
  - https://opengauss.org/zh/user-practice/carrier/liantong-ziyuan/ 
  - https://opengauss.org/zh/user-practice/carrier/liantong2/ 
  - https://opengauss.org/zh/user-practice/carrier/zhongguoliantong/ 
- …其余 10 组见完全版报告
