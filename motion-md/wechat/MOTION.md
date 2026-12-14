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
forms:
  input_focus: tonal-fill
  toggle: flat-slide
  select: native-sheet
  slider_stepper: crisp-step
  upload: scaleX-progress
  validation: hud-toast
canvas:
  dnd: none
  selection: none
  shortcuts: none
spatial_3d: off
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

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; tonal-highlight press (`75ms`); crisp `0ms` `:focus-visible` | Flat vertical dropdown (240ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `none` | Native wheel (scroll: `snap-paging`); data: `optimistic-pop`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`300ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `swipe-edge`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | UIKit native navigation push (300ms critical-damp) + UIAlertController ActionSheet + edge swipe-back; Jetpack Material bottom sheet (280ms FastOutSlowIn) + centered translucent Toast HUD | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WeChat WXS / Skyline worklet (STRICT 0 setData inside touchmove) + padding-bottom: env(safe-area-inset-bottom)** |

- **Touch Press (No Sticky Hover)**: Scope any web `:hover` strictly inside `@media (hover: hover)`. On touch rows (chat list, settings items), use instant `75ms` subtle gray press highlight (`rgba(0,0,0,0.06)`), reverting immediately on `pointercancel` / `touchcancel`.
- **Primary Button Press**: Subtle `scale(0.97)` + tonal darkening (`75ms`) with `>= 44x44px` hit box (recommended `48px` height for primary mobile CTAs).
- **Safe Area Clearance**: Every fixed bottom tab bar, composer, or ActionSheet MUST include `padding-bottom: env(safe-area-inset-bottom)` so home-indicator devices never clip actions.
- **Loading & Network Resilience**: Show lightweight inline loading spinners (`>= 400ms` min display once triggered) rather than blocking full-screen masks; preserve scroll position and typed input on network failure.
- **Break-UI Resilience**: Long nicknames, chat previews, and order numbers MUST enforce `min-w-0` + `truncate` (`-webkit-line-clamp` for 2-line captions) so CJK/English mixed strings never blow out flex rows.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `tonal-highlight` press (`scale(0.98)`) + `@media (hover: hover)` tint | `75ms` / `150ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `150ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `150ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `flat-replace` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `240ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms typing + soft surface fill tint & crisp hairline focus | `0ms` type / `150ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile | `240ms` desk / `300ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 0ms track scrub + crisp button press detent | `0ms` scrub / `75ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: compositor scaleX progress bar (no width reflow) | `150ms`–`240ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `hud-alert` / `hud-toast` | `150ms` / `360ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: centered dark HUD alert + inline focus scroll (zero widget shake)) | `240ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `flat-drop` (`scale(1) -> 1`, trigger corner origin) | `240ms` in / `150ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.96)` (directional-push) with `inert` scrim | `240ms`–`300ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `300ms` `cubic-bezier(0.32, 0.72, 0, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `center-hud` capped at `<=3` visible cards | `240ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Directional horizontal/stacked view push | `0ms` instant | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `150ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `mechanical-slide` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `300ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Inline keyboard hints only; filter list `0ms` | `240ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `300ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`150ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `optimistic-pop`; `scaleY` bars & `stroke-dashoffset` arcs | `240ms`–`360ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `snap-paging` (zero scroll hijacking; `once: true`) | `0ms` scrub / `300ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `swipe-edge` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `300ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `240ms`–`360ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 1:1 Edge-Back Gesture (`edge-back`)
- Activate from left `24px` screen edge; track horizontal drag `1:1` (`transition: none`) while revealing underlying page at `0.3×` parallax offset.
- Commit navigation if dragged `> 28%` viewport width OR flicked faster than `0.55px/ms`; otherwise snap back cleanly in `260ms`. Always cancel cleanly on `pointercancel`.

### 5.2 Safe-Area Bottom ActionSheet (`bottom-sheet`)
- Slide sheet up from `translate3d(0, 100%, 0)` in `300ms cubic-bezier(0.32, 0.72, 0, 1)` with `200ms` backdrop fade (`0 -> 0.5`).
- Support downward drag-to-dismiss with `transition: none` while tracking and velocity projection on release; include `env(safe-area-inset-bottom)` inside the sheet footer.

### 5.3 Damped Pull-to-Refresh (`pull-refresh`)
- Apply hyperbolic damping (`c = 0.55`) past scroll top `0`, triggering refresh cleanly past `64px` effective pull with a compact 3-dot progress indicator, then settling smoothly back in `280ms`.

### 5.4 Horizontal Row Swipe Actions (`swipe-action`)
- Lock swipe axis cleanly (`touch-action: pan-y`) so vertical scrolling wins effortlessly; snap open action buttons (Pin / Read / Delete) at `240ms`, closing any previously opened sibling row automatically.

### 5.5 Flat Dropdown & Centered Dark HUD Alert (`tap-feedback`)
- Action menus drop cleanly along Y (`translateY(-10px -> 0)`, **ZERO scale zoom**, critically damped `220ms`).
- System confirmations and errors avoid shaking controls—render WeChat's signature **centered dark translucent HUD capsule** (`scale(0.94) -> 1` crisp fade, `160ms`).

## 6. Do NOT Animate

- **Calling `setData` / `setState` on every `touchmove` frame** — guarantees frame drops and sluggish gesture lag in Mini Programs and mobile browsers.
- **Bottom tab switching (`Chats / Contacts / Discover / Me`)** — MUST swap at `0ms` instantaneously with zero slide delay.
- **Bare `:hover` rules on mobile touch webviews** — causes stuck grey bars after tapping rows.
- **Heavy `backdrop-filter` blur animations or WebGL shaders inside list scrolls** — severely degrades thermal and FPS performance on budget mobile devices.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse page slides, sheet travel, and pull-refresh bounce into fast opacity fades (`<= 120ms`) while preserving full swipe/gesture completion and dismissibility.
  - `decorative`: Off completely.
  - `material`: Replace blurred overlays with solid semi-opaque scrims (`rgba(0,0,0,0.5)`).
- **MiniProgram Safe-Area Pitfall**: Forgetting `env(safe-area-inset-bottom)` on fixed bottom bars makes buttons overlap the iOS Home Indicator.
- **Scroll Lock Pitfall**: When opening a Bottom ActionSheet, prevent background list rubber-banding (`overscroll-behavior: contain` / `catchtouchmove` in MiniProgram).

## 8. Known Gaps & Verification Gate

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
