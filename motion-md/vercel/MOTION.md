---
version: "2.0"
id: vercel
name: Vercel
category: Developer Tools & Cloud
scenarios:
  - saas-dashboard
tagline: Razor-sharp monochrome minimalism — 140–200ms hairline feedback, zero-bounce deployment transitions, and quiet log streaming.
tagline_zh: 极简黑白开发者精密感 — 140–200ms 极细描边反馈、零弹跳部署状态与克制日志流。
primitives_zh:
  - "零弹跳极简 Tab 指示器（tabs-direction）：指示胶囊 180ms 水平滑移，而面板内容坚持 0ms 瞬切零拖沓"
  - "三层景深 Sonner 堆叠提示（toast-stack）：前端主通知清晰在前、后两张缩微 0.95/0.90 潜伏，悬停平滑散开"
  - "零宽跳部署与复制态变按钮（state-button）：同格 Grid 叠放状态，140ms 退场 180ms 入场并锁定至少 400ms"
do_not_zh:
  - "Tab 正文面板加滑动/淡入切页 — 仅动指示器，内容必须 0ms 瞬切"
  - "构建日志流无脑锁死滚动条或筛选环境变量加列表重排动画（0ms 更新）"
  - "彩色光斑背景、霓虹描边或弹簧过冲（破坏 Geist 黑白精密感）"
personality: monochrome-precision
tone: restrained
platforms:
  - web
pairs_with_design_md: https://getdesign.md/vercel/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#171717"
tempo:
  press: 75ms
  micro: 140ms
  enter: 180ms
  panel: 240ms
  max: 300ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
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
  state_button: crisp-swap
  error: border-flash
  toast: stacked-sonner
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: sticky-fade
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
  dnd: none
  selection: none
  shortcuts: top-16vh-hud
spatial_3d: off
native_mapping:
  ios: "Mobile dashboard web/PWA: crisp <=240ms hairline fades + 0ms tab/log stream switches"
  android: "Compose monochrome bottom sheet + 36dp smart scroll lock on build logs"
  miniprogram: "WXSS crisp 160ms hairline state transitions + 0ms route/deployment status tab switches"
budget:
  max_specs: 5
  specs:
    - state-button
    - tabs-direction
    - toast-stack
    - anchor-popover
    - scroll-fade
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Vercel & Geist UI observations (Sonner toast stack, hairline tab indicators, instant deployment dashboards, zero-overshoot controls).
---

# Vercel — MOTION.md

> Independent motion analysis inspired by publicly observable UX across Vercel and Geist interfaces. Not affiliated with or endorsed by Vercel Inc.

## 1. Motion Philosophy

Vercel's motion language embodies **engineered quietness**. In a stark black-and-white Geist environment with `1px` hairlines, excessive motion looks instantly loud and cheap. Transitions stay tightly bounded (`140–200ms`), critically damped with zero elastic overshoot, and strictly serve state clarity—sliding a crisp tab indicator, revealing a deployment popover from its trigger, or stacking calm Sonner-style notifications.

This file governs **time, physics, interaction states, and restraint only**. Inherit Geist typography, stark `#ffffff` / `#171717` surfaces, and `#0070f3` accents untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Button / copy-command press | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Hairline border / tab hover tint | `140ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `color`, `background-color`, `border-color`, `opacity` |
| Popover / deployment menu / tab indicator | `180ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`scale(0.96)` -> `1`), `opacity` |
| Drawer / toast stack expansion | `240ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity` |
| Exit / dismiss | `130ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Compositor-only**: Animate `transform`, `opacity`, and color fills only; zero `transition: all` and zero layout transitions.
- **Zero bounce**: Keep every ease curve monotonically settling (`y2 <= 1.0`).

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; flat-detent press (`75ms`); crisp `0ms` `:focus-visible` | Trigger-anchored sharp list (180ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `top-16vh-hud` | Native wheel (scroll: `sticky-fade`); data: `instant-rows`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`240ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `none`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | Mobile dashboard web/PWA: crisp <=240ms hairline fades + 0ms tab/log stream switches; Compose monochrome bottom sheet + 36dp smart scroll lock on build logs | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS crisp 160ms hairline state transitions + 0ms route/deployment status tab switches** |

