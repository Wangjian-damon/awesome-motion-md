---
version: "1.1"
id: family
name: Family App
category: Consumer Apps & Micro-Interactions
scenarios:
  - mobile-app
tagline: Design-engineering micro-interaction benchmark — fluid-height trays, zero-jump state buttons, and soft continuous pill morphs.
tagline_zh: 设计工程界微交互天花板 — 流体高度托盘、零宽跳态变按钮与丝滑连续形变胶囊。
primitives_zh:
  - "流体高度多步托盘（fluid-height）：首帧静默零展开，多步切换时外层容器沿 cubic-bezier(0.32, 0.72, 0, 1)（320ms）平滑自适应高度"
  - "垂直微糊滚字态变按钮（state-button）：退场 ±0.7em 160ms + 模糊 2px，入场 240ms，四态叠放同一 Grid 零宽跳"
  - "三层景深 Sonner 堆叠提示（toast-stack）：最多展示 3 层（scale 1/0.95/0.90），悬停平滑展开，支持高速滑扫关闭"
do_not_zh:
  - "首次挂载从 0px 展开高度 — 流体容器必须在首帧以自然高度静默出现"
  - "切换按钮文案时过渡 button width — 严禁宽度抖动挤动邻近控件"
  - "数字/PIN 快速输入时强加动画队列或对金额使用过度 Q 弹阻尼"
personality: fluid-tactile-craft
tone: balanced
platforms:
  - ios
  - web
pairs_with_design_md: https://getdesign.md/apple/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#3b82f6"
tempo:
  press: 80ms
  micro: 160ms
  enter: 240ms
  panel: 320ms
  max: 380ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.32, 0.72, 0, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.95
  popover_enter: 0.92
  modal_enter: 0.93
mechanics:
  press: squishy-spring
  popover: blur-morph
  state_button: vertical-blur-roll
  error: micro-nudge
  toast: stacked-sonner
  accordion: blur-reveal
macro:
  page_transition: directional-push
  scroll: smart-lock-36px
  data_feedback: tabular-roll
  gesture: snap-sheet
spring:
  response: 0.32
  damping_ratio: 0.86
budget:
  max_specs: 5
  specs:
    - fluid-height
    - state-button
    - dynamic-pill
    - toast-stack
    - anchor-popover
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Family wallet UI walkthroughs, published Benji Taylor & Emil Kowalski design engineering essays on fluid trays and state buttons.
---

# Family App — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Family App and published design engineering breakdowns. Not affiliated with or endorsed by Avara / Family.

## 1. Motion Philosophy

Family is widely treated by design engineers as the modern benchmark for **warm, continuous micro-interactions**. Rather than cutting between disconnected modals, a single bottom tray smoothly adapts its height between multi-step flows, action buttons crossfade labels in place with zero width jump, and status pills morph organically from idle to confirmation.

Every transition uses a silk-smooth heavily damped curve (`cubic-bezier(0.32, 0.72, 0, 1)` for structural morphs, `cubic-bezier(0.22, 1, 0.36, 1)` for reveals): **expressive and tactile without ever feeling gimmicky or slow**.

