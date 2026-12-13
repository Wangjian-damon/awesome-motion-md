---
version: "1.1"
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

## 1. Motion Philosophy

E-commerce motion has one ruthless metric: **never slow down a buyer who is ready to purchase**. Every millisecond builds momentum toward checkout—selecting a size/color variant snaps crisply (`150ms`), hitting Add to Cart holds zero width jump through `Adding… -> Added ✓` (`state-button`), the slide-over cart drawer glides cleanly from the right or bottom (`300ms`), and subtotals roll smoothly in `tabular-nums` (`number-flow`) as quantities change.

This file governs **time, physics, interaction states, and restraint only**. Inherit merchant/Shopify palettes, high-contrast display headlines, and product surfaces untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Add-to-Cart / variant chip press | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.97)`) |
| SKU swatch / quantity stepper / badge update | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `border-color`, `background-color`, `opacity`, `transform` |
| Quick-view popover / shipping accordion | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`perspective(640px) rotateX(-16deg)` -> `0deg`, `scale(0.95)` -> `1`), `opacity`, `grid-template-rows` |
| Cart drawer / mobile SKU bottom sheet | `300ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform` (`translate3d`), `opacity` |
| Dismiss / drawer close | `200ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Compositor-only**: Slide drawers via `transform: translate3d(...)`, never `right` / `bottom` / `width`. Never write `transition: all`.
- **Checkout safety**: Keep checkout and payment feedback calm and predictable—zero playful bounce on order totals.

## 3. Interaction State Matrix

- **Hover**: Guard product-card secondary image crossfade (`180ms opacity`) and Quick Add reveal strictly inside `@media (hover: hover)` so mobile shoppers never have to double-tap.
- **Active / Press**: `scale(0.97)` (`80ms`) on Add to Cart, Checkout, and SKU chips.
- **Focus (`:focus-visible`)**: High-contrast outer focus ring on size swatches, cart drawer close button, and promo code inputs; trap focus cleanly inside open cart drawers and restore focus on close.
- **Add-to-Cart Async Guard**: Hold `Adding…` state `>= 400ms` once triggered (`aria-disabled="true"` + `aria-busy="true"`) to prevent accidental double quantity additions on slow networks.
- **Mobile Touch & Safe Area**: Enforce `>= 44x44px` on size/quantity buttons and pad sticky mobile Buy Now bars with `env(safe-area-inset-bottom)`.
- **Break-UI Resilience**: Long product titles, variant labels, and discount codes MUST combine `min-w-0` + `truncate`; all prices and subtotals MUST use `font-variant-numeric: tabular-nums`.

## 4. Signature Motion Primitives

### 4.1 Zero-Jump Add-to-Cart Button (`state-button`)
- Stack `Add to Cart / Adding… / ✓ Added / Sold Out` inside `display: inline-grid` (`grid-area: 1 / 1`) so sticky buy bars never jump horizontally; enforce `400ms` minimum loading guard.

### 4.2 Slide-Over Cart Drawer & Mobile SKU Sheet (`bottom-sheet`)
- Desktop cart slides in from `translate3d(100%, 0, 0) -> 0` (`300ms`); mobile SKU selector slides up from `translate3d(0, 100%, 0) -> 0` (`300ms`) with `env(safe-area-inset-bottom)` clearance and clean backdrop fade (`200ms`).

### 4.3 Tabular Cart Subtotal Roll (`number-flow`)
- When shoppers increment quantity or apply a discount code, roll only changed digits smoothly (`240ms`) while keeping currency symbols and decimal alignment rock-steady.

### 4.4 3D Perspective-Fold Quick Menu & Shipping Disclosure (`accordion`)
- Unfold quick-action merchant/storefront menus via crisp 3D hinge folding (`perspective(640px) rotateX(-16deg) translateY(-8px)` -> flat `0deg`, `220ms cubic-bezier(0.22, 1, 0.36, 1)`), and keep validation rejections restrained to a subtle `micro-nudge` (`±3px`) without jarring checkout wobble.
- Expand Sizing, Materials, and Shipping sections cleanly via `grid-template-rows: 0fr -> 1fr` (`220ms`) with `inert` applied while collapsed.

### 4.5 Restrained Cart & Promo Toast (`toast-stack`)
- Confirm promo applied or item removed (`Undo`) via concise bottom toast (`200ms`) without covering the Checkout button.

## 5. Do NOT Animate

- **Blocking the Checkout button while an Add-to-Cart animation plays** — Checkout must always be immediately clickable.
- **Slow `> 400ms` full-page scroll-reveal delays on product grids** — hides buyable merchandise and hurts conversion.
- **Double-tap hover traps on mobile product cards** — always wrap hover-only Quick Add reveals inside `@media (hover: hover)`.
- **Flying thumbnail arcs across the entire viewport** — feels dated and lags behind rapid multi-item shopping.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse cart drawer slides, subtotal digit rolls, and accordion glides to crisp `120ms` opacity/state transitions while keeping full drawer focus trapping and state feedback.
  - `decorative`: Disable promotional hero video loops, marquee banners, and product image zoom hovers.
  - `material`: Freeze sticky translucent buy-bars statically.
- **Cart Focus Trap Pitfall**: Opening a slide-over cart drawer without moving focus into the drawer (and returning focus on `Escape`) leaves keyboard shoppers tabbing blindly behind the backdrop.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Individual Shopify storefronts customize themes heavily (Hydrogen, Dawn, Liquid); this spec captures the high-conversion baseline shared across modern Shopify commerce and Shop Pay flows.
- Native Shop App 3D parcel tracking maps are platform-specific capabilities outside web CSS.

### Verification Gate
- [ ] Routine storefront transitions stay `<= 360ms`, cart drawers animate via `translate3d` (never `right`/`width`), and all prices enforce `tabular-nums`.
- [ ] Sticky mobile buy bars include `env(safe-area-inset-bottom)`, `:hover` stays inside `@media (hover: hover)`, and `prefers-reduced-motion: reduce` disables travel cleanly.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
