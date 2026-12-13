---
version: "1.1"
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

## 1. Motion Philosophy

Arc feels tactile and spatial because **depth is always relational**: when you open a **Peek** link preview, the preview card does not merely drop in front of a dead flat rectangle—the **underlying parent canvas scales back smoothly (`scale(0.95)`)** while the framed card settles into foreground focus (`320ms`). You understand immediately *where* you came from and how `Esc` returns you to the parent tab.

At the same time, sidebar chrome, frosted translucent overlays (`spring-glass`), and Space switches honor strict `340ms` bounds and never animate expensive CSS blur radii per frame.

This file governs **time, physics, interaction states, and restraint only**. Inherit customizable Space palettes, frosted dark chrome, and typography untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Tab / Boost button press | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95)`) |
| Sidebar hover tint / tooltip | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `background-color`, `transform` |
| Spring-glass command / space pill | `240ms` | `cubic-bezier(0.34, 1.24, 0.64, 1)` | `transform` (`scale(0.90)` -> `1`), `opacity` |
| Peek modal + parent depth regression | `320ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform` (`scale(0.95)`, `translate3d`), `opacity` |
| Dismiss / return from Peek | `200ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Background depth contract**: Scale parent canvas between `1.0` and `0.95` synchronously with entering foreground Peek sheets, using `transform-origin: center center` and zero layout shifts.
- **Static blur performance**: Keep `backdrop-filter: blur(18px)` constant on overlays and fade `opacity` / `transform` only.

## 3. Interaction State Matrix

- **Hover**: Wrap pinned-tab hovers, close `×` reveals, and Space indicator pills inside `@media (hover: hover)` (`150ms`).
- **Active / Press**: Weighted `scale(0.95)` (`80ms`) on floating toolbar pills and Space dots; revert on `pointercancel`.
- **Focus (`:focus-visible`)**: High-contrast luminous ring inside both dark Space chrome and light page overlays; restore focus to triggering link after Peek dismisses.
- **Break-UI Resilience**: Long tab titles, pinned URLs, and Space labels MUST enforce `min-w-0` + `truncate`; bookmark counters use `tabular-nums`.

## 4. Signature Motion Primitives

### 4.1 Framed Peek Depth Modal (`shared-element`)
- Transition parent container to `transform: scale(0.95); opacity: 0.72` while foreground Peek card enters from `scale(0.94) translate3d(0, 16px, 0)` over `320ms cubic-bezier(0.32, 0.72, 0, 1)` with `inert` on background controls.

### 4.2 Spring-Glass Space Overlay (`anchor-popover`)
- Launch site/command popovers from `scale(0.90)` with static `backdrop-filter: blur(20px) saturate(185%)` and subtle spring overshoot (`240ms`).

### 4.3 Directional Space Indicator (`tabs-direction`)
- Glide Space tabs (`Personal / Work / Research`) horizontally via `transform` (`240ms`) while switching pinned context cleanly.

### 4.4 Warm-Up Sidebar Tooltip Group (`tooltip-group`)
- Apply `400ms` initial delay / `300ms` warm-up window across compact sidebar icon triggers (`Extensions`, `Library`, `Spaces`).

### 4.5 Floating Top Status Drop (`toast-stack`)
- Confirm `Copied URL` or `Split Added` via a crisp top-centered translucent capsule (`translateY(-14px) scale(0.92) -> 1`, `220ms`).

## 5. Do NOT Animate

- **Mutating `backdrop-filter` pixel blur radius across frames** — causes heavy GPU repaints on HiDPI laptops.
- **Slow `> 400ms` tab switching between active browser views** — keep active workspace switching snappy (`<= 240ms`).
- **Leaving background parent buttons focusable while Peek is open** — always apply `inert` to scaled-back canvas.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Disable parent `scale(0.95)` depth zoom and modal translation; swap Peek and Space views via crisp `1ms` opacity fades while retaining full `inert` focus isolation.
  - `decorative`: Disable colorful gradient border sweeps completely.
  - `material`: Freeze Space translucent sidebar blur statically.
- **Corner Bleed Pitfall**: Ensure `border-radius` + `overflow: hidden` sits on the scaled parent frame so scaled edges clip smoothly.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Arc's native AppKit/SwiftUI rubber-band sidebar pull and metal shader gradient effects depend on macOS CoreAnimation APIs outside standard web CSS.

### Verification Gate
- [ ] Routine transitions stay `<= 340ms`, parent `scale(0.95)` regression sets `inert` on inactive DOM, and zero `backdrop-filter` animation exists.
- [ ] `Escape` closes Peek smoothly and returns focus to the triggering item.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
