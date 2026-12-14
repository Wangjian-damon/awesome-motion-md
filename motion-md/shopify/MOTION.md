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
forms:
  input_focus: float-label
  toggle: flat-slide
  select: fold-menu
  slider_stepper: tabular-detent
  upload: scaleX-progress
  validation: inline-grid-0fr
canvas:
  dnd: none
  selection: none
  shortcuts: none
spatial_3d: off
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

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; arrow-nudge press (`80ms`); crisp `0ms` `:focus-visible` | Subtle 3D perspective fold dropdown (220ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `none` | Native wheel (scroll: `sticky-fade`); data: `tabular-roll`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`300ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `snap-sheet`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | Shop App: crisp SKU tap swap (0ms block checkout) + slide cart sheet + tabular subtotal roll; Compose slide-over cart drawer + tabular-nums price updates + inline checkout errors | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WeChat Retail MiniProgram: 0ms SKU switch + safe-area cart footer + scaleX loading bars** |

- **Hover**: Guard product-card secondary image crossfade (`180ms opacity`) and Quick Add reveal strictly inside `@media (hover: hover)` so mobile shoppers never have to double-tap.
- **Active / Press**: `scale(0.97)` (`80ms`) on Add to Cart, Checkout, and SKU chips.
- **Focus (`:focus-visible`)**: High-contrast outer focus ring on size swatches, cart drawer close button, and promo code inputs; trap focus cleanly inside open cart drawers and restore focus on close.
- **Add-to-Cart Async Guard**: Hold `Adding…` state `>= 400ms` once triggered (`aria-disabled="true"` + `aria-busy="true"`) to prevent accidental double quantity additions on slow networks.
- **Mobile Touch & Safe Area**: Enforce `>= 44x44px` on size/quantity buttons and pad sticky mobile Buy Now bars with `env(safe-area-inset-bottom)`.
- **Break-UI Resilience**: Long product titles, variant labels, and discount codes MUST combine `min-w-0` + `truncate`; all prices and subtotals MUST use `font-variant-numeric: tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `arrow-nudge` press (`scale(0.97)`) + `@media (hover: hover)` tint | `80ms` / `150ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `150ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `150ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `slide-clean` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `220ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms typing + compact floating/lifting label transform (translateY + scale) | `0ms` type / `150ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: subtle 3D fold list on Desktop; ActionSheet on Mobile | `220ms` desk / `300ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout | `0ms` scrub / `80ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: compositor scaleX progress bar (no width reflow) | `150ms`–`220ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `micro-nudge` / `inline-grid-0fr` | `150ms` / `360ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)) | `220ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `perspective-fold` (`scale(0.95) -> 1`, trigger corner origin) | `220ms` in / `150ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.95)` (modal-scale-down) with `inert` scrim | `220ms`–`300ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `300ms` `cubic-bezier(0.32, 0.72, 0, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `right-slide` capped at `<=3` visible cards | `220ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Background canvas recedes to `scale(0.95)` | `220ms` | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `150ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `mechanical-slide` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `300ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Inline keyboard hints only; filter list `0ms` | `220ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `300ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`150ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `tabular-roll`; `scaleY` bars & `stroke-dashoffset` arcs | `220ms`–`360ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `sticky-fade` (zero scroll hijacking; `once: true`) | `0ms` scrub / `300ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `snap-sheet` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `300ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `220ms`–`360ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Zero-Jump Add-to-Cart Button (`state-button`)
- Stack `Add to Cart / Adding… / ✓ Added / Sold Out` inside `display: inline-grid` (`grid-area: 1 / 1`) so sticky buy bars never jump horizontally; enforce `400ms` minimum loading guard.

### 5.2 Slide-Over Cart Drawer & Mobile SKU Sheet (`bottom-sheet`)
- Desktop cart slides in from `translate3d(100%, 0, 0) -> 0` (`300ms`); mobile SKU selector slides up from `translate3d(0, 100%, 0) -> 0` (`300ms`) with `env(safe-area-inset-bottom)` clearance and clean backdrop fade (`200ms`).

### 5.3 Tabular Cart Subtotal Roll (`number-flow`)
- When shoppers increment quantity or apply a discount code, roll only changed digits smoothly (`240ms`) while keeping currency symbols and decimal alignment rock-steady.

### 5.4 3D Perspective-Fold Quick Menu & Shipping Disclosure (`accordion`)
- Unfold quick-action merchant/storefront menus via crisp 3D hinge folding (`perspective(640px) rotateX(-16deg) translateY(-8px)` -> flat `0deg`, `220ms cubic-bezier(0.22, 1, 0.36, 1)`), and keep validation rejections restrained to a subtle `micro-nudge` (`±3px`) without jarring checkout wobble.
- Expand Sizing, Materials, and Shipping sections cleanly via `grid-template-rows: 0fr -> 1fr` (`220ms`) with `inert` applied while collapsed.

### 5.5 Restrained Cart & Promo Toast (`toast-stack`)
- Confirm promo applied or item removed (`Undo`) via concise bottom toast (`200ms`) without covering the Checkout button.

## 6. Do NOT Animate

- **Blocking the Checkout button while an Add-to-Cart animation plays** — Checkout must always be immediately clickable.
- **Slow `> 400ms` full-page scroll-reveal delays on product grids** — hides buyable merchandise and hurts conversion.
- **Double-tap hover traps on mobile product cards** — always wrap hover-only Quick Add reveals inside `@media (hover: hover)`.
- **Flying thumbnail arcs across the entire viewport** — feels dated and lags behind rapid multi-item shopping.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse cart drawer slides, subtotal digit rolls, and accordion glides to crisp `120ms` opacity/state transitions while keeping full drawer focus trapping and state feedback.
  - `decorative`: Disable promotional hero video loops, marquee banners, and product image zoom hovers.
  - `material`: Freeze sticky translucent buy-bars statically.
- **Cart Focus Trap Pitfall**: Opening a slide-over cart drawer without moving focus into the drawer (and returning focus on `Escape`) leaves keyboard shoppers tabbing blindly behind the backdrop.

## 8. Known Gaps & Verification Gate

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
