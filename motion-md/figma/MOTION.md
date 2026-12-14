---
version: "2.0"
id: figma
name: Figma
category: Creative Tools & Canvas UI
scenarios:
  - creative-canvas
  - saas-dashboard
tagline: Instrument-grade spatial responsiveness — 100–180ms floating HUD popovers, warm-up tooltip groups, and zero-lag tool switching.
tagline_zh: 精密设计工具级空间响应 — 100–180ms 悬浮属性面板、热身提示组与 0ms 工具秒切手感。
primitives_zh:
  - "工具栏热身 Tooltip 组（tooltip-group）：首个悬停静等 400ms 再出现（防扫过闪烁），热身期 300ms 内划过相邻工具 0ms 秒切"
  - "0ms 工具秒切与贴边检查器弹层（anchor-popover）：工具激活态 0ms 锁定，色彩/样式面板在触发旁 170ms 贴点弹出"
  - "数值条调节与折叠区块（accordion）：X/Y/W/H 数值拖拽 1:1 零过渡，右侧 Auto Layout 区块用 grid-template-rows 200ms 折叠"
do_not_zh:
  - "切换画布工具（V/F/R/T）或点击图层列表高亮加延迟动画 — 必须 0ms 立即生效"
  - "每个工具栏图标各自设 300ms 延迟导致快速横扫时满屏气泡乱闪（必须共用热身状态）"
  - "对数字滑块/取色器加弹性过冲 — 专业制图工具必须干脆可控"
personality: canvas-instrument
tone: restrained
platforms:
  - web
  - desktop
pairs_with_design_md: https://getdesign.md/figma/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#0d99ff"
tempo:
  press: 65ms
  micro: 120ms
  enter: 170ms
  panel: 220ms
  max: 280ms
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985
  popover_enter: 0.97
  modal_enter: 0.97
mechanics:
  press: flat-detent
  popover: snap-sharp
  state_button: flat-replace
  error: border-flash
  toast: center-hud
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: sticky-fade
  data_feedback: instant-rows
  gesture: drag-reorder
forms:
  input_focus: instant-ring
  toggle: crisp-snap
  select: snap-list
  slider_stepper: tabular-detent
  upload: dropzone-glow
  validation: border-flash-only
canvas:
  dnd: drop-line-2px
  selection: instant-marquee
  shortcuts: top-16vh-hud
spatial_3d: off
native_mapping:
  ios: "Figma Mirror / iPad: 0ms tool select + touch-guarded toolbar popovers"
  android: "Figma Mobile prototype viewer: instant frame swap + c=0.55 boundary scroll pan"
  miniprogram: "Instrument canvas parity: 400ms->0ms tooltip warmup group + 0ms marquee & tool swap"
budget:
  max_specs: 5
  specs:
    - tooltip-group
    - anchor-popover
    - command-palette
    - accordion
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Figma editor & UI3 floating panel observations (zero-lag toolbars, warm-up tooltips, anchored color/component popovers).
---

# Figma — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Figma. Not affiliated with or endorsed by Figma, Inc.

## 1. Motion Philosophy

Creative canvas tools demand **zero visual interference between hand and canvas**. In Figma's UI3 floating chrome, toolbars and inspector panels behave like crisp drafting instruments: switching tools (`V / F / T / R`) responds in `0ms`, dense toolbar icons use warm-up tooltip groups so scanning across 10 buttons never flashes nervously, and color pickers or property popovers anchor cleanly beside their trigger (`170ms`) without covering the artboard.

`awesome-design-md`'s Figma `DESIGN.md` explicitly omits animations per its no-interaction policy. This `MOTION.md` provides the exact tool-grade motion rules without touching visual tokens.

This file governs **time, physics, interaction states, and restraint only**. Inherit Figma UI surfaces, hairlines, and `#0d99ff` selection blue untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Tool icon / toggle press | `65ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`), `background-color` |
| Inspector scrub / hover tint / tooltip switch | `120ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `opacity`, `background-color`, `border-color` |
| Color picker / property popover / quick actions | `170ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`scale(0.96)` -> `1`), `opacity` |
| Floating inspector section / panel toggle | `220ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity`, `grid-template-rows` |
| Exit / dismiss | `110ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Compositor-only**: Animate `transform` and `opacity` (plus `grid-template-rows` for collapsible property panels). Never use `transition: all` or animate layout dimensions.
- **Zero drag lag**: Numeric scrubber inputs (`X / Y / W / H / Opacity`) and color-wheel handles track pointer `1:1` (`transition: none`).

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; flat-detent press (`65ms`); crisp `0ms` `:focus-visible` | Trigger-anchored sharp list (170ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `drop-line-2px`; HUD: `top-16vh-hud` | Native wheel (scroll: `sticky-fade`); data: `instant-rows`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`220ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `drag-reorder`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | Figma Mirror / iPad: 0ms tool select + touch-guarded toolbar popovers; Figma Mobile prototype viewer: instant frame swap + c=0.55 boundary scroll pan | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **Instrument canvas parity: 400ms->0ms tooltip warmup group + 0ms marquee & tool swap** |

