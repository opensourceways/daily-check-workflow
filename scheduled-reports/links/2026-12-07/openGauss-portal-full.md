# 失效链接检查完全版报告 · openGauss 官网（openGauss-portal）

- 检查时间：2026-12-07T20:05:23.549Z

### 项目信息

- 项目：openGauss 官网（openGauss-portal）
- 数据源：`https://atomgit.com/jwzmiao/opengauss-website.git`（v2 分支，取 AtomGit 同名镜像）
- 站点域名：https://opengauss.org
- 相对路径前缀（urlPrefix）：`/zh`
- 结论：❌（失效 URL 111 个 / 475 处引用）

### 扫描概况

| 扫描文件 | 链接引用 | 探测 URL（去重后） | 有效 | 失效 |
| --- | --- | --- | --- | --- |
| 1385 | 4565 | 3497 | 3386 | 111 |

### 失效链接明细（状态分布：`403`×12、`404`×26、`412`×6、`418`×30、`网络错误`×37）

#### HTTP 403（12 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `http://www.w3.org/2000/svg` | app/zh/migration/case/index.md:137、opendesign/checkbox/src/checkbox.tsx:65、opendesign/search/OSearch.vue:10、opendesign/select/OSelect.vue:63、opendesign/tag/src/tag.tsx:34 | — |
| `http://www.xugucn.com/` | app/en/user-practice/dbv/xugucn/index.md:7、app/zh/user-practice/dbv/xugucn/index.md:7 | — |
| `https://e.huawei.com/cn/talent/#/cert/product-details?certifiedProductId=503&authenticationLevel=CTYPE_CARE_HCIA&technicalField=PSC&version=1.0` | app/zh/events/2022-10-28/Meetup.md:39 | — |
| `https://hwlive.263live.net` | app/.vitepress/src/data/url-config/index.ts:73 | — |
| `https://meetingvideo.obs.ap-southeast-1.myhuaweicloud.com` | app/.vitepress/src/data/url-config/index.ts:22、app/.vitepress/src-new/data/url-config/index.ts:24 | — |
| `https://obs-for-opengauss-summit.obs.cn-north-4.myhuaweicloud.com` | app/.vitepress/src/data/url-config/index.ts:14、app/.vitepress/src-new/data/url-config/index.ts:14 | — |
| `https://scjg.tj.gov.cn/` | app/en/user-practice/bigbusiness/tianjinshichangjianduwei/index.md:7、app/zh/user-practice/bigbusiness/tianjinshichangjianduwei/index.md:7 | — |
| `https://www.npmjs.com` | app/.vitepress/src-new/data/url-config/index.ts:72 | — |
| `https://www.thunisoft.cn/col82/index` | app/en/user-practice/dbv/huayuxinxi/index.md:7、app/zh/user-practice/dbv/huayuxinxi/index.md:7 | — |
| `https://www.zhihu.com/column/c_1358363246349635584` | app/zh/news/2026-06-05/new.md:170 | — |
| `https://zhuanlan.zhihu.com/p/182553920` | README.md:63、README_EN.md:63 | — |
| `https://zhuanlan.zhihu.com/p/429214913` | README.md:32、README_EN.md:32 | — |

