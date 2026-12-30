# 失效链接检查完全版报告 · openUBMC 官网（openUBMC-portal）

- 检查时间：2026-12-28T17:08:30.288Z
- 已有未关闭 issue：本轮只扫描归档，未提单/未写回（写回需 force_check 强制执行）

### 项目信息

- 项目：openUBMC 官网（openUBMC-portal）
- 数据源：`https://gitcode.com/openUBMC/website`（main 分支，取 AtomGit 同名镜像）
- 站点域名：https://www.openubmc.cn
- 相对路径前缀（urlPrefix）：`/zh`
- 结论：❌（失效 URL 141 个 / 166 处引用）

### 扫描概况

| 扫描文件 | 链接引用 | 探测 URL（去重后） | 有效 | 失效 |
| --- | --- | --- | --- | --- |
| 761 | 1461 | 1068 | 927 | 141 |

### 失效链接明细（状态分布：`403`×2、`404`×5、`418`×120、`521`×5、`网络错误`×9）

#### HTTP 403（2 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `https://atomgit.com/openUBMC/CMCC/issues/68` | packages/website/content/zh/version/25-12-LTS-SP4.md:88 | — |
| `https://www.openubmc.cn/docs/zh/` | .agents/skills/docs-update-news/SKILL.md:181 | — |

#### HTTP 404（5 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `https://atomgit.com/openUBMC/vpd/issues/744` | packages/website/content/zh/version/25-12-LTS-SP4.md:103 | — |
| `https://discuss.openubmc.cn/t/topic/4784` | packages/website/content/zh/version/26.06.md:194 | — |
| `https://www.openubmc.cn/docs/zh/latest/feature_dev/feature_dev/global_properties_configuration_guide.html` | packages/website/config/news-hotspots.ts:525 | — |
| `https://www.openubmc.cn/docs/zh/latest/feature_dev/feature_dev/node_mgmt/Data_Synchronization_Guide` | packages/website/config/news-hotspots.ts:571 | — |
| `https://www.openubmc.cn/docs/zh/latest/interface/interface_custom/LDAP_test_connection.html` | packages/website/config/news-hotspots.ts:622 | — |

