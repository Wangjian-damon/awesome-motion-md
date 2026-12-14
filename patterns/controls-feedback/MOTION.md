---
version: "2.0"
kind: pattern
id: controls-feedback
name: Controls & Feedback
name_zh: 基础控件与交互反馈
tagline: Tactile press physics spectrum, trigger-anchored popovers, depth-stacked toasts, warm-up tooltip groups, and graded error cues.
tagline_zh: 三档按压触感光谱、触发角锚定弹出菜单、三层景深堆叠通知、400ms→0ms 热身提示组与分级错态反馈。
tier: core
tone: balanced
platforms:
  - web
  - desktop
  - ios
  - android
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#5e6ad2"
related_brands:
  - linear
  - duolingo
  - apple
  - stripe
  - figma
tempo:
  press: 75ms
  micro: 130ms
  enter: 180ms
  panel: 260ms
  max: 360ms
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.22, 1, 0.36, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
native_mapping:
  ios: "UIKit button scale(0.95) detent + SwiftUI Menu corner spring + Top toast pill"
  android: "Compose indication scale/ripple + DropdownMenu corner expand + Snackbar host"
  miniprogram: "WXSS :active button feedback + centered translucent Toast HUD + zero sticky hover"
budget:
  max_specs: 5
  specs:
    - tactile-press-spectrum
    - anchor-popover
    - toast-stack
    - tooltip-warmup-group
    - error-gradient
primitives_zh:
  - "三档触感按压光谱（tactile-press-spectrum）：区分极简棘轮（scale 0.985 / 70ms）、3D 实体键帽下沉（translateY 3px）与苹果压感回弹（scale 0.95）"
  - "触发角锚定菜单（anchor-popover）：严格将 transform-origin 设在触发角，从 scale(0.88–0.98) 轻快展开（严禁从 center 或 scale(0) 弹起）"
  - "三层景深堆叠通知（toast-stack）：最多保留 3 层（scale 1 / 0.95 / 0.90），悬停顺滑扇形展开，支持拖拽速度阈值滑动关闭"
  - "工具栏热身提示组（tooltip-warmup-group）：首个悬停静默等待 400ms，热身后 300ms 窗口内划过相邻图标 0ms 秒切提示框"
  - "分级报错光谱（error-gradient）：效率工具用零抖动红边脉冲，支付交互用单次 ±3px 微震，消费应用才用弹性晃动"
do_not_zh:
  - "弹窗或下拉菜单使用 transform: scale(0) 或居中放大 — 丢失空间来源指向且显廉价"
  - "无 @media (hover: hover) 保护的 :hover 悬停变色或阴影 — 移动端点击后会卡死粘滞高亮"
  - "使用 CSS transition: all 敷衍按钮或开关过渡 — 容易误带宽高与阴影重绘"
  - "无上限连弹十几条 Toast 通知占满整屏 — 超过 3 层必须折叠或淘汰最旧卡片"
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Direct comparison of Linear Command controls, Figma instrument dock, Apple Liquid Glass popovers, Stripe buttons, and Duolingo 3D keys.
---

# Controls & Feedback — MOTION.md

> Functional domain pattern for buttons, dropdown menus, tooltips, stacked toasts, and state toggles. Preserve surface colors, shadows, and border radii from `./DESIGN.md`.

## 1. Motion Philosophy

Core UI controls are touched hundreds of times a day. Their motion must stay **crisp, localized to the trigger, and aligned with the product's personality**—never slow, never bloated, and never blocking the user's next click. Pairing the right press depth, popover anchor origin, and error gravity makes an application feel deliberately engineered rather than AI-templated.

All colors, shadows, fonts, and borders are inherited untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Button press detent | `65–85ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95–0.985)` or `translateY(3px)`) |
| Hover tint / icon swap | `100–130ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `background-color`, `border-color`, `opacity` |
| Trigger-anchored popover | `150–200ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`>= 0.88`), `opacity` |
| Stacked toast enter/shift | `200–240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity` |
| Tooltip warm-up threshold | `400ms -> 0ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform`, `opacity` |

