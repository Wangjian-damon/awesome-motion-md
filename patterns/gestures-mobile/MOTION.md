---
version: "1.1"
kind: pattern
id: gestures-mobile
name: Gestures & Mobile
name_zh: 手势物理与移动端
tagline: Hyperbolic c=0.55 rubber-band overscroll, 1:1 swipe row actions, velocity-projected snap sheets, and pointercancel safety.
tagline_zh: iOS 双曲橡胶阻尼越界（c=0.55）、1:1 跟手滑动操作、带速度投影的半屏抽屉与 pointercancel 必回弹规范。
tier: core
tone: balanced
platforms:
  - ios
  - android
  - miniprogram
  - web
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#07c160"
related_brands:
  - apple
  - wechat
  - telegram
  - airbnb
  - tiktok
tempo:
  press: 85ms
  micro: 160ms
  enter: 260ms
  panel: 360ms
  max: 420ms
easing:
  enter: cubic-bezier(0.32, 0.72, 0, 1)
  move: cubic-bezier(0.34, 1.22, 0.64, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
budget:
  max_specs: 5
  specs:
    - rubber-band-c055
    - swipe-row-action
    - pull-to-refresh-damp
    - snap-bottom-sheet
    - safe-area-discipline
primitives_zh:
  - "双曲橡胶阻尼越界（rubber-band-c055）：拖拽过程 transition: none 保持 1:1 跟手，越界后按苹果公式 (x*0.55*dim)/(dim+0.55*|x|) 收敛，且必须监听 pointercancel 归位"
  - "列表行 1:1 横滑操作（swipe-row-action）：加 touch-action: pan-y 锁住纵向滚动，划过 >28% 或快速轻弹提交锁定操作，其余干净弹回"
  - "阻尼下拉刷新（pull-to-refresh-damp）：随拉距线性增大阻尼，跨过触发阈值给一次轻触感提示后回停在刷新态高度，结束后平稳收拢"
  - "多停靠速度投影抽屉（snap-bottom-sheet）：松手按 pos + velocity * 140ms 投影落向最近停靠档（peek/half/full），背景加 inert"
  - "安全区与小程序红线（safe-area-discipline）：底部动作条必加 env(safe-area-inset-bottom)；小程序/WebView 严禁在 touchmove 里高频 setData"
do_not_zh:
  - "忘记监听 pointercancel / touchcancel 导致手机切后台或来电打断后界面卡死在半拉位置"
  - "使用线性越界阻尼（x * 0.5）或无上限平方根拉伸 — 手感飘软失真"
  - "在 touchmove / pointermove 高频路径里直接调用框架 setData / setState — 必须只更新 CSS 变量或 Worklet"
  - "移动端样式里写未被 @media (hover: hover) 保护的 :hover 或小于 44×44px 的触控按钮"
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Mobile gesture physics observed across Apple iOS UIScrollView/UISheetPresentationController, WeChat/MiniProgram native behaviors, and Telegram 120fps messaging.
---

# Gestures & Mobile — MOTION.md

> Functional domain pattern for mobile webviews, native apps, and mini-programs (touch sheets, overscroll rails, swipe actions, pull-to-refresh). Preserve spacing, surfaces, and brand tokens from `./DESIGN.md`.

## 1. Motion Philosophy

Direct manipulation feels alive when **motion stays strictly `1:1` under the finger** (`transition: none` during active drag) and transitions seamlessly into physically grounded momentum or boundary resistance on release. Every gesture MUST remain interruptible mid-flight, recover cleanly on `pointercancel`, and respect home-indicator safe areas and scroll-axis locks (`touch-action`).

All visual colors, radii, elevation shadows, and typography inherit directly from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Active touch drag (`pointermove`) | `0ms` (`transition: none`) | `1:1` direct | `transform` (`translate3d`), CSS custom props |
| Touch press feedback | `85ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.96)`), `background-color` |
| Rubber-band spring rebound | `320–360ms` | `cubic-bezier(0.34, 1.22, 0.64, 1)` | `transform` |
| Snap bottom sheet settle | `280–360ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity` |
| Dismiss sheet exit | `220ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Hyperbolic asymptote**: Never overshoot screen dimensions linearly beyond boundary limits; always converge smoothly with iOS `c = 0.55`.
- **No mid-drag transitions**: Setting a CSS `transition` while `pointermove` updates `translate3d` adds visible rubber-lag behind the user's finger. Always clear transitions on `pointerdown` and re-enable on release.

## 3. Interaction State Matrix

- **Hover**: Strictly guard ALL `:hover` rules inside `@media (hover: hover)` so fingers never leave stuck hover highlights after tapping.
- **Active / Pointer Drag**: Capture pointer (`setPointerCapture`), disable CSS transitions during drag, and handle BOTH `pointerup` AND `pointercancel` identically to reset or snap cleanly.
- **Touch Targets & Safe Area**: Keep all interactive controls `>= 44×44px` (with transparent hit padding where visual icons are smaller), and pad fixed bottom bars/sheets with `calc(12px + env(safe-area-inset-bottom))`.
- **Async Pull-to-Refresh**: Hold spinner settled above list header until request settles (`>= 400ms` min hold), then glide closed cleanly without clipping scrolled items.
- **Modal / Sheet Focus**: Apply `inert` to obscured background views while an action sheet is open and return focus to the invoking trigger on close/`Escape`.
- **Break-UI Resilience**: Swipeable list rows and sheet headers MUST pair `min-w-0` + `truncate` so long mobile strings never leak off-screen alongside trailing actions.

## 4. Signature Motion Primitives

### 4.1 Hyperbolic Rubber-Band (`rubber-band-c055`)
- Track pointer `1:1` inside valid drag bounds; past edges, attenuate displacement `x` over dimension `dim` via `offset = (x * 0.55 * dim) / (dim + 0.55 * Math.abs(x))` and spring back smoothly on release or `pointercancel`.

### 4.2 Swipe-to-Reveal / Delete Row (`swipe-row-action`)
- Apply `touch-action: pan-y` on horizontal swipe rows so vertical list scrolling never locks up; commit reveal past `28%` drag distance or high horizontal flick velocity (`>= 0.45px/ms`).

### 4.3 Damped Pull-to-Refresh (`pull-to-refresh-damp`)
- Grow pull progress along a damped curve (`max ~76px`) rotating indicator cleanly with drag progress (`0 -> 1`), locking cleanly at trigger detent (`~48px`) during async refresh before easing back to `0`.

### 4.4 Velocity-Projected Snap Sheet (`snap-bottom-sheet`)
- Project release position (`projected = pos + velocity * 140ms`) across detent stops (`peek`, `half`, `dismiss`) so quick flicks close or expand effortlessly before crossing midpoint lines; guard bottom inset with `env(safe-area-inset-bottom)`.

### 4.5 Safe Area & MiniProgram Discipline (`safe-area-discipline`)
- Drive frame-by-frame drag coordinates via CSS custom properties (`el.style.setProperty('--drag-x', ...)`), WXS, or Skyline worklets — committing application state ONLY once on `pointerup`/`touchend`/`pointercancel`.

## 5. Do NOT Animate

- **Missing `pointercancel` rollback handlers** — interrupted touches (incoming calls, system swipes) strand elements mid-drag.
- **`setData` / `setState` inside `touchmove` / `pointermove`** — triggers React/MiniProgram bridge congestion and dropped frames.
- **Linear or unbounded overscroll (`x * 0.5`)** — lacks tactile boundary tension and snaps awkwardly at limits.
- **Sub-44px hit boxes or unguarded `:hover` highlights** on mobile web/hybrid views.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Maintain `1:1` direct drag tracking during active touch interaction (users expect their finger to move content) while replacing bouncy spring rebounds and sheet slides with instant (`1ms`) opacity/detent settles.
  - `decorative`: Disable trailing sparkles, continuous bounce hints, and excess rotation.
  - `material`: Freeze blurred sheet backdrops to high-contrast opaque cards.
- **Passive Listener Scroll Warning**: Attach non-preventing touch listeners cleanly or declare explicit `touch-action: pan-y` / `pan-x` CSS properties so browsers keep compositor scrolling silky smooth at 60/120fps.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Browser WebViews cannot trigger native CoreHaptics / UIImpactFeedbackGenerator impulses directly; simulate crisp micro-detents visually (`85ms` crisp snap) on web while pairing native `wx.vibrateShort({ type: 'light' })` or Haptics in native shells.

### Verification Gate
- [ ] Every pointer-drag handler attaches both `pointerup` and `pointercancel`.
- [ ] Zero `touchmove` `setData` / `setState` bridge calls; live offsets update via CSS variables or `transform`.
- [ ] Fixed bottom bars/sheets clear `env(safe-area-inset-bottom)` and interactive targets stay `>= 44×44px`.
- [ ] Static audit passes cleanly:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