#### HTTP 404（26 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `http://pgconf2020.postgres.cn/schedule.html` | app/.vitepress/src/data/events/events-en.ts:46、app/.vitepress/src/data/events/events-zh.ts:807、app/en/events/2021-01-15/2021-01-15-PostgreSQL.md:10、app/zh/events/2021-01-15/2021-01-15-PostgreSQL.md:11 | — |
| `http://www.gzsubzero.cn/index.html` | app/en/user-practice/others/gzsubzero/index.md:7、app/zh/user-practice/others/gzsubzero/index.md:7 | — |
| `http://www.vastdata.com.cn/` | app/en/user-practice/dbv/vastdata/index.md:7、app/zh/user-practice/dbv/vastdata/index.md:7 | — |
| `https://docs-opengauss.osinfra.cn/zh/docs/latest/docs/ReleaseNotes/Releasenotes.html` | app/zh/news/2024-03-30/index.md:20 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/6422` | app/zh/news/2026-08-30/index.md:111 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/6736` | app/zh/news/2025-12-30-603/index.md:128 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7024` | app/zh/news/2025-07-15-602/index.md:301、app/zh/news/2025-12-30-603/index.md:164 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7060` | app/zh/news/2025-07-15-602/index.md:306、app/zh/news/2025-12-30-603/index.md:162 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7119` | app/zh/news/2025-07-15-602/index.md:308、app/zh/news/2025-12-30-603/index.md:163 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7370` | app/zh/news/2025-12-30-603/index.md:148、app/zh/news/2025-12-30-603/index.md:165 | — |
| `https://gitcode.com/opengauss/org-issue/issues/41` | app/zh/news/2025-12-30-603/index.md:363、app/zh/news/2025-12-30-603/index.md:366、app/zh/news/2025-12-30-603/index.md:394 | — |
| `https://gitcode.com/opengauss/org-issue/issues/44` | app/zh/news/2025-12-30-603/index.md:341、app/zh/news/2025-12-30-603/index.md:343 | — |
| `https://gitee.com/opengauss/openGauss-server/pulls/3448` | app/zh/news/2023-12-20/index.md:87 | — |
| `https://magicstack.github.io` | app/.vitepress/src/data/url-config/index.ts:39、app/.vitepress/src-new/data/url-config/index.ts:41 | — |
| `https://opengauss.org/en/download.html` | app/en/news/2020-10-12/20201012.md:31、app/en/news/2020-12-31/20201231.md:104 | — |
| `https://opengauss.org/zh/docs/latest/docs/BriefTutorial/BriefTutorial.html` | app/zh/events/2021-08-17/findBug.md:34 | — |
| `https://opengauss.org/zh/download.html` | app/zh/news/2020-10-12/20201012.md:22、app/zh/news/2020-12-31/20201231.md:99、app/zh/news/2022-10-08/20221008.md:52 | — |
| `https://opengauss.org/zh/file/public-key/openGauss_0x912AD1B8_public` | app/en/vulnerability-management/index.md:55 | — |
| `https://opengauss.org/zh/interaction/event-list/meetup-feedback/` | app/zh/call-for-meetup/collect/index.md:81 | — |
| `https://schema.org/EventEnded` | app/.vitepress/scripts/generate-tdk-schema-for-articles.ts:99 | — |
| `https://www.shengjian.net/` | app/en/user-practice/finance/shengjianwangluo/index.md:7、app/zh/user-practice/finance/shengjianwangluo/index.md:7 | — |
| `https://www.xfusion.com/cn/product/database-solution/fusiondb` | app/en/user-practice/dbv/chaojubian/index.md:7、app/zh/user-practice/dbv/chaojubian/index.md:7 | — |
| `https://www.xxxx.xxx/en/` | .agents/skills/frontmatter-data-extractor/SKILL.md:73 | — |
| `https://www.xxxx.xxx/en/download/` | .agents/skills/frontmatter-data-extractor/SKILL.md:75 | — |
| `https://www.xxxx.xxx/zh/` | .agents/skills/frontmatter-data-extractor/SKILL.md:72 | — |
| `https://www.xxxx.xxx/zh/sig/sig-list/` | .agents/skills/frontmatter-data-extractor/SKILL.md:74 | — |

#### HTTP 412（6 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `https://bigdata.10086.cn` | app/.vitepress/src/data/url-config/index.ts:78、app/.vitepress/src-new/data/url-config/index.ts:67 | — |
| `https://it.10086.cn/indexc.html` | app/en/user-practice/carrier/yidong/index.md:7、app/zh/user-practice/carrier/yidong/index.md:7 | — |
| `https://space.bilibili.com/543286270/lists` | app/zh/news/2026-06-05/new.md:168 | — |
| `https://www.guilinbank.com.cn/` | app/en/user-practice/finance/guilinbank/index.md:7、app/zh/user-practice/finance/guilinbank/index.md:7 | — |
| `https://www.he.10086.cn/service/operate/` | app/en/user-practice/carrier/hebeiyidong/index.md:7、app/zh/user-practice/carrier/hebeiyidong/index.md:7 | — |
| `https://zhaopin.sgcc.com.cn/sgcchr/static/unitInfo.html?obj_id=10522000` | app/en/user-practice/energy/guowanghenan/index.md:7、app/zh/user-practice/energy/guowanghenan/index.md:7 | — |