- **Exit faster than enter**: Dismissing a popover or tooltip should complete in `~70%` of its entrance duration using `ease-out` / clean exit deceleration.
- **No `scale(0)`**: Popovers and menus ALWAYS start from `0.88–0.98` paired with trigger-aligned `transform-origin`.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlay / Container Strategy | Touch & Safe Area Guardrails | Runtime & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** | Strict `@media (hover: hover)`; keyboard focus parity | Corner-anchored overlays / instant tables | Precision mouse & keyboard shortcut flow | Passive scroll + compositor transforms `<=360ms` |
| **Mobile Web / H5** | Zero sticky `:hover`; clean `:active` tap highlight | Bottom ActionSheet for multi-select drawers | `>=44×44px` hit targets + `env(safe-area-inset-bottom)` | Bind BOTH `pointerup` & `pointercancel` cleanly |
| **Native (`ios` / `android`)** | Spring velocity handoff & hardware haptics | Platform native sheets & shared transitions | Velocity-projected detents & edge-back swipe | UIKit button scale(0.95) detent + SwiftUI Menu corner spring + Top toast pill; Compose indication scale/ripple + DropdownMenu corner expand + Snackbar host |
| **Mini Program** | `.hover-class` active tap only | Fixed bottom drawer + mask `catchtouchmove` | Mandatory `env(safe-area-inset-bottom)` clearance | **WXSS :active button feedback + centered translucent Toast HUD + zero sticky hover** |

- **Hover**: Wrap EVERY `:hover` rule inside `@media (hover: hover)` so touch taps never stick highlights. Keep hover shifts subtle and compositor-clean.
- **Active / Press**: Choose deliberately across the product's tone: crisp flat micro-detent (`scale(0.985)`), physical 3D key sink (`translateY(3px)`), or weighted squeeze (`scale(0.95)`).
- **Focus (`:focus-visible`)**: Crisp `0ms` onset outline offset `2px` from the control edge; return focus unconditionally when dismissing popovers via `Escape` or menu item selection.
- **Async Loading**: Overlay state labels in `grid-area: 1 / 1` so buttons never change width; enforce a minimum `400ms` spinner hold before returning `success`/`error`.
- **Toast & Error States**: Cap simultaneous stacked toasts at 3; calibrate errors (`border-flash`, `micro-nudge`, `playful-tilt-shake`) to the product's register.
- **Break-UI Resilience**: Toast messages and menu labels MUST use `min-w-0` + `truncate`; icon-only close/action buttons MUST provide explicit `aria-label`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Physics & Spec | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `flat-detent` (`0.985`), `3d-key-sink` (`3px`), or `squishy-spring` | `65–90ms` | Scope `:hover` in `@media (hover: hover)`; keep `>=44px` hit box on mobile |
| Controls | Split Button & Dropdown Trigger | Main Click vs Caret Menu | Main action fires `75ms` detent independently; caret rotates `180deg` (`160ms`) and anchors menu | `75ms` / `160ms` | Separate keyboard focus targets with explicit `aria-label` on menu caret |
| Controls | Zero-Jump State Button | Async `loading -> ok/err` | 4 slots stacked inside `grid-area: 1/1`; `>=400ms` anti-flash | `160ms` | Zero width bounce across states; focus stays anchored via `aria-disabled` |
| Controls | Copy-to-Clipboard Icon Morph | Click Copy -> Copied | Swap copy glyph to checkmark (`scale 0.86->1` + `opacity`, `160ms`), revert after `1600ms` | `160ms` `enter` | Announce `"Copied"` via `aria-live="polite"`; zero button width jump |
| Controls | Destructive Confirm / Hold-to-Confirm | Click Delete / Press-and-Hold | Inline 2-step `"Delete -> Confirm?"` width-locked swap OR `scaleX` hold fill (`600ms` hold cancels cleanly on early release) | `160ms` swap | Mandatory keyboard confirm path alongside pointer press-and-hold |
| Controls | Popover / Dropdown Menu | Trigger / Dismiss | `transform-origin` locked to trigger corner (`scale 0.88–0.98 -> 1`) | `150–200ms` | Never use `scale(0)`; `Esc` restores exact trigger focus |
| Controls | Context Menu (Right-Click / Long-Press) | Pointer Coordinates Open | Flip `transform-origin` cleanly away from viewport edges (`scale 0.94 -> 1`) | `140ms` in / `100ms` out | Always compute edge flip before reveal; `Esc` closes cleanly |
| Controls | Toolbar Tooltip Group | Cold -> Warm Sibling Hover | `400ms` initial hover delay -> **`0ms`** instant swap across `300ms` window | `400ms -> 0ms` | Clear timers on `pointerleave` and `blur` |
| Controls | Stacked Toast (Sonner) | Push / Hover / Swipe | Cap `<=3` layers (`scale 1 / 0.95 / 0.90`); hover fans smoothly | `200–240ms` | Must include `aria-label` close trigger & swipe-velocity dismiss |
| Controls | Inline Alert Banner | Mount / Dismiss | Expand/collapse cleanly via CSS `grid-template-rows: 0fr -> 1fr` + `opacity` | `180ms` `enter` | Set `inert` while collapsed; never abruptly teleport content underneath |
| Controls | Notification Badge / Counter Dot | Unread Increment | Crisp `tabular-nums` increment pop (`scale 0.85 -> 1.08 -> 1`, `200ms`) — **zero idle pulse** | `200ms` `enter` | Never loop continuous pulse animations on resting nav badges |
| Controls | Progress Bar (Determinate / Indeterminate) | Task Progress Update | Determinate drives `transform: scaleX(p)`; indeterminate glides bounded highlight via `translateX` | `200ms` `move` | Expose `role="progressbar"` + `aria-valuenow`; pause sweep in reduced motion |
| Controls | Floating Action Button (FAB) Speed-Dial | Expand / Collapse Actions | Main FAB rotates `45deg` (`180ms`); child actions stagger `<=25ms` via `translateY(10px)->0` | `180–220ms` | Pad above `env(safe-area-inset-bottom)`; `inert` on collapsed action items |