- **Hover**: Guard all `:hover` highlights inside `@media (hover: hover)`; reveal subtle property-row `+` / visibility icons in `120ms` without shifting numeric input widths.
- **Active / Press**: Crisp tonal fill + `scale(0.98)` (`65ms`) on floating dock buttons; active tool state locks immediately (`0ms`) in brand selection blue.
- **Focus (`:focus-visible`)**: Sharp `1.5–2px` selection-blue ring around compact numeric inputs and toolbar buttons.
- **Async Publish / Library Sync**: Hold Publish button loading state `>= 400ms` once triggered (`aria-disabled="true"`), returning cleanly to a bottom pill toast (`Library published`).
- **Break-UI Resilience**: Long layer names and component variant strings inside narrow `240px` inspector panels MUST enforce `min-w-0` + `truncate`; coordinate values MUST use `tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `flat-detent` press (`scale(0.985)`) + `@media (hover: hover)` tint | `65ms` / `120ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `120ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `120ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `flat-replace` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `170ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + instant 2px focus ring | `0ms` type / `120ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `120ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap | `120ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile | `170ms` desk / `220ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout | `0ms` scrub / `65ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: subtle dragover border highlight + scaleX progress fill | `120ms`–`170ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `border-flash` / `border-flash-only` | `120ms` / `280ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: instant semantic red ring flash + zero-jump inline message (never wobble)) | `170ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `snap-sharp` (`scale(0.97) -> 1`, trigger corner origin) | `170ms` in / `120ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.97)` (instant-swap) with `inert` scrim | `170ms`–`220ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `220ms` `cubic-bezier(0.65, 0, 0.35, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `center-hud` capped at `<=3` visible cards | `170ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | `0ms` instant route/sidebar view swap | `0ms` instant | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `120ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `crisp-snap` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `220ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops; filter list `0ms` | `170ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line | `0ms` guide / `220ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Canvas Selection: 0ms marquee box & crisp selection bounds | `0ms`–`120ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `instant-rows`; `scaleY` bars & `stroke-dashoffset` arcs | `170ms`–`280ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `sticky-fade` (zero scroll hijacking; `once: true`) | `0ms` scrub / `220ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `drag-reorder` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `220ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `170ms`–`280ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Warm-Up Toolbar Tooltip Group (`tooltip-group`)
- Wait `400ms` before showing the first icon tooltip (e.g., `Frame F`), then keep a `300ms` warm-up window so sliding across sibling tools (`Text T`, `Comment C`) swaps labels instantaneously at `0ms` with shortcut hints intact.

### 5.2 Trigger-Anchored Inspector Popover (`anchor-popover`)
- Anchor floating fill/stroke/variable pickers directly next to their swatch (`transform-origin` aligned to trigger edge), entering from `scale(0.96)` + `opacity: 0` in `170ms` and flipping cleanly away from viewport edges.

### 5.3 Quick Actions Palette (`command-palette`)
- Top-anchored (`min(16vh, 110px)`) `⌘/` Quick Actions search entering in `160ms` with `0ms` prefix filtering and unconditional focus restoration on `Escape`.

### 5.4 Inspector Section Disclosure (`accordion`)
- Collapse/expand Auto Layout, Effects, or Export sections via `grid-template-rows: 0fr -> 1fr` (`200ms`) + `inert` when hidden.

### 5.5 Floating Canvas Pill Toast (`toast-stack`)
- Quiet dark pill notifications (`Copied CSS`, `Nudged 8px`) floating centered above the bottom toolbar (`170ms` fade + `6px` rise), never blocking top-right Share/Play actions.

## 6. Do NOT Animate

- **Tool selection (`V/F/R/T`) or layer-tree click highlight** — MUST switch in `0ms`.
- **Numeric scrubber dragging or color picker pointer tracking** — `transition: none` for `1:1` precision.
- **Canvas pan/zoom inertia conflicting with DOM transitions** — keep chrome strictly decoupled from canvas rendering.
- **Bouncy springs or oversized modal scales** — creative pros expect drafting-table precision, not toy animations.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse popover scales, accordion glides, and toast slides to `1ms` opacity cues while preserving warm-up tooltip timing and keyboard shortcuts.
  - `decorative`: Disable marketing marquee strips and reveal animations completely.
  - `material`: Freeze floating toolbar translucent surfaces statically.
- **Tooltip Flicker Pitfall**: Giving every toolbar button an independent `300ms` hover fade causes messy overlapping bubbles when scanning quickly across tools. Always coordinate inside a single tooltip group state.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Figma's WebGL/WASM canvas rendering engine (selection handles, smart guides, multiplayer cursors) operates outside DOM CSS; this spec covers the surrounding editor UI chrome and web-app controls.
- Marketing landing page creative showcases are intentionally separated from this product-UI contract.

### Verification Gate
- [ ] Routine chrome transitions stay `<= 280ms`, toolbar tooltips coordinate via `400ms/300ms` warm-up group, and coordinate readouts use `tabular-nums`.
- [ ] `:hover` rules stay inside `@media (hover: hover)` and `prefers-reduced-motion: reduce` disables displacement cleanly.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
