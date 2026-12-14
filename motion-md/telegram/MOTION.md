---
version: "2.0"
id: telegram
name: Telegram
category: Messaging & 120fps Mobile Apps
scenarios:
  - mobile-app
  - media-social
tagline: 120fps messaging elasticity — upward spring bubble send launch, instant emoji reaction pop, and 1:1 swipe-to-reply.
tagline_zh: 120fps 即时通讯弹性 — 消息气泡上飞弹性落位、表情回应即时微爆与 1:1 右滑引用回复。
primitives_zh:
  - "消息气泡弹性发送轨迹（message-launch）：发出瞬间沿 translateY(14px) scale(0.92)→1 在 220ms 轻弹入列，0ms 上屏绝不卡输入框"
  - "表情 Reaction 微爆与计数滚动（heart-burst-tap）：点击表情回应 0.85→1.2→1 干脆弹出，等宽数字即时更新"
  - "1:1 跟手滑扫引用（swipe-edge）：左滑单条气泡 1:1 露引用图标，超过阈值触发轻推回弹并自动聚焦输入框"
do_not_zh:
  - "等服务器 ACK 返回才把发出消息渲染进聊天列表（必须 0ms 乐观上屏）"
  - "切换不同会话窗口加整页飞入过渡（必须 0ms 瞬切）"
  - "在高频消息滚屏上加每条消息渐入延迟动画"
personality: high-fps-messaging
tone: balanced
platforms:
  - ios
  - android
  - desktop
  - web
pairs_with_design_md: https://getdesign.md/apple/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#229ed9"
tempo:
  press: 70ms
  micro: 140ms
  enter: 220ms
  panel: 280ms
  max: 300ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.34, 1.22, 0.64, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.95
  popover_enter: 0.89
  modal_enter: 0.93
mechanics:
  press: squishy-spring
  popover: spring-glass
  state_button: slide-clean
  error: ios-passcode-shake
  toast: top-island-drop
  accordion: mechanical-slide
macro:
  page_transition: directional-push
  scroll: snap-paging
  data_feedback: optimistic-pop
  gesture: swipe-edge
forms:
  input_focus: border-tint
  toggle: flat-slide
  select: spring-glass
  slider_stepper: spring-thumb
  upload: scaleX-progress
  validation: otp-passcode-shake
canvas:
  dnd: none
  selection: none
  shortcuts: inline-kbd-hint
spatial_3d: liquid-glass
native_mapping:
  ios: "Telegram 120fps CADisplayLink message bubble upward spring launch + frosted spring-glass menus + c=0.55"
  android: "Compose spring(dampingRatio = 0.76f) bubble insert + 1:1 swipe-to-reply row threshold"
  miniprogram: "WXSS cubic-bezier(0.34,1.24,0.64,1) bubble entry + touch-action: pan-y swipe row + safe-area composer"
budget:
  max_specs: 5
  specs:
    - swipe-action
    - heart-burst-tap
    - anchor-popover
    - toast-stack
    - snap-sheet
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Telegram mobile & desktop messaging UX observations (sub-300ms bubble launch, spring-glass context menus, swipe-to-reply, reaction pops).
---

# Telegram — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Telegram. Not affiliated with or endorsed by Telegram Messenger Inc.

## 1. Motion Philosophy

Telegram is the benchmark for **120fps responsive chat physics**: hitting Send immediately launches your message bubble upward from the composer (`translateY(14px) scale(0.92) -> 1` in `220ms cubic-bezier(0.34, 1.22, 0.64, 1)`) at `0ms` optimistic latency while keeping the keyboard and input unobstructed. Long-pressing a bubble opens a frosted translucent context menu (`spring-glass`) directly at the message anchor, while swiping a row horizontally latches a reply quote and snaps back smoothly.

This file governs **time, physics, interaction states, and restraint only**. Inherit Telegram Sky Blue (`#229ed9`), chat wallpaper contrast, and bubble typography untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Send / reaction chip press | `70ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95)`) |
| Reaction pill toggle / hover tint | `140ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `background-color` |
| Bubble send launch / spring-glass menu | `220ms` | `cubic-bezier(0.34, 1.22, 0.64, 1)` | `transform`, `opacity` |
| Reply swipe settle / top alert drop | `280ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`translate3d`), `opacity` |
| Dismiss / close | `160ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Sub-300ms discipline**: Every chat micro-interaction stays `<= 300ms` so fast conversations feel hyper-snappy.
- **Compositor-only**: Animate `transform` and `opacity` only; keep static `backdrop-filter: blur(18px)` on frosted context menus.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; squishy-spring press (`70ms`); crisp `0ms` `:focus-visible` | Frosted spring-glass menu from trigger corner (220ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `inline-kbd-hint` | Native wheel (scroll: `snap-paging`); data: `optimistic-pop`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`280ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `swipe-edge`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | Telegram 120fps CADisplayLink message bubble upward spring launch + frosted spring-glass menus + c=0.55; Compose spring(dampingRatio = 0.76f) bubble insert + 1:1 swipe-to-reply row threshold | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS cubic-bezier(0.34,1.24,0.64,1) bubble entry + touch-action: pan-y swipe row + safe-area composer** |

