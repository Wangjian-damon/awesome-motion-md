---
version: "1.1"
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

## 3. Interaction State Matrix

- **Hover**: Wrap card play-button lift (`translateY(6px -> 0)` + `opacity: 0 -> 1`, `150ms`) and track-row actions strictly in `@media (hover: hover)`.
- **Active / Press**: `scale(0.95)` (`80ms`) on circular Play/Pause FABs; slight pop (`0.9 -> 1.16 -> 1`, `200ms`) when toggling Save/Like.
- **Focus (`:focus-visible`)**: High-contrast light/green focus ring on media controls, seek bars, and playlist rows.
- **Buffering / Async Queue**: Hold subtle loading pulse only when audio genuinely buffers (`>= 400ms` guard on network-heavy actions like downloading a playlist); keep Pause immediately responsive.
- **Break-UI Resilience**: Long song titles, featured artist lists, and podcast names MUST combine `min-w-0` + `truncate`; track timestamps MUST use `font-variant-numeric: tabular-nums` so `02:14` never jitters sideways every second.

## 4. Signature Motion Primitives

### 4.1 Tactile Play Button Reveal & Detent (`play-button-detent`)
- On album card hover (`@media (hover: hover)`), reveal the floating Play circle from `translate3d(0, 6px, 0)` + `opacity: 0` in `150ms ease-out`; scale cleanly to `1.04` on hover and `0.95` on press (`80ms`).

### 4.2 Mini-Player to Now Playing Continuity (`shared-element`)
- Expand docked player into full artwork sheet in `320ms cubic-bezier(0.32, 0.72, 0, 1)` with interruptible drag-down dismissal on mobile.

### 4.3 Zero-Reflow Playing Equalizer (`voice-wave`)
- Drive 3–5 miniature spectrum bars strictly with `transform: scaleY(var(--bar-h))` (`transform-origin: bottom`)—never mutate `height`.
- Pause automatically on `IntersectionObserver` offscreen, `visibilitychange` background tab, or playback pause.

### 4.4 Horizontal Shelf Edge Mask (`scroll-fade`)
- Feather horizontal playlist/album carousel edges dynamically via CSS `mask-image`, collapsing to `0px` at either scroll end.

### 4.5 Confirmation Toast Stack (`toast-stack`)
- Brief bottom confirmation (`Added to Liked Songs`, `Added to Queue`) entering from `translateY(8px)` in `200ms` without obstructing the player bar.

## 5. Do NOT Animate

- **Audio timeline & volume knob while dragging** — MUST stay `1:1` instantaneous (`transition: none`) so scrubbing feels tight.
- **Playlist/album route switching** — swap views immediately (`0ms`) without blocking transitions.
- **Mutating `height` per frame on spectrum bars** — forces 60fps layout reflow; always use `transform: scaleY()`.
- **Scrolling marquee text on every resting title** — keep truncation clean; never spin multiple headlines simultaneously.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse card play-button slide and Now Playing expand into crisp `120ms` opacity crossfades while keeping play/pause state unmistakable.
  - `decorative`: Freeze equalizer bars into a static subtle active icon (`animation: none`) and disable canvas video loops.
  - `material`: Freeze album-color ambient backdrop gradients statically.
- **Timestamp Jitter Pitfall**: Without `font-variant-numeric: tabular-nums`, elapsed playback timers jitter horizontally every second as `1` swaps to `8`.
- **Background CPU Drain Pitfall**: Equalizer bars left running in background browser tabs waste battery; always pause on `document.hidden`.

## 7. Known Gaps & Verification Gate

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
