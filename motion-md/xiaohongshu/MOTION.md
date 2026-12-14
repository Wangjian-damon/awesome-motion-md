---
version: "2.0"
id: xiaohongshu
name: Xiaohongshu (小红书)
category: Social Discovery & Mobile Apps
scenarios:
  - media-social
  - mobile-app
tagline: Media-first shared continuity — card-to-detail zoom, crisp double-tap heart burst, elastic image pager, and fast comment sheets.
tagline_zh: 图文内容优先的连续转场 — 瀑布流卡片无缝放大、干脆双击点赞爆裂、弹性图集翻页与跟手评论抽屉。
primitives_zh:
  - "瀑布流卡片到详情无缝转场（shared-element）：封面通过 View Transition 或 FLIP（320ms）连续放大，支持下拉手势缩回原卡片"
  - "0ms 乐观点赞微爆（heart-burst-tap）：点赞即刻 0.85→1.24→1（220ms）干脆微爆并同步更新等宽数字计数，绝不等接口返回"
  - "双曲阻尼图集翻页与双停靠评论抽屉（snap-sheet）：图集越界 c=0.55 回弹，评论抽屉 70%/92% 停靠 1:1 跟手下拉"
do_not_zh:
  - "无限瀑布流滚动卡片逐张交错淡入 — 严重拖慢快速刷图并制造闪烁"
  - "等接口成功再高亮红心或先放占位图后图片撑高卡片（必须提前锁死 aspect-ratio）"
  - "几十张可见卡片同时挂连续扫光动画，导致低端机发热掉帧"
personality: media-feed-continuity
tone: balanced
platforms:
  - ios
  - android
  - web
  - miniprogram
pairs_with_design_md: https://getdesign.md/pinterest/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#ff2442"
tempo:
  press: 75ms
  micro: 150ms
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
  popover_enter: 0.90
  modal_enter: 0.92
mechanics:
  press: squishy-spring
  popover: bouncy-hop
  state_button: 3d-key-pop
  error: hud-alert
  toast: center-hud
  accordion: smooth-poise
macro:
  page_transition: shared-element
  scroll: snap-paging
  data_feedback: optimistic-pop
  gesture: snap-sheet
spring:
  response: 0.30
  damping_ratio: 0.76
  rubber_c: 0.55
forms:
  input_focus: tonal-fill
  toggle: spring-thumb
  select: native-sheet
  slider_stepper: crisp-step
  upload: optimistic-card
  validation: hud-toast
canvas:
  dnd: none
  selection: none
  shortcuts: none
spatial_3d: hero-only
native_mapping:
  ios: "iOS MatchedGeometryEffect masonry card -> detail zoom + Hero carousel + Bottom comment detent"
  android: "Compose SharedTransitionLayout image hero + NestedScroll comment bottom sheet"
  miniprogram: "Skyline shared-element card hero + WXS optimistic double-tap heart burst (0ms lag)"
budget:
  max_specs: 5
  specs:
    - shared-element
    - heart-burst-tap
    - snap-sheet
    - rubber-band
    - skeleton-fade
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Xiaohongshu web & mobile discovery feed observations (masonry card zoom, carousel overscroll, like feedback, comment drawer).
---

# Xiaohongshu (小红书) — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Xiaohongshu (RED). Not affiliated with or endorsed by Xingin Information Technology.

## 1. Motion Philosophy

Visual discovery feeds live or die by **spatial continuity between browse and immerse**. Clicking a masonry note card should never flash a blank white screen—the cover image expands continuously into the detail stage (`shared-element`), horizontal image carousels snap with tactile spring weight and hyperbolic edge resistance, and social gestures (like/collect) deliver instant, crisp micro-delight in `<= 240ms`.

Motion stays tightly focused on the media and social actions; scrolling the two-column waterfall itself stays `100%` silky native scroll with zero artificial card-entrance lag.

