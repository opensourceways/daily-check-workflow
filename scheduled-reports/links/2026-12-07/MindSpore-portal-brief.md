# 失效链接检查简短报告 · MindSpore 官网（MindSpore-portal）

- 检查时间：2026-12-07T20:05:23.549Z
- 已有未关闭 issue：本轮只扫描归档，未提单/未写回（写回需 force_check 强制执行）
- 数据源：https://gitcode.com/mindspore/mindspore-portal（master 分支）
- 结论：❌

### 问题清单（811 个失效 URL，共 1706 处引用）

状态分布：`400`×1、`401`×3、`403`×237、`404`×373、`405`×3、`412`×64、`418`×4、`429`×7、`520`×1、`521`×11、`网络错误`×107

#### HTTP 400（1 个）

| URL | 引用位置 |
| --- | --- |
| `http://www.facebook.com/Huawei` | packages/website/content/news/en/176.md:59 |

#### HTTP 401（3 个）

| URL | 引用位置 |
| --- | --- |
| `https://huggingface.co/a-m-team/AM-DeepSeek-R1-0528-Distilled` | packages/website/content/news/zh/3802.md:159 |
| `https://huggingface.co/facebook/encodec` | packages/website/content/news/zh/3058.md:202 |
| `https://huggingface.co/TeleChat/TeleChat3-105B-A4.7B` | packages/website/content/technology-blogs/zh/2026-1-6.md:275 |

#### HTTP 403（237 个）

| URL | 引用位置 |
| --- | --- |
| `http://raspberrypi.com/software/` | packages/website/content/technology-blogs/zh/1045.md:28 |
| `http://www.huawei.com` | packages/website/content/news/zh/175.md:37 |
| `http://www.w3.org/1998/Math/MathML` | tests/website-docs-dompurify-config.test.ts:31 |
| `https://advanced.onlinelibrary.wiley.com/doi/10.1002/qute.202500067` | packages/website/content/news/zh/2026-5-27.md:509、packages/website/content/news/zh/2026-9-14.md:51 |
| `https://atomgit.com/gzbang/mindspore-portal/blob/stable/packages/website/data/data-sharing-with-third-parties/data-sharing-with-third-parties_en.md#third-party-partners` | packages/website/data/data-sharing-with-third-parties/data-sharing-with-third-parties_en.html:106 |
| （其余 232 个见完全版） | - |

#### HTTP 404（373 个）

| URL | 引用位置 |
| --- | --- |
| `http://ascend.gitee.io/playground` | packages/website/content/activities/zh/346.md:66 |
| `http://ascend.gitee.io/playground/` | packages/website/content/activities/zh/346.md:20、packages/website/content/activities/zh/346.md:48 |
| `http://caai.cn/index.php?s=/home/article/detail/id/1426.html` | packages/website/content/news/zh/703.md:37、packages/website/content/news/zh/703.md:39 |
| `http://caai.cn/index.php?s=/home/article/detail/id/1465.html` | packages/website/content/news/zh/758.md:39、packages/website/content/news/zh/758.md:43 |
| `http://caai.cn/index.php?s=/home/article/detail/id/998.html` | packages/website/content/news/zh/349.md:19 |
| （其余 368 个见完全版） | - |

#### HTTP 405（3 个）

| URL | 引用位置 |
| --- | --- |
| `https://gitee.com/mirrors/Fashion-MNIST` | packages/website/content/technology-blogs/zh/1050.md:32、packages/website/content/technology-blogs/zh/1050.md:34 |
| `https://gitee.com/mirrors/Fashion-MNIST.git` | packages/website/content/technology-blogs/zh/1050.md:39 |
| `https://gitee.com/signup` | packages/website/content/technology-blogs/zh/580.md:27 |

#### HTTP 412（64 个）

