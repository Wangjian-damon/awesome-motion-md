# MOTION.md Open Standard — v2.0

> **The missing dynamic & cross-platform half of `DESIGN.md`.**
> A universal, zero-dependency, framework-agnostic engineering contract specifying **tempo, easing, full UI component mechanics (controls, full form suite, data/charts, canvas/DnD, overlays, gestures, AI streams, showcase 3D), and explicit Web vs. Mobile vs. Native parity**.

---

## 1. Why `MOTION.md` v2.0 Exists

Static `DESIGN.md` files solved *visual appearance* (palette, typography, radii, spacing). Yet real applications ship on **Web Desktop, Mobile H5, iOS/Android Native, and Mini Programs**, and consist of dozens of component types beyond a single Save button or Popover.

Without a unified, component-complete contract, AI agents produce fragmented guesswork: `transition: all`, sticky mobile `:hover`, desktop popups blocking thumbs on phones, `height`-animating inline errors, `setData` lag in Mini Program drag handlers, and unrestrained 3D spins inside dense tables.

**Architecture of the v2.0 Standard:**
- **1 Universal Base Standard (`standard/MOTION.md`)**: Brand-neutral open contract governing **72 UI components & interaction flows** (including 27 Web + Mobile Form contracts) across 4 platform targets (`web`, `mobile`, `ios/android`, `miniprogram`).
- **8 Domain Pattern Modules (`patterns/*/MOTION.md`)**: **104 deep domain contracts** across Forms & Validation (`27` Web + Mobile Form contracts), Controls (`13`), Data Viz (`13`), Layout/Canvas (`12`), Scroll (`10`), Gestures/Mobile (`10`), AI Multimodal (`10`), and Showcase 3D/Glass (`9`).
- **25 Iconic Reference Presets (`motion-md/*/MOTION.md`)**: Battle-tested calibration profiles (`Linear`, `Apple`, `Stripe`, `WeChat`, `Claude`, `Duolingo`, etc.) expressing different kinetic personalities on top of the exact same v2.0 contract.

---

## 2. Core Design Principles

1. **Strictly Orthogonal to `DESIGN.md`**: NEVER redefine colors, fonts, spacing tokens, or grid breakpoints. Inherit visual tokens from `./DESIGN.md` and govern ONLY **time, physics, interaction states, platform differences, and restraint**.
2. **Full Component Coverage**: Forms (Inputs, Floating Labels, Switch/Checkbox/Radio, Select/Datepicker, Slider/Stepper, Dropzone Upload, OTP, Inline Validation), Overlays, Navigation, Data Tables & Charts, Canvas DnD & Shortcuts, Scroll, Gestures, AI Streams, and Showcase 3D Guardrails MUST each have clear deterministic specs.
3. **Explicit Web vs. Mobile & Native Parity**: Desktop interactions (hover, `⌘K`, corner-anchored dropdowns) MUST explicitly translate into mobile rules (`>=44px` hit areas, `env(safe-area-inset-bottom)`, Bottom ActionSheet for Selects, `pointercancel` rollback, 0-bridge-churn worklets).
4. **Restraint First (`Do NOT Animate`)**: Every spec caps named signature primitives (`budget.max_specs <= 6`) and declares interactions that MUST stay `0ms` instant.
5. **Zero Library Lock-In**: No private class names (`.mk-*`, `.v-*`, `--mk-*`) or framework runtime assumptions. Must translate cleanly to React, Vue, Tailwind, Taro/MiniProgram, SwiftUI, Jetpack Compose, or vanilla HTML/CSS/JS.

---

## 3. YAML Frontmatter Schema (v2.0)

