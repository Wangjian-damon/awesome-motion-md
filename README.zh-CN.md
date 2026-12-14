<p align="right"><a href="./README.md">English</a> · <strong>简体中文</strong></p>

# Awesome MOTION.md

[![License: MIT](https://img.shields.io/badge/License-MIT-141311.svg)](./LICENSE)
[![Spec v2.0](https://img.shields.io/badge/MOTION.md%20Spec-v2.0-c94718.svg)](./SPEC.md)
[![Open Standard](https://img.shields.io/badge/%E9%80%9A%E7%94%A8%E5%9F%BA%E5%87%86%E6%A0%87%E5%87%86-72%20%E9%A1%B9%E7%BB%84%E4%BB%B6%E4%B8%8E%E6%B5%81%E7%A8%8B-111111.svg)](./standard/MOTION.md)
[![8 大动效分类](https://img.shields.io/badge/8%20%E5%A4%A7%E5%8A%9F%E8%83%BD%E5%9F%9F-104%20%E9%A1%B9%E7%94%9F%E4%BA%A7%E7%BA%A7%E5%A5%91%E7%BA%A6-0f766e.svg)](#按动效功能分类8-大场景原语库)
[![25 Iconic Brands](https://img.shields.io/badge/25%20个标杆品牌-网站与国民%20App-15803d.svg)](#一键拷贝合集25-个知名网站消费品牌与国民级-app)
[![Zero Install Paste](https://img.shields.io/badge/零安装直出-一键复制给任意%20AI-c94718.svg)](#站内一键复制零安装-ai-极速指令)
[![Powered by MotionKit](https://img.shields.io/badge/底层引擎-MotionKit-5e6ad2.svg)](https://github.com/Wangjian-damon/motion-kit)

> **`DESIGN.md` 决定长什么样，`MOTION.md` 决定高级手感与交互行为。**
>
> 重磅升级 **[`MOTION.md` v2.0 通用开放标准](./standard/MOTION.md)**：完整枚举 **72 项通用组件与流转契约**（含 **27 项 Web + 移动端双轨表单与校验**：异步查重、Tag 双步退格、条件联动、脏数据保存条，以及 6 大标杆移动端原生表单模式——iOS 拉长开关、键盘顶置快捷栏与避让报错条、Stripe 折叠结账、美团展开步进器、三级半屏地区联动、Airbnb 聚焦卡片），覆盖 **8 大功能域（104 项细分契约）** × **25 个标杆品牌**。

**[在线 Standard v2.0 交互实验室 & 导出 PNG](https://wangjian-damon.github.io/awesome-motion-md/?lang=zh)** · **[通用标准 `standard/MOTION.md`](./standard/MOTION.md)** · **[表单交互台](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=forms-validation&lang=zh)** · **[4 格同屏对比](https://wangjian-damon.github.io/awesome-motion-md/?lang=zh#compare)** · **[`MOTION.md` v2.0 规范](./SPEC.md)** · **[`llms.txt`](./llms.txt)**

<p align="center">
  <a href="https://wangjian-damon.github.io/awesome-motion-md/?lang=zh#compare">
    <img src="./assets/compare-demo.gif" alt="4 格同屏动效物理对照：无 MOTION.md vs Linear vs Apple vs Duolingo" width="100%" />
  </a>
  <br />
  <em>同一个弹层、保存按钮与错态同时触发：<strong>无 MOTION.md 裸态</strong>（生硬缩放 + 按钮宽度乱跳）vs <strong>Linear</strong>（锐利零抖）vs <strong>Apple</strong>（毛玻璃 + 密码式横抖）vs <strong>Duolingo</strong>（3D 键帽 + 倾角摇晃）— <a href="https://wangjian-damon.github.io/awesome-motion-md/?lang=zh#compare">立即在线同屏试手感 →</a></em>
</p>

---

## 为什么只有 `DESIGN.md` 还不够？

以 Google Stitch 与 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 为代表的 `DESIGN.md` 解决了“静态视觉像谁”（颜色、字体、间距、圆角），但明确把**动效时长、`:hover`、加载态、手势物理与克制红线**划在范围之外。

结果就是：AI 拿着 `DESIGN.md` 生成的页面第一眼截图很像大厂，鼠标一移、按钮一点就暴露廉价感——`transition: all`、弹窗从 `scale(0)` 傻弹、提交按钮宽度乱跳、移动端粘滞 hover、AI 流式输出跟用户抢滚动条。

| 文件 | 谁来读 | 管什么 |
|---|---|---|
| `AGENTS.md` | Coding Agent | 项目怎么写（**Works**：架构、命令、测试、边界） |
| `DESIGN.md` | Design / UI Agent | 页面长什么样（**Looks**：色板、字体、间距、静态表面） |
| **`MOTION.md`** | **UI / Motion Agent** | 页面怎么动与什么手感（**Feels**：时长上限、缓动物理、交互状态矩阵、封顶原语与 `Do NOT Animate` 克制清单） |

本仓库每份 `MOTION.md` v2.0 都**与 `DESIGN.md` 严格正交**：绝不改动原有色板与字体，直接以 **[`standard/MOTION.md`](./standard/MOTION.md)** 为中立通用基线，补齐 **72 项全组件与流转契约** 及 **Web / 移动端 / 小程序 / 原生跨端物理规范**。

---

## 按动效功能分类（8 大场景原语库）

不再局限在保存按钮或错态抖动——针对**数据可视化图表生长**、**表单与验证码校验**、**Showcase 级 3D 倾角与毛玻璃材质**等高频研发痛点，按专业功能域拆出独立 `patterns/*/MOTION.md` 规范：

<!-- AUTOGEN:PATTERNS_ZH:START -->
| 动效功能分类 | 级别 | 时长上限 | 核心手感与原语 | 规范文档与交互台 |
|---|---|---:|---|---|
| **[数据可视化与图表 (Data Viz & Charts)](./patterns/data-viz/MOTION.md)** | `core` | `420ms` | 底线锚定的柱状生长、路径描边绘制、等宽数字连续滚动，以及零重排实时行情脉冲。 | [`MOTION.md`](./patterns/data-viz/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=data-viz&lang=zh) |
| **[表单与校验交互 (Forms & Validation)](./patterns/forms-validation/MOTION.md)** | `core` | `380ms` | 27 项 Web + 移动端双轨全链路表单标准 — 覆盖 21 项通用表单与流转 + 6 大标杆移动端原生表单模式（iOS 拉长开关、键盘顶置栏、Stripe 折叠结账、美团展开步进、三级半屏联动、Airbnb 聚焦卡片）与必做/必砍取舍。 | [`MOTION.md`](./patterns/forms-validation/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=forms-validation&lang=zh) |
| **[基础控件与交互反馈 (Controls & Feedback)](./patterns/controls-feedback/MOTION.md)** | `core` | `360ms` | 三档按压触感光谱、触发角锚定弹出菜单、三层景深堆叠通知、400ms→0ms 热身提示组与分级错态反馈。 | [`MOTION.md`](./patterns/controls-feedback/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=controls-feedback&lang=zh) |
| **[页面转场与空间布局 (Layout & Transitions)](./patterns/layout-transitions/MOTION.md)** | `core` | `400ms` | 背景景深缩退（Peek 视窗）、grid-template-rows 流体高度托盘、方向感 Tab 滑块与顶部 16vh 锚定指令面板。 | [`MOTION.md`](./patterns/layout-transitions/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=layout-transitions&lang=zh) |
| **[滚动编排与官网叙事 (Scroll & Editorial)](./patterns/scroll-editorial/MOTION.md)** | `core` | `440ms` | 仅触发一次的章节揭示（交错 <=45ms 封顶）、1:1 跟手滚动进度与克制吸顶描边抬升，零滚动劫持。 | [`MOTION.md`](./patterns/scroll-editorial/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=scroll-editorial&lang=zh) |
| **[手势物理与移动端 (Gestures & Mobile)](./patterns/gestures-mobile/MOTION.md)** | `core` | `420ms` | iOS 双曲橡胶阻尼越界（c=0.55）、1:1 跟手滑动操作、带速度投影的半屏抽屉与 pointercancel 必回弹规范。 | [`MOTION.md`](./patterns/gestures-mobile/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=gestures-mobile&lang=zh) |
| **[AI 与流式多模态 (AI & Multimodal)](./patterns/ai-multimodal/MOTION.md)** | `core` | `380ms` | 220ms 墨水柔显流式输出、36px 不抢滚轮智能锁底、自动收起思考块、三态语音球体与生成式 UI 渐清显影。 | [`MOTION.md`](./patterns/ai-multimodal/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=ai-multimodal&lang=zh) |
| **[3D 空间与光影材质 (3D Spatial & Glass)](./patterns/spatial-3d/MOTION.md)** | `showcase` | `440ms` | Showcase 展示级规范：阻尼 3D 指针倾角卡片、高光扫光层、双面 3D 机械翻转与毛玻璃光学折射（严禁用于日常表单列表）。 | [`MOTION.md`](./patterns/spatial-3d/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=spatial-3d&lang=zh) |
<!-- AUTOGEN:PATTERNS_ZH:END -->

---

## 一键拷贝合集（25 个知名网站、消费品牌与国民级 App）

<!-- AUTOGEN:COLLECTION_ZH:START -->
| 网站 / 品牌 / App | 分类 | 时长上限 | 档位 | 核心动态手感 | 文件与体验 |
|---|---|---:|---|---|---|
| **[Linear](./motion-md/linear/MOTION.md)** | Developer Tools & SaaS | `260ms` | `restrained` | 手术刀级键盘优先精密手感 — 120–180ms 零过冲过渡、列表瞬时切换与零冗余帧。 | [`MOTION.md`](./motion-md/linear/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=linear&lang=zh) · [DESIGN.md](https://getdesign.md/linear/design-md) |
| **[Duolingo](./motion-md/duolingo/MOTION.md)** | Consumer Apps & Gamified UX | `420ms` | `showcase` | 实体按键下沉感、多巴胺 Q 弹过冲奖励与永不阻塞连点的错题抖动反馈。 | [`MOTION.md`](./motion-md/duolingo/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=duolingo&lang=zh) · [DESIGN.md](https://getdesign.md/duolingo/design-md) |
| **[Apple](./motion-md/apple/MOTION.md)** | Consumer Tech & Native OS | `420ms` | `balanced` | 触感弹簧物理与速度连续性 — 随时可打断的手势、iOS 橡胶阻尼（c=0.55）与真实材质重量感。 | [`MOTION.md`](./motion-md/apple/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=apple&lang=zh) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[ChatGPT (OpenAI)](./motion-md/chatgpt/MOTION.md)** | AI & LLM Platforms | `380ms` | `balanced` | 对话式 AI 流畅交互 — 呼吸语音球体态变、沉稳 Canvas 分屏转场与不抢滚轮的流式生成。 | [`MOTION.md`](./motion-md/chatgpt/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=chatgpt&lang=zh) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[Claude](./motion-md/claude/MOTION.md)** | AI & LLM Platforms | `360ms` | `restrained` | 沉静编辑感 AI 流式交互 — 220ms 墨水柔显输出、36px 不抢滚轮智能锁底与安静折叠的思考过程。 | [`MOTION.md`](./motion-md/claude/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=claude&lang=zh) · [DESIGN.md](https://getdesign.md/claude/design-md) |
| **[Framer](./motion-md/framer/MOTION.md)** | Landing Pages & Scroll Craft | `420ms` | `showcase` | 旗舰官网滚动叙事 — 1:1 跟手滚动进度驱动、仅触发一次的克制章节揭示（交错 <=45ms）与弹簧落定。 | [`MOTION.md`](./motion-md/framer/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=framer&lang=zh) · [DESIGN.md](https://getdesign.md/framer/design-md) |
| **[Stripe](./motion-md/stripe/MOTION.md)** | Fintech & Payments | `360ms` | `balanced` | 冷静克制的金融级动效 — 150–260ms 稳健减速、等宽数字连续滚动与绝对稳定的布局秩序。 | [`MOTION.md`](./motion-md/stripe/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=stripe&lang=zh) · [DESIGN.md](https://getdesign.md/stripe/design-md) |
| **[Cursor](./motion-md/cursor/MOTION.md)** | AI Code Editors | `240ms` | `restrained` | 亚 120ms IDE 编程极速 — 零延迟 Tab 幽灵补全、干脆的行内 Diff 采纳/拒绝微闪与绝对稳定的代码区。 | [`MOTION.md`](./motion-md/cursor/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=cursor&lang=zh) · [DESIGN.md](https://getdesign.md/linear/design-md) |
| **[Perplexity](./motion-md/perplexity/MOTION.md)** | AI & Answer Engines | `300ms` | `restrained` | 溯源检索级明晰手感 — 清晰的阶段检索进度条、克制的引用角标弹卡与零闪烁流式综合作答。 | [`MOTION.md`](./motion-md/perplexity/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=perplexity&lang=zh) · [DESIGN.md](https://getdesign.md/perplexity/design-md) |
| **[v0 (Vercel AI)](./motion-md/v0/MOTION.md)** | AI UI Generators | `320ms` | `restrained` | 生成式 UI 揭幕手感 — 柔和去模糊显影画布、0ms 预览/代码秒切与 Sonner 堆叠通知。 | [`MOTION.md`](./motion-md/v0/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=v0&lang=zh) · [DESIGN.md](https://getdesign.md/vercel/design-md) |
| **[Arc Browser](./motion-md/arc/MOTION.md)** | Spatial Browsers & Workspace UI | `340ms` | `balanced` | 空间级浏览器纵深感 — Peek 预览弹出时父画布轻微后退 scale(0.95)、毛玻璃弹簧浮层与可折叠空间切换。 | [`MOTION.md`](./motion-md/arc/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=arc&lang=zh) · [DESIGN.md](https://getdesign.md/raycast/design-md) |
| **[Family App](./motion-md/family/MOTION.md)** | Consumer Apps & Micro-Interactions | `380ms` | `balanced` | 设计工程界微交互天花板 — 流体高度托盘、零宽跳态变按钮与丝滑连续形变胶囊。 | [`MOTION.md`](./motion-md/family/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=family&lang=zh) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[WeChat (微信)](./motion-md/wechat/MOTION.md)** | Super Apps & Mini Programs | `360ms` | `restrained` | 国民级移动端克制手感 — 1:1 跟手右滑返回、阻尼下拉刷新、利落底部菜单与小程序 60fps 零卡顿红线。 | [`MOTION.md`](./motion-md/wechat/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=wechat&lang=zh) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[Xiaohongshu (小红书)](./motion-md/xiaohongshu/MOTION.md)** | Social Discovery & Mobile Apps | `380ms` | `balanced` | 图文内容优先的连续转场 — 瀑布流卡片无缝放大、干脆双击点赞爆裂、弹性图集翻页与跟手评论抽屉。 | [`MOTION.md`](./motion-md/xiaohongshu/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=xiaohongshu&lang=zh) · [DESIGN.md](https://getdesign.md/pinterest/design-md) |
| **[TikTok (抖音)](./motion-md/tiktok/MOTION.md)** | Short Video & Gesture Feeds | `380ms` | `showcase` | 全屏短视频物理吸附流 — 1:1 跟手纵滑吸附翻页、多连击双击飘心与边缘橡胶回弹。 | [`MOTION.md`](./motion-md/tiktok/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=tiktok&lang=zh) · [DESIGN.md](https://getdesign.md/spotify/design-md) |
| **[Telegram](./motion-md/telegram/MOTION.md)** | Messaging & 120fps Mobile Apps | `300ms` | `balanced` | 120fps 即时通讯弹性 — 消息气泡上飞弹性落位、表情回应即时微爆与 1:1 右滑引用回复。 | [`MOTION.md`](./motion-md/telegram/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=telegram&lang=zh) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[Lark (飞书)](./motion-md/lark/MOTION.md)** | Enterprise Collaboration & Docs | `300ms` | `restrained` | 企业级多维协作效率 — 0ms 多维表/看板秒切、精准 2px 拖拽插槽线与克制的协同更新微闪。 | [`MOTION.md`](./motion-md/lark/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=lark&lang=zh) · [DESIGN.md](https://getdesign.md/notion/design-md) |
| **[Things 3](./motion-md/things/MOTION.md)** | Native Productivity Apps | `360ms` | `balanced` | 原生效率应用微交互典范 — 待办卡片行内优雅展开、清脆复选框回弹与顺滑拖拽排序手感。 | [`MOTION.md`](./motion-md/things/MOTION.md) · [在线试手感](https://wangjian-damon.github.io/awesome-motion-md/?brand=things&lang=zh) · [DESIGN.md](https://getdesign.md/apple/design-md) |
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
请按「Linear」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：手术刀级键盘优先精密手感 — 120–180ms 零过冲过渡、列表瞬时切换与零冗余帧。
- 时长阶梯：按压 70ms ｜ 微交互 120ms ｜ 浮层入场 160ms ｜ 面板 220ms ｜ 硬上限 260ms
- 缓动曲线：入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）
  · 浮层/菜单弹出：极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲）
  · 按钮态变：原地干脆透明切换（`120ms`，不做上下滚字，零宽跳）
  · 错误/拒绝反馈：不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟）
  · 滚动与视窗编排：不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏
  · 实时数据与列表反馈：表格排序、搜索过滤与行焦点 `0ms` 瞬时落定（禁止洗牌闪烁）
  · 手势与物理拖拽：桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 瞬亮 2px 焦点描边
  · 开关 / 复选 / 单选：开关/复选/单选：<=140ms 极速零过冲贴位
  · 下拉 / 日期选择：下拉/日期选择：桌面端触发角极速弹出，移动端转底部安全区抽屉
  · 滑块 / 步进器：滑块/步进器：0ms 轨道跟手 + 干脆步进按键棘轮反馈
  · 文件上传 / 拖拽区：文件上传：纯合成层 scaleX 进度推进（严禁 width 过渡重排）
  · 校验错误与提交反馈：表单校验：瞬时红框脉冲 + 行内提示，表单与按钮绝不左右摇晃
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：拖拽排序：卡片轻抬阴 + 0ms 精准 2px 目标插槽线（禁止逐帧重排相邻行）
  · 框选与块级手柄：画布框选：0ms 零延迟框选线框与即选即中锚点
  · 快捷键 HUD：快捷键 HUD：Cmd+K 顶部 16vh 锚定不上下跳动，结果列表 0ms 瞬筛
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：UIViewPropertyAnimator easeOut(0.16) / SwiftUI .snappy(duration: 0.16, extraBounce: 0)
  · Android (Jetpack Compose)：Compose tween(160, CubicBezierEasing(0.16f, 1f, 0.3f, 1f)), instant state swap
  · 小程序 (WXS / Skyline)：WXSS compositor transform/opacity <=160ms; 0ms tab & list triage; env(safe-area-inset-bottom)
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 指令面板（command-palette）：顶部 16vh 锚定防止过滤时输入框上下跳动，前缀筛选与 ↑↓ 焦点 0ms 瞬切
  2. 零宽跳态变按钮（state-button）：同格 Grid 叠放四态文案，120ms 原地透明直换，报错仅闪红边不摇晃
  3. 极速贴点菜单（anchor-popover）：transform-origin 对齐触发角，scale(0.98) 160ms 无模糊零过冲弹出
- 明确不要加动效（Do NOT Animate）：
  - 方向键或 J/K 列表行焦点移动 — 必须 0ms 瞬切，禁止滑动高亮条拖影
  - 实时搜索与筛选结果重排 — 必须 0ms 立即落定，不做 FLIP 洗牌延迟
  - 批量复选框、状态切换与优先级徽章 — 瞬切或 <=80ms 变色，严禁弹跳
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Linear MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Duolingo</strong> — 实体按键下沉感、多巴胺 Q 弹过冲奖励与永不阻塞连点的错题抖动反馈。（<code>上限 420ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Duolingo」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：实体按键下沉感、多巴胺 Q 弹过冲奖励与永不阻塞连点的错题抖动反馈。
- 时长阶梯：按压 75ms ｜ 微交互 150ms ｜ 浮层入场 240ms ｜ 面板 340ms ｜ 硬上限 420ms
- 缓动曲线：入场 cubic-bezier(0.34, 1.42, 0.64, 1) ｜ 形变位移 cubic-bezier(0.34, 1.32, 0.64, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.3s、阻尼 0.64）
- 基础控件与浮层机制：
  · 按压反馈：3D 实体按键物理下沉（`translateY(3px)` 压扁底部 4px 立体阴影，`75ms`）
  · 浮层/菜单弹出：俏皮立体弹跳落入（`scale(0.86) translateY(-10px) rotate(-1.5deg)` 带明显 Q 弹过冲）
  · 按钮态变：3D 键帽下沉 + 成功瞬间弹性上跳庆祝（`scale(1→1.06→1)`）
  · 错误/拒绝反馈：俏皮带倾角弹性晃动（`±7px` + `rotate(±2deg)`，`360ms`），不阻塞立刻重试
  · 通知/Toast：底部通栏强反馈横幅带弹性上弹（`translateY(14px)` 过冲升起）
  · 折叠展开：弹簧阻尼展开（`320ms` 轻微过冲 + 灵动箭头翻转）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：方向感水平/层叠推入转场（带方向语义与速度连续性）
  · 滚动与视窗编排：不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏
  · 实时数据与列表反馈：`0ms` 乐观计数与状态微爆（不等接口返回先行反馈）
  · 手势与物理拖拽：拖拽卡片轻微抬起阴影 + `0ms` 瞬贴 `2px` 目标插槽线
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 140ms 焦点边色平顺过渡
  · 开关 / 复选 / 单选：开关/复选/单选：实体按压下沉 + Q 弹过冲确认
  · 下拉 / 日期选择：下拉/日期选择：桌面端零缩放垂直展开，移动端原生底部菜单
  · 滑块 / 步进器：滑块/步进器：1:1 跟手拖拽 + 刻度磁吸微回弹落位
  · 文件上传 / 拖拽区：文件上传：0ms 乐观预展示附件卡片 + 合成层传输进度条
  · 校验错误与提交反馈：表单校验：轻量局部提示微震且不锁输入框，允许立刻修改重试
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：拖拽排序：物理拎起微放大 (1.03) + 软着陆回落归槽
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：快捷键提示：轻量化键帽标识配 0ms 模式瞬切
  · 3D 与材质边界：仅限官网 Hero / 纪念卡片微倾角（±10° 封顶）；严禁进入表格与表单
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：SwiftUI .spring(response: 0.30, dampingFraction: 0.64) + UIImpactFeedbackGenerator(.medium)
  · Android (Jetpack Compose)：Compose spring(dampingRatio = 0.64f, stiffness = 380f) + HapticFeedbackType.TextHandleMove
  · 小程序 (WXS / Skyline)：WXSS 3D key bottom-lip transform + wx.vibrateShort({type:\"medium\"}) on milestones; 0 touchmove setData
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 3D 实体按键（tactile-key-button）：搭配底部 4px 立体阴影与 :active 75ms translateY(3px) 下沉，真正像实体键帽按进界面
  2. 弹性连击与进度条（progress-spring-bar）：仅通过 transform: scaleX() + tabular-nums 驱动弹性过冲（340ms），零重排不阻塞连点
  3. 俏皮倾角错题晃动（mistake-shake）：答错触发 ±7px 与 ±2deg 弹性晃动（360ms），结束后立刻可点击重答
- 明确不要加动效（Do NOT Animate）：
  - 在奖励动画期间锁死「继续/下一题」按钮 — 必须随时允许 0ms 无摩擦连点跳过
  - 静止卡片或默认按钮持续空闲弹跳 — 能量仅用于用户触发的关键时刻
  - 填空输入延迟或从 scale(0) 弹窗 — 键入保持 0ms，弹层起步 >=0.86
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Duolingo MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Apple</strong> — 触感弹簧物理与速度连续性 — 随时可打断的手势、iOS 橡胶阻尼（c=0.55）与真实材质重量感。（<code>上限 420ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Apple」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：触感弹簧物理与速度连续性 — 随时可打断的手势、iOS 橡胶阻尼（c=0.55）与真实材质重量感。
- 时长阶梯：按压 90ms ｜ 微交互 180ms ｜ 浮层入场 280ms ｜ 面板 380ms ｜ 硬上限 420ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.34, 1.24, 0.64, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.35s、阻尼 0.78、橡胶阻尼 c=0.55）
- 基础控件与浮层机制：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：毛玻璃弹簧弹出（从触发角 `scale(0.88)` + 毛玻璃背景带弹性过冲展开）
  · 按钮态变：垂直微糊滚字切换（同格 Grid 内 `±0.7em` + `blur(2.5px)`，退快进稳）
  · 错误/拒绝反馈：经典 iOS 密码式三段高频阻尼横抖（`±9px → ±6px → ±3px`，`400ms`）
  · 通知/Toast：顶部居中灵动岛式落入（`translateY(-14px) scale(0.90)` 弹簧药丸下坠）
  · 折叠展开：弹簧阻尼展开（`320ms` 轻微过冲 + 灵动箭头翻转）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：浮层弹出时底层背景轻微景深缩退（`scale(0.94–0.95)`）突出层级纵深
  · 滚动与视窗编排：营销叙事滚动逐段揭示（`once-only` 仅触发一次，交错延迟 `<=45ms` 封顶）
  · 实时数据与列表反馈：`0ms` 乐观计数与状态微爆（不等接口返回先行反馈）
  · 手势与物理拖拽：iOS 双曲橡胶阻尼越界（`c=0.55`）+ 必绑 `pointercancel` 归位
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 140ms 焦点边色平顺过渡
  · 开关 / 复选 / 单选：开关/复选/单选：弹簧阻尼滑块 + 勾号描边弹入
  · 下拉 / 日期选择：下拉/日期选择：桌面端毛玻璃弹簧菜单，移动端转多停靠抽屉
  · 滑块 / 步进器：滑块/步进器：1:1 跟手拖拽 + 刻度磁吸微回弹落位
  · 文件上传 / 拖拽区：文件上传：0ms 乐观预展示附件卡片 + 合成层传输进度条
  · 校验错误与提交反馈：表单校验：普通字段平滑展开报错，仅 OTP/密码错码触发三段高频横抖
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：拖拽排序：物理拎起微放大 (1.03) + 软着陆回落归槽
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：快捷键提示：轻量化键帽标识配 0ms 模式瞬切
  · 3D 与材质边界：透底彩色图层上的静态磨砂玻璃与顶部高光发丝描边（减弱动效自动冻结）
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：SwiftUI .spring(response: 0.35, dampingFraction: 0.78) + UIScrollView c=0.55 + UISheetPresentationController
  · Android (Jetpack Compose)：Compose spring(dampingRatio = 0.78f) + predictive back & ModalBottomSheet edge-to-edge insets
  · 小程序 (WXS / Skyline)：WXSS cubic-bezier(0.22,1,0.36,1) + WXS c=0.55 rubber-band worklet + safe-area-inset-bottom
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 双曲橡胶阻尼越界（rubber-band）：边界内 1:1 零过渡跟手拖拽，越界套用 iOS 公式 (x*0.55*dim)/(dim+0.55*|x|) 并阻尼回弹
  2. 多停靠速度投影抽屉（snap-sheet）与 Liquid Glass：松手按速度投影落点，悬浮玻璃胶囊实时折射背后彩色图层
  3. 密码三段高频阻尼抖动与灵动岛提示（anchor-popover）：错态 ±9px→±6px→±3px（400ms），通知从顶部居中弹落
- 明确不要加动效（Do NOT Animate）：
  - 不可打断的全屏锁死过渡 — 绝不阻塞收起途中的手势抓取或点击切换
  - 线性或无渐近上界的伪回弹（x*0.5）— 破坏物理手感并在边界生硬撞停
  - 每帧动画修改 backdrop-filter 模糊半径或触屏裸写 :hover 粘滞高亮
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Apple MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>ChatGPT (OpenAI)</strong> — 对话式 AI 流畅交互 — 呼吸语音球体态变、沉稳 Canvas 分屏转场与不抢滚轮的流式生成。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「ChatGPT (OpenAI)」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：对话式 AI 流畅交互 — 呼吸语音球体态变、沉稳 Canvas 分屏转场与不抢滚轮的流式生成。
- 时长阶梯：按压 80ms ｜ 微交互 150ms ｜ 浮层入场 240ms ｜ 面板 320ms ｜ 硬上限 380ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：丝滑模糊形变浮出（`scale(0.92)` + `blur(5px→0)` 配高阻尼曲线）
  · 按钮态变：垂直微糊滚字切换（同格 Grid 内 `±0.7em` + `blur(2.5px)`，退快进稳）
  · 错误/拒绝反馈：不抖动——安静渐变切入行内重试态，零晃动干扰
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：内文从微糊渐清（`blur(3px→0)`）配 `grid-template-rows` + `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入）
  · 滚动与视窗编排：流式 `36px` 智能锁底 — 用户上翻超出 `36px` 立即让出滚动控制权
  · 实时数据与列表反馈：AI 生成态渐进清晰揭幕（`blur(4–8px)→0` + 透明淡入平滑网络抖动）
  · 手势与物理拖拽：桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 140ms 焦点边色平顺过渡
  · 开关 / 复选 / 单选：开关/复选/单选：弹簧阻尼滑块 + 勾号描边弹入
  · 下拉 / 日期选择：下拉/日期选择：桌面端轻折页展开，移动端转底部 ActionSheet
  · 滑块 / 步进器：滑块/步进器：1:1 跟手零延迟拖柄 + 等宽数字即时刷新
  · 文件上传 / 拖拽区：文件上传：拖入描边微亮 + 合成层 scaleX 平滑推进
  · 校验错误与提交反馈：表单校验：grid-template-rows (0fr→1fr) 零跳变行内报错，下方按钮零抖动
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：快捷键提示：轻量化键帽标识配 0ms 模式瞬切
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：UIKit/SwiftUI smooth 220ms fade chunks + UIImpactFeedbackGenerator(.light) on voice orb transitions
  · Android (Jetpack Compose)：Compose tween(220, FastOutSlowIn) + IME WindowInsets smooth composer lift
  · 小程序 (WXS / Skyline)：WXSS immutable rich-text append + fixed bottom composer with env(safe-area-inset-bottom)
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 语音球体三态呼吸（voice-orb）：仅通过 transform scale 与 opacity 在聆听/思考/说话间平滑过渡，绝不触碰宽高重排
  2. Canvas 分屏与编辑器滑入（shared-element）：280ms 水平分屏压缩对话栏，保持光标位置与上下文连续
  3. 36px 智能锁底流式输出（ai-stream）：上翻超过 36px 立即停止拉底并显示回底胶囊，弱动效下冻结语音球光晕
- 明确不要加动效（Do NOT Animate）：
  - 生成回复期间强制 scrollTop 到底部抢夺用户视线
  - 侧边栏历史对话切换或开启新对话加整页转场动画（必须 0ms 瞬切）
  - 普通消息列表或输入框套用紫蓝渐变霓虹流光边框
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · ChatGPT (OpenAI) MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Claude</strong> — 沉静编辑感 AI 流式交互 — 220ms 墨水柔显输出、36px 不抢滚轮智能锁底与安静折叠的思考过程。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Claude」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：沉静编辑感 AI 流式交互 — 220ms 墨水柔显输出、36px 不抢滚轮智能锁底与安静折叠的思考过程。
- 时长阶梯：按压 80ms ｜ 微交互 160ms ｜ 浮层入场 220ms ｜ 面板 280ms ｜ 硬上限 360ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：平面色调按压高亮（轻度底色加深，几乎不做缩放变形）
  · 浮层/菜单弹出：编辑感墨水溶解（不做缩放——纯 `opacity 0→1` + `blur(3px→0)` 轻柔浮现）
  · 按钮态变：安静墨水淡化切换（`opacity` + `blur(2px→0)`，无上下位移）
  · 错误/拒绝反馈：不抖动——安静渐变切入行内重试态，零晃动干扰
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：内文从微糊渐清（`blur(3px→0)`）配 `grid-template-rows` + `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入）
  · 滚动与视窗编排：流式 `36px` 智能锁底 — 用户上翻超出 `36px` 立即让出滚动控制权
  · 实时数据与列表反馈：AI 生成态渐进清晰揭幕（`blur(4–8px)→0` + 透明淡入平滑网络抖动）
  · 手势与物理拖拽：桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 140ms 焦点边色平顺过渡
  · 开关 / 复选 / 单选：开关/复选/单选：临界阻尼平滑滑切，零过冲晃动
  · 下拉 / 日期选择：下拉/日期选择：桌面端零缩放垂直展开，移动端原生底部菜单
  · 滑块 / 步进器：滑块/步进器：1:1 跟手零延迟拖柄 + 等宽数字即时刷新
  · 文件上传 / 拖拽区：文件上传：拖入描边微亮 + 合成层 scaleX 平滑推进
  · 校验错误与提交反馈：表单校验：grid-template-rows (0fr→1fr) 零跳变行内报错，下方按钮零抖动
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：块级编辑：静默写作优先，仅聚焦/悬停当前块时 150ms 柔显拖柄
  · 快捷键 HUD：快捷键提示：轻量化键帽标识配 0ms 模式瞬切
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：SwiftUI .easeOut(duration: 0.22) ink opacity + inert thinking disclosure; never hijack scroll
  · Android (Jetpack Compose)：Compose AnimatedVisibility (expandVertically 240ms) + LazyColumn scroll lock >=36dp
  · 小程序 (WXS / Skyline)：WXSS pure opacity 220ms chunk reveal + scroll-view lower-threshold respect
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 墨水柔显流式与 36px 智能锁底（ai-stream）：仅新到达文本块做 220ms 柔显，用户一旦上翻 >36px 立即脱锁绝不抢滚动条
  2. 安静思考块与自动收纳（accordion）：基于 grid-template-rows: 0fr→1fr（220ms）展开思考过程，开始作答时自动轻柔收起
  3. 编辑感零缩放溶解弹层（anchor-popover）：菜单以 opacity + blur(3px→0) 安静淡溶显现，报错仅静默淡入不抖动
- 明确不要加动效（Do NOT Animate）：
  - 生成过程中无脑 scrollTop = scrollHeight 跟用户抢滚动条 — 上翻阅读必须立刻让权
  - 每个 token 重写整段 innerHTML 或逐字弹簧跳跃 — 导致闪烁并破坏文字划选复制
  - AI 模板味霓虹紫蓝光环、彩虹呼吸边框或左侧历史会话切换动画（0ms 瞬切）
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Claude MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Framer</strong> — 旗舰官网滚动叙事 — 1:1 跟手滚动进度驱动、仅触发一次的克制章节揭示（交错 <=45ms）与弹簧落定。（<code>上限 420ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Framer」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：旗舰官网滚动叙事 — 1:1 跟手滚动进度驱动、仅触发一次的克制章节揭示（交错 <=45ms）与弹簧落定。
- 时长阶梯：按压 85ms ｜ 微交互 160ms ｜ 浮层入场 280ms ｜ 面板 380ms ｜ 硬上限 420ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：3D 透视折页展开（`perspective(700px) rotateX(-9deg) translateY(-6px)` 展平，`220ms`）
  · 按钮态变：干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡）
  · 错误/拒绝反馈：极克制单次微震（`±3px`，`220ms`）配冷静红框提示
  · 通知/Toast：右侧边缘水平滑入（`translateX(18px) → 0`，`220ms` 稳健减速）
  · 折叠展开：弹簧阻尼展开（`320ms` 轻微过冲 + 灵动箭头翻转）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入）
  · 滚动与视窗编排：营销叙事滚动逐段揭示（`once-only` 仅触发一次，交错延迟 `<=45ms` 封顶）
  · 实时数据与列表反馈：AI 生成态渐进清晰揭幕（`blur(4–8px)→0` + 透明淡入平滑网络抖动）
  · 手势与物理拖拽：桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 140ms 焦点边色平顺过渡
  · 开关 / 复选 / 单选：开关/复选/单选：弹簧阻尼滑块 + 勾号描边弹入
  · 下拉 / 日期选择：下拉/日期选择：桌面端轻折页展开，移动端转底部 ActionSheet
  · 滑块 / 步进器：滑块/步进器：1:1 跟手拖拽 + 刻度磁吸微回弹落位
  · 文件上传 / 拖拽区：文件上传：拖入描边微亮 + 合成层 scaleX 平滑推进
  · 校验错误与提交反馈：表单校验：grid-template-rows (0fr→1fr) 零跳变行内报错，下方按钮零抖动
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：拖拽排序：物理拎起微放大 (1.03) + 软着陆回落归槽
  · 框选与块级手柄：画布框选：0ms 零延迟框选线框与即选即中锚点
  · 快捷键 HUD：快捷键提示：轻量化键帽标识配 0ms 模式瞬切
  · 3D 与材质边界：限定落地页视觉焦点使用 3D 倾角/翻转，prefers-reduced-motion 下彻底展平
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：CADisplayLink / SwiftUI visualEffect scroll scrub + .spring(0.38, damping: 0.76)
  · Android (Jetpack Compose)：Compose graphicsLayer 1:1 scroll offset + once-only LaunchedEffect reveals
  · 小程序 (WXS / Skyline)：WXSS intersection-observer once-only reveal (<=45ms stagger) + disabled 3D tilt on low-end devices
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 滚动叙事仅揭示一次（scroll-narrative）：区块入场 translateY(18px)→0 + opacity（<=45ms 交错封顶），回滚绝不反复重放闪烁
  2. 1:1 跟手视差与进度轨道（scroll-scrub）：仅驱动 compositor transform / scaleX()，零 scroll-top/height 重排
  3. 3D 透视导航与弹簧 CTA（perspective-fold）：顶部下拉卡 perspective(700px) rotateX(-12deg) 优雅展开，主按钮带克制阻尼回弹
- 明确不要加动效（Do NOT Animate）：
  - 给正文段落或全站卡片加夸张 >45ms 级联延迟（导致快速下滑满屏空白卡顿）
  - 页面往回滚动时反复消失重播入场动画（once-only 铁律）
  - 滚动监听回调里直接修改 top / height / blur-radius 导致滚屏掉帧
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Framer MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Stripe</strong> — 冷静克制的金融级动效 — 150–260ms 稳健减速、等宽数字连续滚动与绝对稳定的布局秩序。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Stripe」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：冷静克制的金融级动效 — 150–260ms 稳健减速、等宽数字连续滚动与绝对稳定的布局秩序。
- 时长阶梯：按压 80ms ｜ 微交互 150ms ｜ 浮层入场 220ms ｜ 面板 300ms ｜ 硬上限 360ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：克制方向微推（`scale(0.97)` 按压 + 悬停时右箭头轻移 `2–3px`）
  · 浮层/菜单弹出：3D 透视折页展开（`perspective(700px) rotateX(-9deg) translateY(-6px)` 展平，`220ms`）
  · 按钮态变：干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡）
  · 错误/拒绝反馈：极克制单次微震（`±3px`，`220ms`）配冷静红框提示
  · 通知/Toast：右侧边缘水平滑入（`translateX(18px) → 0`，`220ms` 稳健减速）
  · 折叠展开：从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入）
  · 滚动与视窗编排：吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排）
  · 实时数据与列表反馈：等宽单数位垂直滚动（`240–300ms`），小数点与列宽全程纹丝不动
  · 手势与物理拖拽：桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 输入 + 合成层浮动标签平滑上移微缩
  · 开关 / 复选 / 单选：开关/复选/单选：临界阻尼平滑滑切，零过冲晃动
  · 下拉 / 日期选择：下拉/日期选择：桌面端轻折页展开，移动端转底部 ActionSheet
  · 滑块 / 步进器：滑块/步进器：1:1 跟手零延迟拖柄 + 等宽数字即时刷新
  · 文件上传 / 拖拽区：文件上传：纯合成层 scaleX 进度推进（严禁 width 过渡重排）
  · 校验错误与提交反馈：表单校验：grid-template-rows (0fr→1fr) 零跳变行内报错，下方按钮零抖动
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：快捷键提示：轻量化键帽标识配 0ms 模式瞬切
  · 3D 与材质边界：仅限官网 Hero / 纪念卡片微倾角（±10° 封顶）；严禁进入表格与表单
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：Stripe iOS PaymentSheet: cubic-bezier(0.22,1,0.36,1), 0px jump grid validation, tabular numbers
  · Android (Jetpack Compose)：PaymentSheet BottomSheet + Compose animateIntAsState tabular totals; crisp 220ms error reveal
  · 小程序 (WXS / Skyline)：WeChat Pay sheet restraint: 0ms card input, grid-template-rows errors, env(safe-area-inset-bottom)
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 等宽数字连续滚动（number-flow）：切换按月/按年或账单金额时，仅变化数位 300ms 垂直滚动，小数点与列宽纹丝不动
  2. 3D 透视折页弹窗（anchor-popover）：下拉卡片以 perspective(700px) rotateX(-9deg) 220ms 稳重展开
  3. 右滑金融确认通知与克制微震（toast-stack）：通知从右侧轻盈滑入，报错仅单次 ±3px 微震（220ms）
- 明确不要加动效（Do NOT Animate）：
  - 卡号/CVC/金额实时输入防抖延迟 — 键入响应必须 0ms 零延迟
  - 财务表格排序、筛选与翻页过渡 — 数据必须 0ms 瞬切以便扫读
  - 金额或错态做滑稽Q弹过冲 — 严禁 y2 > 1 的玩具弹性破坏金融信任感
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Stripe MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Cursor</strong> — 亚 120ms IDE 编程极速 — 零延迟 Tab 幽灵补全、干脆的行内 Diff 采纳/拒绝微闪与绝对稳定的代码区。（<code>上限 240ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Cursor」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：亚 120ms IDE 编程极速 — 零延迟 Tab 幽灵补全、干脆的行内 Diff 采纳/拒绝微闪与绝对稳定的代码区。
- 时长阶梯：按压 60ms ｜ 微交互 100ms ｜ 浮层入场 140ms ｜ 面板 190ms ｜ 硬上限 240ms
- 缓动曲线：入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 形变位移 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）
  · 浮层/菜单弹出：极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲）
  · 按钮态变：极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊）
  · 错误/拒绝反馈：不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟）
  · 滚动与视窗编排：不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏
  · 实时数据与列表反馈：实时单元格 / 行内 Diff 轻柔背景闪烁（`180–360ms` 语义提示，零重排）
  · 手势与物理拖拽：桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 瞬亮 2px 焦点描边
  · 开关 / 复选 / 单选：开关/复选/单选：<=140ms 极速零过冲贴位
  · 下拉 / 日期选择：下拉/日期选择：桌面端触发角极速弹出，移动端转底部安全区抽屉
  · 滑块 / 步进器：滑块/步进器：0ms 轨道跟手 + 干脆步进按键棘轮反馈
  · 文件上传 / 拖拽区：文件上传：纯合成层 scaleX 进度推进（严禁 width 过渡重排）
  · 校验错误与提交反馈：表单校验：瞬时红框脉冲 + 行内提示，表单与按钮绝不左右摇晃
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：拖拽排序：卡片轻抬阴 + 0ms 精准 2px 目标插槽线（禁止逐帧重排相邻行）
  · 框选与块级手柄：画布框选：0ms 零延迟框选线框与即选即中锚点
  · 快捷键 HUD：快捷键 HUD：Cmd+K 顶部 16vh 锚定不上下跳动，结果列表 0ms 瞬筛
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：N/A (Desktop IDE focus) — iPad keyboard shortcut HUD follows 120ms ease-out snap
  · Android (Jetpack Compose)：N/A (Desktop IDE focus) — tablet parity follows 0ms diff/autocomplete visibility
  · 小程序 (WXS / Skyline)：Desktop/Web IDE pattern only: 0ms ghost code inline, 240ms semantic green/red line flash
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. Tab 幽灵补全与 0ms 代码安定（diff-highlight）：内联补全零位移直接就位，按 Tab 即刻实体化，绝不挤动行号与滚动位置
  2. 行内 Diff 采纳/拒绝微闪（state-button）：⌘Y 采纳闪一瞬克制绿晕、⌘N 拒绝利落退场（180ms 淡出），报错仅红边提示绝不晃代码框
  3. 极速 Composer 浮层（command-palette）：顶部锚定不上下跳动，@ 文件引用补全前缀过滤 0ms 响应
- 明确不要加动效（Do NOT Animate）：
  - 代码编辑器打字、光标移动或自动缩进加任何延迟动画（必须 0ms）
  - 行内 Diff 采纳时做 Q 弹过冲或让代码行号上下弹跳（必须纹丝不动）
  - Composer 对话框或斜杠命令菜单加慢速模糊展开拖慢敲代码节奏
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Cursor MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Perplexity</strong> — 溯源检索级明晰手感 — 清晰的阶段检索进度条、克制的引用角标弹卡与零闪烁流式综合作答。（<code>上限 300ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Perplexity」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：溯源检索级明晰手感 — 清晰的阶段检索进度条、克制的引用角标弹卡与零闪烁流式综合作答。
- 时长阶梯：按压 70ms ｜ 微交互 130ms ｜ 浮层入场 170ms ｜ 面板 240ms ｜ 硬上限 300ms
- 缓动曲线：入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）
  · 浮层/菜单弹出：极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲）
  · 按钮态变：原地干脆透明切换（`120ms`，不做上下滚字，零宽跳）
  · 错误/拒绝反馈：不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入）
  · 滚动与视窗编排：流式 `36px` 智能锁底 — 用户上翻超出 `36px` 立即让出滚动控制权
  · 实时数据与列表反馈：等宽单数位垂直滚动（`240–300ms`），小数点与列宽全程纹丝不动
  · 手势与物理拖拽：桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 瞬亮 2px 焦点描边
  · 开关 / 复选 / 单选：开关/复选/单选：<=140ms 极速零过冲贴位
  · 下拉 / 日期选择：下拉/日期选择：桌面端触发角极速弹出，移动端转底部安全区抽屉
  · 滑块 / 步进器：滑块/步进器：1:1 跟手零延迟拖柄 + 等宽数字即时刷新
  · 文件上传 / 拖拽区：文件上传：拖入描边微亮 + 合成层 scaleX 平滑推进
  · 校验错误与提交反馈：表单校验：瞬时红框脉冲 + 行内提示，表单与按钮绝不左右摇晃
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：快捷键提示：轻量化键帽标识配 0ms 模式瞬切
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：SwiftUI smooth 220ms citation card push + stage progress bar scaleX + interactive pop
  · Android (Jetpack Compose)：Compose HorizontalPager + 200ms source sheet reveal with instant focus management
  · 小程序 (WXS / Skyline)：WXSS stage checklist + instant citation pill drawer above env(safe-area-inset-bottom)
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 多阶段检索管线胶囊（dynamic-pill）：从检索→精读来源→综合中顺滑推进阶段文案，最少停留 >=400ms 避免闪烁
  2. 行内引用角标与悬停源卡（anchor-popover）：点击/聚焦 [1][2] 即刻在触发旁 170ms 贴点展开来源摘要，绝不抖动正文
  3. 等宽来源计数与瞬时来源过滤（number-flow）：引用总数用 tabular-nums 滚动递增，点按过滤来源 0ms 响应
- 明确不要加动效（Do NOT Animate）：
  - 每收到一个字就重排来源卡片网格，导致引用数字跳动打断阅读
  - 引用悬浮卡从 scale(0) 弹出或未包在 @media (hover: hover) 导致手机粘滞
  - 综合回答开始后仍强制锁底拉扯已上翻核对来源的读者
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Perplexity MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>v0 (Vercel AI)</strong> — 生成式 UI 揭幕手感 — 柔和去模糊显影画布、0ms 预览/代码秒切与 Sonner 堆叠通知。（<code>上限 320ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「v0 (Vercel AI)」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：生成式 UI 揭幕手感 — 柔和去模糊显影画布、0ms 预览/代码秒切与 Sonner 堆叠通知。
- 时长阶梯：按压 75ms ｜ 微交互 140ms ｜ 浮层入场 220ms ｜ 面板 260ms ｜ 硬上限 320ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）
  · 浮层/菜单弹出：丝滑模糊形变浮出（`scale(0.92)` + `blur(5px→0)` 配高阻尼曲线）
  · 按钮态变：原地干脆透明切换（`120ms`，不做上下滚字，零宽跳）
  · 错误/拒绝反馈：不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）
  · 通知/Toast：三层景深堆叠 Sonner 卡片（`scale 1 / 0.95 / 0.90`，悬停顺滑展开）
  · 折叠展开：内文从微糊渐清（`blur(3px→0)`）配 `grid-template-rows` + `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入）
  · 滚动与视窗编排：流式 `36px` 智能锁底 — 用户上翻超出 `36px` 立即让出滚动控制权
  · 实时数据与列表反馈：AI 生成态渐进清晰揭幕（`blur(4–8px)→0` + 透明淡入平滑网络抖动）
  · 手势与物理拖拽：桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 140ms 焦点边色平顺过渡
  · 开关 / 复选 / 单选：开关/复选/单选：<=140ms 极速零过冲贴位
  · 下拉 / 日期选择：下拉/日期选择：桌面端触发角极速弹出，移动端转底部安全区抽屉
  · 滑块 / 步进器：滑块/步进器：0ms 轨道跟手 + 干脆步进按键棘轮反馈
  · 文件上传 / 拖拽区：文件上传：拖入描边微亮 + 合成层 scaleX 平滑推进
  · 校验错误与提交反馈：表单校验：grid-template-rows (0fr→1fr) 零跳变行内报错，下方按钮零抖动
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：画布框选：0ms 零延迟框选线框与即选即中锚点
  · 快捷键 HUD：快捷键 HUD：Cmd+K 顶部 16vh 锚定不上下跳动，结果列表 0ms 瞬筛
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：Mobile companion preview: blur-to-sharp fade + 0ms Code/Preview switch + Bottom ActionSheet
  · Android (Jetpack Compose)：Compose tween(260) generative preview crossfade + instant tab switch + safe edge insets
  · 小程序 (WXS / Skyline)：WebView component preview with 0ms code toggle + <=3 stacked Sonner toast limit
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 生成画布去模糊揭幕（blur-to-sharp）：AI 组件就绪瞬间由 blur(8px) scale(0.985) 在 240ms 凝实清晰，绝不从 scale(0) 炸出
  2. Preview / Code 双视图 0ms 秒切（tabs-direction）：顶部胶囊 180ms 滑移，右侧画布与源码面板 0ms 瞬切零白屏
  3. 三层景深 Sonner 与视口宽度切换（toast-stack）：Desktop/Mobile 视图克制过渡，最多堆叠 3 张 Sonner 提示
- 明确不要加动效（Do NOT Animate）：
  - 每次点击 Preview / Code 都重播卡片整块出场动画
  - 长代码或预览容器使用 transition: all 导致拖拉窗口卡顿
  - 生成期间禁止用户在右侧查看或复制已生成源码（锁死滚轮）
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · v0 (Vercel AI) MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Arc Browser</strong> — 空间级浏览器纵深感 — Peek 预览弹出时父画布轻微后退 scale(0.95)、毛玻璃弹簧浮层与可折叠空间切换。（<code>上限 340ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Arc Browser」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：空间级浏览器纵深感 — Peek 预览弹出时父画布轻微后退 scale(0.95)、毛玻璃弹簧浮层与可折叠空间切换。
- 时长阶梯：按压 80ms ｜ 微交互 150ms ｜ 浮层入场 240ms ｜ 面板 320ms ｜ 硬上限 340ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：毛玻璃弹簧弹出（从触发角 `scale(0.88)` + 毛玻璃背景带弹性过冲展开）
  · 按钮态变：垂直微糊滚字切换（同格 Grid 内 `±0.7em` + `blur(2.5px)`，退快进稳）
  · 错误/拒绝反馈：极克制单次微震（`±3px`，`220ms`）配冷静红框提示
  · 通知/Toast：顶部居中灵动岛式落入（`translateY(-14px) scale(0.90)` 弹簧药丸下坠）
  · 折叠展开：从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：浮层弹出时底层背景轻微景深缩退（`scale(0.94–0.95)`）突出层级纵深
  · 滚动与视窗编排：吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排）
  · 实时数据与列表反馈：实时单元格 / 行内 Diff 轻柔背景闪烁（`180–360ms` 语义提示，零重排）
  · 手势与物理拖拽：`1:1` 跟手横滑/边缘返回（`touch-action: pan-y` 锁纵滑，超过 28% 或快速轻弹提交）
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 140ms 焦点边色平顺过渡
  · 开关 / 复选 / 单选：开关/复选/单选：弹簧阻尼滑块 + 勾号描边弹入
  · 下拉 / 日期选择：下拉/日期选择：桌面端毛玻璃弹簧菜单，移动端转多停靠抽屉
  · 滑块 / 步进器：滑块/步进器：1:1 跟手拖拽 + 刻度磁吸微回弹落位
  · 文件上传 / 拖拽区：文件上传：0ms 乐观预展示附件卡片 + 合成层传输进度条
  · 校验错误与提交反馈：表单校验：grid-template-rows (0fr→1fr) 零跳变行内报错，下方按钮零抖动
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：拖拽排序：物理拎起微放大 (1.03) + 软着陆回落归槽
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：快捷键 HUD：Cmd+K 顶部 16vh 锚定不上下跳动，结果列表 0ms 瞬筛
  · 3D 与材质边界：透底彩色图层上的静态磨砂玻璃与顶部高光发丝描边（减弱动效自动冻结）
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：Arc Search Mobile: modal-scale-down scale(0.95) parent Peek + spring-glass pill + swipe-edge navigation
  · Android (Jetpack Compose)：Compose graphicsLayer scale(0.95) backdrop depth + predictive back gesture continuity
  · 小程序 (WXS / Skyline)：WXSS Peek card scale(0.95) parent depth wrapper + 0ms top-16vh space filter switcher
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 空间 Peek 景深预览（shared-element）：弹出框升起同时，底层主画布丝滑后退至 scale(0.95) 营造清晰前后景深（320ms）
  2. 毛玻璃春意指令与右键菜单（anchor-popover）：static backdrop-filter(20px) + scale(0.90) 弹簧弹出，不每帧改模糊半径
  3. 多空间横向切换与边缘滑移（tabs-direction）：工作空间指示带轻快滑过（260ms），侧边栏收纳零重排
- 明确不要加动效（Do NOT Animate）：
  - 每帧动态过渡 backdrop-filter blur(0→20px) 数值（GPU 极大开销，必须固定模糊半径只动透明与缩放）
  - 关闭 Peek 预览后不把键盘焦点还给触发的链接/卡片
  - 在高频网页标签栏里加多余弹性晃动拖慢切标签速度
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Arc Browser MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Family App</strong> — 设计工程界微交互天花板 — 流体高度托盘、零宽跳态变按钮与丝滑连续形变胶囊。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Family App」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：设计工程界微交互天花板 — 流体高度托盘、零宽跳态变按钮与丝滑连续形变胶囊。
- 时长阶梯：按压 80ms ｜ 微交互 160ms ｜ 浮层入场 240ms ｜ 面板 320ms ｜ 硬上限 380ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.32s、阻尼 0.86）
- 基础控件与浮层机制：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：丝滑模糊形变浮出（`scale(0.92)` + `blur(5px→0)` 配高阻尼曲线）
  · 按钮态变：垂直微糊滚字切换（同格 Grid 内 `±0.7em` + `blur(2.5px)`，退快进稳）
  · 错误/拒绝反馈：极克制单次微震（`±3px`，`220ms`）配冷静红框提示
  · 通知/Toast：三层景深堆叠 Sonner 卡片（`scale 1 / 0.95 / 0.90`，悬停顺滑展开）
  · 折叠展开：内文从微糊渐清（`blur(3px→0)`）配 `grid-template-rows` + `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：方向感水平/层叠推入转场（带方向语义与速度连续性）
  · 滚动与视窗编排：流式 `36px` 智能锁底 — 用户上翻超出 `36px` 立即让出滚动控制权
  · 实时数据与列表反馈：等宽单数位垂直滚动（`240–300ms`），小数点与列宽全程纹丝不动
  · 手势与物理拖拽：带速度投影的多停靠半屏抽屉（`pos + v * 140ms`）配 `inert` 焦点隔离
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 140ms 焦点边色平顺过渡
  · 开关 / 复选 / 单选：开关/复选/单选：弹簧阻尼滑块 + 勾号描边弹入
  · 下拉 / 日期选择：下拉/日期选择：桌面端毛玻璃弹簧菜单，移动端转多停靠抽屉
  · 滑块 / 步进器：滑块/步进器：1:1 跟手拖拽 + 刻度磁吸微回弹落位
  · 文件上传 / 拖拽区：文件上传：0ms 乐观预展示附件卡片 + 合成层传输进度条
  · 校验错误与提交反馈：表单校验：grid-template-rows (0fr→1fr) 零跳变行内报错，下方按钮零抖动
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：仅常规焦点与键盘支持，不设全局热键悬浮层
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：Family iOS benchmark: fluid-height UIViewPropertyAnimator tray + numeric blur roll + haptic micro-ticks
  · Android (Jetpack Compose)：Compose animateContentSize(spring(0.85f)) tray + zero-shift AnimatedContent state buttons
  · 小程序 (WXS / Skyline)：WXSS grid-template-rows fluid tray + stacked <=3 notification layer + safe-area bottom tray
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 流体高度多步托盘（fluid-height）：首帧静默零展开，多步切换时外层容器沿 cubic-bezier(0.32, 0.72, 0, 1)（320ms）平滑自适应高度
  2. 垂直微糊滚字态变按钮（state-button）：退场 ±0.7em 160ms + 模糊 2px，入场 240ms，四态叠放同一 Grid 零宽跳
  3. 三层景深 Sonner 堆叠提示（toast-stack）：最多展示 3 层（scale 1/0.95/0.90），悬停平滑展开，支持高速滑扫关闭
- 明确不要加动效（Do NOT Animate）：
  - 首次挂载从 0px 展开高度 — 流体容器必须在首帧以自然高度静默出现
  - 切换按钮文案时过渡 button width — 严禁宽度抖动挤动邻近控件
  - 数字/PIN 快速输入时强加动画队列或对金额使用过度 Q 弹阻尼
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Family App MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>WeChat (微信)</strong> — 国民级移动端克制手感 — 1:1 跟手右滑返回、阻尼下拉刷新、利落底部菜单与小程序 60fps 零卡顿红线。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「WeChat (微信)」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：国民级移动端克制手感 — 1:1 跟手右滑返回、阻尼下拉刷新、利落底部菜单与小程序 60fps 零卡顿红线。
- 时长阶梯：按压 75ms ｜ 微交互 150ms ｜ 浮层入场 240ms ｜ 面板 300ms ｜ 硬上限 360ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.3s、阻尼 0.92、橡胶阻尼 c=0.55）
- 基础控件与浮层机制：
  · 按压反馈：平面色调按压高亮（轻度底色加深，几乎不做缩放变形）
  · 浮层/菜单弹出：原生机械垂直下拉（不做缩放——临界阻尼 `translateY(-10px→0)` 干脆滑落）
  · 按钮态变：极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊）
  · 错误/拒绝反馈：不抖动——弹出居中暗色 HUD 轻提示胶囊（`scale(0.94)` 干脆淡入）
  · 通知/Toast：居中暗色半透 HUD 胶囊（`scale(0.94) → 1`，`160ms`，国民 App 经典模式）
  · 折叠展开：临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：方向感水平/层叠推入转场（带方向语义与速度连续性）
  · 滚动与视窗编排：全屏/画廊阻尼吸附翻页（拖拽 `1:1` 跟手，松手按速度干净落页）
  · 实时数据与列表反馈：`0ms` 乐观计数与状态微爆（不等接口返回先行反馈）
  · 手势与物理拖拽：`1:1` 跟手横滑/边缘返回（`touch-action: pan-y` 锁纵滑，超过 28% 或快速轻弹提交）
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 输入 + 柔和底色高亮与底部细线聚焦
  · 开关 / 复选 / 单选：开关/复选/单选：临界阻尼平滑滑切，零过冲晃动
  · 下拉 / 日期选择：下拉/日期选择：桌面端零缩放垂直展开，移动端原生底部菜单
  · 滑块 / 步进器：滑块/步进器：0ms 轨道跟手 + 干脆步进按键棘轮反馈
  · 文件上传 / 拖拽区：文件上传：纯合成层 scaleX 进度推进（严禁 width 过渡重排）
  · 校验错误与提交反馈：表单校验：居中暗色 HUD 轻提示 + 焦点直达出错项，控件本身不抖
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：仅常规焦点与键盘支持，不设全局热键悬浮层
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：UIKit native navigation push (300ms critical-damp) + UIAlertController ActionSheet + edge swipe-back
  · Android (Jetpack Compose)：Jetpack Material bottom sheet (280ms FastOutSlowIn) + centered translucent Toast HUD
  · 小程序 (WXS / Skyline)：WeChat WXS / Skyline worklet (STRICT 0 setData inside touchmove) + padding-bottom: env(safe-area-inset-bottom)
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 安全区底部 ActionSheet（bottom-sheet）：沿 translate3d(0,100%,0) 300ms 临界阻尼滑出，强制预留 env(safe-area-inset-bottom)
  2. 列表左滑快捷操作与 1:1 边缘右滑返回（swipe-action）：touch-action: pan-y 锁纵滑，松手按速度与 28% 阈值干脆落定
  3. 零缩放下拉菜单与居中 HUD 提示（tap-feedback）：下拉严格零缩放机械下落（220ms），报错弹居中暗色 HUD 不抖按钮
- 明确不要加动效（Do NOT Animate）：
  - 在 touchmove / pointermove 每帧高频调用 setData 或 setState — 严防小程序通信拥堵掉帧
  - 底部主 Tab（微信/通讯录/发现/我）切换动画 — 必须 0ms 瞬切
  - 移动端裸写 :hover 导致点按后灰色高亮粘滞不消，或忘记 env(safe-area-inset-bottom)
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · WeChat (微信) MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Xiaohongshu (小红书)</strong> — 图文内容优先的连续转场 — 瀑布流卡片无缝放大、干脆双击点赞爆裂、弹性图集翻页与跟手评论抽屉。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Xiaohongshu (小红书)」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：图文内容优先的连续转场 — 瀑布流卡片无缝放大、干脆双击点赞爆裂、弹性图集翻页与跟手评论抽屉。
- 时长阶梯：按压 75ms ｜ 微交互 150ms ｜ 浮层入场 240ms ｜ 面板 320ms ｜ 硬上限 380ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.3s、阻尼 0.76、橡胶阻尼 c=0.55）
- 基础控件与浮层机制：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：俏皮立体弹跳落入（`scale(0.86) translateY(-10px) rotate(-1.5deg)` 带明显 Q 弹过冲）
  · 按钮态变：3D 键帽下沉 + 成功瞬间弹性上跳庆祝（`scale(1→1.06→1)`）
  · 错误/拒绝反馈：不抖动——弹出居中暗色 HUD 轻提示胶囊（`scale(0.94)` 干脆淡入）
  · 通知/Toast：居中暗色半透 HUD 胶囊（`scale(0.94) → 1`，`160ms`，国民 App 经典模式）
  · 折叠展开：从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：连续共享元素 / 框架式视窗展开（`300–340ms` 缩放位移动态连续）
  · 滚动与视窗编排：全屏/画廊阻尼吸附翻页（拖拽 `1:1` 跟手，松手按速度干净落页）
  · 实时数据与列表反馈：`0ms` 乐观计数与状态微爆（不等接口返回先行反馈）
  · 手势与物理拖拽：带速度投影的多停靠半屏抽屉（`pos + v * 140ms`）配 `inert` 焦点隔离
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 输入 + 柔和底色高亮与底部细线聚焦
  · 开关 / 复选 / 单选：开关/复选/单选：弹簧阻尼滑块 + 勾号描边弹入
  · 下拉 / 日期选择：下拉/日期选择：桌面端零缩放垂直展开，移动端原生底部菜单
  · 滑块 / 步进器：滑块/步进器：0ms 轨道跟手 + 干脆步进按键棘轮反馈
  · 文件上传 / 拖拽区：文件上传：0ms 乐观预展示附件卡片 + 合成层传输进度条
  · 校验错误与提交反馈：表单校验：居中暗色 HUD 轻提示 + 焦点直达出错项，控件本身不抖
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：仅常规焦点与键盘支持，不设全局热键悬浮层
  · 3D 与材质边界：仅限官网 Hero / 纪念卡片微倾角（±10° 封顶）；严禁进入表格与表单
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：iOS MatchedGeometryEffect masonry card -> detail zoom + Hero carousel + Bottom comment detent
  · Android (Jetpack Compose)：Compose SharedTransitionLayout image hero + NestedScroll comment bottom sheet
  · 小程序 (WXS / Skyline)：Skyline shared-element card hero + WXS optimistic double-tap heart burst (0ms lag)
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 瀑布流卡片到详情无缝转场（shared-element）：封面通过 View Transition 或 FLIP（320ms）连续放大，支持下拉手势缩回原卡片
  2. 0ms 乐观点赞微爆（heart-burst-tap）：点赞即刻 0.85→1.24→1（220ms）干脆微爆并同步更新等宽数字计数，绝不等接口返回
  3. 双曲阻尼图集翻页与双停靠评论抽屉（snap-sheet）：图集越界 c=0.55 回弹，评论抽屉 70%/92% 停靠 1:1 跟手下拉
- 明确不要加动效（Do NOT Animate）：
  - 无限瀑布流滚动卡片逐张交错淡入 — 严重拖慢快速刷图并制造闪烁
  - 等接口成功再高亮红心或先放占位图后图片撑高卡片（必须提前锁死 aspect-ratio）
  - 几十张可见卡片同时挂连续扫光动画，导致低端机发热掉帧
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Xiaohongshu (小红书) MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>TikTok (抖音)</strong> — 全屏短视频物理吸附流 — 1:1 跟手纵滑吸附翻页、多连击双击飘心与边缘橡胶回弹。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「TikTok (抖音)」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：全屏短视频物理吸附流 — 1:1 跟手纵滑吸附翻页、多连击双击飘心与边缘橡胶回弹。
- 时长阶梯：按压 75ms ｜ 微交互 150ms ｜ 浮层入场 240ms ｜ 面板 320ms ｜ 硬上限 380ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：俏皮立体弹跳落入（`scale(0.86) translateY(-10px) rotate(-1.5deg)` 带明显 Q 弹过冲）
  · 按钮态变：3D 键帽下沉 + 成功瞬间弹性上跳庆祝（`scale(1→1.06→1)`）
  · 错误/拒绝反馈：不抖动——弹出居中暗色 HUD 轻提示胶囊（`scale(0.94)` 干脆淡入）
  · 通知/Toast：居中暗色半透 HUD 胶囊（`scale(0.94) → 1`，`160ms`，国民 App 经典模式）
  · 折叠展开：临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：方向感水平/层叠推入转场（带方向语义与速度连续性）
  · 滚动与视窗编排：全屏/画廊阻尼吸附翻页（拖拽 `1:1` 跟手，松手按速度干净落页）
  · 实时数据与列表反馈：`0ms` 乐观计数与状态微爆（不等接口返回先行反馈）
  · 手势与物理拖拽：iOS 双曲橡胶阻尼越界（`c=0.55`）+ 必绑 `pointercancel` 归位
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 输入 + 柔和底色高亮与底部细线聚焦
  · 开关 / 复选 / 单选：开关/复选/单选：实体按压下沉 + Q 弹过冲确认
  · 下拉 / 日期选择：下拉/日期选择：桌面端零缩放垂直展开，移动端原生底部菜单
  · 滑块 / 步进器：滑块/步进器：1:1 跟手拖拽 + 刻度磁吸微回弹落位
  · 文件上传 / 拖拽区：文件上传：0ms 乐观预展示附件卡片 + 合成层传输进度条
  · 校验错误与提交反馈：表单校验：居中暗色 HUD 轻提示 + 焦点直达出错项，控件本身不抖
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：仅常规焦点与键盘支持，不设全局热键悬浮层
  · 3D 与材质边界：仅限官网 Hero / 纪念卡片微倾角（±10° 封顶）；严禁进入表格与表单
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：iOS UIPageViewController / UIScrollView isPagingEnabled 1:1 vertical snap + rapid multi-tap heart overlay
  · Android (Jetpack Compose)：Compose VerticalPager 120Hz settle + hardware-accelerated heart burst particle fade
  · 小程序 (WXS / Skyline)：Skyline swiper vertical=true 1:1 snap + WXS double-tap optimistic count (zero setData per frame)
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 全屏纵滑吸附翻页（snap-paging）：拖拽阶段 transition: none 1:1 跟手，松手按速度与阈值干净落页（320ms cubic-bezier(0.22,1,0.36,1)）
  2. 0ms 连击爆裂红心（heart-burst-tap）：每次点按/双击即刻原地弹出轻偏角度微爆红心并实时刷新 tabular-nums 计数
  3. 首尾越界双曲阻尼与底层胶囊（rubber-band）：越过首尾边界套用 c=0.55 双曲阻尼，错误提示弹出居中暗色 HUD 不晃按钮
- 明确不要加动效（Do NOT Animate）：
  - 切换全屏视频页时加超过 380ms 的慢速弹跳拖慢连续刷视频节奏
  - 双击点赞必须等后端接口成功才亮红心（必须 0ms 乐观反馈）
  - 底部安全区与右侧交互区（赞/评/藏）热区小于 44x44px
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · TikTok (抖音) MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Telegram</strong> — 120fps 即时通讯弹性 — 消息气泡上飞弹性落位、表情回应即时微爆与 1:1 右滑引用回复。（<code>上限 300ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Telegram」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：120fps 即时通讯弹性 — 消息气泡上飞弹性落位、表情回应即时微爆与 1:1 右滑引用回复。
- 时长阶梯：按压 70ms ｜ 微交互 140ms ｜ 浮层入场 220ms ｜ 面板 280ms ｜ 硬上限 300ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.34, 1.22, 0.64, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：毛玻璃弹簧弹出（从触发角 `scale(0.88)` + 毛玻璃背景带弹性过冲展开）
  · 按钮态变：干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡）
  · 错误/拒绝反馈：经典 iOS 密码式三段高频阻尼横抖（`±9px → ±6px → ±3px`，`400ms`）
  · 通知/Toast：顶部居中灵动岛式落入（`translateY(-14px) scale(0.90)` 弹簧药丸下坠）
  · 折叠展开：临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：方向感水平/层叠推入转场（带方向语义与速度连续性）
  · 滚动与视窗编排：全屏/画廊阻尼吸附翻页（拖拽 `1:1` 跟手，松手按速度干净落页）
  · 实时数据与列表反馈：`0ms` 乐观计数与状态微爆（不等接口返回先行反馈）
  · 手势与物理拖拽：`1:1` 跟手横滑/边缘返回（`touch-action: pan-y` 锁纵滑，超过 28% 或快速轻弹提交）
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 140ms 焦点边色平顺过渡
  · 开关 / 复选 / 单选：开关/复选/单选：临界阻尼平滑滑切，零过冲晃动
  · 下拉 / 日期选择：下拉/日期选择：桌面端毛玻璃弹簧菜单，移动端转多停靠抽屉
  · 滑块 / 步进器：滑块/步进器：1:1 跟手拖拽 + 刻度磁吸微回弹落位
  · 文件上传 / 拖拽区：文件上传：纯合成层 scaleX 进度推进（严禁 width 过渡重排）
  · 校验错误与提交反馈：表单校验：普通字段平滑展开报错，仅 OTP/密码错码触发三段高频横抖
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：快捷键提示：轻量化键帽标识配 0ms 模式瞬切
  · 3D 与材质边界：透底彩色图层上的静态磨砂玻璃与顶部高光发丝描边（减弱动效自动冻结）
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：Telegram 120fps CADisplayLink message bubble upward spring launch + frosted spring-glass menus + c=0.55
  · Android (Jetpack Compose)：Compose spring(dampingRatio = 0.76f) bubble insert + 1:1 swipe-to-reply row threshold
  · 小程序 (WXS / Skyline)：WXSS cubic-bezier(0.34,1.24,0.64,1) bubble entry + touch-action: pan-y swipe row + safe-area composer
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 消息气泡弹性发送轨迹（message-launch）：发出瞬间沿 translateY(14px) scale(0.92)→1 在 220ms 轻弹入列，0ms 上屏绝不卡输入框
  2. 表情 Reaction 微爆与计数滚动（heart-burst-tap）：点击表情回应 0.85→1.2→1 干脆弹出，等宽数字即时更新
  3. 1:1 跟手滑扫引用（swipe-edge）：左滑单条气泡 1:1 露引用图标，超过阈值触发轻推回弹并自动聚焦输入框
- 明确不要加动效（Do NOT Animate）：
  - 等服务器 ACK 返回才把发出消息渲染进聊天列表（必须 0ms 乐观上屏）
  - 切换不同会话窗口加整页飞入过渡（必须 0ms 瞬切）
  - 在高频消息滚屏上加每条消息渐入延迟动画
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Telegram MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Lark (飞书)</strong> — 企业级多维协作效率 — 0ms 多维表/看板秒切、精准 2px 拖拽插槽线与克制的协同更新微闪。（<code>上限 300ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Lark (飞书)」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：企业级多维协作效率 — 0ms 多维表/看板秒切、精准 2px 拖拽插槽线与克制的协同更新微闪。
- 时长阶梯：按压 70ms ｜ 微交互 130ms ｜ 浮层入场 170ms ｜ 面板 240ms ｜ 硬上限 300ms
- 缓动曲线：入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）
  · 浮层/菜单弹出：极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲）
  · 按钮态变：原地干脆透明切换（`120ms`，不做上下滚字，零宽跳）
  · 错误/拒绝反馈：不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：浮层弹出时底层背景轻微景深缩退（`scale(0.94–0.95)`）突出层级纵深
  · 滚动与视窗编排：吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排）
  · 实时数据与列表反馈：实时单元格 / 行内 Diff 轻柔背景闪烁（`180–360ms` 语义提示，零重排）
  · 手势与物理拖拽：拖拽卡片轻微抬起阴影 + `0ms` 瞬贴 `2px` 目标插槽线
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 瞬亮 2px 焦点描边
  · 开关 / 复选 / 单选：开关/复选/单选：<=140ms 极速零过冲贴位
  · 下拉 / 日期选择：下拉/日期选择：桌面端触发角极速弹出，移动端转底部安全区抽屉
  · 滑块 / 步进器：滑块/步进器：1:1 跟手零延迟拖柄 + 等宽数字即时刷新
  · 文件上传 / 拖拽区：文件上传：纯合成层 scaleX 进度推进（严禁 width 过渡重排）
  · 校验错误与提交反馈：表单校验：瞬时红框脉冲 + 行内提示，表单与按钮绝不左右摇晃
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：拖拽排序：卡片轻抬阴 + 0ms 精准 2px 目标插槽线（禁止逐帧重排相邻行）
  · 框选与块级手柄：画布框选：0ms 零延迟框选线框与即选即中锚点
  · 快捷键 HUD：快捷键 HUD：Cmd+K 顶部 16vh 锚定不上下跳动，结果列表 0ms 瞬筛
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：Native collaborative sheet push + instant Bitable view toggle + restrained 360ms remote update cell tint
  · Android (Jetpack Compose)：Compose fast tween(180) workspace drawer + crisp 2dp drop-line Kanban reorder
  · 小程序 (WXS / Skyline)：WXSS zero-shuffle table sort (0ms) + 2px Kanban insertion indicator + safe-area approval footer
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 多维视图与看板秒切（tabs-direction）：列表/看板/甘特图切换内容 0ms 瞬达，只移动轻微顶部指示条（140ms）
  2. 实时协同单元格微闪（live-flash）：他人更新记录或跨列流转任务后，触发 320ms 淡蓝浅晕提醒且零布局跳变
  3. 零模糊极简浮层与 2px 拖拽线（drag-reorder）：菜单 160ms scale(0.98) 干脆贴点弹出，拖拽换列零抖动就位
- 明确不要加动效（Do NOT Animate）：
  - 千人大型多维表格排序或筛选时套用 FLIP 列表重排延迟（必须 0ms 立即更新）
  - 企业表单按钮加滑稽弹跳、报错晃动或慢速 >320ms 抽屉
  - IM 消息框或审批按钮缺失 min-w-0 + truncate 导致中英文混排撑爆卡片
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Lark (飞书) MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Things 3</strong> — 原生效率应用微交互典范 — 待办卡片行内优雅展开、清脆复选框回弹与顺滑拖拽排序手感。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Things 3」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：原生效率应用微交互典范 — 待办卡片行内优雅展开、清脆复选框回弹与顺滑拖拽排序手感。
- 时长阶梯：按压 80ms ｜ 微交互 150ms ｜ 浮层入场 240ms ｜ 面板 300ms ｜ 硬上限 360ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：丝滑模糊形变浮出（`scale(0.92)` + `blur(5px→0)` 配高阻尼曲线）
  · 按钮态变：干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡）
  · 错误/拒绝反馈：经典 iOS 密码式三段高频阻尼横抖（`±9px → ±6px → ±3px`，`400ms`）
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：弹簧阻尼展开（`320ms` 轻微过冲 + 灵动箭头翻转）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：方向感水平/层叠推入转场（带方向语义与速度连续性）
  · 滚动与视窗编排：不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏
  · 实时数据与列表反馈：`0ms` 乐观计数与状态微爆（不等接口返回先行反馈）
  · 手势与物理拖拽：拖拽卡片轻微抬起阴影 + `0ms` 瞬贴 `2px` 目标插槽线
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 140ms 焦点边色平顺过渡
  · 开关 / 复选 / 单选：开关/复选/单选：弹簧阻尼滑块 + 勾号描边弹入
  · 下拉 / 日期选择：下拉/日期选择：桌面端轻折页展开，移动端转底部 ActionSheet
  · 滑块 / 步进器：滑块/步进器：1:1 跟手拖拽 + 刻度磁吸微回弹落位
  · 文件上传 / 拖拽区：文件上传：纯合成层 scaleX 进度推进（严禁 width 过渡重排）
  · 校验错误与提交反馈：表单校验：普通字段平滑展开报错，仅 OTP/密码错码触发三段高频横抖
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：拖拽排序：物理拎起微放大 (1.03) + 软着陆回落归槽
  · 框选与块级手柄：块级编辑：静默写作优先，仅聚焦/悬停当前块时 150ms 柔显拖柄
  · 快捷键 HUD：快捷键提示：轻量化键帽标识配 0ms 模式瞬切
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：SwiftUI inline row unfold + Magic Plus draggable spring drop target + gentle checkbox tick pop
  · Android (Jetpack Compose)：Compose animateContentSize task expansion + haptic drag-and-drop list reorder
  · 小程序 (WXS / Skyline)：WXSS grid-template-rows task detail unfold + physical card elevation lift on long-press drag
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 待办卡片行内无缝展开（accordion）：点击条目后通过 grid-template-rows + 轻微纸张阴影抬起（280ms），绝不跳页割裂上下文
  2. 清脆复选框完成微爆（tactile-checkbox）：勾选瞬间 scale(0.86→1.14→1) 弹性打勾，延迟温和归档不打断连续勾选
  3. 高阻尼拖拽插槽（drag-reorder）：长按卡片轻抬阴影（scale 1.02），2px 目标线 0ms 瞬贴让位
- 明确不要加动效（Do NOT Animate）：
  - 勾选复选框瞬间立刻隐藏整行导致连点多条时点偏误删
  - 展开编辑面板时过渡 height 属性造成长列表文字抖动重排
  - 普通列表行悬停加夸张 3D 倾斜阴影（必须静默克制）
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Things 3 MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Vercel</strong> — 极简黑白开发者精密感 — 140–200ms 极细描边反馈、零弹跳部署状态与克制日志流。（<code>上限 300ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Vercel」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：极简黑白开发者精密感 — 140–200ms 极细描边反馈、零弹跳部署状态与克制日志流。
- 时长阶梯：按压 75ms ｜ 微交互 140ms ｜ 浮层入场 180ms ｜ 面板 240ms ｜ 硬上限 300ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）
  · 浮层/菜单弹出：极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲）
  · 按钮态变：原地干脆透明切换（`120ms`，不做上下滚字，零宽跳）
  · 错误/拒绝反馈：不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）
  · 通知/Toast：三层景深堆叠 Sonner 卡片（`scale 1 / 0.95 / 0.90`，悬停顺滑展开）
  · 折叠展开：利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟）
  · 滚动与视窗编排：吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排）
  · 实时数据与列表反馈：表格排序、搜索过滤与行焦点 `0ms` 瞬时落定（禁止洗牌闪烁）
  · 手势与物理拖拽：桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 瞬亮 2px 焦点描边
  · 开关 / 复选 / 单选：开关/复选/单选：<=140ms 极速零过冲贴位
  · 下拉 / 日期选择：下拉/日期选择：桌面端触发角极速弹出，移动端转底部安全区抽屉
  · 滑块 / 步进器：滑块/步进器：0ms 轨道跟手 + 干脆步进按键棘轮反馈
  · 文件上传 / 拖拽区：文件上传：纯合成层 scaleX 进度推进（严禁 width 过渡重排）
  · 校验错误与提交反馈：表单校验：瞬时红框脉冲 + 行内提示，表单与按钮绝不左右摇晃
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：快捷键 HUD：Cmd+K 顶部 16vh 锚定不上下跳动，结果列表 0ms 瞬筛
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：Mobile dashboard web/PWA: crisp <=240ms hairline fades + 0ms tab/log stream switches
  · Android (Jetpack Compose)：Compose monochrome bottom sheet + 36dp smart scroll lock on build logs
  · 小程序 (WXS / Skyline)：WXSS crisp 160ms hairline state transitions + 0ms route/deployment status tab switches
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 零弹跳极简 Tab 指示器（tabs-direction）：指示胶囊 180ms 水平滑移，而面板内容坚持 0ms 瞬切零拖沓
  2. 三层景深 Sonner 堆叠提示（toast-stack）：前端主通知清晰在前、后两张缩微 0.95/0.90 潜伏，悬停平滑散开
  3. 零宽跳部署与复制态变按钮（state-button）：同格 Grid 叠放状态，140ms 退场 180ms 入场并锁定至少 400ms
- 明确不要加动效（Do NOT Animate）：
  - Tab 正文面板加滑动/淡入切页 — 仅动指示器，内容必须 0ms 瞬切
  - 构建日志流无脑锁死滚动条或筛选环境变量加列表重排动画（0ms 更新）
  - 彩色光斑背景、霓虹描边或弹簧过冲（破坏 Geist 黑白精密感）
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Vercel MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Raycast</strong> — 亚 160ms 启动器级极速手感 — 0ms 键盘聚焦、利落层级推入与专为效率狂人打磨的零滞后反馈。（<code>上限 240ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Raycast」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：亚 160ms 启动器级极速手感 — 0ms 键盘聚焦、利落层级推入与专为效率狂人打磨的零滞后反馈。
- 时长阶梯：按压 65ms ｜ 微交互 110ms ｜ 浮层入场 150ms ｜ 面板 200ms ｜ 硬上限 240ms
- 缓动曲线：入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 形变位移 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）
  · 浮层/菜单弹出：极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲）
  · 按钮态变：极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊）
  · 错误/拒绝反馈：不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟）
  · 滚动与视窗编排：不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏
  · 实时数据与列表反馈：表格排序、搜索过滤与行焦点 `0ms` 瞬时落定（禁止洗牌闪烁）
  · 手势与物理拖拽：桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 瞬亮 2px 焦点描边
  · 开关 / 复选 / 单选：开关/复选/单选：<=140ms 极速零过冲贴位
  · 下拉 / 日期选择：下拉/日期选择：桌面端触发角极速弹出，移动端转底部安全区抽屉
  · 滑块 / 步进器：滑块/步进器：0ms 轨道跟手 + 干脆步进按键棘轮反馈
  · 文件上传 / 拖拽区：文件上传：纯合成层 scaleX 进度推进（严禁 width 过渡重排）
  · 校验错误与提交反馈：表单校验：瞬时红框脉冲 + 行内提示，表单与按钮绝不左右摇晃
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：快捷键 HUD：Cmd+K 顶部 16vh 锚定不上下跳动，结果列表 0ms 瞬筛
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：Raycast iOS Companion: 0ms keyboard search list filter + top-anchored command drawer
  · Android (Jetpack Compose)：Tablet/Mobile quick launcher: 140ms directional panel push + 0ms key navigation
  · 小程序 (WXS / Skyline)：Desktop-first pattern: 16vh anchored launcher + 0ms arrow selection & query filtering
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 亚 160ms 命令 HUD 与顶部 16vh 锚定（command-palette）：前缀优先 0ms 过滤结果，↑↓ 键选中状态零动画直接跳焦
  2. 右下角 ⌘K 触发角贴点菜单（anchor-popover）：从 scale(0.97) translateY(6px) 150ms 利落弹出，Esc 无条件还原焦点
  3. 底部状态条紧凑 HUD 轻提示（toast-stack）：在底部状态栏轻量替换 150ms 确认文本（已复制/已执行），绝不遮挡搜索结果
- 明确不要加动效（Do NOT Animate）：
  - ↑↓ 方向键切换选中行时做滑动高亮动画 — 必须 0ms 瞬时响应连按
  - 静止不动的鼠标指针意外触发 hover 抢走键盘当前高亮（需 pointermove 门槛）
  - 任何 >240ms 的慢速弹层或弹性 Q 弹过冲 — 在启动器场景会显得卡顿发黏
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Raycast MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Airbnb</strong> — 温润款待感交互 — 房源卡片连续展开、顺滑筛选抽屉与克制的图片优先节奏。（<code>上限 400ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Airbnb」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：温润款待感交互 — 房源卡片连续展开、顺滑筛选抽屉与克制的图片优先节奏。
- 时长阶梯：按压 85ms ｜ 微交互 160ms ｜ 浮层入场 250ms ｜ 面板 340ms ｜ 硬上限 400ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.34s、阻尼 0.84、橡胶阻尼 c=0.55）
- 基础控件与浮层机制：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：毛玻璃弹簧弹出（从触发角 `scale(0.88)` + 毛玻璃背景带弹性过冲展开）
  · 按钮态变：干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡）
  · 错误/拒绝反馈：极克制单次微震（`±3px`，`220ms`）配冷静红框提示
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：连续共享元素 / 框架式视窗展开（`300–340ms` 缩放位移动态连续）
  · 滚动与视窗编排：营销叙事滚动逐段揭示（`once-only` 仅触发一次，交错延迟 `<=45ms` 封顶）
  · 实时数据与列表反馈：`0ms` 乐观计数与状态微爆（不等接口返回先行反馈）
  · 手势与物理拖拽：带速度投影的多停靠半屏抽屉（`pos + v * 140ms`）配 `inert` 焦点隔离
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 输入 + 合成层浮动标签平滑上移微缩
  · 开关 / 复选 / 单选：开关/复选/单选：弹簧阻尼滑块 + 勾号描边弹入
  · 下拉 / 日期选择：下拉/日期选择：桌面端毛玻璃弹簧菜单，移动端转多停靠抽屉
  · 滑块 / 步进器：滑块/步进器：1:1 跟手零延迟拖柄 + 等宽数字即时刷新
  · 文件上传 / 拖拽区：文件上传：0ms 乐观预展示附件卡片 + 合成层传输进度条
  · 校验错误与提交反馈：表单校验：grid-template-rows (0fr→1fr) 零跳变行内报错，下方按钮零抖动
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：仅常规焦点与键盘支持，不设全局热键悬浮层
  · 3D 与材质边界：仅限官网 Hero / 纪念卡片微倾角（±10° 封顶）；严禁进入表格与表单
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：Shared-element listing photo transition + spring-glass search filter sheet + optimistic wishlist pop
  · Android (Jetpack Compose)：Compose SharedElement card hero + ModalBottomSheet guest/date picker with safe insets
  · 小程序 (WXS / Skyline)：Skyline hero photo zoom + WXS horizontal gallery pager + env(safe-area-inset-bottom) booking bar
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 房源搜索栏与详情无缝延展（shared-element）：顶部紧凑搜索胶囊 280–320ms 平滑展开为日期/人数面板并精准交接焦点
  2. 地图/房源多停靠抽屉（snap-sheet）：支持 18%/55%/92% 三档停靠，拖拽阶段 1:1 零过渡跟手，松手按速度投影落定（340ms）
  3. 毛玻璃春意弹层与心愿单红心（anchor-popover）：筛选项以 spring-glass（backdrop-filter: blur(22px) + scale(0.91)）弹簧展开，收藏红心 0.88→1.15→1 轻弹
- 明确不要加动效（Do NOT Animate）：
  - 日历月份或房客人数加减键快速连点 — 计数必须 0ms 立即更新，绝不排队等动画
  - 搜索网格里的静态房源卡加夸张上浮跳跃 — 保持卡片沉稳以突出实景摄影
  - 底部抽屉回弹时阻塞地图平移或缩放 — 所有手势必须随时可打断
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Airbnb MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Spotify</strong> — 暗黑触感影音流 — 80ms 播放/收藏按压棘轮、迷你播放器无缝展开与零重排律动频谱。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Spotify」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：暗黑触感影音流 — 80ms 播放/收藏按压棘轮、迷你播放器无缝展开与零重排律动频谱。
- 时长阶梯：按压 80ms ｜ 微交互 150ms ｜ 浮层入场 220ms ｜ 面板 320ms ｜ 硬上限 380ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）
  · 浮层/菜单弹出：原生机械垂直下拉（不做缩放——临界阻尼 `translateY(-10px→0)` 干脆滑落）
  · 按钮态变：原地干脆透明切换（`120ms`，不做上下滚字，零宽跳）
  · 错误/拒绝反馈：不抖动——安静渐变切入行内重试态，零晃动干扰
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：连续共享元素 / 框架式视窗展开（`300–340ms` 缩放位移动态连续）
  · 滚动与视窗编排：吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排）
  · 实时数据与列表反馈：`0ms` 乐观计数与状态微爆（不等接口返回先行反馈）
  · 手势与物理拖拽：iOS 双曲橡胶阻尼越界（`c=0.55`）+ 必绑 `pointercancel` 归位
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 输入 + 柔和底色高亮与底部细线聚焦
  · 开关 / 复选 / 单选：开关/复选/单选：弹簧阻尼滑块 + 勾号描边弹入
  · 下拉 / 日期选择：下拉/日期选择：桌面端零缩放垂直展开，移动端原生底部菜单
  · 滑块 / 步进器：滑块/步进器：1:1 跟手零延迟拖柄 + 等宽数字即时刷新
  · 文件上传 / 拖拽区：文件上传：纯合成层 scaleX 进度推进（严禁 width 过渡重排）
  · 校验错误与提交反馈：表单校验：grid-template-rows (0fr→1fr) 零跳变行内报错，下方按钮零抖动
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：拖拽排序：卡片轻抬阴 + 0ms 精准 2px 目标插槽线（禁止逐帧重排相邻行）
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：快捷键提示：轻量化键帽标识配 0ms 模式瞬切
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：UIKit 80ms play/like press detent + interactive swipe-up Now Playing mini-bar -> fullscreen sheet
  · Android (Jetpack Compose)：Compose BottomSheetScaffold mini-player expand + 60fps scaleY equalizer bars
  · 小程序 (WXS / Skyline)：WXSS compositor scaleY visualizer + 80ms touch-bar play detent + safe-area player bar
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 触感播放棘轮按键（play-button-detent）：悬停 album 卡 150ms 抬起绿色播放圆钮，点击 80ms 按压到 scale(0.95) 回弹
  2. 零重排 scaleY 频谱（voice-wave）：仅通过 transform: scaleY()（transform-origin: bottom）驱动四根音柱，离屏或暂停自动静止
  3. 迷你播放器连续展开（shared-element）：320ms 临界阻尼延展为正在播放大卡，进度条拖拽 1:1 零延迟跟手
- 明确不要加动效（Do NOT Animate）：
  - 音轨进度条或音量滑块拖拽时加 CSS transition — 必须 transition: none 1:1 跟手
  - 用 height 属性驱动频谱跳动（每帧强制重排，必须用 transform: scaleY()）
  - 后台标签页或不可见区域继续空跑无限频谱动画消耗电量
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Spotify MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Notion</strong> — 安静克制的文档协作空间 — 150–200ms 轻柔浮现块控件、利落折叠大纲与零打扰写作体验。（<code>上限 300ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Notion」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：安静克制的文档协作空间 — 150–200ms 轻柔浮现块控件、利落折叠大纲与零打扰写作体验。
- 时长阶梯：按压 75ms ｜ 微交互 150ms ｜ 浮层入场 200ms ｜ 面板 240ms ｜ 硬上限 300ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：平面色调按压高亮（轻度底色加深，几乎不做缩放变形）
  · 浮层/菜单弹出：编辑感墨水溶解（不做缩放——纯 `opacity 0→1` + `blur(3px→0)` 轻柔浮现）
  · 按钮态变：极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊）
  · 错误/拒绝反馈：不抖动——安静渐变切入行内重试态，零晃动干扰
  · 通知/Toast：底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）
  · 折叠展开：利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟）
  · 滚动与视窗编排：不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏
  · 实时数据与列表反馈：表格排序、搜索过滤与行焦点 `0ms` 瞬时落定（禁止洗牌闪烁）
  · 手势与物理拖拽：拖拽卡片轻微抬起阴影 + `0ms` 瞬贴 `2px` 目标插槽线
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 输入 + 柔和底色高亮与底部细线聚焦
  · 开关 / 复选 / 单选：开关/复选/单选：临界阻尼平滑滑切，零过冲晃动
  · 下拉 / 日期选择：下拉/日期选择：桌面端零缩放垂直展开，移动端原生底部菜单
  · 滑块 / 步进器：滑块/步进器：0ms 轨道跟手 + 干脆步进按键棘轮反馈
  · 文件上传 / 拖拽区：文件上传：拖入描边微亮 + 合成层 scaleX 平滑推进
  · 校验错误与提交反馈：表单校验：grid-template-rows (0fr→1fr) 零跳变行内报错，下方按钮零抖动
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：拖拽排序：卡片轻抬阴 + 0ms 精准 2px 目标插槽线（禁止逐帧重排相邻行）
  · 框选与块级手柄：块级编辑：静默写作优先，仅聚焦/悬停当前块时 150ms 柔显拖柄
  · 快捷键 HUD：快捷键提示：轻量化键帽标识配 0ms 模式瞬切
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：Native block keyboard toolbar + quiet ink-dissolve slash menu + smooth toggle disclosure
  · Android (Jetpack Compose)：Compose calm 150ms block handle reveal + 2dp horizontal insertion guide on drag
  · 小程序 (WXS / Skyline)：WXSS writing calm: zero ambient clutter + 0ms page nav + grid-template-rows toggles
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 折叠大纲与标注展开（accordion）：三角标 160ms 旋转 0deg→90deg，通过 grid-template-rows 0fr→1fr 无重排展开并附加 inert
  2. 零缩放墨水溶解弹层（anchor-popover）：从 translateY(-3px) + filter: blur(4px)→0 在 200ms 安静溶现，绝不弹跳缩放
  3. 无声块控件与 2px 拖拽线（drag-reorder）：块悬停/聚焦在 150ms 静默浮现 +/⋮⋮，拖拽放置提示线 0ms 瞬贴插槽
- 明确不要加动效（Do NOT Animate）：
  - 打字、光标移动或 Markdown 实时转换 — 必须保持 0ms 零延迟
  - 左侧大纲切换文档页面 — 必须 0ms 瞬切画布
  - 弹性过冲、报错摇晃按钮或装饰性渐变光斑 — 严格维持纸墨阅读专注感
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Notion MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Figma</strong> — 精密设计工具级空间响应 — 100–180ms 悬浮属性面板、热身提示组与 0ms 工具秒切手感。（<code>上限 280ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Figma」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：精密设计工具级空间响应 — 100–180ms 悬浮属性面板、热身提示组与 0ms 工具秒切手感。
- 时长阶梯：按压 65ms ｜ 微交互 120ms ｜ 浮层入场 170ms ｜ 面板 220ms ｜ 硬上限 280ms
- 缓动曲线：入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 形变位移 cubic-bezier(0.65, 0, 0.35, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）
  · 浮层/菜单弹出：极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲）
  · 按钮态变：极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊）
  · 错误/拒绝反馈：不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）
  · 通知/Toast：居中暗色半透 HUD 胶囊（`scale(0.94) → 1`，`160ms`，国民 App 经典模式）
  · 折叠展开：利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟）
  · 滚动与视窗编排：吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排）
  · 实时数据与列表反馈：表格排序、搜索过滤与行焦点 `0ms` 瞬时落定（禁止洗牌闪烁）
  · 手势与物理拖拽：拖拽卡片轻微抬起阴影 + `0ms` 瞬贴 `2px` 目标插槽线
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 打字直出 + 瞬亮 2px 焦点描边
  · 开关 / 复选 / 单选：开关/复选/单选：<=140ms 极速零过冲贴位
  · 下拉 / 日期选择：下拉/日期选择：桌面端触发角极速弹出，移动端转底部安全区抽屉
  · 滑块 / 步进器：滑块/步进器：1:1 跟手零延迟拖柄 + 等宽数字即时刷新
  · 文件上传 / 拖拽区：文件上传：拖入描边微亮 + 合成层 scaleX 平滑推进
  · 校验错误与提交反馈：表单校验：瞬时红框脉冲 + 行内提示，表单与按钮绝不左右摇晃
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：拖拽排序：卡片轻抬阴 + 0ms 精准 2px 目标插槽线（禁止逐帧重排相邻行）
  · 框选与块级手柄：画布框选：0ms 零延迟框选线框与即选即中锚点
  · 快捷键 HUD：快捷键 HUD：Cmd+K 顶部 16vh 锚定不上下跳动，结果列表 0ms 瞬筛
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：Figma Mirror / iPad: 0ms tool select + touch-guarded toolbar popovers
  · Android (Jetpack Compose)：Figma Mobile prototype viewer: instant frame swap + c=0.55 boundary scroll pan
  · 小程序 (WXS / Skyline)：Instrument canvas parity: 400ms->0ms tooltip warmup group + 0ms marquee & tool swap
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 工具栏热身 Tooltip 组（tooltip-group）：首个悬停静等 400ms 再出现（防扫过闪烁），热身期 300ms 内划过相邻工具 0ms 秒切
  2. 0ms 工具秒切与贴边检查器弹层（anchor-popover）：工具激活态 0ms 锁定，色彩/样式面板在触发旁 170ms 贴点弹出
  3. 数值条调节与折叠区块（accordion）：X/Y/W/H 数值拖拽 1:1 零过渡，右侧 Auto Layout 区块用 grid-template-rows 200ms 折叠
- 明确不要加动效（Do NOT Animate）：
  - 切换画布工具（V/F/R/T）或点击图层列表高亮加延迟动画 — 必须 0ms 立即生效
  - 每个工具栏图标各自设 300ms 延迟导致快速横扫时满屏气泡乱闪（必须共用热身状态）
  - 对数字滑块/取色器加弹性过冲 — 专业制图工具必须干脆可控
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Figma MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>Shopify</strong> — 高转化电商触感 — 180–280ms 丝滑购物车抽屉、利落规格切换与零抖动等宽价格滚动。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Shopify」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：

- 动态定位：高转化电商触感 — 180–280ms 丝滑购物车抽屉、利落规格切换与零抖动等宽价格滚动。
- 时长阶梯：按压 80ms ｜ 微交互 150ms ｜ 浮层入场 220ms ｜ 面板 300ms ｜ 硬上限 360ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 基础控件与浮层机制：
  · 按压反馈：克制方向微推（`scale(0.97)` 按压 + 悬停时右箭头轻移 `2–3px`）
  · 浮层/菜单弹出：3D 透视折页展开（`perspective(700px) rotateX(-9deg) translateY(-6px)` 展平，`220ms`）
  · 按钮态变：干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡）
  · 错误/拒绝反馈：极克制单次微震（`±3px`，`220ms`）配冷静红框提示
  · 通知/Toast：右侧边缘水平滑入（`translateX(18px) → 0`，`220ms` 稳健减速）
  · 折叠展开：临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：
  · 页面与浮层转场：浮层弹出时底层背景轻微景深缩退（`scale(0.94–0.95)`）突出层级纵深
  · 滚动与视窗编排：吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排）
  · 实时数据与列表反馈：等宽单数位垂直滚动（`240–300ms`），小数点与列宽全程纹丝不动
  · 手势与物理拖拽：带速度投影的多停靠半屏抽屉（`pos + v * 140ms`）配 `inert` 焦点隔离
- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：
  · 输入框聚焦与浮动标签：0ms 输入 + 合成层浮动标签平滑上移微缩
  · 开关 / 复选 / 单选：开关/复选/单选：临界阻尼平滑滑切，零过冲晃动
  · 下拉 / 日期选择：下拉/日期选择：桌面端轻折页展开，移动端转底部 ActionSheet
  · 滑块 / 步进器：滑块/步进器：1:1 跟手零延迟拖柄 + 等宽数字即时刷新
  · 文件上传 / 拖拽区：文件上传：纯合成层 scaleX 进度推进（严禁 width 过渡重排）
  · 校验错误与提交反馈：表单校验：grid-template-rows (0fr→1fr) 零跳变行内报错，下方按钮零抖动
- 画布拖拽、框选、快捷键与 Showcase 3D 边界：
  · 列表/看板拖拽排序：无自由画布拖拽排序交互
  · 框选与块级手柄：保留原生文本与标准点击选择，不额外拦截
  · 快捷键 HUD：仅常规焦点与键盘支持，不设全局热键悬浮层
  · 3D 与材质边界：工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互
- Web 桌面端、移动端与原生实现对照契约：
  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键
  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚
  · iOS (SwiftUI / UIKit)：Shop App: crisp SKU tap swap (0ms block checkout) + slide cart sheet + tabular subtotal roll
  · Android (Jetpack Compose)：Compose slide-over cart drawer + tabular-nums price updates + inline checkout errors
  · 小程序 (WXS / Skyline)：WeChat Retail MiniProgram: 0ms SKU switch + safe-area cart footer + scaleX loading bars
- 全组件与业务流覆盖（共 26 项契约）：Primary / Secondary Button、Icon Button + Tooltip、Zero-Jump State Button、Text Input / Textarea、Floating / Inset Label、Switch / Checkbox / Radio、Select / Combobox / Datepicker、Slider / Stepper / Rating、File Upload / Dropzone、OTP / Passcode Entry、Inline Validation Message、Popover / Dropdown Menu 等 26 项（完整表格见对应 MOTION.md 第 4 节）
- 重点招牌原语：
  1. 零宽跳加购态变按钮（state-button）：同格 Grid 叠放加购/处理中/已加购/售罄四态，220ms 干净滑换，最少锁定 400ms
  2. 3D 透视折展浮层与侧滑购物车抽屉（bottom-sheet）：规格菜单从 perspective(640px) rotateX(-16deg) 折展，购物车抽屉沿 translate3d(100%,0,0) 300ms 滑出
  3. 等宽小计滚字（number-flow）：加减数量或优惠码变更时，仅变化数位 240ms 滚动，币种与小数点纹丝不动
- 明确不要加动效（Do NOT Animate）：
  - 加购动画播放期间锁死去结算（Checkout）按钮 — 结账入口任何时刻必须 0ms 可点
  - 商品网格做慢速 >400ms 整页延迟揭示 — 拖慢下单转化并隐藏商品
  - 商品图从原位置飞弧线丢进右上角购物车 — 既过时又拖慢连续选品
- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。

来源：awesome-motion-md · Shopify MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>
<!-- AUTOGEN:PROMPTS_ZH:END -->

---

## 项目级持久化接入（CLI 与静态体检）

如果想让团队仓库里的 AI Agent 长期遵守同一套动态规范：

```bash
# 1. 一行命令写入通用标准（standard）或任意分类/品牌规范为根目录 MOTION.md
npx github:Wangjian-damon/awesome-motion-md add standard
npx github:Wangjian-damon/awesome-motion-md add forms-validation
npx github:Wangjian-damon/awesome-motion-md add linear

# 或直接在终端打印零安装 AI 极速提示词
npx github:Wangjian-damon/awesome-motion-md prompt standard --lang zh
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
