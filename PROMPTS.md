<p align="right"><strong>English</strong> · <a href="./PROMPTS.zh-CN.md">简体中文</a> · <a href="./README.md">← Back to README</a></p>

# Zero-Setup Copy-Paste AI Prompts (MOTION.md v2.0)

> Paste any prompt below directly into **Cursor, Claude, ChatGPT, v0, or Lovable**. Zero CLI or MCP required. Preserves your existing `DESIGN.md` untouched.

## Universal Standard (Recommended Default)

```text
Follow the universal MOTION.md Open Standard v2.0 contract to govern all UI motion consistently (preserve existing DESIGN.md colors, fonts, and layout untouched):

- Kinetic character: One concise ~100-line universal motion contract — drop into any UI for refined tempo, zero-shift continuity, and Web/Mobile parity.
- Tempo & curves: press 75ms | micro 140ms | enter 200ms | max 380ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot) | Popover Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot) | State button Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump) | Error NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble) | Toast Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`) | Accordion Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract: Route Instant `0ms` route & sidebar view swap (zero page-level transition latency) | Scroll Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset) | Data `tabular-nums` single-digit vertical roll (`240–300ms`) with locked decimal/column alignment | Gesture Velocity-projected multi-detent bottom/peek sheet (`pos + v * 140ms`) with `inert` scrim
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS UIViewPropertyAnimator / SwiftUI .snappy(duration: 0.24, extraBounce: 0) + UIImpactFeedbackGenerator | Android Jetpack Compose tween(200ms, FastOutSlowInEasing) / spring(dampingRatio = 0.85f) + windowInsetsPadding | MiniProgram WXSS transform/opacity + WXS / Skyline Worklet (0 bridge setData inside touchmove) + safe-area-inset-bottom
- Signature primitives:
  1. Instant-First Hierarchy (instant-first): Keep keystrokes, table sorting, query filtering, and tab panel swaps at `0ms` while using `75–280ms` strictly for spatial orientation and tactile confirmation.
  2. Zero-Shift Continuity (zero-layout-thrash): Unite forms, accordions, state buttons, upload bars, and live metrics under one layout-safe law: `grid-template-rows`, `grid-area: 1/1`, `scaleX/scaleY`, and `tabular-nums`.
  3. Adaptive Cross-Platform Ergonomics (web-mobile-parity): One behavioral language automatically adapts between desktop precision (`@media (hover: hover)`, corner menus) and thumb ergonomics (`>=44px`, Bottom Sheets, keyboard-safe errors, `pointercancel`).
- Do NOT animate:
  - Do NOT use `transition: all` or transition layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`).
  - Do NOT open overlays from `scale(0)` or write unprotected `:hover` rules outside `@media (hover: hover)`.
  - Do NOT add latency to typing, table sorting/filtering, tab bodies, or bottom nav switches (`0ms` mandatory).
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Universal MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```

## 25 Iconic Brand Feels

<details>
<summary><strong>Linear</strong> — Surgical keyboard-first precision — 120–180ms zero-overshoot transitions, instant list focus, and zero wasted frames. (<code>max 260ms</code> · click to copy AI prompt)</summary>

```text
Apply the Linear MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Surgical keyboard-first precision — 120–180ms zero-overshoot transitions, instant list focus, and zero wasted frames.
- Tempo & curves: press 70ms | micro 120ms | enter 160ms | max 260ms | enter cubic-bezier(0.16, 1, 0.3, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot) | Popover Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot) | State button Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump) | Error NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble) | Toast Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`) | Accordion Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract: Route Instant `0ms` route & sidebar view swap (zero page-level transition latency) | Scroll Zero decorative scroll reveals — 100% native instant scrolling across dense UI | Data `0ms` instant sorting, search filtering, and dense row focus updates | Gesture Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS UIViewPropertyAnimator easeOut(0.16) / SwiftUI .snappy(duration: 0.16, extraBounce: 0) | Android Compose tween(160, CubicBezierEasing(0.16f, 1f, 0.3f, 1f)), instant state swap | MiniProgram WXSS compositor transform/opacity <=160ms; 0ms tab & list triage; env(safe-area-inset-bottom)
- Signature primitives:
  1. Command Palette (command-palette): Anchor vertically at `padding-top: min(16vh, 120px)` instead of dead center so filtering items never makes the search bar bounce vertically.
  2. Zero-Shift Crisp Action Button (state-button): Place `idle`, `loading`, `success`, and `error` labels in the same CSS Grid cell (`grid-area: 1 / 1`) so button width stays pixel-identical across states.
  3. Trigger-Anchored Razor Snap Menu (anchor-popover): Align `transform-origin` to the trigger corner (`top right`, `top left`, or `bottom left`).
- Do NOT animate:
  - Arrow-key / `J`/`K` row focus movement — MUST be instant (`0ms`); a sliding highlight bar lags behind rapid keyboard triage.
  - Live search & filter re-ordering — MUST settle immediately (`0ms`) without shuffling rows through FLIP delays.
  - Bulk checkboxes, status toggles, and priority badges — instant feedback or `<= 80ms` color swap only; no confetti or pop bounce.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Linear MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Duolingo</strong> — Playful 3D tactile key-press sink, energetic spring overshoot rewards, and crisp mistake recovery that never blocks your next tap. (<code>max 420ms</code> · click to copy AI prompt)</summary>

```text
Apply the Duolingo MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Playful 3D tactile key-press sink, energetic spring overshoot rewards, and crisp mistake recovery that never blocks your next tap.
- Tempo & curves: press 75ms | micro 150ms | enter 240ms | max 420ms | enter cubic-bezier(0.34, 1.42, 0.64, 1) | exit cubic-bezier(0.4, 0, 1, 1) (spring response 0.3s, damping 0.64)
- Universal mechanics: Press 3D physical bottom-lip sink (`translateY(3px)` collapsing 4px solid lip shadow in `75ms`) | Popover Playful chunky hop (`scale(0.86) translateY(-10px) rotate(-1.5deg)` -> elastic bounce settle) | State button 3D key-lip compress + energetic spring pop (`scale(1 -> 1.06 -> 1)`) upon success | Error Chunky playful tilt-wobble (`±7px` + `rotate(±2deg)`, `360ms`) keeping retry instantly clickable | Toast Bold full-width bottom feedback banner rising with elastic pop (`translateY(14px)` -> overshoot) | Accordion Spring-weighted unfold (`320ms` subtle overshoot + lively chevron flip) + `inert`
- Macro & full-page motion contract: Route Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit) | Scroll Zero decorative scroll reveals — 100% native instant scrolling across dense UI | Data `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network | Gesture Lifted card elevation + `0ms` crisp `2px` drop-line slot snapping
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS SwiftUI .spring(response: 0.30, dampingFraction: 0.64) + UIImpactFeedbackGenerator(.medium) | Android Compose spring(dampingRatio = 0.64f, stiffness = 380f) + HapticFeedbackType.TextHandleMove | MiniProgram WXSS 3D key bottom-lip transform + wx.vibrateShort({type:\"medium\"}) on milestones; 0 touchmove setData
- Signature primitives:
  1. 3D Tactile Key-Press Button (tactile-key-button): Pair a solid `4px` bottom lip shadow with `transform: translateY(3px)` on `:active` (`75ms`) so the button physically clicks into the surface rather than merely dimming.
  2. Elastic Streak & XP Pop (streak-number-pop): On increment, roll only changed digits vertically with `tabular-nums` and pulse the badge scale `1 -> 1.12 -> 1` in `240ms cubic-bezier(0.34, 1.42, 0.64, 1)` without displacing adjacent HUD counters.
  3. Spring Progress Bar (progress-spring-bar): Drive lesson fill strictly via `transform: scaleX(var(--progress))` (`transform-origin: left center`) over `340ms cubic-bezier(0.34, 1.32, 0.64, 1)` — zero width reflow, subtle elastic settle at the new milestone.
- Do NOT animate:
  - Blocking the Continue / Next button during reward animations — fast learners must be able to hammer through exercises at `0ms` friction.
  - Continuous idle bouncing on resting cards or buttons — keep energy reserved strictly for user-triggered moments and milestones.
  - Typing latency in fill-in-the-blank inputs — keystroke entry stays `0ms`.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Duolingo MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Apple</strong> — Tactile spring physics & velocity continuity — interruptible gestures, iOS rubber-band damping (c=0.55), and physical weight. (<code>max 420ms</code> · click to copy AI prompt)</summary>

```text
Apply the Apple MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Tactile spring physics & velocity continuity — interruptible gestures, iOS rubber-band damping (c=0.55), and physical weight.
- Tempo & curves: press 90ms | micro 180ms | enter 280ms | max 420ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1) (spring response 0.35s, damping 0.78, rubber-band c=0.55)
- Universal mechanics: Press Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound) | Popover Translucent spring pop (`scale(0.88)` + `backdrop-filter: blur(14px)` with elastic overshoot from trigger corner) | State button Vertical blur-roll label swap (`±0.7em` + `blur(2.5px)` inside `grid-area: 1/1`, exit faster than enter) | Error Classic iOS 3-cycle rapid damped horizontal passcode shake (`±9px -> ±6px -> ±3px`, `400ms`) | Toast Top-center Dynamic Island drop (`translateY(-14px) scale(0.90)` spring pill from top) | Accordion Spring-weighted unfold (`320ms` subtle overshoot + lively chevron flip) + `inert`
- Macro & full-page motion contract: Route Background canvas depth-scale regression (`scale(0.94–0.95)`) behind entering overlay/sheet | Scroll Once-only scroll narrative reveal (`translateY(16px)` + `opacity`, `<=45ms` stagger cap) | Data `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network | Gesture Hyperbolic boundary resistance (`c=0.55`: `(x*0.55*dim)/(dim+0.55*|x|)`) + `pointercancel` rollback
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS SwiftUI .spring(response: 0.35, dampingFraction: 0.78) + UIScrollView c=0.55 + UISheetPresentationController | Android Compose spring(dampingRatio = 0.78f) + predictive back & ModalBottomSheet edge-to-edge insets | MiniProgram WXSS cubic-bezier(0.22,1,0.36,1) + WXS c=0.55 rubber-band worklet + safe-area-inset-bottom
- Signature primitives:
  1. Hyperbolic Rubber-Band Overscroll (rubber-band): Inside scroll/drag bounds, track pointer `1:1` with `transition: none`.
  2. Multi-Detent Interactive Sheet (snap-sheet): Support explicit detent stops (e.g., `collapsed`, `half`, `full`) and project release destination using velocity (`projected = pos + velocity * 140ms`) so a quick flick snaps cleanly even before crossing the geometric midpoint.
  3. Continuous Dynamic Pill (dynamic-pill): Morph status states (`idle -> active -> expanded -> complete`) with unified `280ms` continuity and a subtle status indicator pulse (no abrupt mounting/unmounting jumps).
- Do NOT animate:
  - Non-interruptible full-screen locks — never block touch/click input while a sheet or menu finishes closing.
  - Linear or unbounded overscroll (`x * 0.5` or `Math.sqrt(x)`) — breaks physical asymptote and snaps harshly at the boundary.
  - Sticky `:hover` states on touch screens — always guard with `@media (hover: hover)`.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Apple MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>ChatGPT (OpenAI)</strong> — Conversational AI fluidity — living voice orb transitions, calm Canvas split choreography, and non-blocking stream pacing. (<code>max 380ms</code> · click to copy AI prompt)</summary>

```text
Apply the ChatGPT (OpenAI) MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Conversational AI fluidity — living voice orb transitions, calm Canvas split choreography, and non-blocking stream pacing.
- Tempo & curves: press 80ms | micro 150ms | enter 240ms | max 380ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound) | Popover Silky blur-morph reveal (`scale(0.92)` + `blur(5px -> 0)` with heavily damped curve) | State button Vertical blur-roll label swap (`±0.7em` + `blur(2.5px)` inside `grid-area: 1/1`, exit faster than enter) | Error NO shake — quiet color/opacity transition into calm inline retry state | Toast Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`) | Accordion Soft blur-to-clear inner copy reveal (`blur(3px -> 0)`) inside `grid-template-rows` + `inert`
- Macro & full-page motion contract: Route Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide) | Scroll AI/Feed `36px` smart scroll lock — instant auto-unlock when user scrolls upward | Data Soft blur-to-sharp generative emergence (`blur(4–8px)->0` + `opacity` for AI output/UI) | Gesture Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS UIKit/SwiftUI smooth 220ms fade chunks + UIImpactFeedbackGenerator(.light) on voice orb transitions | Android Compose tween(220, FastOutSlowIn) + IME WindowInsets smooth composer lift | MiniProgram WXSS immutable rich-text append + fixed bottom composer with env(safe-area-inset-bottom)
- Signature primitives:
  1. Multi-State Voice Orb (voice-wave): Transition seamlessly between `Listening` (calm `1.0 -> 1.06` concentric ring breath), `Thinking` (tight `0.94 -> 1.03` cadence), and `Speaking` (expressive rhythmic cadence) via CSS custom properties + `transform` / `opacity` only.
  2. Scroll-Respecting AI Stream (ai-stream): Append chunks without rewriting preceding DOM nodes; honor `isNearBottom(scrollTop, scrollHeight, clientHeight, 36)` so upward user scroll unlocks following instantaneously.
  3. Blur-Morph Model & Tool Popover (anchor-popover): Reveal model switcher and attachment menus from `scale(0.92) translateY(-4px)` + `blur(5px -> 0)` over `240ms`, keeping `blur` static once open.
