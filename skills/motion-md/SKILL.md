---
name: motion-md
description: Apply the open MOTION.md v2.0 universal motion contract (5 Universal Laws) and 25 iconic brand feels to any Web, Mobile H5, iOS, Android, or MiniProgram UI while keeping the existing DESIGN.md visual identity untouched. Activate when building, styling, or polishing interactive frontend UI, forms, overlays, navigation, charts, or gestures.
---

# MOTION.md — Universal Motion Language for Any UI

> **`DESIGN.md` defines how it looks. `MOTION.md` defines how it feels.**

Use this skill whenever building or polishing interactive UI so generated interfaces stop shipping generic AI animation slop (`transition: all`, `scale(0)` popups, width-jumping submit buttons, sticky mobile hover states, or scroll-fighting feeds).

## Core Principle

1. **Preserve visual identity**: Never override the project's colors, typography, spacing, border radius, or layout (`DESIGN.md`). Govern **only** timing, easing, continuity, platform adaptation, and restraint.
2. **Project file first**: If the repository already has a `MOTION.md` at its root, follow that file's exact `tempo`, `easing`, `scale`, `mechanics`, and `Do NOT Animate` rules.
3. **Default to the 5 Universal Laws** when no project `MOTION.md` exists (or when the user asks for a brand feel like `Linear`, `Apple`, `Stripe`, `Duolingo`, `Claude`, `WeChat`, etc., load the matching preset from `motion-md/<id>/MOTION.md` in `Wangjian-damon/awesome-motion-md`).

## The 5 Universal Laws

### 1. Tempo Ladder (Exit Faster Than Enter)
- **0ms (never animate)**: typing, text selection, table sorting, tab/filter switching, keyboard arrow focus, instant search.
- **65–90ms**: tactile press detent (`scale(0.975–0.985)`).
- **120–160ms**: micro state swaps (checkbox, switch thumb, border/focus color, hover).
- **160–240ms**: popovers, tooltips, dialogs, inline disclosures.
- **240–380ms**: drawers, sheets, modal transitions, baseline chart growth. Hard ceiling: **<= 450ms**.
- **Rule**: Exit transitions are always ~25% faster than enter transitions. Default deceleration curve: `cubic-bezier(0.22, 1, 0.36, 1)`.

### 2. Compositor Physics & Continuity
- Animate **only** GPU-composited properties (`transform`, `opacity`, `clip-path`) plus `grid-template-rows` (`0fr -> 1fr`) for height disclosures.
- Never animate `width`, `height`, `top`, `left`, `margin`, or `padding`.
- Popovers, menus, and tooltips must open from their **trigger corner** (`transform-origin` matching placement) starting at **`scale(0.94–0.98)`** — never from `scale(0)` or screen center.
- All stateful buttons (idle -> loading -> success/error) must be **width-locked** (e.g., overlapping CSS Grid slots `grid-area: 1 / 1`) so siblings never jump horizontally.
- Live numbers, KPIs, prices, and counters must use `font-variant-numeric: tabular-nums`.
- Expandable sections and inline form errors must expand via `grid-template-rows: 0fr -> 1fr` with native `inert` when collapsed so hidden focusables stay unreachable.

### 3. Web, Mobile & Native Parity
- **Web Desktop**: Guard all hover rules inside `@media (hover: hover) and (pointer: fine)`; provide `:focus-visible` keyboard rings; anchor menus to trigger corners.
- **Mobile H5 / Touch**: Zero sticky `:hover`; minimum **44×44px** touch targets; inputs `>= 16px` font-size (prevents iOS Safari auto-zoom); `> 4` select options switch automatically to a bottom safe-area ActionSheet (`env(safe-area-inset-bottom)`); keep validation errors visible above soft keyboards; always handle `pointercancel` to roll back interrupted drags.
- **Native Mapping**:
  - iOS: `UIViewPropertyAnimator` / SwiftUI `.snappy(duration: 0.24, extraBounce: 0)` + `UIImpactFeedbackGenerator` + hyperbolic rubber band (`c = 0.55`).
  - Android: Jetpack Compose `tween(200ms, FastOutSlowInEasing)` / `spring(dampingRatio = 0.85)` + `windowInsetsPadding(WindowInsets.ime)`.
  - WeChat MiniProgram: WXSS `transform`/`opacity` + WXS / Skyline Worklet (never call `setData` inside `touchmove`).

### 4. Signature Feel & Live Extraction (Any Website or Codebase)
- If the user requests a specific product's feel (`Linear`, `Apple`, `Stripe`, `Duolingo`, `Claude`, `WeChat`, etc.), install or load its preset:
  ```bash
  npx awesome-motion-md add standard   # or: linear | apple | stripe | duolingo | claude | wechat
  ```
- **Extract a real `MOTION.md` from any website or existing repository** (never guess durations or easing curves from memory when real CSS/code can be measured!):
  ```bash
  npx awesome-motion-md extract https://stripe.com --out MOTION.md   # Track A: live URL HTML + CSS
  npx awesome-motion-md extract ./src --out MOTION.md                # Track B: local codebase (CSS / Tailwind / Framer Motion / GSAP springs)
  npx awesome-motion-md probe                                        # Track C: live browser WAAPI probe for JS/logged-in apps
  ```
- For specialized high-complexity surfaces, optionally load a deep domain add-on (`forms-validation`, `data-viz`, `controls-feedback`, `layout-transitions`, `scroll-editorial`, `gestures-mobile`, `ai-multimodal`, `spatial-3d`).

### 5. Do NOT Animate, Reduced Motion & Self-Verification Loop
- **NEVER** write `transition: all`.
- **NEVER** pop overlays from `scale(0)` or bounce modals.
- **NEVER** apply 3D perspective tilt, parallax, or heavy blur to everyday forms, tables, or dense lists.
- **NEVER** loop attention-grabbing pulse/bounce animations on static CTAs or scroll-jack user scrolling.
- **ALWAYS** honor `@media (prefers-reduced-motion: reduce)`: collapse spatial transforms to instant (`<= 1ms` or `0.01ms`) opacity/state swaps while keeping focus rings, loading clarity, and error visibility intact.
- **Self-Verification Gate** (run after creating/updating `MOTION.md` or shipping UI changes):
  ```bash
  npx awesome-motion-md validate ./MOTION.md          # Verify SPEC v2.0 compliance (<=165 lines, <=450ms, zero scale(0))
  npx awesome-motion-md audit ./src --strict          # Score UI code (0–100) against active ./MOTION.md tempo.max & 5 Laws
  npx github:Wangjian-damon/motion-kit lint ./src     # Optional extended 18-rule UI craft audit
  ```
