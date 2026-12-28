# 失效链接检查完全版报告 · openGauss 官网（openGauss-portal）

- 检查时间：2026-12-28T17:08:30.288Z
- 已有未关闭 issue：本轮只扫描归档，未提单/未写回（写回需 force_check 强制执行）

### 项目信息

- 项目：openGauss 官网（openGauss-portal）
- 数据源：`https://gitcode.com/opengauss/website`（v2 分支，取 AtomGit 同名镜像）
- 站点域名：https://opengauss.org
- 相对路径前缀（urlPrefix）：`/zh`
- 结论：❌（失效 URL 105 个 / 479 处引用）

### 扫描概况

| 扫描文件 | 链接引用 | 探测 URL（去重后） | 有效 | 失效 |
| --- | --- | --- | --- | --- |
| 1432 | 4914 | 3793 | 3688 | 105 |

### 失效链接明细（状态分布：`403`×11、`404`×29、`412`×4、`418`×14、`网络错误`×47）

#### HTTP 403（11 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `http://www.w3.org/2000/svg` | app/zh/migration/case/index.md:137、opendesign/checkbox/src/checkbox.tsx:65、opendesign/search/OSearch.vue:10、opendesign/select/OSelect.vue:63、opendesign/tag/src/tag.tsx:34 | — |
| `http://www.xugucn.com/` | app/en/user-practice/dbv/xugucn/index.md:7、app/zh/user-practice/dbv/xugucn/index.md:7 | — |
| `https://e.huawei.com/cn/talent/#/cert/product-details?certifiedProductId=503&authenticationLevel=CTYPE_CARE_HCIA&technicalField=PSC&version=1.0` | app/zh/events/2022-10-28/Meetup.md:39 | — |
| `https://hwlive.263live.net` | app/.vitepress/src/data/url-config/index.ts:73 | — |
| `https://meetingvideo.obs.ap-southeast-1.myhuaweicloud.com` | app/.vitepress/src/data/url-config/index.ts:22、app/.vitepress/src-new/data/url-config/index.ts:25 | — |
| `https://ncre-bm.neea.cn/` | app/zh/news/2023-02-25/index.md:82 | — |
| `https://obs-for-opengauss-summit.obs.cn-north-4.myhuaweicloud.com` | app/.vitepress/src/data/url-config/index.ts:14、app/.vitepress/src-new/data/url-config/index.ts:14 | — |
| `https://scjg.tj.gov.cn/` | app/en/user-practice/bigbusiness/tianjinshichangjianduwei/index.md:7、app/zh/user-practice/bigbusiness/tianjinshichangjianduwei/index.md:7 | — |
| `https://www.npmjs.com` | app/.vitepress/src-new/data/url-config/index.ts:73 | — |
| `https://www.thunisoft.cn/col82/index` | app/en/user-practice/dbv/huayuxinxi/index.md:7、app/zh/user-practice/dbv/huayuxinxi/index.md:7 | — |
| `https://www.zhihu.com/column/c_1358363246349635584` | app/zh/news/2026-06-05/new.md:170 | — |

