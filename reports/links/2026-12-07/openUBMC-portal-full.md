# 失效链接检查完全版报告 · openUBMC 官网（openUBMC-portal）

- 检查时间：2026-12-07T20:05:23.549Z
- 已有未关闭 issue：本轮只扫描归档，未提单/未写回（写回需 force_check 强制执行）

### 项目信息

- 项目：openUBMC 官网（openUBMC-portal）
- 数据源：`https://gitcode.com/openUBMC/website`（main 分支，取 AtomGit 同名镜像）
- 站点域名：https://www.openubmc.cn
- 相对路径前缀（urlPrefix）：`/zh`
- 结论：❌（失效 URL 190 个 / 219 处引用）

### 扫描概况

| 扫描文件 | 链接引用 | 探测 URL（去重后） | 有效 | 失效 |
| --- | --- | --- | --- | --- |
| 741 | 1351 | 1005 | 815 | 190 |

### 失效链接明细（状态分布：`403`×2、`404`×2、`418`×178、`521`×1、`网络错误`×7）

#### HTTP 403（2 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `https://atomgit.com/openUBMC/CMCC/issues/68` | packages/website/content/zh/version/25-12-LTS-SP4.md:88 | — |
| `https://www.openubmc.cn/docs/zh/` | .agents/skills/docs-update-news/SKILL.md:174 | — |

#### HTTP 404（2 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `https://www.openubmc.cn/docs/zh/latest/feature_dev/feature_dev/global_properties_configuration_guide.html` | packages/website/config/news-hotspots.ts:525 | — |
| `https://www.openubmc.cn/docs/zh/latest/feature_dev/feature_dev/node_mgmt/Data_Synchronization_Guide` | packages/website/config/news-hotspots.ts:571 | — |

