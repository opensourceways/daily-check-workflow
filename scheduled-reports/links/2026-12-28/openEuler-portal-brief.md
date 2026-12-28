# 失效链接检查简短报告 · openEuler 官网（openEuler-portal）

- 检查时间：2026-12-28T17:08:30.288Z
- 已有未关闭 issue：本轮只扫描归档，未提单/未写回（写回需 force_check 强制执行）
- 数据源：https://gitcode.com/openeuler/openEuler-portal（master 分支）
- 结论：❌

### 问题清单（839 个失效 URL，共 1530 处引用）

状态分布：`400`×1、`401`×8、`402`×1、`403`×110、`404`×251、`405`×1、`412`×63、`418`×218、`429`×26、`502`×1、`503`×3、`521`×16、`999`×1、`网络错误`×139

#### HTTP 400（1 个）

| URL | 引用位置 |
| --- | --- |
| `https://apig.osinfra.cn/cve-security-notice-server/securitynotice/getByCveId` | app/zh/blog/20260922-oed-cli/20260922-oed-cli.md:48、app/zh/blog/20260922-oed-cli/20260922-oed-cli.md:68 |

#### HTTP 401（8 个）

| URL | 引用位置 |
| --- | --- |
| `https://firmianay.gitbooks.io/ctf-all-in-one/content/doc/4.14_glibc_tcache.html` | app/en/blog/wangshuo/Glibc_Malloc_Source_Code_Analysis_(1).md:454、app/en/blog/wangshuo/Glibc_Malloc_Source_Code_Analysis_(3).md:687、app/zh/blog/wangshuo/Glibc_Malloc_Source_Code_Analysis_(1).md:455 等 5 处 |
| `https://gitee.com/open_euler/dashboard/members/cxl78320` | app/zh/blog/zhengyaohui/2022-03-21-ci_guild.md:149 |
| `https://gitee.com/open_euler/dashboard/members/georgecao` | app/en/blog/zhengyaohui/2022-03-21-ci_guild.md:115、app/en/blog/zhengyaohui/2022-03-21-ci_guild.md:119、app/zh/blog/zhengyaohui/2022-03-21-ci_guild.md:143 等 4 处 |
| `https://gitee.com/open_euler/dashboard/members/liuqi469227928` | app/en/blog/zhengyaohui/2022-03-21-ci_guild.md:115、app/en/blog/zhengyaohui/2022-03-21-ci_guild.md:119、app/zh/blog/zhengyaohui/2022-03-21-ci_guild.md:143 等 4 处 |
| `https://gitee.com/open_euler/dashboard/members/wangchong1995924` | app/en/blog/zhengyaohui/2022-03-21-ci_guild.md:120、app/zh/blog/zhengyaohui/2022-03-21-ci_guild.md:148 |
| （其余 3 个见完全版） | - |

#### HTTP 402（1 个）

| URL | 引用位置 |
| --- | --- |
| `https://pkgs.org` | app/en/blog/phoebe/2023-09-26-Run-openEuler-RISC-V-On-Qemu.md:27 |

#### HTTP 403（110 个）

| URL | 引用位置 |
| --- | --- |
| `http://json-schema.org/` | app/en/blog/haozi007/2020-09-09-isulad-json-parse_Target.md:257、app/en/blog/haozi007/2020-09-09-isulad-json-parse_Target.md:610、app/zh/blog/haozi007/2020-09-09-isulad-json-parse.md:256 等 4 处 |
| `http://json-schema.org/draft-04/schema#` | app/en/blog/haozi007/2020-09-09-isulad-json-parse_Target.md:344、app/zh/blog/haozi007/2020-09-09-isulad-json-parse.md:343 |
| `http://openeuler-os-image.obs.cn-north-4.myhuaweicloud.com/openEuler-1.0-1205-aarch64-dvd.iso` | app/zh/news/2020hdc.md:55、app/zh/news/2020hdc.md:170 |
| `http://www.w3.org/2000/svg` | opendesign/checkbox/src/checkbox.tsx:65、opendesign/search/OSearch.vue:17、opendesign/tag/src/tag.tsx:34 |
| `http://www.w3.org/TR/REC-html40` | app/.vitepress/public/whitepaper/html/openEuler 24.03 LTS SP2 技术白皮书.html:6、app/.vitepress/public/whitepaper/html/openEuler 24.03 LTS SP3 技术白皮书.html:6、app/.vitepress/public/whitepaper/html/openEuler 24.03 LTS SP4 技术白皮书.html:6 等 6 处 |
| （其余 105 个见完全版） | - |

