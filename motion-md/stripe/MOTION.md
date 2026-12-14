---
version: "2.0"
id: stripe
name: Stripe
category: Fintech & Payments
scenarios:
  - ecommerce
  - landing-scroll
  - saas-dashboard
tagline: Calm financial choreography — measured 150–260ms deceleration, tabular numeric continuity, and unshakeable layout stability.
tagline_zh: 冷静克制的金融级动效 — 150–260ms 稳健减速、等宽数字连续滚动与绝对稳定的布局秩序。
primitives_zh:
  - "等宽数字连续滚动（number-flow）：切换按月/按年或账单金额时，仅变化数位 300ms 垂直滚动，小数点与列宽纹丝不动"
  - "3D 透视折页弹窗（anchor-popover）：下拉卡片以 perspective(700px) rotateX(-9deg) 220ms 稳重展开"
  - "右滑金融确认通知与克制微震（toast-stack）：通知从右侧轻盈滑入，报错仅单次 ±3px 微震（220ms）"
do_not_zh:
  - "卡号/CVC/金额实时输入防抖延迟 — 键入响应必须 0ms 零延迟"
  - "财务表格排序、筛选与翻页过渡 — 数据必须 0ms 瞬切以便扫读"
  - "金额或错态做滑稽Q弹过冲 — 严禁 y2 > 1 的玩具弹性破坏金融信任感"
personality: financial-choreography
tone: balanced
platforms:
  - web
pairs_with_design_md: https://getdesign.md/stripe/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#533afd"
tempo:
  press: 80ms
  micro: 150ms
  enter: 220ms
  panel: 300ms
  max: 360ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.97
  popover_enter: 0.96
  modal_enter: 0.95
mechanics:
  press: arrow-nudge
  popover: perspective-fold
  state_button: slide-clean
  error: micro-nudge
  toast: right-slide
  accordion: smooth-poise
macro:
  page_transition: editorial-fade
  scroll: sticky-fade
  data_feedback: tabular-roll
  gesture: none
native_mapping:
  ios: "Stripe iOS PaymentSheet: cubic-bezier(0.22,1,0.36,1), 0px jump grid validation, tabular numbers"
  android: "PaymentSheet BottomSheet + Compose animateIntAsState tabular totals; crisp 220ms error reveal"
  miniprogram: "WeChat Pay sheet restraint: 0ms card input, grid-template-rows errors, env(safe-area-inset-bottom)"
budget:
  max_specs: 5
  specs:
    - number-flow
    - state-button
    - accordion
    - anchor-popover
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Stripe web checkout/dashboard observations, Stripe engineering posts on web motion craftsmanship, and compositor-only physics verification.
---

# Stripe — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Stripe. Not affiliated with or endorsed by Stripe, Inc.

## 1. Motion Philosophy & Tempo

Financial interfaces earn trust through **poise and predictability**. Stripe's motion language sits one gear calmer than a hyper-dense keyboard workbench: slightly more breathing room (`150–260ms`), effortless quart-out deceleration (`cubic-bezier(0.22, 1, 0.36, 1)`), and unmistakable continuity when money, billing tiers, or webhook policies change state.

Nothing jitters, shifts width, or surprises the user mid-checkout. Numbers roll cleanly in tabular columns, accordions open without layout snapping, and payment buttons hold steady width across `idle -> loading -> paid / retry`.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.97)`) |
| Micro state (hover, switch, focus) | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.96`), `opacity` |
| Panel / disclosure / ceiling | `300ms` (max `360ms`) | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `165ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `arrow-nudge`, Popover `perspective-fold` (origin-anchored `scale >= 0.96`, never `scale(0)`), State Button `slide-clean` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `micro-nudge`, Toast `right-slide`, Accordion `smooth-poise` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `editorial-fade` · Scroll `sticky-fade` · Data `tabular-roll` · Gesture `none`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: Stripe iOS PaymentSheet: cubic-bezier(0.22,1,0.36,1), 0px jump grid validation, tabular numbers
- **Android (`Compose`) & Mini Program**: PaymentSheet BottomSheet + Compose animateIntAsState tabular totals; crisp 220ms error reveal · WeChat Pay sheet restraint: 0ms card input, grid-template-rows errors, env(safe-area-inset-bottom)

## 4. Signature Feel

### 4.1 Tabular Numeric Continuity (`number-flow`)
- When switching Monthly/Annual billing or updating live volume metrics, split numeric tokens from the right (ones place leftward) so only digits that actually changed roll vertically (`280–300ms cubic-bezier(0.22, 1, 0.36, 1)`).
- Keep currency symbols, commas, and decimals locked in place with `tabular-nums`; expose a clean `aria-live="polite"` plain-text label for screen readers while marking visual digit reels `aria-hidden="true"`.

### 4.2 Zero-Jump Payment / Save Button (`state-button`)
- Stack `idle`, `loading`, `success`, and `error` labels inside `display: inline-grid` (`grid-area: 1 / 1`) to guarantee `0px` horizontal shift across checkout or settings submission.
- Hold `loading` for at least `400ms`; retain `success` confirmation for `1600ms` and `error` for `2400ms` (allowing immediate click-to-retry from `error`).

### 4.3 Smooth Policy & Tax Disclosure (`accordion`)
- Expand/collapse advanced billing, webhook signing, or FAQ sections using `display: grid; grid-template-rows: 0fr -> 1fr` (`220ms cubic-bezier(0.22, 1, 0.36, 1)`) with `min-height: 0; overflow: hidden` on the inner wrapper.
- Apply the `inert` attribute to collapsed panels so keyboard Tab focus never wanders into hidden controls.

### 4.4 3D Perspective Unfold Popover (`anchor-popover`)
- Unfold dropdowns and navigation cards with Stripe's signature **subtle 3D perspective hinge** (`perspective(700px) rotateX(-9deg) translateY(-6px)` -> flat, `220ms cubic-bezier(0.22, 1, 0.36, 1)`, `transform-origin: top center/right`).
- Auto-flip placement when near viewport edges without clipping shadows or dropdown borders.

## 5. Do NOT Animate & Reduced Motion

- **Live card number / CVC / amount typing** — zero motion latency (`0ms`); formatting must never lag behind input.
- **Financial table sorting, search filtering, and pagination** — instant swap (`0ms`) so analysts scan numbers without visual nausea.
- **Playful bounce on monetary totals or error states** — avoid rubbery overshoots (`cubic-bezier` y2 > `1`) that undermine financial seriousness.
- **Unprompted hero WebGL meshes on business dashboards** — keep gradient-mesh atmosphere strictly on marketing heroes per `DESIGN.md`, never behind dense billing tables.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
