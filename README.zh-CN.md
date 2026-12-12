<p align="right"><a href="./README.md">English</a> · <strong>简体中文</strong></p>

# Awesome MOTION.md

[![License: MIT](https://img.shields.io/badge/License-MIT-141311.svg)](./LICENSE)
[![Spec v1.0](https://img.shields.io/badge/MOTION.md%20Spec-v1.0-c94718.svg)](./SPEC.md)
[![15 Iconic Brands](https://img.shields.io/badge/标杆合集-15%20个知名网站与%20App-15803d.svg)](#一键拷贝合集15-个知名网站消费品牌与国民级-app)
[![Zero Install Paste](https://img.shields.io/badge/零安装直出-一键复制给任意%20AI-c94718.svg)](#站内一键复制零安装-ai-极速指令)
[![Powered by MotionKit](https://img.shields.io/badge/底层引擎-MotionKit-5e6ad2.svg)](https://github.com/Wangjian-damon/motion-kit)

> **`DESIGN.md` 决定长什么样，`MOTION.md` 决定高级手感。**
>
> **一键复制**来自 **15 个知名网站、消费品牌与国民级 App**（Linear、多邻国 Duolingo、Apple、Stripe、Claude、Family、微信、小红书、Vercel、Raycast、Airbnb、Spotify、Notion、Figma、Shopify）的动态交互物理规范。不用装 CLI、不用配环境，直接粘给 **Cursor、Claude、ChatGPT、v0、Lovable 或 Bolt**，10 秒升级页面手感。

**[在线手感实验室 & 导出卡片 PNG](https://wangjian-damon.github.io/awesome-motion-md/?lang=zh)** · **[`MOTION.md` v1.0 规范](./SPEC.md)** · **[`llms.txt`](./llms.txt)** · **[MotionKit 引擎（Lint & MCP）](https://github.com/Wangjian-damon/motion-kit)**

---

## 为什么只有 `DESIGN.md` 还不够？

以 Google Stitch 与 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 为代表的 `DESIGN.md` 解决了“静态视觉像谁”（颜色、字体、间距、圆角），但明确把**动效时长、`:hover`、加载态、手势物理与克制红线**划在范围之外。

结果就是：AI 拿着 `DESIGN.md` 生成的页面第一眼截图很像大厂，鼠标一移、按钮一点就暴露廉价感——`transition: all`、弹窗从 `scale(0)` 傻弹、提交按钮宽度乱跳、移动端粘滞 hover、AI 流式输出跟用户抢滚动条。

| 文件 | 谁来读 | 管什么 |
|---|---|---|
| `AGENTS.md` | Coding Agent | 项目怎么写（**Works**：架构、命令、测试、边界） |
| `DESIGN.md` | Design / UI Agent | 页面长什么样（**Looks**：色板、字体、间距、静态表面） |
| **`MOTION.md`** | **UI / Motion Agent** | 页面怎么动与什么手感（**Feels**：时长上限、缓动物理、交互状态矩阵、封顶原语与 `Do NOT Animate` 克制清单） |

本仓库每份 `MOTION.md` 都**与 `DESIGN.md` 严格正交**：绝不覆盖原有色板与字体，只补齐动态手感与工程底线。

---

## 一键拷贝合集（15 个知名网站、消费品牌与国民级 App）

<!-- AUTOGEN:COLLECTION_ZH:START -->
| 网站 / 品牌 / App | 分类 | 时长上限 | 档位 | 核心动态手感 | 文件与体验 |
|---|---|---:|---|---|---|
| **[Linear](./motion-md/linear/MOTION.md)** | Developer Tools & SaaS | `260ms` | `restrained` | 手术刀级键盘优先精密手感 — 120–180ms 零过冲过渡、列表瞬时切换与零冗余帧。 | [`MOTION.md`](./motion-md/linear/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=linear&lang=zh) · [DESIGN.md](https://getdesign.md/linear/design-md) |
| **[Duolingo](./motion-md/duolingo/MOTION.md)** | Consumer Apps & Gamified UX | `420ms` | `showcase` | 实体按键下沉感、多巴胺 Q 弹过冲奖励与永不阻塞连点的错题抖动反馈。 | [`MOTION.md`](./motion-md/duolingo/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=duolingo&lang=zh) · [DESIGN.md](https://getdesign.md/duolingo/design-md) |
| **[Apple](./motion-md/apple/MOTION.md)** | Consumer Tech & Native OS | `420ms` | `balanced` | 触感弹簧物理与速度连续性 — 随时可打断的手势、iOS 橡胶阻尼（c=0.55）与真实材质重量感。 | [`MOTION.md`](./motion-md/apple/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=apple&lang=zh) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[Stripe](./motion-md/stripe/MOTION.md)** | Fintech & Payments | `360ms` | `balanced` | 冷静克制的金融级动效 — 150–260ms 稳健减速、等宽数字连续滚动与绝对稳定的布局秩序。 | [`MOTION.md`](./motion-md/stripe/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=stripe&lang=zh) · [DESIGN.md](https://getdesign.md/stripe/design-md) |
| **[Claude](./motion-md/claude/MOTION.md)** | AI & LLM Platforms | `360ms` | `restrained` | 沉静编辑感 AI 流式交互 — 220ms 墨水柔显输出、36px 不抢滚轮智能锁底与安静折叠的思考过程。 | [`MOTION.md`](./motion-md/claude/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=claude&lang=zh) · [DESIGN.md](https://getdesign.md/claude/design-md) |
| **[Family App](./motion-md/family/MOTION.md)** | Consumer Apps & Micro-Interactions | `380ms` | `balanced` | 设计工程界微交互天花板 — 流体高度托盘、零宽跳态变按钮与丝滑连续形变胶囊。 | [`MOTION.md`](./motion-md/family/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=family&lang=zh) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[WeChat (微信)](./motion-md/wechat/MOTION.md)** | Super Apps & Mini Programs | `360ms` | `restrained` | 国民级移动端克制手感 — 1:1 跟手右滑返回、阻尼下拉刷新、利落底部菜单与小程序 60fps 零卡顿红线。 | [`MOTION.md`](./motion-md/wechat/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=wechat&lang=zh) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[Xiaohongshu (小红书)](./motion-md/xiaohongshu/MOTION.md)** | Social Discovery & Mobile Apps | `380ms` | `balanced` | 图文内容优先的连续转场 — 瀑布流卡片无缝放大、干脆双击点赞爆裂、弹性图集翻页与跟手评论抽屉。 | [`MOTION.md`](./motion-md/xiaohongshu/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=xiaohongshu&lang=zh) · [DESIGN.md](https://getdesign.md/pinterest/design-md) |
| **[Vercel](./motion-md/vercel/MOTION.md)** | Developer Tools & Cloud | `300ms` | `restrained` | 极简黑白开发者精密感 — 140–200ms 极细描边反馈、零弹跳部署状态与克制日志流。 | [`MOTION.md`](./motion-md/vercel/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=vercel&lang=zh) · [DESIGN.md](https://getdesign.md/vercel/design-md) |
| **[Raycast](./motion-md/raycast/MOTION.md)** | Developer Tools & Launchers | `240ms` | `restrained` | 亚 160ms 启动器级极速手感 — 0ms 键盘聚焦、利落层级推入与专为效率狂人打磨的零滞后反馈。 | [`MOTION.md`](./motion-md/raycast/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=raycast&lang=zh) · [DESIGN.md](https://getdesign.md/raycast/design-md) |
| **[Airbnb](./motion-md/airbnb/MOTION.md)** | Travel & Consumer Marketplaces | `400ms` | `balanced` | 温润款待感交互 — 房源卡片连续展开、顺滑筛选抽屉与克制的图片优先节奏。 | [`MOTION.md`](./motion-md/airbnb/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=airbnb&lang=zh) · [DESIGN.md](https://getdesign.md/airbnb/design-md) |
| **[Spotify](./motion-md/spotify/MOTION.md)** | Media & Audio Apps | `380ms` | `balanced` | 暗黑触感影音流 — 80ms 播放/收藏按压棘轮、迷你播放器无缝展开与零重排律动频谱。 | [`MOTION.md`](./motion-md/spotify/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=spotify&lang=zh) · [DESIGN.md](https://getdesign.md/spotify/design-md) |
| **[Notion](./motion-md/notion/MOTION.md)** | Workspace & Collaborative Docs | `300ms` | `restrained` | 安静克制的文档协作空间 — 150–200ms 轻柔浮现块控件、利落折叠大纲与零打扰写作体验。 | [`MOTION.md`](./motion-md/notion/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=notion&lang=zh) · [DESIGN.md](https://getdesign.md/notion/design-md) |
| **[Figma](./motion-md/figma/MOTION.md)** | Creative Tools & Canvas UI | `280ms` | `restrained` | 精密设计工具级空间响应 — 100–180ms 悬浮属性面板、热身提示组与 0ms 工具秒切手感。 | [`MOTION.md`](./motion-md/figma/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=figma&lang=zh) · [DESIGN.md](https://getdesign.md/figma/design-md) |
| **[Shopify](./motion-md/shopify/MOTION.md)** | E-Commerce & Retail Platforms | `360ms` | `balanced` | 高转化电商触感 — 180–280ms 丝滑购物车抽屉、利落规格切换与零抖动等宽价格滚动。 | [`MOTION.md`](./motion-md/shopify/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=shopify&lang=zh) · [DESIGN.md](https://getdesign.md/shopify/design-md) |
<!-- AUTOGEN:COLLECTION_ZH:END -->

---

## 站内一键复制：零安装 AI 极速指令

直接展开下方任意品牌，点代码块右上角 GitHub 自带的 **Copy** 按钮，粘贴到 **ChatGPT / Claude / Cursor / v0 / Lovable / Bolt** 附一句“按这个手感改我这个页面”即可生效——**无需安装任何工具**：

<!-- AUTOGEN:PROMPTS_ZH:START -->
<details>
<summary><strong>Linear</strong> — 手术刀级键盘优先精密手感 — 120–180ms 零过冲过渡、列表瞬时切换与零冗余帧。（<code>上限 260ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Linear」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：手术刀级键盘优先精密手感 — 120–180ms 零过冲过渡、列表瞬时切换与零冗余帧。
- 时长阶梯：按压 70ms ｜ 微交互 120ms ｜ 浮层入场 160ms ｜ 面板 220ms ｜ 硬上限 260ms
- 缓动曲线：入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）
  · 浮层/菜单弹出：极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲）
  · 按钮态变：原地干脆透明切换（`120ms`，不做上下滚字，零宽跳）
  · 错误/拒绝反馈：不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 重点招牌原语：
  1. 指令面板（command-palette）：顶部 16vh 锚定防止过滤时输入框上下跳动，前缀筛选与 ↑↓ 焦点 0ms 瞬切
  2. 零宽跳态变按钮（state-button）：同格 Grid 叠放四态文案，120ms 原地透明直换，报错仅闪红边不摇晃
  3. 极速贴点菜单（anchor-popover）：transform-origin 对齐触发角，scale(0.98) 160ms 无模糊零过冲弹出
- 明确不要加动效（Do NOT Animate）：
  - 方向键或 J/K 列表行焦点移动 — 必须 0ms 瞬切，禁止滑动高亮条拖影
  - 实时搜索与筛选结果重排 — 必须 0ms 立即落定，不做 FLIP 洗牌延迟
  - 批量复选框、状态切换与优先级徽章 — 瞬切或 <=80ms 变色，严禁弹跳
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Linear MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Duolingo</strong> — 实体按键下沉感、多巴胺 Q 弹过冲奖励与永不阻塞连点的错题抖动反馈。（<code>上限 420ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Duolingo」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：实体按键下沉感、多巴胺 Q 弹过冲奖励与永不阻塞连点的错题抖动反馈。
- 时长阶梯：按压 75ms ｜ 微交互 150ms ｜ 浮层入场 240ms ｜ 面板 340ms ｜ 硬上限 420ms
- 缓动曲线：入场 cubic-bezier(0.34, 1.42, 0.64, 1) ｜ 形变位移 cubic-bezier(0.34, 1.32, 0.64, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.3s、阻尼 0.64）
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：3D 实体按键物理下沉（`translateY(3px)` 压扁底部 4px 立体阴影，`75ms`）
  · 浮层/菜单弹出：俏皮立体弹跳落入（`scale(0.86) translateY(-10px) rotate(-1.5deg)` 带明显 Q 弹过冲）
  · 按钮态变：3D 键帽下沉 + 成功瞬间弹性上跳庆祝（`scale(1→1.06→1)`）
  · 错误/拒绝反馈：俏皮带倾角弹性晃动（`±7px` + `rotate(±2deg)`，`360ms`），不阻塞立刻重试
  · 通知/Toast：底部通栏强反馈横幅带弹性上弹（`translateY(14px)` 过冲升起）
  · 折叠展开：弹簧阻尼展开（`320ms` 轻微过冲 + 灵动箭头翻转）+ `inert`
- 重点招牌原语：
  1. 3D 实体按键（tactile-key-button）：搭配底部 4px 立体阴影与 :active 75ms translateY(3px) 下沉，真正像实体键帽按进界面
  2. 弹性连击与进度条（progress-spring-bar）：仅通过 transform: scaleX() + tabular-nums 驱动弹性过冲（340ms），零重排不阻塞连点
  3. 俏皮倾角错题晃动（mistake-shake）：答错触发 ±7px 与 ±2deg 弹性晃动（360ms），结束后立刻可点击重答
- 明确不要加动效（Do NOT Animate）：
  - 在奖励动画期间锁死「继续/下一题」按钮 — 必须随时允许 0ms 无摩擦连点跳过
  - 静止卡片或默认按钮持续空闲弹跳 — 能量仅用于用户触发的关键时刻
  - 填空输入延迟或从 scale(0) 弹窗 — 键入保持 0ms，弹层起步 >=0.86
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Duolingo MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Apple</strong> — 触感弹簧物理与速度连续性 — 随时可打断的手势、iOS 橡胶阻尼（c=0.55）与真实材质重量感。（<code>上限 420ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Apple」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：触感弹簧物理与速度连续性 — 随时可打断的手势、iOS 橡胶阻尼（c=0.55）与真实材质重量感。
- 时长阶梯：按压 90ms ｜ 微交互 180ms ｜ 浮层入场 280ms ｜ 面板 380ms ｜ 硬上限 420ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.34, 1.24, 0.64, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.35s、阻尼 0.78、橡胶阻尼 c=0.55）
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：毛玻璃弹簧弹出（从触发角 `scale(0.88)` + 毛玻璃背景带弹性过冲展开）
  · 按钮态变：垂直微糊滚字切换（同格 Grid 内 `±0.7em` + `blur(2.5px)`，退快进稳）
  · 错误/拒绝反馈：经典 iOS 密码式三段高频阻尼横抖（`±9px → ±6px → ±3px`，`400ms`）
  · 通知/Toast：顶部居中灵动岛式落入（`translateY(-14px) scale(0.90)` 弹簧药丸下坠）
  · 折叠展开：弹簧阻尼展开（`320ms` 轻微过冲 + 灵动箭头翻转）+ `inert`
- 重点招牌原语：
  1. 双曲橡胶阻尼越界（rubber-band）：边界内 1:1 零过渡跟手拖拽，越界套用 iOS 公式 (x*0.55*dim)/(dim+0.55*|x|) 并阻尼回弹
  2. 多停靠速度投影抽屉（snap-sheet）与 Liquid Glass：松手按速度投影落点，悬浮玻璃胶囊实时折射背后彩色图层
  3. 密码三段高频阻尼抖动与灵动岛提示（anchor-popover）：错态 ±9px→±6px→±3px（400ms），通知从顶部居中弹落
- 明确不要加动效（Do NOT Animate）：
  - 不可打断的全屏锁死过渡 — 绝不阻塞收起途中的手势抓取或点击切换
  - 线性或无渐近上界的伪回弹（x*0.5）— 破坏物理手感并在边界生硬撞停
  - 每帧动画修改 backdrop-filter 模糊半径或触屏裸写 :hover 粘滞高亮
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Apple MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Stripe</strong> — 冷静克制的金融级动效 — 150–260ms 稳健减速、等宽数字连续滚动与绝对稳定的布局秩序。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Stripe」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：冷静克制的金融级动效 — 150–260ms 稳健减速、等宽数字连续滚动与绝对稳定的布局秩序。
- 时长阶梯：按压 80ms ｜ 微交互 150ms ｜ 浮层入场 220ms ｜ 面板 300ms ｜ 硬上限 360ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：克制方向微推（`scale(0.97)` 按压 + 悬停时右箭头轻移 `2–3px`）
  · 浮层/菜单弹出：3D 透视折页展开（`perspective(700px) rotateX(-9deg) translateY(-6px)` 展平，`220ms`）
  · 按钮态变：干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡）
  · 错误/拒绝反馈：极克制单次微震（`±3px`，`220ms`）配冷静红框提示
  · 通知/Toast：右侧边缘水平滑入（`translateX(18px) → 0`，`220ms` 稳健减速）
  · 折叠展开：从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 重点招牌原语：
  1. 等宽数字连续滚动（number-flow）：切换按月/按年或账单金额时，仅变化数位 300ms 垂直滚动，小数点与列宽纹丝不动
  2. 3D 透视折页弹窗（anchor-popover）：下拉卡片以 perspective(700px) rotateX(-9deg) 220ms 稳重展开
  3. 右滑金融确认通知与克制微震（toast-stack）：通知从右侧轻盈滑入，报错仅单次 ±3px 微震（220ms）
- 明确不要加动效（Do NOT Animate）：
  - 卡号/CVC/金额实时输入防抖延迟 — 键入响应必须 0ms 零延迟
  - 财务表格排序、筛选与翻页过渡 — 数据必须 0ms 瞬切以便扫读
  - 金额或错态做滑稽Q弹过冲 — 严禁 y2 > 1 的玩具弹性破坏金融信任感
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Stripe MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Claude</strong> — 沉静编辑感 AI 流式交互 — 220ms 墨水柔显输出、36px 不抢滚轮智能锁底与安静折叠的思考过程。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Claude」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：沉静编辑感 AI 流式交互 — 220ms 墨水柔显输出、36px 不抢滚轮智能锁底与安静折叠的思考过程。
- 时长阶梯：按压 80ms ｜ 微交互 160ms ｜ 浮层入场 220ms ｜ 面板 280ms ｜ 硬上限 360ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：平面色调按压高亮（轻度底色加深，几乎不做缩放变形）
  · 浮层/菜单弹出：编辑感墨水溶解（不做缩放——纯 `opacity 0→1` + `blur(3px→0)` 轻柔浮现）
  · 按钮态变：安静墨水淡化切换（`opacity` + `blur(2px→0)`，无上下位移）
  · 错误/拒绝反馈：不抖动——安静渐变切入行内重试态，零晃动干扰
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：内文从微糊渐清（`blur(3px→0)`）配 `grid-template-rows` + `inert`
- 重点招牌原语：
  1. 墨水柔显流式与 36px 智能锁底（ai-stream）：仅新到达文本块做 220ms 柔显，用户一旦上翻 >36px 立即脱锁绝不抢滚动条
  2. 安静思考块与自动收纳（accordion）：基于 grid-template-rows: 0fr→1fr（220ms）展开思考过程，开始作答时自动轻柔收起
  3. 编辑感零缩放溶解弹层（anchor-popover）：菜单以 opacity + blur(3px→0) 安静淡溶显现，报错仅静默淡入不抖动
- 明确不要加动效（Do NOT Animate）：
  - 生成过程中无脑 scrollTop = scrollHeight 跟用户抢滚动条 — 上翻阅读必须立刻让权
  - 每个 token 重写整段 innerHTML 或逐字弹簧跳跃 — 导致闪烁并破坏文字划选复制
  - AI 模板味霓虹紫蓝光环、彩虹呼吸边框或左侧历史会话切换动画（0ms 瞬切）
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Claude MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Family App</strong> — 设计工程界微交互天花板 — 流体高度托盘、零宽跳态变按钮与丝滑连续形变胶囊。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Family App」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：设计工程界微交互天花板 — 流体高度托盘、零宽跳态变按钮与丝滑连续形变胶囊。
- 时长阶梯：按压 80ms ｜ 微交互 160ms ｜ 浮层入场 240ms ｜ 面板 320ms ｜ 硬上限 380ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.32s、阻尼 0.86）
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：丝滑模糊形变浮出（`scale(0.92)` + `blur(5px→0)` 配高阻尼曲线）
  · 按钮态变：垂直微糊滚字切换（同格 Grid 内 `±0.7em` + `blur(2.5px)`，退快进稳）
  · 错误/拒绝反馈：极克制单次微震（`±3px`，`220ms`）配冷静红框提示
  · 通知/Toast：三层景深堆叠 Sonner 卡片（`scale 1 / 0.95 / 0.90`，悬停顺滑展开）
  · 折叠展开：内文从微糊渐清（`blur(3px→0)`）配 `grid-template-rows` + `inert`
- 重点招牌原语：
  1. 流体高度多步托盘（fluid-height）：首帧静默零展开，多步切换时外层容器沿 cubic-bezier(0.32, 0.72, 0, 1)（320ms）平滑自适应高度
  2. 垂直微糊滚字态变按钮（state-button）：退场 ±0.7em 160ms + 模糊 2px，入场 240ms，四态叠放同一 Grid 零宽跳
  3. 三层景深 Sonner 堆叠提示（toast-stack）：最多展示 3 层（scale 1/0.95/0.90），悬停平滑展开，支持高速滑扫关闭
- 明确不要加动效（Do NOT Animate）：
  - 首次挂载从 0px 展开高度 — 流体容器必须在首帧以自然高度静默出现
  - 切换按钮文案时过渡 button width — 严禁宽度抖动挤动邻近控件
  - 数字/PIN 快速输入时强加动画队列或对金额使用过度 Q 弹阻尼
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Family App MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>WeChat (微信)</strong> — 国民级移动端克制手感 — 1:1 跟手右滑返回、阻尼下拉刷新、利落底部菜单与小程序 60fps 零卡顿红线。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「WeChat (微信)」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：国民级移动端克制手感 — 1:1 跟手右滑返回、阻尼下拉刷新、利落底部菜单与小程序 60fps 零卡顿红线。
- 时长阶梯：按压 75ms ｜ 微交互 150ms ｜ 浮层入场 240ms ｜ 面板 300ms ｜ 硬上限 360ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.3s、阻尼 0.92、橡胶阻尼 c=0.55）
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：平面色调按压高亮（轻度底色加深，几乎不做缩放变形）
  · 浮层/菜单弹出：原生机械垂直下拉（不做缩放——临界阻尼 `translateY(-10px→0)` 干脆滑落）
  · 按钮态变：极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊）
  · 错误/拒绝反馈：不抖动——弹出居中暗色 HUD 轻提示胶囊（`scale(0.94)` 干脆淡入）
  · 通知/Toast：居中暗色半透 HUD 胶囊（`scale(0.94) → 1`，`160ms`，国民 App 经典模式）
  · 折叠展开：临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 重点招牌原语：
  1. 安全区底部 ActionSheet（bottom-sheet）：沿 translate3d(0,100%,0) 300ms 临界阻尼滑出，强制预留 env(safe-area-inset-bottom)
  2. 列表左滑快捷操作与 1:1 边缘右滑返回（swipe-action）：touch-action: pan-y 锁纵滑，松手按速度与 28% 阈值干脆落定
  3. 零缩放下拉菜单与居中 HUD 提示（tap-feedback）：下拉严格零缩放机械下落（220ms），报错弹居中暗色 HUD 不抖按钮
- 明确不要加动效（Do NOT Animate）：
  - 在 touchmove / pointermove 每帧高频调用 setData 或 setState — 严防小程序通信拥堵掉帧
  - 底部主 Tab（微信/通讯录/发现/我）切换动画 — 必须 0ms 瞬切
  - 移动端裸写 :hover 导致点按后灰色高亮粘滞不消，或忘记 env(safe-area-inset-bottom)
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · WeChat (微信) MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Xiaohongshu (小红书)</strong> — 图文内容优先的连续转场 — 瀑布流卡片无缝放大、干脆双击点赞爆裂、弹性图集翻页与跟手评论抽屉。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Xiaohongshu (小红书)」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：图文内容优先的连续转场 — 瀑布流卡片无缝放大、干脆双击点赞爆裂、弹性图集翻页与跟手评论抽屉。
- 时长阶梯：按压 75ms ｜ 微交互 150ms ｜ 浮层入场 240ms ｜ 面板 320ms ｜ 硬上限 380ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.3s、阻尼 0.76、橡胶阻尼 c=0.55）
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：俏皮立体弹跳落入（`scale(0.86) translateY(-10px) rotate(-1.5deg)` 带明显 Q 弹过冲）
  · 按钮态变：3D 键帽下沉 + 成功瞬间弹性上跳庆祝（`scale(1→1.06→1)`）
  · 错误/拒绝反馈：不抖动——弹出居中暗色 HUD 轻提示胶囊（`scale(0.94)` 干脆淡入）
  · 通知/Toast：居中暗色半透 HUD 胶囊（`scale(0.94) → 1`，`160ms`，国民 App 经典模式）
  · 折叠展开：从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 重点招牌原语：
  1. 瀑布流卡片到详情无缝转场（shared-element）：封面通过 View Transition 或 FLIP（320ms）连续放大，支持下拉手势缩回原卡片
  2. 0ms 乐观点赞微爆（heart-burst-tap）：点赞即刻 0.85→1.24→1（220ms）干脆微爆并同步更新等宽数字计数，绝不等接口返回
  3. 双曲阻尼图集翻页与双停靠评论抽屉（snap-sheet）：图集越界 c=0.55 回弹，评论抽屉 70%/92% 停靠 1:1 跟手下拉
- 明确不要加动效（Do NOT Animate）：
  - 无限瀑布流滚动卡片逐张交错淡入 — 严重拖慢快速刷图并制造闪烁
  - 等接口成功再高亮红心或先放占位图后图片撑高卡片（必须提前锁死 aspect-ratio）
  - 几十张可见卡片同时挂连续扫光动画，导致低端机发热掉帧
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Xiaohongshu (小红书) MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Vercel</strong> — 极简黑白开发者精密感 — 140–200ms 极细描边反馈、零弹跳部署状态与克制日志流。（<code>上限 300ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Vercel」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：极简黑白开发者精密感 — 140–200ms 极细描边反馈、零弹跳部署状态与克制日志流。
- 时长阶梯：按压 75ms ｜ 微交互 140ms ｜ 浮层入场 180ms ｜ 面板 240ms ｜ 硬上限 300ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）
  · 浮层/菜单弹出：极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲）
  · 按钮态变：原地干脆透明切换（`120ms`，不做上下滚字，零宽跳）
  · 错误/拒绝反馈：不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）
  · 通知/Toast：三层景深堆叠 Sonner 卡片（`scale 1 / 0.95 / 0.90`，悬停顺滑展开）
  · 折叠展开：利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 重点招牌原语：
  1. 零弹跳极简 Tab 指示器（tabs-direction）：指示胶囊 180ms 水平滑移，而面板内容坚持 0ms 瞬切零拖沓
  2. 三层景深 Sonner 堆叠提示（toast-stack）：前端主通知清晰在前、后两张缩微 0.95/0.90 潜伏，悬停平滑散开
  3. 零宽跳部署与复制态变按钮（state-button）：同格 Grid 叠放状态，140ms 退场 180ms 入场并锁定至少 400ms
- 明确不要加动效（Do NOT Animate）：
  - Tab 正文面板加滑动/淡入切页 — 仅动指示器，内容必须 0ms 瞬切
  - 构建日志流无脑锁死滚动条或筛选环境变量加列表重排动画（0ms 更新）
  - 彩色光斑背景、霓虹描边或弹簧过冲（破坏 Geist 黑白精密感）
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Vercel MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Raycast</strong> — 亚 160ms 启动器级极速手感 — 0ms 键盘聚焦、利落层级推入与专为效率狂人打磨的零滞后反馈。（<code>上限 240ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Raycast」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：亚 160ms 启动器级极速手感 — 0ms 键盘聚焦、利落层级推入与专为效率狂人打磨的零滞后反馈。
- 时长阶梯：按压 65ms ｜ 微交互 110ms ｜ 浮层入场 150ms ｜ 面板 200ms ｜ 硬上限 240ms
- 缓动曲线：入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 形变位移 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）
  · 浮层/菜单弹出：极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲）
  · 按钮态变：极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊）
  · 错误/拒绝反馈：不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 重点招牌原语：
  1. 亚 160ms 命令 HUD 与顶部 16vh 锚定（command-palette）：前缀优先 0ms 过滤结果，↑↓ 键选中状态零动画直接跳焦
  2. 右下角 ⌘K 触发角贴点菜单（anchor-popover）：从 scale(0.97) translateY(6px) 150ms 利落弹出，Esc 无条件还原焦点
  3. 底部状态条紧凑 HUD 轻提示（toast-stack）：在底部状态栏轻量替换 150ms 确认文本（已复制/已执行），绝不遮挡搜索结果
- 明确不要加动效（Do NOT Animate）：
  - ↑↓ 方向键切换选中行时做滑动高亮动画 — 必须 0ms 瞬时响应连按
  - 静止不动的鼠标指针意外触发 hover 抢走键盘当前高亮（需 pointermove 门槛）
  - 任何 >240ms 的慢速弹层或弹性 Q 弹过冲 — 在启动器场景会显得卡顿发黏
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Raycast MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Airbnb</strong> — 温润款待感交互 — 房源卡片连续展开、顺滑筛选抽屉与克制的图片优先节奏。（<code>上限 400ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Airbnb」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：温润款待感交互 — 房源卡片连续展开、顺滑筛选抽屉与克制的图片优先节奏。
- 时长阶梯：按压 85ms ｜ 微交互 160ms ｜ 浮层入场 250ms ｜ 面板 340ms ｜ 硬上限 400ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.34s、阻尼 0.84、橡胶阻尼 c=0.55）
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：毛玻璃弹簧弹出（从触发角 `scale(0.88)` + 毛玻璃背景带弹性过冲展开）
  · 按钮态变：干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡）
  · 错误/拒绝反馈：极克制单次微震（`±3px`，`220ms`）配冷静红框提示
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 重点招牌原语：
  1. 房源搜索栏与详情无缝延展（shared-element）：顶部紧凑搜索胶囊 280–320ms 平滑展开为日期/人数面板并精准交接焦点
  2. 地图/房源多停靠抽屉（snap-sheet）：支持 18%/55%/92% 三档停靠，拖拽阶段 1:1 零过渡跟手，松手按速度投影落定（340ms）
  3. 毛玻璃春意弹层与心愿单红心（anchor-popover）：筛选项以 spring-glass（backdrop-filter: blur(22px) + scale(0.91)）弹簧展开，收藏红心 0.88→1.15→1 轻弹
- 明确不要加动效（Do NOT Animate）：
  - 日历月份或房客人数加减键快速连点 — 计数必须 0ms 立即更新，绝不排队等动画
  - 搜索网格里的静态房源卡加夸张上浮跳跃 — 保持卡片沉稳以突出实景摄影
  - 底部抽屉回弹时阻塞地图平移或缩放 — 所有手势必须随时可打断
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Airbnb MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Spotify</strong> — 暗黑触感影音流 — 80ms 播放/收藏按压棘轮、迷你播放器无缝展开与零重排律动频谱。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Spotify」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：暗黑触感影音流 — 80ms 播放/收藏按压棘轮、迷你播放器无缝展开与零重排律动频谱。
- 时长阶梯：按压 80ms ｜ 微交互 150ms ｜ 浮层入场 220ms ｜ 面板 320ms ｜ 硬上限 380ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：原生机械垂直下拉（不做缩放——临界阻尼 `translateY(-10px→0)` 干脆滑落）
  · 按钮态变：原地干脆透明切换（`120ms`，不做上下滚字，零宽跳）
  · 错误/拒绝反馈：不抖动——安静渐变切入行内重试态，零晃动干扰
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 重点招牌原语：
  1. 触感播放棘轮按键（play-button-detent）：悬停 album 卡 150ms 抬起绿色播放圆钮，点击 80ms 按压到 scale(0.95) 回弹
  2. 零重排 scaleY 频谱（voice-wave）：仅通过 transform: scaleY()（transform-origin: bottom）驱动四根音柱，离屏或暂停自动静止
  3. 迷你播放器连续展开（shared-element）：320ms 临界阻尼延展为正在播放大卡，进度条拖拽 1:1 零延迟跟手
- 明确不要加动效（Do NOT Animate）：
  - 音轨进度条或音量滑块拖拽时加 CSS transition — 必须 transition: none 1:1 跟手
  - 用 height 属性驱动频谱跳动（每帧强制重排，必须用 transform: scaleY()）
  - 后台标签页或不可见区域继续空跑无限频谱动画消耗电量
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Spotify MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Notion</strong> — 安静克制的文档协作空间 — 150–200ms 轻柔浮现块控件、利落折叠大纲与零打扰写作体验。（<code>上限 300ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Notion」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：安静克制的文档协作空间 — 150–200ms 轻柔浮现块控件、利落折叠大纲与零打扰写作体验。
- 时长阶梯：按压 75ms ｜ 微交互 150ms ｜ 浮层入场 200ms ｜ 面板 240ms ｜ 硬上限 300ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：平面色调按压高亮（轻度底色加深，几乎不做缩放变形）
  · 浮层/菜单弹出：编辑感墨水溶解（不做缩放——纯 `opacity 0→1` + `blur(3px→0)` 轻柔浮现）
  · 按钮态变：极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊）
  · 错误/拒绝反馈：不抖动——安静渐变切入行内重试态，零晃动干扰
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 重点招牌原语：
  1. 折叠大纲与标注展开（accordion）：三角标 160ms 旋转 0deg→90deg，通过 grid-template-rows 0fr→1fr 无重排展开并附加 inert
  2. 零缩放墨水溶解弹层（anchor-popover）：从 translateY(-3px) + filter: blur(4px)→0 在 200ms 安静溶现，绝不弹跳缩放
  3. 无声块控件与 2px 拖拽线（drag-reorder）：块悬停/聚焦在 150ms 静默浮现 +/⋮⋮，拖拽放置提示线 0ms 瞬贴插槽
- 明确不要加动效（Do NOT Animate）：
  - 打字、光标移动或 Markdown 实时转换 — 必须保持 0ms 零延迟
  - 左侧大纲切换文档页面 — 必须 0ms 瞬切画布
  - 弹性过冲、报错摇晃按钮或装饰性渐变光斑 — 严格维持纸墨阅读专注感
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Notion MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Figma</strong> — 精密设计工具级空间响应 — 100–180ms 悬浮属性面板、热身提示组与 0ms 工具秒切手感。（<code>上限 280ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Figma」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：精密设计工具级空间响应 — 100–180ms 悬浮属性面板、热身提示组与 0ms 工具秒切手感。
- 时长阶梯：按压 65ms ｜ 微交互 120ms ｜ 浮层入场 170ms ｜ 面板 220ms ｜ 硬上限 280ms
- 缓动曲线：入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）
  · 浮层/菜单弹出：极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲）
  · 按钮态变：极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊）
  · 错误/拒绝反馈：不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）
  · 通知/Toast：居中暗色半透 HUD 胶囊（`scale(0.94) → 1`，`160ms`，国民 App 经典模式）
  · 折叠展开：利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 重点招牌原语：
  1. 工具栏热身 Tooltip 组（tooltip-group）：首个悬停静等 400ms 再出现（防扫过闪烁），热身期 300ms 内划过相邻工具 0ms 秒切
  2. 0ms 工具秒切与贴边检查器弹层（anchor-popover）：工具激活态 0ms 锁定，色彩/样式面板在触发旁 170ms 贴点弹出
  3. 数值条调节与折叠区块（accordion）：X/Y/W/H 数值拖拽 1:1 零过渡，右侧 Auto Layout 区块用 grid-template-rows 200ms 折叠
- 明确不要加动效（Do NOT Animate）：
  - 切换画布工具（V/F/R/T）或点击图层列表高亮加延迟动画 — 必须 0ms 立即生效
  - 每个工具栏图标各自设 300ms 延迟导致快速横扫时满屏气泡乱闪（必须共用热身状态）
  - 对数字滑块/取色器加弹性过冲 — 专业制图工具必须干脆可控
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Figma MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Shopify</strong> — 高转化电商触感 — 180–280ms 丝滑购物车抽屉、利落规格切换与零抖动等宽价格滚动。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Shopify」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 品牌动态气质：高转化电商触感 — 180–280ms 丝滑购物车抽屉、利落规格切换与零抖动等宽价格滚动。
- 时长阶梯：按压 80ms ｜ 微交互 150ms ｜ 浮层入场 220ms ｜ 面板 300ms ｜ 硬上限 360ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 专属物理行为机制（区别于其他品牌的核心特征）：
  · 按压反馈：克制方向微推（`scale(0.97)` 按压 + 悬停时右箭头轻移 `2–3px`）
  · 浮层/菜单弹出：3D 透视折页展开（`perspective(700px) rotateX(-9deg) translateY(-6px)` 展平，`220ms`）
  · 按钮态变：干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡）
  · 错误/拒绝反馈：极克制单次微震（`±3px`，`220ms`）配冷静红框提示
  · 通知/Toast：右侧边缘水平滑入（`translateX(18px) → 0`，`220ms` 稳健减速）
  · 折叠展开：临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 重点招牌原语：
  1. 零宽跳加购态变按钮（state-button）：同格 Grid 叠放加购/处理中/已加购/售罄四态，220ms 干净滑换，最少锁定 400ms
  2. 3D 透视折展浮层与侧滑购物车抽屉（bottom-sheet）：规格菜单从 perspective(640px) rotateX(-16deg) 折展，购物车抽屉沿 translate3d(100%,0,0) 300ms 滑出
  3. 等宽小计滚字（number-flow）：加减数量或优惠码变更时，仅变化数位 240ms 滚动，币种与小数点纹丝不动
- 明确不要加动效（Do NOT Animate）：
  - 加购动画播放期间锁死去结算（Checkout）按钮 — 结账入口任何时刻必须 0ms 可点
  - 商品网格做慢速 >400ms 整页延迟揭示 — 拖慢下单转化并隐藏商品
  - 商品图从原位置飞弧线丢进右上角购物车 — 既过时又拖慢连续选品
- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Shopify MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>
<!-- AUTOGEN:PROMPTS_ZH:END -->

---

## 项目级持久化接入（CLI 与静态体检）

如果想让团队仓库里的 AI Agent 长期遵守同一套动态规范：

```bash
# 1. 一行命令写入项目根目录 MOTION.md
npx github:Wangjian-damon/awesome-motion-md add linear
npx github:Wangjian-damon/awesome-motion-md add duolingo
npx github:Wangjian-damon/awesome-motion-md add wechat

# 或直接在终端打印零安装 AI 极速提示词
npx github:Wangjian-damon/awesome-motion-md prompt xiaohongshu --lang zh

# 2. 交付前用 MotionKit 18 条零依赖静态规则检查动效漂移
npx github:Wangjian-damon/motion-kit lint ./src
```

在 `AGENTS.md` / `CLAUDE.md` / Cursor 规则里加两行：

```markdown
构建或修改任何 UI 前，先读 `./DESIGN.md` 继承视觉 Token，
再读 `./MOTION.md` 严格遵守动态节奏、交互状态与 Do NOT Animate 克制清单。
```

---

## 由 MotionKit 引擎强力驱动

`awesome-motion-md` 是极简开放的品牌 `MOTION.md` 门面仓。需要更深度的跨平台物理规格与自动化门禁时，可无缝衔接底层引擎 **[MotionKit](https://github.com/Wangjian-damon/motion-kit)**：

- **73 张跨平台原子物理规格卡**（React / Vue / Tailwind / Taro 小程序 / SwiftUI / Flutter / 原生 Web）
- **18 条零依赖静态 UI & 动效审计器**（`motion-kit lint ./src --prompt` / `--sarif`）
- **一句话 UI 与动效编排台**（`motion-kit plan "<需求>" --from ./DESIGN.md`）
- **零依赖内置 MCP Server**（`claude mcp add motion-kit -- npx -y github:Wangjian-damon/motion-kit mcp`）

---

## 本地构建与校验

```bash
npm run check
```

欢迎阅读 **[CONTRIBUTING.md](./CONTRIBUTING.md)** 与 **[SPEC.md](./SPEC.md)** 提交更多标杆网站或 App。

---

## 协议与独立声明

基于 **[MIT License](./LICENSE)** 开源。

本仓库所有 `MOTION.md` 均为基于公开可观测界面与公开设计工程资料的独立动效分析，与所提及公司或品牌无任何隶属、赞助或背书关系。