#### HTTP 418（120 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `https://atomgit.com/openUBMC/account/issues/213` | packages/website/content/zh/version/26.09.md:108 | — |
| `https://atomgit.com/openUBMC/account/issues/258` | packages/website/content/zh/version/25-12-LTS-SP4.md:173 | — |
| `https://atomgit.com/openUBMC/bios/issues/159` | packages/website/content/zh/version/26.09.md:94 | — |
| `https://atomgit.com/openUBMC/bios/issues/162` | packages/website/content/zh/version/26.09.md:94 | — |
| `https://atomgit.com/openUBMC/bios/issues/163` | packages/website/content/zh/version/26.09.md:94 | — |
| `https://atomgit.com/openUBMC/bios/issues/164` | packages/website/content/zh/version/26.09.md:94 | — |
| `https://atomgit.com/openUBMC/component_drivers/issues/175` | packages/website/content/zh/version/26.09.md:146 | — |
| `https://atomgit.com/openUBMC/fructrl/issues/72` | packages/website/content/zh/version/26.09.md:149 | — |
| `https://atomgit.com/openUBMC/fructrl/issues/76` | packages/website/content/zh/version/26.09.md:81 | — |
| `https://atomgit.com/openUBMC/frudata/issues/39` | packages/website/content/zh/version/26.03.md:82 | — |
| `https://atomgit.com/openUBMC/frudata/issues/49` | packages/website/content/zh/version/26.09.md:153 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/320` | packages/website/content/zh/version/26.09.md:152 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/473` | packages/website/content/zh/version/25-12-LTS-SP4.md:174 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/475` | packages/website/content/zh/version/25-12-LTS-SP4.md:161 | — |
| `https://atomgit.com/openUBMC/libmcpp/issues/118` | packages/website/content/zh/version/26.09.md:150 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/26` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/27` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/28` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/29` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/30` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/31` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/388` | packages/website/content/zh/version/26.09.md:78 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/392` | packages/website/content/zh/version/26.09.md:84 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/393` | packages/website/content/zh/version/26.09.md:83 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/402` | packages/website/content/zh/version/26.09.md:80 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/405` | packages/website/content/zh/version/26.09.md:82 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/408` | packages/website/content/zh/version/26.09.md:79 | — |
| `https://atomgit.com/openUBMC/network_adapter/issues/430` | packages/website/content/zh/version/26.09.md:142 | — |
| `https://atomgit.com/openUBMC/nsm/issues/6` | packages/website/content/zh/version/26.09.md:143 | — |
| `https://atomgit.com/openUBMC/pcie_device/issues/124` | packages/website/content/zh/version/26.09.md:147 | — |
| `https://atomgit.com/openUBMC/pcie_device/issues/171` | packages/website/content/zh/version/25-12-LTS-SP4.md:175 | — |
| `https://atomgit.com/openUBMC/pcie_device/issues/176` | packages/website/content/zh/version/25-12-LTS-SP4.md:162 | — |
| `https://atomgit.com/openUBMC/pcie_device/issues/209` | packages/website/content/zh/version/25-12-LTS-SP4.md:172 | — |
| `https://atomgit.com/openUBMC/power_mgmt/issues/265` | packages/website/content/zh/version/26.09.md:92 | — |
| `https://atomgit.com/openUBMC/QA/issues/227` | packages/website/content/zh/version/26.09.md:106 | — |
| `https://atomgit.com/openUBMC/QA/issues/233` | packages/website/content/zh/version/26.09.md:106 | — |
| `https://atomgit.com/openUBMC/QA/issues/243` | packages/website/content/zh/version/26.09.md:107 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/1023` | packages/website/content/zh/version/25-12-LTS-SP4.md:187 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/1111` | packages/website/content/zh/version/25-12-LTS-SP4.md:163 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/1185` | packages/website/content/zh/version/25-12-LTS-SP4.md:179 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/1196` | packages/website/content/zh/version/25-12-LTS-SP4.md:177 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/1210` | packages/website/content/zh/version/25-12-LTS-SP4.md:176 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/799` | packages/website/content/zh/version/26.09.md:148 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/833` | packages/website/content/zh/version/26.09.md:151 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/911` | packages/website/content/zh/version/26.09.md:103 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/912` | packages/website/content/zh/version/26.09.md:100 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/913` | packages/website/content/zh/version/26.09.md:101 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/928` | packages/website/content/zh/version/26.09.md:89 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/929` | packages/website/content/zh/version/26.09.md:90 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/936` | packages/website/content/zh/version/26.09.md:84 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/938` | packages/website/content/zh/version/26.09.md:102 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/999` | packages/website/content/zh/version/26.09.md:85 | — |
| `https://atomgit.com/openUBMC/rootfs_user/issues/14` | packages/website/content/zh/version/26.09.md:154 | — |
| `https://atomgit.com/openUBMC/storage/issues/663` | packages/website/content/zh/version/25-12-LTS-SP4.md:182 | — |
| `https://atomgit.com/openUBMC/storage/issues/712` | packages/website/content/zh/version/25-12-LTS-SP4.md:181 | — |
| `https://atomgit.com/openUBMC/storage/issues/713` | packages/website/content/zh/version/25-12-LTS-SP4.md:180 | — |
| `https://atomgit.com/openUBMC/storage/issues/717` | packages/website/content/zh/version/25-12-LTS-SP4.md:178 | — |
| `https://atomgit.com/openUBMC/thermal_mgmt/issues/191` | packages/website/content/zh/version/26.09.md:95 | — |
| `https://atomgit.com/openUBMC/thermal_mgmt/issues/232` | packages/website/content/zh/version/25-12-LTS-SP4.md:183 | — |
| `https://atomgit.com/openUBMC/vpd/issues/525` | packages/website/content/zh/version/26.09.md:144 | — |
| `https://atomgit.com/openUBMC/vpd/issues/631` | packages/website/content/zh/version/26.09.md:93 | — |
| `https://atomgit.com/openUBMC/vpd/issues/704` | packages/website/content/zh/version/25-12-LTS-SP4.md:184 | — |
| `https://atomgit.com/openUBMC/vpd/issues/722` | packages/website/content/zh/version/25-12-LTS-SP4.md:189 | — |
| `https://atomgit.com/openUBMC/vpd/issues/732` | packages/website/content/zh/version/25-12-LTS-SP4.md:186 | — |
| `https://atomgit.com/openUBMC/vpd/issues/743` | packages/website/content/zh/version/25-12-LTS-SP4.md:151 | — |
| `https://atomgit.com/openUBMC/vpd/issues/746` | packages/website/content/zh/version/25-12-LTS-SP4.md:168 | — |
| `https://atomgit.com/openUBMC/vpd/issues/751` | packages/website/content/zh/version/25-12-LTS-SP4.md:170 | — |
| `https://atomgit.com/openUBMC/vpd/issues/753` | packages/website/content/zh/version/25-12-LTS-SP4.md:166 | — |
| `https://atomgit.com/openUBMC/vpd/issues/759` | packages/website/content/zh/version/25-12-LTS-SP4.md:171 | — |
| `https://atomgit.com/openUBMC/vpd/issues/760` | packages/website/content/zh/version/25-12-LTS-SP4.md:169 | — |
| `https://atomgit.com/openUBMC/vpd/issues/761` | packages/website/content/zh/version/25-12-LTS-SP4.md:167 | — |
| `https://atomgit.com/openUBMC/vpd/issues/773` | packages/website/content/zh/version/25-12-LTS-SP4.md:188 | — |
| `https://atomgit.com/openUBMC/vpd/issues/791` | packages/website/content/zh/version/25-12-LTS-SP4.md:150 | — |
| `https://atomgit.com/openUBMC/vpd/issues/796` | packages/website/content/zh/version/25-12-LTS-SP4.md:165 | — |
| `https://atomgit.com/openUBMC/vpd/issues/797` | packages/website/content/zh/version/25-12-LTS-SP4.md:164 | — |
| `https://atomgit.com/openUBMC/vpd/issues/799` | packages/website/content/zh/version/25-12-LTS-SP4.md:185 | — |
| `https://atomgit.com/openUBMC/vpd/issues/820` | packages/website/content/zh/version/25-12-LTS-SP4.md:155 | — |
| `https://atomgit.com/openUBMC/web_online_help/issues/81` | packages/website/content/zh/version/25-12-LTS-SP4.md:156 | — |
| `https://atomgit.com/openUBMC/webui/issues/422` | packages/website/content/zh/version/26.09.md:91 | — |
| `https://atomgit.com/openUBMC/webui/issues/423` | packages/website/content/zh/version/26.09.md:88 | — |
| `https://atomgit.com/openubmc/webui/issues/449` | packages/website/content/zh/version/25-12-LTS-SP4.md:249 | — |
| `https://atomgit.com/openubmc/webui/issues/450` | packages/website/content/zh/version/25-12-LTS-SP4.md:248 | — |
| `https://atomgit.com/openubmc/webui/issues/451` | packages/website/content/zh/version/25-12-LTS-SP4.md:247 | — |
| `https://atomgit.com/openubmc/webui/issues/452` | packages/website/content/zh/version/25-12-LTS-SP4.md:246 | — |
| `https://atomgit.com/openubmc/webui/issues/453` | packages/website/content/zh/version/25-12-LTS-SP4.md:245 | — |
| `https://atomgit.com/openubmc/webui/issues/454` | packages/website/content/zh/version/25-12-LTS-SP4.md:244 | — |
| `https://atomgit.com/openubmc/webui/issues/455` | packages/website/content/zh/version/25-12-LTS-SP4.md:243 | — |
| `https://atomgit.com/openubmc/webui/issues/456` | packages/website/content/zh/version/25-12-LTS-SP4.md:242 | — |
| `https://atomgit.com/openubmc/webui/issues/458` | packages/website/content/zh/version/25-12-LTS-SP4.md:241 | — |
| `https://atomgit.com/openubmc/webui/issues/481` | packages/website/content/zh/version/25-12-LTS-SP4.md:240 | — |
| `https://atomgit.com/openubmc/webui/issues/482` | packages/website/content/zh/version/25-12-LTS-SP4.md:239 | — |
| `https://atomgit.com/openubmc/webui/issues/483` | packages/website/content/zh/version/25-12-LTS-SP4.md:238 | — |
| `https://atomgit.com/openubmc/webui/issues/484` | packages/website/content/zh/version/25-12-LTS-SP4.md:237 | — |
| `https://atomgit.com/openubmc/webui/issues/485` | packages/website/content/zh/version/25-12-LTS-SP4.md:236 | — |
| `https://atomgit.com/openubmc/webui/issues/486` | packages/website/content/zh/version/25-12-LTS-SP4.md:235 | — |
| `https://atomgit.com/openubmc/webui/issues/487` | packages/website/content/zh/version/25-12-LTS-SP4.md:234 | — |
| `https://atomgit.com/openubmc/webui/issues/488` | packages/website/content/zh/version/25-12-LTS-SP4.md:233 | — |
| `https://atomgit.com/openubmc/webui/issues/489` | packages/website/content/zh/version/25-12-LTS-SP4.md:232 | — |
| `https://atomgit.com/openUBMC/webui/issues/507` | packages/website/content/zh/version/25-12-LTS-SP4.md:157 | — |
| `https://atomgit.com/openUBMC/webui/issues/511` | packages/website/content/zh/version/25-12-LTS-SP4.md:159 | — |
| `https://atomgit.com/openUBMC/webui/issues/512` | packages/website/content/zh/version/25-12-LTS-SP4.md:160 | — |
| `https://atomgit.com/openUBMC/webui/issues/513` | packages/website/content/zh/version/25-12-LTS-SP4.md:158 | — |
| `https://atomgit.com/openubmc/webui/issues/520` | packages/website/content/zh/version/25-12-LTS-SP4.md:231 | — |
| `https://atomgit.com/openubmc/webui/issues/521` | packages/website/content/zh/version/25-12-LTS-SP4.md:230 | — |
| `https://atomgit.com/openubmc/webui/issues/522` | packages/website/content/zh/version/25-12-LTS-SP4.md:229 | — |
| `https://atomgit.com/openubmc/webui/issues/523` | packages/website/content/zh/version/25-12-LTS-SP4.md:228 | — |
| `https://atomgit.com/openubmc/webui/issues/524` | packages/website/content/zh/version/25-12-LTS-SP4.md:227 | — |
| `https://atomgit.com/openubmc/webui/issues/525` | packages/website/content/zh/version/25-12-LTS-SP4.md:226 | — |
| `https://atomgit.com/openubmc/webui/issues/526` | packages/website/content/zh/version/25-12-LTS-SP4.md:225 | — |
| `https://atomgit.com/openubmc/webui/issues/527` | packages/website/content/zh/version/25-12-LTS-SP4.md:224 | — |
| `https://atomgit.com/openubmc/webui/issues/528` | packages/website/content/zh/version/25-12-LTS-SP4.md:223 | — |
| `https://atomgit.com/openubmc/webui/issues/529` | packages/website/content/zh/version/25-12-LTS-SP4.md:222 | — |
| `https://atomgit.com/openubmc/webui/issues/530` | packages/website/content/zh/version/25-12-LTS-SP4.md:221 | — |
| `https://atomgit.com/openUBMC/webui/issues/533` | packages/website/content/zh/version/25-12-LTS-SP4.md:153 | — |
| `https://atomgit.com/openUBMC/webui/issues/534` | packages/website/content/zh/version/25-12-LTS-SP4.md:154 | — |
| `https://atomgit.com/openUBMC/webui/issues/540` | packages/website/content/zh/version/25-12-LTS-SP4.md:152 | — |
| `https://atomgit.com/openubmc/webui/issues/553` | packages/website/content/zh/version/25-12-LTS-SP4.md:220 | — |
| `https://atomgit.com/openubmc/webui/issues/554` | packages/website/content/zh/version/25-12-LTS-SP4.md:219 | — |
| `https://atomgit.com/openubmc/webui/issues/560` | packages/website/content/zh/version/25-12-LTS-SP4.md:218 | — |
| `https://summary.openubmc.cn` | packages/website/config/url-config/index.ts:7 | — |

