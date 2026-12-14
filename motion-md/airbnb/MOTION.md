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

## 1. Motion Philosophy & Tempo

Airbnb's motion language balances **editorial warmth with booking confidence**. Photography is always the hero—transitions guide your eye from a search pill into date pickers, from a listing grid into full-bleed photos, and between map pins and bottom sheets with calm, unhurried deceleration (`250–340ms`).

Crucially, `awesome-design-md`'s own Airbnb `DESIGN.md` explicitly lists hover states and loading skeletons under `Known Gaps`. This `MOTION.md` fills those exact gaps cleanly while keeping the Rausch coral palette, rounded surfaces, and typography untouched.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `85ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95)`) |
| Micro state (hover, switch, focus) | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `250ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.91`), `opacity` |
| Panel / disclosure / ceiling | `340ms` (max `400ms`) | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `188ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset` (spring response `0.34s`, damping `0.84`, rubber-band c=`0.55`). NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `squishy-spring`, Popover `spring-glass` (origin-anchored `scale >= 0.91`, never `scale(0)`), State Button `slide-clean` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `micro-nudge`, Toast `compact-bottom`, Accordion `smooth-poise` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `shared-element` · Scroll `narrative-reveal` · Data `optimistic-pop` · Gesture `snap-sheet`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: Shared-element listing photo transition + spring-glass search filter sheet + optimistic wishlist pop
- **Android (`Compose`) & Mini Program**: Compose SharedElement card hero + ModalBottomSheet guest/date picker with safe insets · Skyline hero photo zoom + WXS horizontal gallery pager + env(safe-area-inset-bottom) booking bar

## 4. Signature Feel

### 4.1 Listing & Search Pill Continuity (`shared-element`)
- Transition compact top search pill into expanded Who/When/Where bar cleanly (`280–320ms`), keeping focus cleanly inside the chosen field.

### 4.2 Map & Listing Detent Sheet (`snap-sheet`)
- Glide the listing drawer smoothly across map peek (`18%`), half (`55%`), and full (`92%`) stops with `1:1` drag tracking (`transition: none`) and velocity projection on release (`340ms` settle).

### 4.3 Spring-Glass Date & Guest Popover (`anchor-popover`)
- Open calendar, filter, and guest menus from `scale(0.91) translateY(-6px)` aligned to the clicked trigger segment with `spring-glass` lightness (`250ms cubic-bezier(0.34, 1.32, 0.64, 1)`, static `backdrop-filter: blur(22px) saturate(190%)` over translucent warm/dark surface), restoring focus on `Escape`.

### 4.4 Zero-Jump Reserve Button (`state-button`)
- Keep `Reserve -> Checking availability -> Confirmed` locked in one CSS Grid cell (`0px` width jump) with `400ms` minimum loading guard.

## 5. Do NOT Animate & Reduced Motion

- **Calendar month typing or guest stepper rapid clicks** — counts update immediately (`0ms`) without queuing animations.
- **Heavy card elevation jumps across dense search grids** — keep resting cards grounded so photos stand out.
- **Blocking map pan/zoom while bottom sheet settles** — keep map and sheet gestures cleanly interruptible.
- **Bouncing price pins continuously on the map** — highlight only the hovered or selected listing pin.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
