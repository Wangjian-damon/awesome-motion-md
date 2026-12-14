---
version: "2.0"
id: raycast
name: Raycast
category: Developer Tools & Launchers
scenarios:
  - saas-dashboard
tagline: Sub-160ms command HUD velocity — instant keyboard focus, crisp directional panel push, and zero frame latency for power users.
tagline_zh: 亚 160ms 启动器级极速手感 — 0ms 键盘聚焦、利落层级推入与专为效率狂人打磨的零滞后反馈。
primitives_zh:
  - "亚 160ms 命令 HUD 与顶部 16vh 锚定（command-palette）：前缀优先 0ms 过滤结果，↑↓ 键选中状态零动画直接跳焦"
  - "右下角 ⌘K 触发角贴点菜单（anchor-popover）：从 scale(0.97) translateY(6px) 150ms 利落弹出，Esc 无条件还原焦点"
  - "底部状态条紧凑 HUD 轻提示（toast-stack）：在底部状态栏轻量替换 150ms 确认文本（已复制/已执行），绝不遮挡搜索结果"
do_not_zh:
  - "↑↓ 方向键切换选中行时做滑动高亮动画 — 必须 0ms 瞬时响应连按"
  - "静止不动的鼠标指针意外触发 hover 抢走键盘当前高亮（需 pointermove 门槛）"
  - "任何 >240ms 的慢速弹层或弹性 Q 弹过冲 — 在启动器场景会显得卡顿发黏"
personality: launcher-velocity
tone: restrained
platforms:
  - desktop
  - web
pairs_with_design_md: https://getdesign.md/raycast/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#ff6363"
tempo:
  press: 65ms
  micro: 110ms
  enter: 150ms
  panel: 200ms
  max: 240ms
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.22, 1, 0.36, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985
  popover_enter: 0.98
  modal_enter: 0.97
mechanics:
  press: flat-detent
  popover: snap-sharp
  state_button: flat-replace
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
  dnd: none
  selection: none
  shortcuts: top-16vh-hud
spatial_3d: off
native_mapping:
  ios: "Raycast iOS Companion: 0ms keyboard search list filter + top-anchored command drawer"
  android: "Tablet/Mobile quick launcher: 140ms directional panel push + 0ms key navigation"
  miniprogram: "Desktop-first pattern: 16vh anchored launcher + 0ms arrow selection & query filtering"
budget:
  max_specs: 5
  specs:
    - command-palette
    - anchor-popover
    - toast-stack
    - tabs-direction
    - tooltip-group
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Raycast launcher & web documentation observations (sub-160ms HUD invocation, instant keyboard list traversal, bottom action popovers).
---

# Raycast — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Raycast. Not affiliated with or endorsed by Raycast Technologies Ltd.

## 1. Motion Philosophy

Raycast is the fastest end of the UI motion spectrum: **an instrument built for hands that never leave the keyboard**. Opening the command HUD (`150ms`), pulling up the `⌘K` Action Panel from the bottom-right footer (`150ms`), or showing a quick HUD confirmation toast happens so crisply that the interface feels wired directly into your nervous system.

Note that `awesome-design-md`'s Raycast `DESIGN.md` explicitly notes hover states and in-product command-palette interactions under `Known Gaps`. This `MOTION.md` fills those exact keyboard-first motion contracts cleanly.

