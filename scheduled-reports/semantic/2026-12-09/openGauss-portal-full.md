# HTML 语义化检查完全版报告 · openGauss 官网（openGauss-portal）

- 检查时间：2026-12-09T19:15:37.585Z
- 规范来源：**measures/10-HTML-semantic-check/规范.md「检查细节」**（header/footer/main/h1~h6/img alt/a 的缺失·重复·层级结构判定）；06/07/08 未覆盖项（黑名单文本、外链 noopener、失效锚点、alt 质量等）为附加项
检查抽样范围：门户类 = 首页（meta-refresh 跟随）+ 至多 4 个 sitemap 栏目页；文档类 = /zh/、/en/ 文档首页
- 解析口径：线上静态/SSR HTML 剔除 `<script>`/`<style>`/注释/`<noscript>` 后构建元素树；不含 JS 运行时插入的 DOM
- 可见性判定：仅能静态识别 `aria-hidden`（值非 false）、`hidden`、行内 `style="display:none"`；class/媒体查询控制的显隐无法判定，「多个同时可见」存在误报可能，请打开页面复核
- 顶层判定：`<header>`/`<footer>` 非 Sectioning Content（article/aside/main/section）或 `<nav>` 的后代即顶层候选
- nav 判定：不要求页面必须有 `<nav>`；存在多个 `<nav>` 时每个须有 `aria-label` 或 `aria-labelledby`（空值视同缺失），且同类属性的值不得跨 nav 重复（`aria-label` 与 `aria-labelledby` 之间互不比较）；仅一个 `<nav>` 时不检查

### openGauss 官网（openGauss-portal） — ❌

| 抽查页面数 | 检查细节(10) | 附加项(06/07/08) | 其中 warn | 不可访问 |
| --- | --- | --- | --- | --- |
| 5 | 8 | 0 | 3 | 0 |

## 抽查页面

- https://opengauss.org/ → https://opengauss.org/zh/（HTTP 200 ✅）
- https://opengauss.org/en/cve/（HTTP 200 ✅）
- https://opengauss.org/zh/faq/（HTTP 200 ✅）
- https://opengauss.org/en/news/（HTTP 200 ✅）
- https://opengauss.org/en/ogsp/（HTTP 200 ✅）

## 逐页明细

#### https://opengauss.org/zh/

- 规模：链接 135 个，图片 446 张，div 1448 个，语义区块 20 个（header 8/nav 1/main 1/article 0/section 7/aside 0/footer 3），标题序列 h1,h2,h2,h3,h2,h2,h2,h2,h2
- ❌ [10·img] `<img>` 不存在 alt 属性：1 处
    - src=/assets/finance.Btof1fFX.png

#### https://opengauss.org/en/cve/

- 规模：链接 68 个，图片 6 张，div 274 个，语义区块 4 个（header 1/nav 1/main 1/article 0/section 0/aside 0/footer 1），标题序列 h1
- ✅ 未发现规范问题

#### https://opengauss.org/zh/faq/

- 规模：链接 125 个，图片 6 张，div 302 个，语义区块 4 个（header 1/nav 1/main 1/article 0/section 0/aside 0/footer 1），标题序列 h1,h2,h2,h2,h2,h2,h2,h2,h2,h2,h2,h2,h2,h2,h2,h2,h2,h2,h2,h2,h2
- ⚠️ [06·附加] 外链 target=_blank 缺 rel=noopener：3 处
    - text=“学习”-&gt;“文档”，href=https://docs.opengauss.org，rel=noreferrer
    - text=“学习”-&gt;“文档”，href=https://docs.opengauss.org，rel=noreferrer
    - text=“签署 CLA”，href=https://clasign.osinfra.cn/sign/gitee_opengauss-1614047760000855378?lang=zh，rel=noreferrer

#### https://opengauss.org/en/news/

- 规模：链接 75 个，图片 12 张，div 369 个，语义区块 4 个（header 1/nav 1/main 1/article 0/section 0/aside 0/footer 1），标题序列 h1
- ❌ [10·img] `<img>` 不存在 alt 属性：7 处
    - src=/category/news/en/2021-09-30/release-mo.png
    - src=/category/news/en/2021-04-01/release-mo.jpg
    - src=/category/news/en/2021-01-07/detail.png
    - src=/category/news/en/2020-12-31/banner.png
    - src=/category/news/en/2020-10-12/banner.png
    - src=/category/news/en/2020-07-01/banner.png
    - src=/category/news/en/2020-06-15/banner.png

#### https://opengauss.org/en/ogsp/

- 规模：链接 69 个，图片 6 张，div 275 个，语义区块 4 个（header 1/nav 1/main 1/article 0/section 0/aside 0/footer 1），标题序列 h1
- ✅ 未发现规范问题

