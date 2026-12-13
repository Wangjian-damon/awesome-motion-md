---
version: "1.1"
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

## 1. Motion Philosophy

Vercel's motion language embodies **engineered quietness**. In a stark black-and-white Geist environment with `1px` hairlines, excessive motion looks instantly loud and cheap. Transitions stay tightly bounded (`140–200ms`), critically damped with zero elastic overshoot, and strictly serve state clarity—sliding a crisp tab indicator, revealing a deployment popover from its trigger, or stacking calm Sonner-style notifications.

This file governs **time, physics, interaction states, and restraint only**. Inherit Geist typography, stark `#ffffff` / `#171717` surfaces, and `#0070f3` accents untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Button / copy-command press | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Hairline border / tab hover tint | `140ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `color`, `background-color`, `border-color`, `opacity` |
| Popover / deployment menu / tab indicator | `180ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`scale(0.96)` -> `1`), `opacity` |
| Drawer / toast stack expansion | `240ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity` |
| Exit / dismiss | `130ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Compositor-only**: Animate `transform`, `opacity`, and color fills only; zero `transition: all` and zero layout transitions.
- **Zero bounce**: Keep every ease curve monotonically settling (`y2 <= 1.0`).

## 3. Interaction State Matrix

- **Hover**: Scope all `:hover` highlights inside `@media (hover: hover)` using subtle hairline contrast or faint `#f5f5f5` / `rgba(255,255,255,0.06)` hover pills (`140ms`).
- **Active / Press**: Crisp `scale(0.98)` (`75ms`) on buttons and segmented controls; instant copy-to-checkmark swap (`140ms`) on CLI/code snippets with `0px` button width shift.
- **Focus (`:focus-visible`)**: Sharp `2px` focus ring (`#0070f3` or high-contrast ink) with zero delay.
- **Deploy / Async Loading**: Hold submit spinner `>= 400ms` once triggered (`aria-disabled="true"` + `aria-busy="true"`); show live build logs with `36px` smart scroll-lock so developers inspecting an earlier error line are never yanked back down.
- **Break-UI Resilience**: Long deployment URLs, git commit hashes, and env var names MUST pair `min-w-0` + `truncate`; build durations and latency metrics MUST use `tabular-nums`.

## 4. Signature Motion Primitives

### 4.1 Zero-Jump Deploy & Copy Button (`state-button`)
- Stack `idle / loading / success / error` inside one CSS Grid cell (`grid-area: 1 / 1`) with `140ms` exit / `180ms` enter and `>= 400ms` min loading guard.

### 4.2 Directional Hover & Active Tab Pill (`tabs-direction`)
- Glide a subtle neutral pill or hairline underline between adjacent project tabs (`Overview / Deployments / Logs / Settings`) using `transform` (`180ms cubic-bezier(0.22, 1, 0.36, 1)`), while swapping tab content immediately (`0ms`).

### 4.3 Stacked Notification Toasts (`toast-stack`)
- Stack up to `3` crisp Geist/Sonner-style notifications with front-to-back depth scaling (`1`, `0.95`, `0.90`), expanding cleanly on hover and dismissing smoothly via horizontal swipe.

### 4.4 Trigger-Anchored Dropdown (`anchor-popover`)
- Open project switcher and branch menus from `scale(0.96) translateY(-4px)` at the trigger corner (`180ms`), restoring exact focus on `Escape`.

### 4.5 Clean Horizontal Scroll Mask (`scroll-fade`)
- Feather wide log tables and navigation bars cleanly with CSS `mask-image` that collapses to `0px` at scroll bounds.

## 5. Do NOT Animate

- **Build log line re-renders or fighting upward scroll** — respect reader scroll position immediately.
- **Tab content body transitions** — keep tab panel swaps instant (`0ms`); animate only the indicator pill.
- **Search / environment-variable filtering** — update rows at `0ms`.
- **Colorful glow blobs or elastic spring bounce** — clashes sharply with Geist monochrome restraint.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse tab glides, popover scales, and toast slides to `1ms` opacity swaps while preserving active states and focus rings.
  - `decorative`: Disable marketing triangle/globe/beam effects completely.
  - `material`: Freeze translucent sticky navbars statically.
- **Focus & Scroll Pitfall**: Never strip `outline` on monochrome buttons; high-contrast keyboard rings are essential on light and dark Geist surfaces alike.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Vercel's marketing pages occasionally showcase interactive WebGL beams and architecture diagrams; this spec focuses strictly on the Geist product dashboard and web-app interaction craft.
- Internal React/CSS timing tokens are inferred from public Geist UI and Sonner conventions (`140–240ms`).

### Verification Gate
- [ ] Routine transitions stay `<= 300ms`, zero `transition: all`, zero `scale(0)`, and zero overshoot bounce.
- [ ] Copy/deploy buttons hold `0px` width across state changes and honor `@media (hover: hover)` and `prefers-reduced-motion: reduce`.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