- Do NOT animate:
  - Unconditional scroll-to-bottom hijacking during long responses — P0 usability failure when users review earlier code.
  - Animating `width` or `box-shadow` spread continuously on Voice Mode orbs — drains mobile battery and drops frames.
  - Conversation thread switching (`New Chat` / history items) — swap threads instantaneously at `0ms`.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · ChatGPT (OpenAI) MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Claude</strong> — Calm editorial AI streaming — 220ms ink-soft token reveal, 36px scroll-respecting auto-follow, and quiet thinking disclosures. (<code>max 360ms</code> · click to copy AI prompt)</summary>

```text
Apply the Claude MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Calm editorial AI streaming — 220ms ink-soft token reveal, 36px scroll-respecting auto-follow, and quiet thinking disclosures.
- Tempo & curves: press 80ms | micro 160ms | enter 220ms | max 360ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Flat tonal surface press (gentle contrast darken, minimal/zero scale shift) | Popover Editorial ink dissolve (ZERO scale zoom — pure `opacity: 0->1` + `blur(3px->0)` + `translateY(-2px)`) | State button Quiet ink-blur crossfade (`opacity` + `blur(2px->0)`, zero vertical motion) | Error NO shake — quiet color/opacity transition into calm inline retry state | Toast Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`) | Accordion Soft blur-to-clear inner copy reveal (`blur(3px -> 0)`) inside `grid-template-rows` + `inert`
- Macro & full-page motion contract: Route Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide) | Scroll AI/Feed `36px` smart scroll lock — instant auto-unlock when user scrolls upward | Data Soft blur-to-sharp generative emergence (`blur(4–8px)->0` + `opacity` for AI output/UI) | Gesture Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS SwiftUI .easeOut(duration: 0.22) ink opacity + inert thinking disclosure; never hijack scroll | Android Compose AnimatedVisibility (expandVertically 240ms) + LazyColumn scroll lock >=36dp | MiniProgram WXSS pure opacity 220ms chunk reveal + scroll-view lower-threshold respect
- Signature primitives:
  1. Ink-Soft Token Stream & Smart Scroll Lock (ai-stream): Append each incoming text chunk as an immutable inline `<span>` animating `opacity: 0 -> 1` + `filter: blur(2px) -> none` over `220ms cubic-bezier(0.22, 1, 0.36, 1)` — smoothing uneven network bursts while keeping prior text selectable.
  2. Quiet Thinking & Tool Disclosure (accordion): Render Extended Thinking or tool-call traces in a lower-contrast surface using `display: grid; grid-template-rows: 0fr -> 1fr` (`220ms cubic-bezier(0.22, 1, 0.36, 1)`), with `inert` applied when collapsed.
  3. Fluid Composer & Tray Container (fluid-height): Measure inner wrapper height with `ResizeObserver` when attachments, pasted snippets, or multi-line prompts change composer height, smoothing transitions (`240–280ms`) while suppressing animation on initial mount (`first-frame silent guard`).
- Do NOT animate:
  - Fighting the user's scroll bar during generation — unconditional `scrollTop = scrollHeight` on every token is a P0 UX failure; always honor upward scroll immediately.
  - Re-rendering whole message `innerHTML` per token — causes flicker, repaints the entire thread, and breaks text selection/copying mid-stream.
  - Per-character bounce, slide-up, or synthetic typewriter lag — never artificially slow down real tokens or make text hop vertically.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Claude MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Framer</strong> — Editorial scroll choreography — 1:1 scrubbed transforms, capped once-only section reveals (<=45ms stagger), and spring poise. (<code>max 420ms</code> · click to copy AI prompt)</summary>

```text
Apply the Framer MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Editorial scroll choreography — 1:1 scrubbed transforms, capped once-only section reveals (<=45ms stagger), and spring poise.
- Tempo & curves: press 85ms | micro 160ms | enter 280ms | max 420ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound) | Popover 3D perspective card hinge unfold (`perspective(700px) rotateX(-9deg) translateY(-6px)` -> flat, `220ms`) | State button Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise) | Error Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring | Toast Right-edge horizontal slide-in (`translateX(18px) -> 0`, `220ms` quart-out) | Accordion Spring-weighted unfold (`320ms` subtle overshoot + lively chevron flip) + `inert`
- Macro & full-page motion contract: Route Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide) | Scroll Once-only scroll narrative reveal (`translateY(16px)` + `opacity`, `<=45ms` stagger cap) | Data Soft blur-to-sharp generative emergence (`blur(4–8px)->0` + `opacity` for AI output/UI) | Gesture Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS CADisplayLink / SwiftUI visualEffect scroll scrub + .spring(0.38, damping: 0.76) | Android Compose graphicsLayer 1:1 scroll offset + once-only LaunchedEffect reveals | MiniProgram WXSS intersection-observer once-only reveal (<=45ms stagger) + disabled 3D tilt on low-end devices
- Signature primitives:
  1. Once-Only Editorial Scroll Reveal (scroll-fade): Trigger via `IntersectionObserver` (`threshold: 0.15`, unobserve immediately after firing) translating cleanly from `translate3d(0, 18px, 0)` + `opacity: 0` over `280–340ms` with `<= 45ms` sibling stagger cap (`<= 180ms` total delay budget).
  2. 1:1 Scroll-Scrubbed Progress & Depth (fluid-height): Map container scroll ratio `[0, 1]` directly to `--sc-p` driving `scaleX(var(--sc-p))` track progress and bounded `translate3d` depth layers (`transition: none` during active scroll scrub).
  3. 3D Perspective Top-Nav Mega Menu (anchor-popover): Unfold showcase dropdowns via `perspective(700px) rotateX(-12deg) translateY(-6px)` -> flat (`280ms`), restoring focus on `Escape`.
- Do NOT animate:
  - Delaying above-the-fold hero text with >150ms fade-in — destroys Largest Contentful Paint (LCP) metrics and feels sluggish.
  - Resetting scroll reveals when scrolling back up — causes dizzying flicker when visitors re-read sections.
  - Animating `background-position`, `width`, or heavy SVG filters on scroll — starves main-thread scroll frames below 60fps.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Framer MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Stripe</strong> — Calm financial choreography — measured 150–260ms deceleration, tabular numeric continuity, and unshakeable layout stability. (<code>max 360ms</code> · click to copy AI prompt)</summary>

```text
Apply the Stripe MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Calm financial choreography — measured 150–260ms deceleration, tabular numeric continuity, and unshakeable layout stability.
- Tempo & curves: press 80ms | micro 150ms | enter 220ms | max 360ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Subtle directional poise (`scale(0.97)` press + `2–3px` trailing chevron nudge on hover) | Popover 3D perspective card hinge unfold (`perspective(700px) rotateX(-9deg) translateY(-6px)` -> flat, `220ms`) | State button Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise) | Error Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring | Toast Right-edge horizontal slide-in (`translateX(18px) -> 0`, `220ms` quart-out) | Accordion Measured editorial `grid-template-rows` glide (`240ms quart-out`) + `inert`
- Macro & full-page motion contract: Route Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide) | Scroll Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset) | Data `tabular-nums` single-digit vertical roll (`240–300ms`) with locked decimal/column alignment | Gesture Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS Stripe iOS PaymentSheet: cubic-bezier(0.22,1,0.36,1), 0px jump grid validation, tabular numbers | Android PaymentSheet BottomSheet + Compose animateIntAsState tabular totals; crisp 220ms error reveal | MiniProgram WeChat Pay sheet restraint: 0ms card input, grid-template-rows errors, env(safe-area-inset-bottom)
- Signature primitives:
  1. Tabular Numeric Continuity (number-flow): When switching Monthly/Annual billing or updating live volume metrics, split numeric tokens from the right (ones place leftward) so only digits that actually changed roll vertically (`280–300ms cubic-bezier(0.22, 1, 0.36, 1)`).
  2. Zero-Jump Payment / Save Button (state-button): Stack `idle`, `loading`, `success`, and `error` labels inside `display: inline-grid` (`grid-area: 1 / 1`) to guarantee `0px` horizontal shift across checkout or settings submission.
  3. Smooth Policy & Tax Disclosure (accordion): Expand/collapse advanced billing, webhook signing, or FAQ sections using `display: grid; grid-template-rows: 0fr -> 1fr` (`220ms cubic-bezier(0.22, 1, 0.36, 1)`) with `min-height: 0; overflow: hidden` on the inner wrapper.
- Do NOT animate:
  - Live card number / CVC / amount typing — zero motion latency (`0ms`); formatting must never lag behind input.
  - Financial table sorting, search filtering, and pagination — instant swap (`0ms`) so analysts scan numbers without visual nausea.
  - Playful bounce on monetary totals or error states — avoid rubbery overshoots (`cubic-bezier` y2 > `1`) that undermine financial seriousness.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Stripe MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Cursor</strong> — Sub-120ms IDE velocity — zero-latency Tab ghost completions, razor-crisp inline diff accept flashes, and unshakeable code stability. (<code>max 240ms</code> · click to copy AI prompt)</summary>

```text
Apply the Cursor MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Sub-120ms IDE velocity — zero-latency Tab ghost completions, razor-crisp inline diff accept flashes, and unshakeable code stability.
- Tempo & curves: press 60ms | micro 100ms | enter 140ms | max 240ms | enter cubic-bezier(0.16, 1, 0.3, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot) | Popover Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot) | State button Direct flat icon/label replacement (`100ms` crisp swap, no slide or blur) | Error NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble) | Toast Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`) | Accordion Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract: Route Instant `0ms` route & sidebar view swap (zero page-level transition latency) | Scroll Zero decorative scroll reveals — 100% native instant scrolling across dense UI | Data Brief restrained cell/diff highlight flash (`180–360ms` background tint, zero reflow) | Gesture Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS N/A (Desktop IDE focus) — iPad keyboard shortcut HUD follows 120ms ease-out snap | Android N/A (Desktop IDE focus) — tablet parity follows 0ms diff/autocomplete visibility | MiniProgram Desktop/Web IDE pattern only: 0ms ghost code inline, 240ms semantic green/red line flash
- Signature primitives:
  1. Semantic Diff Flash (state-button): When a code hunk is accepted (`⌘Y`) or rejected (`⌘N`), flash a crisp `190ms` background tint along the settled block without shaking or bouncing lines vertically, and swap hunk controls cleanly in place (`flat-replace`).
  2. Instant `@` Context & Slash Popover (anchor-popover): Anchor `@Files` / `@Docs` dropdowns at the caret (`140ms`, `scale(0.98)`), filtering prefix matches at `0ms` as the developer types.
  3. Top-Anchored Composer Bar (command-palette): Pin inline `⌘K` edit bar without shifting scroll context; restore editor cursor position seamlessly on close.
- Do NOT animate:
  - Tab ghost-text fade-ins that delay visibility — suggestions must appear crisp immediately (`0ms`).
  - Shaking editor panes or error highlights — flashes border calmly (`border-flash`), never shakes code lines.
  - Animated cursor carets in custom inputs — keep coding inputs instant and crisp.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Cursor MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Perplexity</strong> — Citation-speed clarity — crisp stage-by-stage research progress, instant source pill grounding, and restrained tabular scanability. (<code>max 300ms</code> · click to copy AI prompt)</summary>

