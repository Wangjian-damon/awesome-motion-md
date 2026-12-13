---
version: "1.1"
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

## 1. Motion Philosophy

When builders ask AI for a **"high-craft landing page"**, what they usually picture is **Framer-grade scroll choreography**—and yet what AI usually generates is `800ms` staggered fades that leave the viewport blank as you scroll fast. Real Framer craft earns its polish through **strictly bounded compositor choreography**: sections reveal **once only** (`translateY(18px) -> 0` + `opacity` over `280–360ms`), sibling cards cap stagger at `<= 45ms` so rows land cleanly together, and continuous scroll scrubs map `1:1` to `transform` and `scaleX(...)` with zero layout reads/writes inside scroll ticks.

Notice this sits deliberately on the **`showcase`** end alongside Duolingo—expressive for editorial marketing sites, **strictly forbidden** inside dense productivity dashboards.

This file governs **time, physics, interaction states, and restraint only**. Preserve hero typography, bold display scales, and surface palettes untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| CTA pill / nav link press | `85ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95)`) |
| Card border / nav link hover tint | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `border-color`, `transform` |
| Section scroll reveal / 3D dropdown | `280ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`translate3d`, `rotateX`), `opacity` |
| Feature showcase sheet / accordion | `380ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows` |
| Dismiss / close | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **100% Compositor Scroll**: Drive scroll-linked parallax and progress bars strictly via CSS Scroll-Driven Animations (`animation-timeline: scroll()`) or CSS variables mutating `transform` / `opacity` only—zero `top`, `height`, or `width` animation.
- **Once-Only Threshold (`<= 45ms` stagger)**: Never replay scroll-reveal animations on upward scroll; clear stagger `transition-delay` once settled so hover remains instantaneous.

## 3. Interaction State Matrix

- **Hover**: Scope card parallax tilts and preview lifts strictly inside `@media (hover: hover)` (`160ms`) so mobile touch scrolling never activates stuck hover tilt.
- **Active / Press**: Weighted `scale(0.95)` (`85ms`) on primary hero buttons and showcase controls.
- **Focus (`:focus-visible`)**: High-contrast outer focus ring around navigation dropdown triggers, interactive canvas embeds, and accordion FAQ headers.
- **Hero Anti-Blank Guard**: Above-the-fold `h1` and primary CTA MUST render visible at `t = 0` (`opacity: 1` SSR/first paint or tiny micro-offset)—never gate LCP hero headlines behind `IntersectionObserver` delays.
- **Break-UI Resilience**: Feature grids MUST pair `min-w-0` + `truncate` on metric labels and `tabular-nums` on scroll readouts or benchmark counters.

## 4. Signature Motion Primitives

### 4.1 Once-Only Editorial Scroll Reveal (`scroll-fade`)
- Trigger via `IntersectionObserver` (`threshold: 0.15`, unobserve immediately after firing) translating cleanly from `translate3d(0, 18px, 0)` + `opacity: 0` over `280–340ms` with `<= 45ms` sibling stagger cap (`<= 180ms` total delay budget).

### 4.2 1:1 Scroll-Scrubbed Progress & Depth (`fluid-height`)
- Map container scroll ratio `[0, 1]` directly to `--sc-p` driving `scaleX(var(--sc-p))` track progress and bounded `translate3d` depth layers (`transition: none` during active scroll scrub).

### 4.3 3D Perspective Top-Nav Mega Menu (`anchor-popover`)
- Unfold showcase dropdowns via `perspective(700px) rotateX(-12deg) translateY(-6px)` -> flat (`280ms`), restoring focus on `Escape`.

### 4.4 Weighted Spring Feature Accordion (`accordion`)
- Expand showcase capabilities smoothly via `grid-template-rows: 0fr -> 1fr` (`360ms` spring settle) with `inert` when hidden.

### 4.5 Slide-Clean Lead Form CTA (`state-button`)
- Stack button copy inside CSS Grid (`grid-area: 1 / 1`) with `slide-clean` label handoff and `>= 400ms` async dwell.

## 5. Do NOT Animate

- **Delaying above-the-fold hero text with >150ms fade-in** — destroys Largest Contentful Paint (LCP) metrics and feels sluggish.
- **Resetting scroll reveals when scrolling back up** — causes dizzying flicker when visitors re-read sections.
- **Animating `background-position`, `width`, or heavy SVG filters on scroll** — starves main-thread scroll frames below 60fps.
- **Overflowing horizontal parallax bands on mobile viewports** — clamp horizontal drift inside `overflow-x: clip` containers.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Disable `translateY` / `rotateX` / `scale` travel on scroll reveals and navigation dropdowns; keep all sections cleanly visible (`opacity: 1`).
  - `decorative`: Freeze ambient product mock loops and continuous marquees completely.
  - `material`: Freeze floating glass navigation pills statically.
- **Scroll-Hijack Pitfall**: Never replace native browser scrollbar momentum (`lenis`/`wheel` overrides that fight trackpads); attach CSS transforms passively to native scroll.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Custom Framer 3D WebGL shaders and interactive component canvas embeds fall outside declarative DOM CSS timing contracts.
- Native CSS `animation-timeline: view()` progressive enhancement should fall back cleanly to passive `IntersectionObserver` on unsupported browsers.

### Verification Gate
- [ ] All scroll animations run purely on `transform`/`opacity`, fire once only (`once: true`), and leave LCP headline visible at initial load.
- [ ] Stagger delay per group caps at `<= 45ms`, `:hover` stays inside `@media (hover: hover)`, and `prefers-reduced-motion: reduce` disables spatial scroll travel.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
