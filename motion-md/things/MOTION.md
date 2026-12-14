---
version: "2.0"
id: things
name: Things 3
category: Native Productivity Apps
scenarios:
  - mobile-app
  - saas-dashboard
tagline: Tactile list craftsmanship — inline card unfold expansion, crisp checkbox spring ticks, and physical Magic Plus momentum.
tagline_zh: 原生效率应用微交互典范 — 待办卡片行内优雅展开、清脆复选框回弹与顺滑拖拽排序手感。
primitives_zh:
  - "待办卡片行内无缝展开（accordion）：点击条目后通过 grid-template-rows + 轻微纸张阴影抬起（280ms），绝不跳页割裂上下文"
  - "清脆复选框完成微爆（tactile-checkbox）：勾选瞬间 scale(0.86→1.14→1) 弹性打勾，延迟温和归档不打断连续勾选"
  - "高阻尼拖拽插槽（drag-reorder）：长按卡片轻抬阴影（scale 1.02），2px 目标线 0ms 瞬贴让位"
do_not_zh:
  - "勾选复选框瞬间立刻隐藏整行导致连点多条时点偏误删"
  - "展开编辑面板时过渡 height 属性造成长列表文字抖动重排"
  - "普通列表行悬停加夸张 3D 倾斜阴影（必须静默克制）"
personality: tactile-list-craft
tone: balanced
platforms:
  - ios
  - desktop
  - web
pairs_with_design_md: https://getdesign.md/apple/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#2563eb"
tempo:
  press: 80ms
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
  press: 0.96
  popover_enter: 0.92
  modal_enter: 0.94
mechanics:
  press: squishy-spring
  popover: blur-morph
  state_button: slide-clean
  error: ios-passcode-shake
  toast: compact-bottom
  accordion: spring-unfold
macro:
  page_transition: directional-push
  scroll: none
  data_feedback: optimistic-pop
  gesture: drag-reorder
native_mapping:
  ios: "SwiftUI inline row unfold + Magic Plus draggable spring drop target + gentle checkbox tick pop"
  android: "Compose animateContentSize task expansion + haptic drag-and-drop list reorder"
  miniprogram: "WXSS grid-template-rows task detail unfold + physical card elevation lift on long-press drag"
budget:
  max_specs: 5
  specs:
    - accordion
    - fluid-height
    - drag-reorder
    - tap-feedback
    - anchor-popover
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Things 3 (Cultured Code) macOS/iOS UX observations (inline task card expansion, Magic Plus button, checkbox pop, clean drag sorting).
---

# Things 3 — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Things 3. Not affiliated with or endorsed by Cultured Code GmbH & Co. KG.

## 1. Motion Philosophy & Tempo

Things 3 is widely admired by app craftspeople for making **ordinary paper lists feel physically real without adding visual clutter**. Clicking a compact to-do row transforms that exact row in place into an elevated note card (`grid-template-rows` + crisp shadow lift in `260–300ms`), keeping surrounding tasks anchored so your eyes never lose place. Completing an item delivers a crisp checkbox pop (`0.86 -> 1.14 -> 1`) without immediately yanking away the row while the user rapidly checks off multiple items.

This file governs **time, physics, interaction states, and restraint only**. Inherit crisp paper whites, soft blue accents, and clear typography untouched from `./DESIGN.md`.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.96)`) |
| Micro state (hover, switch, focus) | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.92`), `opacity` |
| Panel / disclosure / ceiling | `300ms` (max `360ms`) | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `squishy-spring`, Popover `blur-morph` (origin-anchored `scale >= 0.92`, never `scale(0)`), State Button `slide-clean` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `ios-passcode-shake`, Toast `compact-bottom`, Accordion `spring-unfold` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `directional-push` · Scroll `none` · Data `optimistic-pop` · Gesture `drag-reorder`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: SwiftUI inline row unfold + Magic Plus draggable spring drop target + gentle checkbox tick pop
- **Android (`Compose`) & Mini Program**: Compose animateContentSize task expansion + haptic drag-and-drop list reorder · WXSS grid-template-rows task detail unfold + physical card elevation lift on long-press drag

## 4. Signature Feel

### 4.1 Inline Card Unfold Morph (`accordion`)
- Smoothly open clicked row metadata via `grid-template-rows: 0fr -> 1fr` (`280ms cubic-bezier(0.32, 0.72, 0, 1)`) while elevating the active card with clean resting border contrast, toggling `inert` cleanly when closed.

### 4.2 Tactile Checkbox Pop (`tap-feedback`)
- On toggle, pop checkmark box `scale(0.86 -> 1.14 -> 1)` in `180ms` with instant color state change (`0ms` optimistic response).

### 4.3 Lifted Drag & Drop Reorder (`drag-reorder`)
- Lift dragged row gently (`scale(1.02)` + crisp drop shadow) while showing a steady `2px` accent insertion guide between sibling rows (`0ms` slot snap).

### 4.4 Blur-Morph Date & Tag Popover (`anchor-popover`)
- Reveal deadline/area pickers from `scale(0.92) translateY(-4px)` + subtle blur settle (`240ms`), restoring focus to the tag pill on `Escape`.

## 5. Do NOT Animate & Reduced Motion

- **Immediately deleting/hiding checked rows while user is still clicking down a list** — causes misclicks on adjacent items.
- **Scrolling sidebar filters (`Inbox / Today / Anytime`)** — switch views cleanly at `0ms`.
- **Direct `height` transitions on list items** — always use `grid-template-rows` or measured wrappers.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