```text
Apply the Perplexity MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Citation-speed clarity — crisp stage-by-stage research progress, instant source pill grounding, and restrained tabular scanability.
- Tempo & curves: press 70ms | micro 130ms | enter 170ms | max 300ms | enter cubic-bezier(0.16, 1, 0.3, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot) | Popover Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot) | State button Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump) | Error NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble) | Toast Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`) | Accordion Measured editorial `grid-template-rows` glide (`240ms quart-out`) + `inert`
- Macro & full-page motion contract: Route Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide) | Scroll AI/Feed `36px` smart scroll lock — instant auto-unlock when user scrolls upward | Data `tabular-nums` single-digit vertical roll (`240–300ms`) with locked decimal/column alignment | Gesture Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS SwiftUI smooth 220ms citation card push + stage progress bar scaleX + interactive pop | Android Compose HorizontalPager + 200ms source sheet reveal with instant focus management | MiniProgram WXSS stage checklist + instant citation pill drawer above env(safe-area-inset-bottom)
- Signature primitives:
  1. Progressive Research Pipeline Pill (dynamic-pill): Advance discrete stages (`Searching -> Reading sources -> Synthesizing`) with clean crossfade (`170ms`) and `scaleX(...)` progress track (`240ms`), auto-collapsing finished step details smoothly once the answer stabilizes.
  2. Trigger-Anchored Citation Card (anchor-popover): Reveal the source preview card from `scale(0.97) translateY(-3px)` anchored directly to the hovered or clicked `[n]` citation badge (`170ms`), restoring focus to the pill on `Escape`.
  3. Non-Blocking Answer Stream (ai-stream): Stream synthesis tokens softly without disturbing the pinned top source strip; release scroll lock instantaneously past `36px` upward user scroll.
- Do NOT animate:
  - Reflowing the horizontal source row mid-answer — allocate source slots calmly without jumping already-rendered domain cards.
  - Jumping scroll position when users expand related follow-up questions — keep anchors predictable (`0ms` jump protection).
  - Wobbly error shakes on empty searches — flash crisp border/inline cue cleanly (`border-flash`).
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Perplexity MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>v0 (Vercel AI)</strong> — Generative UI materialization — soft blur-to-sharp preview emergence, 0ms Preview/Code swaps, and Sonner craft discipline. (<code>max 320ms</code> · click to copy AI prompt)</summary>

```text
Apply the v0 (Vercel AI) MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Generative UI materialization — soft blur-to-sharp preview emergence, 0ms Preview/Code swaps, and Sonner craft discipline.
- Tempo & curves: press 75ms | micro 140ms | enter 220ms | max 320ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot) | Popover Silky blur-morph reveal (`scale(0.92)` + `blur(5px -> 0)` with heavily damped curve) | State button Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump) | Error NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble) | Toast 3-layer depth-stacked Sonner cards (`scale 1 / 0.95 / 0.90` expanding cleanly on hover) | Accordion Soft blur-to-clear inner copy reveal (`blur(3px -> 0)`) inside `grid-template-rows` + `inert`
- Macro & full-page motion contract: Route Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide) | Scroll AI/Feed `36px` smart scroll lock — instant auto-unlock when user scrolls upward | Data Soft blur-to-sharp generative emergence (`blur(4–8px)->0` + `opacity` for AI output/UI) | Gesture Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS Mobile companion preview: blur-to-sharp fade + 0ms Code/Preview switch + Bottom ActionSheet | Android Compose tween(260) generative preview crossfade + instant tab switch + safe edge insets | MiniProgram WebView component preview with 0ms code toggle + <=3 stacked Sonner toast limit
- Signature primitives:
  1. Generative Blur-to-Sharp Reveal (ai-stream): Transition freshly generated preview containers from `opacity: 0; filter: blur(8px); transform: scale(0.985)` to crisp focus in `220ms` so streamed AST updates feel cohesive.
  2. Zero-Latency Preview / Code Swap (tabs-direction): Glide active indicator cleanly (`180ms`) while flipping between rendered Preview and source Code panels at `0ms`.
  3. Depth-Stacked Sonner Confirmations (toast-stack): Stack deploy/copy confirmations up to `3` layers (`scale 1 / 0.95 / 0.90`) collapsing smoothly when hovered.
- Do NOT animate:
  - Re-animating preview containers on `Preview / Code` switches — panel swaps MUST stay `0ms`.
  - Animating split-pane divider positions during pointer drag — keep `1:1` zero transition while dragging.
  - Bouncy hero gradients or decorative glowing blobs — undermines Geist monochrome tool feel.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · v0 (Vercel AI) MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Arc Browser</strong> — Spatial window depth — framed Peek previews that push parent space to scale(0.95), spring-glass overlays, and tactile Space shifts. (<code>max 340ms</code> · click to copy AI prompt)</summary>

```text
Apply the Arc Browser MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Spatial window depth — framed Peek previews that push parent space to scale(0.95), spring-glass overlays, and tactile Space shifts.
- Tempo & curves: press 80ms | micro 150ms | enter 240ms | max 340ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound) | Popover Translucent spring pop (`scale(0.88)` + `backdrop-filter: blur(14px)` with elastic overshoot from trigger corner) | State button Vertical blur-roll label swap (`±0.7em` + `blur(2.5px)` inside `grid-area: 1/1`, exit faster than enter) | Error Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring | Toast Top-center Dynamic Island drop (`translateY(-14px) scale(0.90)` spring pill from top) | Accordion Measured editorial `grid-template-rows` glide (`240ms quart-out`) + `inert`
- Macro & full-page motion contract: Route Background canvas depth-scale regression (`scale(0.94–0.95)`) behind entering overlay/sheet | Scroll Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset) | Data Brief restrained cell/diff highlight flash (`180–360ms` background tint, zero reflow) | Gesture `1:1` horizontal row/edge swipe (`touch-action: pan-y`), `>28%` commit or clean spring revert
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS Arc Search Mobile: modal-scale-down scale(0.95) parent Peek + spring-glass pill + swipe-edge navigation | Android Compose graphicsLayer scale(0.95) backdrop depth + predictive back gesture continuity | MiniProgram WXSS Peek card scale(0.95) parent depth wrapper + 0ms top-16vh space filter switcher
- Signature primitives:
  1. Framed Peek Depth Modal (shared-element): Transition parent container to `transform: scale(0.95); opacity: 0.72` while foreground Peek card enters from `scale(0.94) translate3d(0, 16px, 0)` over `320ms cubic-bezier(0.32, 0.72, 0, 1)` with `inert` on background controls.
  2. Spring-Glass Space Overlay (anchor-popover): Launch site/command popovers from `scale(0.90)` with static `backdrop-filter: blur(20px) saturate(185%)` and subtle spring overshoot (`240ms`).
  3. Directional Space Indicator (tabs-direction): Glide Space tabs (`Personal / Work / Research`) horizontally via `transform` (`240ms`) while switching pinned context cleanly.
- Do NOT animate:
  - Mutating `backdrop-filter` pixel blur radius across frames — causes heavy GPU repaints on HiDPI laptops.
  - Slow `> 400ms` tab switching between active browser views — keep active workspace switching snappy (`<= 240ms`).
  - Leaving background parent buttons focusable while Peek is open — always apply `inert` to scaled-back canvas.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Arc Browser MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Family App</strong> — Design-engineering micro-interaction benchmark — fluid-height trays, zero-jump state buttons, and soft continuous pill morphs. (<code>max 380ms</code> · click to copy AI prompt)</summary>

```text
Apply the Family App MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Design-engineering micro-interaction benchmark — fluid-height trays, zero-jump state buttons, and soft continuous pill morphs.
- Tempo & curves: press 80ms | micro 160ms | enter 240ms | max 380ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1) (spring response 0.32s, damping 0.86)
- Universal mechanics: Press Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound) | Popover Silky blur-morph reveal (`scale(0.92)` + `blur(5px -> 0)` with heavily damped curve) | State button Vertical blur-roll label swap (`±0.7em` + `blur(2.5px)` inside `grid-area: 1/1`, exit faster than enter) | Error Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring | Toast 3-layer depth-stacked Sonner cards (`scale 1 / 0.95 / 0.90` expanding cleanly on hover) | Accordion Soft blur-to-clear inner copy reveal (`blur(3px -> 0)`) inside `grid-template-rows` + `inert`
- Macro & full-page motion contract: Route Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit) | Scroll AI/Feed `36px` smart scroll lock — instant auto-unlock when user scrolls upward | Data `tabular-nums` single-digit vertical roll (`240–300ms`) with locked decimal/column alignment | Gesture Velocity-projected multi-detent bottom/peek sheet (`pos + v * 140ms`) with `inert` scrim
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS Family iOS benchmark: fluid-height UIViewPropertyAnimator tray + numeric blur roll + haptic micro-ticks | Android Compose animateContentSize(spring(0.85f)) tray + zero-shift AnimatedContent state buttons | MiniProgram WXSS grid-template-rows fluid tray + stacked <=3 notification layer + safe-area bottom tray
- Signature primitives:
  1. Fluid-Height Multi-Step Tray (fluid-height): Measure an inner content wrapper via `ResizeObserver` and transition outer container smoothly over `300–320ms cubic-bezier(0.32, 0.72, 0, 1)` as users step between views (e.g., Review -> Confirm -> Receipt).
  2. Zero-Width-Jump State Button (state-button): Stack all 4 states inside `display: inline-grid` (`grid-area: 1 / 1`); outgoing label translates `-0.7em` + `blur(2px)` in `160ms`, incoming label enters from `+0.7em` in `240ms`.
  3. Continuous Dynamic Pill (dynamic-pill): Transition status indicators (`Idle -> Processing -> Confirmed`) inside one continuous pill geometry (`240ms`) with subtle status-dot pulse and crisp copy crossfade.
- Do NOT animate:
  - Initial height unfold from `0px` on first mount — fluid containers must open silently at their natural first-frame height.
  - Button width resizing when swapping labels — never animate `width` across loading/success states; stack in CSS Grid.
  - Rapid keyboard/PIN digit entry — digits register immediately (`0ms`) with crisp tactile dot feedback only.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Family App MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>WeChat (微信)</strong> — Native Chinese mobile restraint — 1:1 edge-back swipe, damped pull-to-refresh, crisp action sheets, and 60fps MiniProgram WXSS discipline. (<code>max 360ms</code> · click to copy AI prompt)</summary>

```text
Apply the WeChat (微信) MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Native Chinese mobile restraint — 1:1 edge-back swipe, damped pull-to-refresh, crisp action sheets, and 60fps MiniProgram WXSS discipline.
- Tempo & curves: press 75ms | micro 150ms | enter 240ms | max 360ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1) (spring response 0.3s, damping 0.92, rubber-band c=0.55)
- Universal mechanics: Press Flat tonal surface press (gentle contrast darken, minimal/zero scale shift) | Popover Clean mechanical vertical drop (ZERO scale — critically damped `translateY(-10px -> 0)` sheet drop) | State button Direct flat icon/label replacement (`100ms` crisp swap, no slide or blur) | Error NO shake — centered dark HUD alert capsule (`scale(0.94)` crisp fade) | Toast Centered dark translucent HUD capsule (`scale(0.94) -> 1`, `160ms`, native mobile pattern) | Accordion Critically damped mechanical slide (`260ms cubic-bezier(0.32, 0.72, 0, 1)`) + `inert`
- Macro & full-page motion contract: Route Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit) | Scroll Velocity-locked vertical/horizontal snap paging (`1:1` drag, crisp decelerated lock) | Data `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network | Gesture `1:1` horizontal row/edge swipe (`touch-action: pan-y`), `>28%` commit or clean spring revert
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS UIKit native navigation push (300ms critical-damp) + UIAlertController ActionSheet + edge swipe-back | Android Jetpack Material bottom sheet (280ms FastOutSlowIn) + centered translucent Toast HUD | MiniProgram WeChat WXS / Skyline worklet (STRICT 0 setData inside touchmove) + padding-bottom: env(safe-area-inset-bottom)
- Signature primitives:
  1. 1:1 Edge-Back Gesture (edge-back): Activate from left `24px` screen edge; track horizontal drag `1:1` (`transition: none`) while revealing underlying page at `0.3×` parallax offset.
  2. Safe-Area Bottom ActionSheet (bottom-sheet): Slide sheet up from `translate3d(0, 100%, 0)` in `300ms cubic-bezier(0.32, 0.72, 0, 1)` with `200ms` backdrop fade (`0 -> 0.5`).
  3. Damped Pull-to-Refresh (pull-refresh): Apply hyperbolic damping (`c = 0.55`) past scroll top `0`, triggering refresh cleanly past `64px` effective pull with a compact 3-dot progress indicator, then settling smoothly back in `280ms`.
- Do NOT animate:
  - Calling `setData` / `setState` on every `touchmove` frame — guarantees frame drops and sluggish gesture lag in Mini Programs and mobile browsers.
  - Bottom tab switching (`Chats / Contacts / Discover / Me`) — MUST swap at `0ms` instantaneously with zero slide delay.
  - Bare `:hover` rules on mobile touch webviews — causes stuck grey bars after tapping rows.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · WeChat (微信) MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Xiaohongshu (小红书)</strong> — Media-first shared continuity — card-to-detail zoom, crisp double-tap heart burst, elastic image pager, and fast comment sheets. (<code>max 380ms</code> · click to copy AI prompt)</summary>

```text
Apply the Xiaohongshu (小红书) MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Media-first shared continuity — card-to-detail zoom, crisp double-tap heart burst, elastic image pager, and fast comment sheets.
- Tempo & curves: press 75ms | micro 150ms | enter 240ms | max 380ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1) (spring response 0.3s, damping 0.76, rubber-band c=0.55)
- Universal mechanics: Press Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound) | Popover Playful chunky hop (`scale(0.86) translateY(-10px) rotate(-1.5deg)` -> elastic bounce settle) | State button 3D key-lip compress + energetic spring pop (`scale(1 -> 1.06 -> 1)`) upon success | Error NO shake — centered dark HUD alert capsule (`scale(0.94)` crisp fade) | Toast Centered dark translucent HUD capsule (`scale(0.94) -> 1`, `160ms`, native mobile pattern) | Accordion Measured editorial `grid-template-rows` glide (`240ms quart-out`) + `inert`
- Macro & full-page motion contract: Route Continuous shared-element / framed Peek continuity (`300–340ms` scale + translate morph) | Scroll Velocity-locked vertical/horizontal snap paging (`1:1` drag, crisp decelerated lock) | Data `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network | Gesture Velocity-projected multi-detent bottom/peek sheet (`pos + v * 140ms`) with `inert` scrim
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS iOS MatchedGeometryEffect masonry card -> detail zoom + Hero carousel + Bottom comment detent | Android Compose SharedTransitionLayout image hero + NestedScroll comment bottom sheet | MiniProgram Skyline shared-element card hero + WXS optimistic double-tap heart burst (0ms lag)
- Signature primitives:
  1. Waterfall-to-Detail Continuity (shared-element): Pair the feed card cover and detail media frame via native View Transitions (`view-transition-name` handed off cleanly without duplicate names alive simultaneously) or FLIP `scale`/`translate` over `300–320ms`.
  2. Crisp Heart & Collect Micro-Pop (heart-burst-tap): On click or double-tap on media, animate heart icon scale (`0.85 -> 1.2 -> 1`, `220ms`) and immediately increment the adjacent `tabular-nums` counter (`0ms` optimistic UI—never wait for network round-trip).
  3. Elastic Multi-Photo Pager (rubber-band): Snap horizontally between carousel slides with `touch-action: pan-y` and velocity handoff; past first/last photo, apply hyperbolic rubber-band resistance (`c = 0.55`) and `320ms` rebound on release.
- Do NOT animate:
  - Staggered fade-in on infinite-scroll masonry cards — makes fast scrolling feel sluggish and hides content behind blank fades.
  - Waiting for API response before toggling Like/Collect — social taps must respond optimistically in `0ms`.
  - Animating aspect-ratio or height after images decode — always lock box dimensions upfront.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Xiaohongshu (小红书) MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>TikTok (抖音)</strong> — Full-bleed vertical snap momentum — 1:1 swipe paging, rapid multi-tap heart burst, and hyperbolic boundary damping. (<code>max 380ms</code> · click to copy AI prompt)</summary>

```text
Apply the TikTok (抖音) MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Full-bleed vertical snap momentum — 1:1 swipe paging, rapid multi-tap heart burst, and hyperbolic boundary damping.
- Tempo & curves: press 75ms | micro 150ms | enter 240ms | max 380ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound) | Popover Playful chunky hop (`scale(0.86) translateY(-10px) rotate(-1.5deg)` -> elastic bounce settle) | State button 3D key-lip compress + energetic spring pop (`scale(1 -> 1.06 -> 1)`) upon success | Error NO shake — centered dark HUD alert capsule (`scale(0.94)` crisp fade) | Toast Centered dark translucent HUD capsule (`scale(0.94) -> 1`, `160ms`, native mobile pattern) | Accordion Critically damped mechanical slide (`260ms cubic-bezier(0.32, 0.72, 0, 1)`) + `inert`
- Macro & full-page motion contract: Route Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit) | Scroll Velocity-locked vertical/horizontal snap paging (`1:1` drag, crisp decelerated lock) | Data `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network | Gesture Hyperbolic boundary resistance (`c=0.55`: `(x*0.55*dim)/(dim+0.55*|x|)`) + `pointercancel` rollback
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS iOS UIPageViewController / UIScrollView isPagingEnabled 1:1 vertical snap + rapid multi-tap heart overlay | Android Compose VerticalPager 120Hz settle + hardware-accelerated heart burst particle fade | MiniProgram Skyline swiper vertical=true 1:1 snap + WXS double-tap optimistic count (zero setData per frame)
- Signature primitives:
  1. Vertical Velocity-Snap Paging (snap-sheet): Track swipe distance `1:1` and commit next/prev slide via `transform: translate3d(0, calc(var(--idx) * -100%), 0)` (`320ms`) once threshold (`>22%` or velocity flick) passes; handle `pointercancel` cleanly.
  2. Multi-Tap Optimistic Heart Burst (heart-burst-tap): Fire `0ms` optimistic crimson fill + `scale(0.85 -> 1.24 -> 1)` bounce (`200ms`) and immediately increment adjacent `tabular-nums` counter.
  3. Hyperbolic Feed Boundary (rubber-band): Apply `c = 0.55` damping when pulling past reel `#1` (`offset = (|x| * 0.55 * dim) / (dim + 0.55 * |x|)`) with clean `320ms` spring return.
