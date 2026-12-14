---
version: "2.0"
id: linear
name: Linear
category: Developer Tools & SaaS
scenarios:
  - saas-dashboard
tagline: Surgical keyboard-first precision — 120–180ms zero-overshoot transitions, instant list focus, and zero wasted frames.
tagline_zh: 手术刀级键盘优先精密手感 — 120–180ms 零过冲过渡、列表瞬时切换与零冗余帧。
primitives_zh:
  - "指令面板（command-palette）：顶部 16vh 锚定防止过滤时输入框上下跳动，前缀筛选与 ↑↓ 焦点 0ms 瞬切"
  - "零宽跳态变按钮（state-button）：同格 Grid 叠放四态文案，120ms 原地透明直换，报错仅闪红边不摇晃"
  - "极速贴点菜单（anchor-popover）：transform-origin 对齐触发角，scale(0.98) 160ms 无模糊零过冲弹出"
do_not_zh:
  - "方向键或 J/K 列表行焦点移动 — 必须 0ms 瞬切，禁止滑动高亮条拖影"
  - "实时搜索与筛选结果重排 — 必须 0ms 立即落定，不做 FLIP 洗牌延迟"
  - "批量复选框、状态切换与优先级徽章 — 瞬切或 <=80ms 变色，严禁弹跳"
personality: surgical-precision
tone: restrained
platforms:
  - web
  - desktop
pairs_with_design_md: https://getdesign.md/linear/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#5e6ad2"
tempo:
  press: 70ms
  micro: 120ms
  enter: 160ms
  panel: 220ms
  max: 260ms
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985
  popover_enter: 0.98
  modal_enter: 0.97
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
native_mapping:
  ios: "UIViewPropertyAnimator easeOut(0.16) / SwiftUI .snappy(duration: 0.16, extraBounce: 0)"
  android: "Compose tween(160, CubicBezierEasing(0.16f, 1f, 0.3f, 1f)), instant state swap"
  miniprogram: "WXSS compositor transform/opacity <=160ms; 0ms tab & list triage; env(safe-area-inset-bottom)"
budget:
  max_specs: 5
  specs:
    - command-palette
    - state-button
    - anchor-popover
    - toast-stack
    - scroll-fade
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Linear web interface observations, published keyboard-first design engineering essays, and compositor-only timing verification.
---

# Linear — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Linear. Not affiliated with or endorsed by Linear Orbit, Inc.

## 1. Motion Philosophy & Tempo

Linear feels fast not because it skips polish, but because **every millisecond of motion earns its place**. Animations behave like precision hardware detents: aggressive front-loaded deceleration (`cubic-bezier(0.16, 1, 0.3, 1)`), zero elastic overshoot, and a strict `260ms` ceiling on routine UI choreography.

Motion serves one job: orienting spatial hierarchy (where a command palette, popover, or toast came from) without ever delaying a keyboard power user. High-frequency navigation—moving across issue rows, filtering queries, switching views—stays instantaneous (`0ms`).

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `70ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.985)`) |
| Micro state (hover, switch, focus) | `120ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `160ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`>= 0.98`), `opacity` |
| Panel / disclosure / ceiling | `220ms` (max `260ms`) | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `120ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `flat-detent`, Popover `snap-sharp` (origin-anchored `scale >= 0.98`, never `scale(0)`), State Button `crisp-swap` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `border-flash`, Toast `compact-bottom`, Accordion `crisp-snap` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `instant-swap` · Scroll `none` · Data `instant-rows` · Gesture `none`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: UIViewPropertyAnimator easeOut(0.16) / SwiftUI .snappy(duration: 0.16, extraBounce: 0)
- **Android (`Compose`) & Mini Program**: Compose tween(160, CubicBezierEasing(0.16f, 1f, 0.3f, 1f)), instant state swap · WXSS compositor transform/opacity <=160ms; 0ms tab & list triage; env(safe-area-inset-bottom)

## 4. Signature Feel

### 4.1 Command Palette (`command-palette`)
- Anchor vertically at `padding-top: min(16vh, 120px)` instead of dead center so filtering items never makes the search bar bounce vertically.
- Enter from `opacity: 0; transform: translate3d(0, -8px, 0) scale(0.96)` in `160ms cubic-bezier(0.16, 1, 0.3, 1)` (`transform-origin: 50% 0%`); backdrop fades in `120ms`.

### 4.2 Zero-Shift Crisp Action Button (`state-button`)
- Place `idle`, `loading`, `success`, and `error` labels in the same CSS Grid cell (`grid-area: 1 / 1`) so button width stays pixel-identical across states.
- Swap labels with a **crisp in-place opacity crossfade (`120ms`, ZERO vertical rolling or blur)** so rapid actions feel surgical and quiet.

### 4.3 Trigger-Anchored Razor Snap Menu (`anchor-popover`)
- Align `transform-origin` to the trigger corner (`top right`, `top left`, or `bottom left`).
- Snap in from `scale(0.98) translateY(-2px)` + `opacity: 0` in `150ms` with zero blur and zero overshoot; dismiss in `110ms`. Never start from `scale(0)`.

### 4.4 Stacked Undo Toasts (`toast-stack`)
- Cap visible stack to `3` front-to-back layers (`scale(1)`, `0.95`, `0.90`; `8px` vertical peek), expanding smoothly on `@media (hover: hover)` pointer enter.
- New toasts slide `12px` along Y + `opacity: 0 -> 1` in `200ms`; swipe dismissal uses velocity threshold `>= 0.5px/ms` or `> 30%` width.

## 5. Do NOT Animate & Reduced Motion

- **Arrow-key / `J`/`K` row focus movement** — MUST be instant (`0ms`); a sliding highlight bar lags behind rapid keyboard triage.
- **Live search & filter re-ordering** — MUST settle immediately (`0ms`) without shuffling rows through FLIP delays.
- **Bulk checkboxes, status toggles, and priority badges** — instant feedback or `<= 80ms` color swap only; no confetti or pop bounce.
- **Main workspace view / sidebar route switches** — swap content cleanly at `0ms` so the app feels native-fast.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
