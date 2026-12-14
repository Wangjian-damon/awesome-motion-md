<p align="right"><a href="./PROMPTS.md">English</a> · <strong>简体中文</strong> · <a href="./README.zh-CN.md">← 返回主文档</a></p>

# 零安装一键复制 AI 动效指令大全（MOTION.md v2.0）

> 直接复制下方任意指令，粘贴给 **Cursor、Claude、ChatGPT、v0 或 Lovable** 即可生效，无需安装任何 CLI 或 MCP，严格保留你原有的 `DESIGN.md` 视觉风格。

## 通用基准标准（默认推荐）

```text
请遵循《MOTION.md 通用基准标准（MOTION.md v2.0）》统一把控当前项目所有 UI 动效（严格保留原有 DESIGN.md 配色、字体与布局）：

- 气质定位：一份约 100 行的通用动效协议 — 放进任意项目，让按钮、表单、浮层、图表与移动端自动拥有统一的高级手感。
- 时长与曲线：按压 75ms ｜ 微交互 140ms ｜ 浮层 200ms ｜ 上限 380ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹） ｜ 弹层 极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲） ｜ 按钮态变 原地干脆透明切换（`120ms`，不做上下滚字，零宽跳） ｜ 报错 不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃） ｜ 通知 底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`） ｜ 展开 利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约：路由 路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟） ｜ 滚动 吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排） ｜ 数据 等宽单数位垂直滚动（`240–300ms`），小数点与列宽全程纹丝不动 ｜ 手势 带速度投影的多停靠半屏抽屉（`pos + v * 140ms`）配 `inert` 焦点隔离
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS UIViewPropertyAnimator / SwiftUI .snappy(duration: 0.24, extraBounce: 0) + UIImpactFeedbackGenerator ｜ Android Jetpack Compose tween(200ms, FastOutSlowInEasing) / spring(dampingRatio = 0.85f) + windowInsetsPadding ｜ 小程序 WXSS transform/opacity + WXS / Skyline Worklet (0 bridge setData inside touchmove) + safe-area-inset-bottom
- 重点招牌原语：
  1. 即时响应优先（instant-first）：键入、搜索筛选、表格排序、切 Tab 内容与键盘导航严格 0ms；按压 75ms 确认，常规动效不超过 380ms 且退场快于入场
  2. 纯合成层零跳变（zero-layout-thrash）：仅动 transform / opacity / grid-template-rows / stroke-dashoffset；弹层从触发角 scale(>=0.94) 生长，行内报错与折叠用 0fr→1fr + inert，提交按钮与数字锁宽（grid-area: 1/1 + tabular-nums）
  3. Web ⇄ 移动双端自动适配（web-mobile-parity）：桌面端 hover 严锁 @media (hover: hover) 与就近浮层；移动端/小程序零 hover、热区 >=44px、复杂选择自动切底部安全区 ActionSheet、报错避开软键盘、拖拽必绑 pointercancel
  4. 克制与减弱动效降级（reduced-motion-safe）：禁止 transition: all、空闲呼吸灯、表单/表格塞 3D；prefers-reduced-motion: reduce 下展平一切位移与 3D，仅保留清晰态变
- 明确不要加动效（Do NOT Animate）：
  - 书写 transition: all 或过渡 width / height / top / left / margin / padding 等布局属性
  - 任何弹层、菜单或 Tooltip 使用 transform: scale(0)，或在触屏无 @media (hover: hover) 保护裸写 :hover
  - 给按键回显、表格排序/搜索筛选、高频路由或主 Tab 内容切换强加过渡延迟（必须 0ms 瞬切）
  - 在高频业务表单或长列表中加入 3D 旋转、空闲呼吸脉冲，或在小程序 touchmove 中调用 setData
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · 通用基准 MOTION.md（零安装，直接粘贴给任意 AI）
```

## 25 套标杆品牌动效气质

<details>
<summary><strong>Linear</strong> — 手术刀级键盘优先精密手感 — 120–180ms 零过冲过渡、列表瞬时切换与零冗余帧。（<code>上限 260ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Linear」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：手术刀级键盘优先精密手感 — 120–180ms 零过冲过渡、列表瞬时切换与零冗余帧。
- 时长与曲线：按压 70ms ｜ 微交互 120ms ｜ 浮层 160ms ｜ 上限 260ms ｜ 入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹） ｜ 弹层 极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲） ｜ 按钮态变 原地干脆透明切换（`120ms`，不做上下滚字，零宽跳） ｜ 报错 不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃） ｜ 通知 底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`） ｜ 展开 利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约：路由 路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟） ｜ 滚动 不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏 ｜ 数据 表格排序、搜索过滤与行焦点 `0ms` 瞬时落定（禁止洗牌闪烁） ｜ 手势 桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS UIViewPropertyAnimator easeOut(0.16) / SwiftUI .snappy(duration: 0.16, extraBounce: 0) ｜ Android Compose tween(160, CubicBezierEasing(0.16f, 1f, 0.3f, 1f)), instant state swap ｜ 小程序 WXSS compositor transform/opacity <=160ms; 0ms tab & list triage; env(safe-area-inset-bottom)
- 重点招牌原语：
  1. 指令面板（command-palette）：顶部 16vh 锚定防止过滤时输入框上下跳动，前缀筛选与 ↑↓ 焦点 0ms 瞬切
  2. 零宽跳态变按钮（state-button）：同格 Grid 叠放四态文案，120ms 原地透明直换，报错仅闪红边不摇晃
  3. 极速贴点菜单（anchor-popover）：transform-origin 对齐触发角，scale(0.98) 160ms 无模糊零过冲弹出