- Do NOT animate:
  - Scrubbing video timeline bar with CSS transition — scrubbing MUST stay `1:1` (`transition: none`).
  - Continuous pulsing/bouncing on right-rail Share icons — distracting over fullscreen video; reserve energy for active likes/follows.
  - Using `touchmove` `setState`/`setData` on Mini Programs / H5 — always update CSS variables directly on the UI thread.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · TikTok (抖音) MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Telegram</strong> — 120fps messaging elasticity — upward spring bubble send launch, instant emoji reaction pop, and 1:1 swipe-to-reply. (<code>max 300ms</code> · click to copy AI prompt)</summary>

```text
Apply the Telegram MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: 120fps messaging elasticity — upward spring bubble send launch, instant emoji reaction pop, and 1:1 swipe-to-reply.
- Tempo & curves: press 70ms | micro 140ms | enter 220ms | max 300ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound) | Popover Translucent spring pop (`scale(0.88)` + `backdrop-filter: blur(14px)` with elastic overshoot from trigger corner) | State button Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise) | Error Classic iOS 3-cycle rapid damped horizontal passcode shake (`±9px -> ±6px -> ±3px`, `400ms`) | Toast Top-center Dynamic Island drop (`translateY(-14px) scale(0.90)` spring pill from top) | Accordion Critically damped mechanical slide (`260ms cubic-bezier(0.32, 0.72, 0, 1)`) + `inert`
- Macro & full-page motion contract: Route Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit) | Scroll Velocity-locked vertical/horizontal snap paging (`1:1` drag, crisp decelerated lock) | Data `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network | Gesture `1:1` horizontal row/edge swipe (`touch-action: pan-y`), `>28%` commit or clean spring revert
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS Telegram 120fps CADisplayLink message bubble upward spring launch + frosted spring-glass menus + c=0.55 | Android Compose spring(dampingRatio = 0.76f) bubble insert + 1:1 swipe-to-reply row threshold | MiniProgram WXSS cubic-bezier(0.34,1.24,0.64,1) bubble entry + touch-action: pan-y swipe row + safe-area composer
- Signature primitives:
  1. Optimistic Bubble Launch (toast-stack): Insert newly sent messages at `0ms` animating smoothly from `translate3d(0, 14px, 0) scale(0.92)` -> `1` over `220ms cubic-bezier(0.34, 1.22, 0.64, 1)` while auto-scrolling cleanly only if near bottom.
  2. 1:1 Swipe-to-Reply Row (swipe-action): Track horizontal bubble drag `1:1` (`touch-action: pan-y`), latch reply badge past `56px` drag, and rebound cleanly in `240ms` on release.
  3. Reaction Micro-Burst (heart-burst-tap): Pop added emoji counters `0.86 -> 1.20 -> 1` (`180ms`) with `tabular-nums` alignment so bubble height never jitters.
- Do NOT animate:
  - Waiting on network round-trip before animating bubble appearance — breaks chat immediacy.
  - Switching between chats in the sidebar list — switch threads instantaneously at `0ms`.
  - Auto-playing looping animated stickers uncontrollably under reduced motion — respect user accessibility preferences immediately.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Telegram MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Lark (飞书)</strong> — Enterprise collaboration crispness — 0ms Bitable/view switches, 2px Kanban drop lines, and restrained live-sync cell flashes. (<code>max 300ms</code> · click to copy AI prompt)</summary>

```text
Apply the Lark (飞书) MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Enterprise collaboration crispness — 0ms Bitable/view switches, 2px Kanban drop lines, and restrained live-sync cell flashes.
- Tempo & curves: press 70ms | micro 130ms | enter 170ms | max 300ms | enter cubic-bezier(0.16, 1, 0.3, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot) | Popover Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot) | State button Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump) | Error NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble) | Toast Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`) | Accordion Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract: Route Background canvas depth-scale regression (`scale(0.94–0.95)`) behind entering overlay/sheet | Scroll Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset) | Data Brief restrained cell/diff highlight flash (`180–360ms` background tint, zero reflow) | Gesture Lifted card elevation + `0ms` crisp `2px` drop-line slot snapping
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS Native collaborative sheet push + instant Bitable view toggle + restrained 360ms remote update cell tint | Android Compose fast tween(180) workspace drawer + crisp 2dp drop-line Kanban reorder | MiniProgram WXSS zero-shuffle table sort (0ms) + 2px Kanban insertion indicator + safe-area approval footer
- Signature primitives:
  1. Multiplayer Live-Update Cell Flash (state-button): When a task advances status or remote sync mutates a field, pulse a calm `320ms` soft blue highlight tint (`rgba(51, 112, 255, 0.16) -> transparent`) with `0px` reflow instead of jittering numbers or popping confetti.
  2. Crisp Kanban & Row Drag-Reorder (drag-reorder): Render an immediate `2px` accent drop indicator between target rows/columns (`0ms` snap) and settle moved cards cleanly within `220ms`.
  3. Zero-Delay Multi-View Switch (tabs-direction): Swap `Table / Kanban / Gantt / Gallery` views instantaneously (`0ms`), animating only the `140ms` tab underline indicator.
- Do NOT animate:
  - Sorting or filtering 1,000-row Base spreadsheets with FLIP transitions — causes massive DOM thrash; apply `0ms` instant updates.
  - IM channel or doc tree switching — must switch at `0ms` instantaneously.
  - Error shaking on compact table inputs — highlight border calmly (`border-flash`) without misaligning grid columns.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Lark (飞书) MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Things 3</strong> — Tactile list craftsmanship — inline card unfold expansion, crisp checkbox spring ticks, and physical Magic Plus momentum. (<code>max 360ms</code> · click to copy AI prompt)</summary>

```text
Apply the Things 3 MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Tactile list craftsmanship — inline card unfold expansion, crisp checkbox spring ticks, and physical Magic Plus momentum.
- Tempo & curves: press 80ms | micro 150ms | enter 240ms | max 360ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound) | Popover Silky blur-morph reveal (`scale(0.92)` + `blur(5px -> 0)` with heavily damped curve) | State button Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise) | Error Classic iOS 3-cycle rapid damped horizontal passcode shake (`±9px -> ±6px -> ±3px`, `400ms`) | Toast Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`) | Accordion Spring-weighted unfold (`320ms` subtle overshoot + lively chevron flip) + `inert`
- Macro & full-page motion contract: Route Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit) | Scroll Zero decorative scroll reveals — 100% native instant scrolling across dense UI | Data `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network | Gesture Lifted card elevation + `0ms` crisp `2px` drop-line slot snapping
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS SwiftUI inline row unfold + Magic Plus draggable spring drop target + gentle checkbox tick pop | Android Compose animateContentSize task expansion + haptic drag-and-drop list reorder | MiniProgram WXSS grid-template-rows task detail unfold + physical card elevation lift on long-press drag
- Signature primitives:
  1. Inline Card Unfold Morph (accordion): Smoothly open clicked row metadata via `grid-template-rows: 0fr -> 1fr` (`280ms cubic-bezier(0.32, 0.72, 0, 1)`) while elevating the active card with clean resting border contrast, toggling `inert` cleanly when closed.
  2. Tactile Checkbox Pop (tap-feedback): On toggle, pop checkmark box `scale(0.86 -> 1.14 -> 1)` in `180ms` with instant color state change (`0ms` optimistic response).
  3. Lifted Drag & Drop Reorder (drag-reorder): Lift dragged row gently (`scale(1.02)` + crisp drop shadow) while showing a steady `2px` accent insertion guide between sibling rows (`0ms` slot snap).
- Do NOT animate:
  - Immediately deleting/hiding checked rows while user is still clicking down a list — causes misclicks on adjacent items.
  - Scrolling sidebar filters (`Inbox / Today / Anytime`) — switch views cleanly at `0ms`.
  - Direct `height` transitions on list items — always use `grid-template-rows` or measured wrappers.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Things 3 MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Vercel</strong> — Razor-sharp monochrome minimalism — 140–200ms hairline feedback, zero-bounce deployment transitions, and quiet log streaming. (<code>max 300ms</code> · click to copy AI prompt)</summary>

```text
Apply the Vercel MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Razor-sharp monochrome minimalism — 140–200ms hairline feedback, zero-bounce deployment transitions, and quiet log streaming.
- Tempo & curves: press 75ms | micro 140ms | enter 180ms | max 300ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot) | Popover Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot) | State button Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump) | Error NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble) | Toast 3-layer depth-stacked Sonner cards (`scale 1 / 0.95 / 0.90` expanding cleanly on hover) | Accordion Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract: Route Instant `0ms` route & sidebar view swap (zero page-level transition latency) | Scroll Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset) | Data `0ms` instant sorting, search filtering, and dense row focus updates | Gesture Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS Mobile dashboard web/PWA: crisp <=240ms hairline fades + 0ms tab/log stream switches | Android Compose monochrome bottom sheet + 36dp smart scroll lock on build logs | MiniProgram WXSS crisp 160ms hairline state transitions + 0ms route/deployment status tab switches
- Signature primitives:
  1. Zero-Jump Deploy & Copy Button (state-button): Stack `idle / loading / success / error` inside one CSS Grid cell (`grid-area: 1 / 1`) with `140ms` exit / `180ms` enter and `>= 400ms` min loading guard.
  2. Directional Hover & Active Tab Pill (tabs-direction): Glide a subtle neutral pill or hairline underline between adjacent project tabs (`Overview / Deployments / Logs / Settings`) using `transform` (`180ms cubic-bezier(0.22, 1, 0.36, 1)`), while swapping tab content immediately (`0ms`).
  3. Stacked Notification Toasts (toast-stack): Stack up to `3` crisp Geist/Sonner-style notifications with front-to-back depth scaling (`1`, `0.95`, `0.90`), expanding cleanly on hover and dismissing smoothly via horizontal swipe.