| URL | 引用位置 |
| --- | --- |
| `http://phys.cqu.edu.cn/info/1120/4989.htm` | packages/website/content/news/zh/1603.md:104 |
| `http://www.caict.ac.cn/english/research/whitepapers/202203/t20220322_398369.html` | packages/website/content/technology-blogs/en/1769.md:174 |
| `https://space.bilibili.com` | packages/website/data/config/index.ts:42、packages/website-docs/src/config/url.ts:43、packages/website-docs/src/data/config/index.ts:41 |
| `https://space.bilibili.com/15220601/` | packages/website/content/news/zh/1403.md:56 |
| `https://space.bilibili.com/517221395?spm` | packages/website/content/news/zh/756.md:25 |
| （其余 59 个见完全版） | - |

#### HTTP 418（4 个）

| URL | 引用位置 |
| --- | --- |
| `https://gitcode.com/Ascend/triton-ascend` | packages/website/content/version-updates/en/2_9_en.md:48、packages/website/content/version-updates/zh/2_9.md:41 |
| `https://hw.vhallyun.com` | packages/website/data/config/index.ts:121、packages/website-docs/src/config/url.ts:122、packages/website-docs/src/data/config/index.ts:120 |
| `https://mindspore-website.test.osinfra.cn/` | packages/website-docs/README.md:62、packages/website-docs/vite.config.ts:19 |
| `https://summary.mindspore.cn` | packages/website/data/config/index.ts:124、packages/website-docs/src/config/url.ts:125、packages/website-docs/src/data/config/index.ts:123 |

#### HTTP 429（7 个）

| URL | 引用位置 |
| --- | --- |
| `https://github.com/kkyi10/SSDNet_ms/blob/master/ssd.ipynb` | packages/website/content/activities/zh/3617.md:26 |
| `https://github.com/mindspore-courses/applications/blob/master/pwc` | packages/website/content/technology-blogs/zh/3699.md:34 |
| `https://github.com/mindspore-lab/minddiffusion/blob/main/vision/wukong-huahua/run` | packages/website/content/technology-blogs/en/2948.md:57、packages/website/content/technology-blogs/zh/2882.md:58 |
| `https://github.com/mpiwg-ft/ft-issues/blob/master/slides/MPI` | packages/website/content/news/en/2769.md:73、packages/website/content/technology-blogs/zh/2722.md:74 |
| `https://mirrors.huaweicloud.com/repository/pypi/simple` | packages/website/content/technology-blogs/en/3440.md:54、packages/website/content/technology-blogs/en/3440.md:98、packages/website/content/technology-blogs/en/3440.md:132 |
| （其余 2 个见完全版） | - |

#### HTTP 520（1 个）

| URL | 引用位置 |
| --- | --- |
| `http://www.twitter.com/Huawei` | packages/website/content/news/en/176.md:57 |

#### HTTP 521（11 个）

| URL | 引用位置 |
| --- | --- |
| `http://t.csdn.cn/6JwzF` | packages/website/content/news/zh/2055.md:90 |
| `http://t.csdn.cn/AZiXr` | packages/website/content/news/zh/2055.md:70 |
| `http://t.csdn.cn/Fm8aV` | packages/website/content/news/zh/2055.md:75 |
| `http://t.csdn.cn/PyahH` | packages/website/content/news/zh/2055.md:85 |
| `http://t.csdn.cn/zzUnP` | packages/website/content/news/zh/2055.md:80 |
| （其余 6 个见完全版） | - |

#### 网络错误（107 个）

| URL | 引用位置 |
| --- | --- |
| `http://58.48.42.237` | packages/website/data/config/index.ts:21、packages/website-docs/src/config/url.ts:22、packages/website-docs/src/data/config/index.ts:20 |
| `http://58.48.42.237/luojiaNet` | packages/website/content/news/en/1576.md:51、packages/website/content/news/zh/1525.md:71 |
| `http://58.48.42.237/luojiaSet` | packages/website/content/news/en/1576.md:47、packages/website/content/news/zh/1525.md:67 |
| `http://cylinder` | packages/website/content/technology-blogs/en/1897.md:30、packages/website/content/technology-blogs/en/1897.md:32、packages/website/content/technology-blogs/en/1897.md:34 |
| `http://dynamic` | packages/website/content/technology-blogs/zh/2214.md:240 |
| （其余 102 个见完全版） | - |
