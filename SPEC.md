# MOTION.md Specification — v1.1

> **The missing dynamic half of `DESIGN.md`.**
> Plain-text motion, physics, interaction-state, and restraint specifications designed for AI coding agents and human design engineers.

---

## 1. Why `MOTION.md` Exists

Modern AI-assisted frontend workflows already standardized two root-level plain-text contracts, yet one critical layer remained unspecified:

| File | Primary Reader | What It Governs |
|---|---|---|
| `AGENTS.md` | Coding agents | How the repository **works** (architecture, commands, tests, boundaries) |
| `DESIGN.md` | Design / UI agents | How the interface **looks** (colors, typography, spacing, radii, static surfaces) |
| **`MOTION.md`** | **UI & Motion agents** | How the interface **feels & moves** (tempo, easing, interaction states, physics budgets, what NOT to animate, reduced-motion contracts) |

Static `DESIGN.md` files intentionally omit animation timings, `:hover` states, loading skeletons, gesture physics, and scroll choreography. Without a `MOTION.md`, coding agents default to inconsistent transitions (`transition: all`, `scale(0)` popups, missing loading anti-flash, scroll hijacking, sticky mobile hover, and no `prefers-reduced-motion` fallback).

`MOTION.md` closes that gap in **one self-contained, zero-dependency, framework-agnostic Markdown file**.

---

## 2. Core Design Principles

1. **Strictly Orthogonal to `DESIGN.md`**: A `MOTION.md` MUST NOT redefine brand colors, font families, or layout grids. It inherits visual identity from `./DESIGN.md` (when present) and governs only **time, physics, interaction states, and restraint**.
2. **Restraint First**: Luxury and craftsmanship come from consistency and discipline, not animation volume. Every `MOTION.md` MUST cap active motion primitives (`budget.max_specs <= 6`) and declare an explicit **`Do NOT Animate`** list.
3. **Zero Library Lock-In**: No private class names (`.mk-*`, `.v-*`), proprietary runtime APIs, or framework-only assumptions. Any agent must be able to translate a `MOTION.md` cleanly into React, Vue, Tailwind, Taro/MiniProgram, SwiftUI, Flutter, or vanilla HTML/CSS/JS.
4. **Token-Lean for LLM Context**: Target **140–240 lines (~1.5k–2.8k tokens)** so `MOTION.md` comfortably coexists with `AGENTS.md` and `DESIGN.md` in a single context window.
5. **Machine-Readable + Human-Readable**: Structured YAML Frontmatter enables automated validation, live interactive previews, and static drift auditing (`motion-kit lint`), while the Markdown body gives LLMs unambiguous engineering instructions.
6. **Evidence & Honesty**: Every brand-inspired `MOTION.md` MUST disclose its analysis basis, separate observed behavior from reasonable engineering inference in `Known Gaps`, and include an independence disclaimer.

---

## 3. File Format & YAML Frontmatter Schema

Every `MOTION.md` MUST start with a YAML Frontmatter block delimited by `---` lines.

### Required Frontmatter Fields

```yaml
---
version: "1.1"                    # Spec version ("1.1", backward compatible with "1.0")
id: linear                        # Kebab-case unique identifier (matches folder name)
name: Linear                      # Display name
category: Developer Tools & SaaS  # Catalog category
scenarios:                        # Product scenarios covered (ai-product, landing-scroll, saas-dashboard, mobile-app, ecommerce, media-social, creative-canvas)
  - saas-dashboard
tagline: One-line English summary of the motion feel.
tagline_zh: 一句话中文动态手感总结。
personality: surgical-precision   # Motion archetype tag
tone: restrained                  # restrained | balanced | showcase
platforms:                        # Target platforms (subset of: web, desktop, ios, android, miniprogram)
  - web
  - desktop
pairs_with_design_md: https://getdesign.md/linear/design-md
inherits: ./DESIGN.md             # Visual token source that MOTION.md must preserve
tempo:
  press: 80ms                     # Pointer press / active feedback (60–100ms)
  micro: 140ms                    # High-frequency micro-interactions (<=180ms)
  enter: 180ms                    # Popovers, menus, dialogs (160–280ms)
  panel: 240ms                    # Drawers, sheets, large surface morphs (220–420ms)
  max: 300ms                      # Hard ceiling for routine UI transitions (<=450ms)
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.98                     # Active press scale (0.94–0.99)
  popover_enter: 0.96             # Popover/menu start scale (0.84–1.0, NEVER 0)
  modal_enter: 0.96               # Modal start scale (0.84–1.0, NEVER 0)
mechanics:                        # Distinct per-brand physical choreography (prevents generic boilerplate)
  press: flat-detent              # flat-detent | 3d-key-sink | squishy-spring | arrow-nudge | tonal-highlight
  popover: snap-sharp             # snap-sharp | perspective-fold | spring-glass | bouncy-hop | ink-dissolve | flat-drop | blur-morph
  state_button: crisp-swap        # crisp-swap | vertical-blur-roll | 3d-key-pop | ink-fade | flat-replace | slide-clean
  error: border-flash             # border-flash | ios-passcode-shake | playful-tilt-shake | micro-nudge | calm-fade | hud-alert
  toast: compact-bottom           # compact-bottom | top-island-drop | right-slide | center-hud | bottom-banner | stacked-sonner
  accordion: crisp-snap           # crisp-snap | smooth-poise | spring-unfold | blur-reveal | mechanical-slide
macro:                            # Full-page & scenario-level motion contract (v1.1)
  page_transition: instant-swap   # instant-swap | shared-element | directional-push | modal-scale-down | editorial-fade
  scroll: none                    # none | sticky-fade | narrative-reveal | snap-paging | smart-lock-36px
  data_feedback: instant-rows     # instant-rows | tabular-roll | live-flash | optimistic-pop | blur-to-sharp
  gesture: none                   # none | rubber-band | swipe-edge | drag-reorder | snap-sheet
budget:
  max_specs: 5                    # Strict cap (3–6)
  specs:                          # Role-mapped primitive IDs (<= max_specs)
    - command-palette
    - state-button
    - anchor-popover
    - toast-stack
    - scroll-fade
reduced_motion:
  core: reduce-to-fade            # reduce-to-fade | instant
  decorative: off                 # off | static
  material: freeze                # freeze | solid
analysis_basis: Short statement of what public UX/docs informed this specification.
---
```

