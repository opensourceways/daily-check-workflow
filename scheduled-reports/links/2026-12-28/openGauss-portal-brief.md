# 失效链接检查简短报告 · openGauss 官网（openGauss-portal）

- 检查时间：2026-12-28T17:08:30.288Z
- 已有未关闭 issue：本轮只扫描归档，未提单/未写回（写回需 force_check 强制执行）
- 数据源：https://gitcode.com/opengauss/website（v2 分支）
- 结论：❌

### 问题清单（105 个失效 URL，共 479 处引用）

状态分布：`403`×11、`404`×29、`412`×4、`418`×14、`网络错误`×47

#### HTTP 403（11 个）

| URL | 引用位置 |
| --- | --- |
| `http://www.w3.org/2000/svg` | app/zh/migration/case/index.md:137、opendesign/checkbox/src/checkbox.tsx:65、opendesign/search/OSearch.vue:10 等 5 处 |
| `http://www.xugucn.com/` | app/en/user-practice/dbv/xugucn/index.md:7、app/zh/user-practice/dbv/xugucn/index.md:7 |
| `https://e.huawei.com/cn/talent/#/cert/product-details?certifiedProductId=503&authenticationLevel=CTYPE_CARE_HCIA&technicalField=PSC&version=1.0` | app/zh/events/2022-10-28/Meetup.md:39 |
| `https://hwlive.263live.net` | app/.vitepress/src/data/url-config/index.ts:73 |
| `https://meetingvideo.obs.ap-southeast-1.myhuaweicloud.com` | app/.vitepress/src/data/url-config/index.ts:22、app/.vitepress/src-new/data/url-config/index.ts:25 |
| （其余 6 个见完全版） | - |

#### HTTP 404（29 个）

| URL | 引用位置 |
| --- | --- |
| `http://pgconf2020.postgres.cn/schedule.html` | app/en/events/2021-01-15/2021-01-15-PostgreSQL.md:10、app/zh/events/2021-01-15/2021-01-15-PostgreSQL.md:11 |
| `http://www.gzsubzero.cn/index.html` | app/en/user-practice/others/gzsubzero/index.md:7、app/zh/user-practice/others/gzsubzero/index.md:7 |
| `http://www.vastdata.com.cn/` | app/en/user-practice/dbv/vastdata/index.md:7、app/zh/user-practice/dbv/vastdata/index.md:7 |
| `https://gitcode.com/opengauss/openGauss-server/issues/6422` | app/zh/news/2026-08-30/index.md:111 |
| `https://gitcode.com/opengauss/openGauss-server/issues/6736` | app/zh/news/2025-12-30-603/index.md:128 |
| （其余 24 个见完全版） | - |

#### HTTP 412（4 个）

| URL | 引用位置 |
| --- | --- |
| `https://bigdata.10086.cn` | app/.vitepress/src/data/url-config/index.ts:78、app/.vitepress/src-new/data/url-config/index.ts:68 |
| `https://it.10086.cn/indexc.html` | app/en/user-practice/carrier/yidong/index.md:7、app/zh/user-practice/carrier/yidong/index.md:7 |
| `https://space.bilibili.com/543286270/lists` | app/zh/news/2026-06-05/new.md:168 |
| `https://www.he.10086.cn/service/operate/` | app/en/user-practice/carrier/hebeiyidong/index.md:7、app/zh/user-practice/carrier/hebeiyidong/index.md:7 |

#### HTTP 418（14 个）

| URL | 引用位置 |
| --- | --- |
| `https://dsapi.test.osinfra.cn/` | app/vite.config.ts:148 |
| `https://e-campaign.huawei.com` | app/.vitepress/src/data/url-config/index.ts:81 |
| `https://e-campaign.huawei.com/t/BbuQr2` | app/.vitepress/src/data/url-config/index.ts:60、app/.vitepress/src-new/data/url-config/index.ts:63 |
| `https://events01.huawei.com/t/bu6zim` | .content/summit/summit2026/README.md:65 |
| `https://gitcode.com/opengauss/openGauss-server/issues/8219` | app/zh/news/2026-12-09/index.md:96、app/zh/news/2026-12-09/index.md:142 |
| （其余 9 个见完全版） | - |

#### 网络错误（47 个）

| URL | 引用位置 |
| --- | --- |
| `http://83958517.zhaozhaoqu.com/about.html` | app/en/user-practice/manufacture/zhaozhaoqu/index.md:7、app/zh/user-practice/manufacture/zhaozhaoqu/index.md:7 |
| `http://gitee.com/profile/emails` | app/zh/news/2021-05-10/20210510.md:87 |
| `http://huachuangark.com/about.aspx?ParentId=2&BaseInfoCateId=1&CateId=1` | app/en/user-practice/others/huachuangark/index.md:7、app/zh/user-practice/others/huachuangark/index.md:7 |
| `http://license.coscl.org.cn/MulanPSL2` | app/.vitepress/config.ts:6、app/.vitepress/public/check-dark-mode-v2.js:6、app/.vitepress/scripts/filter-empty-practice.ts:6 等 304 处 |
| `http://online.10086.cn/official/new/index/#/home/index` | app/en/user-practice/carrier/chinamobileonline/index.md:7、app/zh/user-practice/carrier/chinamobileonline/index.md:7 |
| （其余 42 个见完全版） | - |
