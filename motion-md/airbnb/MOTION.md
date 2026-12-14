---
version: "2.0"
id: airbnb
name: Airbnb
category: Travel & Consumer Marketplaces
scenarios:
  - ecommerce
  - landing-scroll
  - mobile-app
tagline: Warm hospitality choreography — fluid card-to-listing continuity, tactile filter sheets, and calm photography-first poise.
tagline_zh: 温润款待感交互 — 房源卡片连续展开、顺滑筛选抽屉与克制的图片优先节奏。
primitives_zh:
  - "房源搜索栏与详情无缝延展（shared-element）：顶部紧凑搜索胶囊 280–320ms 平滑展开为日期/人数面板并精准交接焦点"
  - "地图/房源多停靠抽屉（snap-sheet）：支持 18%/55%/92% 三档停靠，拖拽阶段 1:1 零过渡跟手，松手按速度投影落定（340ms）"
  - "毛玻璃春意弹层与心愿单红心（anchor-popover）：筛选项以 spring-glass（backdrop-filter: blur(22px) + scale(0.91)）弹簧展开，收藏红心 0.88→1.15→1 轻弹"
do_not_zh:
  - "日历月份或房客人数加减键快速连点 — 计数必须 0ms 立即更新，绝不排队等动画"
  - "搜索网格里的静态房源卡加夸张上浮跳跃 — 保持卡片沉稳以突出实景摄影"
  - "底部抽屉回弹时阻塞地图平移或缩放 — 所有手势必须随时可打断"
personality: warm-hospitality
tone: balanced
platforms:
  - web
  - ios
  - android
pairs_with_design_md: https://getdesign.md/airbnb/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#ff385c"
tempo:
  press: 85ms
  micro: 160ms
  enter: 250ms
  panel: 340ms
  max: 400ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.32, 0.72, 0, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.95
  popover_enter: 0.91
  modal_enter: 0.93
mechanics:
  press: squishy-spring
  popover: spring-glass
  state_button: slide-clean
  error: micro-nudge
  toast: compact-bottom
  accordion: smooth-poise
macro:
  page_transition: shared-element
  scroll: narrative-reveal
  data_feedback: optimistic-pop
  gesture: snap-sheet
spring:
  response: 0.34
  damping_ratio: 0.84
  rubber_c: 0.55
forms:
  input_focus: float-label
  toggle: spring-thumb
  select: spring-glass
  slider_stepper: tabular-detent
  upload: optimistic-card
  validation: inline-grid-0fr
canvas:
  dnd: none
  selection: none
  shortcuts: none
spatial_3d: hero-only
native_mapping:
  ios: "Shared-element listing photo transition + spring-glass search filter sheet + optimistic wishlist pop"
  android: "Compose SharedElement card hero + ModalBottomSheet guest/date picker with safe insets"
  miniprogram: "Skyline hero photo zoom + WXS horizontal gallery pager + env(safe-area-inset-bottom) booking bar"
budget:
  max_specs: 5
  specs:
    - shared-element
    - snap-sheet
    - anchor-popover
    - state-button
    - skeleton-fade
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Airbnb web & mobile booking flows (search bar expansion, map/list sheet detents, wishlist heart pop, photo carousels).
---

# Airbnb — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Airbnb. Not affiliated with or endorsed by Airbnb, Inc.

## 1. Motion Philosophy

Airbnb's motion language balances **editorial warmth with booking confidence**. Photography is always the hero—transitions guide your eye from a search pill into date pickers, from a listing grid into full-bleed photos, and between map pins and bottom sheets with calm, unhurried deceleration (`250–340ms`).

Crucially, `awesome-design-md`'s own Airbnb `DESIGN.md` explicitly lists hover states and loading skeletons under `Known Gaps`. This `MOTION.md` fills those exact gaps cleanly while keeping the Rausch coral palette, rounded surfaces, and typography untouched.

