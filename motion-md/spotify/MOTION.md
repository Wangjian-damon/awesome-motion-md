---
version: "2.0"
id: spotify
name: Spotify
category: Media & Audio Apps
scenarios:
  - media-social
  - mobile-app
tagline: Dark tactile media flow — 80ms play/like press detents, continuous Now Playing expand, and rhythmic zero-reflow equalizer bars.
tagline_zh: 暗黑触感影音流 — 80ms 播放/收藏按压棘轮、迷你播放器无缝展开与零重排律动频谱。
primitives_zh:
  - "触感播放棘轮按键（play-button-detent）：悬停 album 卡 150ms 抬起绿色播放圆钮，点击 80ms 按压到 scale(0.95) 回弹"
  - "零重排 scaleY 频谱（voice-wave）：仅通过 transform: scaleY()（transform-origin: bottom）驱动四根音柱，离屏或暂停自动静止"
  - "迷你播放器连续展开（shared-element）：320ms 临界阻尼延展为正在播放大卡，进度条拖拽 1:1 零延迟跟手"
do_not_zh:
  - "音轨进度条或音量滑块拖拽时加 CSS transition — 必须 transition: none 1:1 跟手"
  - "用 height 属性驱动频谱跳动（每帧强制重排，必须用 transform: scaleY()）"
  - "后台标签页或不可见区域继续空跑无限频谱动画消耗电量"
personality: tactile-media-flow
tone: balanced
platforms:
  - ios
  - android
  - desktop
  - web
pairs_with_design_md: https://getdesign.md/spotify/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#1db954"
tempo:
  press: 80ms
  micro: 150ms
  enter: 220ms
  panel: 320ms
  max: 380ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.32, 0.72, 0, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.95
  popover_enter: 1.0
  modal_enter: 0.95
mechanics:
  press: squishy-spring
  popover: flat-drop
  state_button: crisp-swap
  error: calm-fade
  toast: compact-bottom
  accordion: mechanical-slide
macro:
  page_transition: shared-element
  scroll: sticky-fade
  data_feedback: optimistic-pop
  gesture: rubber-band
forms:
  input_focus: tonal-fill
  toggle: spring-thumb
  select: native-sheet
  slider_stepper: tabular-detent
  upload: scaleX-progress
  validation: inline-grid-0fr
canvas:
  dnd: drop-line-2px
  selection: none
  shortcuts: inline-kbd-hint
spatial_3d: off
native_mapping:
  ios: "UIKit 80ms play/like press detent + interactive swipe-up Now Playing mini-bar -> fullscreen sheet"
  android: "Compose BottomSheetScaffold mini-player expand + 60fps scaleY equalizer bars"
  miniprogram: "WXSS compositor scaleY visualizer + 80ms touch-bar play detent + safe-area player bar"
budget:
  max_specs: 5
  specs:
    - play-button-detent
    - shared-element
    - voice-wave
    - scroll-fade
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Spotify web/desktop/mobile player observations (album play-button reveal, Now Playing expand, scrub responsiveness, equalizer bars).
---

# Spotify — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Spotify. Not affiliated with or endorsed by Spotify AB.

## 1. Motion Philosophy

Audio interfaces should feel **immediate and rhythmic without ever distracting from album art or playback control**. Clicking Play or scrubbing a timeline must feel instantaneous (`80ms` tactile press), hovering an album card smoothly lifts the green play trigger (`150ms`), and expanding the Mini Player into Now Playing carries visual continuity cleanly (`320ms`).

Ambient motion is earned in exactly one place: the tiny playing-track equalizer indicator—and even that pauses automatically when offscreen, backgrounded, or under reduced motion.

This file governs **time, physics, interaction states, and restraint only**. Inherit Spotify Green, dark obsidian surfaces, and bold display type untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Play / pause / skip / like press | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95)`) |
| Card play-CTA reveal / track row tint | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `transform` (`translateY(6px -> 0)`), `background-color` |
| Queue popover / context menu | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`scale(0.95)` -> `1`), `opacity` |
| Mini-player to Now Playing expand | `320ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity` |
| Dismiss / close | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Compositor-only**: Animate `transform` (`scale`, `scaleY`, `translate3d`) and `opacity` exclusively. Never animate `height` on equalizer bars or use `transition: all`.
- **Zero scrub lag**: Audio progress sliders and volume scrubbers track pointer `1:1` (`transition: none` while dragging).

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; squishy-spring press (`80ms`); crisp `0ms` `:focus-visible` | Flat vertical dropdown (220ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `drop-line-2px`; HUD: `inline-kbd-hint` | Native wheel (scroll: `sticky-fade`); data: `optimistic-pop`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`320ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `rubber-band`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | UIKit 80ms play/like press detent + interactive swipe-up Now Playing mini-bar -> fullscreen sheet; Compose BottomSheetScaffold mini-player expand + 60fps scaleY equalizer bars | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS compositor scaleY visualizer + 80ms touch-bar play detent + safe-area player bar** |

