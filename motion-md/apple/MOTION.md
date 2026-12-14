---
version: "2.0"
id: apple
name: Apple
category: Consumer Tech & Native OS
scenarios:
  - mobile-app
  - landing-scroll
tagline: Tactile spring physics & velocity continuity — interruptible gestures, iOS rubber-band damping (c=0.55), and physical weight.
tagline_zh: 触感弹簧物理与速度连续性 — 随时可打断的手势、iOS 橡胶阻尼（c=0.55）与真实材质重量感。
primitives_zh:
  - "双曲橡胶阻尼越界（rubber-band）：边界内 1:1 零过渡跟手拖拽，越界套用 iOS 公式 (x*0.55*dim)/(dim+0.55*|x|) 并阻尼回弹"
  - "多停靠速度投影抽屉（snap-sheet）与 Liquid Glass：松手按速度投影落点，悬浮玻璃胶囊实时折射背后彩色图层"
  - "密码三段高频阻尼抖动与灵动岛提示（anchor-popover）：错态 ±9px→±6px→±3px（400ms），通知从顶部居中弹落"
do_not_zh:
  - "不可打断的全屏锁死过渡 — 绝不阻塞收起途中的手势抓取或点击切换"
  - "线性或无渐近上界的伪回弹（x*0.5）— 破坏物理手感并在边界生硬撞停"
  - "每帧动画修改 backdrop-filter 模糊半径或触屏裸写 :hover 粘滞高亮"
personality: tactile-physics
tone: balanced
platforms:
  - ios
  - web
  - desktop
pairs_with_design_md: https://getdesign.md/apple/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#0071e3"
tempo:
  press: 90ms
  micro: 180ms
  enter: 280ms
  panel: 380ms
  max: 420ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.34, 1.24, 0.64, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.94
  popover_enter: 0.88
  modal_enter: 0.90
mechanics:
  press: squishy-spring
  popover: spring-glass
  state_button: vertical-blur-roll
  error: ios-passcode-shake
  toast: top-island-drop
  accordion: spring-unfold
macro:
  page_transition: modal-scale-down
  scroll: narrative-reveal
  data_feedback: optimistic-pop
  gesture: rubber-band
spring:
  response: 0.35
  damping_ratio: 0.78
  rubber_c: 0.55
forms:
  input_focus: border-tint
  toggle: spring-thumb
  select: spring-glass
  slider_stepper: spring-thumb
  upload: optimistic-card
  validation: otp-passcode-shake
canvas:
  dnd: lifted-card-spring
  selection: none
  shortcuts: inline-kbd-hint
spatial_3d: liquid-glass
native_mapping:
  ios: "SwiftUI .spring(response: 0.35, dampingFraction: 0.78) + UIScrollView c=0.55 + UISheetPresentationController"
  android: "Compose spring(dampingRatio = 0.78f) + predictive back & ModalBottomSheet edge-to-edge insets"
  miniprogram: "WXSS cubic-bezier(0.22,1,0.36,1) + WXS c=0.55 rubber-band worklet + safe-area-inset-bottom"
budget:
  max_specs: 5
  specs:
    - rubber-band
    - snap-sheet
    - dynamic-pill
    - state-button
    - anchor-popover
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Apple Human Interface Guidelines (Motion & Springs), UIKit/SwiftUI spring parameters, reverse-engineered UIScrollView hyperbolic overscroll, and public apple.com UX observations.
---

# Apple — MOTION.md

> Independent motion analysis inspired by publicly observable UX across Apple platforms and Apple Human Interface Guidelines. Not affiliated with or endorsed by Apple Inc.

## 1. Motion Philosophy

Apple's motion language treats interface elements as **physical objects with mass, momentum, and continuity** rather than flat slides triggered by timers. Whenever a finger drags a sheet, pushes past a list boundary, or taps a control, motion responds at 1:1 tracking speed while touching and smoothly inherits release velocity once let go.

Two non-negotiable pillars create the unmistakable Apple feel: **fluid interruptibility** (you can grab a sheet or pill mid-flight and redirect it without waiting for completion) and **weighted settling** (critically or lightly underdamped springs—`response ~0.35s`, `dampingRatio ~0.78`—so controls land organically without cartoonish wobble).

