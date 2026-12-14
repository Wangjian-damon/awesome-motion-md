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
forms:
  input_focus: border-tint
  toggle: spring-thumb
  select: spring-glass
  slider_stepper: spring-thumb
  upload: optimistic-card
  validation: inline-grid-0fr
canvas:
  dnd: lifted-card-spring
  selection: none
  shortcuts: top-16vh-hud
spatial_3d: liquid-glass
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

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; squishy-spring press (`80ms`); crisp `0ms` `:focus-visible` | Frosted spring-glass menu from trigger corner (240ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `lifted-card-spring`; HUD: `top-16vh-hud` | Native wheel (scroll: `sticky-fade`); data: `live-flash`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`320ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `swipe-edge`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | Arc Search Mobile: modal-scale-down scale(0.95) parent Peek + spring-glass pill + swipe-edge navigation; Compose graphicsLayer scale(0.95) backdrop depth + predictive back gesture continuity | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS Peek card scale(0.95) parent depth wrapper + 0ms top-16vh space filter switcher** |

- **Hover**: Wrap pinned-tab hovers, close `×` reveals, and Space indicator pills inside `@media (hover: hover)` (`150ms`).
- **Active / Press**: Weighted `scale(0.95)` (`80ms`) on floating toolbar pills and Space dots; revert on `pointercancel`.
- **Focus (`:focus-visible`)**: High-contrast luminous ring inside both dark Space chrome and light page overlays; restore focus to triggering link after Peek dismisses.
- **Break-UI Resilience**: Long tab titles, pinned URLs, and Space labels MUST enforce `min-w-0` + `truncate`; bookmark counters use `tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `squishy-spring` press (`scale(0.95)`) + `@media (hover: hover)` tint | `80ms` / `150ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `150ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `150ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `vertical-blur-roll` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `240ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + 140ms smooth focus ring tint | `0ms` type / `150ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: frosted spring-glass menu on Desktop; detent sheet on Mobile | `240ms` desk / `320ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 drag + weighted thumb detent & release settle | `0ms` scrub / `80ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: 0ms optimistic attachment preview + scaleX transfer indicator | `150ms`–`240ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `micro-nudge` / `inline-grid-0fr` | `150ms` / `340ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)) | `240ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `spring-glass` (`scale(0.9) -> 1`, trigger corner origin) | `240ms` in / `150ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.94)` (modal-scale-down) with `inert` scrim | `240ms`–`320ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `320ms` `cubic-bezier(0.32, 0.72, 0, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `top-island-drop` capped at `<=3` visible cards | `240ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Background canvas recedes to `scale(0.95)` | `240ms` | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `150ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `smooth-poise` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `320ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops; filter list `0ms` | `240ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | DnD Reorder: tactile scale(1.03) lift + soft elevation + damped slot settle | `0ms` guide / `320ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`150ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `live-flash`; `scaleY` bars & `stroke-dashoffset` arcs | `240ms`–`340ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `sticky-fade` (zero scroll hijacking; `once: true`) | `0ms` scrub / `320ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `swipe-edge` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `320ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `liquid-glass` | `240ms`–`340ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Framed Peek Depth Modal (`shared-element`)
- Transition parent container to `transform: scale(0.95); opacity: 0.72` while foreground Peek card enters from `scale(0.94) translate3d(0, 16px, 0)` over `320ms cubic-bezier(0.32, 0.72, 0, 1)` with `inert` on background controls.

### 5.2 Spring-Glass Space Overlay (`anchor-popover`)
- Launch site/command popovers from `scale(0.90)` with static `backdrop-filter: blur(20px) saturate(185%)` and subtle spring overshoot (`240ms`).

### 5.3 Directional Space Indicator (`tabs-direction`)
- Glide Space tabs (`Personal / Work / Research`) horizontally via `transform` (`240ms`) while switching pinned context cleanly.

### 5.4 Warm-Up Sidebar Tooltip Group (`tooltip-group`)
- Apply `400ms` initial delay / `300ms` warm-up window across compact sidebar icon triggers (`Extensions`, `Library`, `Spaces`).

### 5.5 Floating Top Status Drop (`toast-stack`)
- Confirm `Copied URL` or `Split Added` via a crisp top-centered translucent capsule (`translateY(-14px) scale(0.92) -> 1`, `220ms`).

## 6. Do NOT Animate

- **Mutating `backdrop-filter` pixel blur radius across frames** — causes heavy GPU repaints on HiDPI laptops.
- **Slow `> 400ms` tab switching between active browser views** — keep active workspace switching snappy (`<= 240ms`).
- **Leaving background parent buttons focusable while Peek is open** — always apply `inert` to scaled-back canvas.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Disable parent `scale(0.95)` depth zoom and modal translation; swap Peek and Space views via crisp `1ms` opacity fades while retaining full `inert` focus isolation.
  - `decorative`: Disable colorful gradient border sweeps completely.
  - `material`: Freeze Space translucent sidebar blur statically.
- **Corner Bleed Pitfall**: Ensure `border-radius` + `overflow: hidden` sits on the scaled parent frame so scaled edges clip smoothly.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Arc's native AppKit/SwiftUI rubber-band sidebar pull and metal shader gradient effects depend on macOS CoreAnimation APIs outside standard web CSS.

### Verification Gate
- [ ] Routine transitions stay `<= 340ms`, parent `scale(0.95)` regression sets `inert` on inactive DOM, and zero `backdrop-filter` animation exists.
- [ ] `Escape` closes Peek smoothly and returns focus to the triggering item.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