#### HTTP 418（30 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `https://atomgit.com/openeuler/opensource-intern/issues` | app/.vitepress/src-new/views/internship/components/internshipTask.ts:17 | — |
| `https://atomgit.com/openeuler/opensource-intern/issues/120` | app/.vitepress/src-new/views/internship/components/internshipTask.ts:18 | — |
| `https://dsapi.test.osinfra.cn/` | app/vite.config.ts:91 | — |
| `https://e-campaign.huawei.com` | app/.vitepress/src/data/url-config/index.ts:81 | — |
| `https://e-campaign.huawei.com/t/BbuQr2` | app/.vitepress/src/data/url-config/index.ts:60、app/.vitepress/src-new/data/url-config/index.ts:62 | — |
| `https://events01.huawei.com/` | app/.vitepress/src-new/data/url-config/index.ts:73 | — |
| `https://gitcode.com/opengauss/CBB/issues/186` | app/zh/news/2025-12-30-603/index.md:309 | — |
| `https://gitcode.com/opengauss/CBB/issues/187` | app/zh/news/2025-12-30-603/index.md:308 | — |
| `https://gitcode.com/opengauss/CM/issues/243` | app/zh/news/2025-12-30-603/index.md:279 | — |
| `https://gitcode.com/opengauss/CM/issues/245` | app/zh/news/2025-12-30-603/index.md:278 | — |
| `https://gitcode.com/opengauss/DSS/issues/382` | app/zh/news/2025-12-30-603/index.md:306 | — |
| `https://gitcode.com/opengauss/openGauss-connector-jdbc/issues/625` | app/zh/news/2025-12-30-603/index.md:291 | — |
| `https://gitcode.com/opengauss/openGauss-connector-jdbc/issues/626` | app/zh/news/2025-12-30-603/index.md:288 | — |
| `https://gitcode.com/opengauss/openGauss-connector-jdbc/issues/639` | app/zh/news/2025-12-30-603/index.md:286 | — |
| `https://gitcode.com/opengauss/openGauss-connector-jdbc/issues/641` | app/zh/news/2025-12-30-603/index.md:287 | — |
| `https://gitcode.com/opengauss/openGauss-connector-odbc/issues/27` | app/zh/news/2025-12-30-603/index.md:293、app/zh/news/2025-12-30-603/index.md:294 | — |
| `https://gitcode.com/opengauss/openGauss-connector-python-psycopg2/issues/43` | app/zh/news/2025-12-30-603/index.md:296 | — |
| `https://gitcode.com/opengauss/openGauss-connector-python-psycopg2/issues/44` | app/zh/news/2025-12-30-603/index.md:295 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7224` | app/zh/news/2025-12-30-603/index.md:305 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7545` | app/zh/news/2025-12-30-603/index.md:276 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7547` | app/zh/news/2025-12-30-603/index.md:304、app/zh/news/2025-12-30-603/index.md:307 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7554` | app/zh/news/2025-12-30-603/index.md:277 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7582` | app/zh/news/2025-12-30-603/index.md:297 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7786` | app/zh/news/2026-05-15-605/index.md:105 | — |
| `https://gitcode.com/opengauss/openGauss-workbench/issues/1080` | app/zh/news/2025-12-30-603/index.md:289 | — |
| `https://hw.vhallyun.com` | app/.vitepress/src/data/url-config/index.ts:63 | — |
| `https://magicapi.osinfra.cn/stat/sig/info?community=opengauss` | app/en/sig/[sig].paths.ts:21、app/zh/sig/[sig].paths.ts:21 | — |
| `https://magicapi.test.osinfra.cn/` | app/vite.config.ts:97 | — |
| `https://summary.opengauss.org` | app/.vitepress/src/data/url-config/index.ts:65 | — |
| `https://www.tjhq.com/` | app/en/user-practice/others/tjhq/index.md:7、app/zh/user-practice/others/tjhq/index.md:7 | — |