#### HTTP 418（178 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `https://atomgit.com/openUBMC/account/issues/146` | packages/website/content/zh/version/26.03.md:83 | — |
| `https://atomgit.com/openUBMC/account/issues/176` | packages/website/content/zh/version/26.06.md:128 | — |
| `https://atomgit.com/openUBMC/account/issues/188` | packages/website/content/zh/version/26.06.md:127 | — |
| `https://atomgit.com/openUBMC/account/issues/197` | packages/website/content/zh/version/26.06.md:109、packages/website/content/zh/version/26.09.md:134 | — |
| `https://atomgit.com/openUBMC/account/issues/212` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/account/issues/214` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/account/issues/252` | packages/website/content/zh/version/25-12-LTS-SP4.md:107 | — |
| `https://atomgit.com/openUBMC/bingo/issues/180` | packages/website/content/zh/version/26.06.md:130 | — |
| `https://atomgit.com/openUBMC/bingo/issues/194` | packages/website/content/zh/version/26.06.md:132 | — |
| `https://atomgit.com/openUBMC/bingo/issues/195` | packages/website/content/zh/version/26.06.md:131 | — |
| `https://atomgit.com/openUBMC/bingo/issues/209` | packages/website/content/zh/version/26.09.md:33 | — |
| `https://atomgit.com/openUBMC/bingo/issues/210` | packages/website/content/zh/version/26.09.md:33 | — |
| `https://atomgit.com/openUBMC/bingo/issues/211` | packages/website/content/zh/version/26.09.md:35 | — |
| `https://atomgit.com/openUBMC/bingo/issues/212` | packages/website/content/zh/version/26.09.md:35 | — |
| `https://atomgit.com/openUBMC/bingo/issues/215` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/bingo/issues/225` | packages/website/content/zh/version/26.09.md:36 | — |
| `https://atomgit.com/openUBMC/bingo/issues/230` | packages/website/content/zh/version/26.09.md:33 | — |
| `https://atomgit.com/openUBMC/bingo/issues/231` | packages/website/content/zh/version/26.09.md:33 | — |
| `https://atomgit.com/openUBMC/bingo/issues/232` | packages/website/content/zh/version/26.09.md:34 | — |
| `https://atomgit.com/openUBMC/bios/issues/151` | packages/website/content/zh/version/26.09.md:69 | — |
| `https://atomgit.com/openUBMC/bios/issues/159` | packages/website/content/zh/version/26.09.md:94 | — |
| `https://atomgit.com/openUBMC/bios/issues/197` | packages/website/content/zh/version/25-12-LTS-SP4.md:108 | — |
| `https://atomgit.com/openUBMC/component_drivers/issues/456` | packages/website/content/zh/version/26.09.md:65 | — |
| `https://atomgit.com/openUBMC/devmon/issues/141` | packages/website/content/zh/version/25-12-LTS-SP4.md:123 | — |
| `https://atomgit.com/openUBMC/docs/issues/793` | packages/website/content/zh/version/26.09.md:40 | — |
| `https://atomgit.com/openUBMC/docs/issues/794` | packages/website/content/zh/version/26.09.md:40 | — |
| `https://atomgit.com/openUBMC/docs/issues/795` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/docs/issues/796` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/docs/issues/799` | packages/website/content/zh/version/26.09.md:40 | — |
| `https://atomgit.com/openUBMC/docs/issues/829` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/docs/issues/830` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/docs/issues/831` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/docs/issues/832` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/docs/issues/836` | packages/website/content/zh/version/26.09.md:40 | — |
| `https://atomgit.com/openUBMC/docs/issues/837` | packages/website/content/zh/version/26.09.md:40 | — |
| `https://atomgit.com/openUBMC/docs/issues/846` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/docs/issues/851` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/docs/issues/853` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/fructrl/issues/76` | packages/website/content/zh/version/26.09.md:81 | — |
| `https://atomgit.com/openUBMC/frudata/issues/39` | packages/website/content/zh/version/26.03.md:82 | — |
| `https://atomgit.com/openUBMC/frudata/issues/44` | packages/website/content/zh/version/26.06.md:126 | — |
| `https://atomgit.com/openUBMC/frudata/issues/45` | packages/website/content/zh/version/26.06.md:125 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/233` | packages/website/content/zh/version/26.03.md:92、packages/website/content/zh/version/26.06.md:143 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/240` | packages/website/content/zh/version/26.03.md:94 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/308` | packages/website/content/zh/version/26.06.md:148 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/323` | packages/website/content/zh/version/26.06.md:144 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/359` | packages/website/content/zh/version/26.09.md:55 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/368` | packages/website/content/zh/version/26.09.md:55 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/378` | packages/website/content/zh/version/26.09.md:73 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/379` | packages/website/content/zh/version/26.09.md:72 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/471` | packages/website/content/zh/version/25-12-LTS-SP4.md:92 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/477` | packages/website/content/zh/version/25-12-LTS-SP4.md:110 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/478` | packages/website/content/zh/version/25-12-LTS-SP4.md:124 | — |
| `https://atomgit.com/openUBMC/general_hardware/issues/548` | packages/website/content/zh/version/25-12-LTS-SP4.md:109 | — |
| `https://atomgit.com/openUBMC/infrastructure/issues/166` | packages/website/content/zh/version/26.09.md:47 | — |
| `https://atomgit.com/openUBMC/infrastructure/issues/185` | packages/website/content/zh/version/26.09.md:44 | — |
| `https://atomgit.com/openUBMC/infrastructure/issues/194` | packages/website/content/zh/version/26.09.md:45 | — |
| `https://atomgit.com/openUBMC/libmcpp/issues/131` | packages/website/content/zh/version/26.09.md:76 | — |
| `https://atomgit.com/openUBMC/libmcpp/issues/132` | packages/website/content/zh/version/26.09.md:76 | — |
| `https://atomgit.com/openUBMC/libmcpp/issues/133` | packages/website/content/zh/version/26.09.md:76 | — |
| `https://atomgit.com/openUBMC/libmcpp/issues/134` | packages/website/content/zh/version/26.09.md:76 | — |
| `https://atomgit.com/openUBMC/libmcpp/issues/135` | packages/website/content/zh/version/26.09.md:76 | — |
| `https://atomgit.com/openUBMC/libmcpp/issues/136` | packages/website/content/zh/version/26.09.md:76 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/20` | packages/website/content/zh/version/26.09.md:77、packages/website/content/zh/version/26.09.md:101 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/21` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/22` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/23` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/24` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/25` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/26` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/27` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/28` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/29` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/30` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/libroute_mapper/issues/31` | packages/website/content/zh/version/26.09.md:77 | — |
| `https://atomgit.com/openUBMC/manifest/issues/296` | packages/website/content/zh/version/26.09.md:46 | — |
| `https://atomgit.com/openUBMC/manifest/issues/297` | packages/website/content/zh/version/26.09.md:39 | — |
| `https://atomgit.com/openUBMC/manifest/issues/299` | packages/website/content/zh/version/26.09.md:41 | — |
| `https://atomgit.com/openUBMC/manifest/issues/300` | packages/website/content/zh/version/26.09.md:41 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/352` | packages/website/content/zh/version/26.06.md:138 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/385` | packages/website/content/zh/version/26.09.md:53 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/387` | packages/website/content/zh/version/26.09.md:70 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/388` | packages/website/content/zh/version/26.09.md:78 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/392` | packages/website/content/zh/version/26.09.md:84 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/393` | packages/website/content/zh/version/26.09.md:83 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/402` | packages/website/content/zh/version/26.09.md:80 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/404` | packages/website/content/zh/version/26.09.md:71 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/405` | packages/website/content/zh/version/26.09.md:82 | — |
| `https://atomgit.com/openUBMC/mdb_interface/issues/408` | packages/website/content/zh/version/26.09.md:79 | — |
| `https://atomgit.com/openUBMC/network_adapter/issues/299` | packages/website/content/zh/version/26.06.md:146 | — |
| `https://atomgit.com/openUBMC/network_adapter/issues/317` | packages/website/content/zh/version/26.06.md:142 | — |
| `https://atomgit.com/openUBMC/network_adapter/issues/352` | packages/website/content/zh/version/26.09.md:64 | — |
| `https://atomgit.com/openUBMC/network_adapter/issues/399` | packages/website/content/zh/version/26.09.md:56 | — |
| `https://atomgit.com/openUBMC/pcie_device/issues/108` | packages/website/content/zh/version/26.06.md:136 | — |
| `https://atomgit.com/openUBMC/pcie_device/issues/166` | packages/website/content/zh/version/25-12-LTS-SP4.md:98 | — |
| `https://atomgit.com/openUBMC/pcie_device/issues/170` | packages/website/content/zh/version/25-12-LTS-SP4.md:99 | — |
| `https://atomgit.com/openUBMC/pcie_device/issues/172` | packages/website/content/zh/version/25-12-LTS-SP4.md:100 | — |
| `https://atomgit.com/openUBMC/power_mgmt/issues/265` | packages/website/content/zh/version/26.09.md:92 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/1078` | packages/website/content/zh/version/25-12-LTS-SP4.md:115 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/1093` | packages/website/content/zh/version/25-12-LTS-SP4.md:114 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/1104` | packages/website/content/zh/version/25-12-LTS-SP4.md:101 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/1125` | packages/website/content/zh/version/25-12-LTS-SP4.md:104 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/1138` | packages/website/content/zh/version/25-12-LTS-SP4.md:90 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/1198` | packages/website/content/zh/version/25-12-LTS-SP4.md:93 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/1211` | packages/website/content/zh/version/25-12-LTS-SP4.md:111 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/666` | packages/website/content/zh/version/26.03.md:93 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/859` | packages/website/content/zh/version/26.06.md:135 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/880` | packages/website/content/zh/version/26.06.md:110 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/881` | packages/website/content/zh/version/26.06.md:111 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/882` | packages/website/content/zh/version/26.06.md:112 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/908` | packages/website/content/zh/version/26.09.md:70 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/909` | packages/website/content/zh/version/26.09.md:54 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/928` | packages/website/content/zh/version/26.09.md:89 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/929` | packages/website/content/zh/version/26.09.md:90 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/936` | packages/website/content/zh/version/26.09.md:84 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/937` | packages/website/content/zh/version/26.09.md:59 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/947` | packages/website/content/zh/version/26.09.md:71 | — |
| `https://atomgit.com/openUBMC/rackmount/issues/999` | packages/website/content/zh/version/26.09.md:85 | — |
| `https://atomgit.com/openUBMC/sensor_mgmt/issues/12` | packages/website/content/zh/version/26.06.md:134 | — |
| `https://atomgit.com/openUBMC/sensor/issues/122` | packages/website/content/zh/version/26.06.md:133 | — |
| `https://atomgit.com/openUBMC/spdm/issues/3` | packages/website/content/zh/version/26.06.md:129 | — |
| `https://atomgit.com/openUBMC/storage/issues/328` | packages/website/content/zh/version/26.06.md:147、packages/website/content/zh/version/26.09.md:145 | — |
| `https://atomgit.com/openUBMC/storage/issues/414` | packages/website/content/zh/version/26.09.md:59 | — |
| `https://atomgit.com/openUBMC/storage/issues/416` | packages/website/content/zh/version/26.09.md:59 | — |
| `https://atomgit.com/openUBMC/storage/issues/417` | packages/website/content/zh/version/26.09.md:60 | — |
| `https://atomgit.com/openUBMC/storage/issues/422` | packages/website/content/zh/version/26.09.md:61 | — |
| `https://atomgit.com/openUBMC/storage/issues/561` | packages/website/content/zh/version/25-12-LTS-SP4.md:126 | — |
| `https://atomgit.com/openUBMC/storage/issues/563` | packages/website/content/zh/version/25-12-LTS-SP4.md:105 | — |
| `https://atomgit.com/openUBMC/storage/issues/567` | packages/website/content/zh/version/25-12-LTS-SP4.md:112 | — |
| `https://atomgit.com/openUBMC/thermal_mgmt/issues/173` | packages/website/content/zh/version/26.06.md:137 | — |
| `https://atomgit.com/openUBMC/vpd/issues/519` | packages/website/content/zh/version/26.06.md:145 | — |
| `https://atomgit.com/openUBMC/vpd/issues/543` | packages/website/content/zh/version/26.06.md:113 | — |
| `https://atomgit.com/openUBMC/vpd/issues/630` | packages/website/content/zh/version/26.09.md:66 | — |
| `https://atomgit.com/openUBMC/vpd/issues/631` | packages/website/content/zh/version/26.09.md:93 | — |
| `https://atomgit.com/openUBMC/vpd/issues/723` | packages/website/content/zh/version/25-12-LTS-SP4.md:122 | — |
| `https://atomgit.com/openUBMC/vpd/issues/742` | packages/website/content/zh/version/25-12-LTS-SP4.md:121 | — |
| `https://atomgit.com/openUBMC/vpd/issues/744` | packages/website/content/zh/version/25-12-LTS-SP4.md:103 | — |
| `https://atomgit.com/openUBMC/vpd/issues/745` | packages/website/content/zh/version/25-12-LTS-SP4.md:120 | — |
| `https://atomgit.com/openUBMC/vpd/issues/748` | packages/website/content/zh/version/25-12-LTS-SP4.md:119 | — |
| `https://atomgit.com/openUBMC/vpd/issues/754` | packages/website/content/zh/version/25-12-LTS-SP4.md:118 | — |
| `https://atomgit.com/openUBMC/vpd/issues/758` | packages/website/content/zh/version/25-12-LTS-SP4.md:117 | — |
| `https://atomgit.com/openUBMC/vpd/issues/762` | packages/website/content/zh/version/25-12-LTS-SP4.md:91 | — |
| `https://atomgit.com/openUBMC/vpd/issues/767` | packages/website/content/zh/version/25-12-LTS-SP4.md:97 | — |
| `https://atomgit.com/openUBMC/vpd/issues/768` | packages/website/content/zh/version/25-12-LTS-SP4.md:96 | — |
| `https://atomgit.com/openUBMC/vpd/issues/785` | packages/website/content/zh/version/25-12-LTS-SP4.md:106 | — |
| `https://atomgit.com/openUBMC/vpd/issues/793` | packages/website/content/zh/version/25-12-LTS-SP4.md:116 | — |
| `https://atomgit.com/openUBMC/vpd/issues/795` | packages/website/content/zh/version/25-12-LTS-SP4.md:95 | — |
| `https://atomgit.com/openUBMC/vpd/issues/813` | packages/website/content/zh/version/25-12-LTS-SP4.md:94 | — |
| `https://atomgit.com/openUBMC/vpd/issues/818` | packages/website/content/zh/version/25-12-LTS-SP4.md:102 | — |
| `https://atomgit.com/openUBMC/vpd/issues/819` | packages/website/content/zh/version/25-12-LTS-SP4.md:113 | — |
| `https://atomgit.com/openUBMC/webui/issues/319` | packages/website/content/zh/version/26.06.md:120 | — |
| `https://atomgit.com/openUBMC/webui/issues/321` | packages/website/content/zh/version/26.06.md:123 | — |
| `https://atomgit.com/openUBMC/webui/issues/322` | packages/website/content/zh/version/26.06.md:124 | — |
| `https://atomgit.com/openUBMC/webui/issues/324` | packages/website/content/zh/version/26.06.md:121 | — |
| `https://atomgit.com/openUBMC/webui/issues/326` | packages/website/content/zh/version/26.06.md:122 | — |
| `https://atomgit.com/openUBMC/webui/issues/414` | packages/website/content/zh/version/26.09.md:54 | — |
| `https://atomgit.com/openUBMC/webui/issues/422` | packages/website/content/zh/version/26.09.md:91 | — |
| `https://atomgit.com/openUBMC/webui/issues/423` | packages/website/content/zh/version/26.09.md:88 | — |
| `https://atomgit.com/openUBMC/webui/issues/428` | packages/website/content/zh/version/26.09.md:60 | — |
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
| `https://raw.gitcode.com/` | .agents/skills/release-note-sync/SKILL.md:40 | — |
| `https://raw.gitcode.com/openUBMC/docs/raw/main/docs/public/docs-redirects.yaml` | packages/scripts/merge-docs-redirects.ts:67 | — |
| `https://raw.gitcode.com/openUBMC/release_management/raw/main/openUBMC-26.09/release-note.md` | .agents/skills/release-note-sync/SKILL.md:16 | — |
| `https://summary.openubmc.cn` | packages/website/config/url-config/index.ts:7 | — |

