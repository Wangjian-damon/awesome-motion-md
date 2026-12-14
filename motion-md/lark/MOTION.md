---
version: "2.0"
id: lark
name: Lark (飞书)
category: Enterprise Collaboration & Docs
scenarios:
  - saas-dashboard
  - mobile-app
tagline: Enterprise collaboration crispness — 0ms Bitable/view switches, 2px Kanban drop lines, and restrained live-sync cell flashes.
tagline_zh: 企业级多维协作效率 — 0ms 多维表/看板秒切、精准 2px 拖拽插槽线与克制的协同更新微闪。
primitives_zh:
  - "多维视图与看板秒切（tabs-direction）：列表/看板/甘特图切换内容 0ms 瞬达，只移动轻微顶部指示条（140ms）"
  - "实时协同单元格微闪（live-flash）：他人更新记录或跨列流转任务后，触发 320ms 淡蓝浅晕提醒且零布局跳变"
  - "零模糊极简浮层与 2px 拖拽线（drag-reorder）：菜单 160ms scale(0.98) 干脆贴点弹出，拖拽换列零抖动就位"
do_not_zh:
  - "千人大型多维表格排序或筛选时套用 FLIP 列表重排延迟（必须 0ms 立即更新）"
  - "企业表单按钮加滑稽弹跳、报错晃动或慢速 >320ms 抽屉"
  - "IM 消息框或审批按钮缺失 min-w-0 + truncate 导致中英文混排撑爆卡片"
personality: enterprise-crisp-sync
tone: restrained
platforms:
  - web
  - desktop
  - ios
  - android
pairs_with_design_md: https://getdesign.md/notion/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#3370ff"
tempo:
  press: 70ms
  micro: 130ms
  enter: 170ms
  panel: 240ms
  max: 300ms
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
  page_transition: modal-scale-down
  scroll: sticky-fade
  data_feedback: live-flash
  gesture: drag-reorder
native_mapping:
  ios: "Native collaborative sheet push + instant Bitable view toggle + restrained 360ms remote update cell tint"
  android: "Compose fast tween(180) workspace drawer + crisp 2dp drop-line Kanban reorder"
  miniprogram: "WXSS zero-shuffle table sort (0ms) + 2px Kanban insertion indicator + safe-area approval footer"
budget:
  max_specs: 5
  specs:
    - drag-reorder
    - tabs-direction
    - anchor-popover
    - state-button
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Lark / Feishu Docs, Bitable, and Messenger desktop/mobile UX observations emphasizing dense CJK enterprise ergonomics and multiplayer sync discipline.
---

# Lark (飞书) — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Lark / Feishu. Not affiliated with or endorsed by ByteDance Ltd.

## 1. Motion Philosophy & Tempo

Enterprise suites (docs, IM, calendar, and Base/Bitable spreadsheets) handle **maximum information density in CJK + English mixed environments**. Lark succeeds because motion stays invisible during routine work (`0ms` view switching, `0ms` query filtering, `130ms` hover tints) while surfacing subtle, helpful signals strictly where collaboration occurs: crisp `2px` drop-line snaps during Kanban drag-reorder and brief `320ms` light-blue cell tint flashes (`live-flash`) when a teammate updates a record or status changes.

This file governs **time, physics, interaction states, and restraint only**. Inherit clean enterprise whites, `#3370ff` Feishu Blue, and compact table densities untouched from `./DESIGN.md`.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `70ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.985)`) |
| Micro state (hover, switch, focus) | `130ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `170ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`>= 0.98`), `opacity` |
| Panel / disclosure / ceiling | `240ms` (max `300ms`) | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `128ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `flat-detent`, Popover `snap-sharp` (origin-anchored `scale >= 0.98`, never `scale(0)`), State Button `crisp-swap` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `border-flash`, Toast `compact-bottom`, Accordion `crisp-snap` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `modal-scale-down` · Scroll `sticky-fade` · Data `live-flash` · Gesture `drag-reorder`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: Native collaborative sheet push + instant Bitable view toggle + restrained 360ms remote update cell tint
- **Android (`Compose`) & Mini Program**: Compose fast tween(180) workspace drawer + crisp 2dp drop-line Kanban reorder · WXSS zero-shuffle table sort (0ms) + 2px Kanban insertion indicator + safe-area approval footer

## 4. Signature Feel

### 4.1 Multiplayer Live-Update Cell Flash (`state-button`)
- When a task advances status or remote sync mutates a field, pulse a calm `320ms` soft blue highlight tint (`rgba(51, 112, 255, 0.16) -> transparent`) with `0px` reflow instead of jittering numbers or popping confetti.

### 4.2 Crisp Kanban & Row Drag-Reorder (`drag-reorder`)
- Render an immediate `2px` accent drop indicator between target rows/columns (`0ms` snap) and settle moved cards cleanly within `220ms`.

### 4.3 Zero-Delay Multi-View Switch (`tabs-direction`)
- Swap `Table / Kanban / Gantt / Gallery` views instantaneously (`0ms`), animating only the `140ms` tab underline indicator.

### 4.4 Razor Trigger-Anchored Menu (`anchor-popover`)
- Open field-type and permission popovers from `scale(0.98) translateY(-2px)` (`170ms`, zero blur, zero bounce).

## 5. Do NOT Animate & Reduced Motion

- **Sorting or filtering 1,000-row Base spreadsheets with FLIP transitions** — causes massive DOM thrash; apply `0ms` instant updates.
- **IM channel or doc tree switching** — must switch at `0ms` instantaneously.
- **Error shaking on compact table inputs** — highlight border calmly (`border-flash`) without misaligning grid columns.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
