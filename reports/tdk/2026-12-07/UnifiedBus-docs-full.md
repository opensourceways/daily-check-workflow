# TDK 重复检查完全版报告 · UnifiedBus-docs（UnifiedBus-docs）

- 检查时间：2026-12-07T13:57:17.225Z
- 检查方式：按 sitemap 全量页面逐页请求 HTML（与 JSON-LD 维度共用同一份抓取），对 title（`<title>`）、description（`<meta name="description">`）、keywords（`<meta name="keywords">`）按原文精确分组，同值 ≥2 页记为重复组；空值/缺失不参与判重，单独在"TDK 缺失检查"中列出（区分元素缺失/内容为空）
- canonical 豁免：同值组内每一页都声明了 `<link rel="canonical">` 且统一指向同一个规范版本 URL 时，视为站点已主动指定规范版本，不计重复；此类组单列在"canonical 豁免组"章节供复核
- 分级说明（2026-11 起）：keywords 重复为告警级——重复组明细仍列于本报告与 stats 供整改参考，但不触发提单；提单触发条件 = title/description 重复（canonical 豁免后）或三字段任一缺失
- 白名单跳过：URL 命中项目配置的 `tdkWhitelist`（projects.config.json）或 `--tdk-whitelist` 参数（两者并集；以 `/` 开头的条目按 URL 路径前缀匹配，其余按正则匹配（完整 URL 与 pathname 任一命中））的页面整页不参与判重与缺失检查，明细见完全版报告"TDK 白名单跳过页面"章节；仅影响 TDK 维度，JSON-LD 维度不受影响


### UnifiedBus-docs（UnifiedBus-docs）

- sitemap：https://www.unifiedbus.com/zh/docs/sitemap.xml，收集页面 696 个，成功抓取 696 个，失败 0 个

#### title 重复检查

共 0 组重复，涉及 0 个页面

#### description 重复检查

共 17 组重复，涉及 130 个页面

##### [重复 14 次] Start Offset Address:0x1

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap14-eye-monitor/capability.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap15-qdlws/capability.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/flit-error-log-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap20-lmsm-st/capability.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/control-1.html 

##### [重复 14 次] Start Offset Address:0x2

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap14-eye-monitor/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap15-qdlws/control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/flit-error-log-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap20-lmsm-st/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/control-2.html 

##### [重复 14 次] Start Offset Address:0x3

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap14-eye-monitor/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap15-qdlws/state.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/flit-error-counter-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap20-lmsm-st/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/control-3.html 

##### [重复 12 次] Start Offset Address:0x4

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/flit-error-counter-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap20-lmsm-st/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/control-4.html 

##### [重复 11 次] Start Offset Address:0x5

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ltb-error-log-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/control-5.html 

##### [重复 11 次] Start Offset Address:0x6

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ltb-error-log-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/state-1.html 

##### [重复 11 次] Start Offset Address:0x7

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ltb-error-log-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/state-2.html 

##### [重复 11 次] Start Offset Address:0x8

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ltb-error-log-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/state-3.html 

##### [重复 11 次] Start Offset Address:0x9

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ltb-error-log-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/state-4.html 

##### [重复 6 次] Reserved

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap13-rsvd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap16-rsvd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap17-rsvd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap18-rsvd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap19-rsvd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap3-rsvd.html 

##### [重复 3 次] UnifiedBus文档

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-a-acronyms-and-abbreviations.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/introduction/terminology.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/ 

##### [重复 2 次] TX在所有于Discovery状态中确定激活的Lane上发送带有有效 Link ID的CLTB：

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/config/config-active.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/config/config-confirm.html 

##### [重复 2 次] TX在所有配置好的Lane上发送具有以下特征的ELTB：

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/equalization/eq-active.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/equalization/eq-passive.html 

##### [重复 2 次] 首次TP Packet丢失

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_2/6_4_2_2_1/process-of-retransmitting-lost-tp-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_3/6_4_2_3_1/process-of-retransmitting-lost-tp-packets.html 

##### [重复 2 次] 首次检测到TP Packet乱序（丢包未实际发生）

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_2/6_4_2_2_2/tp-receiver-receives-out-of-order-tp-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_3/6_4_2_3_2/tp-receiver-receives-out-of-order-tp-packets.html 