#### HTTP 404（29 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `http://pgconf2020.postgres.cn/schedule.html` | app/en/events/2021-01-15/2021-01-15-PostgreSQL.md:10、app/zh/events/2021-01-15/2021-01-15-PostgreSQL.md:11 | — |
| `http://www.gzsubzero.cn/index.html` | app/en/user-practice/others/gzsubzero/index.md:7、app/zh/user-practice/others/gzsubzero/index.md:7 | — |
| `http://www.vastdata.com.cn/` | app/en/user-practice/dbv/vastdata/index.md:7、app/zh/user-practice/dbv/vastdata/index.md:7 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/6422` | app/zh/news/2026-08-30/index.md:111 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/6736` | app/zh/news/2025-12-30-603/index.md:128 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7024` | app/zh/news/2025-07-15-602/index.md:301、app/zh/news/2025-12-30-603/index.md:164 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7060` | app/zh/news/2025-07-15-602/index.md:306、app/zh/news/2025-12-30-603/index.md:162 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7119` | app/zh/news/2025-07-15-602/index.md:308、app/zh/news/2025-12-30-603/index.md:163 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/7370` | app/zh/news/2025-12-30-603/index.md:148、app/zh/news/2025-12-30-603/index.md:165 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/8207` | app/zh/news/2026-12-09/index.md:52 | — |
| `https://gitcode.com/opengauss/org-issue/issues/41` | app/zh/news/2025-12-30-603/index.md:363、app/zh/news/2025-12-30-603/index.md:366、app/zh/news/2025-12-30-603/index.md:394 | — |
| `https://gitcode.com/opengauss/org-issue/issues/44` | app/zh/news/2025-12-30-603/index.md:341、app/zh/news/2025-12-30-603/index.md:343 | — |
| `https://gitee.com/opengauss/openGauss-server/pulls/3448` | app/zh/news/2023-12-20/index.md:87 | — |
| `https://magicstack.github.io` | app/.vitepress/src/data/url-config/index.ts:39、app/.vitepress/src-new/data/url-config/index.ts:42 | — |
| `https://opengauss.org/en/download.html` | app/en/news/2020-10-12/20201012.md:31、app/en/news/2020-12-31/20201231.md:104 | — |
| `https://opengauss.org/en/user-practice/` | docs/tdk-change-table.html:65 | — |
| `https://opengauss.org/zh/docs/latest/docs/BriefTutorial/BriefTutorial.html` | app/zh/events/2021-08-17/findBug.md:34 | — |
| `https://opengauss.org/zh/download.html` | app/zh/news/2020-10-12/20201012.md:22、app/zh/news/2020-12-31/20201231.md:99、app/zh/news/2022-10-08/20221008.md:52 | — |
| `https://opengauss.org/zh/file/public-key/openGauss_0x912AD1B8_public` | app/en/vulnerability-management/index.md:55 | — |
| `https://opengauss.org/zh/interaction/event-list/meetup-feedback/` | app/zh/call-for-meetup/collect/index.md:81 | — |
| `https://schema.org/EventEnded` | app/.vitepress/scripts/generate-tdk-schema-for-articles.ts:99 | — |
| `https://www.datafountain.cn/competitions/592` | app/zh/news/2022-09-02/20220902.md:109 | — |
| `https://www.isoftstone.com/zh-cn/htmls/tianHeDataBase/index.html` | app/en/user-practice/dbv/tianhedb/index.md:7、app/zh/user-practice/dbv/tianhedb/index.md:7 | — |
| `https://www.shengjian.net/` | app/en/user-practice/finance/shengjianwangluo/index.md:7、app/zh/user-practice/finance/shengjianwangluo/index.md:7 | — |
| `https://www.xfusion.com/cn/product/database-solution/fusiondb` | app/en/user-practice/dbv/chaojubian/index.md:7、app/zh/user-practice/dbv/chaojubian/index.md:7 | — |
| `https://www.xxxx.xxx/en/` | .agents/skills/frontmatter-data-extractor/SKILL.md:73 | — |
| `https://www.xxxx.xxx/en/download/` | .agents/skills/frontmatter-data-extractor/SKILL.md:75 | — |
| `https://www.xxxx.xxx/zh/` | .agents/skills/frontmatter-data-extractor/SKILL.md:72 | — |
| `https://www.xxxx.xxx/zh/sig/sig-list/` | .agents/skills/frontmatter-data-extractor/SKILL.md:74 | — |

#### HTTP 412（4 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `https://bigdata.10086.cn` | app/.vitepress/src/data/url-config/index.ts:78、app/.vitepress/src-new/data/url-config/index.ts:68 | — |
| `https://it.10086.cn/indexc.html` | app/en/user-practice/carrier/yidong/index.md:7、app/zh/user-practice/carrier/yidong/index.md:7 | — |
| `https://space.bilibili.com/543286270/lists` | app/zh/news/2026-06-05/new.md:168 | — |
| `https://www.he.10086.cn/service/operate/` | app/en/user-practice/carrier/hebeiyidong/index.md:7、app/zh/user-practice/carrier/hebeiyidong/index.md:7 | — |