#### HTTP 404（251 个）

| URL | 引用位置 |
| --- | --- |
| `http://bjos.oschina.net/juesaihuojiaingddanzhengshif-n121.html#cons` | app/zh/news/20230529-riscv.md:56 |
| `http://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/aarch64/alpine-minirootfs-3.12.0-aarch64.tar.gz` | app/en/blog/wangzhigang/howToUseStratoVirt.md:98、app/zh/blog/wangzhigang/howToUseStratoVirt.md:96 |
| `http://mirror.centos.org/centos/7/os/x86_64/Packages/iok-2.1.3-6.el7.x86_64.rpm` | app/en/blog/randy1568/Iok 2.1.3-porting-guide.md:39、app/zh/blog/randy1568/Iok 2.1.3-porting-guide.md:47 |
| `http://mirror.centos.org/centos/7/os/x86_64/Packages/python-tornado-4.2.1-5.el7.x86_64.rpm` | app/en/blog/randy1568/tornado 4-2-1-porting-guide.md:52、app/zh/blog/randy1568/tornado 4-2-1-porting-guide.md:53 |
| `http://repo.openeuler.org/openEuler-21.09/EPOL/main/x86_64/` | app/en/blog/dwl301/2021-10-12-openEuler-21.09_Installing_GNOME3.38.md:43、app/zh/blog/dwl301/2021-10-12-openEuler-21.09_Installing_GNOME3.38.md:42 |
| （其余 246 个见完全版） | - |

#### HTTP 405（1 个）

| URL | 引用位置 |
| --- | --- |
| `https://gitee.com/mirrors/LLVM.git` | app/en/blog/cascades/2021-8-14-Learning-About-libFuzzer.md:49、app/zh/blog/cascades/2021-8-14-Learning-About-libFuzzer.md:53 |

#### HTTP 412（63 个）

| URL | 引用位置 |
| --- | --- |
| `https://space.bilibili.com/527064077/channel/collectiondetail?sid=1275271` | app/zh/news/20230417-hz/20230417-hz.md:97 |
| `https://space.bilibili.com/527064077/channel/collectiondetail?sid=1805628` | app/zh/news/openEuler/20231020-vrt/20231020-vrt.md:146 |
| `https://space.bilibili.com/527064077/channel/collectiondetail?sid=1903666` | app/zh/news/20231127-suz/20231127-suz.md:60 |
| `https://space.bilibili.com/527064077/channel/collectiondetail?sid=2557185` | app/zh/news/openEuler/20240330-openchain/20240330-openchain.md:63 |
| `https://space.bilibili.com/527064077/channel/collectiondetail?sid=2579411` | app/zh/news/openEuler/20240330-G11N/20240330-G11N.md:186 |
| （其余 58 个见完全版） | - |

#### HTTP 418（218 个）

| URL | 引用位置 |
| --- | --- |
| `https://atomgit.com/ascend/ascendnpu-ir` | app/.vitepress/src-new/data/project/intelligence-boom.ts:139、tests/gitcode-atomgit-intelligence-boom.test.ts:89 |
| `https://atomgit.com/GitHub_Trending/lm/LMCache` | app/.vitepress/src-new/data/project/intelligence-boom.ts:74、app/.vitepress/src-new/data/project/intelligence-boom.ts:160、tests/gitcode-atomgit-intelligence-boom.test.ts:95 |
| `https://atomgit.com/openeuler/A-Tune` | app/en/community/contribution/detail.md:95、app/en/other/projects/atune/index.md:13、app/zh/community/contribution/detail.md:96 等 4 处 |
| `https://atomgit.com/openeuler/A-Tune-UI` | app/en/other/projects/atune/index.md:15、app/zh/other/projects/atune/index.md:20 |
| `https://atomgit.com/openeuler/A-Tune/blob/master/docs/en/24.03_LTS_SP2/getting_to_know_a_tune.md` | app/en/other/projects/atune/index.md:57 |
| （其余 213 个见完全版） | - |

#### HTTP 429（26 个）

