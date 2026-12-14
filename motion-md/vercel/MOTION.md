---
version: "2.0"
id: vercel
name: Vercel
category: Developer Tools & Cloud
scenarios:
  - saas-dashboard
tagline: Razor-sharp monochrome minimalism — 140–200ms hairline feedback, zero-bounce deployment transitions, and quiet log streaming.
tagline_zh: 极简黑白开发者精密感 — 140–200ms 极细描边反馈、零弹跳部署状态与克制日志流。
primitives_zh:
  - "零弹跳极简 Tab 指示器（tabs-direction）：指示胶囊 180ms 水平滑移，而面板内容坚持 0ms 瞬切零拖沓"
  - "三层景深 Sonner 堆叠提示（toast-stack）：前端主通知清晰在前、后两张缩微 0.95/0.90 潜伏，悬停平滑散开"
  - "零宽跳部署与复制态变按钮（state-button）：同格 Grid 叠放状态，140ms 退场 180ms 入场并锁定至少 400ms"
do_not_zh:
  - "Tab 正文面板加滑动/淡入切页 — 仅动指示器，内容必须 0ms 瞬切"
  - "构建日志流无脑锁死滚动条或筛选环境变量加列表重排动画（0ms 更新）"
  - "彩色光斑背景、霓虹描边或弹簧过冲（破坏 Geist 黑白精密感）"
personality: monochrome-precision
tone: restrained
platforms:
  - web
pairs_with_design_md: https://getdesign.md/vercel/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#171717"
tempo:
  press: 75ms
  micro: 140ms
  enter: 180ms
  panel: 240ms
  max: 300ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985
  popover_enter: 0.97
  modal_enter: 0.97
mechanics:
  press: flat-detent
  popover: snap-sharp
  state_button: crisp-swap
  error: border-flash
  toast: stacked-sonner
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: sticky-fade
  data_feedback: instant-rows
  gesture: none
native_mapping:
  ios: "Mobile dashboard web/PWA: crisp <=240ms hairline fades + 0ms tab/log stream switches"
  android: "Compose monochrome bottom sheet + 36dp smart scroll lock on build logs"
  miniprogram: "WXSS crisp 160ms hairline state transitions + 0ms route/deployment status tab switches"
budget:
  max_specs: 5
  specs:
    - state-button
    - tabs-direction
    - toast-stack
    - anchor-popover
    - scroll-fade
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Vercel & Geist UI observations (Sonner toast stack, hairline tab indicators, instant deployment dashboards, zero-overshoot controls).
---

# Vercel — MOTION.md

> Independent motion analysis inspired by publicly observable UX across Vercel and Geist interfaces. Not affiliated with or endorsed by Vercel Inc.

## 1. Motion Philosophy & Tempo

Vercel's motion language embodies **engineered quietness**. In a stark black-and-white Geist environment with `1px` hairlines, excessive motion looks instantly loud and cheap. Transitions stay tightly bounded (`140–200ms`), critically damped with zero elastic overshoot, and strictly serve state clarity—sliding a crisp tab indicator, revealing a deployment popover from its trigger, or stacking calm Sonner-style notifications.

This file governs **time, physics, interaction states, and restraint only**. Inherit Geist typography, stark `#ffffff` / `#171717` surfaces, and `#0070f3` accents untouched from `./DESIGN.md`.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.985)`) |
| Micro state (hover, switch, focus) | `140ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `180ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.97`), `opacity` |
| Panel / disclosure / ceiling | `240ms` (max `300ms`) | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `135ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `flat-detent`, Popover `snap-sharp` (origin-anchored `scale >= 0.97`, never `scale(0)`), State Button `crisp-swap` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `border-flash`, Toast `stacked-sonner`, Accordion `crisp-snap` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `instant-swap` · Scroll `sticky-fade` · Data `instant-rows` · Gesture `none`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: Mobile dashboard web/PWA: crisp <=240ms hairline fades + 0ms tab/log stream switches
- **Android (`Compose`) & Mini Program**: Compose monochrome bottom sheet + 36dp smart scroll lock on build logs · WXSS crisp 160ms hairline state transitions + 0ms route/deployment status tab switches

## 4. Signature Feel

### 4.1 Zero-Jump Deploy & Copy Button (`state-button`)
- Stack `idle / loading / success / error` inside one CSS Grid cell (`grid-area: 1 / 1`) with `140ms` exit / `180ms` enter and `>= 400ms` min loading guard.

### 4.2 Directional Hover & Active Tab Pill (`tabs-direction`)
- Glide a subtle neutral pill or hairline underline between adjacent project tabs (`Overview / Deployments / Logs / Settings`) using `transform` (`180ms cubic-bezier(0.22, 1, 0.36, 1)`), while swapping tab content immediately (`0ms`).

### 4.3 Stacked Notification Toasts (`toast-stack`)
- Stack up to `3` crisp Geist/Sonner-style notifications with front-to-back depth scaling (`1`, `0.95`, `0.90`), expanding cleanly on hover and dismissing smoothly via horizontal swipe.

### 4.4 Trigger-Anchored Dropdown (`anchor-popover`)
- Open project switcher and branch menus from `scale(0.96) translateY(-4px)` at the trigger corner (`180ms`), restoring exact focus on `Escape`.

## 5. Do NOT Animate & Reduced Motion

- **Build log line re-renders or fighting upward scroll** — respect reader scroll position immediately.
- **Tab content body transitions** — keep tab panel swaps instant (`0ms`); animate only the indicator pill.
- **Search / environment-variable filtering** — update rows at `0ms`.
- **Colorful glow blobs or elastic spring bounce** — clashes sharply with Geist monochrome restraint.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