This file governs **time, physics, interaction states, and restraint only**. Inherit RED crimson accents, clean white cards, and typography untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Card / icon tactile press | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.96)`) |
| Like / collect pop & count tick | `180ms` | `cubic-bezier(0.34, 1.38, 0.64, 1)` | `transform`, `opacity`, `color` |
| Modal / card detail reveal | `260ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`scale(0.94)` -> `1`), `opacity` |
| Shared-element zoom / comment sheet | `320ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, View Transition geometry |
| Dismiss / drag-down close | `220ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Compositor-only**: Animate `transform` and `opacity` only (plus native `document.startViewTransition` where supported). Never use `transition: all` or animate `width`/`height`.
- **Zero scroll-jank**: Never attach per-card stagger entrance animations to rapidly scrolling waterfall feeds.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; squishy-spring press (`75ms`); crisp `0ms` `:focus-visible` | Flat vertical dropdown (240ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `none` | Native wheel (scroll: `snap-paging`); data: `optimistic-pop`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`320ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `snap-sheet`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | iOS MatchedGeometryEffect masonry card -> detail zoom + Hero carousel + Bottom comment detent; Compose SharedTransitionLayout image hero + NestedScroll comment bottom sheet | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **Skyline shared-element card hero + WXS optimistic double-tap heart burst (0ms lag)** |

- **Hover (Desktop Web)**: Guard card image subtle zoom (`scale(1.02)`, `220ms ease-out`) inside `@media (hover: hover)` with `overflow: hidden` so touch devices never stick.
- **Active / Press**: `scale(0.96)` (`75ms`) on cards and pill filters; heart/star icons pop `0.86 -> 1.18 -> 1` in `220ms` on toggle.
- **Focus (`:focus-visible`)**: Visible crimson/brand ring on feed cards, carousel prev/next buttons, and comment inputs.
- **Image Loading (`skeleton-fade`)**: Reserve exact aspect-ratio boxes before image load (`aspect-ratio` CSS, zero masonry jump); crossfade loaded photos cleanly from quiet neutral skeleton in `200ms`.
- **Break-UI & Touch**: Keep bottom interaction bar (Like / Star / Comment) `>= 44x44px` with `env(safe-area-inset-bottom)`; apply `min-w-0` + `line-clamp-2` on card titles and `tabular-nums` on like counts.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `squishy-spring` press (`scale(0.95)`) + `@media (hover: hover)` tint | `75ms` / `150ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `150ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `150ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `3d-key-pop` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `240ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms typing + soft surface fill tint & crisp hairline focus | `0ms` type / `150ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile | `240ms` desk / `320ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 0ms track scrub + crisp button press detent | `0ms` scrub / `75ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: 0ms optimistic attachment preview + scaleX transfer indicator | `150ms`–`240ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `hud-alert` / `hud-toast` | `150ms` / `380ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: centered dark HUD alert + inline focus scroll (zero widget shake)) | `240ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `bouncy-hop` (`scale(0.9) -> 1`, trigger corner origin) | `240ms` in / `150ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.92)` (shared-element) with `inert` scrim | `240ms`–`320ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `320ms` `cubic-bezier(0.32, 0.72, 0, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `center-hud` capped at `<=3` visible cards | `240ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Shared-element / framed Peek continuity | `240ms` | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `150ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `smooth-poise` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `320ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Inline keyboard hints only; filter list `0ms` | `240ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `320ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`150ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `optimistic-pop`; `scaleY` bars & `stroke-dashoffset` arcs | `240ms`–`380ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `snap-paging` (zero scroll hijacking; `once: true`) | `0ms` scrub / `320ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `snap-sheet` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `320ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `hero-only` | `240ms`–`380ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Waterfall-to-Detail Continuity (`shared-element`)
- Pair the feed card cover and detail media frame via native View Transitions (`view-transition-name` handed off cleanly without duplicate names alive simultaneously) or FLIP `scale`/`translate` over `300–320ms`.
- Support interactive drag-down dismissal on mobile detail views that shrinks the image back toward its feed origin.

### 5.2 Crisp Heart & Collect Micro-Pop (`heart-burst-tap`)
- On click or double-tap on media, animate heart icon scale (`0.85 -> 1.2 -> 1`, `220ms`) and immediately increment the adjacent `tabular-nums` counter (`0ms` optimistic UI—never wait for network round-trip).

### 5.3 Elastic Multi-Photo Pager (`rubber-band`)
- Snap horizontally between carousel slides with `touch-action: pan-y` and velocity handoff; past first/last photo, apply hyperbolic rubber-band resistance (`c = 0.55`) and `320ms` rebound on release.

### 5.4 Fast Comment Snap Sheet (`snap-sheet`)
- Summon comments in a `70%` / `92%` two-detent bottom sheet (`300ms`), tracking downward drag `1:1` (`transition: none`) and closing smoothly when flicked downward (`>= 0.55px/ms`).

### 5.5 Zero-Jump Media Skeleton (`skeleton-fade`)
- Fade decoded photography over a calm low-contrast placeholder (`200ms opacity`) with fixed aspect ratio so cards below never jump mid-scroll.

## 6. Do NOT Animate

- **Staggered fade-in on infinite-scroll masonry cards** — makes fast scrolling feel sluggish and hides content behind blank fades.
- **Waiting for API response before toggling Like/Collect** — social taps must respond optimistically in `0ms`.
- **Animating aspect-ratio or height after images decode** — always lock box dimensions upfront.
- **Heavy continuous shimmer bars across dozens of visible cards** — use subtle static or slow single-pass fades only.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Replace shared-element zoom, heart pop scale, and sheet slide with crisp `120ms` opacity crossfades while keeping optimistic like state and sheet usability intact.
  - `decorative`: Disable double-tap floating particle bursts and hover image zooms.
  - `material`: Freeze translucent overlay headers/pills statically.
- **Duplicate `view-transition-name` Pitfall**: Ensure only ONE visible element holds a given `view-transition-name` at a time, or browsers abort the entire transition.
- **Touch Scroll Hijack Pitfall**: Keep `touch-action: pan-y` on horizontal image carousels so vertical browsing never stalls.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Xiaohongshu's native iOS/Android app uses custom gesture-driven interactive modal dismissal tied directly to feed scroll offsets; web implementations approximate this with View Transitions API and drag-to-close overlays.
- Video auto-play crossfades and live-photo playback transitions are media-pipeline concerns outside CSS motion scope.

### Verification Gate
- [ ] Feed cards lock aspect ratios upfront (zero CLS jump on image load) and never delay scrolling with stagger reveals.
- [ ] Like/collect updates optimistically at `0ms`, `:hover` stays inside `@media (hover: hover)`, and `prefers-reduced-motion: reduce` disables scale pops.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