##### [重复 2 次] TP Receiver接收TP Packet的处理流程如下：

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transmission-process/ctp-transmission-process/tp-receiver-receives-tp-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transmission-process/rtp-transmission-process/tp-receiver-transmission-process/tp-receiver-receives-tp-packets.html 

##### [重复 2 次] TP Sender发送TP Packet的处理流程如下：

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transmission-process/ctp-transmission-process/tp-sender-sends-tp-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transmission-process/rtp-transmission-process/tp-sender-transmission-process/tp-sender-sends-tp-packets.html 

#### keywords 重复检查（告警级，不触发提单）

共 19 组重复，涉及 696 个页面

##### [重复 259 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 配置空间寄存器

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/cc-en.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/cfg0-cap-bitmap.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/dev-rst.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/eid.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/cna.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/module.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/guid.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/mtu-cfg.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/overall-structure.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/supported-feature.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/primary-cna.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/total-number-of-entities.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/total-number-of-ports.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/trust-en.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/ueid.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/ubfm-cna.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/upi.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/ubfm-eid.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap2-shp/capability.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap2-shp/control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap2-shp/overall-structure.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap2-shp/slot-number.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap2-shp/status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap3-device-err-record/device-correctable-error-mask.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap3-device-err-record/device-correctable-error-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap3-device-err-record/device-correctable-error-severity.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap3-device-err-record/device-uncorrectable-error-mask.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap3-device-err-record/device-uncorrectable-error-severity.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap3-device-err-record/device-uncorrectable-error-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap3-device-err-record/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap4-device-err-info/error-information-consumer-pointer.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap4-device-err-info/error-information-control-register.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap4-device-err-info/error-information-producer-pointer.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap4-device-err-info/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap4-device-err-info/vendor-defined-error-information.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/correctable-error-consumer-pointer.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap4-device-err-info/spec-defined-error-information.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/correctable-error-producer-pointer.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/correctable-error-information.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/emq-correctable-error-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/emq-correctable-error-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/emq-fatal-uncorrectable-error-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/emq-fatal-uncorrectable-error-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/emq-non-fatal-uncorrectable-error-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/emq-non-fatal-uncorrectable-error-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/error-message-queue-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/fatal-uncorrectable-error-consumer-pointer.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/fatal-uncorrectable-error-information.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/fatal-uncorrectable-error-producer-pointer.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/non-fatal-uncorrectable-error-consumer-pointer.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/non-fatal-uncorrectable-error-information.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/non-fatal-uncorrectable-error-producer-pointer.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-cap5-emq/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-cap/cfg0-capn.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-basic/neighbor-port-info.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-basic/port-cap-bitmap.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-basic/port-cna.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-basic/port-info.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-basic/port-rst.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-basic/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_2/link-capability.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_2/link-configuration.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_2/link-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_2/port-cap1-link.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/port-cap4-data-rate1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/general-requirements.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap14-eye-monitor/capability.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap13-rsvd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap14-eye-monitor/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap14-eye-monitor/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap14-eye-monitor/lanen-state.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap14-eye-monitor/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap15-qdlws/capability.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap15-qdlws/control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap15-qdlws/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap15-qdlws/state.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap16-rsvd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap17-rsvd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap18-rsvd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap19-rsvd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ber-measurement-status-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ber-measurement-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ber-measurement-status-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ber-measurement-status-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ber-measurement-status-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/flit-error-counter-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/flit-error-counter-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/flit-error-log-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/flit-error-log-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ltb-error-counter-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ltb-error-counter-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ltb-error-log-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ltb-error-log-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ltb-error-log-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ltb-error-log-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/ltb-error-log-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap2-link-log/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap20-lmsm-st/capability.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap20-lmsm-st/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap20-lmsm-st/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap20-lmsm-st/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap20-lmsm-st/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap21-port-err-record/port-correctable-error-mask.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap21-port-err-record/port-correctable-error-severity.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap21-port-err-record/port-uncorrectable-error-mask.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap21-port-err-record/port-uncorrectable-error-severity.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap21-port-err-record/port-uncorrectable-error-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap21-port-err-record/port-correctable-error-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap21-port-err-record/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap22-data-rate10/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap240-vd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap3-rsvd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap5-data-rate2/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap6-data-rate3/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap7-data-rate4/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/control-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/control-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/control-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/control-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/control-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/state-1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/state-3.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap9-data-rate6/state-4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-route-table/default-routing-table.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-route-table/exact-route-enable.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-route-table/general-requirements.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap8-data-rate5/state-2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-route-table/route-table-cap.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-route-table/routing-table-entry.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/bus-en.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/cfg1-cap-bitmap.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/class-code.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/dev-token-id.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/eid-upi-tab.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/eid-upi-ten.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/elr-done.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/elr.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/ers-access-en.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/ers0-sa.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/ers0-ss.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/ers0-uba.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/ers1-sa.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/ers1-ss.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/ers1-uba.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/ers2-sa.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/ers2-ss.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/ers2-uba.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/overall-structure.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/supported-feature.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-basic/sys-pgs.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder-cmdq-base-addr.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder-cmdq-cfg.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder-cmdq-cons.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder-cmdq-prod.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder-ctrl.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder-eventq-cfg.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder-eventq-base-addr.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder-eventq-prod.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder-eventq-cons.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder-matt-ba.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder-mmio-ba.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder-usi-idx.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap1-decoder/decoder.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap2-jetty.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap3-int-type1.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap4-int-type2.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap6-ub-mem.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap7-ub-ext-rs/extern-resource-addr.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap7-ub-ext-rs/extended-resource-cap.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap7-ub-ext-rs/extern-resource-ss.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-cap7-ub-ext-rs/slice-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg1-cap/cfg1-capn.html 