### Optional Frontmatter Fields

- `spring`: Optional CSS `linear(...)` or physical spring parameters (`response`, `damping_ratio`, `stiffness`, `damping`, `rubber_c`) for physics-driven brands such as Apple/iOS.
- `accent_hint`: Optional preview accent hex used **only** by the interactive gallery preview when no `DESIGN.md` is loaded (not a brand token override).
- `surface_polarity`: Optional `"dark"` or `"light"` default preview polarity matching the brand's primary interface.
- `primitives_zh` & `do_not_zh`: Optional localized Chinese string arrays summarizing the brand's key primitives and Do-NOT-Animate rules for zero-setup Chinese prompt generation and PNG card export.

---

## 4. Required Markdown Body Sections

Every `MOTION.md` MUST contain these **7 level-2 (`##`) sections** in order:

| # | Heading | Required Content |
|---|---|---|
| 1 | `## 1. Motion Philosophy` | How the interface feels, why its physics support user intent, and explicit non-override rule with `DESIGN.md`. |
| 2 | `## 2. Tempo, Easing & Scale Contract` | Duration ladder table, easing roles (never `ease-in` on enter, never `linear` on discrete UI), scale bounds (never `scale(0)`), and compositor-only discipline (`transform` / `opacity` only; zero `transition: all`). |
| 3 | `## 3. Interaction State Matrix` | Explicit rules for `:hover` (wrapped in `@media (hover: hover)`), `:active`, `:focus-visible`, async loading (`>=400ms` anti-flash or optimistic update), empty/error states, and Break-UI resilience (`min-w-0` + truncation + touch target size). |
| 4 | `## 4. Signature Motion Primitives` | Concrete, framework-agnostic specifications for the `budget.specs` primitives (exact numbers, state transitions, trigger origins, scroll/gesture rules). |
| 5 | `## 5. Do NOT Animate` | Explicit list of interactions that MUST remain instant (`0ms`) plus anti-patterns forbidden in this brand's motion language. |
| 6 | `## 6. Reduced Motion & Platform Pitfalls` | 3-tier `prefers-reduced-motion: reduce` behavior (`core` / `decorative` / `material`) and real browser/device edge cases (`pointercancel`, Safari clipping, focus restoration, scroll locking). |
| 7 | `## 7. Known Gaps & Verification Gate` | Transparent `Known Gaps` & independence note, observable acceptance criteria, and automated static check command (`npx github:Wangjian-damon/motion-kit lint ./src`). |

---

## 5. Hard Validation Rules (`awesome-motion-md validate`)

The validator in `src/schema.mjs` enforces:

1. Valid YAML Frontmatter with `version: "1.0"` or `"1.1"` and all required keys (for brands: `mechanics` and for `1.1`, `scenarios` + 4-axis `macro`; for domain pattern categories under `patterns/<id>/MOTION.md`: `kind: pattern`, `name_zh`, `tier` in `core | showcase`, `related_brands`, `primitives_zh`, and `do_not_zh`).
2. `id` matches the parent directory name (`motion-md/<id>/MOTION.md` or `patterns/<id>/MOTION.md`) and is kebab-case.
3. `tone` is one of `restrained`, `balanced`, `showcase`.
4. `tempo.max <= 450` (ms), and `tempo.press <= tempo.micro <= tempo.enter <= tempo.panel <= tempo.max`.
5. `scale.popover_enter >= 0.9` and `scale.modal_enter >= 0.9` (forbids `scale(0)` popups).
6. `budget.max_specs` is between `3` and `6`, and `budget.specs.length <= budget.max_specs`.
7. All 7 required `##` sections are present in order.
8. **Zero Library Leak**: Forbidden patterns such as `.mk-`, `v-mk-`, `--mk-` MUST NOT appear anywhere in `motion-md/*/MOTION.md`.

---

## 6. Pairing `MOTION.md` with `AGENTS.md` and `DESIGN.md`

Drop `MOTION.md` into your project root alongside `DESIGN.md`, and add two lines to `AGENTS.md` / `CLAUDE.md` / `.cursor/rules/`:

```markdown
Before creating or modifying any UI, read `./DESIGN.md` for visual tokens
and `./MOTION.md` for motion tempo, interaction states, and Do-NOT-Animate rules.
```

Verify compliance before shipping with the zero-dependency static auditor from [MotionKit](https://github.com/Wangjian-damon/motion-kit):

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
