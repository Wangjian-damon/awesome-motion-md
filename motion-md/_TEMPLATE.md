---
version: "1.1"
id: example-brand
name: Example Brand
category: Developer Tools & SaaS
scenarios:
  - saas-dashboard
tagline: Concise one-sentence summary of how this product moves and feels.
tagline_zh: 一句话中文总结该产品的核心动态气质与交互手感。
primitives_zh:
  - "中文招牌原语一（primitive-id）：说明关键物理参数、时长与交互逻辑"
  - "中文招牌原语二（primitive-id）：说明关键物理参数、时长与交互逻辑"
do_not_zh:
  - "中文明确不做动效项一 — 说明为何保持 0ms 或克制"
  - "中文明确不做动效项二 — 说明为何保持 0ms 或克制"
personality: surgical-precision
tone: restrained
platforms:
  - web
pairs_with_design_md: https://getdesign.md/example-brand/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#5e6ad2"
tempo:
  press: 80ms
  micro: 150ms
  enter: 200ms
  panel: 280ms
  max: 360ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.97
  popover_enter: 0.95
  modal_enter: 0.96
mechanics:
  press: flat-detent
  popover: snap-sharp
  state_button: crisp-swap
  error: border-flash
  toast: compact-bottom
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: none
  data_feedback: instant-rows
  gesture: none
budget:
  max_specs: 4
  specs:
    - state-button
    - anchor-popover
    - accordion
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Independent analysis of publicly observable interactions and published design engineering notes.
---

# Example Brand — MOTION.md

> Independent motion analysis inspired by publicly observable UX. Not affiliated with or endorsed by Example Brand.

## 1. Motion Philosophy

Describe the kinetic personality in 2–3 tight paragraphs: what makes this product feel unmistakable in motion, how fast it responds to intent, and how motion stays subordinate to `./DESIGN.md` visual tokens.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press feedback | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.97)`) |
| Micro-interaction | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `color`, `background-color` |
| Popover / menu enter | `200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`scale(0.95)` -> `1`), `opacity` |
| Panel / sheet | `280ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity` |

- **Compositor-only**: Animate `transform` and `opacity` (plus non-layout color transitions). Never use `transition: all` or animate `width`, `height`, `top`, `left`, or `margin`.
- **Interruptible**: Clear entrance `transition-delay` once mounted so hover/press remains immediate.

## 3. Interaction State Matrix

- **Hover**: Wrap all `:hover` styles inside `@media (hover: hover)` so touch devices never get sticky hover states.
- **Active / Press**: `scale(0.97)` on primary/secondary buttons (`80ms`); never scale dense table rows.
- **Focus**: Always show a crisp `:focus-visible` ring aligned to `DESIGN.md` accent; never strip `outline` without replacement.
- **Loading**: Keep async spinner/loading state for at least `400ms` once triggered to prevent flicker; lock re-submission with `aria-disabled="true"` and `aria-busy="true"` rather than native `disabled`.
- **Break-UI**: Enforce `min-w-0` + `truncate` on flex/grid labels, cover empty/error states, and keep touch hit boxes `>=44x44px` on mobile.

## 4. Signature Motion Primitives

### 4.1 Primary Action (`state-button`)
- Stack idle/loading/success/error labels in the same CSS Grid cell (`grid-area: 1 / 1`) for zero width shift.
- Enforce `400ms` minimum loading duration; exit label in `150ms`, enter next label in `200ms`.

### 4.2 Trigger-Anchored Menu (`anchor-popover`)
- Align `transform-origin` to the trigger corner; enter from `scale(0.95) translateY(-4px)` + `opacity: 0` in `200ms`.

## 5. Do NOT Animate

- Typing, live search filtering, or bulk checkbox toggles (`0ms`).
- High-frequency tab or sidebar switching (`0ms` content swap).
- Decorative blur blobs, bouncing icons, or full-screen `scale(0)` modal bursts.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**: Collapse core transitions to `1ms` / subtle opacity fade (`core: reduce-to-fade`), turn off decorative loops (`decorative: off`), and freeze translucent/glass surfaces (`material: freeze`).
- **Focus & Pointer Hygiene**: Always restore focus on dialog/popover close and handle `pointercancel` cleanly on touch gestures.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Note what could not be measured directly from public surfaces (e.g., authenticated internal flows or native mobile binaries) and what values are engineering approximations.

### Verification Gate
- [ ] Routine UI transitions stay `<= 360ms` with `ease-out` entrances and zero `scale(0)`.
- [ ] Every `:hover` is scoped to `@media (hover: hover)` and `prefers-reduced-motion: reduce` is implemented.
- [ ] Run static drift check before shipping:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