#### HTTP 418（14 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `https://dsapi.test.osinfra.cn/` | app/vite.config.ts:148 | — |
| `https://e-campaign.huawei.com` | app/.vitepress/src/data/url-config/index.ts:81 | — |
| `https://e-campaign.huawei.com/t/BbuQr2` | app/.vitepress/src/data/url-config/index.ts:60、app/.vitepress/src-new/data/url-config/index.ts:63 | — |
| `https://events01.huawei.com/t/bu6zim` | .content/summit/summit2026/README.md:65 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/8219` | app/zh/news/2026-12-09/index.md:96、app/zh/news/2026-12-09/index.md:142 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/8359` | app/zh/news/2026-12-09/index.md:95、app/zh/news/2026-12-09/index.md:149 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/8432` | app/zh/news/2026-12-09/index.md:98 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/8440` | app/zh/news/2026-12-09/index.md:97 | — |
| `https://gitcode.com/opengauss/openGauss-server/issues/8777` | app/zh/news/2026-12-09/index.md:246 | — |
| `https://gitcode.com/opengauss/Plugin/issues/1674` | app/zh/news/2026-12-09/index.md:245 | — |
| `https://hw.vhallyun.com` | app/.vitepress/src/data/url-config/index.ts:63 | — |
| `https://magicapi.osinfra.cn/stat/sig/info?community=opengauss` | app/en/sig/[sig].paths.ts:21、app/zh/sig/[sig].paths.ts:21 | — |
| `https://magicapi.test.osinfra.cn/` | app/vite.config.ts:154 | — |
| `https://summary.opengauss.org` | app/.vitepress/src/data/url-config/index.ts:65 | — |

#### 网络错误（47 个）