- **Hover**: Wrap card play-button lift (`translateY(6px -> 0)` + `opacity: 0 -> 1`, `150ms`) and track-row actions strictly in `@media (hover: hover)`.
- **Active / Press**: `scale(0.95)` (`80ms`) on circular Play/Pause FABs; slight pop (`0.9 -> 1.16 -> 1`, `200ms`) when toggling Save/Like.
- **Focus (`:focus-visible`)**: High-contrast light/green focus ring on media controls, seek bars, and playlist rows.
- **Buffering / Async Queue**: Hold subtle loading pulse only when audio genuinely buffers (`>= 400ms` guard on network-heavy actions like downloading a playlist); keep Pause immediately responsive.
- **Break-UI Resilience**: Long song titles, featured artist lists, and podcast names MUST combine `min-w-0` + `truncate`; track timestamps MUST use `font-variant-numeric: tabular-nums` so `02:14` never jitters sideways every second.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `squishy-spring` press (`scale(0.95)`) + `@media (hover: hover)` tint | `80ms` / `150ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `150ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `150ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `crisp-swap` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `220ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms typing + soft surface fill tint & crisp hairline focus | `0ms` type / `150ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile | `220ms` desk / `320ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout | `0ms` scrub / `80ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: compositor scaleX progress bar (no width reflow) | `150ms`–`220ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `calm-fade` / `inline-grid-0fr` | `150ms` / `380ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)) | `220ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `flat-drop` (`scale(1) -> 1`, trigger corner origin) | `220ms` in / `150ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.95)` (shared-element) with `inert` scrim | `220ms`–`320ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `320ms` `cubic-bezier(0.32, 0.72, 0, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `compact-bottom` capped at `<=3` visible cards | `220ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Shared-element / framed Peek continuity | `220ms` | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `150ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `mechanical-slide` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `320ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: lightweight kbd badges with 0ms mode switching; filter list `0ms` | `220ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line | `0ms` guide / `320ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`150ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `optimistic-pop`; `scaleY` bars & `stroke-dashoffset` arcs | `220ms`–`380ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `sticky-fade` (zero scroll hijacking; `once: true`) | `0ms` scrub / `320ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `rubber-band` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `320ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `220ms`–`380ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Tactile Play Button Reveal & Detent (`play-button-detent`)
- On album card hover (`@media (hover: hover)`), reveal the floating Play circle from `translate3d(0, 6px, 0)` + `opacity: 0` in `150ms ease-out`; scale cleanly to `1.04` on hover and `0.95` on press (`80ms`).

### 5.2 Mini-Player to Now Playing Continuity (`shared-element`)
- Expand docked player into full artwork sheet in `320ms cubic-bezier(0.32, 0.72, 0, 1)` with interruptible drag-down dismissal on mobile.

### 5.3 Zero-Reflow Playing Equalizer (`voice-wave`)
- Drive 3–5 miniature spectrum bars strictly with `transform: scaleY(var(--bar-h))` (`transform-origin: bottom`)—never mutate `height`.
- Pause automatically on `IntersectionObserver` offscreen, `visibilitychange` background tab, or playback pause.

### 5.4 Horizontal Shelf Edge Mask (`scroll-fade`)
- Feather horizontal playlist/album carousel edges dynamically via CSS `mask-image`, collapsing to `0px` at either scroll end.

### 5.5 Confirmation Toast Stack (`toast-stack`)
- Brief bottom confirmation (`Added to Liked Songs`, `Added to Queue`) entering from `translateY(8px)` in `200ms` without obstructing the player bar.

## 6. Do NOT Animate

- **Audio timeline & volume knob while dragging** — MUST stay `1:1` instantaneous (`transition: none`) so scrubbing feels tight.
- **Playlist/album route switching** — swap views immediately (`0ms`) without blocking transitions.
- **Mutating `height` per frame on spectrum bars** — forces 60fps layout reflow; always use `transform: scaleY()`.
- **Scrolling marquee text on every resting title** — keep truncation clean; never spin multiple headlines simultaneously.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse card play-button slide and Now Playing expand into crisp `120ms` opacity crossfades while keeping play/pause state unmistakable.
  - `decorative`: Freeze equalizer bars into a static subtle active icon (`animation: none`) and disable canvas video loops.
  - `material`: Freeze album-color ambient backdrop gradients statically.
- **Timestamp Jitter Pitfall**: Without `font-variant-numeric: tabular-nums`, elapsed playback timers jitter horizontally every second as `1` swaps to `8`.
- **Background CPU Drain Pitfall**: Equalizer bars left running in background browser tabs waste battery; always pause on `document.hidden`.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Spotify's full-screen Canvas vertical video loops and dynamic album-cover color extraction are media/theming systems outside DOM motion rules.
- Native desktop Electron/CEF and iOS audio session lock-screen animations are platform-specific.

### Verification Gate
- [ ] All routine transitions stay `<= 380ms`, equalizer bars animate strictly via `scaleY()`, and playback timers enforce `tabular-nums`.
- [ ] `:hover` card play reveals stay inside `@media (hover: hover)` and `prefers-reduced-motion: reduce` freezes decorative bars.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
