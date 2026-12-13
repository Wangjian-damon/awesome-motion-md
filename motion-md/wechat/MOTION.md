---
version: "1.1"
id: wechat
name: WeChat (微信)
category: Super Apps & Mini Programs
scenarios:
  - mobile-app
tagline: Native Chinese mobile restraint — 1:1 edge-back swipe, damped pull-to-refresh, crisp action sheets, and 60fps MiniProgram WXSS discipline.
tagline_zh: 国民级移动端克制手感 — 1:1 跟手右滑返回、阻尼下拉刷新、利落底部菜单与小程序 60fps 零卡顿红线。
primitives_zh:
  - "安全区底部 ActionSheet（bottom-sheet）：沿 translate3d(0,100%,0) 300ms 临界阻尼滑出，强制预留 env(safe-area-inset-bottom)"
  - "列表左滑快捷操作与 1:1 边缘右滑返回（swipe-action）：touch-action: pan-y 锁纵滑，松手按速度与 28% 阈值干脆落定"
  - "零缩放下拉菜单与居中 HUD 提示（tap-feedback）：下拉严格零缩放机械下落（220ms），报错弹居中暗色 HUD 不抖按钮"
do_not_zh:
  - "在 touchmove / pointermove 每帧高频调用 setData 或 setState — 严防小程序通信拥堵掉帧"
  - "底部主 Tab（微信/通讯录/发现/我）切换动画 — 必须 0ms 瞬切"
  - "移动端裸写 :hover 导致点按后灰色高亮粘滞不消，或忘记 env(safe-area-inset-bottom)"
personality: native-mobile-restraint
tone: restrained
platforms:
  - ios
  - android
  - miniprogram
  - web
pairs_with_design_md: https://getdesign.md/apple/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#07c160"
tempo:
  press: 75ms
  micro: 150ms
  enter: 240ms
  panel: 300ms
  max: 360ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.32, 0.72, 0, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.98
  popover_enter: 1.0
  modal_enter: 0.96
mechanics:
  press: tonal-highlight
  popover: flat-drop
  state_button: flat-replace
  error: hud-alert
  toast: center-hud
  accordion: mechanical-slide
macro:
  page_transition: directional-push
  scroll: snap-paging
  data_feedback: optimistic-pop
  gesture: swipe-edge
spring:
  response: 0.30
  damping_ratio: 0.92
  rubber_c: 0.55
budget:
  max_specs: 5
  specs:
    - edge-back
    - bottom-sheet
    - pull-refresh
    - swipe-action
    - tap-feedback
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public WeChat & WeChat Mini Program (WeUI / SkyLine) interaction guidelines and mobile/Taro 60fps touch engineering constraints.
---

# WeChat (微信) — MOTION.md

> Independent motion analysis inspired by publicly observable UX in WeChat and WeChat Mini Programs. Not affiliated with or endorsed by Tencent Holdings Limited.

## 1. Motion Philosophy

WeChat's motion language is defined by **invisible reliability at massive daily frequency**. Hundreds of millions of people open chats, pull to refresh feeds, swipe back, and summon bottom action sheets dozens of times an hour—any playful bounce or sluggish `500ms` flourish would instantly feel tiring.

Transitions are crisp, critically damped (`cubic-bezier(0.32, 0.72, 0, 1)`), and engineered to hold `60fps` even on mid-tier Android phones and Mini Program WebViews: zero per-frame bridge `setData` during drag, native safe-area bottom clearance, and immediate touch press response (`75ms`).

This file governs **time, physics, interaction states, and restraint only**. Inherit WeChat Green, light neutral surfaces, and typography untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Touch tap / row press highlight | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `background-color`, `transform` (`scale(0.97)` on buttons only) |
| Badge / popover / top toast | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `transform` (`scale(0.95)` -> `1`) |
| Dialog / context menu enter | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity` |
| Bottom ActionSheet / page push / swipe settle | `300ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform` (`translate3d`), `opacity` |
| Dismiss / sheet close | `220ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Zero bridge congestion (MiniProgram / Taro / React Native)**: NEVER call `setData` or React `setState` inside `touchmove` / `pointermove` per frame; update CSS variables, WXS, or Worklet transforms directly on the UI thread.
- **Compositor-only**: Animate `transform` (`translate3d`) and `opacity` only; zero `transition: all` and zero layout transitions.

## 3. Interaction State Matrix

