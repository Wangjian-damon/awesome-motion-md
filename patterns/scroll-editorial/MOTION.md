---
version: "2.0"
kind: pattern
id: scroll-editorial
name: Scroll & Editorial
name_zh: 滚动编排与官网叙事
tagline: Once-only viewport chapter reveals with <=45ms stagger caps, 1:1 scrubbed reading progress, and calm sticky header elevation.
tagline_zh: 仅触发一次的章节揭示（交错 <=45ms 封顶）、1:1 跟手滚动进度与克制吸顶描边抬升，零滚动劫持。
tier: core
tone: showcase
platforms:
  - web
  - desktop
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#c94718"
related_brands:
  - framer
  - apple
  - stripe
  - tiktok
tempo:
  press: 80ms
  micro: 160ms
  enter: 260ms
  panel: 380ms
  max: 440ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.16, 1, 0.3, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
native_mapping:
  ios: "UIScrollView passive delegate progress + ScrollTransition vertical opacity/offset"
  android: "Compose LazyColumn scroll state 1:1 graphicsLayer progress + once-only reveal"
  miniprogram: "WXSS IntersectionObserver once-only reveals (<=45ms stagger) + native momentum scroll"
budget:
  max_specs: 4
  specs:
    - scroll-progress-bar
    - once-only-reveal
    - sticky-header-elevation
    - hero-word-choreography
primitives_zh:
  - "1:1 跟手进度条与视差（scroll-progress-bar）：顶部阅读进度条严格通过 transform: scaleX(progress)（transform-origin: left）由滚动偏移 1:1 驱动，绝不劫持滚轮惯性"
  - "仅触发一次章节揭示（once-only-reveal）：IntersectionObserver 进入视窗后以 translateY(16px)→0 + opacity 280ms 揭示；相邻元素交错 <=45ms 封顶且永不二次隐藏"
  - "克制吸顶与边缘渐变（sticky-header-elevation）：滚过 8px 触发吸顶栏发丝描边（160ms）；横滑长廊两侧用 CSS mask 渐隐羽化，到边界自动归零"
  - "克制 Hero 词组编排（hero-word-choreography）：首屏大标题按行或短语 <=3 批稳健上浮（<=400ms），不打字机逐字延迟阻碍阅读"
do_not_zh:
  - "滚动劫持（Scroll Hijacking）覆盖浏览器原生鼠标滚轮或触控板惯性物理 — 读者必须 100% 掌控滚动速度"
  - "向下滚露出、向上滚回时再次隐藏触发重复入场（once-only=false） — 回看文档时来回闪烁极度扰人"
  - "长列表或栅格使用超过 45ms 的阶梯交错延迟（total > 300ms） — 下半屏内容迟迟不出现像页面卡死"
  - "在 dense SaaS 后台表格或表单页强加滚动揭示 — 仅限官网、编辑长文与展示型落地页使用"
reduced_motion:
  core: instant
  decorative: off
  material: freeze
analysis_basis: Editorial marketing architecture observed across Framer flagship showcases, Apple product stories, and Stripe Docs/Landing narratives.
---

# Scroll & Editorial — MOTION.md

> Functional domain pattern for marketing landing pages, product launch stories, and long-form showcases. Preserve brand typography, grids, and palette from `./DESIGN.md`.

## 1. Motion Philosophy

Scroll choreography creates **editorial pacing and architectural rhythm** while honoring the user's native scroll physics above everything else. Elements reveal gently as chapters enter the viewport—never re-hiding when scrolling back up—while reading bars and depth parallax stay tied `1:1` to real scroll progress with zero synthetic inertia traps.

