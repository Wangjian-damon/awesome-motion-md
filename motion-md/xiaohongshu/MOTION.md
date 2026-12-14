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

## 1. Motion Philosophy & Tempo

Visual discovery feeds live or die by **spatial continuity between browse and immerse**. Clicking a masonry note card should never flash a blank white screen—the cover image expands continuously into the detail stage (`shared-element`), horizontal image carousels snap with tactile spring weight and hyperbolic edge resistance, and social gestures (like/collect) deliver instant, crisp micro-delight in `<= 240ms`.

Motion stays tightly focused on the media and social actions; scrolling the two-column waterfall itself stays `100%` silky native scroll with zero artificial card-entrance lag.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95)`) |
| Micro state (hover, switch, focus) | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.9`), `opacity` |
| Panel / disclosure / ceiling | `320ms` (max `380ms`) | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset` (spring response `0.3s`, damping `0.76`, rubber-band c=`0.55`). NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `squishy-spring`, Popover `bouncy-hop` (origin-anchored `scale >= 0.9`, never `scale(0)`), State Button `3d-key-pop` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `hud-alert`, Toast `center-hud`, Accordion `smooth-poise` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `shared-element` · Scroll `snap-paging` · Data `optimistic-pop` · Gesture `snap-sheet`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: iOS MatchedGeometryEffect masonry card -> detail zoom + Hero carousel + Bottom comment detent
- **Android (`Compose`) & Mini Program**: Compose SharedTransitionLayout image hero + NestedScroll comment bottom sheet · Skyline shared-element card hero + WXS optimistic double-tap heart burst (0ms lag)

## 4. Signature Feel

### 4.1 Waterfall-to-Detail Continuity (`shared-element`)
- Pair the feed card cover and detail media frame via native View Transitions (`view-transition-name` handed off cleanly without duplicate names alive simultaneously) or FLIP `scale`/`translate` over `300–320ms`.
- Support interactive drag-down dismissal on mobile detail views that shrinks the image back toward its feed origin.

### 4.2 Crisp Heart & Collect Micro-Pop (`heart-burst-tap`)
- On click or double-tap on media, animate heart icon scale (`0.85 -> 1.2 -> 1`, `220ms`) and immediately increment the adjacent `tabular-nums` counter (`0ms` optimistic UI—never wait for network round-trip).

### 4.3 Elastic Multi-Photo Pager (`rubber-band`)
- Snap horizontally between carousel slides with `touch-action: pan-y` and velocity handoff; past first/last photo, apply hyperbolic rubber-band resistance (`c = 0.55`) and `320ms` rebound on release.

### 4.4 Fast Comment Snap Sheet (`snap-sheet`)
- Summon comments in a `70%` / `92%` two-detent bottom sheet (`300ms`), tracking downward drag `1:1` (`transition: none`) and closing smoothly when flicked downward (`>= 0.55px/ms`).

## 5. Do NOT Animate & Reduced Motion

- **Staggered fade-in on infinite-scroll masonry cards** — makes fast scrolling feel sluggish and hides content behind blank fades.
- **Waiting for API response before toggling Like/Collect** — social taps must respond optimistically in `0ms`.
- **Animating aspect-ratio or height after images decode** — always lock box dimensions upfront.
- **Heavy continuous shimmer bars across dozens of visible cards** — use subtle static or slow single-pass fades only.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