This file governs **time, physics, interaction states, and restraint only**. Inherit all visual tokens from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Button / wishlist heart press | `85ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.96)`) |
| Carousel arrow reveal / category underline | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `transform`, `color` |
| Search popover / date picker / filter dialog | `250ms` | `cubic-bezier(0.34, 1.32, 0.64, 1)` | `transform` (`scale(0.91)` -> `1`), `opacity`, static `backdrop-filter: blur(22px) saturate(190%)` |
| Map/list sheet detent / search pill morph | `340ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity` |
| Dismiss / close | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Compositor-only**: Animate `transform` and `opacity` only; zero `transition: all` and zero layout transitions (`width`/`height`/`top`).
- **Photography stability**: Card imagery must never distort or shift sibling cards during hover or loading.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; squishy-spring press (`85ms`); crisp `0ms` `:focus-visible` | Frosted spring-glass menu from trigger corner (250ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `none` | Native wheel (scroll: `narrative-reveal`); data: `optimistic-pop`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`340ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `snap-sheet`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | Shared-element listing photo transition + spring-glass search filter sheet + optimistic wishlist pop; Compose SharedElement card hero + ModalBottomSheet guest/date picker with safe insets | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **Skyline hero photo zoom + WXS horizontal gallery pager + env(safe-area-inset-bottom) booking bar** |

- **Hover**: Wrap all `:hover` effects in `@media (hover: hover)`. Reveal carousel next/prev arrows smoothly (`160ms opacity`) on card hover; elevate map price pills subtly (`scale(1.06)`, `160ms`) without moving their anchor point.
- **Active / Press**: `scale(0.96)` (`85ms`) on primary Reserve/Search CTAs and wishlist hearts (`0.88 -> 1.15 -> 1` on save).
- **Focus (`:focus-visible`)**: High-contrast dark ink or brand ring (`2px` + `2px` offset) around rounded pills and calendar date cells.
- **Loading & Booking States**: Reserve exact photo card aspect ratios with calm fade-in (`skeleton-fade`, `200ms`); hold Reserve/Confirm loading state `>= 400ms` with `aria-disabled="true"` to prevent double bookings.
- **Break-UI Resilience**: Long listing titles, host names, and currency totals MUST enforce `min-w-0` + `truncate` and `tabular-nums`; keep mobile sheet handles and filter chips `>= 44x44px`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `squishy-spring` press (`scale(0.95)`) + `@media (hover: hover)` tint | `85ms` / `160ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `160ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `160ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `slide-clean` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `250ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms typing + compact floating/lifting label transform (translateY + scale) | `0ms` type / `160ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `160ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick | `160ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: frosted spring-glass menu on Desktop; detent sheet on Mobile | `250ms` desk / `340ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout | `0ms` scrub / `85ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: 0ms optimistic attachment preview + scaleX transfer indicator | `160ms`–`250ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `micro-nudge` / `inline-grid-0fr` | `160ms` / `400ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)) | `250ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `spring-glass` (`scale(0.91) -> 1`, trigger corner origin) | `250ms` in / `160ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.93)` (shared-element) with `inert` scrim | `250ms`–`340ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `340ms` `cubic-bezier(0.32, 0.72, 0, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `compact-bottom` capped at `<=3` visible cards | `250ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Shared-element / framed Peek continuity | `250ms` | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `160ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `smooth-poise` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `340ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Inline keyboard hints only; filter list `0ms` | `250ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `340ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`160ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `optimistic-pop`; `scaleY` bars & `stroke-dashoffset` arcs | `250ms`–`400ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `narrative-reveal` (zero scroll hijacking; `once: true`) | `0ms` scrub / `340ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `snap-sheet` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `340ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `hero-only` | `250ms`–`400ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Listing & Search Pill Continuity (`shared-element`)
- Transition compact top search pill into expanded Who/When/Where bar cleanly (`280–320ms`), keeping focus cleanly inside the chosen field.

### 5.2 Map & Listing Detent Sheet (`snap-sheet`)
- Glide the listing drawer smoothly across map peek (`18%`), half (`55%`), and full (`92%`) stops with `1:1` drag tracking (`transition: none`) and velocity projection on release (`340ms` settle).

### 5.3 Spring-Glass Date & Guest Popover (`anchor-popover`)
- Open calendar, filter, and guest menus from `scale(0.91) translateY(-6px)` aligned to the clicked trigger segment with `spring-glass` lightness (`250ms cubic-bezier(0.34, 1.32, 0.64, 1)`, static `backdrop-filter: blur(22px) saturate(190%)` over translucent warm/dark surface), restoring focus on `Escape`.

### 5.4 Zero-Jump Reserve Button (`state-button`)
- Keep `Reserve -> Checking availability -> Confirmed` locked in one CSS Grid cell (`0px` width jump) with `400ms` minimum loading guard.

### 5.5 Calm Photo Skeleton Fade (`skeleton-fade`)
- Display fixed-ratio neutral placeholders while high-res travel photography loads, fading in cleanly (`200ms`) with zero layout shift.

## 6. Do NOT Animate

- **Calendar month typing or guest stepper rapid clicks** — counts update immediately (`0ms`) without queuing animations.
- **Heavy card elevation jumps across dense search grids** — keep resting cards grounded so photos stand out.
- **Blocking map pan/zoom while bottom sheet settles** — keep map and sheet gestures cleanly interruptible.
- **Bouncing price pins continuously on the map** — highlight only the hovered or selected listing pin.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Replace search bar morphs, sheet slide distances, and heart pop scale with `120ms` opacity transitions while preserving map/list switching and date selection.
  - `decorative`: Disable hover zoom and animated map pin transitions.
  - `material`: Freeze translucent headers statically.
- **Touch Carousel Pitfall**: Ensure `touch-action: pan-y` on horizontal listing photo swipers so vertical page scrolling never jams.
- **Focus Trap Pitfall**: Filter modals must trap Tab focus while open and restore focus to the `Filters` pill on close.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Interactive Mapbox/vector map camera ease-to-bounds animations depend on the underlying map SDK rather than DOM CSS.
- Native mobile shared-element listing transitions are approximated on web using View Transitions API or subtle modal scale reveals.

### Verification Gate
- [ ] Routine transitions stay `<= 400ms`, zero `scale(0)` dialogs, and zero layout shift during photo loading.
- [ ] All `:hover` rules stay inside `@media (hover: hover)`, mobile tap targets are `>= 44x44px`, and `prefers-reduced-motion: reduce` removes displacement cleanly.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
