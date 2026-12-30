# specs/ —— GEO 各维度规范（对外克隆源）

本目录承接原 `specifications` 分支的角色：各社区/项目体验团队**按需克隆本目录**到本地，供工程师参考或整改 agent（skill）使用。规范在此单一来源维护，不再分两处。

## 获取方式

原 `git clone -b specifications` 的方式已废弃，改为从 main 分支只取本目录：

```bash
git clone --filter=blob:none --sparse https://github.com/opensourceways/daily-check-workflow.git
cd daily-check-workflow
git sparse-checkout set specs
```

或单文件直接取 raw 链接。各维度目录结构：

| 目录 | 内容 |
|------|------|
| `NN-<dim>/specification.md` | 维度规范定义（09 为占位说明；纯工程/采集维度 11/12/13 不在 specs 建目录，口径见 `checks/<dim>/README.md`） |
| `NN-<dim>/implementation.md` | 项目侧实现指引（部分维度有） |
| `NN-<dim>/skills/<skill-name>/` | 整改 agent skill（02 llms-txt-deploy / 04 json-ld-deploy / 05 fix-tdk / 08 img-alt-fix / 09 internal-link-analyzer） |

本仓自身的检查实现与判定细节**不在这里**，见 `../checks/<dim>/README.md`；整改进展跟踪见 `../docs/progress/`。