All typographic hierarchy, column gutters, and brand colors come strictly from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Nav CTA / pill press | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Sticky header hairline fade | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `border-color`, `opacity` |
| Section chapter reveal (`once`) | `260–340ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`translateY(16px->0)`), `opacity` |
| Scroll progress & scrubbed parallax | `0ms` (1:1 linked) | continuous | `transform` (`scaleX`, `translate3d`) |
| Hero title group reveal ceiling | `<= 440ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity` |

- **Hard `<= 45ms` stagger cap**: Adjacent cards in a bento or feature grid may stagger at most `45ms` per item (capped at `<= 220ms` total delay across a group).
- **Zero scroll hijacking**: Never override wheel deltas or trap native momentum scrolling inside standard web pages.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlay / Container Strategy | Touch & Safe Area Guardrails | Runtime & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** | Strict `@media (hover: hover)`; keyboard focus parity | Corner-anchored overlays / instant tables | Precision mouse & keyboard shortcut flow | Passive scroll + compositor transforms `<=440ms` |
| **Mobile Web / H5** | Zero sticky `:hover`; clean `:active` tap highlight | Bottom ActionSheet for multi-select drawers | `>=44×44px` hit targets + `env(safe-area-inset-bottom)` | Bind BOTH `pointerup` & `pointercancel` cleanly |
| **Native (`ios` / `android`)** | Spring velocity handoff & hardware haptics | Platform native sheets & shared transitions | Velocity-projected detents & edge-back swipe | UIScrollView passive delegate progress + ScrollTransition vertical opacity/offset; Compose LazyColumn scroll state 1:1 graphicsLayer progress + once-only reveal |
| **Mini Program** | `.hover-class` active tap only | Fixed bottom drawer + mask `catchtouchmove` | Mandatory `env(safe-area-inset-bottom)` clearance | **WXSS IntersectionObserver once-only reveals (<=45ms stagger) + native momentum scroll** |

- **Hover**: Showcase cards elevate shadow opacity or shift hairline borders gently (`<= 180ms`) inside `@media (hover: hover)` without altering vertical flow.
- **Active / Press**: Hero CTAs compress cleanly (`scale(0.97)` in `80ms`) with crisp `:focus-visible` outlines.
- **Viewport Enter / Scroll**: Mark IntersectionObserver triggers `once: true` (`threshold: ~0.18`). Immediately reveal any above-the-fold sections on first paint without requiring scroll movement.
- **Loading / Media Fallbacks**: Reserve explicit `aspect-ratio` containers on showcase media frames so progressive image decoding never causes vertical page jump (`CLS = 0`).
- **Break-UI Resilience**: Wide headlines use fluid `clamp()` sizing with `min-w-0` container protection; horizontal showcase strips apply `scroll-fade` CSS edge masks without cutting off focus outlines.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Physics & Spec | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Scroll | Reading Progress Bar | Page Scroll Offset | 1:1 `transform: scaleX(progress)` (`transform-origin: left`) | `0ms` scrubbed | Passive listener only — NEVER override native wheel physics |
| Scroll | Editorial Section Chapter | First Viewport Enter | `translateY(16px)->0` + `opacity` with **`once: true`** (`<=45ms` stagger) | `260–340ms` | Never re-hide chapters on scroll-up; immediate above-the-fold reveal |
| Scroll | Sticky Header & Scroll Fade | Scroll > 8px / Overflow | `160ms` hairline border tint; dynamic CSS `mask-image` edge fade | `160ms` | Zero sticky header height jumps; collapses mask cleanly at scroll boundaries |
| Scroll | Hero Headline Phrases | Initial First Paint | Stagger `<=3` phrase chunks (`<=45ms` step) settling `<=440ms` | `<=440ms` total | Under `prefers-reduced-motion: reduce`, render instantly at `opacity: 1` |
| Scroll | Horizontal Snap Carousel / Strip | Swipe / Prev-Next Click | Native `scroll-snap-type: x mandatory` + dynamic edge fade mask + smooth button scroll | `0ms` swipe / `280ms` | Expose visible prev/next `<button>` controls for desktop keyboard users |
| Scroll | TOC ScrollSpy Active Pill | Active Heading Changes | Active sidebar indicator glides via `translateY` (`180ms`) tracking current section | `180ms` `move` | IntersectionObserver driven; never trigger layout reflow on scroll |
| Scroll | Back-to-Top Floating Button | Scroll Past `400px` | Enters calmly `scale(0.92)->1` + `opacity` (`180ms`); disappears smoothly near top | `180ms` `enter` | Pad above `env(safe-area-inset-bottom)`; explicit `aria-label` |
| Scroll | Sticky Split-Panel Chapter Swap | Prose Passes Breakpoint | Pinned media panel crossfades (`240ms` `opacity`) without wheel hijacking or jitter | `240ms` `enter` | Keep natural native scrolling; reserve fixed panel height (`CLS = 0`) |
| Scroll | Infinite Scroll / Load-More Sentinel | Near Bottom Viewport | Calm inline skeleton append (`<=180ms` fade-in) with zero scroll-position jump | `<=180ms` | Preserve anchor scroll offset when prepending; allow keyboard Load More fallback |
| Scroll | Bounded Parallax Depth Layer | Editorial Hero Scroll | Subtle `<=12%` compositor `translate3d` offset driven passively on Hero artwork only | `0ms` scrubbed | **Strictly OFF** in `prefers-reduced-motion: reduce` & never on text blocks |

## 5. Signature Motion Primitives

### 5.1 1:1 Scroll Progress & Scrub (`scroll-progress-bar`)
- Bind top reading bars (`transform: scaleX(var(--progress))`, `transform-origin: left center`) and subtle hero parallax offsets directly inside passive scroll listeners or CSS scroll-driven timelines with zero eased lag on discrete scrub steps.

### 5.2 Once-Only Chapter Reveal (`once-only-reveal`)
- Transition entering chapters softly via `translateY(16px) -> 0` + `opacity: 0 -> 1` over `280ms cubic-bezier(0.16, 1, 0.3, 1)` with `<= 45ms` sibling stagger; disconnect observer after first trigger so scrolling back never replays.

### 5.3 Sticky Header Elevation & Edge Fade (`sticky-header-elevation`)
- Fade sticky header bottom hairlines cleanly past `8px` scroll offset (`160ms`), and mask overflowing horizontal carousels at edges so items dissolve cleanly into margins.

### 5.4 Restrained Hero Choreography (`hero-word-choreography`)
- Stagger Hero headline chunks (`<= 3` phrase steps, `<= 45ms` stagger) on mount so first-fold copy reads crisply inside `<= 440ms` without letter-by-letter waiting.

## 6. Do NOT Animate

- **Intercepting wheel / touch scroll velocity (scroll hijacking)** on editorial pages.
- **Re-hiding chapters on scroll-up (`once: false`)** — feels erratic when readers revisit an earlier section.
- **Long stagger chains (`> 45ms` per item or `> 300ms` total wait)** across grids or pricing tiers.
- **Decorative scroll reveals inside SaaS productivity dashboards or forms** — keep workspace apps instant.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Render all chapters visible immediately at `opacity: 1; transform: none`, keep the scroll progress `scaleX` bar functional without bounce, and disable parallax translations.
  - `decorative`: Off completely.
  - `material`: Freeze blurred sticky backdrops to crisp solid surfaces.
- **Invisible Page on Script Error / Deep Anchor Link**: Never leave below-the-fold sections stuck at `opacity: 0` if JS fails or a user lands mid-page via `#anchor`; initialize visible above/above-viewport sections immediately on observer check.

## 8. Known Gaps & Verification Gate

### Known Gaps
- CSS `animation-timeline: scroll()` has varying Safari/browser support; keep JS `IntersectionObserver` + passive `requestAnimationFrame` scroll listeners as the rock-solid baseline.

### Verification Gate
- [ ] All chapter reveals run once (`once: true`) and never re-hide on upward scroll.
- [ ] Total stagger span per visible grid stays `<= 220ms` (`<= 45ms` step).
- [ ] Zero wheel-hijacking listeners and zero `CLS` from un-sized media boxes.
- [ ] Static audit passes cleanly:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