- Do NOT animate:
  - Build log line re-renders or fighting upward scroll — respect reader scroll position immediately.
  - Tab content body transitions — keep tab panel swaps instant (`0ms`); animate only the indicator pill.
  - Search / environment-variable filtering — update rows at `0ms`.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Vercel MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Raycast</strong> — Sub-160ms command HUD velocity — instant keyboard focus, crisp directional panel push, and zero frame latency for power users. (<code>max 240ms</code> · click to copy AI prompt)</summary>

```text
Apply the Raycast MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Sub-160ms command HUD velocity — instant keyboard focus, crisp directional panel push, and zero frame latency for power users.
- Tempo & curves: press 65ms | micro 110ms | enter 150ms | max 240ms | enter cubic-bezier(0.16, 1, 0.3, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot) | Popover Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot) | State button Direct flat icon/label replacement (`100ms` crisp swap, no slide or blur) | Error NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble) | Toast Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`) | Accordion Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract: Route Instant `0ms` route & sidebar view swap (zero page-level transition latency) | Scroll Zero decorative scroll reveals — 100% native instant scrolling across dense UI | Data `0ms` instant sorting, search filtering, and dense row focus updates | Gesture Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS Raycast iOS Companion: 0ms keyboard search list filter + top-anchored command drawer | Android Tablet/Mobile quick launcher: 140ms directional panel push + 0ms key navigation | MiniProgram Desktop-first pattern: 16vh anchored launcher + 0ms arrow selection & query filtering
- Signature primitives:
  1. Ultra-Fast Command HUD (command-palette): Pin top anchor at `min(16vh, 110px)` so filtering down to 1 item never shifts the search input vertically.
  2. Bottom-Right `⌘K` Action Popover (anchor-popover): Anchor `transform-origin: bottom right` right above the Actions footer button, entering from `scale(0.97) translateY(6px)` in `150ms`.
  3. Compact Footer HUD Toast (toast-stack): Replace the footer status strip briefly (`150ms` fade + `4px` rise) with crisp confirmation (`Copied to Clipboard`, `Extension Installed`) without spawning tall floating banners over results.
- Do NOT animate:
  - Arrow-key selection highlight chasing down the list — MUST snap at `0ms` so holding `ArrowDown` stays razor-responsive.
  - Live query filtering or extension search list reflow — `0ms` instant updates only.
  - Elastic spring bounce or slow `> 240ms` modal reveals — breaks launcher velocity.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Raycast MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Airbnb</strong> — Warm hospitality choreography — fluid card-to-listing continuity, tactile filter sheets, and calm photography-first poise. (<code>max 400ms</code> · click to copy AI prompt)</summary>

```text
Apply the Airbnb MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Warm hospitality choreography — fluid card-to-listing continuity, tactile filter sheets, and calm photography-first poise.
- Tempo & curves: press 85ms | micro 160ms | enter 250ms | max 400ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1) (spring response 0.34s, damping 0.84, rubber-band c=0.55)
- Universal mechanics: Press Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound) | Popover Translucent spring pop (`scale(0.88)` + `backdrop-filter: blur(14px)` with elastic overshoot from trigger corner) | State button Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise) | Error Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring | Toast Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`) | Accordion Measured editorial `grid-template-rows` glide (`240ms quart-out`) + `inert`
- Macro & full-page motion contract: Route Continuous shared-element / framed Peek continuity (`300–340ms` scale + translate morph) | Scroll Once-only scroll narrative reveal (`translateY(16px)` + `opacity`, `<=45ms` stagger cap) | Data `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network | Gesture Velocity-projected multi-detent bottom/peek sheet (`pos + v * 140ms`) with `inert` scrim
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS Shared-element listing photo transition + spring-glass search filter sheet + optimistic wishlist pop | Android Compose SharedElement card hero + ModalBottomSheet guest/date picker with safe insets | MiniProgram Skyline hero photo zoom + WXS horizontal gallery pager + env(safe-area-inset-bottom) booking bar
- Signature primitives:
  1. Listing & Search Pill Continuity (shared-element): Transition compact top search pill into expanded Who/When/Where bar cleanly (`280–320ms`), keeping focus cleanly inside the chosen field.
  2. Map & Listing Detent Sheet (snap-sheet): Glide the listing drawer smoothly across map peek (`18%`), half (`55%`), and full (`92%`) stops with `1:1` drag tracking (`transition: none`) and velocity projection on release (`340ms` settle).
  3. Spring-Glass Date & Guest Popover (anchor-popover): Open calendar, filter, and guest menus from `scale(0.91) translateY(-6px)` aligned to the clicked trigger segment with `spring-glass` lightness (`250ms cubic-bezier(0.34, 1.32, 0.64, 1)`, static `backdrop-filter: blur(22px) saturate(190%)` over translucent warm/dark surface), restoring focus on `Escape`.
- Do NOT animate:
  - Calendar month typing or guest stepper rapid clicks — counts update immediately (`0ms`) without queuing animations.
  - Heavy card elevation jumps across dense search grids — keep resting cards grounded so photos stand out.
  - Blocking map pan/zoom while bottom sheet settles — keep map and sheet gestures cleanly interruptible.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Airbnb MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Spotify</strong> — Dark tactile media flow — 80ms play/like press detents, continuous Now Playing expand, and rhythmic zero-reflow equalizer bars. (<code>max 380ms</code> · click to copy AI prompt)</summary>

```text
Apply the Spotify MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Dark tactile media flow — 80ms play/like press detents, continuous Now Playing expand, and rhythmic zero-reflow equalizer bars.
- Tempo & curves: press 80ms | micro 150ms | enter 220ms | max 380ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound) | Popover Clean mechanical vertical drop (ZERO scale — critically damped `translateY(-10px -> 0)` sheet drop) | State button Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump) | Error NO shake — quiet color/opacity transition into calm inline retry state | Toast Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`) | Accordion Critically damped mechanical slide (`260ms cubic-bezier(0.32, 0.72, 0, 1)`) + `inert`
- Macro & full-page motion contract: Route Continuous shared-element / framed Peek continuity (`300–340ms` scale + translate morph) | Scroll Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset) | Data `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network | Gesture Hyperbolic boundary resistance (`c=0.55`: `(x*0.55*dim)/(dim+0.55*|x|)`) + `pointercancel` rollback
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS UIKit 80ms play/like press detent + interactive swipe-up Now Playing mini-bar -> fullscreen sheet | Android Compose BottomSheetScaffold mini-player expand + 60fps scaleY equalizer bars | MiniProgram WXSS compositor scaleY visualizer + 80ms touch-bar play detent + safe-area player bar
- Signature primitives:
  1. Tactile Play Button Reveal & Detent (play-button-detent): On album card hover (`@media (hover: hover)`), reveal the floating Play circle from `translate3d(0, 6px, 0)` + `opacity: 0` in `150ms ease-out`; scale cleanly to `1.04` on hover and `0.95` on press (`80ms`).
  2. Mini-Player to Now Playing Continuity (shared-element): Expand docked player into full artwork sheet in `320ms cubic-bezier(0.32, 0.72, 0, 1)` with interruptible drag-down dismissal on mobile.
  3. Zero-Reflow Playing Equalizer (voice-wave): Drive 3–5 miniature spectrum bars strictly with `transform: scaleY(var(--bar-h))` (`transform-origin: bottom`)—never mutate `height`.
- Do NOT animate:
  - Audio timeline & volume knob while dragging — MUST stay `1:1` instantaneous (`transition: none`) so scrubbing feels tight.
  - Playlist/album route switching — swap views immediately (`0ms`) without blocking transitions.
  - Mutating `height` per frame on spectrum bars — forces 60fps layout reflow; always use `transform: scaleY()`.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Spotify MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Notion</strong> — Quiet editorial workspace calm — 150–200ms stealth block controls, crisp toggle disclosures, and zero distraction while writing. (<code>max 300ms</code> · click to copy AI prompt)</summary>

```text
Apply the Notion MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Quiet editorial workspace calm — 150–200ms stealth block controls, crisp toggle disclosures, and zero distraction while writing.
- Tempo & curves: press 75ms | micro 150ms | enter 200ms | max 300ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Flat tonal surface press (gentle contrast darken, minimal/zero scale shift) | Popover Editorial ink dissolve (ZERO scale zoom — pure `opacity: 0->1` + `blur(3px->0)` + `translateY(-2px)`) | State button Direct flat icon/label replacement (`100ms` crisp swap, no slide or blur) | Error NO shake — quiet color/opacity transition into calm inline retry state | Toast Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`) | Accordion Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract: Route Instant `0ms` route & sidebar view swap (zero page-level transition latency) | Scroll Zero decorative scroll reveals — 100% native instant scrolling across dense UI | Data `0ms` instant sorting, search filtering, and dense row focus updates | Gesture Lifted card elevation + `0ms` crisp `2px` drop-line slot snapping
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS Native block keyboard toolbar + quiet ink-dissolve slash menu + smooth toggle disclosure | Android Compose calm 150ms block handle reveal + 2dp horizontal insertion guide on drag | MiniProgram WXSS writing calm: zero ambient clutter + 0ms page nav + grid-template-rows toggles
- Signature primitives:
  1. Toggle List & Callout Disclosure (accordion): Rotate triangle indicator `0deg -> 90deg` (`160ms ease-out`) and expand nested blocks via `grid-template-rows: 0fr -> 1fr` (`200ms`) with `inert` applied when collapsed.
  2. Ink-Dissolve Caret & Slash Popover (anchor-popover): Open `/` command menus and action dropdowns using Notion's zero-scale editorial ink dissolve (`opacity: 0 -> 1`, `translateY(-3px) -> 0`, `filter: blur(4px -> 0)` over `180–200ms`, `scale: 1`) anchored to the trigger or caret, flipping upward cleanly near the viewport bottom without playful bounce.
  3. Tactile Block Drag & Drop Indicator (drag-reorder): Lift dragged block preview slightly (`opacity: 0.85`, subtle elevation) while rendering an instant `2px` crisp drop-line guide between sibling blocks (`0ms` snap to insertion slot) so placement feels effortless and exact.
- Do NOT animate:
  - Typing, caret movement, or markdown auto-formatting — MUST stay `0ms` zero-latency.
  - Switching pages in the left sidebar — swap document canvas at `0ms` so navigating a wiki feels instant.
  - Database table sorting, filtering, or checkbox toggles — update immediately (`0ms`).
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Notion MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Figma</strong> — Instrument-grade spatial responsiveness — 100–180ms floating HUD popovers, warm-up tooltip groups, and zero-lag tool switching. (<code>max 280ms</code> · click to copy AI prompt)</summary>

