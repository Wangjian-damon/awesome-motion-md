---
version: "2.0"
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
native_mapping:
  ios: "UIKit native navigation push (300ms critical-damp) + UIAlertController ActionSheet + edge swipe-back"
  android: "Jetpack Material bottom sheet (280ms FastOutSlowIn) + centered translucent Toast HUD"
  miniprogram: "WeChat WXS / Skyline worklet (STRICT 0 setData inside touchmove) + padding-bottom: env(safe-area-inset-bottom)"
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

## 1. Motion Philosophy & Tempo

WeChat's motion language is defined by **invisible reliability at massive daily frequency**. Hundreds of millions of people open chats, pull to refresh feeds, swipe back, and summon bottom action sheets dozens of times an hour—any playful bounce or sluggish `500ms` flourish would instantly feel tiring.

Transitions are crisp, critically damped (`cubic-bezier(0.32, 0.72, 0, 1)`), and engineered to hold `60fps` even on mid-tier Android phones and Mini Program WebViews: zero per-frame bridge `setData` during drag, native safe-area bottom clearance, and immediate touch press response (`75ms`).

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Micro state (hover, switch, focus) | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 1`), `opacity` |
| Panel / disclosure / ceiling | `300ms` (max `360ms`) | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset` (spring response `0.3s`, damping `0.92`, rubber-band c=`0.55`). NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `tonal-highlight`, Popover `flat-drop` (origin-anchored `scale >= 1`, never `scale(0)`), State Button `flat-replace` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `hud-alert`, Toast `center-hud`, Accordion `mechanical-slide` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `directional-push` · Scroll `snap-paging` · Data `optimistic-pop` · Gesture `swipe-edge`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: UIKit native navigation push (300ms critical-damp) + UIAlertController ActionSheet + edge swipe-back
- **Android (`Compose`) & Mini Program**: Jetpack Material bottom sheet (280ms FastOutSlowIn) + centered translucent Toast HUD · WeChat WXS / Skyline worklet (STRICT 0 setData inside touchmove) + padding-bottom: env(safe-area-inset-bottom)

## 4. Signature Feel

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

## 5. Do NOT Animate & Reduced Motion

- **Calling `setData` / `setState` on every `touchmove` frame** — guarantees frame drops and sluggish gesture lag in Mini Programs and mobile browsers.
- **Bottom tab switching (`Chats / Contacts / Discover / Me`)** — MUST swap at `0ms` instantaneously with zero slide delay.
- **Bare `:hover` rules on mobile touch webviews** — causes stuck grey bars after tapping rows.
- **Heavy `backdrop-filter` blur animations or WebGL shaders inside list scrolls** — severely degrades thermal and FPS performance on budget mobile devices.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
