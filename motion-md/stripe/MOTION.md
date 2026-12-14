---
version: "2.0"
id: stripe
name: Stripe
category: Fintech & Payments
scenarios:
  - ecommerce
  - landing-scroll
  - saas-dashboard
tagline: Calm financial choreography — measured 150–260ms deceleration, tabular numeric continuity, and unshakeable layout stability.
tagline_zh: 冷静克制的金融级动效 — 150–260ms 稳健减速、等宽数字连续滚动与绝对稳定的布局秩序。
primitives_zh:
  - "等宽数字连续滚动（number-flow）：切换按月/按年或账单金额时，仅变化数位 300ms 垂直滚动，小数点与列宽纹丝不动"
  - "3D 透视折页弹窗（anchor-popover）：下拉卡片以 perspective(700px) rotateX(-9deg) 220ms 稳重展开"
  - "右滑金融确认通知与克制微震（toast-stack）：通知从右侧轻盈滑入，报错仅单次 ±3px 微震（220ms）"
do_not_zh:
  - "卡号/CVC/金额实时输入防抖延迟 — 键入响应必须 0ms 零延迟"
  - "财务表格排序、筛选与翻页过渡 — 数据必须 0ms 瞬切以便扫读"
  - "金额或错态做滑稽Q弹过冲 — 严禁 y2 > 1 的玩具弹性破坏金融信任感"
personality: financial-choreography
tone: balanced
platforms:
  - web
pairs_with_design_md: https://getdesign.md/stripe/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#533afd"
tempo:
  press: 80ms
  micro: 150ms
  enter: 220ms
  panel: 300ms
  max: 360ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.97
  popover_enter: 0.96
  modal_enter: 0.95
mechanics:
  press: arrow-nudge
  popover: perspective-fold
  state_button: slide-clean
  error: micro-nudge
  toast: right-slide
  accordion: smooth-poise
macro:
  page_transition: editorial-fade
  scroll: sticky-fade
  data_feedback: tabular-roll
  gesture: none
forms:
  input_focus: float-label
  toggle: flat-slide
  select: fold-menu
  slider_stepper: tabular-detent
  upload: scaleX-progress
  validation: inline-grid-0fr
canvas:
  dnd: none
  selection: none
  shortcuts: inline-kbd-hint
spatial_3d: hero-only
native_mapping:
  ios: "Stripe iOS PaymentSheet: cubic-bezier(0.22,1,0.36,1), 0px jump grid validation, tabular numbers"
  android: "PaymentSheet BottomSheet + Compose animateIntAsState tabular totals; crisp 220ms error reveal"
  miniprogram: "WeChat Pay sheet restraint: 0ms card input, grid-template-rows errors, env(safe-area-inset-bottom)"
budget:
  max_specs: 5
  specs:
    - number-flow
    - state-button
    - accordion
    - anchor-popover
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Stripe web checkout/dashboard observations, Stripe engineering posts on web motion craftsmanship, and compositor-only physics verification.
---

# Stripe — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Stripe. Not affiliated with or endorsed by Stripe, Inc.

## 1. Motion Philosophy

Financial interfaces earn trust through **poise and predictability**. Stripe's motion language sits one gear calmer than a hyper-dense keyboard workbench: slightly more breathing room (`150–260ms`), effortless quart-out deceleration (`cubic-bezier(0.22, 1, 0.36, 1)`), and unmistakable continuity when money, billing tiers, or webhook policies change state.

Nothing jitters, shifts width, or surprises the user mid-checkout. Numbers roll cleanly in tabular columns, accordions open without layout snapping, and payment buttons hold steady width across `idle -> loading -> paid / retry`.

This file governs **time, physics, interaction states, and restraint only**. Preserve Stripe's indigo primary, deep navy ink, thin editorial typography, and atmospheric hero surfaces from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Button press feedback | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.97)`) |
| Micro-interactions (link hover, segmented tab, focus tint) | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `color`, `background-color`, `border-color`, `transform` |
| Popover / pricing card state / accordion | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`scale(0.96)` -> `1`), `opacity`, `grid-template-rows` |
| Checkout drawer / modal / digit roll | `300ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity` |
| Exit / collapse | `160ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity`, `grid-template-rows` |