| URL | 引用位置 |
| --- | --- |
| `https://en.oceanbase.com/` | app/en/news/20240730/openEuler-Monthly-Bulletin-July.md:92 |
| `https://github.com/apache/httpd/blob/trunk/.travis.yml` | app/zh/blog/xiyuanwang/2020-04-14-Web-ARM64-Support.md:115 |
| `https://github.com/apache/tomcat/blob/master/.travis.yml` | app/zh/blog/xiyuanwang/2020-04-14-Web-ARM64-Support.md:113 |
| `https://github.com/google/fuzzing/blob/master/docs/structure-aware-fuzzing.md#related-links` | app/en/blog/cascades/2021-8-14-Learning-About-libFuzzer.md:175、app/zh/blog/cascades/2021-8-14-Learning-About-libFuzzer.md:175 |
| `https://github.com/kubernetes/enhancements/blob/master/keps/sig-node/3386-kubelet-evented-pleg/README.md` | app/zh/blog/20240628-xevent/20240628-xevent.md:39、app/zh/blog/20240628-xevent/20240628-xevent.md:152 |
| （其余 21 个见完全版） | - |

#### HTTP 502（1 个）

| URL | 引用位置 |
| --- | --- |
| `https://build.tarsier-infra.isrc.ac.cn/` | app/zh/blog/openeuler/20240429-oerv/20240429-oerv.md:229、app/zh/news/20250718-oerv-2025-riscv-china-summit/index.md:89、app/zh/news/20250718-openeuler-for-rva23/20250718-openeuler-for-rva23.md:70 |

#### HTTP 503（3 个）

| URL | 引用位置 |
| --- | --- |
| `https://link.springer.com/chapter/10.1007/978-981-95-2185-2_9?ref=admin-it.io` | app/en/news/20261224-openEuler and the Finance Industry/20261224-openEuler and the Finance Industry.md:117 |
| `https://wiki.ubuntu.com/AppArmor` | app/zh/blog/genedna/summer-2020-openeuler-tasks.md:277 |
| `https://www.element14.com/community/servlet/JiveServlet/previewBody/41836-102-1-229511/ARM.Reference_Manual.pdf` | app/zh/blog/genedna/summer-2020-openeuler-tasks.md:183 |

#### HTTP 521（16 个）

| URL | 引用位置 |
| --- | --- |
| `https://blog.csdn.net/a555809067/article/details/144157583` | app/zh/blog/20250708-iSulad-brief-tutorial/20250708-iSulad-brief-tutorial.md:13 |
| `https://blog.csdn.net/bingshiwuyu/article/details/107333259` | app/zh/blog/haozi007/2020-09-09-isulad-benchmark.md:433 |
| `https://blog.csdn.net/Darlingqiang/article/details/118913291` | app/en/blog/20220802-loop-interchange/20220802-loop-interchange.md:331、app/zh/blog/20220802-loop-interchange/20220802-loop-interchange.md:307 |
| `https://blog.csdn.net/gengshenghong/article/details/7225775` | app/en/blog/20220802-loop-interchange/20220802-loop-interchange.md:323、app/zh/blog/20220802-loop-interchange/20220802-loop-interchange.md:299 |
| `https://blog.csdn.net/jianwen_hi/article/details/53398141` | app/zh/blog/luoyuzhe/005Linux-kernel-source-structure-1/index.md:70 |
| （其余 11 个见完全版） | - |

#### HTTP 999（1 个）

| URL | 引用位置 |
| --- | --- |
| `https://www.linkedin.com/in/mikerumph/` | app/zh/blog/xiyuanwang/2020-04-14-Web-ARM64-Support.md:13 |

#### 网络错误（139 个）

| URL | 引用位置 |
| --- | --- |
| `http://*HAProxy` | app/en/blog/randy1568/HAProxy 1-9-0-porting-guide.md:173 |
| `http://114.116.250.98/` | app/zh/blog/overweight/2020-06-10-my-traval-of-openeuler.md:77 |
| `http://119.3.219.20:82/openEuler:/21.03/standard_aarch64/` | app/en/blog/randy1568/pkgship 2-1-0-porting-guide.md:85、app/zh/blog/randy1568/pkgship 2-1-0-porting-guide.md:85 |
| `http://119.3.219.20:82/openEuler:/Mainline/standard_x86_64/x86_64/gnome-boxes-3.38.2-3.oe1.x86_64.rpm` | app/en/blog/dwl301/2021-10-12-openEuler-21.09_Installing_GNOME3.38.md:96、app/zh/blog/dwl301/2021-10-12-openEuler-21.09_Installing_GNOME3.38.md:94 |
| `http://192.168.1.1:8080` | app/zh/blog/liuyanglinux/2024-09-09-开源镜像站部署.md:268 |
| （其余 134 个见完全版） | - |