This file governs **time, physics, interaction states, and restraint only**. Inherit SF typography, light/dark surface hierarchy, and Apple Blue accents from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration / Spring | Easing (Web CSS / Native) | Allowed Properties |
|---|---:|---|---|
| Deep tactile press | `90ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95)`) |
| Micro-feedback (switches, pills, nav links) | `180ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `background-color` |
| Context menu / popover / pill morph | `280ms` | `cubic-bezier(0.34, 1.24, 0.64, 1)` / `.snappy(duration: 0.28, extraBounce: 0.08)` | `transform` (`scale(0.94)` -> `1`), `opacity` |
| Bottom sheet / overscroll rebound | `380ms` | `cubic-bezier(0.22, 1, 0.36, 1)` / `.spring(response: 0.35, dampingFraction: 0.78)` | `transform`, `opacity` |
| Dismiss / exit | `200ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Velocity & Interruptibility**: During active pointer/touch drag, disable CSS transitions (`transition: none`) for 1:1 tracking; re-enable the settling curve strictly on `pointerup` / `pointercancel`.
- **Compositor-only**: Animate `transform` and `opacity` only. Never write `transition: all` or animate `top`, `left`, `width`, or `height`.
- **Safe Scale Floor**: Context menus and sheets never start from `scale(0)`—enter from `scale(0.94)` anchored to the trigger or bottom edge.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; squishy-spring press (`90ms`); crisp `0ms` `:focus-visible` | Frosted spring-glass menu from trigger corner (280ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `lifted-card-spring`; HUD: `inline-kbd-hint` | Native wheel (scroll: `narrative-reveal`); data: `optimistic-pop`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`380ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `rubber-band`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | SwiftUI .spring(response: 0.35, dampingFraction: 0.78) + UIScrollView c=0.55 + UISheetPresentationController; Compose spring(dampingRatio = 0.78f) + predictive back & ModalBottomSheet edge-to-edge insets | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS cubic-bezier(0.22,1,0.36,1) + WXS c=0.55 rubber-band worklet + safe-area-inset-bottom** |

- **Hover**: Wrap all `:hover` styles strictly in `@media (hover: hover)` so iOS Safari and touch screens never show stuck hover states after tapping.
- **Active / Press**: Use deeper tactile compression (`scale(0.95)`, `90ms`) on interactive pills, cards, and action buttons; revert immediately on `pointercancel` if the user begins scrolling.
- **Focus (`:focus-visible`)**: Clear `2–3px` outer halo ring in system focus blue; preserve full keyboard navigation across sheets, segmented controls, and context menus.
- **Loading & Continuity**: Hold async spinner states for `>= 400ms` once shown to eliminate flash; prefer inline pill/button morphing over blocking full-screen modal spinners.
- **Touch Target & Safe Area**: Enforce `>= 44x44px` minimum hit targets on every mobile control and pad fixed bottom bars with `env(safe-area-inset-bottom)`.
- **Break-UI Resilience**: Long product titles or status lines inside pills/cards MUST pair `min-w-0` with `truncate` / `line-clamp`; never clip rounded corners inconsistently during scale transitions.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `squishy-spring` press (`scale(0.94)`) + `@media (hover: hover)` tint | `90ms` / `180ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `180ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `180ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `vertical-blur-roll` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `280ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + 140ms smooth focus ring tint | `0ms` type / `180ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `180ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick | `180ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: frosted spring-glass menu on Desktop; detent sheet on Mobile | `280ms` desk / `380ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 drag + weighted thumb detent & release settle | `0ms` scrub / `90ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: 0ms optimistic attachment preview + scaleX transfer indicator | `180ms`–`280ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `ios-passcode-shake` / `otp-passcode-shake` | `180ms` / `420ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth inline Grid errors on text fields; 3-cycle damped shake only on wrong OTP/PIN) | `280ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `spring-glass` (`scale(0.88) -> 1`, trigger corner origin) | `280ms` in / `180ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.9)` (modal-scale-down) with `inert` scrim | `280ms`–`380ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `380ms` `cubic-bezier(0.34, 1.24, 0.64, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `top-island-drop` capped at `<=3` visible cards | `280ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Background canvas recedes to `scale(0.95)` | `280ms` | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `180ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `spring-unfold` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `380ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: lightweight kbd badges with 0ms mode switching; filter list `0ms` | `280ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | DnD Reorder: tactile scale(1.03) lift + soft elevation + damped slot settle | `0ms` guide / `380ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`180ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `optimistic-pop`; `scaleY` bars & `stroke-dashoffset` arcs | `280ms`–`420ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `narrative-reveal` (zero scroll hijacking; `once: true`) | `0ms` scrub / `380ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `rubber-band` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `380ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `liquid-glass` | `280ms`–`420ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Hyperbolic Rubber-Band Overscroll (`rubber-band`)
- Inside scroll/drag bounds, track pointer `1:1` with `transition: none`.
- Past boundary by distance `x` along container dimension `dim`, apply the iOS hyperbolic damping formula with constant `c = 0.55`:
  `offset = (|x| * 0.55 * dim) / (dim + 0.55 * |x|)` (preserving sign).
- On release, restore `380ms` damped rebound; on `pointercancel`, roll back to the pre-drag resting position rather than committing a partial drag.
- Set `touch-action: pan-y` on horizontal drag rails so vertical page scrolling never locks up.

### 5.2 Multi-Detent Interactive Sheet (`snap-sheet`)
- Support explicit detent stops (e.g., `collapsed`, `half`, `full`) and project release destination using velocity (`projected = pos + velocity * 140ms`) so a quick flick snaps cleanly even before crossing the geometric midpoint.
- Keep backdrop opacity continuously linked to drag progress (`0 -> 0.45`) and allow catching the sheet mid-close to reverse smoothly.

### 5.3 Continuous Dynamic Pill (`dynamic-pill`)
- Morph status states (`idle -> active -> expanded -> complete`) with unified `280ms` continuity and a subtle status indicator pulse (no abrupt mounting/unmounting jumps).
- Crossfade inner status copy cleanly (`150ms` exit, `220ms` enter) while preserving pill alignment.

### 5.4 Tactile State Button (`state-button`)
- Stack `idle / loading / success / error` labels in one CSS Grid cell (`grid-area: 1 / 1`) for zero width shift; combine `scale(0.95)` tactile press with `400ms` minimum loading guard and `aria-disabled="true"` focus preservation.

### 5.5 Spring-Glass Context Menu & Passcode Shake (`anchor-popover`)
- Scale from `scale(0.88)` + `opacity: 0` at the exact trigger corner (`transform-origin` matched to anchor) with spring overshoot (`cubic-bezier(0.34, 1.30, 0.64, 1)`, `280ms`) and frosted translucent backdrop (`backdrop-filter: blur(14px)`).
- On authentication/action rejection, play the signature **iOS 3-cycle rapid damped horizontal passcode shake** (`±9px -> ±6px -> ±3px`, `400ms`), and drop status alerts from the top center like Dynamic Island (`translateY(-14px) scale(0.90)` spring).

## 6. Do NOT Animate

- **Non-interruptible full-screen locks** — never block touch/click input while a sheet or menu finishes closing.
- **Linear or unbounded overscroll (`x * 0.5` or `Math.sqrt(x)`)** — breaks physical asymptote and snaps harshly at the boundary.
- **Sticky `:hover` states on touch screens** — always guard with `@media (hover: hover)`.
- **Per-frame `backdrop-filter` blur-radius animation** — expensive on mobile GPUs; keep blur radius static and animate `opacity`/`transform` only.
- **Cartoonish jelly bounce (`dampingRatio < 0.55`)** — Apple motion feels weighted and organic, never rubbery or distracting.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Replace spring overshoot, rubber-band bounce, and sheet slide distance with fast crossfade (`reduce-to-fade`, `<= 150ms` opacity only, zero bounce).
  - `decorative`: Disable scroll-linked product parallax, ambient sheen, and 3D tilt completely.
  - `material`: **Freeze** Liquid Glass / translucent surfaces — preserve static frosted styling and borders while stopping specular sweep, liquid press morph, and flow motion.
- **Safari `pointercancel` Pitfall**: Mobile Safari frequently fires `pointercancel` when native edge-swipe or scroll wins a gesture; always bind `pointercancel` alongside `pointerup` and cleanly reset `.is-dragging`.
- **iOS Overflow Clipping Pitfall**: Animating `transform` inside rounded `overflow: hidden` containers on WebKit can momentarily lose corner clipping unless `isolation: isolate` or explicit `border-radius` compositing is set.

## 8. Known Gaps & Verification Gate

### Known Gaps
- True continuous spring velocity handoff (`UISpringTimingParameters` / SwiftUI `Spring`) is approximated on web CSS via custom `cubic-bezier` and `linear()` curves unless driven by a lightweight rAF spring integrator during gesture release.
- Hardware-level Core Haptics waveforms and visionOS eye-tracking hover highlights are platform-native capabilities outside standard web CSS.

### Verification Gate
- [ ] Routine UI transitions stay `<= 420ms`; gesture drag tracks 1:1 (`transition: none`) and snaps cleanly on release or `pointercancel`.
- [ ] Every `:hover` is inside `@media (hover: hover)`, mobile controls are `>= 44x44px`, and bottom bars respect `env(safe-area-inset-bottom)`.
- [ ] Under `prefers-reduced-motion: reduce`, bounce/displacement disappears while glass materials stay legible and frozen.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