#### HTTP 521（5 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `https://blog.csdn.net/csdnnews/article/details/172794244` | packages/website/content/zh/news/20261220-baixin-unified-management.md:70 | — |
| `https://blog.csdn.net/csdnnews/article/details/172841570` | packages/website/content/zh/news/20261221-changjiang-computing-unified-architecture.md:64 | — |
| `https://blog.csdn.net/csdnnews/article/details/172890330` | packages/website/content/zh/news/20261222-huakun-zhenyu-intelligent-computing.md:66 | — |
| `https://blog.csdn.net/csdnnews/article/details/172947466` | packages/website/content/zh/news/20261223-kunlun-technology-unified-management.md:62 | — |
| `https://blog.csdn.net/csdnnews/article/details/173003186` | packages/website/content/zh/news/20261224-wangxun-nic-adaptation.md:50 | — |

#### 网络错误（9 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `http://192.168.xxx.xxx:7890` | packages/website/content/en/blogs/pki-cert-service-guide.md:56、packages/website/content/en/blogs/pki-cert-service-guide.md:57、packages/website/content/en/blogs/pki-cert-service-guide.md:80、packages/website/content/en/blogs/pki-cert-service-guide.md:81、packages/website/content/zh/blogs/pki-cert-service-guide.md:56、packages/website/content/zh/blogs/pki-cert-service-guide.md:57、packages/website/content/zh/blogs/pki-cert-service-guide.md:80、packages/website/content/zh/blogs/pki-cert-service-guide.md:81 | AbortError |
| `http://license.coscl.org.cn/MulanPSL2` | packages/website/@types/content/footer.d.ts:6、packages/website/composables/useFooterContent.ts:6、packages/website/content/en/version/25.03.md:9、packages/website/content/en/version/25.06.md:9、packages/website/content/en/version/25.09.md:10、packages/website/content/zh/version/25-12-LTS-SP2.md:11、packages/website/content/zh/version/25-12-LTS-SP3.md:11、packages/website/content/zh/version/25-12-LTS-SP4.md:12、packages/website/content/zh/version/25.03.md:10、packages/website/content/zh/version/25.06.md:10、packages/website/content/zh/version/25.09.md:11、packages/website/content/zh/version/25.12.md:11、packages/website/content/zh/version/26.03.md:11、packages/website/content/zh/version/26.06.md:10、packages/website/content/zh/version/26.09.md:11 | AbortError |
| `https://.../blob/main/openUBMC-26.09/open-source-software-notice.md` | .agents/skills/release-note-sync/SKILL.md:115 | ENOTFOUND |
| `https://192.168.xxx.xxx/ejbca/ra/` | packages/website/content/en/blogs/pki-cert-service-guide.md:601、packages/website/content/zh/blogs/pki-cert-service-guide.md:622 | ERR_SSL_SSLV3_ALERT_HANDSHAKE_FAILURE |
| `https://beian.miit.gov.cn/#/Integrated/index` | packages/website/config/url-config/index.ts:1 | ETIMEDOUT |
| `https://beian.mps.gov.cn/#/query/webSearch` | packages/website/config/url-config/index.ts:5 | ETIMEDOUT |
| `https://etherpad.openUBMC.org/` | packages/website/locales/sig/sig-en.ts:50、packages/website/locales/sig/sig-zh.ts:49 | ENOTFOUND |
| `https://myejbca.test.local:443/ejbca/ra/enrollwithusername.xhtml?username=superadmin` | packages/website/content/en/blogs/pki-cert-service-guide.md:161、packages/website/content/zh/blogs/pki-cert-service-guide.md:161 | EAI_AGAIN |
| `https://myejbca.test.local/ejbca/adminweb` | packages/website/content/en/blogs/pki-cert-service-guide.md:170、packages/website/content/zh/blogs/pki-cert-service-guide.md:171 | EAI_AGAIN |