##### [重复 74 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 物理层

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_1/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_1/port-lane-and-link.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_1/physical-layer-modes.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_3/gray-coding.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_3/precoding.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_1/eeib.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_1/link-management-block-lmb.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_1/ltb.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_2/data-rate-negotiation.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_2/fec-crc-mode-switching.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_2/lane-reversal.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_2/lane-polarity-inversion.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_2/link-equalization.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_3/physical-medium-attachment.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_2/link-state-management-features.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_2/link-width-negotiation.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_2/port-type-negotiation.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_2/quick-link-width-degradation.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_2/quickly-dynamic-link-width-switch-qblws.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/3_4_3_2/probe-confirm.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/3_4_3_2/probe.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/3_4_3_2/probe-wait.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/change-speed.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/config/config-active.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/config/config-check.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/config/config-confirm.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/discovery/discovery-active.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/discovery/discovery-confirm.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/equalization/eq-coarsetune-confirm.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/equalization/eq-active.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/equalization/eq-coarsetune-active.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/equalization/eq-passive.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/link-active.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/link-idle.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/lmsm.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/retrain/retrain-active.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/retrain/retrain-confirm.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/send-nullblock.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/3_4_3/rxeq-optimize.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_5/bit-interleaving-deinterleaving.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_4/link-state-management.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_5/ub-gearbox-mode.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_5/ubpu-requirements.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/3_2_4/3_2_4_1/ebch-16-codeword-selection-and-bit-sequence-adjustment.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/3_2_4/3_2_4_1/ebch-16-encoding.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/3_2_4/3_2_4_1/ebch-16-error-correction-capability.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/3_2_4/3_2_4_2/amctl-controlling.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/3_2_4/3_2_4_2/amctl-identification-mechanism.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/3_2_4/3_2_4_2/amctl-structure.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/3_2_4/3_2_4_2/amctl-lid.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/3_2_4/amctl-processing-rules-on-the-rx.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/3_2_4/alignment-marker-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/3_2_4/amctl-processing-rules-on-the-tx.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/datapath-overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/low-power-mechanism-on-datapaths.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/rx-functions/deinterleaving.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/rx-functions/fec-decoding.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/rx-functions/descrambling.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/rx-functions/frame-lock-and-lane-alignment.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/symbol-distribution-and-bit-sequence/amctl-transmission-sequence.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/rx-functions/reordering.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/rx-functions/post-fec-interleaving.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/symbol-distribution-and-bit-sequence/lmb-transmission-sequence.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/symbol-distribution-and-bit-sequence/symbol-distribution-in-fec-bypass-mode.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/symbol-distribution-and-bit-sequence/symbol-distribution-in-fec-mode/symbol-distribution-in-fec-interleaved-mode.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/symbol-distribution-and-bit-sequence/symbol-distribution-in-fec-mode/symbol-distribution-in-non-interleaved-fec-mode.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/symbol-distribution-and-bit-sequence/symbol-transmission-sequence-on-a-lane/nrz.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/symbol-distribution-and-bit-sequence/symbol-transmission-sequence-on-a-lane/pam4.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/tx-functions/3_2_2_1/fec-modes.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/tx-functions/3_2_2_1/forward-error-correction.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/tx-functions/3_2_2_1/rs-fec-encoding.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/tx-functions/post-fec-distribution.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/tx-functions/pre-fec-distribution.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/physical-coding-sublayer/tx-functions/scrambling.html 

