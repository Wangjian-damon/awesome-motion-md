<p align="right"><a href="./README.md">English</a> · <strong>简体中文</strong></p>

# Awesome MOTION.md

[![License: MIT](https://img.shields.io/badge/License-MIT-141311.svg)](./LICENSE)
[![npm](https://img.shields.io/npm/v/awesome-motion-md?color=cb3837&label=npm)](https://www.npmjs.com/package/awesome-motion-md)
[![CI](https://github.com/Wangjian-damon/awesome-motion-md/actions/workflows/ci.yml/badge.svg)](https://github.com/Wangjian-damon/awesome-motion-md/actions/workflows/ci.yml)
[![Spec v2.0](https://img.shields.io/badge/MOTION.md%20Spec-v2.0-c94718.svg)](./SPEC.md)
[![Universal Contract](https://img.shields.io/badge/通用标准-5%20条法则%20%C2%B7%20约%20130%20行-111111.svg)](./standard/MOTION.md)
[![25 Brand Feels](https://img.shields.io/badge/25%20套品牌气质-一键换魂-15803d.svg)](#25-套标杆品牌动效气质)
[![Agent Skill](https://img.shields.io/badge/Agent%20Skill-npx%20skills%20add-5e6ad2.svg)](./skills/motion-md/SKILL.md)

> **`DESIGN.md` 决定长什么样，`MOTION.md` 决定怎么动。**
>
> 一份约 **130 行、仅 5 条通用物理法则**的开放动效协议。放进任意项目——或一键切换 **25 套知名产品手感**（`Linear`、`Apple`、`Stripe`、`Duolingo`、`Claude`、`微信` 等）——严格保留你原有的 `DESIGN.md` 视觉，让 Cursor、Claude、ChatGPT、v0、Lovable 生成的界面告别廉价动效与布局乱跳。

**[在线体验工作台](https://wangjian-damon.github.io/awesome-motion-md/?lang=zh)** · **[抽取任意网站动效](https://wangjian-damon.github.io/awesome-motion-md/?lang=zh&extract=1)** · **[Chrome 扩展](./extension/)** · **[Before / After 对比](https://wangjian-damon.github.io/awesome-motion-md/examples/before-after/)** · **[量化评测 (`BENCHMARK.md`)](./BENCHMARK.md)** · **[指令大全](./PROMPTS.zh-CN.md)**

<p align="center">
  <a href="https://wangjian-damon.github.io/awesome-motion-md/examples/before-after/">
    <img src="./assets/before-after-real.gif" alt="同一句需求、同一套 DESIGN.md：无 MOTION.md vs 加入 standard/MOTION.md 真实页面对比" width="100%" />
  </a>
  <br />
  <em><strong>同一句需求、像素级一致的 <code>DESIGN.md</code>——右侧仅多放了一份 <code>standard/MOTION.md</code>：</strong>左侧菜单从 <code>scale(0)</code> 中心僵硬弹出、报错瞬间撑跳布局、点击保存把 <code>Cancel</code> 挤偏 +51px；右侧全程 0px 零跳变、触发角自然展开、GPU 合成层平滑过渡 — <a href="https://wangjian-damon.github.io/awesome-motion-md/examples/before-after/">亲自点击对比 →</a></em>
</p>

---

## 30 秒快速上手（零运行时依赖）

### 方式一 · 一行装成 Agent Skill（Claude Code / Cursor / Codex / Antigravity）

```bash
npx skills add Wangjian-damon/awesome-motion-md
```

### 方式二 · 零安装一键复制（任意 AI 对话 / v0 / Lovable）

1. 打开 **[在线体验工作台](https://wangjian-damon.github.io/awesome-motion-md/?lang=zh)**（或离线查阅 **[`PROMPTS.zh-CN.md`](./PROMPTS.zh-CN.md)**）。
2. 点 **「一键复制 AI 指令」**（默认即用 `通用基准标准`，也可点选左侧 25 套品牌气质实时试手感）。
3. 直接粘贴进你的对话，配色、字体、排版 **100% 保持原样**。

### 方式三 · 写入项目根目录

```bash
# 通用中立基准（约 130 行，适配任意 UI）
npx awesome-motion-md add standard

# 或直接选用知名品牌手感（linear | apple | stripe | duolingo | claude | wechat ...）
npx awesome-motion-md add apple
```

### 方式四 · 从任意网站、代码库或 Chrome 标签页一键抽取 `MOTION.md`（v0.3）

像抽取 `DESIGN.md` 一样，真实采集 CSS 时长分布、`cubic-bezier` 曲线、`@keyframes`、Framer Motion / GSAP 弹簧参数、浏览器实况 Web Animations 与红线体检，自动编译为严格通过 `SPEC v2.0` 校验的 `MOTION.md`：

```bash
# 轨道 A · 抽取任意线上网站（零浏览器依赖，2 秒抓 HTML + 样式表）
npx awesome-motion-md extract https://stripe.com --out MOTION.md

# 轨道 B · 抽取你自己的老项目代码库（扫描 CSS / Tailwind / Framer Motion / GSAP 弹簧参数）
npx awesome-motion-md extract ./src --out MOTION.md

# 轨道 C · 零安装浏览器探针，或一键加载 MV3 Chrome 扩展（./extension/）
npx awesome-motion-md probe | pbcopy   # 或在 chrome://extensions 加载 ./extension
```

> **如实说明边界**：静态抓取 URL 约覆盖 60–70% 真实信号（在 `stripe.com`、`linear.app`、`vercel.com`、`apple.com`、`tailwindcss.com` 5 大生产站点实测 5/5 `high` 置信度，详见 **[`BENCHMARK.md`](./BENCHMARK.md)**）；遇到登录态页面或点击弹窗才触发的 JS 动画时，直接用 **[MV3 Chrome 扩展](./extension/)** 或官网 **[浏览器实时探针](https://wangjian-damon.github.io/awesome-motion-md/?lang=zh&extract=1)** 一键捕获并灌入首页沙盒试玩。

---

## 为什么只有 `DESIGN.md` 界面依然显得“死板”？

以 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 为代表的 `DESIGN.md` 解决了静态视觉统一（色板、字体、间距、圆角），但明确不管动效与交互状态。没有 `MOTION.md` 约束时，AI 依然会写出 `transition: all`、`scale(0)` 弹层、提交时宽度乱跳的按钮、移动端粘滞 `:hover` 以及抢滚轮的流式输出。

| 契约文件 | 管什么 | 核心内容 |
|---|---|---|
| `AGENTS.md` | **怎么写** | 目录架构、工程规范、命令与测试边界 |
| `DESIGN.md` | **长什么样** | 配色、字体、圆角、阴影与静态表面 |
| **`MOTION.md`** | **什么手感** | 节奏阶梯、合成层物理、Web ⇄ 移动跨端与克制红线 |

### 5 条通用物理法则（[`standard/MOTION.md`](./standard/MOTION.md)）

| # | 法则 | 根治什么 AI 通病 |
|---|---|---|
| **1** | **节奏阶梯**（键入/排序/切 Tab `0ms` · 按压 `75ms` · 上限 `<=380ms` · 退场快于入场） | 切页/筛选慢半拍、生硬对称淡入淡出 |
| **2** | **合成层物理与零跳变连续**（仅动 `transform`/`opacity`/`0fr→1fr` + `inert` · 按钮锁宽 · `tabular-nums`） | `width`/`height` 重排掉帧、提交按钮挤跑相邻按钮、`scale(0)` 居中弹层 |
| **3** | **Web ⇄ 移动与原生通则**（桌面锁 `@media (hover: hover)` · 移动 `>=44px` + 自动底部 Sheet + `pointercancel` · iOS/Android/小程序映射） | iOS 粘滞 hover、热区过小、软键盘遮挡报错、小程序 `touchmove` 狂调 `setData` |
| **4** | **气质人格切换**（中立通用基准，或一键切换 25 套标杆品牌手感） | 所有 AI 生成页面千篇一律的“塑料模板味” |
| **5** | **克制红线与减弱动效**（禁 `transition: all`、禁表单 3D 倾角、禁劫持滚动；完整 `prefers-reduced-motion` 降级） | 廉价炫技、眩晕感、键盘焦点困死隐藏区 |

---

## 同一套控件，4 种截然不同的物理气质

<p align="center">
  <a href="https://wangjian-damon.github.io/awesome-motion-md/?lang=zh#compare">
    <img src="./assets/compare-demo.gif" alt="4 格同屏对比：无 MOTION.md vs Linear vs Apple vs Duolingo" width="100%" />
  </a>
  <br />
  <em>同时触发菜单、保存与错态：<strong>无 MOTION.md 裸态</strong> vs <strong>Linear</strong>（利落不抖）vs <strong>Apple</strong>（毛玻璃+密码高频抖）vs <strong>Duolingo</strong>（3D 按键回弹）— <a href="https://wangjian-damon.github.io/awesome-motion-md/?lang=zh#compare">在线同屏体验 →</a></em>
</p>

---

## 25 套标杆品牌动效气质

全部严格遵循约 130 行 5 条通用法则（`SPEC.md v2.0`），可与对应 `DESIGN.md` 自由混搭。需要离线一键复制全部 25 套 AI 指令请见 **[`PROMPTS.zh-CN.md`](./PROMPTS.zh-CN.md)**。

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

## 可选场景扩展包（8 大深度领域）

一份通用 `MOTION.md` 即可覆盖 95% 常规界面；如需针对表单（含 **27 项 Web + 6 大移动端原生表单模式**）、图表、手势、AI 流式或 3D 光影做深度细化，可在官网点击任意卡片实时预览或按需拷走：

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

## 契约体检、GitHub Action、量化评测与共建

- **本地一键审计你的页面是否遵守当前 `./MOTION.md` 契约**（自动识别 `scale(0)`、缺失 `prefers-reduced-motion`、`transition: all`、重排属性过渡、裸 `:hover` 与超出当前品牌 `tempo.max` 上限的过渡）：
  ```bash
  npx awesome-motion-md audit ./src --strict
  ```
- **在任意仓库 PR 自动运行体检并评论打分**：直接使用内置零依赖 **GitHub Action**（[`action.yml`](./action.yml)；如需 PR 自动评论请附 `permissions: { pull-requests: write }`）：
  ```yaml
  - uses: Wangjian-damon/awesome-motion-md@v0.3.0
    with:
      path: ./src
      motion: ./MOTION.md
      strict: 'true'
  ```
- **查看可复现的 Before / After 量化评测报告**：见 **[`BENCHMARK.md`](./BENCHMARK.md)**（6 组对照场景 + 5 大生产站点实测，随时可运行 `npm run benchmark` 本地重算）。
- **需要更深的 18 条静态工艺规则与 73 张原子物理卡？**可配合底层引擎 **[MotionKit](https://github.com/Wangjian-damon/motion-kit)**：`npx github:Wangjian-damon/motion-kit lint ./src`。
- **贡献新品牌手感**：查看 [`SPEC.md`](./SPEC.md) 与 [`CONTRIBUTING.md`](./CONTRIBUTING.md)，或直接提一个 [品牌收录申请 Issue](https://github.com/Wangjian-damon/awesome-motion-md/issues/new?template=add-brand.yml)。所有 PR 由 GitHub Actions CI 自动执行 `npm run check`（包含构建、全量校验、单测与量化质量评测 `npm run eval`）。

## 开源协议与免责声明

基于 [MIT](./LICENSE) 协议开源。所有品牌 `MOTION.md` 均为基于公开可观测界面的独立动效分析，与提及品牌无任何隶属、背书或私有资产复刻关系。