## 5. Signature Motion Primitives

### 5.1 Tactile Press Spectrum (`tactile-press-spectrum`)
- Calibrate `:active` physics to product personality: `flat-detent` (`70ms`, productivity), `3d-key-sink` (`75ms` collapsing `4px` bottom lip, consumer/gamified), or `squishy-spring` (`90ms`, expressive native).

### 5.2 Trigger-Anchored Popover (`anchor-popover`)
- Pin `transform-origin` directly to the invoking corner (`top right`, `bottom left`, etc.) and scale from `0.88–0.98` + subtle `2–4px` Y offset (`150–200ms`).
- Reset transitions cleanly across dynamic re-open triggers so menus never fly in from stale coordinates.

### 5.3 3-Layer Stacked Toasts (`toast-stack`)
- Stack up to 3 notifications with decreasing scale (`1.0`, `0.95`, `0.90`) and `8px` vertical offset; smoothly fan out on `@media (hover: hover)` pointer entry.

### 5.4 Warm-Up Tooltip Group (`tooltip-warmup-group`)
- Guard toolbar tooltips behind an initial `400ms` dwell timer so fast pointer passes stay clutter-free; once warm, keep a `300ms` cooldown window where sibling buttons show tooltips at `0ms` lag.

### 5.5 Error Feedback Gradient (`error-gradient`)
- Match error expression strictly to user context: silent `border-flash` (`180ms`) for high-focus enterprise dashboards, `micro-nudge` (`±3px`) for balanced SaaS, and `playful-tilt-shake` (`±7px`) only for forgiving consumer flows.

## 6. Do NOT Animate

- **`scale(0)` or centered popups** that detach a dropdown menu from its button.
- **Unscoped `:hover` transitions** outside `@media (hover: hover)`.
- **`transition: all`** or width/height animations on stateful buttons.
- **Stacked toast flooding (> 3 cards)** that obscures primary workspace actions.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Replace spatial scales/translates with `1ms` crisp opacity state changes, preserving focus rings, aria states, and toast dismiss controls.
  - `decorative`: Off completely.
  - `material`: Freeze translucent glass dropdown backdrops to solid high-contrast panels.
- **Sticky Tooltip Overlap Pitfall**: Always clear pending open timers on `pointerleave` and `blur` so two tooltips never overlap when a user scrubs rapidly across an icon dock.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Browser `<dialog>` top-layer `::backdrop` transitions require `@starting-style` in modern Chromium/Safari or graceful opacity fallbacks on older engines.

### Verification Gate
- [ ] Every dropdown sets trigger-corner `transform-origin` and starts at scale `>= 0.88`.
- [ ] Closing popovers via `Escape` or menu item click restores focus to the trigger button.
- [ ] Toolbar tooltips demonstrate clean 400ms cold delay and 0ms sibling switching.
- [ ] Static audit passes cleanly:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