##### [重复 64 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 资源管理

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/basic-concepts/configuration-management-model.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/basic-concepts/protocol-components.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/basic-concepts/resource-management-model.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/communication-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/configuration-space/access-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/configuration-space/access-mechanism.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/configuration-space/configuration-space-register-attributes.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/link-neighbor-advertisement.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/configuration-space/configuration-space-structure.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/configuration-management/configuration-message.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/configuration-management/device-security-management-message.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/configuration-management/entity-information-exchange-message.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/configuration-management/error-message.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/configuration-management/link-change-message.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/configuration-management/management-extended-tah-mgmtetah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/configuration-management/vendor-defined-message.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/configuration-management/pooled-resource-management-message.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/enumeration-management/cna-configuration.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/enumeration-management/cna-query.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/enumeration-management/scan-header.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/enumeration-management/scan-pdu.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/enumeration-management/topology-query.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/management-commands/management-messages.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/pooled-entity-management/deregistration-process.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/pooled-entity-management/management-role.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/pooled-entity-management/registration-process.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/pooled-entity-management/replacement-process.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/resource-space.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/remote-memory-registration-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/error-handling/error-handling-policies/error-handling-policies-for-class-a-errors.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/error-handling/error-handling-policies/error-handling-policies-for-class-b-errors.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/error-handling/error-handling-policies/error-handling-policies-for-class-c-errors.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/error-handling/error-recording/error-message-queue.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/error-handling/error-recording/error-record.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/error-handling/error-recording/general-requirements.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/error-handling/error-types/error-classification.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/error-handling/error-types/list-of-class-a-errors.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/error-handling/error-types/list-of-class-b-errors.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/error-handling/error-types/list-of-class-c-errors.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/error-handling/general-requirements.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/reset/device-level-reset/management-command-triggered-reset.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/reset/device-level-reset/pin-signal-triggered-reset.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/reset/device-level-reset/scope.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/reset/entity-level-reset.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/reset/general-requirements.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/virtualization/virtualization-management/entity-initialization.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/ras/reset/port-level-reset.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/virtualization/virtualization-management/entity-interrupt.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/virtualization/virtualization-management/entity-reset.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/virtualization/virtualization-mechanism.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/entity-access.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/entity-isolation.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/interrupts/interrupt-mechanism.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/interrupts/interrupt-messages.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/interrupts/type-1-interrupt-tegister.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/function-calls.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/interrupts/type-2-interrupt-tegister/interrupt-capability-register-group.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/interrupts/type-2-interrupt-tegister/interrupt-address-table.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/interrupts/type-2-interrupt-tegister/interrupt-pending-table.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/interrupts/type-2-interrupt-tegister/register-structure.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/interrupts/type-2-interrupt-tegister/interrupt-vector-table.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/message-notification/local-event-notification.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/working-mechanism/message-notification/remote-event-notification.html 

