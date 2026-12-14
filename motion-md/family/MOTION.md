---
version: "2.0"
id: family
name: Family App
category: Consumer Apps & Micro-Interactions
scenarios:
  - mobile-app
tagline: Design-engineering micro-interaction benchmark — fluid-height trays, zero-jump state buttons, and soft continuous pill morphs.
tagline_zh: 设计工程界微交互天花板 — 流体高度托盘、零宽跳态变按钮与丝滑连续形变胶囊。
primitives_zh:
  - "流体高度多步托盘（fluid-height）：首帧静默零展开，多步切换时外层容器沿 cubic-bezier(0.32, 0.72, 0, 1)（320ms）平滑自适应高度"
  - "垂直微糊滚字态变按钮（state-button）：退场 ±0.7em 160ms + 模糊 2px，入场 240ms，四态叠放同一 Grid 零宽跳"
  - "三层景深 Sonner 堆叠提示（toast-stack）：最多展示 3 层（scale 1/0.95/0.90），悬停平滑展开，支持高速滑扫关闭"
do_not_zh:
  - "首次挂载从 0px 展开高度 — 流体容器必须在首帧以自然高度静默出现"
  - "切换按钮文案时过渡 button width — 严禁宽度抖动挤动邻近控件"
  - "数字/PIN 快速输入时强加动画队列或对金额使用过度 Q 弹阻尼"
personality: fluid-tactile-craft
tone: balanced
platforms:
  - ios
  - web
pairs_with_design_md: https://getdesign.md/apple/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#3b82f6"
tempo:
  press: 80ms
  micro: 160ms
  enter: 240ms
  panel: 320ms
  max: 380ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.32, 0.72, 0, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.95
  popover_enter: 0.92
  modal_enter: 0.93
mechanics:
  press: squishy-spring
  popover: blur-morph
  state_button: vertical-blur-roll
  error: micro-nudge
  toast: stacked-sonner
  accordion: blur-reveal
macro:
  page_transition: directional-push
  scroll: smart-lock-36px
  data_feedback: tabular-roll
  gesture: snap-sheet
spring:
  response: 0.32
  damping_ratio: 0.86
native_mapping:
  ios: "Family iOS benchmark: fluid-height UIViewPropertyAnimator tray + numeric blur roll + haptic micro-ticks"
  android: "Compose animateContentSize(spring(0.85f)) tray + zero-shift AnimatedContent state buttons"
  miniprogram: "WXSS grid-template-rows fluid tray + stacked <=3 notification layer + safe-area bottom tray"
budget:
  max_specs: 5
  specs:
    - fluid-height
    - state-button
    - dynamic-pill
    - toast-stack
    - anchor-popover
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Family wallet UI walkthroughs, published Benji Taylor & Emil Kowalski design engineering essays on fluid trays and state buttons.
---

# Family App — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Family App and published design engineering breakdowns. Not affiliated with or endorsed by Avara / Family.

## 1. Motion Philosophy & Tempo

Family is widely treated by design engineers as the modern benchmark for **warm, continuous micro-interactions**. Rather than cutting between disconnected modals, a single bottom tray smoothly adapts its height between multi-step flows, action buttons crossfade labels in place with zero width jump, and status pills morph organically from idle to confirmation.

Every transition uses a silk-smooth heavily damped curve (`cubic-bezier(0.32, 0.72, 0, 1)` for structural morphs, `cubic-bezier(0.22, 1, 0.36, 1)` for reveals): **expressive and tactile without ever feeling gimmicky or slow**.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95)`) |
| Micro state (hover, switch, focus) | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.92`), `opacity` |
| Panel / disclosure / ceiling | `320ms` (max `380ms`) | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset` (spring response `0.32s`, damping `0.86`). NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `squishy-spring`, Popover `blur-morph` (origin-anchored `scale >= 0.92`, never `scale(0)`), State Button `vertical-blur-roll` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `micro-nudge`, Toast `stacked-sonner`, Accordion `blur-reveal` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `directional-push` · Scroll `smart-lock-36px` · Data `tabular-roll` · Gesture `snap-sheet`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: Family iOS benchmark: fluid-height UIViewPropertyAnimator tray + numeric blur roll + haptic micro-ticks
- **Android (`Compose`) & Mini Program**: Compose animateContentSize(spring(0.85f)) tray + zero-shift AnimatedContent state buttons · WXSS grid-template-rows fluid tray + stacked <=3 notification layer + safe-area bottom tray

## 4. Signature Feel

### 4.1 Fluid-Height Multi-Step Tray (`fluid-height`)
- Measure an inner content wrapper via `ResizeObserver` and transition outer container smoothly over `300–320ms cubic-bezier(0.32, 0.72, 0, 1)` as users step between views (e.g., Review -> Confirm -> Receipt).
- Suppress transition on first mount (`first-frame silent guard`) so initial render never awkwardly unfolds from `0px`.

### 4.2 Zero-Width-Jump State Button (`state-button`)
- Stack all 4 states inside `display: inline-grid` (`grid-area: 1 / 1`); outgoing label translates `-0.7em` + `blur(2px)` in `160ms`, incoming label enters from `+0.7em` in `240ms`.
- Enforce `400ms` minimum loading, `1600ms` success hold, `2400ms` error hold (click-to-retry immediately), and damped `±4px` independent `translate` error shake.

### 4.3 Continuous Dynamic Pill (`dynamic-pill`)
- Transition status indicators (`Idle -> Processing -> Confirmed`) inside one continuous pill geometry (`240ms`) with subtle status-dot pulse and crisp copy crossfade.

### 4.4 Depth-Layered Toast Stack (`toast-stack`)
- Stack up to `3` toasts with subtle scale progression (`1`, `0.95`, `0.90`) and `8px` vertical reveal; expand smoothly on hover and support horizontal swipe dismissal (`>= 0.5px/ms`).

## 5. Do NOT Animate & Reduced Motion

- **Initial height unfold from `0px` on first mount** — fluid containers must open silently at their natural first-frame height.
- **Button width resizing when swapping labels** — never animate `width` across loading/success states; stack in CSS Grid.
- **Rapid keyboard/PIN digit entry** — digits register immediately (`0ms`) with crisp tactile dot feedback only.
- **Over-bouncing wallets or balances** — keep financial amounts calm and critically damped (`dampingRatio ~0.86`).
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
