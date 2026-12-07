# 失效链接检查简短报告 · openUBMC 官网（openUBMC-portal）

- 检查时间：2026-12-07T20:05:23.549Z
- 已有未关闭 issue：本轮只扫描归档，未提单/未写回（写回需 force_check 强制执行）
- 数据源：https://gitcode.com/openUBMC/website（main 分支）
- 结论：❌

### 问题清单（190 个失效 URL，共 219 处引用）

状态分布：`403`×2、`404`×2、`418`×178、`521`×1、`网络错误`×7

#### HTTP 403（2 个）

| URL | 引用位置 |
| --- | --- |
| `https://atomgit.com/openUBMC/CMCC/issues/68` | packages/website/content/zh/version/25-12-LTS-SP4.md:88 |
| `https://www.openubmc.cn/docs/zh/` | .agents/skills/docs-update-news/SKILL.md:174 |

#### HTTP 404（2 个）

| URL | 引用位置 |
| --- | --- |
| `https://www.openubmc.cn/docs/zh/latest/feature_dev/feature_dev/global_properties_configuration_guide.html` | packages/website/config/news-hotspots.ts:525 |
| `https://www.openubmc.cn/docs/zh/latest/feature_dev/feature_dev/node_mgmt/Data_Synchronization_Guide` | packages/website/config/news-hotspots.ts:571 |

#### HTTP 418（178 个）

| URL | 引用位置 |
| --- | --- |
| `https://atomgit.com/openUBMC/account/issues/146` | packages/website/content/zh/version/26.03.md:83 |
| `https://atomgit.com/openUBMC/account/issues/176` | packages/website/content/zh/version/26.06.md:128 |
| `https://atomgit.com/openUBMC/account/issues/188` | packages/website/content/zh/version/26.06.md:127 |
| `https://atomgit.com/openUBMC/account/issues/197` | packages/website/content/zh/version/26.06.md:109、packages/website/content/zh/version/26.09.md:134 |
| `https://atomgit.com/openUBMC/account/issues/212` | packages/website/content/zh/version/26.09.md:39 |
| （其余 173 个见完全版） | - |

#### HTTP 521（1 个）

| URL | 引用位置 |
| --- | --- |
| `https://beian.miit.gov.cn/#/Integrated/index` | packages/website/config/url-config/index.ts:1 |

#### 网络错误（7 个）

| URL | 引用位置 |
| --- | --- |
| `http://192.168.xxx.xxx:7890` | packages/website/content/en/blogs/pki-cert-service-guide.md:56、packages/website/content/en/blogs/pki-cert-service-guide.md:57、packages/website/content/en/blogs/pki-cert-service-guide.md:80 等 8 处 |
| `http://license.coscl.org.cn/MulanPSL2` | packages/website/@types/content/footer.d.ts:6、packages/website/composables/useFooterContent.ts:6、packages/website/content/en/version/25.03.md:9 等 15 处 |
| `https://.../blob/main/openUBMC-26.09/open-source-software-notice.md` | .agents/skills/release-note-sync/SKILL.md:115 |
| `https://192.168.xxx.xxx/ejbca/ra/` | packages/website/content/en/blogs/pki-cert-service-guide.md:601、packages/website/content/zh/blogs/pki-cert-service-guide.md:623 |
| `https://etherpad.openUBMC.org/` | packages/website/locales/sig/sig-en.ts:50、packages/website/locales/sig/sig-zh.ts:49 |
| （其余 2 个见完全版） | - |
