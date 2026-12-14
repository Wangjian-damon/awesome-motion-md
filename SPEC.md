# MOTION.md Open Standard — v2.0

> **`DESIGN.md` defines how it looks. `MOTION.md` defines how it feels.**
> A concise (~100-line), framework-agnostic behavioral contract that upgrades **any** UI — buttons, forms, overlays, tables, charts, Web Desktop, Mobile H5, Native, and Mini Programs — using **5 Universal Motion Laws**.

---

## 1. Philosophy: Universal Physics, Not a Component Zoo

Static `DESIGN.md` files work because they define **reusable visual tokens** (palette, typography, spacing, radii) rather than cataloguing 100 individual screens.

`MOTION.md` follows the exact same principle: **one crisp ~100-line file governs your entire interface**. Instead of bloating an AI agent's context window with dozens of widget-specific rules, `MOTION.md` defines **5 Universal Laws** so every control, form, modal, list, and mobile sheet naturally shares the same refined kinetic feel:

1. **Motion Philosophy & Tempo** — Kinetic character, `0ms` instant-first boundary, and a strict non-decreasing tempo ceiling (`<= 450ms`, exits `~25%` faster than entrances).
2. **Universal Physics & Continuity Laws** — Compositor-only properties (`transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset`), trigger-anchored origins (`scale >= 0.88`, never `scale(0)`), zero-shift disclosures (`0fr -> 1fr` + `inert`), width-locked state buttons (`grid-area: 1/1`), and `tabular-nums`.
3. **Web, Mobile & Native Parity** — One cross-platform translation rule: `@media (hover: hover)` and corner overlays on Web Desktop automatically translate to zero-hover, `>=44px` hit areas, safe-area Bottom Sheets, non-occluded keyboard-safe errors, `pointercancel` rollback, and 0-bridge-churn worklets on Mobile & Mini Programs.
4. **Signature Feel** — 3–5 budgeted signature primitives (`budget.max_specs <= 6`) that give the product its unmistakable kinetic identity (or neutral baseline).
5. **Do NOT Animate & Reduced Motion** — Explicit restraint list (`Do NOT Animate`), `prefers-reduced-motion: reduce` fallbacks, and an automated static verification gate (`motion-kit lint`).

---

## 2. Repository Architecture

- **Universal Standard (`standard/MOTION.md`)**: One neutral ~100-line baseline ready to drop into any codebase.
- **25 Iconic Brand Presets (`motion-md/<brand>/MOTION.md`)**: Same 5 Universal Laws, calibrated to recognizable kinetic personalities (`Linear`, `Apple`, `Stripe`, `Duolingo`, `Claude`, `WeChat`, etc.) so teams can feel the spectrum and pick a starting point in seconds.
- **8 Optional Domain Add-Ons (`patterns/<domain>/MOTION.md`)**: Deep, optional reference packs (`Forms`, `Data Viz`, `Controls`, `Layout`, `Scroll`, `Gestures`, `AI`, `3D & Glass`) for teams that want exhaustive checklists for a specific surface without cluttering their root `MOTION.md`.

---

## 3. YAML Frontmatter Schema

```yaml
---
version: "2.0"                    # "2.0"
id: standard                      # Kebab-case unique identifier
kind: standard                    # "standard" for base spec, "pattern" for add-ons, omitted/brand for presets
name: MOTION.md Open Standard
name_zh: MOTION.md 通用基准标准     # Localized display name (required for standard & add-ons)
category: Universal Standard
scenarios:
  - saas-dashboard
tagline: Concise one-line kinetic summary.
tagline_zh: 一句话中文动态手感总结。
personality: universal-baseline
tone: balanced                    # restrained | balanced | showcase
platforms: [web, desktop, ios, android, miniprogram]
inherits: ./DESIGN.md
surface_polarity: light           # dark | light
accent_hint: "#0a0a0a"
tempo:
  press: 75ms
  micro: 140ms
  enter: 200ms
  panel: 280ms
  max: 380ms                      # Hard routine ceiling <= 450ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)   # Must decelerate (never ease-in)
  move: cubic-bezier(0.25, 1, 0.5, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.975                    # [0.90, 1.0]
  popover_enter: 0.94             # [0.84, 1.0] — NEVER scale(0)
  modal_enter: 0.95               # [0.84, 1.0]
mechanics:
  press: flat-detent
  popover: snap-sharp
  state_button: crisp-swap
  error: border-flash
  toast: compact-bottom
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: sticky-fade
  data_feedback: tabular-roll
  gesture: snap-sheet
native_mapping:
  ios: "UIViewPropertyAnimator / SwiftUI .snappy(0.24)"
  android: "Jetpack Compose tween(200ms, FastOutSlowInEasing)"
  miniprogram: "WXSS transform/opacity + WXS Worklet (0 touchmove setData)"
budget:
  max_specs: 5                    # Capped at 3..6
  specs: [...]
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
primitives_zh: [...]
do_not_zh: [...]
analysis_basis: Observable behavior & engineering invariants.
---
```

---

## 4. Required 5-Section Structure (`standard/MOTION.md` & `motion-md/*/MOTION.md`)

1. `## 1. Motion Philosophy & Tempo`
2. `## 2. Universal Physics & Continuity Laws`
3. `## 3. Web, Mobile & Native Parity`
4. `## 4. Signature Feel`
5. `## 5. Do NOT Animate & Reduced Motion`

**Discipline Guardrails**:
- Keep core `MOTION.md` files concise (`<= 165` lines) so AI agents read and follow every rule with high adherence.
- Zero private library identifiers (`.mk-*`, `v-mk-*`, `--mk-*`) anywhere in Markdown.
- Never override `./DESIGN.md` colors, fonts, spacing, or static surface tokens.
- Verify any implementation before shipping:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