##### [重复 58 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 传输层

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/6_2/congestion-extended-transport-header-cetph.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/6_2/selective-acknowledge-extended-transport-header-cetph.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/6_2/transport-header-rtph-utph-ctph.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/6_2/transport-layer-packet-format.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/6_8/interaction-between-the-transport-layer-and-transaction-layer.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/6_8/interaction-process-in-transaction-layer-roi-and-rot-modes.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/6_8/interaction-process-in-transaction-layer-rol-mode.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/6_6_1_1/processing-logic-on-the-receiver.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/6_6_1_1/processing-logic-on-the-sender.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/6_6_1_1/receiver-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/6_6_1_1/window-based-congestion-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/6_6_1_1/status-and-processing-logic-on-the-switch.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/6_6_1_1/sender-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/6_6_1_3/caqm-field.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/6_6_1_3/caqm-process-on-the-receiver.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/6_6_1_3/caqm-process-on-the-sender.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/6_6_1_3/caqm-process-on-the-switch.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/6_6_1_3/congestion-control-based-on-active-queue-management-of-the-switch.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/congestion-control-adapted-to-multipath-load-balancing.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/6_6_1/rate-based-congestion-control.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/ctp-congestion-control-mechanism.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/congestion-control-mechanism/rtp-congestion-control-mechanism.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/multipath-load-balancing/6_5_1/per-packet-load-balancing-adaptation/out-of-order-reception-adapted-to-per-packet-load-balancing.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/multipath-load-balancing/6_5_1/load-balancing-based-on-tp-channels.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/multipath-load-balancing/6_5_1/per-packet-load-balancing-adaptation/retransmission-mechanism-adapted-to-per-packet-load-balancing.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/multipath-load-balancing/6_5_1/per-packet-load-balancing-controlled-by-rtp.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/multipath-load-balancing/6_5_1/rtp-multipath-load-balancing.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/multipath-load-balancing/6_5_1/transport-channel-group-tgp-mechanism.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/multipath-load-balancing/6_5_2/ctp-based-per-packet-load-balancing.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/multipath-load-balancing/6_5_2/entity-based-load-balancing.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_2/6_4_2_2_1/process-of-retransmitting-lost-tp-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_2/6_4_2_2_1/retransmission-process-when-the-tpack-tpnak-is-lost.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_2/6_4_2_2_1/go-back-n-retransmission-with-fast-retransmission.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_2/6_4_2_2_2/tp-receiver-receives-out-of-order-tp-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_2/6_4_2_2_2/go-back-n-retransmission-used-without-fast-retransmission.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_2/6_4_2_2_2/tpack-loss.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_2/go-back-n-retransmission.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_3/6_4_2_3_1/markpsn-mechanism.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_3/6_4_2_3_1/process-of-retransmitting-lost-tp-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_3/6_4_2_3_1/retransmission-process-when-the-tpack-tpsack-is-lost.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_3/6_4_2_3_1/selective-retransmission-with-fast-retransmission.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_3/6_4_2_3_2/selective-retransmission-used-without-fast-retransmission.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_3/6_4_2_3_2/tp-receiver-receives-out-of-order-tp-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_3/6_4_2_3_2/tpack-tpsack-loss.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/6_4_2_3/selective-retransmission.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/retransmission-mechanism.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/6_4_2/retransmission-trigger-conditions.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/rtp-reliable-transmission-mechanism/psn-mechanism.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transmission-process/ctp-transmission-process/tp-receiver-receives-tp-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transmission-process/ctp-transmission-process/tp-sender-sends-tp-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transmission-process/rtp-transmission-process/tp-receiver-transmission-process/tp-receiver-receives-tp-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transmission-process/rtp-transmission-process/tp-receiver-transmission-process/tp-receiver-sends-transport-layer-responses.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transmission-process/rtp-transmission-process/tp-sender-transmission-process/tp-sender-processes-transport-layer-responses.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transmission-process/rtp-transmission-process/tp-sender-transmission-process/tp-sender-sends-tp-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transport-layer-mode/compact-transport-ctp.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transport-layer-mode/reliable-transport-rtp.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transport-layer/transport-layer-mode/unreliable-transport-utp.html 

