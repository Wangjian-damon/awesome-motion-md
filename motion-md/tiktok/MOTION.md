---
version: "1.1"
id: tiktok
name: TikTok (抖音)
category: Short Video & Gesture Feeds
scenarios:
  - media-social
  - mobile-app
tagline: Full-bleed vertical snap momentum — 1:1 swipe paging, rapid multi-tap heart burst, and hyperbolic boundary damping.
tagline_zh: 全屏短视频物理吸附流 — 1:1 跟手纵滑吸附翻页、多连击双击飘心与边缘橡胶回弹。
primitives_zh:
  - "全屏纵滑吸附翻页（snap-paging）：拖拽阶段 transition: none 1:1 跟手，松手按速度与阈值干净落页（320ms cubic-bezier(0.22,1,0.36,1)）"
  - "0ms 连击爆裂红心（heart-burst-tap）：每次点按/双击即刻原地弹出轻偏角度微爆红心并实时刷新 tabular-nums 计数"
  - "首尾越界双曲阻尼与底层胶囊（rubber-band）：越过首尾边界套用 c=0.55 双曲阻尼，错误提示弹出居中暗色 HUD 不晃按钮"
do_not_zh:
  - "切换全屏视频页时加超过 380ms 的慢速弹跳拖慢连续刷视频节奏"
  - "双击点赞必须等后端接口成功才亮红心（必须 0ms 乐观反馈）"
  - "底部安全区与右侧交互区（赞/评/藏）热区小于 44x44px"
personality: vertical-snap-momentum
tone: showcase
platforms:
  - ios
  - android
  - web
  - miniprogram
pairs_with_design_md: https://getdesign.md/spotify/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#fe2c55"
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
  press: 0.94
  popover_enter: 0.88
  modal_enter: 0.92
mechanics:
  press: squishy-spring
  popover: bouncy-hop
  state_button: 3d-key-pop
  error: hud-alert
  toast: center-hud
  accordion: mechanical-slide
macro:
  page_transition: directional-push
  scroll: snap-paging
  data_feedback: optimistic-pop
  gesture: rubber-band
budget:
  max_specs: 5
  specs:
    - snap-sheet
    - heart-burst-tap
    - rubber-band
    - tap-feedback
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public TikTok & Douyin mobile/web feed observations (vertical snap paging, rapid heart bursts, 70% comment sheet drag dismissal).
---

# TikTok (抖音) — MOTION.md

> Independent motion analysis inspired by publicly observable UX in TikTok / Douyin. Not affiliated with or endorsed by ByteDance Ltd.

## 1. Motion Philosophy

Short-form vertical feeds demand **unbroken kinetic momentum**. Scrolling from one full-bleed reel to the next must track the thumb at `1:1` (`transition: none` while touching) and commit decisively into the next frame within `320ms` on release—never lingering sluggishly mid-seam. Meanwhile, social expressions (double-tap likes, Follow pill morphs) fire with crisp `0ms` optimistic bursts (`scale 0.85 -> 1.24 -> 1`), and comment drawers match WeChat/Xiaohongshu mobile discipline (`translate3d` + `env(safe-area-inset-bottom)` + `44x44px` hit areas).

This file governs **time, physics, interaction states, and restraint only**. Inherit dark theater surfaces, `#fe2c55` crimson accents, and typography untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Right-rail heart / follow tap | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.94)`) |
| Optimistic heart burst / follow morph | `200ms` | `cubic-bezier(0.34, 1.42, 0.64, 1)` | `transform`, `opacity`, `color` |
| Share menu / bouncy action popover | `240ms` | `cubic-bezier(0.34, 1.48, 0.64, 1)` | `transform` (`scale(0.88)` -> `1`), `opacity` |
| Vertical reel snap / comment sheet | `320ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`translate3d`), `opacity` |
| Dismiss / drawer close | `210ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **1:1 Drag Commitment**: Keep `transition: none` while dragging vertically across reels or pulling down comment drawers; restore `320ms` critically damped snap on `pointerup` / `pointercancel`.
- **Compositor-only**: Animate `transform` (`translate3d`, `scale`) and `opacity` only.

## 3. Interaction State Matrix

- **Hover (Desktop Web)**: Wrap prev/next wheel-button highlights strictly inside `@media (hover: hover)`.
- **Active / Press**: Tactile `scale(0.94)` (`75ms`) on right-rail circular actions; zero sticky hover on mobile webviews.
- **Focus (`:focus-visible`)**: High-contrast white outline ring on desktop feed controls, Mute toggle, Like, Comment, and Share buttons.
- **Error & Network HUD**: Display playback/network hiccups in a **centered translucent HUD capsule** (`hud-alert`) rather than shaking player controls.
- **Touch & Safe Area**: Enforce `>= 44x44px` on all right-rail and bottom bar actions; pad docked bottom bars with `env(safe-area-inset-bottom)` and pair `min-w-0` + `truncate` on creator captions + `tabular-nums` on counters.

## 4. Signature Motion Primitives

### 4.1 Vertical Velocity-Snap Paging (`snap-sheet`)
- Track swipe distance `1:1` and commit next/prev slide via `transform: translate3d(0, calc(var(--idx) * -100%), 0)` (`320ms`) once threshold (`>22%` or velocity flick) passes; handle `pointercancel` cleanly.

### 4.2 Multi-Tap Optimistic Heart Burst (`heart-burst-tap`)
- Fire `0ms` optimistic crimson fill + `scale(0.85 -> 1.24 -> 1)` bounce (`200ms`) and immediately increment adjacent `tabular-nums` counter.

### 4.3 Hyperbolic Feed Boundary (`rubber-band`)
- Apply `c = 0.55` damping when pulling past reel `#1` (`offset = (|x| * 0.55 * dim) / (dim + 0.55 * |x|)`) with clean `320ms` spring return.

### 4.4 Bouncy Social Share Popover (`tap-feedback`)
- Launch share quick-tray pills with lively spring energy (`scale(0.88)` -> `1`), settling crisply inside `<= 260ms`.

### 4.5 Centered Dark HUD Confirmation (`toast-stack`)
- Render concise feedback (`Saved to Favorites`, `Copied link`) centered via dark translucent capsule (`160ms`).

## 5. Do NOT Animate

- **Scrubbing video timeline bar with CSS transition** — scrubbing MUST stay `1:1` (`transition: none`).
- **Continuous pulsing/bouncing on right-rail Share icons** — distracting over fullscreen video; reserve energy for active likes/follows.
- **Using `touchmove` `setState`/`setData` on Mini Programs / H5** — always update CSS variables directly on the UI thread.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse vertical reel slide distances, bouncy share popovers, and heart burst scaling into `1ms` crisp opacity crossfades while keeping Next/Prev reel navigation instant and usable.
  - `decorative`: Turn off floating multi-heart burst particles and spinning album disc loops completely.
  - `material`: Freeze dark caption overlays statically.
- **Browser Scroll-Snap Trap**: Ensure feed containers use `overscroll-behavior: contain` so desktop trackpad flings do not navigate browser history back/forward accidentally.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Video decoder frame warmup, hardware AV playback pre-buffering, and live particle shader gifts sit in native media engines outside DOM CSS rules.

### Verification Gate
- [ ] All UI transitions stay `<= 380ms`, feed paging runs purely via `translate3d`, and touch targets exceed `44x44px`.
- [ ] Under `prefers-reduced-motion: reduce`, heart particles and continuous spins freeze cleanly.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
