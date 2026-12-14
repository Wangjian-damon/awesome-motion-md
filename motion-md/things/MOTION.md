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
forms:
  input_focus: border-tint
  toggle: spring-thumb
  select: fold-menu
  slider_stepper: spring-thumb
  upload: scaleX-progress
  validation: otp-passcode-shake
canvas:
  dnd: lifted-card-spring
  selection: stealth-handles
  shortcuts: inline-kbd-hint
spatial_3d: off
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

## 1. Motion Philosophy

Things 3 is widely admired by app craftspeople for making **ordinary paper lists feel physically real without adding visual clutter**. Clicking a compact to-do row transforms that exact row in place into an elevated note card (`grid-template-rows` + crisp shadow lift in `260–300ms`), keeping surrounding tasks anchored so your eyes never lose place. Completing an item delivers a crisp checkbox pop (`0.86 -> 1.14 -> 1`) without immediately yanking away the row while the user rapidly checks off multiple items.

This file governs **time, physics, interaction states, and restraint only**. Inherit crisp paper whites, soft blue accents, and clear typography untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Checkbox / row press detent | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.96)`) |
| Checkbox completion pop | `180ms` | `cubic-bezier(0.34, 1.38, 0.64, 1)` | `transform`, `opacity`, `background-color` |
| Popover / calendar picker enter | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`scale(0.92)` -> `1`), `opacity`, static `filter` |
| Inline task card morph / drag settle | `300ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows`, `box-shadow` |
| Collapse / card tuck-in | `200ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity`, `grid-template-rows` |

- **Non-jumping inline expand**: Expand card notes/metadata strictly via CSS `grid-template-rows: 0fr -> 1fr` with `min-height: 0; overflow: hidden` and `inert` on collapsed fields.
- **No accidental click-shift**: Never immediately collapse a newly checked item out from under the pointer while the user might check the next sibling item.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; squishy-spring press (`80ms`); crisp `0ms` `:focus-visible` | Subtle 3D perspective fold dropdown (240ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `lifted-card-spring`; HUD: `inline-kbd-hint` | Native wheel (scroll: `none`); data: `optimistic-pop`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`300ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `drag-reorder`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | SwiftUI inline row unfold + Magic Plus draggable spring drop target + gentle checkbox tick pop; Compose animateContentSize task expansion + haptic drag-and-drop list reorder | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS grid-template-rows task detail unfold + physical card elevation lift on long-press drag** |

- **Hover**: Scope subtle toolbar reveals and row highlight tints strictly inside `@media (hover: hover)` (`140ms`).
- **Active / Press**: `scale(0.96)` (`80ms`) on floating `+` button and toolbar pills; gentle paper press on list rows.
- **Focus (`:focus-visible`)**: Clean `2px` blue focus ring around checkboxes, card titles, and inline due-date chips.
- **Break-UI Resilience**: Long task titles, project headings, and tag pills MUST pair `min-w-0` + `truncate`; Today/Upcoming counters use `tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `squishy-spring` press (`scale(0.96)`) + `@media (hover: hover)` tint | `80ms` / `150ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `150ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `150ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `slide-clean` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `240ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + 140ms smooth focus ring tint | `0ms` type / `150ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: subtle 3D fold list on Desktop; ActionSheet on Mobile | `240ms` desk / `300ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 drag + weighted thumb detent & release settle | `0ms` scrub / `80ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: compositor scaleX progress bar (no width reflow) | `150ms`–`240ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `ios-passcode-shake` / `otp-passcode-shake` | `150ms` / `360ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth inline Grid errors on text fields; 3-cycle damped shake only on wrong OTP/PIN) | `240ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `blur-morph` (`scale(0.92) -> 1`, trigger corner origin) | `240ms` in / `150ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.94)` (directional-push) with `inert` scrim | `240ms`–`300ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `300ms` `cubic-bezier(0.32, 0.72, 0, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `compact-bottom` capped at `<=3` visible cards | `240ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Directional horizontal/stacked view push | `240ms` | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `150ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `spring-unfold` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `300ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: lightweight kbd badges with 0ms mode switching; filter list `0ms` | `240ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | DnD Reorder: tactile scale(1.03) lift + soft elevation + damped slot settle | `0ms` guide / `300ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Block Selection: quiet 150ms stealth handles revealed strictly on row hover/focus | `0ms`–`150ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `optimistic-pop`; `scaleY` bars & `stroke-dashoffset` arcs | `240ms`–`360ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `none` (zero scroll hijacking; `once: true`) | `0ms` scrub / `300ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `drag-reorder` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `300ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `240ms`–`360ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Inline Card Unfold Morph (`accordion`)
- Smoothly open clicked row metadata via `grid-template-rows: 0fr -> 1fr` (`280ms cubic-bezier(0.32, 0.72, 0, 1)`) while elevating the active card with clean resting border contrast, toggling `inert` cleanly when closed.

### 5.2 Tactile Checkbox Pop (`tap-feedback`)
- On toggle, pop checkmark box `scale(0.86 -> 1.14 -> 1)` in `180ms` with instant color state change (`0ms` optimistic response).

### 5.3 Lifted Drag & Drop Reorder (`drag-reorder`)
- Lift dragged row gently (`scale(1.02)` + crisp drop shadow) while showing a steady `2px` accent insertion guide between sibling rows (`0ms` slot snap).

### 5.4 Blur-Morph Date & Tag Popover (`anchor-popover`)
- Reveal deadline/area pickers from `scale(0.92) translateY(-4px)` + subtle blur settle (`240ms`), restoring focus to the tag pill on `Escape`.

### 5.5 Fluid Subtask Container (`fluid-height`)
- Smoothly adapt checklist height as subtasks are added (`first-frame silent guard`).

## 6. Do NOT Animate

- **Immediately deleting/hiding checked rows while user is still clicking down a list** — causes misclicks on adjacent items.
- **Scrolling sidebar filters (`Inbox / Today / Anytime`)** — switch views cleanly at `0ms`.
- **Direct `height` transitions on list items** — always use `grid-template-rows` or measured wrappers.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse inline card unfolds, checkbox pops, and drag settles to crisp `1ms` opacity/border updates while preserving `inert` isolation.
  - `decorative`: Disable spring overshoot bounces completely.
  - `material`: Freeze translucent headers statically.
- **Rapid Multi-Check Pitfall**: Keep checked rows visible briefly or in-place inside interactive views rather than sliding the whole list up per click.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Cultured Code's native AppKit/UIKit Magic Plus button drag-to-insert gesture relies on OS-level window coordinate tracking; web equivalents map clean slot-insertion guides.

### Verification Gate
- [ ] Routine transitions stay `<= 360ms`, inline card expansion uses `grid-template-rows` + `inert`, and `:hover` stays inside `@media (hover: hover)`.
- [ ] `prefers-reduced-motion: reduce` disables checkbox scale pop and card travel cleanly.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