##### [重复 49 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 数据链路层

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/bit-error-detection-and-retransmission-mechanism/crc-check.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/bit-error-detection-and-retransmission-mechanism/retransmission-mechanism/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/bit-error-detection-and-retransmission-mechanism/retransmission-mechanism/retransmission-acknowledgment-state-machine-retry-ack-sm.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/bit-error-detection-and-retransmission-mechanism/retransmission-mechanism/retransmission-process.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/bit-error-detection-and-retransmission-mechanism/retransmission-mechanism/retransmission-request-state-machine-retry-req-sm.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/bit-error-detection-and-retransmission-mechanism/retransmission-mechanism/retry-buffer-managemen/retry-buffer-lockout-prevention.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/bit-error-detection-and-retransmission-mechanism/retransmission-mechanism/retry-buffer-managemen/retry-buffer-space-management-parameters.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/bit-error-detection-and-retransmission-mechanism/retransmission-mechanism/retry-buffer-managemen/retry-buffer-space-release.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/bit-error-detection-and-retransmission-mechanism/retransmission-mechanism/retry-buffer-managemen/retry-buffer-number-and-content.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/bit-error-detection-and-retransmission-mechanism/retransmission-triggering-mode.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/credit-based-flow-control-mechanism/credit-based-flow-control-process.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/credit-based-flow-control-mechanism/credit-initialization/credit-exclusive-mode.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/credit-based-flow-control-mechanism/credit-initialization/credit-introduction.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/credit-based-flow-control-mechanism/credit-initialization/credit-sharing-mode.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/credit-based-flow-control-mechanism/credit-return-rules.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/data-link-state-machine.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-dlldp-sending-and-receiving-procedures/receiving-procedure.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-dlldp-sending-and-receiving-procedures/dllcb-dlldp-delimitation.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-dlldp-sending-and-receiving-procedures/sending-procedure.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-format/block-mode-chg-block.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-format/crd-ack-block.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-format/init-block.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-format/lane-manage-block.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-format/no-operation-block.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-format/null-block.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-format/param-exchg-block.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-format/retry-block/retry-ack-block.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-format/retry-block/retry-idle-block.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-format/dllcb-header-and-type.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dllcb-format/retry-block/retry-req-block.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dlldp-format/crc-mode/bcrc-format.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dlldp-format/crc-mode/dlldp-format.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dlldp-format/crc-mode/lbh-format.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dlldp-format/crc-mode/lph-format.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dlldp-format/dlldp-composition.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/dlldp-format/non-crc-mode.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/dllcb-dlldp-sending-and-receiving/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/exception-handling/credit-related-exceptions.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/exception-handling/error-dlldp.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/exception-handling/link-disconnection.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/exception-handling/retransmission-related-exceptions.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/initialization-auto-negotiation.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/packet-rate-control/packet-rate-control-modes.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/packet-rate-control/packet-rate-control-rules/dynamic-packet-rate-control-rules.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/packet-rate-control/packet-rate-control-rules/static-packet-rate-control-rules.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/packet-rate-control/packet-rate-control-parameters.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/vl-mechanism/vl-id.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/data-link-layer/vl-mechanism/vl-introduction.html 

##### [重复 45 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 事务层

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/acknowledge-transaction-header-atah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/basic-transaction-header-btah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/byte-enable-extended-transaction-header-beetah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/memory-access-extended-transaction-header-maetah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/immediate-extended-transaction-header-immetah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/management-extended-transaction-header-mgmtetah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/message-target-extended-transaction-header-mtetah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/notify-extended-transaction-header-ntfetah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/offset-extended-transaction-header-ofstetah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/payload-pld.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/task-id-extended-transaction-header-taidetah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/tokenvalue-extended-transaction-header-tvetah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-headers/user-defined-extended-transaction-header-udetah.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-services/coordination-with-lower-layers.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-services/transaction-order/transaction-completion-order.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-services/transaction-order/transaction-execution-order.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-services/transaction-order/transaction-order-concepts.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-services/transaction-reliability/reliable-transaction.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-services/transaction-reliability/unreliable-transaction.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-services/transaction-service-modes/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-services/transaction-service-modes/roi.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-services/transaction-service-modes/rol.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-services/transaction-service-modes/uno.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-services/transaction-service-modes/rot.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/maintenance-transaction/prefetch-tgt.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/management-transaction/management.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/atomic-transactions/atomic-request.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/atomic-transactions/atomic-response.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/atomic-transactions/atomic-transaction-overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/queue-transactions/atomic-store-with-return-status.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/queue-transactions/atomic-sync.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/read-transaction.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/write-transactions/write-with-atomic-store-add.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/write-transactions/write-with-notify.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/write-transactions/write-with-be.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/write-transactions/write-with-remote-sync-with-be.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/write-transactions/write-with-remote-sync.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/write-transactions/write.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/write-transactions/writeback-with-be.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/memory-transactions/write-transactions/writeback.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/message-transactions/send-with-immediate.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/message-transactions/send.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/message-transactions/write-with-immediate.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/transaction-layer/transaction-types/overview.html 

