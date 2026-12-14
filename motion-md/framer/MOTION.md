---
version: "2.0"
id: framer
name: Framer
category: Landing Pages & Scroll Craft
scenarios:
  - landing-scroll
  - creative-canvas
tagline: Editorial scroll choreography — 1:1 scrubbed transforms, capped once-only section reveals (<=45ms stagger), and spring poise.
tagline_zh: 旗舰官网滚动叙事 — 1:1 跟手滚动进度驱动、仅触发一次的克制章节揭示（交错 <=45ms）与弹簧落定。
primitives_zh:
  - "滚动叙事仅揭示一次（scroll-narrative）：区块入场 translateY(18px)→0 + opacity（<=45ms 交错封顶），回滚绝不反复重放闪烁"
  - "1:1 跟手视差与进度轨道（scroll-scrub）：仅驱动 compositor transform / scaleX()，零 scroll-top/height 重排"
  - "3D 透视导航与弹簧 CTA（perspective-fold）：顶部下拉卡 perspective(700px) rotateX(-12deg) 优雅展开，主按钮带克制阻尼回弹"
do_not_zh:
  - "给正文段落或全站卡片加夸张 >45ms 级联延迟（导致快速下滑满屏空白卡顿）"
  - "页面往回滚动时反复消失重播入场动画（once-only 铁律）"
  - "滚动监听回调里直接修改 top / height / blur-radius 导致滚屏掉帧"
personality: showcase-scroll-craft
tone: showcase
platforms:
  - web
  - desktop
pairs_with_design_md: https://getdesign.md/framer/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#0055ff"
tempo:
  press: 85ms
  micro: 160ms
  enter: 280ms
  panel: 380ms
  max: 420ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.32, 0.72, 0, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.95
  popover_enter: 0.92
  modal_enter: 0.93
mechanics:
  press: squishy-spring
  popover: perspective-fold
  state_button: slide-clean
  error: micro-nudge
  toast: right-slide
  accordion: spring-unfold
macro:
  page_transition: editorial-fade
  scroll: narrative-reveal
  data_feedback: blur-to-sharp
  gesture: none
native_mapping:
  ios: "CADisplayLink / SwiftUI visualEffect scroll scrub + .spring(0.38, damping: 0.76)"
  android: "Compose graphicsLayer 1:1 scroll offset + once-only LaunchedEffect reveals"
  miniprogram: "WXSS intersection-observer once-only reveal (<=45ms stagger) + disabled 3D tilt on low-end devices"
budget:
  max_specs: 5
  specs:
    - scroll-fade
    - accordion
    - anchor-popover
    - state-button
    - fluid-height
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Framer marketing sites and Framer Motion / Motion web scroll-timeline benchmarks (once-only viewport reveals, compositor parallax, spring menus).
---

# Framer — MOTION.md

> Independent motion analysis inspired by publicly observable UX on Framer showcases and sites. Not affiliated with or endorsed by Framer B.V.

## 1. Motion Philosophy & Tempo

When builders ask AI for a **"high-craft landing page"**, what they usually picture is **Framer-grade scroll choreography**—and yet what AI usually generates is `800ms` staggered fades that leave the viewport blank as you scroll fast. Real Framer craft earns its polish through **strictly bounded compositor choreography**: sections reveal **once only** (`translateY(18px) -> 0` + `opacity` over `280–360ms`), sibling cards cap stagger at `<= 45ms` so rows land cleanly together, and continuous scroll scrubs map `1:1` to `transform` and `scaleX(...)` with zero layout reads/writes inside scroll ticks.

Notice this sits deliberately on the **`showcase`** end alongside Duolingo—expressive for editorial marketing sites, **strictly forbidden** inside dense productivity dashboards.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `85ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95)`) |
| Micro state (hover, switch, focus) | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `280ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.92`), `opacity` |
| Panel / disclosure / ceiling | `380ms` (max `420ms`) | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `210ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `squishy-spring`, Popover `perspective-fold` (origin-anchored `scale >= 0.92`, never `scale(0)`), State Button `slide-clean` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `micro-nudge`, Toast `right-slide`, Accordion `spring-unfold` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `editorial-fade` · Scroll `narrative-reveal` · Data `blur-to-sharp` · Gesture `none`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: CADisplayLink / SwiftUI visualEffect scroll scrub + .spring(0.38, damping: 0.76)
- **Android (`Compose`) & Mini Program**: Compose graphicsLayer 1:1 scroll offset + once-only LaunchedEffect reveals · WXSS intersection-observer once-only reveal (<=45ms stagger) + disabled 3D tilt on low-end devices

## 4. Signature Feel

### 4.1 Once-Only Editorial Scroll Reveal (`scroll-fade`)
- Trigger via `IntersectionObserver` (`threshold: 0.15`, unobserve immediately after firing) translating cleanly from `translate3d(0, 18px, 0)` + `opacity: 0` over `280–340ms` with `<= 45ms` sibling stagger cap (`<= 180ms` total delay budget).

### 4.2 1:1 Scroll-Scrubbed Progress & Depth (`fluid-height`)
- Map container scroll ratio `[0, 1]` directly to `--sc-p` driving `scaleX(var(--sc-p))` track progress and bounded `translate3d` depth layers (`transition: none` during active scroll scrub).

### 4.3 3D Perspective Top-Nav Mega Menu (`anchor-popover`)
- Unfold showcase dropdowns via `perspective(700px) rotateX(-12deg) translateY(-6px)` -> flat (`280ms`), restoring focus on `Escape`.

### 4.4 Weighted Spring Feature Accordion (`accordion`)
- Expand showcase capabilities smoothly via `grid-template-rows: 0fr -> 1fr` (`360ms` spring settle) with `inert` when hidden.

## 5. Do NOT Animate & Reduced Motion

- **Delaying above-the-fold hero text with >150ms fade-in** — destroys Largest Contentful Paint (LCP) metrics and feels sluggish.
- **Resetting scroll reveals when scrolling back up** — causes dizzying flicker when visitors re-read sections.
- **Animating `background-position`, `width`, or heavy SVG filters on scroll** — starves main-thread scroll frames below 60fps.
- **Overflowing horizontal parallax bands on mobile viewports** — clamp horizontal drift inside `overflow-x: clip` containers.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
