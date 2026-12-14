---
version: "2.0"
id: family
name: Family App
category: Consumer Apps & Micro-Interactions
scenarios:
  - mobile-app
tagline: Design-engineering micro-interaction benchmark — fluid-height trays, zero-jump state buttons, and soft continuous pill morphs.
tagline_zh: 设计工程界微交互天花板 — 流体高度托盘、零宽跳态变按钮与丝滑连续形变胶囊。
primitives_zh:
  - "流体高度多步托盘（fluid-height）：首帧静默零展开，多步切换时外层容器沿 cubic-bezier(0.32, 0.72, 0, 1)（320ms）平滑自适应高度"
  - "垂直微糊滚字态变按钮（state-button）：退场 ±0.7em 160ms + 模糊 2px，入场 240ms，四态叠放同一 Grid 零宽跳"
  - "三层景深 Sonner 堆叠提示（toast-stack）：最多展示 3 层（scale 1/0.95/0.90），悬停平滑展开，支持高速滑扫关闭"
do_not_zh:
  - "首次挂载从 0px 展开高度 — 流体容器必须在首帧以自然高度静默出现"
  - "切换按钮文案时过渡 button width — 严禁宽度抖动挤动邻近控件"
  - "数字/PIN 快速输入时强加动画队列或对金额使用过度 Q 弹阻尼"
personality: fluid-tactile-craft
tone: balanced
platforms:
  - ios
  - web
pairs_with_design_md: https://getdesign.md/apple/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#3b82f6"
tempo:
  press: 80ms
  micro: 160ms
  enter: 240ms
  panel: 320ms
  max: 380ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.32, 0.72, 0, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.95
  popover_enter: 0.92
  modal_enter: 0.93
mechanics:
  press: squishy-spring
  popover: blur-morph
  state_button: vertical-blur-roll
  error: micro-nudge
  toast: stacked-sonner
  accordion: blur-reveal
macro:
  page_transition: directional-push
  scroll: smart-lock-36px
  data_feedback: tabular-roll
  gesture: snap-sheet
spring:
  response: 0.32
  damping_ratio: 0.86
forms:
  input_focus: border-tint
  toggle: spring-thumb
  select: spring-glass
  slider_stepper: spring-thumb
  upload: optimistic-card
  validation: inline-grid-0fr
canvas:
  dnd: none
  selection: none
  shortcuts: none
spatial_3d: off
native_mapping:
  ios: "Family iOS benchmark: fluid-height UIViewPropertyAnimator tray + numeric blur roll + haptic micro-ticks"
  android: "Compose animateContentSize(spring(0.85f)) tray + zero-shift AnimatedContent state buttons"
  miniprogram: "WXSS grid-template-rows fluid tray + stacked <=3 notification layer + safe-area bottom tray"
budget:
  max_specs: 5
  specs:
    - fluid-height
    - state-button
    - dynamic-pill
    - toast-stack
    - anchor-popover
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Family wallet UI walkthroughs, published Benji Taylor & Emil Kowalski design engineering essays on fluid trays and state buttons.
---

# Family App — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Family App and published design engineering breakdowns. Not affiliated with or endorsed by Avara / Family.

## 1. Motion Philosophy

Family is widely treated by design engineers as the modern benchmark for **warm, continuous micro-interactions**. Rather than cutting between disconnected modals, a single bottom tray smoothly adapts its height between multi-step flows, action buttons crossfade labels in place with zero width jump, and status pills morph organically from idle to confirmation.

Every transition uses a silk-smooth heavily damped curve (`cubic-bezier(0.32, 0.72, 0, 1)` for structural morphs, `cubic-bezier(0.22, 1, 0.36, 1)` for reveals): **expressive and tactile without ever feeling gimmicky or slow**.

This file governs **time, physics, interaction states, and restraint only**. Inherit colors, rounded geometry, and typography untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Tactile press | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.96)`) |
| Label exit / micro highlight | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `transform`, `background-color` |
| State button enter / pill morph / popover | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`scale(0.95)` -> `1`), `opacity`, `filter` (`blur(2px -> 0)`) |
| Fluid tray height / step morph | `320ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, measured wrapper container |
| Exit / collapse | `160ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Exit faster than enter**: Outgoing button/tray copy exits in `160ms` while incoming copy enters in `240ms`, preventing muddy text overlap mid-crossfade.
- **No `transition: all` and no `scale(0)`**: Always specify exact properties and start popovers/trays from `>= scale(0.95)`.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; squishy-spring press (`80ms`); crisp `0ms` `:focus-visible` | Frosted spring-glass menu from trigger corner (240ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `none` | Native wheel (scroll: `smart-lock-36px`); data: `tabular-roll`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`320ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `snap-sheet`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | Family iOS benchmark: fluid-height UIViewPropertyAnimator tray + numeric blur roll + haptic micro-ticks; Compose animateContentSize(spring(0.85f)) tray + zero-shift AnimatedContent state buttons | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS grid-template-rows fluid tray + stacked <=3 notification layer + safe-area bottom tray** |