##### [重复 28 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 安全

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/access-control/permission-invalidation.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/access-control/application-scenarios.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/access-control/permission-assignment.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/data-transmission-security/application-scenarios.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/access-control/working-principles.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/data-transmission-security/cip-workflow/channel-establishment.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/data-transmission-security/cip-workflow/error-handling.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/data-transmission-security/cip-workflow/extension-packet-headers.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/data-transmission-security/cip-workflow/key-update.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/data-transmission-security/cip-workflow/parameter-value-rules.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/data-transmission-security/cip-workflow/verification-method.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/device-authentication/application-scenarios.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/device-authentication/access-authentication.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/device-authentication/interconnection-authentication.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/overview/security-functions.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/overview/security-model/security-assumptions.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/overview/security-model/tcb.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/overview/security-model/asset-protection-objectives.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/overview/security-threats.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/resource-partitioning/entity-partitioning.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/tee-extension/communication-process/enhanced-mode.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/tee-extension/communication-process/basic-mode.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/tee-extension/interconnection-models/communication-modes.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/tee-extension/application-scenarios.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/resource-partitioning/network-partitioning.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/tee-extension/interconnection-models/components.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/tee-extension/interconnection-models/security-model.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/security/tee-extension/memory-address-isolation.html 

##### [重复 25 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 网络层

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-header-nth/packet-header-based-on-the-16-bit-cna-format.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-header-nth/packet-header-based-on-the-24-bit-cna-format.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/congestion-marking/caqm-congestion-marking.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-header-nth/packet-header-based-on-the-ip-address-format.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/congestion-marking/fecn-congestion-marking.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/congestion-marking/general-requirements.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/deadlock-avoidance.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/icrc.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/maximum-packet-length.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/network-address-management.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/network-traffic-isolations/network-traffic-isolation-of-ub-controllers.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/network-traffic-isolations/network-traffic-isolation-of-ub-switch.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/quality-of-service.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/reliable-rerouting/reliable-rerouting-mechanism-overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/network-traffic-isolations/npi.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/reliable-rerouting/reliable-rerouting-process/without-a-direct-backup-path.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/reliable-rerouting/reliable-rerouting-process/with-a-direct-backup-path.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/reliable-rerouting/reliablererouting-lastackmsg/reliablererouting-lastackmsg-based-on-the-16-bit-cna-address-format.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/reliable-rerouting/reliablererouting-lastackmsg/reliablererouting-lastackmsg-based-on-the-24-bit-cna-address-format.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/reliable-rerouting/reliablererouting-lastackmsg/requirements-for-sending-and-receiving-reliablererouting-lastackmsg.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/reliable-rerouting/retry-buffer-management-for-reliable-rerouting.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/routing-mechanisms/basic-routing-mechanism.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/routing-mechanisms/routing-processing-on-ub-controllers.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/network-layer-features/routing-mechanisms/routing-processing-on-ub-switches.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/network-layer/overview.html 

##### [重复 21 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 功能层

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/access-security.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/communication-management.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/deadlock-avoidance/deadlock-avoidance-in-memory-access.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/deadlock-avoidance/deadlock-avoidance-in-message-communication.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/deadlock-avoidance/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/jetty/jetty-communication-relationships.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/jetty/jetty-overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/jetty/jetty-state-machine.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/memory-borrowing-and-sharing.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/memory-segment/creation-deletion-of-memory-segments.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/memory-segment/usage-of-memory-segments.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/memory-segment/memory-segment-access-methods.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/basic-concepts/transaction-queues.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/entity-management.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/load-store-synchronous-access.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/multi-entity-coordination.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/urma-asynchronous-access.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/urpc/argument-transfer.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/urpc/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/function-layer/urpc/peer-to-peer-function-calling.html 