```text
Apply the Figma MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: Instrument-grade spatial responsiveness — 100–180ms floating HUD popovers, warm-up tooltip groups, and zero-lag tool switching.
- Tempo & curves: press 65ms | micro 120ms | enter 170ms | max 280ms | enter cubic-bezier(0.16, 1, 0.3, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot) | Popover Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot) | State button Direct flat icon/label replacement (`100ms` crisp swap, no slide or blur) | Error NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble) | Toast Centered dark translucent HUD capsule (`scale(0.94) -> 1`, `160ms`, native mobile pattern) | Accordion Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract: Route Instant `0ms` route & sidebar view swap (zero page-level transition latency) | Scroll Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset) | Data `0ms` instant sorting, search filtering, and dense row focus updates | Gesture Lifted card elevation + `0ms` crisp `2px` drop-line slot snapping
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS Figma Mirror / iPad: 0ms tool select + touch-guarded toolbar popovers | Android Figma Mobile prototype viewer: instant frame swap + c=0.55 boundary scroll pan | MiniProgram Instrument canvas parity: 400ms->0ms tooltip warmup group + 0ms marquee & tool swap
- Signature primitives:
  1. Warm-Up Toolbar Tooltip Group (tooltip-group): Wait `400ms` before showing the first icon tooltip (e.g., `Frame F`), then keep a `300ms` warm-up window so sliding across sibling tools (`Text T`, `Comment C`) swaps labels instantaneously at `0ms` with shortcut hints intact.
  2. Trigger-Anchored Inspector Popover (anchor-popover): Anchor floating fill/stroke/variable pickers directly next to their swatch (`transform-origin` aligned to trigger edge), entering from `scale(0.96)` + `opacity: 0` in `170ms` and flipping cleanly away from viewport edges.
  3. Quick Actions Palette (command-palette): Top-anchored (`min(16vh, 110px)`) `⌘/` Quick Actions search entering in `160ms` with `0ms` prefix filtering and unconditional focus restoration on `Escape`.
- Do NOT animate:
  - Tool selection (`V/F/R/T`) or layer-tree click highlight — MUST switch in `0ms`.
  - Numeric scrubber dragging or color picker pointer tracking — `transition: none` for `1:1` precision.
  - Canvas pan/zoom inertia conflicting with DOM transitions — keep chrome strictly decoupled from canvas rendering.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Figma MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Shopify</strong> — High-conversion retail tactility — 180–280ms slide-out cart drawers, crisp SKU variant snaps, and tabular price updates. (<code>max 360ms</code> · click to copy AI prompt)</summary>

```text
Apply the Shopify MOTION.md physics language across this UI (preserve existing DESIGN.md visual tokens untouched):

- Kinetic character: High-conversion retail tactility — 180–280ms slide-out cart drawers, crisp SKU variant snaps, and tabular price updates.
- Tempo & curves: press 80ms | micro 150ms | enter 220ms | max 360ms | enter cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Universal mechanics: Press Subtle directional poise (`scale(0.97)` press + `2–3px` trailing chevron nudge on hover) | Popover 3D perspective card hinge unfold (`perspective(700px) rotateX(-9deg) translateY(-6px)` -> flat, `220ms`) | State button Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise) | Error Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring | Toast Right-edge horizontal slide-in (`translateX(18px) -> 0`, `220ms` quart-out) | Accordion Critically damped mechanical slide (`260ms cubic-bezier(0.32, 0.72, 0, 1)`) + `inert`
- Macro & full-page motion contract: Route Background canvas depth-scale regression (`scale(0.94–0.95)`) behind entering overlay/sheet | Scroll Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset) | Data `tabular-nums` single-digit vertical roll (`240–300ms`) with locked decimal/column alignment | Gesture Velocity-projected multi-detent bottom/peek sheet (`pos + v * 140ms`) with `inert` scrim
- Web <-> Mobile & Native parity: Scope :hover inside @media (hover: hover) on desktop; on mobile/MiniProgram use zero hover, >=44px hit areas, safe-area Bottom Sheets for multi-option selects, keyboard-safe non-occluded errors, and mandatory pointercancel rollback.
  * Native: iOS Shop App: crisp SKU tap swap (0ms block checkout) + slide cart sheet + tabular subtotal roll | Android Compose slide-over cart drawer + tabular-nums price updates + inline checkout errors | MiniProgram WeChat Retail MiniProgram: 0ms SKU switch + safe-area cart footer + scaleX loading bars
- Signature primitives:
  1. Zero-Jump Add-to-Cart Button (state-button): Stack `Add to Cart / Adding… / ✓ Added / Sold Out` inside `display: inline-grid` (`grid-area: 1 / 1`) so sticky buy bars never jump horizontally; enforce `400ms` minimum loading guard.
  2. Slide-Over Cart Drawer & Mobile SKU Sheet (bottom-sheet): Desktop cart slides in from `translate3d(100%, 0, 0) -> 0` (`300ms`); mobile SKU selector slides up from `translate3d(0, 100%, 0) -> 0` (`300ms`) with `env(safe-area-inset-bottom)` clearance and clean backdrop fade (`200ms`).
  3. Tabular Cart Subtotal Roll (number-flow): When shoppers increment quantity or apply a discount code, roll only changed digits smoothly (`240ms`) while keeping currency symbols and decimal alignment rock-steady.
- Do NOT animate:
  - Blocking the Checkout button while an Add-to-Cart animation plays — Checkout must always be immediately clickable.
  - Slow `> 400ms` full-page scroll-reveal delays on product grids — hides buyable merchandise and hurts conversion.
  - Double-tap hover traps on mobile product cards — always wrap hover-only Quick Add reveals inside `@media (hover: hover)`.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height); NO scale(0); 0ms typing/sorting/tab bodies; visible :focus-visible, inert on hidden panels, tabular-nums, and prefers-reduced-motion: reduce.

Source: awesome-motion-md · Shopify MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

## 8 Optional Domain Add-Ons

<details>
<summary><strong>Data Viz & Charts</strong> — Baseline-anchored chart growth, stroke-dashoffset path drawing, tabular-nums continuity, and zero-reflow live metric pulses. (<code>core</code> · <code>max 420ms</code>)</summary>

```text
Upgrade this component's motion architecture using the "Data Viz & Charts" domain specification (preserve my existing DESIGN.md colors and typography — do NOT copy generic unrelated control defaults):

- Usage tier: Core tier (safe for daily production workflows and high-frequency UI)
- Domain feel: Baseline-anchored chart growth, stroke-dashoffset path drawing, tabular-nums continuity, and zero-reflow live metric pulses.
- Tempo ladder: press 70ms | micro 140ms | enter 240ms | panel 360ms | hard max 420ms
- Curves: enter cubic-bezier(0.16, 1, 0.3, 1) | move cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Reference products: stripe, vercel, lark, perplexity
- Web vs. Mobile & Native parity:
  * Web vs. Mobile trade-offs: scope :hover in @media (hover: hover) on desktop; cut hover tooltips & inline multi-level dropdowns on mobile in favor of safe-area Bottom Sheets, keyboard-docked accessory/top error bars, >=44px hit boxes & pointercancel rollback
  * iOS: Swift Charts animated .interpolationMethod / strokeEnd (<=380ms) + .numericText() tabular transitions
  * Android: Compose Canvas drawPath / animateFloatAsState(<=360ms) + monospace tabular Style
  * MiniProgram: Canvas 2D / ECharts compositor scaleY bars + 0ms sort/filter + crisp color tint updates
- Enumerated component & flow coverage (13 contracts): Bar Chart (Vertical/Horizontal) · Sparkline / Area Trendline · KPI Progress Ring / Gauge · Pie / Donut / Stacked Segment · Multi-Series Toggle & Axis Rescale · Scatter / Bubble Zoom & Pan · Live Ticker / Table Cell · Dense Data Table Sort / Filter · Expandable Table Detail Row · Table Column Resize & Sticky Shadow · Bulk Selection Floating Action Bar · Crosshair & Chart Tooltip · Chart / Table Skeleton Settle
- Domain primitives:
  1. Baseline-Anchored Bar Growth (bar-grow): Anchor bars at `transform-origin: center bottom` and drive elevation exclusively with `transform: scaleY(var(--bar-ratio))` over `320ms cubic-bezier(0.16, 1, 0.3, 1)` — never animating CSS `height`.
  2. Sparkline & Area Path Draw (sparkline-draw): Animate SVG trendlines via `stroke-dasharray` + `stroke-dashoffset` over `420ms cubic-bezier(0.16, 1, 0.3, 1)` on initial reveal, fading companion area fills in cleanly over `240ms`.
  3. KPI Progress Ring (progress-ring): Sweep circular gauge arcs using `stroke-dashoffset` over `360ms cubic-bezier(0.22, 1, 0.36, 1)` while ticking the centered `tabular-nums` metric in lockstep.
  4. Semantic Live Cell Flash (cell-flash): Highlight live ticker or collaborative table updates with a restrained `320ms` semantic tint wash (`emerald` positive / `crimson` negative tint fading to transparent) while keeping row height and cell width fixed.
  5. Tabular Number Flow (number-flow): Roll only changed digits vertically inside fixed-width cells (`240ms cubic-bezier(0.22, 1, 0.36, 1)`) while currency symbols, decimals, and trailing units stay locked in place.
- Do NOT animate:
  - Table sorting, filtering, or pagination — rows MUST snap into their updated order at `0ms`; multi-row FLIP shuffling disorients analysts comparing adjacent values.
  - Continuous idle pulsing or bobbing on settled charts — telemetry surfaces remain completely still until real data or user input arrives.
  - Hover tooltip trailing latency — data inspection tooltips MUST track the pointer or focused bar without >60ms spring lag or `scale(0)` zooms.
  - CSS `height` / `width` layout transitions on bars or sparkline wrappers — strictly forbidden due to frame drops across dashboards.
- Engineering floor: compositor-only (transform / opacity / stroke-dashoffset / grid-template-rows; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; tabular-nums on numbers; min-w-0 + truncate on flex/grid text.

Source: awesome-motion-md · Data Viz & Charts Pattern MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Forms & Validation</strong> — Complete 27-contract Web + Mobile form standard — async validation, tag chips, conditional flows, dirty bars, plus 6 mobile-native benchmarks (iOS stretch switch, keyboard dock, Stripe accordion, morphing stepper, 3-level cascader, Airbnb focus cards). (<code>core</code> · <code>max 380ms</code>)</summary>

```text
Upgrade this component's motion architecture using the "Forms & Validation" domain specification (preserve my existing DESIGN.md colors and typography — do NOT copy generic unrelated control defaults):

- Usage tier: Core tier (safe for daily production workflows and high-frequency UI)
- Domain feel: Complete 27-contract Web + Mobile form standard — async validation, tag chips, conditional flows, dirty bars, plus 6 mobile-native benchmarks (iOS stretch switch, keyboard dock, Stripe accordion, morphing stepper, 3-level cascader, Airbnb focus cards).
- Tempo ladder: press 70ms | micro 140ms | enter 200ms | panel 280ms | hard max 380ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.25, 1, 0.5, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Reference products: stripe, linear, apple, shopify
- Web vs. Mobile & Native parity:
  * Web vs. Mobile trade-offs: scope :hover in @media (hover: hover) on desktop; cut hover tooltips & inline multi-level dropdowns on mobile in favor of safe-area Bottom Sheets, keyboard-docked accessory/top error bars, >=44px hit boxes & pointercancel rollback
  * iOS: SwiftUI FocusState + .animation(.easeOut(0.18)) inline error + UITextContentType.oneTimeCode
  * Android: Compose AnimatedVisibility(expandVertically 180ms) inline errors + OutlinedTextField ring
  * MiniProgram: WXSS grid-template-rows errors + >=16px input font + env(safe-area-inset-bottom) submit dock
