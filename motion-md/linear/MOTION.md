---
version: "2.0"
id: linear
name: Linear
category: Developer Tools & SaaS
scenarios:
  - saas-dashboard
tagline: Surgical keyboard-first precision — 120–180ms zero-overshoot transitions, instant list focus, and zero wasted frames.
tagline_zh: 手术刀级键盘优先精密手感 — 120–180ms 零过冲过渡、列表瞬时切换与零冗余帧。
primitives_zh:
  - "指令面板（command-palette）：顶部 16vh 锚定防止过滤时输入框上下跳动，前缀筛选与 ↑↓ 焦点 0ms 瞬切"
  - "零宽跳态变按钮（state-button）：同格 Grid 叠放四态文案，120ms 原地透明直换，报错仅闪红边不摇晃"
  - "极速贴点菜单（anchor-popover）：transform-origin 对齐触发角，scale(0.98) 160ms 无模糊零过冲弹出"
do_not_zh:
  - "方向键或 J/K 列表行焦点移动 — 必须 0ms 瞬切，禁止滑动高亮条拖影"
  - "实时搜索与筛选结果重排 — 必须 0ms 立即落定，不做 FLIP 洗牌延迟"
  - "批量复选框、状态切换与优先级徽章 — 瞬切或 <=80ms 变色，严禁弹跳"
personality: surgical-precision
tone: restrained
platforms:
  - web
  - desktop
pairs_with_design_md: https://getdesign.md/linear/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#5e6ad2"
tempo:
  press: 70ms
  micro: 120ms
  enter: 160ms
  panel: 220ms
  max: 260ms
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985
  popover_enter: 0.98
  modal_enter: 0.97
mechanics:
  press: flat-detent
  popover: snap-sharp
  state_button: crisp-swap
  error: border-flash
  toast: compact-bottom
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: none
  data_feedback: instant-rows
  gesture: none
forms:
  input_focus: instant-ring
  toggle: crisp-snap
  select: snap-list
  slider_stepper: crisp-step
  upload: scaleX-progress
  validation: border-flash-only
canvas:
  dnd: drop-line-2px
  selection: instant-marquee
  shortcuts: top-16vh-hud
spatial_3d: off
native_mapping:
  ios: "UIViewPropertyAnimator easeOut(0.16) / SwiftUI .snappy(duration: 0.16, extraBounce: 0)"
  android: "Compose tween(160, CubicBezierEasing(0.16f, 1f, 0.3f, 1f)), instant state swap"
  miniprogram: "WXSS compositor transform/opacity <=160ms; 0ms tab & list triage; env(safe-area-inset-bottom)"
budget:
  max_specs: 5
  specs:
    - command-palette
    - state-button
    - anchor-popover
    - toast-stack
    - scroll-fade
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Linear web interface observations, published keyboard-first design engineering essays, and compositor-only timing verification.
---

# Linear — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Linear. Not affiliated with or endorsed by Linear Orbit, Inc.

## 1. Motion Philosophy

Linear feels fast not because it skips polish, but because **every millisecond of motion earns its place**. Animations behave like precision hardware detents: aggressive front-loaded deceleration (`cubic-bezier(0.16, 1, 0.3, 1)`), zero elastic overshoot, and a strict `260ms` ceiling on routine UI choreography.

Motion serves one job: orienting spatial hierarchy (where a command palette, popover, or toast came from) without ever delaying a keyboard power user. High-frequency navigation—moving across issue rows, filtering queries, switching views—stays instantaneous (`0ms`).

This file governs **time, physics, interaction states, and restraint only**. Inherit all dark surface ladders, hairlines, typography, and indigo accents untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Pointer press / detent | `70ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Micro-feedback (chips, icon hover, row tint) | `120ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `opacity`, `color`, `background-color`, `border-color` |
| Popover / Command Palette enter | `160ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`scale(0.96) translateY(-6px)` -> `1`), `opacity` |
| Exit / dismiss | `120ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |
| Side panel / drawer / toast stack | `220ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity` |