##### [重复 20 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 内存管理

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/home-user-access-model.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ub-decoder-functions-and-processes/pa-to-ubmd-translation-process.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ub-decoder-functions-and-processes/uba-calculation.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ubmd.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/configuration-lookup-and-context-lookup/configuration-lookup.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/configuration-lookup-and-context-lookup/context-lookup/linear-tct.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/configuration-lookup-and-context-lookup/context-lookup/general-requirements.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/general-requirements.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/configuration-lookup-and-context-lookup/context-lookup/two-level-tct.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/ummu-address-translation.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/ummu-permission-check/general-requirements.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/ummu-permission-check/permission-comparison/access-type-check.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/ummu-permission-check/permission-comparison/exclusivity-check.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/ummu-permission-check/permission-comparison/general-requirements.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/ummu-permission-check/permission-comparison/permission-check-result-based-on-address-translation.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/ummu-permission-check/permission-comparison/tokenvalue-check.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/ummu-permission-check/permission-lookup/mapt-storage-format.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/ummu-permission-check/permission-lookup/multi-level-mapt.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/memory-management/ummu-functions-and-working-process/ummu-permission-check/permission-lookup/single-entry-mapt.html 

##### [重复 14 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 包格式

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/b_2/formats-of-transport-layer-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/b_2/lph-cfg-5.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/b_2/lph-cfg-7.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/b_2/lph-cfg-3-4/tcp-ip-packet-format-over-the-ub-link.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/b_2/lph-cfg-6/formats-of-packets-accessing-non-coherent-memory-spaces.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/b_2/lph-cfg-6/formats-of-enumeration-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/b_2/lph-cfg-3-4/ip-address-based-ub-packet-format.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/b_2/lph-cfg-0.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/b_2/lph-cfg-6/formats-of-configuration-management-packets.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/eid-header-eidh.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/b_2/lph-cfg-9.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/b_2/packet-formats.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-b-packet-formats/upi-header-upih.html 

##### [重复 8 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 基于UB链路的网络管理

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-f-network-management-based-on-ub-links/applicable-scenarios.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-f-network-management-based-on-ub-links/management-protocols/ip-address-notification-protocol.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-f-network-management-based-on-ub-links/management-protocols/dynamic-host-configuration-protocol.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-f-network-management-based-on-ub-links/management-protocols/management-packet-format-based-on-ub-links.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-f-network-management-based-on-ub-links/management-protocols/npi-configuration-protocol.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-f-network-management-based-on-ub-links/management-protocols/ub-link-discovery-protocol.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-f-network-management-based-on-ub-links/management-protocols/ub-link-aggregation-protocol.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-f-network-management-based-on-ub-links/management-protocols/user-defined-protocol.html 

##### [重复 7 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, URPC消息格式

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-h-urpc-message-format/h_3/field-definition.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-h-urpc-message-format/h_3/urpc-ack.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-h-urpc-message-format/h_3/urpc-messages.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-h-urpc-message-format/h_3/urpc-request.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-h-urpc-message-format/h_3/urpc-response.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-h-urpc-message-format/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-h-urpc-message-format/urpc-function.html 

##### [重复 5 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 设备热插拔

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-g-device-hot-plug/components-enabling-device-hot-plug.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-g-device-hot-plug/general-requirements.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-g-device-hot-plug/hot-add-process.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-g-device-hot-plug/hot-removal-process.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-g-device-hot-plug/hot-plug-events.html 

##### [重复 5 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 应用示例

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-i-application-example/storage-plog/i_1_2/urpc-plog-extension-message.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-i-application-example/storage-plog/data-transfer-modes.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-i-application-example/storage-plog/i_1_2/urpc-plog-extension-request.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-i-application-example/storage-plog/i_1_2/urpc-plog-extension-response.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-i-application-example/storage-plog/overview.html 

##### [重复 5 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 简介

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/introduction/normative-references.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/introduction/organization.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/introduction/purpose.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/introduction/scope.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/introduction/terminology.html 

##### [重复 4 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, GUID和Class Code编码

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-c-guid-and-class-code/class-code-definition.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-c-guid-and-class-code/code-usage/ub-controller.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-c-guid-and-class-code/code-usage/ub-switch.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-c-guid-and-class-code/guid-definition.html 

##### [重复 3 次] UnifiedBus, 灵衢, 灵衢基础规范2.1

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-a-acronyms-and-abbreviations.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-e-ethernet-interworking.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/ 

##### [重复 2 次] UnifiedBus, 灵衢, 灵衢基础规范2.1, 架构

- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/architecture/overview.html 
- https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/architecture/protocol-stack.html 

#### TDK 缺失检查

无缺失
