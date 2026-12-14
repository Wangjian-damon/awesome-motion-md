---
version: "2.0"
id: notion
name: Notion
category: Workspace & Collaborative Docs
scenarios:
  - saas-dashboard
  - creative-canvas
tagline: Quiet editorial workspace calm — 150–200ms stealth block controls, crisp toggle disclosures, and zero distraction while writing.
tagline_zh: 安静克制的文档协作空间 — 150–200ms 轻柔浮现块控件、利落折叠大纲与零打扰写作体验。
primitives_zh:
  - "折叠大纲与标注展开（accordion）：三角标 160ms 旋转 0deg→90deg，通过 grid-template-rows 0fr→1fr 无重排展开并附加 inert"
  - "零缩放墨水溶解弹层（anchor-popover）：从 translateY(-3px) + filter: blur(4px)→0 在 200ms 安静溶现，绝不弹跳缩放"
  - "无声块控件与 2px 拖拽线（drag-reorder）：块悬停/聚焦在 150ms 静默浮现 +/⋮⋮，拖拽放置提示线 0ms 瞬贴插槽"
do_not_zh:
  - "打字、光标移动或 Markdown 实时转换 — 必须保持 0ms 零延迟"
  - "左侧大纲切换文档页面 — 必须 0ms 瞬切画布"
  - "弹性过冲、报错摇晃按钮或装饰性渐变光斑 — 严格维持纸墨阅读专注感"
personality: quiet-workspace
tone: restrained
platforms:
  - web
  - desktop
  - ios
pairs_with_design_md: https://getdesign.md/notion/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#5645d4"
tempo:
  press: 75ms
  micro: 150ms
  enter: 200ms
  panel: 240ms
  max: 300ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985
  popover_enter: 1.0
  modal_enter: 0.97
mechanics:
  press: tonal-highlight
  popover: ink-dissolve
  state_button: flat-replace
  error: calm-fade
  toast: compact-bottom
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: none
  data_feedback: instant-rows
  gesture: drag-reorder
forms:
  input_focus: tonal-fill
  toggle: flat-slide
  select: native-sheet
  slider_stepper: crisp-step
  upload: dropzone-glow
  validation: inline-grid-0fr
canvas:
  dnd: drop-line-2px
  selection: stealth-handles
  shortcuts: inline-kbd-hint
spatial_3d: off
native_mapping:
  ios: "Native block keyboard toolbar + quiet ink-dissolve slash menu + smooth toggle disclosure"
  android: "Compose calm 150ms block handle reveal + 2dp horizontal insertion guide on drag"
  miniprogram: "WXSS writing calm: zero ambient clutter + 0ms page nav + grid-template-rows toggles"
budget:
  max_specs: 5
  specs:
    - accordion
    - anchor-popover
    - drag-reorder
    - tooltip-group
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Notion web & workspace observations plus filling the explicit animation/timing Known Gap noted in Notion DESIGN.md.
---

# Notion — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Notion. Not affiliated with or endorsed by Notion Labs, Inc.

## 1. Motion Philosophy

A writing and knowledge workspace succeeds when **the interface disappears until you reach for it**. Notion's motion language is intentionally understated (`150–200ms`): drag handles (`⋮⋮`) and `+` block triggers fade in quietly on hover, toggle blocks unfold crisply without jumping prose, and `/` slash command menus pop directly beside your caret with zero flourish.

`awesome-design-md`'s Notion `DESIGN.md` explicitly calls out under `Known Gaps`: *"Animation/transition timings not extracted; recommend 150–200ms ease."* This `MOTION.md` turns that single line into a complete, tested interaction contract.

This file governs **time, physics, interaction states, and restraint only**. Inherit paper-white surfaces, warm charcoal text, and Notion typography untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Toolbar / icon press | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`), `background-color` |
| Stealth block handle reveal / hover tint | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `background-color` |
| Slash menu / toggle accordion / peek popover | `200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `filter` (`blur(4px -> 0)` ink dissolve on popovers, `scale: 1`), `transform` (`translateY`), `grid-template-rows` |
| Side peek / sidebar collapse | `240ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity` |
| Exit / dismiss | `130ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Compositor-only**: Animate `transform`, `opacity`, and `grid-template-rows` for toggle blocks; never use `transition: all` or animate block `height` / `margin`.
- **Zero visual noise**: Keep curves strictly critically damped with zero bounce.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; tonal-highlight press (`75ms`); crisp `0ms` `:focus-visible` | Flat vertical dropdown (200ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `drop-line-2px`; HUD: `inline-kbd-hint` | Native wheel (scroll: `none`); data: `instant-rows`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`240ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `drag-reorder`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | Native block keyboard toolbar + quiet ink-dissolve slash menu + smooth toggle disclosure; Compose calm 150ms block handle reveal + 2dp horizontal insertion guide on drag | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS writing calm: zero ambient clutter + 0ms page nav + grid-template-rows toggles** |