```yaml
---
version: "2.0"                    # "2.0" (backward compatible with "1.0" and "1.1")
id: linear                        # Kebab-case unique identifier (matches folder name)
kind: standard                    # Optional for brand files; "standard" or "pattern" where applicable
name: Linear
name_zh: ...                      # Required for standard & pattern specs
category: Developer Tools & SaaS
scenarios:                        # ai-product, landing-scroll, saas-dashboard, mobile-app, ecommerce, media-social, creative-canvas
  - saas-dashboard
tagline: One-line English summary of the motion feel.
tagline_zh: 一句话中文动态手感总结。
personality: surgical-precision
tone: restrained                  # restrained | balanced | showcase
platforms:                        # Subset of: web, desktop, ios, android, miniprogram
  - web
  - desktop
pairs_with_design_md: https://getdesign.md/linear/design-md
inherits: ./DESIGN.md
tempo:
  press: 70ms                     # Pointer press feedback (60–100ms)
  micro: 120ms                    # Micro-interactions (<=180ms)
  enter: 160ms                    # Overlays, menus, dialogs (140–280ms)
  panel: 220ms                    # Sheets, accordions, drawers (220–420ms)
  max: 260ms                      # Hard routine UI ceiling (<=450ms)
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985                    # Active press scale (0.90–1.0)
  popover_enter: 0.98             # Starting scale (0.84–1.0, NEVER 0)
  modal_enter: 0.97               # Starting scale (0.84–1.0, NEVER 0)
mechanics:                        # Core UI control physics
  press: flat-detent              # flat-detent | 3d-key-sink | squishy-spring | arrow-nudge | tonal-highlight
  popover: snap-sharp             # snap-sharp | perspective-fold | spring-glass | bouncy-hop | ink-dissolve | flat-drop | blur-morph
  state_button: crisp-swap        # crisp-swap | vertical-blur-roll | 3d-key-pop | ink-fade | flat-replace | slide-clean
  error: border-flash             # border-flash | ios-passcode-shake | playful-tilt-shake | micro-nudge | calm-fade | hud-alert
  toast: compact-bottom           # compact-bottom | top-island-drop | right-slide | center-hud | bottom-banner | stacked-sonner
  accordion: crisp-snap           # crisp-snap | smooth-poise | spring-unfold | blur-reveal | mechanical-slide
macro:                            # Full-page & flow contracts
  page_transition: instant-swap   # instant-swap | shared-element | directional-push | modal-scale-down | editorial-fade
  scroll: none                    # none | sticky-fade | narrative-reveal | snap-paging | smart-lock-36px
  data_feedback: instant-rows     # instant-rows | tabular-roll | live-flash | optimistic-pop | blur-to-sharp
  gesture: none                   # none | rubber-band | swipe-edge | drag-reorder | snap-sheet
forms:                            # v2.0 Full Form Component Contract
  input_focus: instant-ring       # instant-ring | border-tint | float-label | tonal-fill
  toggle: crisp-snap              # crisp-snap | spring-thumb | squish-pop | flat-slide
  select: snap-list               # snap-list | fold-menu | spring-glass | native-sheet
  slider_stepper: tabular-detent  # tabular-detent | spring-thumb | crisp-step
  upload: scaleX-progress         # scaleX-progress | dropzone-glow | optimistic-card
  validation: border-flash-only   # inline-grid-0fr | border-flash-only | otp-passcode-shake | playful-nudge | hud-toast
canvas:                           # v2.0 Canvas, DnD & Shortcut HUD Contract
  dnd: drop-line-2px              # none | drop-line-2px | lifted-card-spring
  selection: instant-marquee      # none | instant-marquee | stealth-handles
  shortcuts: top-16vh-hud         # none | top-16vh-hud | inline-kbd-hint
spatial_3d: off                   # off | hero-only | liquid-glass | showcase-3d
native_mapping:                   # v2.0 Explicit Multi-Platform Native Equivalents
  ios: "UIViewPropertyAnimator / SwiftUI .snappy(duration: 0.22)"
  android: "Jetpack Compose tween(160, FastOutSlowInEasing) / spring(0.85f)"
  miniprogram: "WXSS compositor transition + WXS/Skyline worklet (0 touchmove setData)"
budget:
  max_specs: 5                    # 3–6
  specs:
    - command-palette
    - state-button
    - anchor-popover
    - toast-stack
    - scroll-fade
reduced_motion:
  core: reduce-to-fade            # reduce-to-fade | instant
  decorative: off                 # off | static
  material: freeze                # freeze | solid
analysis_basis: Summary of observable specs / docs informing this specification.
---
```

---

## 4. Required Body Sections (v2.0 — 8 Sections in Order)

| # | Heading | Required Content |
|---|---|---|
| 1 | `## 1. Motion Philosophy` | Kinetic character, why physics support intent, and strict `./DESIGN.md` non-override rule. |
| 2 | `## 2. Tempo, Easing & Scale Contract` | Duration ladder table, easing roles (never `ease-in` on enter, never `linear` on discrete UI), safe scale bounds (never `scale(0)`), and compositor discipline. |
| 3 | `## 3. Web, Mobile & Native Platform Contract` | Structured 4-row Markdown table mapping **Web Desktop**, **Mobile Web / H5**, **iOS & Android Native**, and **MiniProgram (WXS / Skyline)** — covering hover scoping, touch targets (`>=44px`), Bottom Sheet fallbacks, `env(safe-area-inset-bottom)`, and `pointercancel`. |
| 4 | `## 4. Full Component Motion Matrix` | Comprehensive Markdown table enumerating component motion across **Controls, Forms Suite (Input/Label, Toggle, Select/Datepicker, Slider/Stepper, Dropzone/Upload, OTP, Inline Validation, Submit), Overlays, Navigation, Data/Charts, Canvas/DnD/Shortcuts, Scroll, Gestures, AI Streams, and Showcase 3D** (`>= 20` rows for base standard & brand specs; `>= 4` domain rows for category specs). |
| 5 | `## 5. Signature Motion Primitives` | Concrete specifications for the `budget.specs` primitives. |
| 6 | `## 6. Do NOT Animate` | Explicit list (`>= 3` items) of `0ms` / forbidden animations. |
| 7 | `## 7. Reduced Motion & Platform Pitfalls` | 3-tier `prefers-reduced-motion: reduce` contract (`core` / `decorative` / `material`) and real edge cases. |
| 8 | `## 8. Known Gaps & Verification Gate` | Transparent `### Known Gaps` + `### Verification Gate` (`npx github:Wangjian-damon/motion-kit lint ./src`). |

---

## 5. Validation & Usage (`awesome-motion-md`)

```bash
# Inspect universal baseline standard or any preset/category
npx github:Wangjian-damon/awesome-motion-md prompt standard --lang zh
npx github:Wangjian-damon/awesome-motion-md add standard

# Validate standard + 25 brands + 8 pattern categories against SPEC.md v2.0
npm run check

# Audit any project codebase for compositor, a11y & safe-area compliance
npx github:Wangjian-damon/motion-kit lint ./src
```