- **Compositor-only discipline**: Animate `transform` and `opacity` (plus non-layout color fills). Never use `transition: all`, and never transition `width`, `height`, `top`, `left`, or `margin`.
- **Zero overshoot**: Avoid spring bounce (`cubic-bezier` y2 > `1.0`) in productivity views; surfaces settle cleanly on the first arrival.
- **Interruptibility**: Every open/close transition must reverse cleanly mid-flight with zero `transition-delay` carried over after mount.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; flat-detent press (`70ms`); crisp `0ms` `:focus-visible` | Trigger-anchored sharp list (160ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `drop-line-2px`; HUD: `top-16vh-hud` | Native wheel (scroll: `none`); data: `instant-rows`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`220ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `none`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | UIViewPropertyAnimator easeOut(0.16) / SwiftUI .snappy(duration: 0.16, extraBounce: 0); Compose tween(160, CubicBezierEasing(0.16f, 1f, 0.3f, 1f)), instant state swap | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS compositor transform/opacity <=160ms; 0ms tab & list triage; env(safe-area-inset-bottom)** |

- **Hover**: Scope all `:hover` styles inside `@media (hover: hover)` so touch/hybrid devices never retain sticky highlights. Keep hover transitions `<= 120ms` using subtle surface tint shifts rather than elevation lifts.
- **Active / Press**: Apply `transform: scale(0.98)` for `70ms` on primary/secondary buttons and toolbar triggers. Never scale dense list rows or sidebar links on press.
- **Focus (`:focus-visible`)**: Render an immediate (`0ms` onset) `2px` ring using the project accent token from `DESIGN.md`; never remove `outline` without a visible replacement.
- **Async Loading**: Once a submit button enters `loading`, hold it for at least `400ms` to avoid single-frame spinner flashes; lock double-submission with `aria-disabled="true"` and `aria-busy="true"` (never native `disabled`, which drops keyboard focus).
- **Empty / Error States**: Show inline validation immediately anchored beneath the field with zero sibling row jumps; keep empty states calm and static.
- **Break-UI Resilience**: Every issue title, branch name, or workspace label inside flex/grid rows MUST pair `min-w-0` with `truncate`; numeric counts and cycle dates MUST use `font-variant-numeric: tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `flat-detent` press (`scale(0.985)`) + `@media (hover: hover)` tint | `70ms` / `120ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `120ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `120ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `crisp-swap` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `160ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + instant 2px focus ring | `0ms` type / `120ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `120ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap | `120ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile | `160ms` desk / `220ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 0ms track scrub + crisp button press detent | `0ms` scrub / `70ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: compositor scaleX progress bar (no width reflow) | `120ms`–`160ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `border-flash` / `border-flash-only` | `120ms` / `260ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: instant semantic red ring flash + zero-jump inline message (never wobble)) | `160ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `snap-sharp` (`scale(0.98) -> 1`, trigger corner origin) | `160ms` in / `120ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.97)` (instant-swap) with `inert` scrim | `160ms`–`220ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `220ms` `cubic-bezier(0.65, 0, 0.35, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `compact-bottom` capped at `<=3` visible cards | `160ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | `0ms` instant route/sidebar view swap | `0ms` instant | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `120ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `crisp-snap` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `220ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops; filter list `0ms` | `160ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line | `0ms` guide / `220ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Canvas Selection: 0ms marquee box & crisp selection bounds | `0ms`–`120ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `instant-rows`; `scaleY` bars & `stroke-dashoffset` arcs | `160ms`–`260ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `none` (zero scroll hijacking; `once: true`) | `0ms` scrub / `220ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `none` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `220ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `160ms`–`260ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Command Palette (`command-palette`)
- Anchor vertically at `padding-top: min(16vh, 120px)` instead of dead center so filtering items never makes the search bar bounce vertically.
- Enter from `opacity: 0; transform: translate3d(0, -8px, 0) scale(0.96)` in `160ms cubic-bezier(0.16, 1, 0.3, 1)` (`transform-origin: 50% 0%`); backdrop fades in `120ms`.
- Cache `document.activeElement` before opening and restore focus unconditionally on `Escape` or dismiss.
- Arrow-key selection updates active row index at `0ms` with at most a `90–120ms` background tint transition.

### 5.2 Zero-Shift Crisp Action Button (`state-button`)
- Place `idle`, `loading`, `success`, and `error` labels in the same CSS Grid cell (`grid-area: 1 / 1`) so button width stays pixel-identical across states.
- Swap labels with a **crisp in-place opacity crossfade (`120ms`, ZERO vertical rolling or blur)** so rapid actions feel surgical and quiet.
- On failure, **do NOT shake the button** — trigger an instant `180ms` red border/ring flash (`border-flash`) and crisp inline error cue instead of cartoonish wobble.

### 5.3 Trigger-Anchored Razor Snap Menu (`anchor-popover`)
- Align `transform-origin` to the trigger corner (`top right`, `top left`, or `bottom left`).
- Snap in from `scale(0.98) translateY(-2px)` + `opacity: 0` in `150ms` with zero blur and zero overshoot; dismiss in `110ms`. Never start from `scale(0)`.

### 5.4 Stacked Undo Toasts (`toast-stack`)
- Cap visible stack to `3` front-to-back layers (`scale(1)`, `0.95`, `0.90`; `8px` vertical peek), expanding smoothly on `@media (hover: hover)` pointer enter.
- New toasts slide `12px` along Y + `opacity: 0 -> 1` in `200ms`; swipe dismissal uses velocity threshold `>= 0.5px/ms` or `> 30%` width.

### 5.5 Overflow Edge Mask (`scroll-fade`)
- On horizontal kanban boards or wide tables, drive subtle CSS `mask-image` edge feathers (`0 -> 24px`) strictly from scroll offset, collapsing to `0px` at either boundary with zero layout reflow.

## 6. Do NOT Animate

- **Arrow-key / `J`/`K` row focus movement** — MUST be instant (`0ms`); a sliding highlight bar lags behind rapid keyboard triage.
- **Live search & filter re-ordering** — MUST settle immediately (`0ms`) without shuffling rows through FLIP delays.
- **Bulk checkboxes, status toggles, and priority badges** — instant feedback or `<= 80ms` color swap only; no confetti or pop bounce.
- **Main workspace view / sidebar route switches** — swap content cleanly at `0ms` so the app feels native-fast.
- **Decorative ambient motion** — no floating glow blobs, pulsing unread badges, or slow `> 300ms` modal entrances.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse transforms (`translate`, `scale`, shake) to `none` and compress transition duration to `1ms`, preserving crisp opacity state cues and focus indicators.
  - `decorative`: Off completely.
  - `material`: Freeze translucent headers/popovers as solid or static blur surfaces without animated opacity/blur sweeps.
- **Focus Loss Pitfall**: Closing `Cmd+K` or an action popover without returning focus to the triggering element strands keyboard-only users at `<body>`. Always restore saved focus.
- **Delayed Hover Pitfall**: Never leave entrance `transition-delay` active on mounted items; remove stagger delays after first paint so subsequent hover/press feels instantaneous.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Linear's desktop Electron shell includes native macOS window chrome transitions and custom drag-and-drop issue reordering physics not fully specified in web CSS tokens.
- Exact internal millisecond tokens are inferred from public web behavior and design engineering norms (`120–220ms` expo-out band) rather than proprietary source code.

### Verification Gate
- [ ] Routine transitions stay `<= 260ms`, use `ease-out` on entrance, and contain zero `scale(0)` or `transition: all`.
- [ ] `Cmd+K` stays top-anchored (`~16vh`) while filtering down to 0–1 results and restores exact trigger focus on `Escape`.
- [ ] All `:hover` rules sit inside `@media (hover: hover)` and `prefers-reduced-motion: reduce` removes spatial displacement.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
