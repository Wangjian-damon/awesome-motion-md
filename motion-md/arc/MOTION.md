---
version: "2.0"
id: arc
name: Arc Browser
category: Spatial Browsers & Workspace UI
scenarios:
  - saas-dashboard
  - landing-scroll
  - creative-canvas
tagline: Spatial window depth — framed Peek previews that push parent space to scale(0.95), spring-glass overlays, and tactile Space shifts.
tagline_zh: 空间级浏览器纵深感 — Peek 预览弹出时父画布轻微后退 scale(0.95)、毛玻璃弹簧浮层与可折叠空间切换。
primitives_zh:
  - "空间 Peek 景深预览（shared-element）：弹出框升起同时，底层主画布丝滑后退至 scale(0.95) 营造清晰前后景深（320ms）"
  - "毛玻璃春意指令与右键菜单（anchor-popover）：static backdrop-filter(20px) + scale(0.90) 弹簧弹出，不每帧改模糊半径"
  - "多空间横向切换与边缘滑移（tabs-direction）：工作空间指示带轻快滑过（260ms），侧边栏收纳零重排"
do_not_zh:
  - "每帧动态过渡 backdrop-filter blur(0→20px) 数值（GPU 极大开销，必须固定模糊半径只动透明与缩放）"
  - "关闭 Peek 预览后不把键盘焦点还给触发的链接/卡片"
  - "在高频网页标签栏里加多余弹性晃动拖慢切标签速度"
personality: spatial-depth-browser
tone: balanced
platforms:
  - desktop
  - ios
  - web
pairs_with_design_md: https://getdesign.md/raycast/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#6366f1"
tempo:
  press: 80ms
  micro: 150ms
  enter: 240ms
  panel: 320ms
  max: 340ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.32, 0.72, 0, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.95
  popover_enter: 0.90
  modal_enter: 0.94
mechanics:
  press: squishy-spring
  popover: spring-glass
  state_button: vertical-blur-roll
  error: micro-nudge
  toast: top-island-drop
  accordion: smooth-poise
macro:
  page_transition: modal-scale-down
  scroll: sticky-fade
  data_feedback: live-flash
  gesture: swipe-edge
native_mapping:
  ios: "Arc Search Mobile: modal-scale-down scale(0.95) parent Peek + spring-glass pill + swipe-edge navigation"
  android: "Compose graphicsLayer scale(0.95) backdrop depth + predictive back gesture continuity"
  miniprogram: "WXSS Peek card scale(0.95) parent depth wrapper + 0ms top-16vh space filter switcher"
budget:
  max_specs: 5
  specs:
    - shared-element
    - anchor-popover
    - tabs-direction
    - state-button
    - tooltip-group
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Arc Browser (The Browser Company) macOS/iOS UX observations (Little Arc / Peek depth framing, Space swipe choreography, Boosts chrome).
---

# Arc Browser — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Arc Browser. Not affiliated with or endorsed by The Browser Company.

## 1. Motion Philosophy & Tempo

Arc feels tactile and spatial because **depth is always relational**: when you open a **Peek** link preview, the preview card does not merely drop in front of a dead flat rectangle—the **underlying parent canvas scales back smoothly (`scale(0.95)`)** while the framed card settles into foreground focus (`320ms`). You understand immediately *where* you came from and how `Esc` returns you to the parent tab.

At the same time, sidebar chrome, frosted translucent overlays (`spring-glass`), and Space switches honor strict `340ms` bounds and never animate expensive CSS blur radii per frame.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95)`) |
| Micro state (hover, switch, focus) | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.9`), `opacity` |
| Panel / disclosure / ceiling | `320ms` (max `340ms`) | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `squishy-spring`, Popover `spring-glass` (origin-anchored `scale >= 0.9`, never `scale(0)`), State Button `vertical-blur-roll` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `micro-nudge`, Toast `top-island-drop`, Accordion `smooth-poise` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `modal-scale-down` · Scroll `sticky-fade` · Data `live-flash` · Gesture `swipe-edge`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: Arc Search Mobile: modal-scale-down scale(0.95) parent Peek + spring-glass pill + swipe-edge navigation
- **Android (`Compose`) & Mini Program**: Compose graphicsLayer scale(0.95) backdrop depth + predictive back gesture continuity · WXSS Peek card scale(0.95) parent depth wrapper + 0ms top-16vh space filter switcher

## 4. Signature Feel

### 4.1 Framed Peek Depth Modal (`shared-element`)
- Transition parent container to `transform: scale(0.95); opacity: 0.72` while foreground Peek card enters from `scale(0.94) translate3d(0, 16px, 0)` over `320ms cubic-bezier(0.32, 0.72, 0, 1)` with `inert` on background controls.

### 4.2 Spring-Glass Space Overlay (`anchor-popover`)
- Launch site/command popovers from `scale(0.90)` with static `backdrop-filter: blur(20px) saturate(185%)` and subtle spring overshoot (`240ms`).

### 4.3 Directional Space Indicator (`tabs-direction`)
- Glide Space tabs (`Personal / Work / Research`) horizontally via `transform` (`240ms`) while switching pinned context cleanly.

### 4.4 Warm-Up Sidebar Tooltip Group (`tooltip-group`)
- Apply `400ms` initial delay / `300ms` warm-up window across compact sidebar icon triggers (`Extensions`, `Library`, `Spaces`).

## 5. Do NOT Animate & Reduced Motion

- **Mutating `backdrop-filter` pixel blur radius across frames** — causes heavy GPU repaints on HiDPI laptops.
- **Slow `> 400ms` tab switching between active browser views** — keep active workspace switching snappy (`<= 240ms`).
- **Leaving background parent buttons focusable while Peek is open** — always apply `inert` to scaled-back canvas.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