- Enumerated component & flow coverage (27 contracts): Text Input / Textarea · Floating Label · Async Field Validation · Switch / Checkbox / Radio · Indeterminate Checkbox (Tri-State) · Select & Searchable Combobox · Multi-Select & Tag Chips Input · Date / DateRange / Time Picker · Cascader / Region Drill-Down · Auto-Grow Textarea, Counter & Password Peek · Slider, Dual Range & Rating Stars · Multi-File Upload Queue & Thumbnails · OTP / Passcode Row · Inline Validation Error · Scroll-to-First-Error & Error Summary · Conditional Fields Block · Dynamic Form Array (Add / Remove Row) · Multi-Step Form Wizard · Dirty State / Unsaved Changes Bar & Autosave · Mobile Virtual Keyboard & Sticky Submit · Submit State Button & Form Skeleton · iOS Stretch Switch & Grouped Row · Keyboard-Docked Accessory & Top Error · Adaptive Payment / Method Accordion · Morphing Cart Stepper (`+ -> - 1 +`) · Half-Screen 3-Level Region Cascader · Collapsible Focus-Card Form (`Where/When/Who`)
- Domain primitives:
  1. 6-Digit OTP Entry & Passcode Shake (otp-entry-shake): Keep individual `1ch` monospace OTP cells locked at equal widths (`tabular-nums`) with a subtle `120ms` border-focus highlight and valid-entry tint stagger (`<= 30ms` per digit).
  2. Zero-Jump Inline Error Grid (inline-error-grid): Wrap validation error rows in CSS Grid (`grid-template-rows: 0fr` -> `1fr` over `180ms cubic-bezier(0.22, 1, 0.36, 1)`) with `overflow: hidden` inner track and native `inert` while collapsed.
  3. Compositor Strength Meter (strength-meter-bar): Drive fill progress strictly with `transform: scaleX(var(--strength))` (`transform-origin: left center`) over `240ms` paired with crisp semantic color steps (`weak -> fair -> strong`).
  4. Zero-Width-Jump Submit Button (zero-jump-submit): Stack `idle`, `loading`, `success`, and `retry` slots inside CSS `grid-area: 1 / 1` so horizontal button bounds never change by even `1px` between states.
  5. Focus Ring Detent (focus-ring-detent): Instant `0ms` focus ring visibility on keyboard navigation paired with clean `70ms` tactile press compression (`scale(0.985)`) on submit/toggle buttons.
- Do NOT animate:
  - Keystroke characters or caret movement — typing latency must be `0ms`.
  - Shaking entire page forms or checkout panels on a single field error — localize feedback to the specific input or OTP row.
  - Layout `height` / `margin` transitions for error banners — always use `grid-template-rows: 0fr -> 1fr` or fixed reserved hint slots.
  - Native `disabled` during async submission — drops focus unexpectedly; use `aria-disabled="true"` + `aria-busy="true"` instead.