- **Touch Press (No Sticky Hover)**: Scope any web `:hover` strictly inside `@media (hover: hover)`. On touch rows (chat list, settings items), use instant `75ms` subtle gray press highlight (`rgba(0,0,0,0.06)`), reverting immediately on `pointercancel` / `touchcancel`.
- **Primary Button Press**: Subtle `scale(0.97)` + tonal darkening (`75ms`) with `>= 44x44px` hit box (recommended `48px` height for primary mobile CTAs).
- **Safe Area Clearance**: Every fixed bottom tab bar, composer, or ActionSheet MUST include `padding-bottom: env(safe-area-inset-bottom)` so home-indicator devices never clip actions.
- **Loading & Network Resilience**: Show lightweight inline loading spinners (`>= 400ms` min display once triggered) rather than blocking full-screen masks; preserve scroll position and typed input on network failure.
- **Break-UI Resilience**: Long nicknames, chat previews, and order numbers MUST enforce `min-w-0` + `truncate` (`-webkit-line-clamp` for 2-line captions) so CJK/English mixed strings never blow out flex rows.

## 4. Signature Motion Primitives

### 4.1 1:1 Edge-Back Gesture (`edge-back`)
- Activate from left `24px` screen edge; track horizontal drag `1:1` (`transition: none`) while revealing underlying page at `0.3×` parallax offset.
- Commit navigation if dragged `> 28%` viewport width OR flicked faster than `0.55px/ms`; otherwise snap back cleanly in `260ms`. Always cancel cleanly on `pointercancel`.

### 4.2 Safe-Area Bottom ActionSheet (`bottom-sheet`)
- Slide sheet up from `translate3d(0, 100%, 0)` in `300ms cubic-bezier(0.32, 0.72, 0, 1)` with `200ms` backdrop fade (`0 -> 0.5`).
- Support downward drag-to-dismiss with `transition: none` while tracking and velocity projection on release; include `env(safe-area-inset-bottom)` inside the sheet footer.

### 4.3 Damped Pull-to-Refresh (`pull-refresh`)
- Apply hyperbolic damping (`c = 0.55`) past scroll top `0`, triggering refresh cleanly past `64px` effective pull with a compact 3-dot progress indicator, then settling smoothly back in `280ms`.

### 4.4 Horizontal Row Swipe Actions (`swipe-action`)
- Lock swipe axis cleanly (`touch-action: pan-y`) so vertical scrolling wins effortlessly; snap open action buttons (Pin / Read / Delete) at `240ms`, closing any previously opened sibling row automatically.

### 4.5 Flat Dropdown & Centered Dark HUD Alert (`tap-feedback`)
- Action menus drop cleanly along Y (`translateY(-10px -> 0)`, **ZERO scale zoom**, critically damped `220ms`).
- System confirmations and errors avoid shaking controls—render WeChat's signature **centered dark translucent HUD capsule** (`scale(0.94) -> 1` crisp fade, `160ms`).

## 5. Do NOT Animate

- **Calling `setData` / `setState` on every `touchmove` frame** — guarantees frame drops and sluggish gesture lag in Mini Programs and mobile browsers.
- **Bottom tab switching (`Chats / Contacts / Discover / Me`)** — MUST swap at `0ms` instantaneously with zero slide delay.
- **Bare `:hover` rules on mobile touch webviews** — causes stuck grey bars after tapping rows.
- **Heavy `backdrop-filter` blur animations or WebGL shaders inside list scrolls** — severely degrades thermal and FPS performance on budget mobile devices.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse page slides, sheet travel, and pull-refresh bounce into fast opacity fades (`<= 120ms`) while preserving full swipe/gesture completion and dismissibility.
  - `decorative`: Off completely.
  - `material`: Replace blurred overlays with solid semi-opaque scrims (`rgba(0,0,0,0.5)`).
- **MiniProgram Safe-Area Pitfall**: Forgetting `env(safe-area-inset-bottom)` on fixed bottom bars makes buttons overlap the iOS Home Indicator.
- **Scroll Lock Pitfall**: When opening a Bottom ActionSheet, prevent background list rubber-banding (`overscroll-behavior: contain` / `catchtouchmove` in MiniProgram).

## 7. Known Gaps & Verification Gate

### Known Gaps
- WeChat's native iOS/Android client implements OS-level navigation controllers and SkyLine engine shared-element transitions beyond standard WebView/CSS capabilities; this spec models the web, H5, Taro, and Mini Program equivalent.
- Exact internal millisecond parameters vary subtly between WeChat iOS and Android builds (`240–300ms` band).

### Verification Gate
- [ ] Routine transitions stay `<= 360ms`, zero `setData`/`setState` inside `touchmove`, and all fixed bottom bars include `env(safe-area-inset-bottom)`.
- [ ] Touch targets are `>= 44x44px`, `:hover` stays inside `@media (hover: hover)`, and `prefers-reduced-motion: reduce` removes travel cleanly.
- [ ] Run automated static audit (supports `.wxss`/`.acss`/Taro/React/Vue) before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
