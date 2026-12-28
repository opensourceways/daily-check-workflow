# 失效链接检查简短报告 · openUBMC 官网（openUBMC-portal）

- 检查时间：2026-12-28T17:08:30.288Z
- 已有未关闭 issue：本轮只扫描归档，未提单/未写回（写回需 force_check 强制执行）
- 数据源：https://gitcode.com/openUBMC/website（main 分支）
- 结论：❌

### 问题清单（141 个失效 URL，共 166 处引用）

状态分布：`403`×2、`404`×5、`418`×120、`521`×5、`网络错误`×9

#### HTTP 403（2 个）

| URL | 引用位置 |
| --- | --- |
| `https://atomgit.com/openUBMC/CMCC/issues/68` | packages/website/content/zh/version/25-12-LTS-SP4.md:88 |
| `https://www.openubmc.cn/docs/zh/` | .agents/skills/docs-update-news/SKILL.md:181 |

#### HTTP 404（5 个）

| URL | 引用位置 |
| --- | --- |
| `https://atomgit.com/openUBMC/vpd/issues/744` | packages/website/content/zh/version/25-12-LTS-SP4.md:103 |
| `https://discuss.openubmc.cn/t/topic/4784` | packages/website/content/zh/version/26.06.md:194 |
| `https://www.openubmc.cn/docs/zh/latest/feature_dev/feature_dev/global_properties_configuration_guide.html` | packages/website/config/news-hotspots.ts:525 |
| `https://www.openubmc.cn/docs/zh/latest/feature_dev/feature_dev/node_mgmt/Data_Synchronization_Guide` | packages/website/config/news-hotspots.ts:571 |
| `https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/LDAP_test_connection.html` | packages/website/config/news-hotspots.ts:622 |

#### HTTP 418（120 个）

| URL | 引用位置 |
| --- | --- |
| `https://atomgit.com/openUBMC/account/issues/213` | packages/website/content/zh/version/26.09.md:108 |
| `https://atomgit.com/openUBMC/account/issues/258` | packages/website/content/zh/version/25-12-LTS-SP4.md:173 |
| `https://atomgit.com/openUBMC/bios/issues/159` | packages/website/content/zh/version/26.09.md:94 |
| `https://atomgit.com/openUBMC/bios/issues/162` | packages/website/content/zh/version/26.09.md:94 |
| `https://atomgit.com/openUBMC/bios/issues/163` | packages/website/content/zh/version/26.09.md:94 |
| （其余 115 个见完全版） | - |

#### HTTP 521（5 个）

| URL | 引用位置 |
| --- | --- |
| `https://blog.csdn.net/csdnnews/article/details/172794244` | packages/website/content/zh/news/20261220-baixin-unified-management.md:70 |
| `https://blog.csdn.net/csdnnews/article/details/172841570` | packages/website/content/zh/news/20261221-changjiang-computing-unified-architecture.md:64 |
| `https://blog.csdn.net/csdnnews/article/details/172890330` | packages/website/content/zh/news/20261222-huakun-zhenyu-intelligent-computing.md:66 |
| `https://blog.csdn.net/csdnnews/article/details/172947466` | packages/website/content/zh/news/20261223-kunlun-technology-unified-management.md:62 |
| `https://blog.csdn.net/csdnnews/article/details/173003186` | packages/website/content/zh/news/20261224-wangxun-nic-adaptation.md:50 |

#### 网络错误（9 个）

| URL | 引用位置 |
| --- | --- |
| `http://192.168.xxx.xxx:7890` | packages/website/content/en/blogs/pki-cert-service-guide.md:56、packages/website/content/en/blogs/pki-cert-service-guide.md:57、packages/website/content/en/blogs/pki-cert-service-guide.md:80 等 8 处 |
| `http://license.coscl.org.cn/MulanPSL2` | packages/website/@types/content/footer.d.ts:6、packages/website/composables/useFooterContent.ts:6、packages/website/content/en/version/25.03.md:9 等 15 处 |
| `https://.../blob/main/openUBMC-26.09/open-source-software-notice.md` | .agents/skills/release-note-sync/SKILL.md:115 |
| `https://192.168.xxx.xxx/ejbca/ra/` | packages/website/content/en/blogs/pki-cert-service-guide.md:601、packages/website/content/zh/blogs/pki-cert-service-guide.md:622 |
| `https://beian.miit.gov.cn/#/Integrated/index` | packages/website/config/url-config/index.ts:1 |
| （其余 4 个见完全版） | - |