- Engineering floor: compositor-only (transform / opacity / stroke-dashoffset / grid-template-rows; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; tabular-nums on numbers; min-w-0 + truncate on flex/grid text.

Source: awesome-motion-md · Forms & Validation Pattern MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Controls & Feedback</strong> — Tactile press physics spectrum, trigger-anchored popovers, depth-stacked toasts, warm-up tooltip groups, and graded error cues. (<code>core</code> · <code>max 360ms</code>)</summary>

```text
Upgrade this component's motion architecture using the "Controls & Feedback" domain specification (preserve my existing DESIGN.md colors and typography — do NOT copy generic unrelated control defaults):

- Usage tier: Core tier (safe for daily production workflows and high-frequency UI)
- Domain feel: Tactile press physics spectrum, trigger-anchored popovers, depth-stacked toasts, warm-up tooltip groups, and graded error cues.
- Tempo ladder: press 75ms | micro 130ms | enter 180ms | panel 260ms | hard max 360ms
- Curves: enter cubic-bezier(0.16, 1, 0.3, 1) | move cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Reference products: linear, duolingo, apple, stripe, figma
- Web vs. Mobile & Native parity:
  * Web vs. Mobile trade-offs: scope :hover in @media (hover: hover) on desktop; cut hover tooltips & inline multi-level dropdowns on mobile in favor of safe-area Bottom Sheets, keyboard-docked accessory/top error bars, >=44px hit boxes & pointercancel rollback
  * iOS: UIKit button scale(0.95) detent + SwiftUI Menu corner spring + Top toast pill
  * Android: Compose indication scale/ripple + DropdownMenu corner expand + Snackbar host
  * MiniProgram: WXSS :active button feedback + centered translucent Toast HUD + zero sticky hover
- Enumerated component & flow coverage (13 contracts): Primary / Secondary Button · Split Button & Dropdown Trigger · Zero-Jump State Button · Copy-to-Clipboard Icon Morph · Destructive Confirm / Hold-to-Confirm · Popover / Dropdown Menu · Context Menu (Right-Click / Long-Press) · Toolbar Tooltip Group · Stacked Toast (Sonner) · Inline Alert Banner · Notification Badge / Counter Dot · Progress Bar (Determinate / Indeterminate) · Floating Action Button (FAB) Speed-Dial
- Domain primitives:
  1. Tactile Press Spectrum (tactile-press-spectrum): Calibrate `:active` physics to product personality: `flat-detent` (`70ms`, productivity), `3d-key-sink` (`75ms` collapsing `4px` bottom lip, consumer/gamified), or `squishy-spring` (`90ms`, expressive native).
  2. Trigger-Anchored Popover (anchor-popover): Pin `transform-origin` directly to the invoking corner (`top right`, `bottom left`, etc.) and scale from `0.88–0.98` + subtle `2–4px` Y offset (`150–200ms`).
  3. 3-Layer Stacked Toasts (toast-stack): Stack up to 3 notifications with decreasing scale (`1.0`, `0.95`, `0.90`) and `8px` vertical offset; smoothly fan out on `@media (hover: hover)` pointer entry.
  4. Warm-Up Tooltip Group (tooltip-warmup-group): Guard toolbar tooltips behind an initial `400ms` dwell timer so fast pointer passes stay clutter-free; once warm, keep a `300ms` cooldown window where sibling buttons show tooltips at `0ms` lag.
  5. Error Feedback Gradient (error-gradient): Match error expression strictly to user context: silent `border-flash` (`180ms`) for high-focus enterprise dashboards, `micro-nudge` (`±3px`) for balanced SaaS, and `playful-tilt-shake` (`±7px`) only for forgiving consumer flows.
- Do NOT animate:
  - `scale(0)` or centered popups that detach a dropdown menu from its button.
  - Unscoped `:hover` transitions outside `@media (hover: hover)`.
  - `transition: all` or width/height animations on stateful buttons.
  - Stacked toast flooding (> 3 cards) that obscures primary workspace actions.
- Engineering floor: compositor-only (transform / opacity / stroke-dashoffset / grid-template-rows; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; tabular-nums on numbers; min-w-0 + truncate on flex/grid text.

Source: awesome-motion-md · Controls & Feedback Pattern MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Layout & Transitions</strong> — Background Peek depth scaling, grid-template-rows fluid-height trays, directional tab pills, and top-anchored command palettes. (<code>core</code> · <code>max 400ms</code>)</summary>

```text
Upgrade this component's motion architecture using the "Layout & Transitions" domain specification (preserve my existing DESIGN.md colors and typography — do NOT copy generic unrelated control defaults):

- Usage tier: Core tier (safe for daily production workflows and high-frequency UI)
- Domain feel: Background Peek depth scaling, grid-template-rows fluid-height trays, directional tab pills, and top-anchored command palettes.
- Tempo ladder: press 80ms | micro 150ms | enter 240ms | panel 340ms | hard max 400ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.32, 0.72, 0, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Reference products: family, arc, things, xiaohongshu, notion
- Web vs. Mobile & Native parity:
  * Web vs. Mobile trade-offs: scope :hover in @media (hover: hover) on desktop; cut hover tooltips & inline multi-level dropdowns on mobile in favor of safe-area Bottom Sheets, keyboard-docked accessory/top error bars, >=44px hit boxes & pointercancel rollback
  * iOS: SwiftUI MatchedGeometryEffect + NavigationStack push + Fluid sheet detents
  * Android: Compose AnimatedContent + SharedTransitionLayout + Predictive back scale
  * MiniProgram: WXSS grid-template-rows fluid trays + 2px DnD drop lines + Skyline shared hero
- Enumerated component & flow coverage (12 contracts): Peek Modal / Dialog · Stacked / Nested Dialogs · Slide-Over Inspector Drawer · Collapsible Sidebar & Split Resizer · Fluid-Height Step Tray · Segmented Tabs · Breadcrumb / Sub-Route Drill-Down · Command Palette (`⌘K`) · Filterable Grid / Masonry Reflow · Shared Media Lightbox Zoom · Drag-and-Drop Reorder · Marquee Box & Handles
- Domain primitives:
  1. Background Peek Depth Scale (peek-depth-scale): On opening a framed preview or sheet, regress the background canvas smoothly to `transform: scale(0.95)` + subtle dimming (`280ms cubic-bezier(0.22, 1, 0.36, 1)`) while setting `inert` on the scaled background.
  2. Fluid-Height Multi-Step Tray (fluid-height-tray): Stack step views inside `grid-template-rows: 0fr -> 1fr` wrappers (`320ms cubic-bezier(0.32, 0.72, 0, 1)`) toggling native `inert` on inactive steps so height adapts effortlessly between short confirmations and detailed review rows.
  3. Directional Tab Indicator (sliding-tab-pill): Slide the active pill indicator via `transform: translateX(...)` over `200ms` while swapping tab body panels cleanly at `0ms` so fast tab clicking feels instant.
  4. Top-Anchored Command Palette (command-palette-anchor): Pin the command modal vertically via `padding-top: min(16vh, 120px)` so filtering down to zero results never makes the search input hop down the screen.
  5. Continuous Card Unfold (shared-card-expand): Preserve spatial anchor continuity when expanding inline task cards or preview thumbnails (`scale(0.96) -> 1`, never `scale(0)`).
- Do NOT animate:
  - CSS `height`, `max-height`, or `margin` during accordion, tray, or drawer transitions.
  - 300ms+ fade delays on high-frequency workspace tab panels — swap body panels immediately at `0ms`.
  - Center-vertical alignment (`justify-content: center`) on filterable Command Palettes — causes jarring vertical bounce while typing queries.
  - Animating obscured background inputs without `inert` — traps keyboard users inside dimmed background controls.
- Engineering floor: compositor-only (transform / opacity / stroke-dashoffset / grid-template-rows; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; tabular-nums on numbers; min-w-0 + truncate on flex/grid text.

Source: awesome-motion-md · Layout & Transitions Pattern MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Scroll & Editorial</strong> — Once-only viewport chapter reveals with <=45ms stagger caps, 1:1 scrubbed reading progress, and calm sticky header elevation. (<code>core</code> · <code>max 440ms</code>)</summary>

```text
Upgrade this component's motion architecture using the "Scroll & Editorial" domain specification (preserve my existing DESIGN.md colors and typography — do NOT copy generic unrelated control defaults):

- Usage tier: Core tier (safe for daily production workflows and high-frequency UI)
- Domain feel: Once-only viewport chapter reveals with <=45ms stagger caps, 1:1 scrubbed reading progress, and calm sticky header elevation.
- Tempo ladder: press 80ms | micro 160ms | enter 260ms | panel 380ms | hard max 440ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.16, 1, 0.3, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Reference products: framer, apple, stripe, tiktok
- Web vs. Mobile & Native parity:
  * Web vs. Mobile trade-offs: scope :hover in @media (hover: hover) on desktop; cut hover tooltips & inline multi-level dropdowns on mobile in favor of safe-area Bottom Sheets, keyboard-docked accessory/top error bars, >=44px hit boxes & pointercancel rollback
  * iOS: UIScrollView passive delegate progress + ScrollTransition vertical opacity/offset
  * Android: Compose LazyColumn scroll state 1:1 graphicsLayer progress + once-only reveal
  * MiniProgram: WXSS IntersectionObserver once-only reveals (<=45ms stagger) + native momentum scroll
- Enumerated component & flow coverage (10 contracts): Reading Progress Bar · Editorial Section Chapter · Sticky Header & Scroll Fade · Hero Headline Phrases · Horizontal Snap Carousel / Strip · TOC ScrollSpy Active Pill · Back-to-Top Floating Button · Sticky Split-Panel Chapter Swap · Infinite Scroll / Load-More Sentinel · Bounded Parallax Depth Layer
- Domain primitives:
  1. 1:1 Scroll Progress & Scrub (scroll-progress-bar): Bind top reading bars (`transform: scaleX(var(--progress))`, `transform-origin: left center`) and subtle hero parallax offsets directly inside passive scroll listeners or CSS scroll-driven timelines with zero eased lag on discrete scrub steps.
  2. Once-Only Chapter Reveal (once-only-reveal): Transition entering chapters softly via `translateY(16px) -> 0` + `opacity: 0 -> 1` over `280ms cubic-bezier(0.16, 1, 0.3, 1)` with `<= 45ms` sibling stagger; disconnect observer after first trigger so scrolling back never replays.
  3. Sticky Header Elevation & Edge Fade (sticky-header-elevation): Fade sticky header bottom hairlines cleanly past `8px` scroll offset (`160ms`), and mask overflowing horizontal carousels at edges so items dissolve cleanly into margins.
  4. Restrained Hero Choreography (hero-word-choreography): Stagger Hero headline chunks (`<= 3` phrase steps, `<= 45ms` stagger) on mount so first-fold copy reads crisply inside `<= 440ms` without letter-by-letter waiting.
- Do NOT animate:
  - Intercepting wheel / touch scroll velocity (scroll hijacking) on editorial pages.
  - Re-hiding chapters on scroll-up (`once: false`) — feels erratic when readers revisit an earlier section.
  - Long stagger chains (`> 45ms` per item or `> 300ms` total wait) across grids or pricing tiers.
  - Decorative scroll reveals inside SaaS productivity dashboards or forms — keep workspace apps instant.
- Engineering floor: compositor-only (transform / opacity / stroke-dashoffset / grid-template-rows; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; tabular-nums on numbers; min-w-0 + truncate on flex/grid text.

Source: awesome-motion-md · Scroll & Editorial Pattern MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Gestures & Mobile</strong> — Hyperbolic c=0.55 rubber-band overscroll, 1:1 swipe row actions, velocity-projected snap sheets, and pointercancel safety. (<code>core</code> · <code>max 420ms</code>)</summary>

```text
Upgrade this component's motion architecture using the "Gestures & Mobile" domain specification (preserve my existing DESIGN.md colors and typography — do NOT copy generic unrelated control defaults):

- Usage tier: Core tier (safe for daily production workflows and high-frequency UI)
- Domain feel: Hyperbolic c=0.55 rubber-band overscroll, 1:1 swipe row actions, velocity-projected snap sheets, and pointercancel safety.
- Tempo ladder: press 85ms | micro 160ms | enter 260ms | panel 360ms | hard max 420ms
- Curves: enter cubic-bezier(0.32, 0.72, 0, 1) | move cubic-bezier(0.34, 1.22, 0.64, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Reference products: apple, wechat, telegram, airbnb, tiktok
- Web vs. Mobile & Native parity:
  * Web vs. Mobile trade-offs: scope :hover in @media (hover: hover) on desktop; cut hover tooltips & inline multi-level dropdowns on mobile in favor of safe-area Bottom Sheets, keyboard-docked accessory/top error bars, >=44px hit boxes & pointercancel rollback
  * iOS: UIScrollView rubber-band c=0.55 + UISheetPresentationController velocity projection
  * Android: Compose AnchoredDraggable + ModalBottomSheet + NestedScroll edge overscroll
  * MiniProgram: WXS / Skyline worklet 1:1 drag (0 touchmove setData) + env(safe-area-inset-bottom)
- Enumerated component & flow coverage (10 contracts): Rubber-Band Overscroll · Swipe-to-Reveal / Delete Row · Damped Pull-to-Refresh · Snap Bottom ActionSheet · Bottom Tab Bar Tap · Long-Press Preview & Context Menu · Pinch-to-Zoom & Double-Tap Media · Interactive Edge-Back Swipe · Floating Draggable Bubble / PiP · Mobile Virtual Keyboard & Bottom Dock
- Domain primitives:
  1. Hyperbolic Rubber-Band (rubber-band-c055): Track pointer `1:1` inside valid drag bounds; past edges, attenuate displacement `x` over dimension `dim` via `offset = (x * 0.55 * dim) / (dim + 0.55 * Math.abs(x))` and spring back smoothly on release or `pointercancel`.
  2. Swipe-to-Reveal / Delete Row (swipe-row-action): Apply `touch-action: pan-y` on horizontal swipe rows so vertical list scrolling never locks up; commit reveal past `28%` drag distance or high horizontal flick velocity (`>= 0.45px/ms`).
  3. Damped Pull-to-Refresh (pull-to-refresh-damp): Grow pull progress along a damped curve (`max ~76px`) rotating indicator cleanly with drag progress (`0 -> 1`), locking cleanly at trigger detent (`~48px`) during async refresh before easing back to `0`.
  4. Velocity-Projected Snap Sheet (snap-bottom-sheet): Project release position (`projected = pos + velocity * 140ms`) across detent stops (`peek`, `half`, `dismiss`) so quick flicks close or expand effortlessly before crossing midpoint lines; guard bottom inset with `env(safe-area-inset-bottom)`.
  5. Safe Area & MiniProgram Discipline (safe-area-discipline): Drive frame-by-frame drag coordinates via CSS custom properties (`el.style.setProperty('--drag-x', ...)`), WXS, or Skyline worklets — committing application state ONLY once on `pointerup`/`touchend`/`pointercancel`.
- Do NOT animate:
  - Missing `pointercancel` rollback handlers — interrupted touches (incoming calls, system swipes) strand elements mid-drag.
  - `setData` / `setState` inside `touchmove` / `pointermove` — triggers React/MiniProgram bridge congestion and dropped frames.
  - Linear or unbounded overscroll (`x * 0.5`) — lacks tactile boundary tension and snaps awkwardly at limits.
  - Sub-44px hit boxes or unguarded `:hover` highlights on mobile web/hybrid views.
- Engineering floor: compositor-only (transform / opacity / stroke-dashoffset / grid-template-rows; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; tabular-nums on numbers; min-w-0 + truncate on flex/grid text.

Source: awesome-motion-md · Gestures & Mobile Pattern MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>AI & Multimodal</strong> — 220ms ink-soft streaming with 36px scroll-lock respect, auto-collapsing thinking blocks, 3-state voice orb, and blur-to-sharp emergence. (<code>core</code> · <code>max 380ms</code>)</summary>

```text
Upgrade this component's motion architecture using the "AI & Multimodal" domain specification (preserve my existing DESIGN.md colors and typography — do NOT copy generic unrelated control defaults):

- Usage tier: Core tier (safe for daily production workflows and high-frequency UI)
- Domain feel: 220ms ink-soft streaming with 36px scroll-lock respect, auto-collapsing thinking blocks, 3-state voice orb, and blur-to-sharp emergence.
- Tempo ladder: press 75ms | micro 140ms | enter 220ms | panel 320ms | hard max 380ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.25, 1, 0.5, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Reference products: claude, chatgpt, cursor, perplexity, v0
- Web vs. Mobile & Native parity:
  * Web vs. Mobile trade-offs: scope :hover in @media (hover: hover) on desktop; cut hover tooltips & inline multi-level dropdowns on mobile in favor of safe-area Bottom Sheets, keyboard-docked accessory/top error bars, >=44px hit boxes & pointercancel rollback
  * iOS: SwiftUI smooth chunk opacity + ScrollViewReader respect user upward drag >36pt
  * Android: Compose LazyColumn userScrollEnabled smart follow + animated Voice Orb scale
  * MiniProgram: WXSS 220ms appended span fade + scroll-view smart lock + bottom composer safe-area
- Enumerated component & flow coverage (10 contracts): Token / Prose Stream · Multi-Modal Prompt Composer · Thinking Accordion · Tool-Call / Agent Execution Timeline · Compositor Voice Orb · Streaming Artifact / Split Canvas · Inline Citation Hover Preview · Regenerate / Branch Version Switch · Inline Code Diff & UI Emerge · Progressive Image / Media Generation
- Domain primitives:
  1. Ink-Soft Stream + 36px Smart Scroll Lock (ink-stream-36px-lock): Append each streamed chunk as an immutable inline node fading cleanly over `220ms` (`opacity: 0.25 -> 1`, optional `blur(2px -> 0)`). Check `scrollHeight - (scrollTop + clientHeight) <= 36`; if user scrolls up beyond `36px`, unlock immediately and render a quiet jump pill.
  2. 3-State Compositor Voice Orb (voice-orb-states): Morph smoothly across `Listening` (steady calm scale detent), `Thinking` (tight concentric orbital shift), and `Speaking` (audio-driven compositor scale pulse) while keeping surrounding chat controls rock steady.
  3. Auto-Collapsing Thinking Block (thinking-auto-collapse): Wrap extended reasoning notes in `grid-template-rows: 0fr -> 1fr` (`inert` when folded) and auto-collapse smoothly (`260ms`) once the answer stream starts unless explicitly pinned open by the user.
  4. Blur-to-Sharp Generative UI Emergence (blur-to-sharp-emerge): Materialize generated UI blocks softly (`blur(6px) -> 0` + `scale(0.97) -> 1` + `opacity` over `280ms`), keeping Preview/Code mode switches strictly `0ms`.
  5. Zero-Shift Inline Code Diff Flash (inline-diff-flash): Show ghost code inline at `0ms` latency; on accept (`⌘Y`) or reject (`⌘N`), flash the changed code lines briefly (`260ms` semantic green/crimson wash fading cleanly) with zero font size or indent shift.
- Do NOT animate:
  - Re-writing parent container HTML per streamed token — breaks text selection and jitters reading flow.
  - Auto-scrolling to bottom when the reader scrolled up (`> 36px` tolerance) — always respect manual scroll control.
  - Cliché purple-blue `blur-3xl` glow blobs or bouncing AI sparkle icons cluttering chat canvases.
  - Latency on IDE inline code completions or Stop Generating buttons — keep controls `0ms` responsive.
- Engineering floor: compositor-only (transform / opacity / stroke-dashoffset / grid-template-rows; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; tabular-nums on numbers; min-w-0 + truncate on flex/grid text.

Source: awesome-motion-md · AI & Multimodal Pattern MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>3D Spatial & Glass</strong> — Showcase-only 3D perspective tilt, pointer-coupled metallic sheen, backface-hidden flips, and Liquid Glass refraction. (<code>showcase</code> · <code>max 440ms</code>)</summary>

```text
Upgrade this component's motion architecture using the "3D Spatial & Glass" domain specification (preserve my existing DESIGN.md colors and typography — do NOT copy generic unrelated control defaults):

- Usage tier: Showcase tier (strictly for Hero cards, promo artifacts & landing focal moments — NEVER apply to dense tables, forms, or daily CRUD flows)
- Domain feel: Showcase-only 3D perspective tilt, pointer-coupled metallic sheen, backface-hidden flips, and Liquid Glass refraction.
- Tempo ladder: press 90ms | micro 180ms | enter 280ms | panel 380ms | hard max 440ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.16, 1, 0.3, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Reference products: apple, framer, arc, stripe
- Web vs. Mobile & Native parity:
  * Web vs. Mobile trade-offs: scope :hover in @media (hover: hover) on desktop; cut hover tooltips & inline multi-level dropdowns on mobile in favor of safe-area Bottom Sheets, keyboard-docked accessory/top error bars, >=44px hit boxes & pointercancel rollback
  * iOS: SwiftUI .rotation3DEffect (<=10deg) + .glassEffect() Material (Hero Showcase only)
  * Android: Compose graphicsLayer(cameraDistance, rotationX/Y <=10f) + RenderEffect blur
  * MiniProgram: Low-overhead frosted glass card; auto-disable 3D tilt on low-tier WebViews
- Enumerated component & flow coverage (9 contracts): Pointer 3D Tilt Card · Perspective Layered Hero Stack · Metallic Specular Sheen · Mechanical 3D Card Flip · Liquid Glass Refraction · Bounded Magnetic Hero CTA · Scroll-Coupled 3D Product Stage · Interactive Glass Lens / Spotlight · Ambient Specular Border Trace
- Domain primitives:
  1. Damped 3D Pointer Tilt Card (pointer-3d-tilt-card): Apply `transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry))` clamped strictly to `[-10deg, +10deg]` on desktop pointer hover; smoothly ease back to `0deg` over `320ms` on `pointerleave`.
  2. Pointer-Coupled Metallic Sheen (holo-sheen-layer): Update CSS variables `--mx` and `--my` (`0%–100%`) to position a crisp low-opacity (`<= 0.22`) specular sheen overlay inside `@media (hover: hover)`, using warm neutral/titanium/gold highlights rather than neon rainbow clutter.
  3. Mechanical Double-Sided Card Flip (mechanical-flip-card): Pair `transform-style: preserve-3d` with `backface-visibility: hidden` on front and back planes rotating `0deg -> 180deg` over `420ms cubic-bezier(0.22, 1, 0.36, 1)`, managing interactive accessibility via `inert` on the hidden face.
  4. Liquid Glass Optical Refraction (liquid-glass-refraction): Combine translucent fill, `backdrop-filter: blur(18px) saturate(180%)`, subtle inset specular top edge (`rgba(255,255,255,0.45)`), and saturated background swatch tiles underneath so refraction depth reads cleanly across both light and dark polarity.
- Do NOT animate:
  - Applying 3D tilt or frosted blur across repetitive table rows, form fields, or scrollable news feeds — strictly Showcase artifacts only.
  - Unclamped perspective angles (`> ±12deg`) or continuous idle 3D spinning when user pointer is idle.
  - Leaving 3D transforms active under `prefers-reduced-motion: reduce` — all 3D perspective MUST flatten immediately (`transform: none`) for motion-sensitive users.
  - Cliché `#6366f1 -> #3b82f6` gradients or `blur-3xl` glow blobs masquerading as optical depth.
- Engineering floor: compositor-only (transform / opacity / stroke-dashoffset / grid-template-rows; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; tabular-nums on numbers; min-w-0 + truncate on flex/grid text.

Source: awesome-motion-md · 3D Spatial & Glass Pattern MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>