This file governs **time, physics, interaction states, and restraint only**. Inherit dark obsidian glass, coral red accents, and monospace shortcut pills untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Keycap / button press | `65ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Shortcut hint / row hover tint | `110ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `opacity`, `background-color`, `color` |
| HUD / `⌘K` action popover enter | `150ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`scale(0.97) translateY(-4px)` -> `1`), `opacity` |
| Sub-view push / footer toast | `200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity` |
| Dismiss / close | `100ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Hard ceiling `240ms`**: Anything slower than `240ms` feels broken in a launcher workflow.
- **Compositor-only**: Animate `transform` and `opacity` only; zero `transition: all` and zero layout transitions.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; flat-detent press (`65ms`); crisp `0ms` `:focus-visible` | Trigger-anchored sharp list (150ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `top-16vh-hud` | Native wheel (scroll: `none`); data: `instant-rows`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`200ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `none`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | Raycast iOS Companion: 0ms keyboard search list filter + top-anchored command drawer; Tablet/Mobile quick launcher: 140ms directional panel push + 0ms key navigation | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **Desktop-first pattern: 16vh anchored launcher + 0ms arrow selection & query filtering** |

- **Keyboard Focus & Selection**: Highlight active command row instantaneously (`0ms` index switch) with high-contrast surface fill; keep focus visible at all times and restore exact trigger focus on `Escape`.
- **Hover**: Guard pointer `:hover` inside `@media (hover: hover)` and prevent stationary mouse cursors from fighting active keyboard arrow navigation (`pointermove` threshold before mouse steals highlight).
- **Active / Press**: Tight `scale(0.98)` (`65ms`) on footer buttons and extension cards; zero scale on command list rows.
- **Async Extension Loading**: Display a razor-thin top progress shimmer inside the HUD header bar while fetching remote extensions (`>= 400ms` min display once shown) without blocking typing or `Escape`.
- **Break-UI Resilience**: Long extension titles, subtitle paths, and keycap hints MUST enforce `min-w-0` + `truncate` so right-aligned shortcut badges never wrap or collide.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `flat-detent` press (`scale(0.985)`) + `@media (hover: hover)` tint | `65ms` / `110ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `110ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `110ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `flat-replace` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `150ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + instant 2px focus ring | `0ms` type / `110ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `110ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap | `110ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile | `150ms` desk / `200ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 0ms track scrub + crisp button press detent | `0ms` scrub / `65ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: compositor scaleX progress bar (no width reflow) | `110ms`–`150ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `border-flash` / `border-flash-only` | `110ms` / `240ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: instant semantic red ring flash + zero-jump inline message (never wobble)) | `150ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `snap-sharp` (`scale(0.98) -> 1`, trigger corner origin) | `150ms` in / `110ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.97)` (instant-swap) with `inert` scrim | `150ms`–`200ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `200ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `compact-bottom` capped at `<=3` visible cards | `150ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | `0ms` instant route/sidebar view swap | `0ms` instant | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `110ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `crisp-snap` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `200ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops; filter list `0ms` | `150ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `200ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`110ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `instant-rows`; `scaleY` bars & `stroke-dashoffset` arcs | `150ms`–`240ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `none` (zero scroll hijacking; `once: true`) | `0ms` scrub / `200ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `none` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `200ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `150ms`–`240ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Ultra-Fast Command HUD (`command-palette`)
- Pin top anchor at `min(16vh, 110px)` so filtering down to 1 item never shifts the search input vertically.
- Enter from `scale(0.97) translateY(-6px)` + `opacity: 0` in `150ms cubic-bezier(0.16, 1, 0.3, 1)`; dismiss in `100ms`.
- Prefix-first filtering updates list results at `0ms`; `ArrowUp`/`ArrowDown` wrap cleanly via modular index math and restore saved focus on close.

### 5.2 Bottom-Right `⌘K` Action Popover (`anchor-popover`)
- Anchor `transform-origin: bottom right` right above the Actions footer button, entering from `scale(0.97) translateY(6px)` in `150ms`.

### 5.3 Compact Footer HUD Toast (`toast-stack`)
- Replace the footer status strip briefly (`150ms` fade + `4px` rise) with crisp confirmation (`Copied to Clipboard`, `Extension Installed`) without spawning tall floating banners over results.

### 5.4 Directional Sub-View Shift (`tabs-direction`)
- When drilling into a detail pane or switching tabs, apply a subtle `10px` horizontal directional offset (`180ms`) matching forward/back mental model.

### 5.5 Warm-Up Keycap Tooltip (`tooltip-group`)
- `400ms` first hover delay with `300ms` instant sibling switch window on compact icon bars.

## 6. Do NOT Animate

- **Arrow-key selection highlight chasing down the list** — MUST snap at `0ms` so holding `ArrowDown` stays razor-responsive.
- **Live query filtering or extension search list reflow** — `0ms` instant updates only.
- **Elastic spring bounce or slow `> 240ms` modal reveals** — breaks launcher velocity.
- **Mouse pointer overriding keyboard selection without movement** — only transfer highlight to pointer on intentional `pointermove`.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse `scale(0.97)` and directional shifts to `1ms` crisp opacity reveals while keeping full `⌘K` shortcuts and focus restoration.
  - `decorative`: Disable marketing stripe/glow animations completely.
  - `material`: Freeze dark HUD backdrop blur statically.
- **Keyboard-vs-Mouse Collision Pitfall**: When scrolling filtered items with arrow keys, if the mouse cursor rests over the list, firing `mouseenter` on scroll steals selection back to the pointer. Gate pointer selection behind real pointer movement.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Raycast's native macOS AppKit/Swift launcher uses system vibrancy materials (`NSVisualEffectView`) and native window shadows outside browser CSS; this spec defines the exact web/Electron HUD motion contract.
- Marketing site hero stripe animations are intentionally excluded from this productivity HUD spec.

### Verification Gate
- [ ] All routine transitions stay `<= 240ms`, command filtering and arrow navigation operate at `0ms`, and `Escape` restores exact prior focus.
- [ ] `:hover` stays inside `@media (hover: hover)` and `prefers-reduced-motion: reduce` removes all spatial displacement.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
