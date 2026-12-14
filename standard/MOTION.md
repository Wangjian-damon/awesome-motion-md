---
version: "2.0"
id: standard
kind: standard
name: MOTION.md Open Standard
name_zh: MOTION.md 通用基准标准
category: Universal Standard
scenarios:
  - saas-dashboard
  - mobile-app
  - ecommerce
  - ai-product
  - landing-scroll
tagline: One concise ~100-line universal motion contract — drop into any UI for refined tempo, zero-shift continuity, and Web/Mobile parity.
tagline_zh: 一份约 100 行的通用动效协议 — 放进任意项目，让按钮、表单、浮层、图表与移动端自动拥有统一的高级手感。
primitives_zh:
  - "即时响应优先（instant-first）：键入、搜索筛选、表格排序、切 Tab 内容与键盘导航严格 0ms；按压 75ms 确认，常规动效不超过 380ms 且退场快于入场"
  - "纯合成层零跳变（zero-layout-thrash）：仅动 transform / opacity / grid-template-rows / stroke-dashoffset；弹层从触发角 scale(>=0.94) 生长，行内报错与折叠用 0fr→1fr + inert，提交按钮与数字锁宽（grid-area: 1/1 + tabular-nums）"
  - "Web ⇄ 移动双端自动适配（web-mobile-parity）：桌面端 hover 严锁 @media (hover: hover) 与就近浮层；移动端/小程序零 hover、热区 >=44px、复杂选择自动切底部安全区 ActionSheet、报错避开软键盘、拖拽必绑 pointercancel"
  - "克制与减弱动效降级（reduced-motion-safe）：禁止 transition: all、空闲呼吸灯、表单/表格塞 3D；prefers-reduced-motion: reduce 下展平一切位移与 3D，仅保留清晰态变"
do_not_zh:
  - "书写 transition: all 或过渡 width / height / top / left / margin / padding 等布局属性"
  - "任何弹层、菜单或 Tooltip 使用 transform: scale(0)，或在触屏无 @media (hover: hover) 保护裸写 :hover"
  - "给按键回显、表格排序/搜索筛选、高频路由或主 Tab 内容切换强加过渡延迟（必须 0ms 瞬切）"
  - "在高频业务表单或长列表中加入 3D 旋转、空闲呼吸脉冲，或在小程序 touchmove 中调用 setData"
personality: universal-baseline
tone: balanced
platforms:
  - web
  - desktop
  - ios
  - android
  - miniprogram
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#0a0a0a"
tempo:
  press: 75ms
  micro: 140ms
  enter: 200ms
  panel: 280ms
  max: 380ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.25, 1, 0.5, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.975
  popover_enter: 0.94
  modal_enter: 0.95
mechanics:
  press: flat-detent
  popover: snap-sharp
  state_button: crisp-swap
  error: border-flash
  toast: compact-bottom
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: sticky-fade
  data_feedback: tabular-roll
  gesture: snap-sheet
native_mapping:
  ios: "UIViewPropertyAnimator / SwiftUI .snappy(duration: 0.24, extraBounce: 0) + UIImpactFeedbackGenerator"
  android: "Jetpack Compose tween(200ms, FastOutSlowInEasing) / spring(dampingRatio = 0.85f) + windowInsetsPadding"
  miniprogram: "WXSS transform/opacity + WXS / Skyline Worklet (0 bridge setData inside touchmove) + safe-area-inset-bottom"
budget:
  max_specs: 4
  specs:
    - instant-first
    - zero-layout-thrash
    - web-mobile-parity
    - reduced-motion-safe
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Synthesized universal baseline uniting W3C WCAG reduced-motion, Apple HIG, Material Motion, and cross-platform Web/Mobile/MiniProgram engineering invariants.
---

# MOTION.md — Universal Open Standard

> Drop this file next to `./DESIGN.md`. It leaves all colors, typography, and static surfaces untouched and governs **how every control, form, overlay, chart, and mobile view moves**.

## 1. Motion Philosophy & Tempo