- **Compositor-first**: Animate `transform` and `opacity` exclusively for movement; use `grid-template-rows: 0fr -> 1fr` for disclosures. Never use `transition: all` or animate `height` / `width` / `margin`.
- **Smooth deceleration**: Never use `ease-in` on entrances or `linear` on discrete UI state changes (reserve `linear` strictly for continuous progress rings or loading spinners).
- **Zero layout jitter**: Currency, counts, and percentages MUST enforce `font-variant-numeric: tabular-nums`.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; arrow-nudge press (`80ms`); crisp `0ms` `:focus-visible` | Subtle 3D perspective fold dropdown (220ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `inline-kbd-hint` | Native wheel (scroll: `sticky-fade`); data: `tabular-roll`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`300ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `none`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | Stripe iOS PaymentSheet: cubic-bezier(0.22,1,0.36,1), 0px jump grid validation, tabular numbers; PaymentSheet BottomSheet + Compose animateIntAsState tabular totals; crisp 220ms error reveal | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WeChat Pay sheet restraint: 0ms card input, grid-template-rows errors, env(safe-area-inset-bottom)** |

- **Hover**: Wrap all `:hover` transitions in `@media (hover: hover)`. On pill CTAs, shift background tone and slide trailing arrow chevrons by `2–3px` (`150ms ease-out`) rather than scaling the entire button upward.
- **Active / Press**: Subtle `scale(0.97)` on button press (`80ms`); release smoothly on `pointerup` or `pointercancel`.
- **Focus (`:focus-visible`)**: High-contrast outer ring (`2px` solid + `2px` offset) synchronized with the primary focus token in `DESIGN.md`.
- **Async Submission & Payment States**: Enforce `>= 400ms` minimum spinner visibility once triggered; prevent duplicate charges with `aria-disabled="true"` + `aria-busy="true"` while keeping keyboard focus anchored on the button.
- **Inline Validation & Errors**: Reveal field-level validation messages cleanly beneath the offending input without jumping sibling form groups; pair severe form rejection with a subtle damped `±4px` shake on the submit button (`360ms`).
- **Break-UI Resilience**: Long webhook URLs, invoice IDs, and merchant names MUST use `min-w-0` + `truncate`; mobile tap controls MUST maintain `>= 44x44px` hit area.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `arrow-nudge` press (`scale(0.97)`) + `@media (hover: hover)` tint | `80ms` / `150ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `150ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `150ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `slide-clean` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `220ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms typing + compact floating/lifting label transform (translateY + scale) | `0ms` type / `150ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: subtle 3D fold list on Desktop; ActionSheet on Mobile | `220ms` desk / `300ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout | `0ms` scrub / `80ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: compositor scaleX progress bar (no width reflow) | `150ms`–`220ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `micro-nudge` / `inline-grid-0fr` | `150ms` / `360ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)) | `220ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `perspective-fold` (`scale(0.96) -> 1`, trigger corner origin) | `220ms` in / `150ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.95)` (editorial-fade) with `inert` scrim | `220ms`–`300ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `300ms` `cubic-bezier(0.65, 0, 0.35, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `right-slide` capped at `<=3` visible cards | `220ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Calm opacity cross-dissolve (`180–240ms`) | `220ms` | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `150ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `smooth-poise` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `300ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: lightweight kbd badges with 0ms mode switching; filter list `0ms` | `220ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `300ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`150ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `tabular-roll`; `scaleY` bars & `stroke-dashoffset` arcs | `220ms`–`360ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `sticky-fade` (zero scroll hijacking; `once: true`) | `0ms` scrub / `300ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `none` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `300ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `hero-only` | `220ms`–`360ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Tabular Numeric Continuity (`number-flow`)
- When switching Monthly/Annual billing or updating live volume metrics, split numeric tokens from the right (ones place leftward) so only digits that actually changed roll vertically (`280–300ms cubic-bezier(0.22, 1, 0.36, 1)`).
- Keep currency symbols, commas, and decimals locked in place with `tabular-nums`; expose a clean `aria-live="polite"` plain-text label for screen readers while marking visual digit reels `aria-hidden="true"`.

### 5.2 Zero-Jump Payment / Save Button (`state-button`)
- Stack `idle`, `loading`, `success`, and `error` labels inside `display: inline-grid` (`grid-area: 1 / 1`) to guarantee `0px` horizontal shift across checkout or settings submission.
- Hold `loading` for at least `400ms`; retain `success` confirmation for `1600ms` and `error` for `2400ms` (allowing immediate click-to-retry from `error`).

### 5.3 Smooth Policy & Tax Disclosure (`accordion`)
- Expand/collapse advanced billing, webhook signing, or FAQ sections using `display: grid; grid-template-rows: 0fr -> 1fr` (`220ms cubic-bezier(0.22, 1, 0.36, 1)`) with `min-height: 0; overflow: hidden` on the inner wrapper.
- Apply the `inert` attribute to collapsed panels so keyboard Tab focus never wanders into hidden controls.

### 5.4 3D Perspective Unfold Popover (`anchor-popover`)
- Unfold dropdowns and navigation cards with Stripe's signature **subtle 3D perspective hinge** (`perspective(700px) rotateX(-9deg) translateY(-6px)` -> flat, `220ms cubic-bezier(0.22, 1, 0.36, 1)`, `transform-origin: top center/right`).
- Auto-flip placement when near viewport edges without clipping shadows or dropdown borders.

### 5.5 Right-Slide Confirmation Toast & Micro-Nudge Error (`toast-stack`)
- Slide async notifications (invoice sent, API key rotated, webhook replayed) smoothly from the right edge (`translateX(18px) -> 0`, `220ms`), pausing auto-dismiss timers while hovered or focused.
- On form/payment error, apply only a restrained single tight micro-nudge (`±3px`, `220ms`) plus crisp red ring—never a cartoonish multi-cycle wobble.

## 6. Do NOT Animate

- **Live card number / CVC / amount typing** — zero motion latency (`0ms`); formatting must never lag behind input.
- **Financial table sorting, search filtering, and pagination** — instant swap (`0ms`) so analysts scan numbers without visual nausea.
- **Playful bounce on monetary totals or error states** — avoid rubbery overshoots (`cubic-bezier` y2 > `1`) that undermine financial seriousness.
- **Unprompted hero WebGL meshes on business dashboards** — keep gradient-mesh atmosphere strictly on marketing heroes per `DESIGN.md`, never behind dense billing tables.
- **Continuous pulsing badges or infinite card hover lifts** — keep resting states still.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Replace digit rolls, button label vertical slides, and popover translation/scale with instant or `1ms` opacity crossfades; switch spinning payment loaders to a gentle `1.2s` opacity pulse so in-progress status remains clear.
  - `decorative`: Disable marketing hero gradient-mesh motion and ambient card reveals completely.
  - `material`: Freeze translucent headers or overlays at their static resting alpha.
- **Double-Charge Pitfall**: Disabling a submit button with native `disabled` drops focus; forgetting to lock clicks during the `success` hold lets rapid clicks fire duplicate requests. Always gate transitions in a pure state machine.
- **Accordion Tab-Trap Pitfall**: Animating `grid-template-rows: 0fr` visually hides buttons inside without removing them from tab order unless `inert` or `visibility: hidden` is toggled on collapse.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Stripe's marketing pages occasionally feature custom WebGL/Canvas gradient meshes and interactive 3D globe showcases; those editorial hero spectacles are intentionally excluded from this product-UI `MOTION.md`.
- Authenticated Checkout / Dashboard micro-timings vary subtly across product tracks; durations here represent the cohesive `150–300ms` web baseline observed publicly.

### Verification Gate
- [ ] All routine transitions stay `<= 360ms` with `ease-out` entrances and zero `transition: all`.
- [ ] Submit/pay button width changes by `0px` across `idle -> loading -> success -> idle`, and enforces `>= 400ms` minimum loading.
- [ ] Numeric KPIs and billing toggles use `tabular-nums` and stay readable under `prefers-reduced-motion: reduce`.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
