# robots.txt 规范检查报告

- 检查时间：2026-12-30T03:34:58.065Z
- 检查范围：projects.config.json 中 1 个项目；配置了 robotsAliasUrl 的项目额外检查主域/alias 一致性（当前：无）
- 运行模式：提 issue（--submit-issues，dry-run）
- 规范来源：docs/archive.md（robots.txt 字段表），specs/01-robots-txt/specification.md
- 检查项：User-agent（必选）、allow/disallow（至少其一、路径以 / 开头）、sitemap（必选，含链接可访问性）、Content-Signal（必选，规范值 ai-train=yes, search=yes, ai-input=yes，期望值配置于 checks/config/check-rules.json）、LLM-Policy（必选，指向 llms.txt 且可访问）、禁整站判定、主域/alias 内容一致性、跨域引用告警
- 特殊约定：Sitemap/LLM-Policy 的 host 与 robots.txt 所在 host 不一致时计告警（跨主机 Sitemap 声明可能不被搜索引擎识别），不计硬性错误；"引用目录须以 / 结尾"的目录语义判定不在脚本范围，见 checks/robots-txt/README.md

## 总览

| 项目 | robots 地址（主域） | 主域可访问 | alias 可访问 | 主/alias 一致 | User-agent | allow∨disallow | 路径格式 | 禁整站 | Sitemap 链接 | Content-Signal | LLM-Policy 链接 | 结论 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| HiFloat（HiFloat） | https://hifloat.gccorg.com/robots.txt | ✅ (200) | - | - | ✅ | ✅ | ✅ | ✅ 否 | 1/1 可访问 | ✅ | 1/1 可访问 | ✅ |

## 各项目明细

### HiFloat（HiFloat） — ✅

- robots（主域）：https://hifloat.gccorg.com/robots.txt（HTTP 200 ✅）
- robots（alias）：未配置 robotsAliasUrl，不检查
- User-agent：*
- allow：/；disallow：(无)
- 路径格式：✅ 均以 / 开头；禁整站：✅ 否
- Sitemap 声明 1 条：
  - https://hifloat.gccorg.com/sitemap.xml → ✅ (200)
- Content-Signal：ai-train=yes,search=yes,ai-input=yes；取值：✅ 符合规范值（ai-train=yes, search=yes, ai-input=yes）
- LLM-Policy：https://hifloat.gccorg.com/llms.txt，指向 llms.txt：✅；访问结果：
  - https://hifloat.gccorg.com/llms.txt → ✅ (200)
- robots 原文（主域）：

  ```
  User-agent:*
  Allow: /
  Content-Signal: ai-train=yes,search=yes,ai-input=yes
  LLM-Policy: https://hifloat.gccorg.com/llms.txt
  Sitemap: https://hifloat.gccorg.com/sitemap.xml
  ```

## 结论与建议

- 全部项目 robots.txt 符合规范。

> 注：本报告由 checks/robots-txt/check.mjs 自动生成。Content-Signal 期望值取自 checks/config/check-rules.json；"引用目录须以 / 结尾"、disallow 误伤等业务判断仍需人工，见 checks/robots-txt/README.md。