- 明确不要加动效（Do NOT Animate）：
  - 方向键或 J/K 列表行焦点移动 — 必须 0ms 瞬切，禁止滑动高亮条拖影
  - 实时搜索与筛选结果重排 — 必须 0ms 立即落定，不做 FLIP 洗牌延迟
  - 批量复选框、状态切换与优先级徽章 — 瞬切或 <=80ms 变色，严禁弹跳
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Linear MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Duolingo</strong> — 实体按键下沉感、多巴胺 Q 弹过冲奖励与永不阻塞连点的错题抖动反馈。（<code>上限 420ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Duolingo」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：实体按键下沉感、多巴胺 Q 弹过冲奖励与永不阻塞连点的错题抖动反馈。
- 时长与曲线：按压 75ms ｜ 微交互 150ms ｜ 浮层 240ms ｜ 上限 420ms ｜ 入场 cubic-bezier(0.34, 1.42, 0.64, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.3s、阻尼 0.64）
- 通用物理手感：按压 3D 实体按键物理下沉（`translateY(3px)` 压扁底部 4px 立体阴影，`75ms`） ｜ 弹层 俏皮立体弹跳落入（`scale(0.86) translateY(-10px) rotate(-1.5deg)` 带明显 Q 弹过冲） ｜ 按钮态变 3D 键帽下沉 + 成功瞬间弹性上跳庆祝（`scale(1→1.06→1)`） ｜ 报错 俏皮带倾角弹性晃动（`±7px` + `rotate(±2deg)`，`360ms`），不阻塞立刻重试 ｜ 通知 底部通栏强反馈横幅带弹性上弹（`translateY(14px)` 过冲升起） ｜ 展开 弹簧阻尼展开（`320ms` 轻微过冲 + 灵动箭头翻转）+ `inert`
- 整页与场景级动态契约：路由 方向感水平/层叠推入转场（带方向语义与速度连续性） ｜ 滚动 不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏 ｜ 数据 `0ms` 乐观计数与状态微爆（不等接口返回先行反馈） ｜ 手势 拖拽卡片轻微抬起阴影 + `0ms` 瞬贴 `2px` 目标插槽线
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS SwiftUI .spring(response: 0.30, dampingFraction: 0.64) + UIImpactFeedbackGenerator(.medium) ｜ Android Compose spring(dampingRatio = 0.64f, stiffness = 380f) + HapticFeedbackType.TextHandleMove ｜ 小程序 WXSS 3D key bottom-lip transform + wx.vibrateShort({type:\"medium\"}) on milestones; 0 touchmove setData
- 重点招牌原语：
  1. 3D 实体按键（tactile-key-button）：搭配底部 4px 立体阴影与 :active 75ms translateY(3px) 下沉，真正像实体键帽按进界面
  2. 弹性连击与进度条（progress-spring-bar）：仅通过 transform: scaleX() + tabular-nums 驱动弹性过冲（340ms），零重排不阻塞连点
  3. 俏皮倾角错题晃动（mistake-shake）：答错触发 ±7px 与 ±2deg 弹性晃动（360ms），结束后立刻可点击重答
- 明确不要加动效（Do NOT Animate）：
  - 在奖励动画期间锁死「继续/下一题」按钮 — 必须随时允许 0ms 无摩擦连点跳过
  - 静止卡片或默认按钮持续空闲弹跳 — 能量仅用于用户触发的关键时刻
  - 填空输入延迟或从 scale(0) 弹窗 — 键入保持 0ms，弹层起步 >=0.86
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Duolingo MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Apple</strong> — 触感弹簧物理与速度连续性 — 随时可打断的手势、iOS 橡胶阻尼（c=0.55）与真实材质重量感。（<code>上限 420ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Apple」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：触感弹簧物理与速度连续性 — 随时可打断的手势、iOS 橡胶阻尼（c=0.55）与真实材质重量感。
- 时长与曲线：按压 90ms ｜ 微交互 180ms ｜ 浮层 280ms ｜ 上限 420ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.35s、阻尼 0.78、橡胶阻尼 c=0.55）
- 通用物理手感：按压 有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹） ｜ 弹层 毛玻璃弹簧弹出（从触发角 `scale(0.88)` + 毛玻璃背景带弹性过冲展开） ｜ 按钮态变 垂直微糊滚字切换（同格 Grid 内 `±0.7em` + `blur(2.5px)`，退快进稳） ｜ 报错 经典 iOS 密码式三段高频阻尼横抖（`±9px → ±6px → ±3px`，`400ms`） ｜ 通知 顶部居中灵动岛式落入（`translateY(-14px) scale(0.90)` 弹簧药丸下坠） ｜ 展开 弹簧阻尼展开（`320ms` 轻微过冲 + 灵动箭头翻转）+ `inert`
- 整页与场景级动态契约：路由 浮层弹出时底层背景轻微景深缩退（`scale(0.94–0.95)`）突出层级纵深 ｜ 滚动 营销叙事滚动逐段揭示（`once-only` 仅触发一次，交错延迟 `<=45ms` 封顶） ｜ 数据 `0ms` 乐观计数与状态微爆（不等接口返回先行反馈） ｜ 手势 iOS 双曲橡胶阻尼越界（`c=0.55`）+ 必绑 `pointercancel` 归位
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS SwiftUI .spring(response: 0.35, dampingFraction: 0.78) + UIScrollView c=0.55 + UISheetPresentationController ｜ Android Compose spring(dampingRatio = 0.78f) + predictive back & ModalBottomSheet edge-to-edge insets ｜ 小程序 WXSS cubic-bezier(0.22,1,0.36,1) + WXS c=0.55 rubber-band worklet + safe-area-inset-bottom
- 重点招牌原语：
  1. 双曲橡胶阻尼越界（rubber-band）：边界内 1:1 零过渡跟手拖拽，越界套用 iOS 公式 (x*0.55*dim)/(dim+0.55*|x|) 并阻尼回弹
  2. 多停靠速度投影抽屉（snap-sheet）与 Liquid Glass：松手按速度投影落点，悬浮玻璃胶囊实时折射背后彩色图层
  3. 密码三段高频阻尼抖动与灵动岛提示（anchor-popover）：错态 ±9px→±6px→±3px（400ms），通知从顶部居中弹落
- 明确不要加动效（Do NOT Animate）：
  - 不可打断的全屏锁死过渡 — 绝不阻塞收起途中的手势抓取或点击切换
  - 线性或无渐近上界的伪回弹（x*0.5）— 破坏物理手感并在边界生硬撞停
  - 每帧动画修改 backdrop-filter 模糊半径或触屏裸写 :hover 粘滞高亮
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Apple MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>ChatGPT (OpenAI)</strong> — 对话式 AI 流畅交互 — 呼吸语音球体态变、沉稳 Canvas 分屏转场与不抢滚轮的流式生成。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「ChatGPT (OpenAI)」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：对话式 AI 流畅交互 — 呼吸语音球体态变、沉稳 Canvas 分屏转场与不抢滚轮的流式生成。
- 时长与曲线：按压 80ms ｜ 微交互 150ms ｜ 浮层 240ms ｜ 上限 380ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹） ｜ 弹层 丝滑模糊形变浮出（`scale(0.92)` + `blur(5px→0)` 配高阻尼曲线） ｜ 按钮态变 垂直微糊滚字切换（同格 Grid 内 `±0.7em` + `blur(2.5px)`，退快进稳） ｜ 报错 不抖动——安静渐变切入行内重试态，零晃动干扰 ｜ 通知 底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`） ｜ 展开 内文从微糊渐清（`blur(3px→0)`）配 `grid-template-rows` + `inert`
- 整页与场景级动态契约：路由 沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入） ｜ 滚动 流式 `36px` 智能锁底 — 用户上翻超出 `36px` 立即让出滚动控制权 ｜ 数据 AI 生成态渐进清晰揭幕（`blur(4–8px)→0` + 透明淡入平滑网络抖动） ｜ 手势 桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS UIKit/SwiftUI smooth 220ms fade chunks + UIImpactFeedbackGenerator(.light) on voice orb transitions ｜ Android Compose tween(220, FastOutSlowIn) + IME WindowInsets smooth composer lift ｜ 小程序 WXSS immutable rich-text append + fixed bottom composer with env(safe-area-inset-bottom)
- 重点招牌原语：
  1. 语音球体三态呼吸（voice-orb）：仅通过 transform scale 与 opacity 在聆听/思考/说话间平滑过渡，绝不触碰宽高重排
  2. Canvas 分屏与编辑器滑入（shared-element）：280ms 水平分屏压缩对话栏，保持光标位置与上下文连续
  3. 36px 智能锁底流式输出（ai-stream）：上翻超过 36px 立即停止拉底并显示回底胶囊，弱动效下冻结语音球光晕
- 明确不要加动效（Do NOT Animate）：
  - 生成回复期间强制 scrollTop 到底部抢夺用户视线
  - 侧边栏历史对话切换或开启新对话加整页转场动画（必须 0ms 瞬切）
  - 普通消息列表或输入框套用紫蓝渐变霓虹流光边框
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · ChatGPT (OpenAI) MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Claude</strong> — 沉静编辑感 AI 流式交互 — 220ms 墨水柔显输出、36px 不抢滚轮智能锁底与安静折叠的思考过程。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Claude」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：沉静编辑感 AI 流式交互 — 220ms 墨水柔显输出、36px 不抢滚轮智能锁底与安静折叠的思考过程。
- 时长与曲线：按压 80ms ｜ 微交互 160ms ｜ 浮层 220ms ｜ 上限 360ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 平面色调按压高亮（轻度底色加深，几乎不做缩放变形） ｜ 弹层 编辑感墨水溶解（不做缩放——纯 `opacity 0→1` + `blur(3px→0)` 轻柔浮现） ｜ 按钮态变 安静墨水淡化切换（`opacity` + `blur(2px→0)`，无上下位移） ｜ 报错 不抖动——安静渐变切入行内重试态，零晃动干扰 ｜ 通知 底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`） ｜ 展开 内文从微糊渐清（`blur(3px→0)`）配 `grid-template-rows` + `inert`
- 整页与场景级动态契约：路由 沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入） ｜ 滚动 流式 `36px` 智能锁底 — 用户上翻超出 `36px` 立即让出滚动控制权 ｜ 数据 AI 生成态渐进清晰揭幕（`blur(4–8px)→0` + 透明淡入平滑网络抖动） ｜ 手势 桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS SwiftUI .easeOut(duration: 0.22) ink opacity + inert thinking disclosure; never hijack scroll ｜ Android Compose AnimatedVisibility (expandVertically 240ms) + LazyColumn scroll lock >=36dp ｜ 小程序 WXSS pure opacity 220ms chunk reveal + scroll-view lower-threshold respect
- 重点招牌原语：
  1. 墨水柔显流式与 36px 智能锁底（ai-stream）：仅新到达文本块做 220ms 柔显，用户一旦上翻 >36px 立即脱锁绝不抢滚动条
  2. 安静思考块与自动收纳（accordion）：基于 grid-template-rows: 0fr→1fr（220ms）展开思考过程，开始作答时自动轻柔收起
  3. 编辑感零缩放溶解弹层（anchor-popover）：菜单以 opacity + blur(3px→0) 安静淡溶显现，报错仅静默淡入不抖动
- 明确不要加动效（Do NOT Animate）：
  - 生成过程中无脑 scrollTop = scrollHeight 跟用户抢滚动条 — 上翻阅读必须立刻让权
  - 每个 token 重写整段 innerHTML 或逐字弹簧跳跃 — 导致闪烁并破坏文字划选复制
  - AI 模板味霓虹紫蓝光环、彩虹呼吸边框或左侧历史会话切换动画（0ms 瞬切）
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Claude MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Framer</strong> — 旗舰官网滚动叙事 — 1:1 跟手滚动进度驱动、仅触发一次的克制章节揭示（交错 <=45ms）与弹簧落定。（<code>上限 420ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Framer」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：旗舰官网滚动叙事 — 1:1 跟手滚动进度驱动、仅触发一次的克制章节揭示（交错 <=45ms）与弹簧落定。
- 时长与曲线：按压 85ms ｜ 微交互 160ms ｜ 浮层 280ms ｜ 上限 420ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹） ｜ 弹层 3D 透视折页展开（`perspective(700px) rotateX(-9deg) translateY(-6px)` 展平，`220ms`） ｜ 按钮态变 干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡） ｜ 报错 极克制单次微震（`±3px`，`220ms`）配冷静红框提示 ｜ 通知 右侧边缘水平滑入（`translateX(18px) → 0`，`220ms` 稳健减速） ｜ 展开 弹簧阻尼展开（`320ms` 轻微过冲 + 灵动箭头翻转）+ `inert`
- 整页与场景级动态契约：路由 沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入） ｜ 滚动 营销叙事滚动逐段揭示（`once-only` 仅触发一次，交错延迟 `<=45ms` 封顶） ｜ 数据 AI 生成态渐进清晰揭幕（`blur(4–8px)→0` + 透明淡入平滑网络抖动） ｜ 手势 桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS CADisplayLink / SwiftUI visualEffect scroll scrub + .spring(0.38, damping: 0.76) ｜ Android Compose graphicsLayer 1:1 scroll offset + once-only LaunchedEffect reveals ｜ 小程序 WXSS intersection-observer once-only reveal (<=45ms stagger) + disabled 3D tilt on low-end devices
- 重点招牌原语：
  1. 滚动叙事仅揭示一次（scroll-narrative）：区块入场 translateY(18px)→0 + opacity（<=45ms 交错封顶），回滚绝不反复重放闪烁
  2. 1:1 跟手视差与进度轨道（scroll-scrub）：仅驱动 compositor transform / scaleX()，零 scroll-top/height 重排
  3. 3D 透视导航与弹簧 CTA（perspective-fold）：顶部下拉卡 perspective(700px) rotateX(-12deg) 优雅展开，主按钮带克制阻尼回弹
- 明确不要加动效（Do NOT Animate）：
  - 给正文段落或全站卡片加夸张 >45ms 级联延迟（导致快速下滑满屏空白卡顿）
  - 页面往回滚动时反复消失重播入场动画（once-only 铁律）
  - 滚动监听回调里直接修改 top / height / blur-radius 导致滚屏掉帧
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Framer MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Stripe</strong> — 冷静克制的金融级动效 — 150–260ms 稳健减速、等宽数字连续滚动与绝对稳定的布局秩序。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Stripe」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：冷静克制的金融级动效 — 150–260ms 稳健减速、等宽数字连续滚动与绝对稳定的布局秩序。
- 时长与曲线：按压 80ms ｜ 微交互 150ms ｜ 浮层 220ms ｜ 上限 360ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 克制方向微推（`scale(0.97)` 按压 + 悬停时右箭头轻移 `2–3px`） ｜ 弹层 3D 透视折页展开（`perspective(700px) rotateX(-9deg) translateY(-6px)` 展平，`220ms`） ｜ 按钮态变 干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡） ｜ 报错 极克制单次微震（`±3px`，`220ms`）配冷静红框提示 ｜ 通知 右侧边缘水平滑入（`translateX(18px) → 0`，`220ms` 稳健减速） ｜ 展开 从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 整页与场景级动态契约：路由 沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入） ｜ 滚动 吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排） ｜ 数据 等宽单数位垂直滚动（`240–300ms`），小数点与列宽全程纹丝不动 ｜ 手势 桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS Stripe iOS PaymentSheet: cubic-bezier(0.22,1,0.36,1), 0px jump grid validation, tabular numbers ｜ Android PaymentSheet BottomSheet + Compose animateIntAsState tabular totals; crisp 220ms error reveal ｜ 小程序 WeChat Pay sheet restraint: 0ms card input, grid-template-rows errors, env(safe-area-inset-bottom)
- 重点招牌原语：
  1. 等宽数字连续滚动（number-flow）：切换按月/按年或账单金额时，仅变化数位 300ms 垂直滚动，小数点与列宽纹丝不动
  2. 3D 透视折页弹窗（anchor-popover）：下拉卡片以 perspective(700px) rotateX(-9deg) 220ms 稳重展开
  3. 右滑金融确认通知与克制微震（toast-stack）：通知从右侧轻盈滑入，报错仅单次 ±3px 微震（220ms）
- 明确不要加动效（Do NOT Animate）：
  - 卡号/CVC/金额实时输入防抖延迟 — 键入响应必须 0ms 零延迟
  - 财务表格排序、筛选与翻页过渡 — 数据必须 0ms 瞬切以便扫读
  - 金额或错态做滑稽Q弹过冲 — 严禁 y2 > 1 的玩具弹性破坏金融信任感
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Stripe MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Cursor</strong> — 亚 120ms IDE 编程极速 — 零延迟 Tab 幽灵补全、干脆的行内 Diff 采纳/拒绝微闪与绝对稳定的代码区。（<code>上限 240ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Cursor」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：亚 120ms IDE 编程极速 — 零延迟 Tab 幽灵补全、干脆的行内 Diff 采纳/拒绝微闪与绝对稳定的代码区。
- 时长与曲线：按压 60ms ｜ 微交互 100ms ｜ 浮层 140ms ｜ 上限 240ms ｜ 入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹） ｜ 弹层 极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲） ｜ 按钮态变 极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊） ｜ 报错 不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃） ｜ 通知 底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`） ｜ 展开 利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约：路由 路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟） ｜ 滚动 不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏 ｜ 数据 实时单元格 / 行内 Diff 轻柔背景闪烁（`180–360ms` 语义提示，零重排） ｜ 手势 桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS N/A (Desktop IDE focus) — iPad keyboard shortcut HUD follows 120ms ease-out snap ｜ Android N/A (Desktop IDE focus) — tablet parity follows 0ms diff/autocomplete visibility ｜ 小程序 Desktop/Web IDE pattern only: 0ms ghost code inline, 240ms semantic green/red line flash
- 重点招牌原语：
  1. Tab 幽灵补全与 0ms 代码安定（diff-highlight）：内联补全零位移直接就位，按 Tab 即刻实体化，绝不挤动行号与滚动位置
  2. 行内 Diff 采纳/拒绝微闪（state-button）：⌘Y 采纳闪一瞬克制绿晕、⌘N 拒绝利落退场（180ms 淡出），报错仅红边提示绝不晃代码框
  3. 极速 Composer 浮层（command-palette）：顶部锚定不上下跳动，@ 文件引用补全前缀过滤 0ms 响应
- 明确不要加动效（Do NOT Animate）：
  - 代码编辑器打字、光标移动或自动缩进加任何延迟动画（必须 0ms）
  - 行内 Diff 采纳时做 Q 弹过冲或让代码行号上下弹跳（必须纹丝不动）
  - Composer 对话框或斜杠命令菜单加慢速模糊展开拖慢敲代码节奏
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Cursor MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Perplexity</strong> — 溯源检索级明晰手感 — 清晰的阶段检索进度条、克制的引用角标弹卡与零闪烁流式综合作答。（<code>上限 300ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Perplexity」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：溯源检索级明晰手感 — 清晰的阶段检索进度条、克制的引用角标弹卡与零闪烁流式综合作答。
- 时长与曲线：按压 70ms ｜ 微交互 130ms ｜ 浮层 170ms ｜ 上限 300ms ｜ 入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹） ｜ 弹层 极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲） ｜ 按钮态变 原地干脆透明切换（`120ms`，不做上下滚字，零宽跳） ｜ 报错 不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃） ｜ 通知 底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`） ｜ 展开 从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 整页与场景级动态契约：路由 沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入） ｜ 滚动 流式 `36px` 智能锁底 — 用户上翻超出 `36px` 立即让出滚动控制权 ｜ 数据 等宽单数位垂直滚动（`240–300ms`），小数点与列宽全程纹丝不动 ｜ 手势 桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS SwiftUI smooth 220ms citation card push + stage progress bar scaleX + interactive pop ｜ Android Compose HorizontalPager + 200ms source sheet reveal with instant focus management ｜ 小程序 WXSS stage checklist + instant citation pill drawer above env(safe-area-inset-bottom)
- 重点招牌原语：
  1. 多阶段检索管线胶囊（dynamic-pill）：从检索→精读来源→综合中顺滑推进阶段文案，最少停留 >=400ms 避免闪烁
  2. 行内引用角标与悬停源卡（anchor-popover）：点击/聚焦 [1][2] 即刻在触发旁 170ms 贴点展开来源摘要，绝不抖动正文
  3. 等宽来源计数与瞬时来源过滤（number-flow）：引用总数用 tabular-nums 滚动递增，点按过滤来源 0ms 响应
- 明确不要加动效（Do NOT Animate）：
  - 每收到一个字就重排来源卡片网格，导致引用数字跳动打断阅读
  - 引用悬浮卡从 scale(0) 弹出或未包在 @media (hover: hover) 导致手机粘滞
  - 综合回答开始后仍强制锁底拉扯已上翻核对来源的读者
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Perplexity MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>v0 (Vercel AI)</strong> — 生成式 UI 揭幕手感 — 柔和去模糊显影画布、0ms 预览/代码秒切与 Sonner 堆叠通知。（<code>上限 320ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「v0 (Vercel AI)」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：生成式 UI 揭幕手感 — 柔和去模糊显影画布、0ms 预览/代码秒切与 Sonner 堆叠通知。
- 时长与曲线：按压 75ms ｜ 微交互 140ms ｜ 浮层 220ms ｜ 上限 320ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹） ｜ 弹层 丝滑模糊形变浮出（`scale(0.92)` + `blur(5px→0)` 配高阻尼曲线） ｜ 按钮态变 原地干脆透明切换（`120ms`，不做上下滚字，零宽跳） ｜ 报错 不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃） ｜ 通知 三层景深堆叠 Sonner 卡片（`scale 1 / 0.95 / 0.90`，悬停顺滑展开） ｜ 展开 内文从微糊渐清（`blur(3px→0)`）配 `grid-template-rows` + `inert`
- 整页与场景级动态契约：路由 沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入） ｜ 滚动 流式 `36px` 智能锁底 — 用户上翻超出 `36px` 立即让出滚动控制权 ｜ 数据 AI 生成态渐进清晰揭幕（`blur(4–8px)→0` + 透明淡入平滑网络抖动） ｜ 手势 桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS Mobile companion preview: blur-to-sharp fade + 0ms Code/Preview switch + Bottom ActionSheet ｜ Android Compose tween(260) generative preview crossfade + instant tab switch + safe edge insets ｜ 小程序 WebView component preview with 0ms code toggle + <=3 stacked Sonner toast limit
- 重点招牌原语：
  1. 生成画布去模糊揭幕（blur-to-sharp）：AI 组件就绪瞬间由 blur(8px) scale(0.985) 在 240ms 凝实清晰，绝不从 scale(0) 炸出
  2. Preview / Code 双视图 0ms 秒切（tabs-direction）：顶部胶囊 180ms 滑移，右侧画布与源码面板 0ms 瞬切零白屏
  3. 三层景深 Sonner 与视口宽度切换（toast-stack）：Desktop/Mobile 视图克制过渡，最多堆叠 3 张 Sonner 提示
- 明确不要加动效（Do NOT Animate）：
  - 每次点击 Preview / Code 都重播卡片整块出场动画
  - 长代码或预览容器使用 transition: all 导致拖拉窗口卡顿
  - 生成期间禁止用户在右侧查看或复制已生成源码（锁死滚轮）
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · v0 (Vercel AI) MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Arc Browser</strong> — 空间级浏览器纵深感 — Peek 预览弹出时父画布轻微后退 scale(0.95)、毛玻璃弹簧浮层与可折叠空间切换。（<code>上限 340ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Arc Browser」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：空间级浏览器纵深感 — Peek 预览弹出时父画布轻微后退 scale(0.95)、毛玻璃弹簧浮层与可折叠空间切换。
- 时长与曲线：按压 80ms ｜ 微交互 150ms ｜ 浮层 240ms ｜ 上限 340ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹） ｜ 弹层 毛玻璃弹簧弹出（从触发角 `scale(0.88)` + 毛玻璃背景带弹性过冲展开） ｜ 按钮态变 垂直微糊滚字切换（同格 Grid 内 `±0.7em` + `blur(2.5px)`，退快进稳） ｜ 报错 极克制单次微震（`±3px`，`220ms`）配冷静红框提示 ｜ 通知 顶部居中灵动岛式落入（`translateY(-14px) scale(0.90)` 弹簧药丸下坠） ｜ 展开 从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 整页与场景级动态契约：路由 浮层弹出时底层背景轻微景深缩退（`scale(0.94–0.95)`）突出层级纵深 ｜ 滚动 吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排） ｜ 数据 实时单元格 / 行内 Diff 轻柔背景闪烁（`180–360ms` 语义提示，零重排） ｜ 手势 `1:1` 跟手横滑/边缘返回（`touch-action: pan-y` 锁纵滑，超过 28% 或快速轻弹提交）
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS Arc Search Mobile: modal-scale-down scale(0.95) parent Peek + spring-glass pill + swipe-edge navigation ｜ Android Compose graphicsLayer scale(0.95) backdrop depth + predictive back gesture continuity ｜ 小程序 WXSS Peek card scale(0.95) parent depth wrapper + 0ms top-16vh space filter switcher
- 重点招牌原语：
  1. 空间 Peek 景深预览（shared-element）：弹出框升起同时，底层主画布丝滑后退至 scale(0.95) 营造清晰前后景深（320ms）
  2. 毛玻璃春意指令与右键菜单（anchor-popover）：static backdrop-filter(20px) + scale(0.90) 弹簧弹出，不每帧改模糊半径
  3. 多空间横向切换与边缘滑移（tabs-direction）：工作空间指示带轻快滑过（260ms），侧边栏收纳零重排
- 明确不要加动效（Do NOT Animate）：
  - 每帧动态过渡 backdrop-filter blur(0→20px) 数值（GPU 极大开销，必须固定模糊半径只动透明与缩放）
  - 关闭 Peek 预览后不把键盘焦点还给触发的链接/卡片
  - 在高频网页标签栏里加多余弹性晃动拖慢切标签速度
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Arc Browser MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Family App</strong> — 设计工程界微交互天花板 — 流体高度托盘、零宽跳态变按钮与丝滑连续形变胶囊。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Family App」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：设计工程界微交互天花板 — 流体高度托盘、零宽跳态变按钮与丝滑连续形变胶囊。
- 时长与曲线：按压 80ms ｜ 微交互 160ms ｜ 浮层 240ms ｜ 上限 380ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.32s、阻尼 0.86）
- 通用物理手感：按压 有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹） ｜ 弹层 丝滑模糊形变浮出（`scale(0.92)` + `blur(5px→0)` 配高阻尼曲线） ｜ 按钮态变 垂直微糊滚字切换（同格 Grid 内 `±0.7em` + `blur(2.5px)`，退快进稳） ｜ 报错 极克制单次微震（`±3px`，`220ms`）配冷静红框提示 ｜ 通知 三层景深堆叠 Sonner 卡片（`scale 1 / 0.95 / 0.90`，悬停顺滑展开） ｜ 展开 内文从微糊渐清（`blur(3px→0)`）配 `grid-template-rows` + `inert`
- 整页与场景级动态契约：路由 方向感水平/层叠推入转场（带方向语义与速度连续性） ｜ 滚动 流式 `36px` 智能锁底 — 用户上翻超出 `36px` 立即让出滚动控制权 ｜ 数据 等宽单数位垂直滚动（`240–300ms`），小数点与列宽全程纹丝不动 ｜ 手势 带速度投影的多停靠半屏抽屉（`pos + v * 140ms`）配 `inert` 焦点隔离
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS Family iOS benchmark: fluid-height UIViewPropertyAnimator tray + numeric blur roll + haptic micro-ticks ｜ Android Compose animateContentSize(spring(0.85f)) tray + zero-shift AnimatedContent state buttons ｜ 小程序 WXSS grid-template-rows fluid tray + stacked <=3 notification layer + safe-area bottom tray
- 重点招牌原语：
  1. 流体高度多步托盘（fluid-height）：首帧静默零展开，多步切换时外层容器沿 cubic-bezier(0.32, 0.72, 0, 1)（320ms）平滑自适应高度
  2. 垂直微糊滚字态变按钮（state-button）：退场 ±0.7em 160ms + 模糊 2px，入场 240ms，四态叠放同一 Grid 零宽跳
  3. 三层景深 Sonner 堆叠提示（toast-stack）：最多展示 3 层（scale 1/0.95/0.90），悬停平滑展开，支持高速滑扫关闭
- 明确不要加动效（Do NOT Animate）：
  - 首次挂载从 0px 展开高度 — 流体容器必须在首帧以自然高度静默出现
  - 切换按钮文案时过渡 button width — 严禁宽度抖动挤动邻近控件
  - 数字/PIN 快速输入时强加动画队列或对金额使用过度 Q 弹阻尼
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Family App MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>WeChat (微信)</strong> — 国民级移动端克制手感 — 1:1 跟手右滑返回、阻尼下拉刷新、利落底部菜单与小程序 60fps 零卡顿红线。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「WeChat (微信)」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：国民级移动端克制手感 — 1:1 跟手右滑返回、阻尼下拉刷新、利落底部菜单与小程序 60fps 零卡顿红线。
- 时长与曲线：按压 75ms ｜ 微交互 150ms ｜ 浮层 240ms ｜ 上限 360ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.3s、阻尼 0.92、橡胶阻尼 c=0.55）
- 通用物理手感：按压 平面色调按压高亮（轻度底色加深，几乎不做缩放变形） ｜ 弹层 原生机械垂直下拉（不做缩放——临界阻尼 `translateY(-10px→0)` 干脆滑落） ｜ 按钮态变 极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊） ｜ 报错 不抖动——弹出居中暗色 HUD 轻提示胶囊（`scale(0.94)` 干脆淡入） ｜ 通知 居中暗色半透 HUD 胶囊（`scale(0.94) → 1`，`160ms`，国民 App 经典模式） ｜ 展开 临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 整页与场景级动态契约：路由 方向感水平/层叠推入转场（带方向语义与速度连续性） ｜ 滚动 全屏/画廊阻尼吸附翻页（拖拽 `1:1` 跟手，松手按速度干净落页） ｜ 数据 `0ms` 乐观计数与状态微爆（不等接口返回先行反馈） ｜ 手势 `1:1` 跟手横滑/边缘返回（`touch-action: pan-y` 锁纵滑，超过 28% 或快速轻弹提交）
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS UIKit native navigation push (300ms critical-damp) + UIAlertController ActionSheet + edge swipe-back ｜ Android Jetpack Material bottom sheet (280ms FastOutSlowIn) + centered translucent Toast HUD ｜ 小程序 WeChat WXS / Skyline worklet (STRICT 0 setData inside touchmove) + padding-bottom: env(safe-area-inset-bottom)
- 重点招牌原语：
  1. 安全区底部 ActionSheet（bottom-sheet）：沿 translate3d(0,100%,0) 300ms 临界阻尼滑出，强制预留 env(safe-area-inset-bottom)
  2. 列表左滑快捷操作与 1:1 边缘右滑返回（swipe-action）：touch-action: pan-y 锁纵滑，松手按速度与 28% 阈值干脆落定
  3. 零缩放下拉菜单与居中 HUD 提示（tap-feedback）：下拉严格零缩放机械下落（220ms），报错弹居中暗色 HUD 不抖按钮
- 明确不要加动效（Do NOT Animate）：
  - 在 touchmove / pointermove 每帧高频调用 setData 或 setState — 严防小程序通信拥堵掉帧
  - 底部主 Tab（微信/通讯录/发现/我）切换动画 — 必须 0ms 瞬切
  - 移动端裸写 :hover 导致点按后灰色高亮粘滞不消，或忘记 env(safe-area-inset-bottom)
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · WeChat (微信) MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Xiaohongshu (小红书)</strong> — 图文内容优先的连续转场 — 瀑布流卡片无缝放大、干脆双击点赞爆裂、弹性图集翻页与跟手评论抽屉。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Xiaohongshu (小红书)」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：图文内容优先的连续转场 — 瀑布流卡片无缝放大、干脆双击点赞爆裂、弹性图集翻页与跟手评论抽屉。
- 时长与曲线：按压 75ms ｜ 微交互 150ms ｜ 浮层 240ms ｜ 上限 380ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.3s、阻尼 0.76、橡胶阻尼 c=0.55）
- 通用物理手感：按压 有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹） ｜ 弹层 俏皮立体弹跳落入（`scale(0.86) translateY(-10px) rotate(-1.5deg)` 带明显 Q 弹过冲） ｜ 按钮态变 3D 键帽下沉 + 成功瞬间弹性上跳庆祝（`scale(1→1.06→1)`） ｜ 报错 不抖动——弹出居中暗色 HUD 轻提示胶囊（`scale(0.94)` 干脆淡入） ｜ 通知 居中暗色半透 HUD 胶囊（`scale(0.94) → 1`，`160ms`，国民 App 经典模式） ｜ 展开 从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 整页与场景级动态契约：路由 连续共享元素 / 框架式视窗展开（`300–340ms` 缩放位移动态连续） ｜ 滚动 全屏/画廊阻尼吸附翻页（拖拽 `1:1` 跟手，松手按速度干净落页） ｜ 数据 `0ms` 乐观计数与状态微爆（不等接口返回先行反馈） ｜ 手势 带速度投影的多停靠半屏抽屉（`pos + v * 140ms`）配 `inert` 焦点隔离
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS iOS MatchedGeometryEffect masonry card -> detail zoom + Hero carousel + Bottom comment detent ｜ Android Compose SharedTransitionLayout image hero + NestedScroll comment bottom sheet ｜ 小程序 Skyline shared-element card hero + WXS optimistic double-tap heart burst (0ms lag)
- 重点招牌原语：
  1. 瀑布流卡片到详情无缝转场（shared-element）：封面通过 View Transition 或 FLIP（320ms）连续放大，支持下拉手势缩回原卡片
  2. 0ms 乐观点赞微爆（heart-burst-tap）：点赞即刻 0.85→1.24→1（220ms）干脆微爆并同步更新等宽数字计数，绝不等接口返回
  3. 双曲阻尼图集翻页与双停靠评论抽屉（snap-sheet）：图集越界 c=0.55 回弹，评论抽屉 70%/92% 停靠 1:1 跟手下拉
- 明确不要加动效（Do NOT Animate）：
  - 无限瀑布流滚动卡片逐张交错淡入 — 严重拖慢快速刷图并制造闪烁
  - 等接口成功再高亮红心或先放占位图后图片撑高卡片（必须提前锁死 aspect-ratio）
  - 几十张可见卡片同时挂连续扫光动画，导致低端机发热掉帧
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Xiaohongshu (小红书) MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>TikTok (抖音)</strong> — 全屏短视频物理吸附流 — 1:1 跟手纵滑吸附翻页、多连击双击飘心与边缘橡胶回弹。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「TikTok (抖音)」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：全屏短视频物理吸附流 — 1:1 跟手纵滑吸附翻页、多连击双击飘心与边缘橡胶回弹。
- 时长与曲线：按压 75ms ｜ 微交互 150ms ｜ 浮层 240ms ｜ 上限 380ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹） ｜ 弹层 俏皮立体弹跳落入（`scale(0.86) translateY(-10px) rotate(-1.5deg)` 带明显 Q 弹过冲） ｜ 按钮态变 3D 键帽下沉 + 成功瞬间弹性上跳庆祝（`scale(1→1.06→1)`） ｜ 报错 不抖动——弹出居中暗色 HUD 轻提示胶囊（`scale(0.94)` 干脆淡入） ｜ 通知 居中暗色半透 HUD 胶囊（`scale(0.94) → 1`，`160ms`，国民 App 经典模式） ｜ 展开 临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 整页与场景级动态契约：路由 方向感水平/层叠推入转场（带方向语义与速度连续性） ｜ 滚动 全屏/画廊阻尼吸附翻页（拖拽 `1:1` 跟手，松手按速度干净落页） ｜ 数据 `0ms` 乐观计数与状态微爆（不等接口返回先行反馈） ｜ 手势 iOS 双曲橡胶阻尼越界（`c=0.55`）+ 必绑 `pointercancel` 归位
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS iOS UIPageViewController / UIScrollView isPagingEnabled 1:1 vertical snap + rapid multi-tap heart overlay ｜ Android Compose VerticalPager 120Hz settle + hardware-accelerated heart burst particle fade ｜ 小程序 Skyline swiper vertical=true 1:1 snap + WXS double-tap optimistic count (zero setData per frame)
- 重点招牌原语：
  1. 全屏纵滑吸附翻页（snap-paging）：拖拽阶段 transition: none 1:1 跟手，松手按速度与阈值干净落页（320ms cubic-bezier(0.22,1,0.36,1)）
  2. 0ms 连击爆裂红心（heart-burst-tap）：每次点按/双击即刻原地弹出轻偏角度微爆红心并实时刷新 tabular-nums 计数
  3. 首尾越界双曲阻尼与底层胶囊（rubber-band）：越过首尾边界套用 c=0.55 双曲阻尼，错误提示弹出居中暗色 HUD 不晃按钮
- 明确不要加动效（Do NOT Animate）：
  - 切换全屏视频页时加超过 380ms 的慢速弹跳拖慢连续刷视频节奏
  - 双击点赞必须等后端接口成功才亮红心（必须 0ms 乐观反馈）
  - 底部安全区与右侧交互区（赞/评/藏）热区小于 44x44px
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · TikTok (抖音) MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Telegram</strong> — 120fps 即时通讯弹性 — 消息气泡上飞弹性落位、表情回应即时微爆与 1:1 右滑引用回复。（<code>上限 300ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Telegram」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：120fps 即时通讯弹性 — 消息气泡上飞弹性落位、表情回应即时微爆与 1:1 右滑引用回复。
- 时长与曲线：按压 70ms ｜ 微交互 140ms ｜ 浮层 220ms ｜ 上限 300ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹） ｜ 弹层 毛玻璃弹簧弹出（从触发角 `scale(0.88)` + 毛玻璃背景带弹性过冲展开） ｜ 按钮态变 干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡） ｜ 报错 经典 iOS 密码式三段高频阻尼横抖（`±9px → ±6px → ±3px`，`400ms`） ｜ 通知 顶部居中灵动岛式落入（`translateY(-14px) scale(0.90)` 弹簧药丸下坠） ｜ 展开 临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 整页与场景级动态契约：路由 方向感水平/层叠推入转场（带方向语义与速度连续性） ｜ 滚动 全屏/画廊阻尼吸附翻页（拖拽 `1:1` 跟手，松手按速度干净落页） ｜ 数据 `0ms` 乐观计数与状态微爆（不等接口返回先行反馈） ｜ 手势 `1:1` 跟手横滑/边缘返回（`touch-action: pan-y` 锁纵滑，超过 28% 或快速轻弹提交）
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS Telegram 120fps CADisplayLink message bubble upward spring launch + frosted spring-glass menus + c=0.55 ｜ Android Compose spring(dampingRatio = 0.76f) bubble insert + 1:1 swipe-to-reply row threshold ｜ 小程序 WXSS cubic-bezier(0.34,1.24,0.64,1) bubble entry + touch-action: pan-y swipe row + safe-area composer
- 重点招牌原语：
  1. 消息气泡弹性发送轨迹（message-launch）：发出瞬间沿 translateY(14px) scale(0.92)→1 在 220ms 轻弹入列，0ms 上屏绝不卡输入框
  2. 表情 Reaction 微爆与计数滚动（heart-burst-tap）：点击表情回应 0.85→1.2→1 干脆弹出，等宽数字即时更新
  3. 1:1 跟手滑扫引用（swipe-edge）：左滑单条气泡 1:1 露引用图标，超过阈值触发轻推回弹并自动聚焦输入框
- 明确不要加动效（Do NOT Animate）：
  - 等服务器 ACK 返回才把发出消息渲染进聊天列表（必须 0ms 乐观上屏）
  - 切换不同会话窗口加整页飞入过渡（必须 0ms 瞬切）
  - 在高频消息滚屏上加每条消息渐入延迟动画
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Telegram MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Lark (飞书)</strong> — 企业级多维协作效率 — 0ms 多维表/看板秒切、精准 2px 拖拽插槽线与克制的协同更新微闪。（<code>上限 300ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Lark (飞书)」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：企业级多维协作效率 — 0ms 多维表/看板秒切、精准 2px 拖拽插槽线与克制的协同更新微闪。
- 时长与曲线：按压 70ms ｜ 微交互 130ms ｜ 浮层 170ms ｜ 上限 300ms ｜ 入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹） ｜ 弹层 极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲） ｜ 按钮态变 原地干脆透明切换（`120ms`，不做上下滚字，零宽跳） ｜ 报错 不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃） ｜ 通知 底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`） ｜ 展开 利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约：路由 浮层弹出时底层背景轻微景深缩退（`scale(0.94–0.95)`）突出层级纵深 ｜ 滚动 吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排） ｜ 数据 实时单元格 / 行内 Diff 轻柔背景闪烁（`180–360ms` 语义提示，零重排） ｜ 手势 拖拽卡片轻微抬起阴影 + `0ms` 瞬贴 `2px` 目标插槽线
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS Native collaborative sheet push + instant Bitable view toggle + restrained 360ms remote update cell tint ｜ Android Compose fast tween(180) workspace drawer + crisp 2dp drop-line Kanban reorder ｜ 小程序 WXSS zero-shuffle table sort (0ms) + 2px Kanban insertion indicator + safe-area approval footer
- 重点招牌原语：
  1. 多维视图与看板秒切（tabs-direction）：列表/看板/甘特图切换内容 0ms 瞬达，只移动轻微顶部指示条（140ms）
  2. 实时协同单元格微闪（live-flash）：他人更新记录或跨列流转任务后，触发 320ms 淡蓝浅晕提醒且零布局跳变
  3. 零模糊极简浮层与 2px 拖拽线（drag-reorder）：菜单 160ms scale(0.98) 干脆贴点弹出，拖拽换列零抖动就位
- 明确不要加动效（Do NOT Animate）：
  - 千人大型多维表格排序或筛选时套用 FLIP 列表重排延迟（必须 0ms 立即更新）
  - 企业表单按钮加滑稽弹跳、报错晃动或慢速 >320ms 抽屉
  - IM 消息框或审批按钮缺失 min-w-0 + truncate 导致中英文混排撑爆卡片
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Lark (飞书) MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Things 3</strong> — 原生效率应用微交互典范 — 待办卡片行内优雅展开、清脆复选框回弹与顺滑拖拽排序手感。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Things 3」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：原生效率应用微交互典范 — 待办卡片行内优雅展开、清脆复选框回弹与顺滑拖拽排序手感。
- 时长与曲线：按压 80ms ｜ 微交互 150ms ｜ 浮层 240ms ｜ 上限 360ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹） ｜ 弹层 丝滑模糊形变浮出（`scale(0.92)` + `blur(5px→0)` 配高阻尼曲线） ｜ 按钮态变 干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡） ｜ 报错 经典 iOS 密码式三段高频阻尼横抖（`±9px → ±6px → ±3px`，`400ms`） ｜ 通知 底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`） ｜ 展开 弹簧阻尼展开（`320ms` 轻微过冲 + 灵动箭头翻转）+ `inert`
- 整页与场景级动态契约：路由 方向感水平/层叠推入转场（带方向语义与速度连续性） ｜ 滚动 不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏 ｜ 数据 `0ms` 乐观计数与状态微爆（不等接口返回先行反馈） ｜ 手势 拖拽卡片轻微抬起阴影 + `0ms` 瞬贴 `2px` 目标插槽线
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS SwiftUI inline row unfold + Magic Plus draggable spring drop target + gentle checkbox tick pop ｜ Android Compose animateContentSize task expansion + haptic drag-and-drop list reorder ｜ 小程序 WXSS grid-template-rows task detail unfold + physical card elevation lift on long-press drag
- 重点招牌原语：
  1. 待办卡片行内无缝展开（accordion）：点击条目后通过 grid-template-rows + 轻微纸张阴影抬起（280ms），绝不跳页割裂上下文
  2. 清脆复选框完成微爆（tactile-checkbox）：勾选瞬间 scale(0.86→1.14→1) 弹性打勾，延迟温和归档不打断连续勾选
  3. 高阻尼拖拽插槽（drag-reorder）：长按卡片轻抬阴影（scale 1.02），2px 目标线 0ms 瞬贴让位
- 明确不要加动效（Do NOT Animate）：
  - 勾选复选框瞬间立刻隐藏整行导致连点多条时点偏误删
  - 展开编辑面板时过渡 height 属性造成长列表文字抖动重排
  - 普通列表行悬停加夸张 3D 倾斜阴影（必须静默克制）
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Things 3 MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Vercel</strong> — 极简黑白开发者精密感 — 140–200ms 极细描边反馈、零弹跳部署状态与克制日志流。（<code>上限 300ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Vercel」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：极简黑白开发者精密感 — 140–200ms 极细描边反馈、零弹跳部署状态与克制日志流。
- 时长与曲线：按压 75ms ｜ 微交互 140ms ｜ 浮层 180ms ｜ 上限 300ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹） ｜ 弹层 极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲） ｜ 按钮态变 原地干脆透明切换（`120ms`，不做上下滚字，零宽跳） ｜ 报错 不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃） ｜ 通知 三层景深堆叠 Sonner 卡片（`scale 1 / 0.95 / 0.90`，悬停顺滑展开） ｜ 展开 利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约：路由 路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟） ｜ 滚动 吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排） ｜ 数据 表格排序、搜索过滤与行焦点 `0ms` 瞬时落定（禁止洗牌闪烁） ｜ 手势 桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS Mobile dashboard web/PWA: crisp <=240ms hairline fades + 0ms tab/log stream switches ｜ Android Compose monochrome bottom sheet + 36dp smart scroll lock on build logs ｜ 小程序 WXSS crisp 160ms hairline state transitions + 0ms route/deployment status tab switches
- 重点招牌原语：
  1. 零弹跳极简 Tab 指示器（tabs-direction）：指示胶囊 180ms 水平滑移，而面板内容坚持 0ms 瞬切零拖沓
  2. 三层景深 Sonner 堆叠提示（toast-stack）：前端主通知清晰在前、后两张缩微 0.95/0.90 潜伏，悬停平滑散开
  3. 零宽跳部署与复制态变按钮（state-button）：同格 Grid 叠放状态，140ms 退场 180ms 入场并锁定至少 400ms
- 明确不要加动效（Do NOT Animate）：
  - Tab 正文面板加滑动/淡入切页 — 仅动指示器，内容必须 0ms 瞬切
  - 构建日志流无脑锁死滚动条或筛选环境变量加列表重排动画（0ms 更新）
  - 彩色光斑背景、霓虹描边或弹簧过冲（破坏 Geist 黑白精密感）
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Vercel MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Raycast</strong> — 亚 160ms 启动器级极速手感 — 0ms 键盘聚焦、利落层级推入与专为效率狂人打磨的零滞后反馈。（<code>上限 240ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Raycast」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：亚 160ms 启动器级极速手感 — 0ms 键盘聚焦、利落层级推入与专为效率狂人打磨的零滞后反馈。
- 时长与曲线：按压 65ms ｜ 微交互 110ms ｜ 浮层 150ms ｜ 上限 240ms ｜ 入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹） ｜ 弹层 极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲） ｜ 按钮态变 极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊） ｜ 报错 不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃） ｜ 通知 底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`） ｜ 展开 利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约：路由 路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟） ｜ 滚动 不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏 ｜ 数据 表格排序、搜索过滤与行焦点 `0ms` 瞬时落定（禁止洗牌闪烁） ｜ 手势 桌面键盘与指针效率优先 — 不拦截额外拖拽手势
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS Raycast iOS Companion: 0ms keyboard search list filter + top-anchored command drawer ｜ Android Tablet/Mobile quick launcher: 140ms directional panel push + 0ms key navigation ｜ 小程序 Desktop-first pattern: 16vh anchored launcher + 0ms arrow selection & query filtering
- 重点招牌原语：
  1. 亚 160ms 命令 HUD 与顶部 16vh 锚定（command-palette）：前缀优先 0ms 过滤结果，↑↓ 键选中状态零动画直接跳焦
  2. 右下角 ⌘K 触发角贴点菜单（anchor-popover）：从 scale(0.97) translateY(6px) 150ms 利落弹出，Esc 无条件还原焦点
  3. 底部状态条紧凑 HUD 轻提示（toast-stack）：在底部状态栏轻量替换 150ms 确认文本（已复制/已执行），绝不遮挡搜索结果
- 明确不要加动效（Do NOT Animate）：
  - ↑↓ 方向键切换选中行时做滑动高亮动画 — 必须 0ms 瞬时响应连按
  - 静止不动的鼠标指针意外触发 hover 抢走键盘当前高亮（需 pointermove 门槛）
  - 任何 >240ms 的慢速弹层或弹性 Q 弹过冲 — 在启动器场景会显得卡顿发黏
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Raycast MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Airbnb</strong> — 温润款待感交互 — 房源卡片连续展开、顺滑筛选抽屉与克制的图片优先节奏。（<code>上限 400ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Airbnb」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：温润款待感交互 — 房源卡片连续展开、顺滑筛选抽屉与克制的图片优先节奏。
- 时长与曲线：按压 85ms ｜ 微交互 160ms ｜ 浮层 250ms ｜ 上限 400ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)（弹簧 response 0.34s、阻尼 0.84、橡胶阻尼 c=0.55）
- 通用物理手感：按压 有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹） ｜ 弹层 毛玻璃弹簧弹出（从触发角 `scale(0.88)` + 毛玻璃背景带弹性过冲展开） ｜ 按钮态变 干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡） ｜ 报错 极克制单次微震（`±3px`，`220ms`）配冷静红框提示 ｜ 通知 底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`） ｜ 展开 从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`
- 整页与场景级动态契约：路由 连续共享元素 / 框架式视窗展开（`300–340ms` 缩放位移动态连续） ｜ 滚动 营销叙事滚动逐段揭示（`once-only` 仅触发一次，交错延迟 `<=45ms` 封顶） ｜ 数据 `0ms` 乐观计数与状态微爆（不等接口返回先行反馈） ｜ 手势 带速度投影的多停靠半屏抽屉（`pos + v * 140ms`）配 `inert` 焦点隔离
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS Shared-element listing photo transition + spring-glass search filter sheet + optimistic wishlist pop ｜ Android Compose SharedElement card hero + ModalBottomSheet guest/date picker with safe insets ｜ 小程序 Skyline hero photo zoom + WXS horizontal gallery pager + env(safe-area-inset-bottom) booking bar
- 重点招牌原语：
  1. 房源搜索栏与详情无缝延展（shared-element）：顶部紧凑搜索胶囊 280–320ms 平滑展开为日期/人数面板并精准交接焦点
  2. 地图/房源多停靠抽屉（snap-sheet）：支持 18%/55%/92% 三档停靠，拖拽阶段 1:1 零过渡跟手，松手按速度投影落定（340ms）
  3. 毛玻璃春意弹层与心愿单红心（anchor-popover）：筛选项以 spring-glass（backdrop-filter: blur(22px) + scale(0.91)）弹簧展开，收藏红心 0.88→1.15→1 轻弹
- 明确不要加动效（Do NOT Animate）：
  - 日历月份或房客人数加减键快速连点 — 计数必须 0ms 立即更新，绝不排队等动画
  - 搜索网格里的静态房源卡加夸张上浮跳跃 — 保持卡片沉稳以突出实景摄影
  - 底部抽屉回弹时阻塞地图平移或缩放 — 所有手势必须随时可打断
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Airbnb MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Spotify</strong> — 暗黑触感影音流 — 80ms 播放/收藏按压棘轮、迷你播放器无缝展开与零重排律动频谱。（<code>上限 380ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Spotify」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：暗黑触感影音流 — 80ms 播放/收藏按压棘轮、迷你播放器无缝展开与零重排律动频谱。
- 时长与曲线：按压 80ms ｜ 微交互 150ms ｜ 浮层 220ms ｜ 上限 380ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹） ｜ 弹层 原生机械垂直下拉（不做缩放——临界阻尼 `translateY(-10px→0)` 干脆滑落） ｜ 按钮态变 原地干脆透明切换（`120ms`，不做上下滚字，零宽跳） ｜ 报错 不抖动——安静渐变切入行内重试态，零晃动干扰 ｜ 通知 底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`） ｜ 展开 临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 整页与场景级动态契约：路由 连续共享元素 / 框架式视窗展开（`300–340ms` 缩放位移动态连续） ｜ 滚动 吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排） ｜ 数据 `0ms` 乐观计数与状态微爆（不等接口返回先行反馈） ｜ 手势 iOS 双曲橡胶阻尼越界（`c=0.55`）+ 必绑 `pointercancel` 归位
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS UIKit 80ms play/like press detent + interactive swipe-up Now Playing mini-bar -> fullscreen sheet ｜ Android Compose BottomSheetScaffold mini-player expand + 60fps scaleY equalizer bars ｜ 小程序 WXSS compositor scaleY visualizer + 80ms touch-bar play detent + safe-area player bar
- 重点招牌原语：
  1. 触感播放棘轮按键（play-button-detent）：悬停 album 卡 150ms 抬起绿色播放圆钮，点击 80ms 按压到 scale(0.95) 回弹
  2. 零重排 scaleY 频谱（voice-wave）：仅通过 transform: scaleY()（transform-origin: bottom）驱动四根音柱，离屏或暂停自动静止
  3. 迷你播放器连续展开（shared-element）：320ms 临界阻尼延展为正在播放大卡，进度条拖拽 1:1 零延迟跟手
- 明确不要加动效（Do NOT Animate）：
  - 音轨进度条或音量滑块拖拽时加 CSS transition — 必须 transition: none 1:1 跟手
  - 用 height 属性驱动频谱跳动（每帧强制重排，必须用 transform: scaleY()）
  - 后台标签页或不可见区域继续空跑无限频谱动画消耗电量
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Spotify MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Notion</strong> — 安静克制的文档协作空间 — 150–200ms 轻柔浮现块控件、利落折叠大纲与零打扰写作体验。（<code>上限 300ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Notion」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：安静克制的文档协作空间 — 150–200ms 轻柔浮现块控件、利落折叠大纲与零打扰写作体验。
- 时长与曲线：按压 75ms ｜ 微交互 150ms ｜ 浮层 200ms ｜ 上限 300ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 平面色调按压高亮（轻度底色加深，几乎不做缩放变形） ｜ 弹层 编辑感墨水溶解（不做缩放——纯 `opacity 0→1` + `blur(3px→0)` 轻柔浮现） ｜ 按钮态变 极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊） ｜ 报错 不抖动——安静渐变切入行内重试态，零晃动干扰 ｜ 通知 底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`） ｜ 展开 利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约：路由 路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟） ｜ 滚动 不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏 ｜ 数据 表格排序、搜索过滤与行焦点 `0ms` 瞬时落定（禁止洗牌闪烁） ｜ 手势 拖拽卡片轻微抬起阴影 + `0ms` 瞬贴 `2px` 目标插槽线
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS Native block keyboard toolbar + quiet ink-dissolve slash menu + smooth toggle disclosure ｜ Android Compose calm 150ms block handle reveal + 2dp horizontal insertion guide on drag ｜ 小程序 WXSS writing calm: zero ambient clutter + 0ms page nav + grid-template-rows toggles
- 重点招牌原语：
  1. 折叠大纲与标注展开（accordion）：三角标 160ms 旋转 0deg→90deg，通过 grid-template-rows 0fr→1fr 无重排展开并附加 inert
  2. 零缩放墨水溶解弹层（anchor-popover）：从 translateY(-3px) + filter: blur(4px)→0 在 200ms 安静溶现，绝不弹跳缩放
  3. 无声块控件与 2px 拖拽线（drag-reorder）：块悬停/聚焦在 150ms 静默浮现 +/⋮⋮，拖拽放置提示线 0ms 瞬贴插槽
- 明确不要加动效（Do NOT Animate）：
  - 打字、光标移动或 Markdown 实时转换 — 必须保持 0ms 零延迟
  - 左侧大纲切换文档页面 — 必须 0ms 瞬切画布
  - 弹性过冲、报错摇晃按钮或装饰性渐变光斑 — 严格维持纸墨阅读专注感
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Notion MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Figma</strong> — 精密设计工具级空间响应 — 100–180ms 悬浮属性面板、热身提示组与 0ms 工具秒切手感。（<code>上限 280ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Figma」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：精密设计工具级空间响应 — 100–180ms 悬浮属性面板、热身提示组与 0ms 工具秒切手感。
- 时长与曲线：按压 65ms ｜ 微交互 120ms ｜ 浮层 170ms ｜ 上限 280ms ｜ 入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹） ｜ 弹层 极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲） ｜ 按钮态变 极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊） ｜ 报错 不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃） ｜ 通知 居中暗色半透 HUD 胶囊（`scale(0.94) → 1`，`160ms`，国民 App 经典模式） ｜ 展开 利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`
- 整页与场景级动态契约：路由 路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟） ｜ 滚动 吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排） ｜ 数据 表格排序、搜索过滤与行焦点 `0ms` 瞬时落定（禁止洗牌闪烁） ｜ 手势 拖拽卡片轻微抬起阴影 + `0ms` 瞬贴 `2px` 目标插槽线
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS Figma Mirror / iPad: 0ms tool select + touch-guarded toolbar popovers ｜ Android Figma Mobile prototype viewer: instant frame swap + c=0.55 boundary scroll pan ｜ 小程序 Instrument canvas parity: 400ms->0ms tooltip warmup group + 0ms marquee & tool swap
- 重点招牌原语：
  1. 工具栏热身 Tooltip 组（tooltip-group）：首个悬停静等 400ms 再出现（防扫过闪烁），热身期 300ms 内划过相邻工具 0ms 秒切
  2. 0ms 工具秒切与贴边检查器弹层（anchor-popover）：工具激活态 0ms 锁定，色彩/样式面板在触发旁 170ms 贴点弹出
  3. 数值条调节与折叠区块（accordion）：X/Y/W/H 数值拖拽 1:1 零过渡，右侧 Auto Layout 区块用 grid-template-rows 200ms 折叠
- 明确不要加动效（Do NOT Animate）：
  - 切换画布工具（V/F/R/T）或点击图层列表高亮加延迟动画 — 必须 0ms 立即生效
  - 每个工具栏图标各自设 300ms 延迟导致快速横扫时满屏气泡乱闪（必须共用热身状态）
  - 对数字滑块/取色器加弹性过冲 — 专业制图工具必须干脆可控
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Figma MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

<details>
<summary><strong>Shopify</strong> — 高转化电商触感 — 180–280ms 丝滑购物车抽屉、利落规格切换与零抖动等宽价格滚动。（<code>上限 360ms</code> · 展开一键复制 AI 指令）</summary>

```text
请按「Shopify」MOTION.md 动效气质升级当前界面（严格保留现有 DESIGN.md 视觉，只统一节奏、手感与克制底线）：

- 气质定位：高转化电商触感 — 180–280ms 丝滑购物车抽屉、利落规格切换与零抖动等宽价格滚动。
- 时长与曲线：按压 80ms ｜ 微交互 150ms ｜ 浮层 220ms ｜ 上限 360ms ｜ 入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 通用物理手感：按压 克制方向微推（`scale(0.97)` 按压 + 悬停时右箭头轻移 `2–3px`） ｜ 弹层 3D 透视折页展开（`perspective(700px) rotateX(-9deg) translateY(-6px)` 展平，`220ms`） ｜ 按钮态变 干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡） ｜ 报错 极克制单次微震（`±3px`，`220ms`）配冷静红框提示 ｜ 通知 右侧边缘水平滑入（`translateX(18px) → 0`，`220ms` 稳健减速） ｜ 展开 临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`
- 整页与场景级动态契约：路由 浮层弹出时底层背景轻微景深缩退（`scale(0.94–0.95)`）突出层级纵深 ｜ 滚动 吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排） ｜ 数据 等宽单数位垂直滚动（`240–300ms`），小数点与列宽全程纹丝不动 ｜ 手势 带速度投影的多停靠半屏抽屉（`pos + v * 140ms`）配 `inert` 焦点隔离
- Web ⇄ 移动端与原生通则：桌面端 :hover 严锁 @media (hover: hover) 且弹层锚定触发角；移动端/小程序零 hover、>=44px 热区、>4 选项切安全区 Bottom Sheet、报错避开软键盘、拖拽必绑 pointercancel（禁止 touchmove 调 setData）。
  · 原生映射：iOS Shop App: crisp SKU tap swap (0ms block checkout) + slide cart sheet + tabular subtotal roll ｜ Android Compose slide-over cart drawer + tabular-nums price updates + inline checkout errors ｜ 小程序 WeChat Retail MiniProgram: 0ms SKU switch + safe-area cart footer + scaleX loading bars
- 重点招牌原语：
  1. 零宽跳加购态变按钮（state-button）：同格 Grid 叠放加购/处理中/已加购/售罄四态，220ms 干净滑换，最少锁定 400ms
  2. 3D 透视折展浮层与侧滑购物车抽屉（bottom-sheet）：规格菜单从 perspective(640px) rotateX(-16deg) 折展，购物车抽屉沿 translate3d(100%,0,0) 300ms 滑出
  3. 等宽小计滚字（number-flow）：加减数量或优惠码变更时，仅变化数位 240ms 滚动，币种与小数点纹丝不动
- 明确不要加动效（Do NOT Animate）：
  - 加购动画播放期间锁死去结算（Checkout）按钮 — 结账入口任何时刻必须 0ms 可点
  - 商品网格做慢速 >400ms 整页延迟揭示 — 拖慢下单转化并隐藏商品
  - 商品图从原位置飞弧线丢进右上角购物车 — 既过时又拖慢连续选品
- 工程底线：仅动合成层（transform / opacity / grid-template-rows / stroke-dashoffset；禁 transition: all 与 width/height 过渡）；弹层禁 scale(0)；输入/排序/切 Tab 内容保持 0ms；补齐 :focus-visible、inert 与 prefers-reduced-motion: reduce；数字用 tabular-nums。

来源：awesome-motion-md · Shopify MOTION.md（零安装，直接粘贴给任意 AI）
```
</details>

## 8 套可选场景扩展包

<details>
<summary><strong>数据可视化与图表 (Data Viz & Charts)</strong> — 底线锚定的柱状生长、路径描边绘制、等宽数字连续滚动，以及零重排实时行情脉冲。（<code>core</code> · <code>上限 420ms</code>）</summary>

```text
请按「数据可视化与图表（Data Viz & Charts）」专业场景动效规范升级当前模块（严格保留原有 DESIGN.md 配色与字体，绝不套用无关控件的通用模板动画）：

- 适用级别：Core 核心级（适用于高频业务与日常交互主界面）
- 场景动态原则：底线锚定的柱状生长、路径描边绘制、等宽数字连续滚动，以及零重排实时行情脉冲。
- 时长阶梯：按压 70ms ｜ 微交互 140ms ｜ 入场 240ms ｜ 面板 360ms ｜ 硬上限 420ms
- 缓动曲线：入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 形变位移 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 代表参考产品：stripe, vercel, lark, perplexity
- 跨平台对照（Web / 移动端 / 原生）：
  · Web 与移动端取舍：桌面端严格使用 @media (hover: hover) 与触发角锚定；移动端砍掉 hover 气泡与原地多级下拉，改用安全区 Bottom Sheet、键盘顶置快捷栏/顶部报错条、>=44px 热区与 pointercancel 必回滚
  · iOS 原生实现：Swift Charts animated .interpolationMethod / strokeEnd (<=380ms) + .numericText() tabular transitions
  · Android Compose：Compose Canvas drawPath / animateFloatAsState(<=360ms) + monospace tabular Style
  · 小程序 WXS / Skyline：Canvas 2D / ECharts compositor scaleY bars + 0ms sort/filter + crisp color tint updates
- 本域覆盖全组件与交互流（共 13 项）：Bar Chart (Vertical/Horizontal) · Sparkline / Area Trendline · KPI Progress Ring / Gauge · Pie / Donut / Stacked Segment · Multi-Series Toggle & Axis Rescale · Scatter / Bubble Zoom & Pan · Live Ticker / Table Cell · Dense Data Table Sort / Filter · Expandable Table Detail Row · Table Column Resize & Sticky Shadow · Bulk Selection Floating Action Bar · Crosshair & Chart Tooltip · Chart / Table Skeleton Settle
- 核心原语规范：
  1. 底线生长柱图（bar-grow）：transform-origin 锚定 bottom center，仅动 scaleY(0.02→1)，相邻柱体交错 <=35ms（禁止直接过渡 height 触发重排）
  2. 路径描边折线（sparkline-draw）：SVG path 驱动 stroke-dashoffset 在 <=420ms 内顺畅绘出，切换季度/维度时直接丝滑插值过渡
  3. 环形进度指标（progress-ring）：圆弧 stroke-dashoffset 搭配圆心 tabular-nums 百分比同步到位，零旋转晕眩
  4. 实时数据微闪（cell-flash）：行情或协同数值变动后触发 240–360ms 语义底色微闪（涨绿/跌红），列宽与小数点纹丝不动
  5. 等宽数字滚轮（number-flow）：仅变化数位独立垂直滚动 240ms，配合 font-variant-numeric: tabular-nums 杜绝表格列宽抖动
- 明确不要加动效（Do NOT Animate）：
  - 表格排序、搜索过滤与跨维度切 tab — 行顺序必须 0ms 瞬时落定，严禁整表 FLIP 洗牌重排
  - 静态 KPI 卡片或图表的无限循环呼吸动画 — 数据区必须绝对冷静以保障可读性
  - 柱状图与环图 Hover 十字准线/提示浮层延迟 — 指针跟随必须 0ms 贴手响应，不带拖泥带水延迟
  - 使用 height / width / top 驱动柱状图或折线容器增长 — 必须全部走合成层 scaleY 与 SVG 描边属性
- 工程底线：仅动合成层属性（transform / opacity / stroke-dashoffset / grid-template-rows；禁止 transition: all 与 width/height 过渡）；所有 :hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；数字用 tabular-nums；flex/grid 长文本加 min-w-0 + truncate。

来源：awesome-motion-md · 数据可视化与图表 Pattern MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>表单与校验交互 (Forms & Validation)</strong> — 27 项 Web + 移动端双轨全链路表单标准 — 覆盖 21 项通用表单与流转 + 6 大标杆移动端原生表单模式（iOS 拉长开关、键盘顶置栏、Stripe 折叠结账、美团展开步进、三级半屏联动、Airbnb 聚焦卡片）与必做/必砍取舍。（<code>core</code> · <code>上限 380ms</code>）</summary>

```text
请按「表单与校验交互（Forms & Validation）」专业场景动效规范升级当前模块（严格保留原有 DESIGN.md 配色与字体，绝不套用无关控件的通用模板动画）：

- 适用级别：Core 核心级（适用于高频业务与日常交互主界面）
- 场景动态原则：27 项 Web + 移动端双轨全链路表单标准 — 覆盖 21 项通用表单与流转 + 6 大标杆移动端原生表单模式（iOS 拉长开关、键盘顶置栏、Stripe 折叠结账、美团展开步进、三级半屏联动、Airbnb 聚焦卡片）与必做/必砍取舍。
- 时长阶梯：按压 70ms ｜ 微交互 140ms ｜ 入场 200ms ｜ 面板 280ms ｜ 硬上限 380ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.25, 1, 0.5, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 代表参考产品：stripe, linear, apple, shopify
- 跨平台对照（Web / 移动端 / 原生）：
  · Web 与移动端取舍：桌面端严格使用 @media (hover: hover) 与触发角锚定；移动端砍掉 hover 气泡与原地多级下拉，改用安全区 Bottom Sheet、键盘顶置快捷栏/顶部报错条、>=44px 热区与 pointercancel 必回滚
  · iOS 原生实现：SwiftUI FocusState + .animation(.easeOut(0.18)) inline error + UITextContentType.oneTimeCode
  · Android Compose：Compose AnimatedVisibility(expandVertically 180ms) inline errors + OutlinedTextField ring
  · 小程序 WXS / Skyline：WXSS grid-template-rows errors + >=16px input font + env(safe-area-inset-bottom) submit dock
- 本域覆盖全组件与交互流（共 27 项）：Text Input / Textarea · Floating Label · Async Field Validation · Switch / Checkbox / Radio · Indeterminate Checkbox (Tri-State) · Select & Searchable Combobox · Multi-Select & Tag Chips Input · Date / DateRange / Time Picker · Cascader / Region Drill-Down · Auto-Grow Textarea, Counter & Password Peek · Slider, Dual Range & Rating Stars · Multi-File Upload Queue & Thumbnails · OTP / Passcode Row · Inline Validation Error · Scroll-to-First-Error & Error Summary · Conditional Fields Block · Dynamic Form Array (Add / Remove Row) · Multi-Step Form Wizard · Dirty State / Unsaved Changes Bar & Autosave · Mobile Virtual Keyboard & Sticky Submit · Submit State Button & Form Skeleton · iOS Stretch Switch & Grouped Row · Keyboard-Docked Accessory & Top Error · Adaptive Payment / Method Accordion · Morphing Cart Stepper (`+ -> - 1 +`) · Half-Screen 3-Level Region Cascader · Collapsible Focus-Card Form (`Where/When/Who`)
- 核心原语规范：
  1. 异步查重与竞态中止（async-field-validation）：键入 0ms 直出，停顿 300ms 后在固定右侧图标槽展示校验中与 ✓/✗ 态变，重新输入瞬间取消在途状态绝不闪旧结果
  2. Tag 多选芯片与双步退格（tag-chip-input）：选中以 scale(0.92→1) 轻柔入位；空输入框首按 Backspace 先高亮末尾芯片防误删，再按一次移除
  3. 零跳变行内错态与条件联动（inline-error-grid / conditional-form-flow）：报错与条件联动字段块统一经 grid-template-rows: 0fr→1fr（180–220ms）展开并切换 inert，绝不顶跳下方按钮
  4. 长表单错项自动定位（scroll-to-first-error）：提交拦截时平滑滚至首个未通过字段并预留 scroll-margin-top 避开吸顶导航，到位后触发单次高对比聚焦脉冲
  5. 脏数据悬浮保存条（dirty-unsaved-bar）：任意字段修改后从底部安全区弹性升起 Unsaved Changes 栏（放弃/保存），未保存切走时轻微提示，自动保存态零宽跳静默切换
  6. OTP 阻尼横抖与移动端键盘避让（otp-entry-shake / keyboard-dock）：验证码输错仅轻抖 OTP 行（±9px→±3px，380ms）；移动端与小程序贴合 visualViewport 避让虚拟键盘并守卫 env(safe-area-inset-bottom)
- 明确不要加动效（Do NOT Animate）：
  - 输入框按键回显、字符增删与自动撑高打字过程 — 必须 0ms 原生直出，绝不加输入延迟
  - 提交失败时晃动整张表单卡片或直接 display:none 硬插报错导致提交按钮瞬间下坠
  - 忽略异步校验竞态（用户继续打字后旧请求的错误态延迟回写覆盖新输入）
  - 条件联动字段块或动态增减行直接无过渡硬插 DOM，或收起后未挂 inert 导致键盘 Tab 误入隐藏输入框
  - 移动端输入框字号小于 16px 引发 iOS 自动缩放，或底部提交栏未避让软键盘与安全区遮挡报错文本
- 工程底线：仅动合成层属性（transform / opacity / stroke-dashoffset / grid-template-rows；禁止 transition: all 与 width/height 过渡）；所有 :hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；数字用 tabular-nums；flex/grid 长文本加 min-w-0 + truncate。

来源：awesome-motion-md · 表单与校验交互 Pattern MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>基础控件与交互反馈 (Controls & Feedback)</strong> — 三档按压触感光谱、触发角锚定弹出菜单、三层景深堆叠通知、400ms→0ms 热身提示组与分级错态反馈。（<code>core</code> · <code>上限 360ms</code>）</summary>

```text
请按「基础控件与交互反馈（Controls & Feedback）」专业场景动效规范升级当前模块（严格保留原有 DESIGN.md 配色与字体，绝不套用无关控件的通用模板动画）：

- 适用级别：Core 核心级（适用于高频业务与日常交互主界面）
- 场景动态原则：三档按压触感光谱、触发角锚定弹出菜单、三层景深堆叠通知、400ms→0ms 热身提示组与分级错态反馈。
- 时长阶梯：按压 75ms ｜ 微交互 130ms ｜ 入场 180ms ｜ 面板 260ms ｜ 硬上限 360ms
- 缓动曲线：入场 cubic-bezier(0.16, 1, 0.3, 1) ｜ 形变位移 cubic-bezier(0.22, 1, 0.36, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 代表参考产品：linear, duolingo, apple, stripe, figma
- 跨平台对照（Web / 移动端 / 原生）：
  · Web 与移动端取舍：桌面端严格使用 @media (hover: hover) 与触发角锚定；移动端砍掉 hover 气泡与原地多级下拉，改用安全区 Bottom Sheet、键盘顶置快捷栏/顶部报错条、>=44px 热区与 pointercancel 必回滚
  · iOS 原生实现：UIKit button scale(0.95) detent + SwiftUI Menu corner spring + Top toast pill
  · Android Compose：Compose indication scale/ripple + DropdownMenu corner expand + Snackbar host
  · 小程序 WXS / Skyline：WXSS :active button feedback + centered translucent Toast HUD + zero sticky hover
- 本域覆盖全组件与交互流（共 13 项）：Primary / Secondary Button · Split Button & Dropdown Trigger · Zero-Jump State Button · Copy-to-Clipboard Icon Morph · Destructive Confirm / Hold-to-Confirm · Popover / Dropdown Menu · Context Menu (Right-Click / Long-Press) · Toolbar Tooltip Group · Stacked Toast (Sonner) · Inline Alert Banner · Notification Badge / Counter Dot · Progress Bar (Determinate / Indeterminate) · Floating Action Button (FAB) Speed-Dial
- 核心原语规范：
  1. 三档触感按压光谱（tactile-press-spectrum）：区分极简棘轮（scale 0.985 / 70ms）、3D 实体键帽下沉（translateY 3px）与苹果压感回弹（scale 0.95）
  2. 触发角锚定菜单（anchor-popover）：严格将 transform-origin 设在触发角，从 scale(0.88–0.98) 轻快展开（严禁从 center 或 scale(0) 弹起）
  3. 三层景深堆叠通知（toast-stack）：最多保留 3 层（scale 1 / 0.95 / 0.90），悬停顺滑扇形展开，支持拖拽速度阈值滑动关闭
  4. 工具栏热身提示组（tooltip-warmup-group）：首个悬停静默等待 400ms，热身后 300ms 窗口内划过相邻图标 0ms 秒切提示框
  5. 分级报错光谱（error-gradient）：效率工具用零抖动红边脉冲，支付交互用单次 ±3px 微震，消费应用才用弹性晃动
- 明确不要加动效（Do NOT Animate）：
  - 弹窗或下拉菜单使用 transform: scale(0) 或居中放大 — 丢失空间来源指向且显廉价
  - 无 @media (hover: hover) 保护的 :hover 悬停变色或阴影 — 移动端点击后会卡死粘滞高亮
  - 使用 CSS transition: all 敷衍按钮或开关过渡 — 容易误带宽高与阴影重绘
  - 无上限连弹十几条 Toast 通知占满整屏 — 超过 3 层必须折叠或淘汰最旧卡片
- 工程底线：仅动合成层属性（transform / opacity / stroke-dashoffset / grid-template-rows；禁止 transition: all 与 width/height 过渡）；所有 :hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；数字用 tabular-nums；flex/grid 长文本加 min-w-0 + truncate。

来源：awesome-motion-md · 基础控件与交互反馈 Pattern MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>页面转场与空间布局 (Layout & Transitions)</strong> — 背景景深缩退（Peek 视窗）、grid-template-rows 流体高度托盘、方向感 Tab 滑块与顶部 16vh 锚定指令面板。（<code>core</code> · <code>上限 400ms</code>）</summary>

```text
请按「页面转场与空间布局（Layout & Transitions）」专业场景动效规范升级当前模块（严格保留原有 DESIGN.md 配色与字体，绝不套用无关控件的通用模板动画）：

- 适用级别：Core 核心级（适用于高频业务与日常交互主界面）
- 场景动态原则：背景景深缩退（Peek 视窗）、grid-template-rows 流体高度托盘、方向感 Tab 滑块与顶部 16vh 锚定指令面板。
- 时长阶梯：按压 80ms ｜ 微交互 150ms ｜ 入场 240ms ｜ 面板 340ms ｜ 硬上限 400ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.32, 0.72, 0, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 代表参考产品：family, arc, things, xiaohongshu, notion
- 跨平台对照（Web / 移动端 / 原生）：
  · Web 与移动端取舍：桌面端严格使用 @media (hover: hover) 与触发角锚定；移动端砍掉 hover 气泡与原地多级下拉，改用安全区 Bottom Sheet、键盘顶置快捷栏/顶部报错条、>=44px 热区与 pointercancel 必回滚
  · iOS 原生实现：SwiftUI MatchedGeometryEffect + NavigationStack push + Fluid sheet detents
  · Android Compose：Compose AnimatedContent + SharedTransitionLayout + Predictive back scale
  · 小程序 WXS / Skyline：WXSS grid-template-rows fluid trays + 2px DnD drop lines + Skyline shared hero
- 本域覆盖全组件与交互流（共 12 项）：Peek Modal / Dialog · Stacked / Nested Dialogs · Slide-Over Inspector Drawer · Collapsible Sidebar & Split Resizer · Fluid-Height Step Tray · Segmented Tabs · Breadcrumb / Sub-Route Drill-Down · Command Palette (`⌘K`) · Filterable Grid / Masonry Reflow · Shared Media Lightbox Zoom · Drag-and-Drop Reorder · Marquee Box & Handles
- 核心原语规范：
  1. 景深缩退视窗（peek-depth-scale）：Peek/弹窗弹出时底层父画布退至 scale(0.95) 配合圆角微收与原生 inert 聚焦隔离，关闭无条件恢复触发焦点
  2. 真实流体高度托盘（fluid-height-tray）：多步确认与明细展开严格经由 CSS grid-template-rows (0fr→1fr) 在 320ms 内丝滑撑高/回缩，绝不动画 height
  3. 方向感 Tab 药丸（sliding-tab-pill）：仅激活背景药丸以 200ms 沿 translateX 滑向目标标签，下方正文内容保持 0ms 瞬切零拖影
  4. 顶部锚定指令面板（command-palette-anchor）：padding-top: min(16vh, 120px) 顶部锚定，搜词过滤减行时输入框位置纹丝不动
  5. 卡片连续展开（shared-card-expand）：列表项展开或进入详情时维持视觉锚点连续，首帧就以自然高度呈现而非从 0px 撑开
- 明确不要加动效（Do NOT Animate）：
  - 过渡 CSS height / max-height 属性实现面板与抽屉伸缩 — 会引起严重布局重排掉帧
  - 导航栏/工作区 Tab 切换把整块正文文字做 300ms+ 交叉淡入延迟 — 正文切换必须 0ms 跟手
  - 模态层开启期间未对底层页面加 inert — 键盘 Tab 会漏进半暗化的背景按钮
  - 居中垂直定位指令面板（top: 50%） — 筛选列表缩减时搜索框会剧烈上下跳动
- 工程底线：仅动合成层属性（transform / opacity / stroke-dashoffset / grid-template-rows；禁止 transition: all 与 width/height 过渡）；所有 :hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；数字用 tabular-nums；flex/grid 长文本加 min-w-0 + truncate。

来源：awesome-motion-md · 页面转场与空间布局 Pattern MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>滚动编排与官网叙事 (Scroll & Editorial)</strong> — 仅触发一次的章节揭示（交错 <=45ms 封顶）、1:1 跟手滚动进度与克制吸顶描边抬升，零滚动劫持。（<code>core</code> · <code>上限 440ms</code>）</summary>

```text
请按「滚动编排与官网叙事（Scroll & Editorial）」专业场景动效规范升级当前模块（严格保留原有 DESIGN.md 配色与字体，绝不套用无关控件的通用模板动画）：

- 适用级别：Core 核心级（适用于高频业务与日常交互主界面）
- 场景动态原则：仅触发一次的章节揭示（交错 <=45ms 封顶）、1:1 跟手滚动进度与克制吸顶描边抬升，零滚动劫持。
- 时长阶梯：按压 80ms ｜ 微交互 160ms ｜ 入场 260ms ｜ 面板 380ms ｜ 硬上限 440ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.16, 1, 0.3, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 代表参考产品：framer, apple, stripe, tiktok
- 跨平台对照（Web / 移动端 / 原生）：
  · Web 与移动端取舍：桌面端严格使用 @media (hover: hover) 与触发角锚定；移动端砍掉 hover 气泡与原地多级下拉，改用安全区 Bottom Sheet、键盘顶置快捷栏/顶部报错条、>=44px 热区与 pointercancel 必回滚
  · iOS 原生实现：UIScrollView passive delegate progress + ScrollTransition vertical opacity/offset
  · Android Compose：Compose LazyColumn scroll state 1:1 graphicsLayer progress + once-only reveal
  · 小程序 WXS / Skyline：WXSS IntersectionObserver once-only reveals (<=45ms stagger) + native momentum scroll
- 本域覆盖全组件与交互流（共 10 项）：Reading Progress Bar · Editorial Section Chapter · Sticky Header & Scroll Fade · Hero Headline Phrases · Horizontal Snap Carousel / Strip · TOC ScrollSpy Active Pill · Back-to-Top Floating Button · Sticky Split-Panel Chapter Swap · Infinite Scroll / Load-More Sentinel · Bounded Parallax Depth Layer
- 核心原语规范：
  1. 1:1 跟手进度条与视差（scroll-progress-bar）：顶部阅读进度条严格通过 transform: scaleX(progress)（transform-origin: left）由滚动偏移 1:1 驱动，绝不劫持滚轮惯性
  2. 仅触发一次章节揭示（once-only-reveal）：IntersectionObserver 进入视窗后以 translateY(16px)→0 + opacity 280ms 揭示；相邻元素交错 <=45ms 封顶且永不二次隐藏
  3. 克制吸顶与边缘渐变（sticky-header-elevation）：滚过 8px 触发吸顶栏发丝描边（160ms）；横滑长廊两侧用 CSS mask 渐隐羽化，到边界自动归零
  4. 克制 Hero 词组编排（hero-word-choreography）：首屏大标题按行或短语 <=3 批稳健上浮（<=400ms），不打字机逐字延迟阻碍阅读
- 明确不要加动效（Do NOT Animate）：
  - 滚动劫持（Scroll Hijacking）覆盖浏览器原生鼠标滚轮或触控板惯性物理 — 读者必须 100% 掌控滚动速度
  - 向下滚露出、向上滚回时再次隐藏触发重复入场（once-only=false） — 回看文档时来回闪烁极度扰人
  - 长列表或栅格使用超过 45ms 的阶梯交错延迟（total > 300ms） — 下半屏内容迟迟不出现像页面卡死
  - 在 dense SaaS 后台表格或表单页强加滚动揭示 — 仅限官网、编辑长文与展示型落地页使用
- 工程底线：仅动合成层属性（transform / opacity / stroke-dashoffset / grid-template-rows；禁止 transition: all 与 width/height 过渡）；所有 :hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；数字用 tabular-nums；flex/grid 长文本加 min-w-0 + truncate。

来源：awesome-motion-md · 滚动编排与官网叙事 Pattern MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>手势物理与移动端 (Gestures & Mobile)</strong> — iOS 双曲橡胶阻尼越界（c=0.55）、1:1 跟手滑动操作、带速度投影的半屏抽屉与 pointercancel 必回弹规范。（<code>core</code> · <code>上限 420ms</code>）</summary>

```text
请按「手势物理与移动端（Gestures & Mobile）」专业场景动效规范升级当前模块（严格保留原有 DESIGN.md 配色与字体，绝不套用无关控件的通用模板动画）：

- 适用级别：Core 核心级（适用于高频业务与日常交互主界面）
- 场景动态原则：iOS 双曲橡胶阻尼越界（c=0.55）、1:1 跟手滑动操作、带速度投影的半屏抽屉与 pointercancel 必回弹规范。
- 时长阶梯：按压 85ms ｜ 微交互 160ms ｜ 入场 260ms ｜ 面板 360ms ｜ 硬上限 420ms
- 缓动曲线：入场 cubic-bezier(0.32, 0.72, 0, 1) ｜ 形变位移 cubic-bezier(0.34, 1.22, 0.64, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 代表参考产品：apple, wechat, telegram, airbnb, tiktok
- 跨平台对照（Web / 移动端 / 原生）：
  · Web 与移动端取舍：桌面端严格使用 @media (hover: hover) 与触发角锚定；移动端砍掉 hover 气泡与原地多级下拉，改用安全区 Bottom Sheet、键盘顶置快捷栏/顶部报错条、>=44px 热区与 pointercancel 必回滚
  · iOS 原生实现：UIScrollView rubber-band c=0.55 + UISheetPresentationController velocity projection
  · Android Compose：Compose AnchoredDraggable + ModalBottomSheet + NestedScroll edge overscroll
  · 小程序 WXS / Skyline：WXS / Skyline worklet 1:1 drag (0 touchmove setData) + env(safe-area-inset-bottom)
- 本域覆盖全组件与交互流（共 10 项）：Rubber-Band Overscroll · Swipe-to-Reveal / Delete Row · Damped Pull-to-Refresh · Snap Bottom ActionSheet · Bottom Tab Bar Tap · Long-Press Preview & Context Menu · Pinch-to-Zoom & Double-Tap Media · Interactive Edge-Back Swipe · Floating Draggable Bubble / PiP · Mobile Virtual Keyboard & Bottom Dock
- 核心原语规范：
  1. 双曲橡胶阻尼越界（rubber-band-c055）：拖拽过程 transition: none 保持 1:1 跟手，越界后按苹果公式 (x*0.55*dim)/(dim+0.55*|x|) 收敛，且必须监听 pointercancel 归位
  2. 列表行 1:1 横滑操作（swipe-row-action）：加 touch-action: pan-y 锁住纵向滚动，划过 >28% 或快速轻弹提交锁定操作，其余干净弹回
  3. 阻尼下拉刷新（pull-to-refresh-damp）：随拉距线性增大阻尼，跨过触发阈值给一次轻触感提示后回停在刷新态高度，结束后平稳收拢
  4. 多停靠速度投影抽屉（snap-bottom-sheet）：松手按 pos + velocity * 140ms 投影落向最近停靠档（peek/half/full），背景加 inert
  5. 安全区与小程序红线（safe-area-discipline）：底部动作条必加 env(safe-area-inset-bottom)；小程序/WebView 严禁在 touchmove 里高频 setData
- 明确不要加动效（Do NOT Animate）：
  - 忘记监听 pointercancel / touchcancel 导致手机切后台或来电打断后界面卡死在半拉位置
  - 使用线性越界阻尼（x * 0.5）或无上限平方根拉伸 — 手感飘软失真
  - 在 touchmove / pointermove 高频路径里直接调用框架 setData / setState — 必须只更新 CSS 变量或 Worklet
  - 移动端样式里写未被 @media (hover: hover) 保护的 :hover 或小于 44×44px 的触控按钮
- 工程底线：仅动合成层属性（transform / opacity / stroke-dashoffset / grid-template-rows；禁止 transition: all 与 width/height 过渡）；所有 :hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；数字用 tabular-nums；flex/grid 长文本加 min-w-0 + truncate。

来源：awesome-motion-md · 手势物理与移动端 Pattern MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>AI 与流式多模态 (AI & Multimodal)</strong> — 220ms 墨水柔显流式输出、36px 不抢滚轮智能锁底、自动收起思考块、三态语音球体与生成式 UI 渐清显影。（<code>core</code> · <code>上限 380ms</code>）</summary>

```text
请按「AI 与流式多模态（AI & Multimodal）」专业场景动效规范升级当前模块（严格保留原有 DESIGN.md 配色与字体，绝不套用无关控件的通用模板动画）：

- 适用级别：Core 核心级（适用于高频业务与日常交互主界面）
- 场景动态原则：220ms 墨水柔显流式输出、36px 不抢滚轮智能锁底、自动收起思考块、三态语音球体与生成式 UI 渐清显影。
- 时长阶梯：按压 75ms ｜ 微交互 140ms ｜ 入场 220ms ｜ 面板 320ms ｜ 硬上限 380ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.25, 1, 0.5, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 代表参考产品：claude, chatgpt, cursor, perplexity, v0
- 跨平台对照（Web / 移动端 / 原生）：
  · Web 与移动端取舍：桌面端严格使用 @media (hover: hover) 与触发角锚定；移动端砍掉 hover 气泡与原地多级下拉，改用安全区 Bottom Sheet、键盘顶置快捷栏/顶部报错条、>=44px 热区与 pointercancel 必回滚
  · iOS 原生实现：SwiftUI smooth chunk opacity + ScrollViewReader respect user upward drag >36pt
  · Android Compose：Compose LazyColumn userScrollEnabled smart follow + animated Voice Orb scale
  · 小程序 WXS / Skyline：WXSS 220ms appended span fade + scroll-view smart lock + bottom composer safe-area
- 本域覆盖全组件与交互流（共 10 项）：Token / Prose Stream · Multi-Modal Prompt Composer · Thinking Accordion · Tool-Call / Agent Execution Timeline · Compositor Voice Orb · Streaming Artifact / Split Canvas · Inline Citation Hover Preview · Regenerate / Branch Version Switch · Inline Code Diff & UI Emerge · Progressive Image / Media Generation
- 核心原语规范：
  1. 220ms 柔显与 36px 不抢滚轮（ink-stream-36px-lock）：每个到达的流式 Chunk 追加为不可变行内节点，经 220ms 去模糊柔显平滑网络抖动；用户上翻超出 36px 立即解除自动滚底
  2. 三态合成层语音球体（voice-orb-states）：聆听 / 思考 / 播报三态仅靠规模与频率微调平滑过渡，严禁炫耀性 blur-3xl 紫蓝光斑与重绘滤镜
  3. 自动收起思考过程（thinking-auto-collapse）：推理阶段展开展示进程，首字作答落地瞬间经 grid-template-rows 轻柔收拢且不顶跳已有正文
  4. 生成式 UI 渐清显影（blur-to-sharp-emerge）：流式生成组件画布以 blur(6px)→0 + opacity 280ms 柔和落地，切预览/源码 Tab 保持 0ms
  5. 行内代码 Diff 采纳微闪（inline-diff-flash）：0ms 弹出幽灵补全，确认/拒绝仅给变动行 260ms 绿/红极轻底色脉冲，代码行数与缩进纹丝不动
- 明确不要加动效（Do NOT Animate）：
  - 在用户手动向上滚动重读历史时强行把滚动条拉回底部 — AI 产品第一大负向体验
  - 每收到一个新 Token 就重写整段容器 innerHTML — 破坏用户正在拖选复制文字的选区并引发高度闪烁
  - 装饰性紫蓝渐变背景或巨型 blur-3xl 发光球遮挡对话核心内容
  - 在高频编程 IDE（类 Cursor）对行内补全或文件树加慢速滑动延迟 — 补全提示必须 0ms 直出
- 工程底线：仅动合成层属性（transform / opacity / stroke-dashoffset / grid-template-rows；禁止 transition: all 与 width/height 过渡）；所有 :hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；数字用 tabular-nums；flex/grid 长文本加 min-w-0 + truncate。

来源：awesome-motion-md · AI 与流式多模态 Pattern MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>

<details>
<summary><strong>3D 空间与光影材质 (3D Spatial & Glass)</strong> — Showcase 展示级规范：阻尼 3D 指针倾角卡片、高光扫光层、双面 3D 机械翻转与毛玻璃光学折射（严禁用于日常表单列表）。（<code>showcase</code> · <code>上限 440ms</code>）</summary>

```text
请按「3D 空间与光影材质（3D Spatial & Glass）」专业场景动效规范升级当前模块（严格保留原有 DESIGN.md 配色与字体，绝不套用无关控件的通用模板动画）：

- 适用级别：Showcase 展示级（仅限 Hero 主视觉 / 会员卡片 / 落地页焦点，严禁用于高频表单、表格或日常工作流）
- 场景动态原则：Showcase 展示级规范：阻尼 3D 指针倾角卡片、高光扫光层、双面 3D 机械翻转与毛玻璃光学折射（严禁用于日常表单列表）。
- 时长阶梯：按压 90ms ｜ 微交互 180ms ｜ 入场 280ms ｜ 面板 380ms ｜ 硬上限 440ms
- 缓动曲线：入场 cubic-bezier(0.22, 1, 0.36, 1) ｜ 形变位移 cubic-bezier(0.16, 1, 0.3, 1) ｜ 退场 cubic-bezier(0.4, 0, 1, 1)
- 代表参考产品：apple, framer, arc, stripe
- 跨平台对照（Web / 移动端 / 原生）：
  · Web 与移动端取舍：桌面端严格使用 @media (hover: hover) 与触发角锚定；移动端砍掉 hover 气泡与原地多级下拉，改用安全区 Bottom Sheet、键盘顶置快捷栏/顶部报错条、>=44px 热区与 pointercancel 必回滚
  · iOS 原生实现：SwiftUI .rotation3DEffect (<=10deg) + .glassEffect() Material (Hero Showcase only)
  · Android Compose：Compose graphicsLayer(cameraDistance, rotationX/Y <=10f) + RenderEffect blur
  · 小程序 WXS / Skyline：Low-overhead frosted glass card; auto-disable 3D tilt on low-tier WebViews
- 本域覆盖全组件与交互流（共 9 项）：Pointer 3D Tilt Card · Perspective Layered Hero Stack · Metallic Specular Sheen · Mechanical 3D Card Flip · Liquid Glass Refraction · Bounded Magnetic Hero CTA · Scroll-Coupled 3D Product Stage · Interactive Glass Lens / Spotlight · Ambient Specular Border Trace
- 核心原语规范：
  1. 阻尼 3D 指针倾角卡（pointer-3d-tilt-card）：使用 perspective(900px) rotateX/rotateY 严格限幅在 ±10deg 内随指针微倾，移出后平滑归零；手机端提供离散倾角按钮不强制陀螺仪
  2. 指针跟随高光扫光（holo-sheen-layer）：高光层仅跟 --mx / --my 更新 radial-gradient 位置且保持低透明度（<=0.22），克制金属钛金/暖琥珀调，绝不用俗套紫蓝霓虹
  3. 双面 3D 机械翻转（mechanical-flip-card）：preserve-3d + backface-visibility: hidden 实现干脆翻转（rotateY 180deg 或翻页钟式 rotateX，<=420ms），正反面均保持文字可聚焦可读
  4. 液态毛玻璃光学折射（liquid-glass-refraction）：backdrop-filter: blur(18px) saturate(180%) 叠加顶部发丝高光边框与内阴影，必须在色彩丰富的底景上方才显通透材质感
- 明确不要加动效（Do NOT Animate）：
  - 在高频 CRUD 表单、数据表格行、侧边栏菜单或长列表每张卡片上滥用 3D 旋转与毛玻璃（Showcase 级仅限 Hero 主视觉、会员卡与营销焦点）
  - 无封顶超过 ±15deg 的夸张 3D 翻转导致文字锯齿模糊与用户眩晕
  - 在 prefers-reduced-motion: reduce 环境下仍保留透视旋转与高光晃动 — 必须彻底展平冻结为二维静态材质（transform: none）
  - 套用高饱和紫蓝（#6366f1→#3b82f6）渐变成块或巨型 blur-3xl 光晕充当材质质感
- 工程底线：仅动合成层属性（transform / opacity / stroke-dashoffset / grid-template-rows；禁止 transition: all 与 width/height 过渡）；所有 :hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；数字用 tabular-nums；flex/grid 长文本加 min-w-0 + truncate。

来源：awesome-motion-md · 3D 空间与光影材质 Pattern MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）
```
</details>
