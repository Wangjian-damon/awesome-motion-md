---
version: "2.0"
id: shopify
name: Shopify
category: E-Commerce & Retail Platforms
scenarios:
  - ecommerce
tagline: High-conversion retail tactility — 180–280ms slide-out cart drawers, crisp SKU variant snaps, and tabular price updates.
tagline_zh: 高转化电商触感 — 180–280ms 丝滑购物车抽屉、利落规格切换与零抖动等宽价格滚动。
primitives_zh:
  - "零宽跳加购态变按钮（state-button）：同格 Grid 叠放加购/处理中/已加购/售罄四态，220ms 干净滑换，最少锁定 400ms"
  - "3D 透视折展浮层与侧滑购物车抽屉（bottom-sheet）：规格菜单从 perspective(640px) rotateX(-16deg) 折展，购物车抽屉沿 translate3d(100%,0,0) 300ms 滑出"
  - "等宽小计滚字（number-flow）：加减数量或优惠码变更时，仅变化数位 240ms 滚动，币种与小数点纹丝不动"
do_not_zh:
  - "加购动画播放期间锁死去结算（Checkout）按钮 — 结账入口任何时刻必须 0ms 可点"
  - "商品网格做慢速 >400ms 整页延迟揭示 — 拖慢下单转化并隐藏商品"
  - "商品图从原位置飞弧线丢进右上角购物车 — 既过时又拖慢连续选品"
personality: retail-conversion-tactility
tone: balanced
platforms:
  - web
  - ios
  - android
pairs_with_design_md: https://getdesign.md/shopify/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#95bf47"
tempo:
  press: 80ms
  micro: 150ms
  enter: 220ms
  panel: 300ms
  max: 360ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.32, 0.72, 0, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.97
  popover_enter: 0.95
  modal_enter: 0.95
mechanics:
  press: arrow-nudge
  popover: perspective-fold
  state_button: slide-clean
  error: micro-nudge
  toast: right-slide
  accordion: mechanical-slide
macro:
  page_transition: modal-scale-down
  scroll: sticky-fade
  data_feedback: tabular-roll
  gesture: snap-sheet
native_mapping:
  ios: "Shop App: crisp SKU tap swap (0ms block checkout) + slide cart sheet + tabular subtotal roll"
  android: "Compose slide-over cart drawer + tabular-nums price updates + inline checkout errors"
  miniprogram: "WeChat Retail MiniProgram: 0ms SKU switch + safe-area cart footer + scaleX loading bars"
budget:
  max_specs: 5
  specs:
    - state-button
    - bottom-sheet
    - number-flow
    - accordion
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Shopify storefront, Shop Pay checkout, and admin merchant UX observations focused on friction-free add-to-cart and checkout trust.
---

# Shopify — MOTION.md

> Independent motion analysis inspired by publicly observable UX across Shopify storefronts, checkout, and merchant tools. Not affiliated with or endorsed by Shopify Inc.

## 1. Motion Philosophy & Tempo

E-commerce motion has one ruthless metric: **never slow down a buyer who is ready to purchase**. Every millisecond builds momentum toward checkout—selecting a size/color variant snaps crisply (`150ms`), hitting Add to Cart holds zero width jump through `Adding… -> Added ✓` (`state-button`), the slide-over cart drawer glides cleanly from the right or bottom (`300ms`), and subtotals roll smoothly in `tabular-nums` (`number-flow`) as quantities change.

This file governs **time, physics, interaction states, and restraint only**. Inherit merchant/Shopify palettes, high-contrast display headlines, and product surfaces untouched from `./DESIGN.md`.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.97)`) |
| Micro state (hover, switch, focus) | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.95`), `opacity` |
| Panel / disclosure / ceiling | `300ms` (max `360ms`) | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `165ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `arrow-nudge`, Popover `perspective-fold` (origin-anchored `scale >= 0.95`, never `scale(0)`), State Button `slide-clean` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `micro-nudge`, Toast `right-slide`, Accordion `mechanical-slide` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `modal-scale-down` · Scroll `sticky-fade` · Data `tabular-roll` · Gesture `snap-sheet`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: Shop App: crisp SKU tap swap (0ms block checkout) + slide cart sheet + tabular subtotal roll
- **Android (`Compose`) & Mini Program**: Compose slide-over cart drawer + tabular-nums price updates + inline checkout errors · WeChat Retail MiniProgram: 0ms SKU switch + safe-area cart footer + scaleX loading bars

## 4. Signature Feel

### 4.1 Zero-Jump Add-to-Cart Button (`state-button`)
- Stack `Add to Cart / Adding… / ✓ Added / Sold Out` inside `display: inline-grid` (`grid-area: 1 / 1`) so sticky buy bars never jump horizontally; enforce `400ms` minimum loading guard.

### 4.2 Slide-Over Cart Drawer & Mobile SKU Sheet (`bottom-sheet`)
- Desktop cart slides in from `translate3d(100%, 0, 0) -> 0` (`300ms`); mobile SKU selector slides up from `translate3d(0, 100%, 0) -> 0` (`300ms`) with `env(safe-area-inset-bottom)` clearance and clean backdrop fade (`200ms`).

### 4.3 Tabular Cart Subtotal Roll (`number-flow`)
- When shoppers increment quantity or apply a discount code, roll only changed digits smoothly (`240ms`) while keeping currency symbols and decimal alignment rock-steady.

### 4.4 3D Perspective-Fold Quick Menu & Shipping Disclosure (`accordion`)
- Unfold quick-action merchant/storefront menus via crisp 3D hinge folding (`perspective(640px) rotateX(-16deg) translateY(-8px)` -> flat `0deg`, `220ms cubic-bezier(0.22, 1, 0.36, 1)`), and keep validation rejections restrained to a subtle `micro-nudge` (`±3px`) without jarring checkout wobble.
- Expand Sizing, Materials, and Shipping sections cleanly via `grid-template-rows: 0fr -> 1fr` (`220ms`) with `inert` applied while collapsed.

## 5. Do NOT Animate & Reduced Motion

- **Blocking the Checkout button while an Add-to-Cart animation plays** — Checkout must always be immediately clickable.
- **Slow `> 400ms` full-page scroll-reveal delays on product grids** — hides buyable merchandise and hurts conversion.
- **Double-tap hover traps on mobile product cards** — always wrap hover-only Quick Add reveals inside `@media (hover: hover)`.
- **Flying thumbnail arcs across the entire viewport** — feels dated and lags behind rapid multi-item shopping.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