- **Stealth Hover (`@media (hover: hover)`)**: Fade marginalia controls (`+`, drag handle, comment icon) cleanly `0 -> 1` in `150ms` on row hover or keyboard `:focus-within`; on touch screens keep essential actions discoverable without relying on hover.
- **Active / Press**: Gentle tonal surface press (`75ms`) on sidebar items and toolbar icons; `scale(0.98)` strictly on primary CTA buttons.
- **Focus (`:focus-visible`)**: Clean blue/brand focus outline on toggles, database view tabs, and dialog controls; never steal caret focus unintentionally.
- **Async Sync & AI Actions**: Quiet inline status badge (`Saving… -> Saved`) without modal interruptions; hold explicit button spinners `>= 400ms` with `aria-disabled="true"`.
- **Break-UI Resilience**: Long page titles, breadcrumbs, and database select tags MUST combine `min-w-0` + `truncate`; database numeric columns MUST enforce `tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `tonal-highlight` press (`scale(0.985)`) + `@media (hover: hover)` tint | `75ms` / `150ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `150ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `150ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `flat-replace` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `200ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms typing + soft surface fill tint & crisp hairline focus | `0ms` type / `150ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile | `200ms` desk / `240ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 0ms track scrub + crisp button press detent | `0ms` scrub / `75ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: subtle dragover border highlight + scaleX progress fill | `150ms`–`200ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `calm-fade` / `inline-grid-0fr` | `150ms` / `300ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)) | `200ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `ink-dissolve` (`scale(1) -> 1`, trigger corner origin) | `200ms` in / `150ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.97)` (instant-swap) with `inert` scrim | `200ms`–`240ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `240ms` `cubic-bezier(0.65, 0, 0.35, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `compact-bottom` capped at `<=3` visible cards | `200ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | `0ms` instant route/sidebar view swap | `0ms` instant | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `150ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `crisp-snap` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `240ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: lightweight kbd badges with 0ms mode switching; filter list `0ms` | `200ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line | `0ms` guide / `240ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Block Selection: quiet 150ms stealth handles revealed strictly on row hover/focus | `0ms`–`150ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `instant-rows`; `scaleY` bars & `stroke-dashoffset` arcs | `200ms`–`300ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `none` (zero scroll hijacking; `once: true`) | `0ms` scrub / `240ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `drag-reorder` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `240ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `200ms`–`300ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Toggle List & Callout Disclosure (`accordion`)
- Rotate triangle indicator `0deg -> 90deg` (`160ms ease-out`) and expand nested blocks via `grid-template-rows: 0fr -> 1fr` (`200ms`) with `inert` applied when collapsed.

### 5.2 Ink-Dissolve Caret & Slash Popover (`anchor-popover`)
- Open `/` command menus and action dropdowns using Notion's **zero-scale editorial ink dissolve** (`opacity: 0 -> 1`, `translateY(-3px) -> 0`, `filter: blur(4px -> 0)` over `180–200ms`, `scale: 1`) anchored to the trigger or caret, flipping upward cleanly near the viewport bottom without playful bounce.

### 5.3 Tactile Block Drag & Drop Indicator (`drag-reorder`)
- Lift dragged block preview slightly (`opacity: 0.85`, subtle elevation) while rendering an instant `2px` crisp drop-line guide between sibling blocks (`0ms` snap to insertion slot) so placement feels effortless and exact.

### 5.4 Warm-Up Toolbar Tooltip Group (`tooltip-group`)
- `400ms` initial hover delay on dense formatting icons; once active, `300ms` warm-up window switches adjacent tooltips at `0ms`.

### 5.5 Quiet Undo Toast (`toast-stack`)
- Compact bottom-center confirmation (`Moved to Trash · Undo`) fading up `8px` in `180ms`, staying out of the typing zone.

## 6. Do NOT Animate

- **Typing, caret movement, or markdown auto-formatting** — MUST stay `0ms` zero-latency.
- **Switching pages in the left sidebar** — swap document canvas at `0ms` so navigating a wiki feels instant.
- **Database table sorting, filtering, or checkbox toggles** — update immediately (`0ms`).
- **Bouncy spring overshoots or decorative gradients** — breaks the quiet paper-and-ink focus of a writing tool.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse toggle expands, side-peek slides, and popover scales to `1ms` opacity updates while keeping triangle rotation state and `inert` focus isolation intact.
  - `decorative`: Off completely.
  - `material`: Freeze floating top bars statically.
- **Keyboard Marginalia Pitfall**: Controls hidden with `opacity: 0` on hover MUST also become visible on `:focus-within` so keyboard users can reach block menus.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Notion's multiplayer presence cursors and collaborative CRDT conflict merges are real-time sync behaviors outside CSS motion tokens.
- Exact internal desktop/web durations are harmonized into the `150–240ms` quiet workspace band.

### Verification Gate
- [ ] Routine transitions stay `<= 300ms`, zero `transition: all`, and typing/page-switching stay `0ms`.
- [ ] Toggle disclosures use `grid-template-rows` + `inert`, `:hover` stays inside `@media (hover: hover)`, and `prefers-reduced-motion: reduce` removes travel cleanly.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
