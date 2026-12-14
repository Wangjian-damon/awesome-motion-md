---
version: "2.0"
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
native_mapping:
  ios: "iOS UIPageViewController / UIScrollView isPagingEnabled 1:1 vertical snap + rapid multi-tap heart overlay"
  android: "Compose VerticalPager 120Hz settle + hardware-accelerated heart burst particle fade"
  miniprogram: "Skyline swiper vertical=true 1:1 snap + WXS double-tap optimistic count (zero setData per frame)"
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

## 1. Motion Philosophy & Tempo

Short-form vertical feeds demand **unbroken kinetic momentum**. Scrolling from one full-bleed reel to the next must track the thumb at `1:1` (`transition: none` while touching) and commit decisively into the next frame within `320ms` on release—never lingering sluggishly mid-seam. Meanwhile, social expressions (double-tap likes, Follow pill morphs) fire with crisp `0ms` optimistic bursts (`scale 0.85 -> 1.24 -> 1`), and comment drawers match WeChat/Xiaohongshu mobile discipline (`translate3d` + `env(safe-area-inset-bottom)` + `44x44px` hit areas).

This file governs **time, physics, interaction states, and restraint only**. Inherit dark theater surfaces, `#fe2c55` crimson accents, and typography untouched from `./DESIGN.md`.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.94)`) |
| Micro state (hover, switch, focus) | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.88`), `opacity` |
| Panel / disclosure / ceiling | `320ms` (max `380ms`) | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `squishy-spring`, Popover `bouncy-hop` (origin-anchored `scale >= 0.88`, never `scale(0)`), State Button `3d-key-pop` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `hud-alert`, Toast `center-hud`, Accordion `mechanical-slide` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `directional-push` · Scroll `snap-paging` · Data `optimistic-pop` · Gesture `rubber-band`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: iOS UIPageViewController / UIScrollView isPagingEnabled 1:1 vertical snap + rapid multi-tap heart overlay
- **Android (`Compose`) & Mini Program**: Compose VerticalPager 120Hz settle + hardware-accelerated heart burst particle fade · Skyline swiper vertical=true 1:1 snap + WXS double-tap optimistic count (zero setData per frame)

## 4. Signature Feel

### 4.1 Vertical Velocity-Snap Paging (`snap-sheet`)
- Track swipe distance `1:1` and commit next/prev slide via `transform: translate3d(0, calc(var(--idx) * -100%), 0)` (`320ms`) once threshold (`>22%` or velocity flick) passes; handle `pointercancel` cleanly.

### 4.2 Multi-Tap Optimistic Heart Burst (`heart-burst-tap`)
- Fire `0ms` optimistic crimson fill + `scale(0.85 -> 1.24 -> 1)` bounce (`200ms`) and immediately increment adjacent `tabular-nums` counter.

### 4.3 Hyperbolic Feed Boundary (`rubber-band`)
- Apply `c = 0.55` damping when pulling past reel `#1` (`offset = (|x| * 0.55 * dim) / (dim + 0.55 * |x|)`) with clean `320ms` spring return.

### 4.4 Bouncy Social Share Popover (`tap-feedback`)
- Launch share quick-tray pills with lively spring energy (`scale(0.88)` -> `1`), settling crisply inside `<= 260ms`.

## 5. Do NOT Animate & Reduced Motion

- **Scrubbing video timeline bar with CSS transition** — scrubbing MUST stay `1:1` (`transition: none`).
- **Continuous pulsing/bouncing on right-rail Share icons** — distracting over fullscreen video; reserve energy for active likes/follows.
- **Using `touchmove` `setState`/`setData` on Mini Programs / H5** — always update CSS variables directly on the UI thread.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
