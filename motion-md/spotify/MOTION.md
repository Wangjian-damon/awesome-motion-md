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

## 1. Motion Philosophy & Tempo

Audio interfaces should feel **immediate and rhythmic without ever distracting from album art or playback control**. Clicking Play or scrubbing a timeline must feel instantaneous (`80ms` tactile press), hovering an album card smoothly lifts the green play trigger (`150ms`), and expanding the Mini Player into Now Playing carries visual continuity cleanly (`320ms`).

Ambient motion is earned in exactly one place: the tiny playing-track equalizer indicator—and even that pauses automatically when offscreen, backgrounded, or under reduced motion.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95)`) |
| Micro state (hover, switch, focus) | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 1`), `opacity` |
| Panel / disclosure / ceiling | `320ms` (max `380ms`) | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `165ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `squishy-spring`, Popover `flat-drop` (origin-anchored `scale >= 1`, never `scale(0)`), State Button `crisp-swap` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `calm-fade`, Toast `compact-bottom`, Accordion `mechanical-slide` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `shared-element` · Scroll `sticky-fade` · Data `optimistic-pop` · Gesture `rubber-band`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: UIKit 80ms play/like press detent + interactive swipe-up Now Playing mini-bar -> fullscreen sheet
- **Android (`Compose`) & Mini Program**: Compose BottomSheetScaffold mini-player expand + 60fps scaleY equalizer bars · WXSS compositor scaleY visualizer + 80ms touch-bar play detent + safe-area player bar

## 4. Signature Feel

### 4.1 Tactile Play Button Reveal & Detent (`play-button-detent`)
- On album card hover (`@media (hover: hover)`), reveal the floating Play circle from `translate3d(0, 6px, 0)` + `opacity: 0` in `150ms ease-out`; scale cleanly to `1.04` on hover and `0.95` on press (`80ms`).

### 4.2 Mini-Player to Now Playing Continuity (`shared-element`)
- Expand docked player into full artwork sheet in `320ms cubic-bezier(0.32, 0.72, 0, 1)` with interruptible drag-down dismissal on mobile.

### 4.3 Zero-Reflow Playing Equalizer (`voice-wave`)
- Drive 3–5 miniature spectrum bars strictly with `transform: scaleY(var(--bar-h))` (`transform-origin: bottom`)—never mutate `height`.
- Pause automatically on `IntersectionObserver` offscreen, `visibilitychange` background tab, or playback pause.

### 4.4 Horizontal Shelf Edge Mask (`scroll-fade`)
- Feather horizontal playlist/album carousel edges dynamically via CSS `mask-image`, collapsing to `0px` at either scroll end.

## 5. Do NOT Animate & Reduced Motion

- **Audio timeline & volume knob while dragging** — MUST stay `1:1` instantaneous (`transition: none`) so scrubbing feels tight.
- **Playlist/album route switching** — swap views immediately (`0ms`) without blocking transitions.
- **Mutating `height` per frame on spectrum bars** — forces 60fps layout reflow; always use `transform: scaleY()`.
- **Scrolling marquee text on every resting title** — keep truncation clean; never spin multiple headlines simultaneously.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
