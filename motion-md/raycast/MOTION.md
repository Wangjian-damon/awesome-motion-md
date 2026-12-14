---
version: "2.0"
id: raycast
name: Raycast
category: Developer Tools & Launchers
scenarios:
  - saas-dashboard
tagline: Sub-160ms command HUD velocity — instant keyboard focus, crisp directional panel push, and zero frame latency for power users.
tagline_zh: 亚 160ms 启动器级极速手感 — 0ms 键盘聚焦、利落层级推入与专为效率狂人打磨的零滞后反馈。
primitives_zh:
  - "亚 160ms 命令 HUD 与顶部 16vh 锚定（command-palette）：前缀优先 0ms 过滤结果，↑↓ 键选中状态零动画直接跳焦"
  - "右下角 ⌘K 触发角贴点菜单（anchor-popover）：从 scale(0.97) translateY(6px) 150ms 利落弹出，Esc 无条件还原焦点"
  - "底部状态条紧凑 HUD 轻提示（toast-stack）：在底部状态栏轻量替换 150ms 确认文本（已复制/已执行），绝不遮挡搜索结果"
do_not_zh:
  - "↑↓ 方向键切换选中行时做滑动高亮动画 — 必须 0ms 瞬时响应连按"
  - "静止不动的鼠标指针意外触发 hover 抢走键盘当前高亮（需 pointermove 门槛）"
  - "任何 >240ms 的慢速弹层或弹性 Q 弹过冲 — 在启动器场景会显得卡顿发黏"
personality: launcher-velocity
tone: restrained
platforms:
  - desktop
  - web
pairs_with_design_md: https://getdesign.md/raycast/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#ff6363"
tempo:
  press: 65ms
  micro: 110ms
  enter: 150ms
  panel: 200ms
  max: 240ms
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.22, 1, 0.36, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985
  popover_enter: 0.98
  modal_enter: 0.97
mechanics:
  press: flat-detent
  popover: snap-sharp
  state_button: flat-replace
  error: border-flash
  toast: compact-bottom
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: none
  data_feedback: instant-rows
  gesture: none
native_mapping:
  ios: "Raycast iOS Companion: 0ms keyboard search list filter + top-anchored command drawer"
  android: "Tablet/Mobile quick launcher: 140ms directional panel push + 0ms key navigation"
  miniprogram: "Desktop-first pattern: 16vh anchored launcher + 0ms arrow selection & query filtering"
budget:
  max_specs: 5
  specs:
    - command-palette
    - anchor-popover
    - toast-stack
    - tabs-direction
    - tooltip-group
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Raycast launcher & web documentation observations (sub-160ms HUD invocation, instant keyboard list traversal, bottom action popovers).
---

# Raycast — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Raycast. Not affiliated with or endorsed by Raycast Technologies Ltd.

## 1. Motion Philosophy & Tempo

Raycast is the fastest end of the UI motion spectrum: **an instrument built for hands that never leave the keyboard**. Opening the command HUD (`150ms`), pulling up the `⌘K` Action Panel from the bottom-right footer (`150ms`), or showing a quick HUD confirmation toast happens so crisply that the interface feels wired directly into your nervous system.

Note that `awesome-design-md`'s Raycast `DESIGN.md` explicitly notes hover states and in-product command-palette interactions under `Known Gaps`. This `MOTION.md` fills those exact keyboard-first motion contracts cleanly.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `65ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.985)`) |
| Micro state (hover, switch, focus) | `110ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `150ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`>= 0.98`), `opacity` |
| Panel / disclosure / ceiling | `200ms` (max `240ms`) | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `113ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `flat-detent`, Popover `snap-sharp` (origin-anchored `scale >= 0.98`, never `scale(0)`), State Button `flat-replace` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `border-flash`, Toast `compact-bottom`, Accordion `crisp-snap` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `instant-swap` · Scroll `none` · Data `instant-rows` · Gesture `none`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: Raycast iOS Companion: 0ms keyboard search list filter + top-anchored command drawer
- **Android (`Compose`) & Mini Program**: Tablet/Mobile quick launcher: 140ms directional panel push + 0ms key navigation · Desktop-first pattern: 16vh anchored launcher + 0ms arrow selection & query filtering

## 4. Signature Feel

### 4.1 Ultra-Fast Command HUD (`command-palette`)
- Pin top anchor at `min(16vh, 110px)` so filtering down to 1 item never shifts the search input vertically.
- Enter from `scale(0.97) translateY(-6px)` + `opacity: 0` in `150ms cubic-bezier(0.16, 1, 0.3, 1)`; dismiss in `100ms`.

### 4.2 Bottom-Right `⌘K` Action Popover (`anchor-popover`)
- Anchor `transform-origin: bottom right` right above the Actions footer button, entering from `scale(0.97) translateY(6px)` in `150ms`.

### 4.3 Compact Footer HUD Toast (`toast-stack`)
- Replace the footer status strip briefly (`150ms` fade + `4px` rise) with crisp confirmation (`Copied to Clipboard`, `Extension Installed`) without spawning tall floating banners over results.

### 4.4 Directional Sub-View Shift (`tabs-direction`)
- When drilling into a detail pane or switching tabs, apply a subtle `10px` horizontal directional offset (`180ms`) matching forward/back mental model.

## 5. Do NOT Animate & Reduced Motion

- **Arrow-key selection highlight chasing down the list** — MUST snap at `0ms` so holding `ArrowDown` stays razor-responsive.
- **Live query filtering or extension search list reflow** — `0ms` instant updates only.
- **Elastic spring bounce or slow `> 240ms` modal reveals** — breaks launcher velocity.
- **Mouse pointer overriding keyboard selection without movement** — only transfer highlight to pointer on intentional `pointermove`.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