- **Hover**: Wrap all `:hover` effects in `@media (hover: hover)`; use soft background/contrast tints instead of jittery upward card hops.
- **Active / Press**: `scale(0.96)` (`80ms`) on pill buttons and interactive rows, giving every tap unmistakable physical acknowledgement.
- **Focus (`:focus-visible`)**: Clean `2px` ring offset outside rounded pill edges; never strip outlines on step dialogs.
- **Async States (`idle -> loading -> success / error`)**: Enforce `400ms` minimum loading dwell so fast confirmations never flicker a single-frame spinner; guard re-submission with `aria-disabled="true"` + `aria-busy="true"`.
- **Break-UI Resilience**: Long wallet addresses, token names, or memo fields MUST combine `min-w-0` + `truncate` and `tabular-nums` for balances; keep mobile buttons `>= 44x44px`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `squishy-spring` press (`scale(0.95)`) + `@media (hover: hover)` tint | `80ms` / `160ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `160ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `160ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `vertical-blur-roll` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `240ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + 140ms smooth focus ring tint | `0ms` type / `160ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `160ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick | `160ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: frosted spring-glass menu on Desktop; detent sheet on Mobile | `240ms` desk / `320ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 drag + weighted thumb detent & release settle | `0ms` scrub / `80ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: 0ms optimistic attachment preview + scaleX transfer indicator | `160ms`–`240ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `micro-nudge` / `inline-grid-0fr` | `160ms` / `380ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)) | `240ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `blur-morph` (`scale(0.92) -> 1`, trigger corner origin) | `240ms` in / `160ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.93)` (directional-push) with `inert` scrim | `240ms`–`320ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `320ms` `cubic-bezier(0.32, 0.72, 0, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `stacked-sonner` capped at `<=3` visible cards | `240ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Directional horizontal/stacked view push | `240ms` | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `160ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `blur-reveal` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `320ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Inline keyboard hints only; filter list `0ms` | `240ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `320ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`160ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `tabular-roll`; `scaleY` bars & `stroke-dashoffset` arcs | `240ms`–`380ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `smart-lock-36px` (zero scroll hijacking; `once: true`) | `0ms` scrub / `320ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `snap-sheet` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `320ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `240ms`–`380ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Fluid-Height Multi-Step Tray (`fluid-height`)
- Measure an inner content wrapper via `ResizeObserver` and transition outer container smoothly over `300–320ms cubic-bezier(0.32, 0.72, 0, 1)` as users step between views (e.g., Review -> Confirm -> Receipt).
- Suppress transition on first mount (`first-frame silent guard`) so initial render never awkwardly unfolds from `0px`.

### 5.2 Zero-Width-Jump State Button (`state-button`)
- Stack all 4 states inside `display: inline-grid` (`grid-area: 1 / 1`); outgoing label translates `-0.7em` + `blur(2px)` in `160ms`, incoming label enters from `+0.7em` in `240ms`.
- Enforce `400ms` minimum loading, `1600ms` success hold, `2400ms` error hold (click-to-retry immediately), and damped `±4px` independent `translate` error shake.

### 5.3 Continuous Dynamic Pill (`dynamic-pill`)
- Transition status indicators (`Idle -> Processing -> Confirmed`) inside one continuous pill geometry (`240ms`) with subtle status-dot pulse and crisp copy crossfade.

### 5.4 Depth-Layered Toast Stack (`toast-stack`)
- Stack up to `3` toasts with subtle scale progression (`1`, `0.95`, `0.90`) and `8px` vertical reveal; expand smoothly on hover and support horizontal swipe dismissal (`>= 0.5px/ms`).

### 5.5 Silky Blur-Morph Popover (`anchor-popover`)
- Reveal popovers from `scale(0.92) translateY(-4px)` + `filter: blur(5px -> 0)` at the trigger corner (`240ms cubic-bezier(0.32, 0.72, 0, 1)`), flipping cleanly near viewport bounds.

## 6. Do NOT Animate

- **Initial height unfold from `0px` on first mount** — fluid containers must open silently at their natural first-frame height.
- **Button width resizing when swapping labels** — never animate `width` across loading/success states; stack in CSS Grid.
- **Rapid keyboard/PIN digit entry** — digits register immediately (`0ms`) with crisp tactile dot feedback only.
- **Over-bouncing wallets or balances** — keep financial amounts calm and critically damped (`dampingRatio ~0.86`).

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Remove vertical label slides, `blur(2px)`, error shake, and tray height glide (`1ms` opacity/state swap); switch spinner rotation to a `1.2s` gentle opacity pulse.
  - `decorative`: Off completely.
  - `material`: Freeze translucent sheets statically.
- **Unmounted Async Pitfall**: Always clear loading/reset timers on component unmount (`alive` flag) so delayed async resolutions never mutate detached DOM nodes.
- **Hidden Focus Pitfall**: Keep `aria-hidden="true"` on non-active state button labels and `inert` on hidden tray steps.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Family's native iOS app leverages SwiftUI matchedGeometryEffect and Core Haptics micro-ticks that cannot be reproduced identically in browser CSS; this spec translates the exact visual choreography to cross-platform web/mobile equivalents.
- Some custom gesture sheets inside authenticated wallet flows are approximated from public demos and design engineering talks.

### Verification Gate
- [ ] State button width changes by `0px` across all 4 states and enforces `>= 400ms` min loading without dropping keyboard focus.
- [ ] Fluid tray suppresses first-frame mount animation and transitions smoothly between step heights (`<= 380ms`).
- [ ] All `:hover` rules sit inside `@media (hover: hover)` and `prefers-reduced-motion: reduce` disables displacement and blur.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