This file governs **time, physics, interaction states, and restraint only**. Inherit colors, rounded geometry, and typography untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Tactile press | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.96)`) |
| Label exit / micro highlight | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `transform`, `background-color` |
| State button enter / pill morph / popover | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`scale(0.95)` -> `1`), `opacity`, `filter` (`blur(2px -> 0)`) |
| Fluid tray height / step morph | `320ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, measured wrapper container |
| Exit / collapse | `160ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Exit faster than enter**: Outgoing button/tray copy exits in `160ms` while incoming copy enters in `240ms`, preventing muddy text overlap mid-crossfade.
- **No `transition: all` and no `scale(0)`**: Always specify exact properties and start popovers/trays from `>= scale(0.95)`.

## 3. Interaction State Matrix

- **Hover**: Wrap all `:hover` effects in `@media (hover: hover)`; use soft background/contrast tints instead of jittery upward card hops.
- **Active / Press**: `scale(0.96)` (`80ms`) on pill buttons and interactive rows, giving every tap unmistakable physical acknowledgement.
- **Focus (`:focus-visible`)**: Clean `2px` ring offset outside rounded pill edges; never strip outlines on step dialogs.
- **Async States (`idle -> loading -> success / error`)**: Enforce `400ms` minimum loading dwell so fast confirmations never flicker a single-frame spinner; guard re-submission with `aria-disabled="true"` + `aria-busy="true"`.
- **Break-UI Resilience**: Long wallet addresses, token names, or memo fields MUST combine `min-w-0` + `truncate` and `tabular-nums` for balances; keep mobile buttons `>= 44x44px`.

## 4. Signature Motion Primitives

### 4.1 Fluid-Height Multi-Step Tray (`fluid-height`)
- Measure an inner content wrapper via `ResizeObserver` and transition outer container smoothly over `300–320ms cubic-bezier(0.32, 0.72, 0, 1)` as users step between views (e.g., Review -> Confirm -> Receipt).
- Suppress transition on first mount (`first-frame silent guard`) so initial render never awkwardly unfolds from `0px`.

### 4.2 Zero-Width-Jump State Button (`state-button`)
- Stack all 4 states inside `display: inline-grid` (`grid-area: 1 / 1`); outgoing label translates `-0.7em` + `blur(2px)` in `160ms`, incoming label enters from `+0.7em` in `240ms`.
- Enforce `400ms` minimum loading, `1600ms` success hold, `2400ms` error hold (click-to-retry immediately), and damped `±4px` independent `translate` error shake.

### 4.3 Continuous Dynamic Pill (`dynamic-pill`)
- Transition status indicators (`Idle -> Processing -> Confirmed`) inside one continuous pill geometry (`240ms`) with subtle status-dot pulse and crisp copy crossfade.

### 4.4 Depth-Layered Toast Stack (`toast-stack`)
- Stack up to `3` toasts with subtle scale progression (`1`, `0.95`, `0.90`) and `8px` vertical reveal; expand smoothly on hover and support horizontal swipe dismissal (`>= 0.5px/ms`).

### 4.5 Silky Blur-Morph Popover (`anchor-popover`)
- Reveal popovers from `scale(0.92) translateY(-4px)` + `filter: blur(5px -> 0)` at the trigger corner (`240ms cubic-bezier(0.32, 0.72, 0, 1)`), flipping cleanly near viewport bounds.

## 5. Do NOT Animate

- **Initial height unfold from `0px` on first mount** — fluid containers must open silently at their natural first-frame height.
- **Button width resizing when swapping labels** — never animate `width` across loading/success states; stack in CSS Grid.
- **Rapid keyboard/PIN digit entry** — digits register immediately (`0ms`) with crisp tactile dot feedback only.
- **Over-bouncing wallets or balances** — keep financial amounts calm and critically damped (`dampingRatio ~0.86`).

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Remove vertical label slides, `blur(2px)`, error shake, and tray height glide (`1ms` opacity/state swap); switch spinner rotation to a `1.2s` gentle opacity pulse.
  - `decorative`: Off completely.
  - `material`: Freeze translucent sheets statically.
- **Unmounted Async Pitfall**: Always clear loading/reset timers on component unmount (`alive` flag) so delayed async resolutions never mutate detached DOM nodes.
- **Hidden Focus Pitfall**: Keep `aria-hidden="true"` on non-active state button labels and `inert` on hidden tray steps.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Family's native iOS app leverages SwiftUI matchedGeometryEffect and Core Haptics micro-ticks that cannot be reproduced identically in browser CSS; this spec translates the exact visual choreography to cross-platform web/mobile equivalents.
- Some custom gesture sheets inside authenticated wallet flows are approximated from public demos and design engineering talks.

### Verification Gate
- [ ] State button width changes by `0px` across all 4 states and enforces `>= 400ms` min loading without dropping keyboard focus.
- [ ] Fluid tray suppresses first-frame mount animation and transitions smoothly between step heights (`<= 380ms`).
- [ ] All `:hover` rules sit inside `@media (hover: hover)` and `prefers-reduced-motion: reduce` disables displacement and blur.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
