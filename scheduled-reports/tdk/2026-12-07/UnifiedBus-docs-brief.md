# TDK 重复检查简短报告 · UnifiedBus-docs（UnifiedBus-docs）

- 检查时间：2026-12-07T13:57:17.225Z
- 检查方式：按 sitemap 全量页面逐页请求 HTML（与 JSON-LD 维度共用同一份抓取），对 title（`<title>`）、description（`<meta name="description">`）、keywords（`<meta name="keywords">`）按原文精确分组，同值 ≥2 页记为重复组；空值/缺失不参与判重，单独在"TDK 缺失检查"中列出（区分元素缺失/内容为空）
- canonical 豁免：同值组内每一页都声明了 `<link rel="canonical">` 且统一指向同一个规范版本 URL 时，视为站点已主动指定规范版本，不计重复；此类组单列在"canonical 豁免组"章节供复核
- 分级说明（2026-11 起）：keywords 重复为告警级——重复组明细仍列于本报告与 stats 供整改参考，但不触发提单；提单触发条件 = title/description 重复（canonical 豁免后）或三字段任一缺失
- 白名单跳过：URL 命中项目配置的 `tdkWhitelist`（projects.config.json）或 `--tdk-whitelist` 参数（两者并集；以 `/` 开头的条目按 URL 路径前缀匹配，其余按正则匹配（完整 URL 与 pathname 任一命中））的页面整页不参与判重与缺失检查，明细见完全版报告"TDK 白名单跳过页面"章节；仅影响 TDK 维度，JSON-LD 维度不受影响

- 检查范围：sitemap 全量页面 696 个，成功抓取 696 个（失败 0 个不计入）

**description**：17 组重复，涉及 130 个页面
- [重复 14 次] `Start Offset Address:0x1`
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-1.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-1.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-1.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-1.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap14-eye-monitor/capability.html 
  - …其余 9 个见完全版报告
- [重复 14 次] `Start Offset Address:0x2`
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-2.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-2.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-2.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-2.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap14-eye-monitor/control-1.html 
  - …其余 9 个见完全版报告
- [重复 14 次] `Start Offset Address:0x3`
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/d_6_5/control-3.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap10-data-rate7/control-3.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap11-data-rate8/control-3.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap12-data-rate9/control-3.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-port-cap/port-cap14-eye-monitor/control-2.html 
  - …其余 9 个见完全版报告
- …其余 14 组见完全版报告

**keywords**（告警级，不触发提单）：19 组重复，涉及 696 个页面
- [重复 259 次] `UnifiedBus, 灵衢, 灵衢基础规范2.1, 配置空间寄存器`
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/cc-en.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/cfg0-cap-bitmap.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/dev-rst.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/eid.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-d-configuration-space-registers/cfg0-basic/cna.html 
  - …其余 254 个见完全版报告
- [重复 74 次] `UnifiedBus, 灵衢, 灵衢基础规范2.1, 物理层`
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_1/overview.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_1/port-lane-and-link.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_1/physical-layer-modes.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_3/gray-coding.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/physical-layer/3_3/precoding.html 
  - …其余 69 个见完全版报告
- [重复 64 次] `UnifiedBus, 灵衢, 灵衢基础规范2.1, 资源管理`
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/basic-concepts/configuration-management-model.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/basic-concepts/protocol-components.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/basic-concepts/resource-management-model.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/communication-control.html 
  - https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/resource-management/management-mechanism/configuration-space/access-control.html 
  - …其余 59 个见完全版报告
- …其余 16 组见完全版报告
