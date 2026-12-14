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

## 1. Motion Philosophy & Tempo

Apple's motion language treats interface elements as **physical objects with mass, momentum, and continuity** rather than flat slides triggered by timers. Whenever a finger drags a sheet, pushes past a list boundary, or taps a control, motion responds at 1:1 tracking speed while touching and smoothly inherits release velocity once let go.

Two non-negotiable pillars create the unmistakable Apple feel: **fluid interruptibility** (you can grab a sheet or pill mid-flight and redirect it without waiting for completion) and **weighted settling** (critically or lightly underdamped springs—`response ~0.35s`, `dampingRatio ~0.78`—so controls land organically without cartoonish wobble).

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `90ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.94)`) |
| Micro state (hover, switch, focus) | `180ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `280ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.88`), `opacity` |
| Panel / disclosure / ceiling | `380ms` (max `420ms`) | `cubic-bezier(0.34, 1.24, 0.64, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `210ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset` (spring response `0.35s`, damping `0.78`, rubber-band c=`0.55`). NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `squishy-spring`, Popover `spring-glass` (origin-anchored `scale >= 0.88`, never `scale(0)`), State Button `vertical-blur-roll` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `ios-passcode-shake`, Toast `top-island-drop`, Accordion `spring-unfold` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `modal-scale-down` · Scroll `narrative-reveal` · Data `optimistic-pop` · Gesture `rubber-band`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: SwiftUI .spring(response: 0.35, dampingFraction: 0.78) + UIScrollView c=0.55 + UISheetPresentationController
- **Android (`Compose`) & Mini Program**: Compose spring(dampingRatio = 0.78f) + predictive back & ModalBottomSheet edge-to-edge insets · WXSS cubic-bezier(0.22,1,0.36,1) + WXS c=0.55 rubber-band worklet + safe-area-inset-bottom

## 4. Signature Feel

### 4.1 Hyperbolic Rubber-Band Overscroll (`rubber-band`)
- Inside scroll/drag bounds, track pointer `1:1` with `transition: none`.
- Past boundary by distance `x` along container dimension `dim`, apply the iOS hyperbolic damping formula `offset = (x * 0.55 * dim) / (dim + 0.55 * |x|)` (`c = 0.55`).

### 4.2 Multi-Detent Interactive Sheet (`snap-sheet`)
- Support explicit detent stops (e.g., `collapsed`, `half`, `full`) and project release destination using velocity (`projected = pos + velocity * 140ms`) so a quick flick snaps cleanly even before crossing the geometric midpoint.
- Keep backdrop opacity continuously linked to drag progress (`0 -> 0.45`) and allow catching the sheet mid-close to reverse smoothly.

### 4.3 Continuous Dynamic Pill (`dynamic-pill`)
- Morph status states (`idle -> active -> expanded -> complete`) with unified `280ms` continuity and a subtle status indicator pulse (no abrupt mounting/unmounting jumps).
- Crossfade inner status copy cleanly (`150ms` exit, `220ms` enter) while preserving pill alignment.

### 4.4 Tactile State Button (`state-button`)
- Stack `idle / loading / success / error` labels in one CSS Grid cell (`grid-area: 1 / 1`) for zero width shift; combine `scale(0.95)` tactile press with `400ms` minimum loading guard and `aria-disabled="true"` focus preservation.

## 5. Do NOT Animate & Reduced Motion

- **Non-interruptible full-screen locks** — never block touch/click input while a sheet or menu finishes closing.
- **Linear or unbounded overscroll (`x * 0.5` or `Math.sqrt(x)`)** — breaks physical asymptote and snaps harshly at the boundary.
- **Sticky `:hover` states on touch screens** — always guard with `@media (hover: hover)`.
- **Per-frame `backdrop-filter` blur-radius animation** — expensive on mobile GPUs; keep blur radius static and animate `opacity`/`transform` only.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