- **Hover (Desktop)**: Scope message reply/forward hover pills inside `@media (hover: hover)` (`120ms`).
- **Active / Press**: `scale(0.95)` (`70ms`) on Send button and reaction pills; revert cleanly on `pointercancel`.
- **Focus (`:focus-visible`)**: High-contrast cyan focus ring on chat threads, message action buttons, and composer field.
- **Sending & Error States**: Render outgoing messages instantaneously (`0ms` optimistic insert) with clean inline clock -> checkmark swap; failed passcode or blocked send triggers crisp damped horizontal shake (`ios-passcode-shake`).
- **Break-UI Resilience**: Long sender names, forwarded headers, and unread pills MUST enforce `min-w-0` + `truncate`; timestamps and unread counts use `tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `squishy-spring` press (`scale(0.95)`) + `@media (hover: hover)` tint | `70ms` / `140ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `140ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `140ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `slide-clean` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `220ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + 140ms smooth focus ring tint | `0ms` type / `140ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `140ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble | `140ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: frosted spring-glass menu on Desktop; detent sheet on Mobile | `220ms` desk / `280ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 drag + weighted thumb detent & release settle | `0ms` scrub / `70ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: compositor scaleX progress bar (no width reflow) | `140ms`–`220ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `ios-passcode-shake` / `otp-passcode-shake` | `140ms` / `300ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth inline Grid errors on text fields; 3-cycle damped shake only on wrong OTP/PIN) | `220ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `spring-glass` (`scale(0.89) -> 1`, trigger corner origin) | `220ms` in / `140ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.93)` (directional-push) with `inert` scrim | `220ms`–`280ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `280ms` `cubic-bezier(0.34, 1.22, 0.64, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `top-island-drop` capped at `<=3` visible cards | `220ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Directional horizontal/stacked view push | `220ms` | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `140ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `mechanical-slide` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `280ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: lightweight kbd badges with 0ms mode switching; filter list `0ms` | `220ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `280ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`140ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `optimistic-pop`; `scaleY` bars & `stroke-dashoffset` arcs | `220ms`–`300ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `snap-paging` (zero scroll hijacking; `once: true`) | `0ms` scrub / `280ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `swipe-edge` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `280ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `liquid-glass` | `220ms`–`300ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Optimistic Bubble Launch (`toast-stack`)
- Insert newly sent messages at `0ms` animating smoothly from `translate3d(0, 14px, 0) scale(0.92)` -> `1` over `220ms cubic-bezier(0.34, 1.22, 0.64, 1)` while auto-scrolling cleanly only if near bottom.

### 5.2 1:1 Swipe-to-Reply Row (`swipe-action`)
- Track horizontal bubble drag `1:1` (`touch-action: pan-y`), latch reply badge past `56px` drag, and rebound cleanly in `240ms` on release.

### 5.3 Reaction Micro-Burst (`heart-burst-tap`)
- Pop added emoji counters `0.86 -> 1.20 -> 1` (`180ms`) with `tabular-nums` alignment so bubble height never jitters.

### 5.4 Spring-Glass Context Menu (`anchor-popover`)
- Reveal message options from `scale(0.89)` with frosted translucent glass (`backdrop-filter: blur(18px)`) anchored cleanly next to the tapped bubble (`220ms`).

### 5.5 Bottom Attachment Sheet (`snap-sheet`)
- Slide media/file picker up cleanly (`280ms`) with `env(safe-area-inset-bottom)` clearance.

## 6. Do NOT Animate

- **Waiting on network round-trip before animating bubble appearance** — breaks chat immediacy.
- **Switching between chats in the sidebar list** — switch threads instantaneously at `0ms`.
- **Auto-playing looping animated stickers uncontrollably under reduced motion** — respect user accessibility preferences immediately.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse bubble launch trajectories, reaction bounces, and spring-glass scales to `1ms` crisp opacity updates.
  - `decorative`: Freeze animated stickers, emoji effects, and profile sparkles onto static poster frames.
  - `material`: Freeze translucent chat headers and frosted menus statically.
- **Sticker-Storm CPU Pitfall**: Pause looping vector/Lottie stickers when scrolled outside the viewport (`IntersectionObserver`) or backgrounded (`document.hidden`).

## 8. Known Gaps & Verification Gate

### Known Gaps
- Telegram's custom RLottie / TGS GPU sticker decoders and native iOS blurred backdrop compositors run outside standard web CSS.

### Verification Gate
- [ ] Routine transitions stay `<= 300ms`, optimistic send renders at `0ms`, and swipe rows guard `touch-action: pan-y`.
- [ ] Animated reactions & sticker loops stop under `prefers-reduced-motion: reduce`.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
