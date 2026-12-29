# mysite

御剑飞星的个人私有站点，用于学习与兴趣内容的沉淀。

静态网站工程：纯 HTML/CSS/JS 页面按目录组织，直接由 GitHub Pages 发布，无需自建服务器或配置 nginx。

## 访问地址

本仓库使用 GitHub Pages **项目站点**，Source 为 `main` 分支根目录 `(root)`。

- 固定前缀：`https://zhangmianhongni.github.io/mysite/`
- 访问规则：**固定前缀 + 目录路径 + html 文件（可选）**

| 仓库内文件 | 互联网访问地址 |
| --- | --- |
| `index.html` | `https://zhangmianhongni.github.io/mysite/` |
| `about/index.html` | `https://zhangmianhongni.github.io/mysite/about/` |
| `docs/guide.html` | `https://zhangmianhongni.github.io/mysite/docs/guide.html` |
| `assets/style.css` | `https://zhangmianhongni.github.io/mysite/assets/style.css` |

> 站点首页：`https://zhangmianhongni.github.io/mysite/`

## 目录结构

仓库 `main` 分支根目录即站点根目录，按业务目录组织静态资源：

```text
mysite/
├── .nojekyll              # 必加：空文件，跳过 Jekyll 处理
├── README.md              # 本规范文档（不会被发布为页面）
├── index.html             # 站点首页
├── about/
│   └── index.html         # 访问 /about/
├── docs/
│   ├── index.html         # 访问 /docs/
│   └── guide.html         # 访问 /docs/guide.html
└── assets/
    ├── style.css
    └── script.js
```

约定：
- 每个目录若要支持「省略 html 文件」访问，必须放置 `index.html`。
- 页面文件与静态资源分开存放（`assets/` 放 css/js/图片，页面按栏目建目录）。
- 目录和文件名统一使用小写字母、数字与连字符，避免中文、空格和特殊字符。

## 编写规范（重要）

1. **资源路径一律使用相对路径**
   项目站点前缀带仓库名 `/mysite/`，HTML 中写 `/assets/style.css` 会被解析到域名根路径而 404。
   正确写法：`assets/style.css`、`./assets/style.css`、`../assets/style.css`；页面间跳转同理用相对路径。
   若必须使用绝对路径，可通过 `<base href="/mysite/">` 统一设置，但推荐优先使用相对路径。

2. **目录省略 html 文件的前提是存在 `index.html`**
   GitHub Pages 不会生成目录列表：`/about/` 会寻找 `about/index.html`，没有则返回 404。
   因此完整文件名访问（`docs/guide.html`）与省略文件名访问（`about/`）都成立，但后者必须靠 `index.html` 支撑。

3. **根目录必须保留空的 `.nojekyll` 文件**
   GitHub Pages 默认会用 Jekyll 处理仓库内容，导致 `_` 开头的目录或文件（如 `_data/`、`_includes/`、`_layouts/`）被忽略。
   在根目录放置空文件 `.nojekyll` 即可完全跳过 Jekyll，纯静态站点建议必加。

4. **文件名大小写敏感**
   仓库路径区分大小写，HTML 中的链接、资源引用必须与文件名完全一致，否则本地正常、线上 404。

5. **自定义域名（可选）**
   如需使用自有域名，在仓库根目录添加 `CNAME` 文件（内容为域名，如 `example.com`），并在 DNS 添加 CNAME 记录指向 `zhangmianhongni.github.io`，随后在仓库 `Settings → Pages` 中勾选 `Enforce HTTPS`。

6. **回到顶部按钮（后续所有新页面必须有）**
   所有新 HTML 页面必须包含全站统一的「回到顶部」按钮：滚动超过 320px 后显示，样式与行为直接复制 `other/index.html` 末尾的 `<!-- back-to-top (non-invasive) -->` 片段（`.wb-backtop-btn` / `#wbBackTop`：右下角 26px、44px 圆形毛玻璃、青色箭头 `#0891b2`、悬停反色；手机端 `right:14px;bottom:76px`、40px；点击平滑滚回顶部）。不要另造样式或遗漏该组件。

7. **顶部导航条与正文同宽**
   顶部导航条必须与 `.wrap` 正文区同宽并保留左右边距与胶囊圆角（`border-radius:999px`），不要做成通栏贴边。可以放在 `.wrap` 内，或采用与 `.wrap` 一致的外部盒模型：`max-width:980px;width:calc(100% - 48px);margin:18px auto 30px`（手机端 `width:calc(100% - 28px)`）；参考 `other/index.html` 与 `other/第一性原理思维.html`。

## 视觉风格约定

