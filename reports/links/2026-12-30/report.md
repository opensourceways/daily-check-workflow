# 失效链接检查报告

- 检查时间：2026-12-30T06:31:03.738Z
- 检查范围：projects.config.json 中配置了 linkScan 的 0 个项目（共 1 个，未配置的记 ➖ 不扫描）
- 运行模式：提 issue（--submit-issues，dry-run，已有未关闭 issue 的项目只扫描归档不写回）
- 探测参数：并发 5、超时 15s、抖动 0.5s（checks/config/check-rules.json 的 links 段）
- 指定项目：--site=HiFloat
- 数据源与判定：clone 各项目源码仓（repo 的 AtomGit 同名镜像 + linkScan.branch 分支，浅克隆 depth=1）→ 扫描 .js/.ts/.jsx/.tsx/.vue/.html/.css/.md/.txt 文件提取 URL（变量拼接链接、图片、API 目录跳过）→ 唯一 URL 去重后 HEAD/GET 探测（<400 为有效，跟随重定向，网络错误计失效）
- 特殊约定：仅探测唯一 URL、引用位置映射回报告；clone 失败只记报告不提单（检查侧配置问题）；未配置 linkScan 的项目不扫描、不查重、不提单
- 口径说明：报告记录全部失效状态（401/403/418、网络错误等），提单仅限 404 状态（check-rules.json 的 links.issueStatuses，可调）；未列入提单口径的失效链接只进报告不提 issue

## 总览

| 项目 | 数据源 | 扫描文件 | 链接（引用/URL） | 失效（URL/引用） | 结论 |
| --- | --- | --- | --- | --- | --- |
| HiFloat（HiFloat） | 未配置 linkScan | - | - | - | ➖ |

## 各项目明细

（提 issue 模式下本汇总报告仅保留总览，各项目完整明细见本目录下 `<项目ID>-full.md`）


## 结论与建议


> 注：本报告由 checks/broken-link/check.mjs 自动生成。网络错误可能来自临时故障或目标站点对探测的拦截，修复建议仍需人工复核，见 checks/broken-link/README.md。