- **Hover**: Scope all `:hover` highlights inside `@media (hover: hover)` using subtle hairline contrast or faint `#f5f5f5` / `rgba(255,255,255,0.06)` hover pills (`140ms`).
- **Active / Press**: Crisp `scale(0.98)` (`75ms`) on buttons and segmented controls; instant copy-to-checkmark swap (`140ms`) on CLI/code snippets with `0px` button width shift.
- **Focus (`:focus-visible`)**: Sharp `2px` focus ring (`#0070f3` or high-contrast ink) with zero delay.
- **Deploy / Async Loading**: Hold submit spinner `>= 400ms` once triggered (`aria-disabled="true"` + `aria-busy="true"`); show live build logs with `36px` smart scroll-lock so developers inspecting an earlier error line are never yanked back down.
- **Break-UI Resilience**: Long deployment URLs, git commit hashes, and env var names MUST pair `min-w-0` + `truncate`; build durations and latency metrics MUST use `tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `flat-detent` press (`scale(0.985)`) + `@media (hover: hover)` tint | `75ms` / `140ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `140ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `140ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `crisp-swap` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `180ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + instant 2px focus ring | `0ms` type / `140ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `140ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap | `140ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile | `180ms` desk / `240ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 0ms track scrub + crisp button press detent | `0ms` scrub / `75ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: compositor scaleX progress bar (no width reflow) | `140ms`–`180ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `border-flash` / `border-flash-only` | `140ms` / `300ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: instant semantic red ring flash + zero-jump inline message (never wobble)) | `180ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `snap-sharp` (`scale(0.97) -> 1`, trigger corner origin) | `180ms` in / `140ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.97)` (instant-swap) with `inert` scrim | `180ms`–`240ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `240ms` `cubic-bezier(0.65, 0, 0.35, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `stacked-sonner` capped at `<=3` visible cards | `180ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | `0ms` instant route/sidebar view swap | `0ms` instant | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `140ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `crisp-snap` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `240ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops; filter list `0ms` | `180ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `240ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`140ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `instant-rows`; `scaleY` bars & `stroke-dashoffset` arcs | `180ms`–`300ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `sticky-fade` (zero scroll hijacking; `once: true`) | `0ms` scrub / `240ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `none` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `240ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `180ms`–`300ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Zero-Jump Deploy & Copy Button (`state-button`)
- Stack `idle / loading / success / error` inside one CSS Grid cell (`grid-area: 1 / 1`) with `140ms` exit / `180ms` enter and `>= 400ms` min loading guard.

### 5.2 Directional Hover & Active Tab Pill (`tabs-direction`)
- Glide a subtle neutral pill or hairline underline between adjacent project tabs (`Overview / Deployments / Logs / Settings`) using `transform` (`180ms cubic-bezier(0.22, 1, 0.36, 1)`), while swapping tab content immediately (`0ms`).

### 5.3 Stacked Notification Toasts (`toast-stack`)
- Stack up to `3` crisp Geist/Sonner-style notifications with front-to-back depth scaling (`1`, `0.95`, `0.90`), expanding cleanly on hover and dismissing smoothly via horizontal swipe.

### 5.4 Trigger-Anchored Dropdown (`anchor-popover`)
- Open project switcher and branch menus from `scale(0.96) translateY(-4px)` at the trigger corner (`180ms`), restoring exact focus on `Escape`.

### 5.5 Clean Horizontal Scroll Mask (`scroll-fade`)
- Feather wide log tables and navigation bars cleanly with CSS `mask-image` that collapses to `0px` at scroll bounds.

## 6. Do NOT Animate

- **Build log line re-renders or fighting upward scroll** — respect reader scroll position immediately.
- **Tab content body transitions** — keep tab panel swaps instant (`0ms`); animate only the indicator pill.
- **Search / environment-variable filtering** — update rows at `0ms`.
- **Colorful glow blobs or elastic spring bounce** — clashes sharply with Geist monochrome restraint.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse tab glides, popover scales, and toast slides to `1ms` opacity swaps while preserving active states and focus rings.
  - `decorative`: Disable marketing triangle/globe/beam effects completely.
  - `material`: Freeze translucent sticky navbars statically.
- **Focus & Scroll Pitfall**: Never strip `outline` on monochrome buttons; high-contrast keyboard rings are essential on light and dark Geist surfaces alike.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Vercel's marketing pages occasionally showcase interactive WebGL beams and architecture diagrams; this spec focuses strictly on the Geist product dashboard and web-app interaction craft.
- Internal React/CSS timing tokens are inferred from public Geist UI and Sonner conventions (`140–240ms`).

### Verification Gate
- [ ] Routine transitions stay `<= 300ms`, zero `transition: all`, zero `scale(0)`, and zero overshoot bounce.
- [ ] Copy/deploy buttons hold `0px` width across state changes and honor `@media (hover: hover)` and `prefers-reduced-motion: reduce`.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
