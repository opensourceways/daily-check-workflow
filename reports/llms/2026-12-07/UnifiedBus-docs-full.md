# llms.txt 检查完全版报告 · UnifiedBus-docs（UnifiedBus-docs）

- 检查时间：2026-12-07T16:37:44.957Z

### 项目信息

- 项目：UnifiedBus-docs（UnifiedBus-docs）
- llms.txt：https://www.unifiedbus.com/zh/docs/llms.txt
- 结论：❌（硬性错误 1 项 / 告警 5 条）

### 问题清单（全部 1 项硬性不符合）

- ❌ 体积 119,643 字符超 100,000 上限，应拆分 `/_llms/` 子索引

### 告警（全部 5 条）

- ⚠️ llms-full.txt 文件头缺 H1/Summary
- ⚠️ llms-full.txt Source URL 非绝对地址（格式：url-yaml）
- ⚠️ 链接描述覆盖率 0.0%，低于 80% 基线（P1）
- ⚠️ 单节链接超建议值 20 条：zh / UB-Base-Specification-2.1.0 / appendix-d-configuration-space-registers(259)、zh / UB-Base-Specification-2.1.0 / data-link-layer(49)、zh / UB-Base-Specification-2.1.0 / function-layer(21)、zh / UB-Base-Specification-2.1.0 / network-layer(25)、zh / UB-Base-Specification-2.1.0 / physical-layer(74)、zh / UB-Base-Specification-2.1.0 / resource-management(64)、zh / UB-Base-Specification-2.1.0 / security(28)、zh / UB-Base-Specification-2.1.0 / transaction-layer(45)、zh / UB-Base-Specification-2.1.0 / transport-layer(58)
- ⚠️ HTTP `Link: rel="describedby"` 发现头缺失（P1，可在托管/CDN 层配置）

### 检查项明细

| 检查项 | 结果 |
| --- | --- |
| HTTP 状态 | 200 ✅ |
| Content-Type | text/plain; charset=utf-8 ✅ |
| H1 | 存在且唯一 ✅ |
| Summary | ✅ |
| 链接 | 696 条（绝对 696 / 根相对 0 / 无法解析 0） ✅ |
| 描述覆盖率 | 0.0%（0/696，基线 ≥80%） ⚠️；空冒号 0、无标题 0、超300字符 0 |
| 分节 | 19 节，超限（>20 条）：zh / UB-Base-Specification-2.1.0 / appendix-d-configuration-space-registers(259)、zh / UB-Base-Specification-2.1.0 / data-link-layer(49)、zh / UB-Base-Specification-2.1.0 / function-layer(21)、zh / UB-Base-Specification-2.1.0 / network-layer(25)、zh / UB-Base-Specification-2.1.0 / physical-layer(74)、zh / UB-Base-Specification-2.1.0 / resource-management(64)、zh / UB-Base-Specification-2.1.0 / security(28)、zh / UB-Base-Specification-2.1.0 / transaction-layer(45)、zh / UB-Base-Specification-2.1.0 / transport-layer(58) ⚠️；分布：`zh / UB-Base-Specification-2.1.0`(3)、`zh / UB-Base-Specification-2.1.0 / appendix-b-packet-formats`(14)、`zh / UB-Base-Specification-2.1.0 / appendix-c-guid-and-class-code`(4)、`zh / UB-Base-Specification-2.1.0 / appendix-d-configuration-space-registers`(259)、`zh / UB-Base-Specification-2.1.0 / appendix-f-network-management-based-on-ub-links`(8)、`zh / UB-Base-Specification-2.1.0 / appendix-g-device-hot-plug`(5)、`zh / UB-Base-Specification-2.1.0 / appendix-h-urpc-message-format`(7)、`zh / UB-Base-Specification-2.1.0 / appendix-i-application-example`(5)、`zh / UB-Base-Specification-2.1.0 / architecture`(2)、`zh / UB-Base-Specification-2.1.0 / data-link-layer`(49)、`zh / UB-Base-Specification-2.1.0 / function-layer`(21)、`zh / UB-Base-Specification-2.1.0 / introduction`(5)、`zh / UB-Base-Specification-2.1.0 / memory-management`(20)、`zh / UB-Base-Specification-2.1.0 / network-layer`(25)、`zh / UB-Base-Specification-2.1.0 / physical-layer`(74)、`zh / UB-Base-Specification-2.1.0 / resource-management`(64)、`zh / UB-Base-Specification-2.1.0 / security`(28)、`zh / UB-Base-Specification-2.1.0 / transaction-layer`(45)、`zh / UB-Base-Specification-2.1.0 / transport-layer`(58) |
| 体积 | 119,643 字符（上限 100,000） ❌ |
| llms-full.txt | ✅（实测 649,406 字节，分析前 400,665 字符）；文件头：❌；Source 格式：url-yaml |
| HTTP 发现头 | `Link: rel="describedby"` ❌；`X-Llms-Txt` （无） |
| .well-known 别名 | 404（P2 可选项）（https://www.unifiedbus.com/zh/docs/.well-known/llms.txt） |
| robots LLM-Policy | ✅ https://www.unifiedbus.com/zh/docs/llms.txt |
| 抽样链接 | ✅ https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0.md(200)；✅ https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-a-acronyms-and-abbreviations.md(200)；✅ https://www.unifiedbus.com/zh/docs/UB-Base-Specification-2.1.0/appendix-e-ethernet-interworking.md(200) |
