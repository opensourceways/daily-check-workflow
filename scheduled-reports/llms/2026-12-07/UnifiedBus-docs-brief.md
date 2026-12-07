# llms.txt 检查简短报告 · UnifiedBus-docs（UnifiedBus-docs）

- 检查时间：2026-12-07T16:37:44.957Z
- llms.txt：https://www.unifiedbus.com/zh/docs/llms.txt
- 结论：❌

### 问题清单（1 项硬性不符合）

- ❌ 体积 119,643 字符超 100,000 上限，应拆分 `/_llms/` 子索引

### 告警（5 条）

- ⚠️ llms-full.txt 文件头缺 H1/Summary
- ⚠️ llms-full.txt Source URL 非绝对地址（格式：url-yaml）
- ⚠️ 链接描述覆盖率 0.0%，低于 80% 基线（P1）
- ⚠️ 单节链接超建议值 20 条：zh / UB-Base-Specification-2.1.0 / appendix-d-configuration-space-registers(259)、zh / UB-Base-Specification-2.1.0 / data-link-layer(49)、zh / UB-Base-Specification-2.1.0 / function-layer(21)、zh / UB-Base-Specification-2.1.0 / network-layer(25)、zh / UB-Base-Specification-2.1.0 / physical-layer(74)、zh / UB-Base-Specification-2.1.0 / resource-management(64)、zh / UB-Base-Specification-2.1.0 / security(28)、zh / UB-Base-Specification-2.1.0 / transaction-layer(45)、zh / UB-Base-Specification-2.1.0 / transport-layer(58)
- ⚠️ HTTP `Link: rel="describedby"` 发现头缺失（P1，可在托管/CDN 层配置）