- **优先浅色主题**：后续新增的 HTML 页面默认采用浅色背景 + 深色文字，与站点总导航、`AI/` 与 `other/` 导览页、`study/` 讲义页及「生产力与AI关系」专题页保持一致（该专题页已支持深浅色切换，默认浅色）。
- **浅色也要炫酷**：避免纯白平铺的简陋样式，推荐使用柔和渐变光晕背景、细网格纹理、半透明玻璃拟态卡片、渐变高亮标题、卡片入场与鼠标跟随光效、悬停上浮微动效等，兼顾清爽观感与视觉冲击力。
- **导航闭环**：根目录 `index.html` 为站点总导航（通过 `DIRS` 配置栏目，当前顺序：动画讲义、历史、AI、其他）；每个栏目目录下的 `index.html` 为栏目导览（通过 `PAGES` 配置页面，并提供「← 返回总导航」`../`）；每个内容页面应提供返回本栏目导览的按钮（如 `./index.html`）。迁移页面到其他目录时，须同步更新 `PAGES`、总导航 `DIRS` 计数及页内返回按钮文案。`study/` 下六学期英语专题页（每学期 3 个：单词表、单词背诵、动词时态）与初三上下 11 个化学单元讲义由 `study/index.html` 的「英语」「化学」科目进入，顶栏同样须与正文同宽并包含「← 栏目导览」「本学期目录」及回到顶部按钮，历史课内讲义（七上至九下共 133 课，含《鸦片战争》试点）由 `study/index.html` 的「历史」科目进入，顶栏含「← 栏目导览」「返回本学期历史课程」「全局历史库」，主观题上方 SVG 纯引导、下方 4 步答案，手机端 SVG 等比完整显示并可一键放大；具体规格见 `study/总体制作要求.md` 第十五、十六、十七节。`study/index.html` 采用两层入口：第一层选择「按学期学习」（六学期 → 科目 → 章节）或「按专题学习」（专题列表 → 专题模块列表），旧 `#/学期/科目` 链接保持兼容；`study/chinese/` 为跨学期「初中语文专题」（由「按专题学习」下钻进入），按 2024 修订版统编教材设文言多义、诗歌背诵、易错字词、四字词语四模块；`study/chemistry/` 为跨学期「初中化学专题」（已开放九大模块：元素周期表、化学方程式与配平、酸碱盐与复分解、常见气体制取与检验、物质推断与框图、金属与金属材料、溶液与溶解度、化学计算专项、实验基本操作，均含交互动画或判定器与四选一错因解析训练），新增专题只需在 `catalog-data` 的 `topics` 中登记，规格见 `study/总体制作要求.md` 第十八、十九、二十节。`study/politics/` 为跨学期「初中道德与法治专题」（第三专题），面向广州全闭卷笔试，不套装饰性动画，按 2024 修订版六册 24 单元组织，已开放六大模块（主观题模板库 7 类设问 + 4 步引导/答案分离脚手架与评分量表、核心观点速查与默写 84 条、材料批注与观点匹配 12 则、概念与干扰项辨析 18 组 + 20 题、时政热点映射 12 个主题、六学期 24 单元入口）及六学期 24 个单元页（每单元 12 题分层训练，共 288 题）；非动画类学科规格见 `study/总体制作要求.md` 第二十一节。`study/math/`（计算保底、几何证明模板、函数与方程基础、公式与易错速查）与 `study/physics/`（公式与单位换算、实验读数与作图、概念辨析与规律表、力学与电学基础模型）为跨学期「基础提分专题」，分别登记为 `topics` 第四、第五项，面向 40—50 分段补差；另在 `study/2026初二上/` 的语文、数学、物理、英语、道德与法治、历史六科目录各设「期末保底 60 分冲刺」页应对当前考试（每科 24 题基础训练，语文为全四选一），并通过 `study/2026初二上/assets/sprint-boost.js` 统一提供「随机 8 题 / 8 分钟限时 / 只抽选择题 / 错题重做」与使用 `#drill=random8|wrong` 直达；`study/2026初二上/期末两周冲刺总控.html` 聚合六科进度、高频错因与 14 天任务清单，规格见 `study/总体制作要求.md` 第二十二节。

## 移动端适配约定（重要）

- 开发每个 HTML 页面时，除桌面端外**必须同时考虑手机端查看与操作场景**，不能只保证「页面能打开」，要保证核心交互在窄屏下可顺畅完成。
- **控件与操作对象同屏可见**：播放、上一步/下一步、滑块、筛选等控制组件，在手机端必须与它们所控制的内容（地图、动画、图表等）相邻且在视口内可见。桌面端多栏布局堆叠到手机端时，避免把控制条排到长文本之后，否则用户点控制条时看不到被操作对象。
- 推荐做法：窄屏下用 `order` / `grid-template-areas` 将「可视化主体 + 控制条」连续排列，或把控制条放进主体容器内、必要时用 `position: sticky` 吸底；长篇文字讲解放在其后。
- 验收方式：按 375–430px 宽度模拟手机检查一遍核心操作，确认「操作对象 + 控件」能同屏看到。
- 反面案例与修复：`history/battles.html` 首版在手机端按「地图 → 右侧详情 → 播放控制」的顺序堆叠，导致点播放控制时地图已滚出视口。已将控制条与时间轴纳入同一布局容器，窄屏顺序调整为「地图 → 播放控制（吸底）→ 时间轴 → 详情」，桌面端仍保持「地图 + 详情」双栏、控制条横跨其下的布局。

## 发布流程

1. 在 `main` 分支按上述结构新增或修改 HTML 文件。
2. 提交并推送：

```bash
git add .
git commit -m "update: <变更说明>"
git push origin main
```

3. 推送后 GitHub Pages 自动重新构建并发布，通常几十秒到几分钟生效。
4. 访问 `https://zhangmianhongni.github.io/mysite/` 验证；若未更新，检查 `Settings → Pages` 的 Source 是否为 `main / (root)`，以及 Actions 中的 Pages 构建状态。

## 启用 Pages（首次配置）

仓库 → `Settings` → `Pages` → `Build and deployment`：
- Source：`Deploy from a branch`
- Branch：`main`，folder：`/ (root)`
- 保存后即自动开启 HTTPS。

## 使用限制

- GitHub Free 账号下 Pages 仅支持公开仓库（私有仓库需 GitHub Pro 及以上）。
- 站点大小不超过 1 GB，带宽软上限约 100 GB/月，单次构建超过 10 分钟会超时。
- 仅支持静态内容，不支持 PHP、Python 等服务端语言或数据库。