#### 网络错误（37 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `http://83958517.zhaozhaoqu.com/about.html` | app/en/user-practice/manufacture/zhaozhaoqu/index.md:7、app/zh/user-practice/manufacture/zhaozhaoqu/index.md:7 | ENOTFOUND |
| `http://huachuangark.com/about.aspx?ParentId=2&BaseInfoCateId=1&CateId=1` | app/en/user-practice/others/huachuangark/index.md:7、app/zh/user-practice/others/huachuangark/index.md:7 | ENOTFOUND |
| `http://license.coscl.org.cn/MulanPSL2` | app/.vitepress/config.ts:6、app/.vitepress/public/check-dark-mode-v2.js:6、app/.vitepress/scripts/filter-empty-practice.ts:6、app/.vitepress/scripts/generate-tdk-schema-for-articles.ts:6、app/.vitepress/scripts/sanitize-md.ts:6、app/.vitepress/sitemap-priority.ts:6、app/.vitepress/src/components/hooks/useClickOutside.ts:6、app/.vitepress/src/components/hooks/useClipboard.ts:6、app/.vitepress/src/components/hooks/useWindowResize.ts:6、app/.vitepress/src/components/hooks/useWindowScroll.ts:6、app/.vitepress/src/data/blogs/index.ts:6、app/.vitepress/src/data/brand/index.ts:6、app/.vitepress/src/data/download/download-finance/download-finance-zh.ts:6、app/.vitepress/src/data/download/download-finance/index.ts:6、app/.vitepress/src/data/download/download1.0.0.ts:6、app/.vitepress/src/data/download/download1.0.1.ts:6、app/.vitepress/src/data/download/download1.1.0.ts:6、app/.vitepress/src/data/download/download2.0.0.ts:6、app/.vitepress/src/data/download/download2.0.1.ts:6、app/.vitepress/src/data/download/download2.1.0.ts:6 等 295 处 | AbortError |
| `http://online.10086.cn/official/new/index/#/home/index` | app/en/user-practice/carrier/chinamobileonline/index.md:7、app/zh/user-practice/carrier/chinamobileonline/index.md:7 | ETIMEDOUT |
| `http://www.bpic.com.cn/` | app/en/user-practice/finance/bohai/index.md:7、app/zh/user-practice/finance/bohai/index.md:7 | ECONNRESET |
| `http://www.cic.cn/` | app/en/user-practice/finance/zhonghua/index.md:7、app/zh/user-practice/finance/zhonghua/index.md:7 | ETIMEDOUT |
| `http://www.julicloud.com/` | app/en/user-practice/others/julichuangzhi/index.md:7、app/zh/user-practice/others/julichuangzhi/index.md:7 | ENOTFOUND |
| `http://zj.chinapost.com.cn/` | app/en/user-practice/others/zjpost/index.md:7、app/zh/user-practice/others/zjpost/index.md:7 | AbortError |
| `https://atomgit.comorg/opengauss/issues` | .content/contribution/README.md:28 | ENOTFOUND |
| `https://atomgit.comsetting/email` | .content/contribution/README.md:28 | ENOTFOUND |
| `https://ecosystemdashboard.linaro.org/` | app/zh/news/2024-05-14/index.md:13 | ENOTFOUND |
| `https://enmoedu.com` | app/.vitepress/src/data/url-config/index.ts:19、app/.vitepress/src-new/data/url-config/index.ts:19 | AbortError |
| `https://job.10086.cn` | app/.vitepress/src/data/url-config/index.ts:77 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://ncre-bm.neea.cn/` | app/zh/news/2023-02-25/index.md:82 | AbortError |
| `https://openauss.org/` | app/vite.config.ts:105 | ENOTFOUND |
| `https://service.zj.10086.cn/` | app/en/user-practice/carrier/zhejiangyidong/index.md:7、app/zh/user-practice/carrier/zhejiangyidong/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://tryme-opengauss.osinfra.cn` | app/.vitepress/src/data/url-config/index.ts:56、app/.vitepress/src-new/data/url-config/index.ts:58 | ENOTFOUND |
| `https://www.10086.cn/aboutus/culture/intro/province_culture_intro_detail/gd/index.html?id=1` | app/en/user-practice/carrier/guangdongyidong/index.md:7、app/zh/user-practice/carrier/guangdongyidong/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://www.10086.cn/aboutus/culture/intro/province_culture_intro_detail/jx/index.html?id=1` | app/en/user-practice/carrier/jiangxiyidong/index.md:7、app/zh/user-practice/carrier/jiangxiyidong/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://www.10086.cn/index/fj/index_591_591.html` | app/en/user-practice/carrier/fujianyidong/index.md:7、app/zh/user-practice/carrier/fujianyidong/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://www.10086.cn/index/js/index_250_250.html` | app/en/user-practice/carrier/jiangsuyidong/index.md:7、app/zh/user-practice/carrier/jiangsuyidong/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://www.10086.cn/index/nm/index_471_471.html` | app/en/user-practice/carrier/neimengguyidong/index.md:7、app/zh/user-practice/carrier/neimengguyidong/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://www.10086.cn/index/xj/index_991_991.html` | app/en/user-practice/carrier/xinjiangyidong/index.md:7、app/zh/user-practice/carrier/xinjiangyidong/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://www.dapchina.cn/sy` | app/en/user-practice/medical/depaisoft/index.md:7、app/zh/user-practice/medical/depaisoft/index.md:7 | ECONNREFUSED |
| `https://www.hmccb.com/` | app/en/user-practice/finance/hmccb/index.md:7、app/zh/user-practice/finance/hmccb/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://www.hrbb.com.cn/` | app/en/user-practice/finance/haerbing/index.md:7、app/zh/user-practice/finance/haerbing/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://www.hzsun.com/guest/index?G` | app/en/user-practice/others/zhejiangzhengyuanzhihui/index.md:7、app/zh/user-practice/others/zhejiangzhengyuanzhihui/index.md:7 | ECONNREFUSED |
| `https://www.jshbank.com/` | app/en/user-practice/finance/jshbank/index.md:7、app/zh/user-practice/finance/jshbank/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://www.sdent.com.cn/` | app/en/user-practice/medical/sdent/index.md:7、app/zh/user-practice/medical/sdent/index.md:7 | AbortError |
| `https://www.shingroup.cn/index.html` | app/en/user-practice/others/hexintech/index.md:7、app/zh/user-practice/others/hexintech/index.md:7 | AbortError |
| `https://www.shouce.ren/api/view/a/13232` | README.md:56、README.md:57、README_EN.md:56、README_EN.md:57 | AbortError |
| `https://www.sinoregal.cn/` | app/en/user-practice/others/sinoregal/index.md:7、app/zh/user-practice/others/sinoregal/index.md:7 | CERT_HAS_EXPIRED |
| `https://www.slidestalk.com/m/337` | app/zh/events/2020-12-19/meetup.md:40 | ECONNREFUSED |
| `https://www.slidestalk.com/m/374` | app/en/events/2021-03-26/meetup.md:65、app/zh/events/2021-03-26/meetup.md:122 | ECONNREFUSED |
| `https://www.tf.cn/tfyh/index.html` | app/en/user-practice/finance/sichuantianfuyinhang/index.md:7、app/zh/user-practice/finance/sichuantianfuyinhang/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://www.uyun.com/#/home` | app/en/user-practice/others/uyun/index.md:7、app/zh/user-practice/others/uyun/index.md:7 | AbortError |
| `https://zwfw.shaanxi.gov.cn/sx/complement/about` | app/en/user-practice/others/xxzw/index.md:7、app/zh/user-practice/others/xxzw/index.md:7 | ETIMEDOUT |