#### HTTP 521（1 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `https://beian.miit.gov.cn/#/Integrated/index` | packages/website/config/url-config/index.ts:1 | — |

#### 网络错误（7 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `http://192.168.xxx.xxx:7890` | packages/website/content/en/blogs/pki-cert-service-guide.md:56、packages/website/content/en/blogs/pki-cert-service-guide.md:57、packages/website/content/en/blogs/pki-cert-service-guide.md:80、packages/website/content/en/blogs/pki-cert-service-guide.md:81、packages/website/content/zh/blogs/pki-cert-service-guide.md:57、packages/website/content/zh/blogs/pki-cert-service-guide.md:58、packages/website/content/zh/blogs/pki-cert-service-guide.md:81、packages/website/content/zh/blogs/pki-cert-service-guide.md:82 | AbortError |
| `http://license.coscl.org.cn/MulanPSL2` | packages/website/@types/content/footer.d.ts:6、packages/website/composables/useFooterContent.ts:6、packages/website/content/en/version/25.03.md:9、packages/website/content/en/version/25.06.md:9、packages/website/content/en/version/25.09.md:10、packages/website/content/zh/version/25-12-LTS-SP2.md:11、packages/website/content/zh/version/25-12-LTS-SP3.md:11、packages/website/content/zh/version/25-12-LTS-SP4.md:12、packages/website/content/zh/version/25.03.md:10、packages/website/content/zh/version/25.06.md:10、packages/website/content/zh/version/25.09.md:11、packages/website/content/zh/version/25.12.md:11、packages/website/content/zh/version/26.03.md:11、packages/website/content/zh/version/26.06.md:10、packages/website/content/zh/version/26.09.md:11 | AbortError |
| `https://.../blob/main/openUBMC-26.09/open-source-software-notice.md` | .agents/skills/release-note-sync/SKILL.md:115 | ENOTFOUND |
| `https://192.168.xxx.xxx/ejbca/ra/` | packages/website/content/en/blogs/pki-cert-service-guide.md:601、packages/website/content/zh/blogs/pki-cert-service-guide.md:623 | ERR_SSL_SSLV3_ALERT_HANDSHAKE_FAILURE |
| `https://etherpad.openUBMC.org/` | packages/website/locales/sig/sig-en.ts:50、packages/website/locales/sig/sig-zh.ts:49 | ENOTFOUND |
| `https://myejbca.test.local:443/ejbca/ra/enrollwithusername.xhtml?username=superadmin` | packages/website/content/en/blogs/pki-cert-service-guide.md:161、packages/website/content/zh/blogs/pki-cert-service-guide.md:162 | EAI_AGAIN |
| `https://myejbca.test.local/ejbca/adminweb` | packages/website/content/en/blogs/pki-cert-service-guide.md:170、packages/website/content/zh/blogs/pki-cert-service-guide.md:172 | EAI_AGAIN |