Motion is **feedback and spatial clarity, never decoration**. Every animation earns its frames by either confirming direct touch (`75ms` press, `1:1` drag), showing spatial origin (`140–280ms` popovers, sheets, disclosures), or absorbing network latency (`>=400ms` anti-flash hold). Everything high-frequency—keystrokes, search filters, table sorting, tab bodies—stays strictly **`0ms`**.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.975)`) |
| Micro state (hover, switch, checkbox, focus) | `140ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.94`), `opacity` |
| Panel / disclosure / chart draw (ceiling) | `280ms` (max `380ms`) | `cubic-bezier(0.25, 1, 0.5, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (always faster than enter) | `140ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, CSS `grid-template-rows`, and SVG `stroke-dashoffset`. NEVER write `transition: all` or animate `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Origin-Anchored Overlays**: Anchor `transform-origin` to the trigger corner and start at `scale >= 0.94` (NEVER `scale(0)` or `ease-in` on entrances). Restore `document.activeElement` unconditionally on `Escape` or close.
- **Zero-Shift Disclosures & Forms**: Expand inline validation errors, conditional fields, and accordions via `grid-template-rows: 0fr -> 1fr` + native `inert` while collapsed. Keep keystroke echo `0ms`, lock async submit buttons in `grid-area: 1 / 1` (`0px` width jump, `aria-disabled="true"`), and drive upload/progress fills strictly with `transform: scaleX()`.
- **Calm Data & Charts**: Sort/filter tables at `0ms` (zero FLIP shuffling). Grow bars via baseline `scaleY`, draw paths via `stroke-dashoffset`, and lock dynamic counters with `font-variant-numeric: tabular-nums`.
- **Showcase 3D Boundary**: Keep 3D tilt (`<= ±10deg`) and `backdrop-filter` glass strictly to Hero focal artifacts — NEVER inside daily forms, tables, or long lists.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep keyboard `:focus-visible` crisp (`0ms`) and warm up toolbar tooltips (`400ms` cold → `0ms` sibling switch).
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size (prevents iOS Safari zoom); convert `>4`-option selects and multi-level pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or at the top edge so soft keyboards never hide them; bind BOTH `pointerup` and `pointercancel` on every drag.
- **iOS (`SwiftUI / UIKit`)**: `UIViewPropertyAnimator` / SwiftUI `.snappy(duration: 0.24, extraBounce: 0)` + `UIImpactFeedbackGenerator` detents.
- **Android (`Compose`) & Mini Program**: Compose `tween(200ms, FastOutSlowInEasing)` + `windowInsetsPadding`; WeChat Mini Program WXSS `transform/opacity` + WXS / Skyline Worklets (**NEVER call `setData` inside `touchmove`**).

## 4. Signature Feel

### 4.1 Instant-First Hierarchy (`instant-first`)
- Keep keystrokes, table sorting, query filtering, and tab panel swaps at `0ms` while using `75–280ms` strictly for spatial orientation and tactile confirmation.

### 4.2 Zero-Shift Continuity (`zero-layout-thrash`)
- Unite forms, accordions, state buttons, upload bars, and live metrics under one layout-safe law: `grid-template-rows`, `grid-area: 1/1`, `scaleX/scaleY`, and `tabular-nums`.

### 4.3 Adaptive Cross-Platform Ergonomics (`web-mobile-parity`)
- One behavioral language automatically adapts between desktop precision (`@media (hover: hover)`, corner menus) and thumb ergonomics (`>=44px`, Bottom Sheets, keyboard-safe errors, `pointercancel`).

### 4.4 Reduced-Motion Isolation (`reduced-motion-safe`)
- Collapse displacement, bounce, and 3D tilt to `none` (`1ms` opacity state swaps) under `prefers-reduced-motion: reduce` while keeping focus rings and functional disclosures intact.

## 5. Do NOT Animate & Reduced Motion

- **Do NOT use `transition: all`** or transition layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`).
- **Do NOT open overlays from `scale(0)`** or write unprotected `:hover` rules outside `@media (hover: hover)`.
- **Do NOT add latency to typing, table sorting/filtering, tab bodies, or bottom nav switches** (`0ms` mandatory).
- **Do NOT place 3D tilt, idle pulse loops, or scroll hijacking inside productive forms/tables**, and **NEVER call `setData` inside `touchmove`**.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel); `decorative` = `off`; `material` = `freeze` static high-contrast layers.
- **Verification Gate**: Run `npx github:Wangjian-damon/motion-kit lint ./src` before shipping.