| URL | 引用位置 | 错误 |
| --- | --- | --- |
| `http://83958517.zhaozhaoqu.com/about.html` | app/en/user-practice/manufacture/zhaozhaoqu/index.md:7、app/zh/user-practice/manufacture/zhaozhaoqu/index.md:7 | ENOTFOUND |
| `http://gitee.com/profile/emails` | app/zh/news/2021-05-10/20210510.md:87 | AbortError |
| `http://huachuangark.com/about.aspx?ParentId=2&BaseInfoCateId=1&CateId=1` | app/en/user-practice/others/huachuangark/index.md:7、app/zh/user-practice/others/huachuangark/index.md:7 | ENOTFOUND |
| `http://license.coscl.org.cn/MulanPSL2` | app/.vitepress/config.ts:6、app/.vitepress/public/check-dark-mode-v2.js:6、app/.vitepress/scripts/filter-empty-practice.ts:6、app/.vitepress/scripts/generate-tdk-schema-for-articles.ts:6、app/.vitepress/scripts/sanitize-md.ts:6、app/.vitepress/sitemap-priority.ts:6、app/.vitepress/src/components/hooks/useClickOutside.ts:6、app/.vitepress/src/components/hooks/useClipboard.ts:6、app/.vitepress/src/components/hooks/useWindowResize.ts:6、app/.vitepress/src/components/hooks/useWindowScroll.ts:6、app/.vitepress/src/data/blogs/index.ts:6、app/.vitepress/src/data/brand/index.ts:6、app/.vitepress/src/data/download/download-finance/download-finance-zh.ts:6、app/.vitepress/src/data/download/download-finance/index.ts:6、app/.vitepress/src/data/download/download1.0.0.ts:6、app/.vitepress/src/data/download/download1.0.1.ts:6、app/.vitepress/src/data/download/download1.1.0.ts:6、app/.vitepress/src/data/download/download2.0.0.ts:6、app/.vitepress/src/data/download/download2.0.1.ts:6、app/.vitepress/src/data/download/download2.1.0.ts:6 等 304 处 | AbortError |
| `http://online.10086.cn/official/new/index/#/home/index` | app/en/user-practice/carrier/chinamobileonline/index.md:7、app/zh/user-practice/carrier/chinamobileonline/index.md:7 | ETIMEDOUT |
| `http://wjw.nanjing.gov.cn/` | app/en/user-practice/medical/nanjingweijianwei/index.md:7、app/zh/user-practice/medical/nanjingweijianwei/index.md:7 | ETIMEDOUT |
| `http://www.bpic.com.cn/` | app/en/user-practice/finance/bohai/index.md:7、app/zh/user-practice/finance/bohai/index.md:7 | ETIMEDOUT |
| `http://www.cic.cn/` | app/en/user-practice/finance/zhonghua/index.md:7、app/zh/user-practice/finance/zhonghua/index.md:7 | ETIMEDOUT |
| `http://www.julicloud.com/` | app/en/user-practice/others/julichuangzhi/index.md:7、app/zh/user-practice/others/julichuangzhi/index.md:7 | ENOTFOUND |
| `http://zj.chinapost.com.cn/` | app/en/user-practice/others/zjpost/index.md:7、app/zh/user-practice/others/zjpost/index.md:7 | AbortError |
| `https://atomgit.comorg/opengauss/issues` | .content/contribution/README.md:28 | ENOTFOUND |
| `https://atomgit.comsetting/email` | .content/contribution/README.md:28 | ENOTFOUND |
| `https://docs-opengauss.osinfra.cn/zh/docs/3.1.0/docs/BriefTutorial/BriefTutorial.html` | app/zh/news/2023-03-10/index.md:179 | ENOTFOUND |
| `https://docs-opengauss.osinfra.cn/zh/docs/5.0.0/docs/ReleaseNotes/Releasenotes.html` | app/zh/news/2023-03-31/index.md:20 | ENOTFOUND |
| `https://docs-opengauss.osinfra.cn/zh/docs/5.1.0/docs/ReleaseNotes/Releasenotes.html` | app/zh/news/2023-09-28/index.md:66 | ENOTFOUND |
| `https://docs-opengauss.osinfra.cn/zh/docs/6.0.0/docs/ReleaseNotes/Releasenotes.html` | app/zh/news/2024-09-30/index.md:20 | ENOTFOUND |
| `https://docs-opengauss.osinfra.cn/zh/docs/latest/docs/ReleaseNotes/Releasenotes.html` | app/zh/news/2024-03-30/index.md:20 | ENOTFOUND |
| `https://ecosystemdashboard.linaro.org/` | app/zh/news/2024-05-14/index.md:13 | ENOTFOUND |
| `https://enmoedu.com` | app/.vitepress/src/data/url-config/index.ts:19、app/.vitepress/src-new/data/url-config/index.ts:19 | AbortError |
| `https://grs.pku.edu.cn/` | app/en/user-practice/education/beidayanjiushengyuan/index.md:7、app/zh/user-practice/education/beidayanjiushengyuan/index.md:7 | ETIMEDOUT |
| `https://openauss.org/` | app/vite.config.ts:162 | ENOTFOUND |
| `https://service.zj.10086.cn/` | app/en/user-practice/carrier/zhejiangyidong/index.md:7、app/zh/user-practice/carrier/zhejiangyidong/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://stargis.tigis.com.cn/main.htm` | app/en/user-practice/others/xingjikongjian/index.md:7、app/zh/user-practice/others/xingjikongjian/index.md:7 | ETIMEDOUT |
| `https://tryme-opengauss.osinfra.cn` | app/.vitepress/src/data/url-config/index.ts:56、app/.vitepress/src-new/data/url-config/index.ts:59 | ENOTFOUND |
| `https://www.chengdebank.com/` | app/en/user-practice/finance/chengdebank/index.md:7、app/en/user-practice/finance/chengdebank2/index.md:7、app/zh/user-practice/finance/chengdebank/index.md:7、app/zh/user-practice/finance/chengdebank2/index.md:7 | ETIMEDOUT |
| `https://www.dapchina.cn/sy` | app/en/user-practice/medical/depaisoft/index.md:7、app/zh/user-practice/medical/depaisoft/index.md:7 | ECONNREFUSED |
| `https://www.fsfund.com/` | app/en/user-practice/finance/huabaojijin/index.md:7、app/zh/user-practice/finance/huabaojijin/index.md:7 | ETIMEDOUT |
| `https://www.fudan.edu.cn/` | app/en/user-practice/education/fudan/index.md:7、app/zh/user-practice/education/fudan/index.md:7 | ETIMEDOUT |
| `https://www.guilinbank.com.cn/` | app/en/user-practice/finance/guilinbank/index.md:7、app/zh/user-practice/finance/guilinbank/index.md:7 | ETIMEDOUT |
| `https://www.gwbank.com.cn/cms/main/index.html` | app/en/user-practice/finance/changchenghuaxiyinhang/index.md:7、app/zh/user-practice/finance/changchenghuaxiyinhang/index.md:7 | ETIMEDOUT |
| `https://www.hmccb.com/` | app/en/user-practice/finance/hmccb/index.md:7、app/zh/user-practice/finance/hmccb/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://www.hrbb.com.cn/` | app/en/user-practice/finance/haerbing/index.md:7、app/zh/user-practice/finance/haerbing/index.md:7 | ETIMEDOUT |
| `https://www.hzsun.com/guest/index?G` | app/en/user-practice/others/zhejiangzhengyuanzhihui/index.md:7、app/zh/user-practice/others/zhejiangzhengyuanzhihui/index.md:7 | ECONNREFUSED |
| `https://www.jdcloud.com/cn/products/stardb` | app/en/user-practice/dbv/jingdongyun/index.md:7、app/en/user-practice/internet/jingdongyun/index.md:7、app/zh/user-practice/dbv/jingdongyun/index.md:7、app/zh/user-practice/internet/jingdongyun/index.md:7 | ETIMEDOUT |
| `https://www.jshbank.com/` | app/en/user-practice/finance/jshbank/index.md:7、app/zh/user-practice/finance/jshbank/index.md:7 | ETIMEDOUT |
| `https://www.sdent.com.cn/` | app/en/user-practice/medical/sdent/index.md:7、app/zh/user-practice/medical/sdent/index.md:7 | AbortError |
| `https://www.shingroup.cn/index.html` | app/en/user-practice/others/hexintech/index.md:7、app/zh/user-practice/others/hexintech/index.md:7 | AbortError |
| `https://www.shouce.ren/api/view/a/13232` | rules/api-and-state.md:43 | ERR_SSL_TLSV1_UNRECOGNIZED_NAME |
| `https://www.sinoregal.cn/` | app/en/user-practice/others/sinoregal/index.md:7、app/zh/user-practice/others/sinoregal/index.md:7 | ETIMEDOUT |
| `https://www.slidestalk.com/m/337` | app/zh/events/2020-12-19/meetup.md:40 | ECONNREFUSED |
| `https://www.slidestalk.com/m/374` | app/en/events/2021-03-26/meetup.md:65、app/zh/events/2021-03-26/meetup.md:122 | ECONNREFUSED |
| `https://www.tf.cn/tfyh/index.html` | app/en/user-practice/finance/sichuantianfuyinhang/index.md:7、app/zh/user-practice/finance/sichuantianfuyinhang/index.md:7 | ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED |
| `https://www.tjhq.com/` | app/en/user-practice/others/tjhq/index.md:7、app/zh/user-practice/others/tjhq/index.md:7 | ETIMEDOUT |
| `https://www.unionlife.com.cn/` | app/en/user-practice/finance/hezhong/index.md:7、app/zh/user-practice/finance/hezhong/index.md:7 | ETIMEDOUT |
| `https://www.uyun.com/#/home` | app/en/user-practice/others/uyun/index.md:7、app/zh/user-practice/others/uyun/index.md:7 | AbortError |
| `https://zhaopin.sgcc.com.cn/sgcchr/static/unitInfo.html?obj_id=10522000` | app/en/user-practice/energy/guowanghenan/index.md:7、app/zh/user-practice/energy/guowanghenan/index.md:7 | ETIMEDOUT |
| `https://zwfw.shaanxi.gov.cn/sx/complement/about` | app/en/user-practice/others/xxzw/index.md:7、app/zh/user-practice/others/xxzw/index.md:7 | ETIMEDOUT |
