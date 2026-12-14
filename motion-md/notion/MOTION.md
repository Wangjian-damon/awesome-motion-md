---
version: "2.0"
id: notion
name: Notion
category: Workspace & Collaborative Docs
scenarios:
  - saas-dashboard
  - creative-canvas
tagline: Quiet editorial workspace calm — 150–200ms stealth block controls, crisp toggle disclosures, and zero distraction while writing.
tagline_zh: 安静克制的文档协作空间 — 150–200ms 轻柔浮现块控件、利落折叠大纲与零打扰写作体验。
primitives_zh:
  - "折叠大纲与标注展开（accordion）：三角标 160ms 旋转 0deg→90deg，通过 grid-template-rows 0fr→1fr 无重排展开并附加 inert"
  - "零缩放墨水溶解弹层（anchor-popover）：从 translateY(-3px) + filter: blur(4px)→0 在 200ms 安静溶现，绝不弹跳缩放"
  - "无声块控件与 2px 拖拽线（drag-reorder）：块悬停/聚焦在 150ms 静默浮现 +/⋮⋮，拖拽放置提示线 0ms 瞬贴插槽"
do_not_zh:
  - "打字、光标移动或 Markdown 实时转换 — 必须保持 0ms 零延迟"
  - "左侧大纲切换文档页面 — 必须 0ms 瞬切画布"
  - "弹性过冲、报错摇晃按钮或装饰性渐变光斑 — 严格维持纸墨阅读专注感"
personality: quiet-workspace
tone: restrained
platforms:
  - web
  - desktop
  - ios
pairs_with_design_md: https://getdesign.md/notion/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#5645d4"
tempo:
  press: 75ms
  micro: 150ms
  enter: 200ms
  panel: 240ms
  max: 300ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985
  popover_enter: 1.0
  modal_enter: 0.97
mechanics:
  press: tonal-highlight
  popover: ink-dissolve
  state_button: flat-replace
  error: calm-fade
  toast: compact-bottom
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: none
  data_feedback: instant-rows
  gesture: drag-reorder
native_mapping:
  ios: "Native block keyboard toolbar + quiet ink-dissolve slash menu + smooth toggle disclosure"
  android: "Compose calm 150ms block handle reveal + 2dp horizontal insertion guide on drag"
  miniprogram: "WXSS writing calm: zero ambient clutter + 0ms page nav + grid-template-rows toggles"
budget:
  max_specs: 5
  specs:
    - accordion
    - anchor-popover
    - drag-reorder
    - tooltip-group
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Notion web & workspace observations plus filling the explicit animation/timing Known Gap noted in Notion DESIGN.md.
---

# Notion — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Notion. Not affiliated with or endorsed by Notion Labs, Inc.

## 1. Motion Philosophy & Tempo

A writing and knowledge workspace succeeds when **the interface disappears until you reach for it**. Notion's motion language is intentionally understated (`150–200ms`): drag handles (`⋮⋮`) and `+` block triggers fade in quietly on hover, toggle blocks unfold crisply without jumping prose, and `/` slash command menus pop directly beside your caret with zero flourish.

`awesome-design-md`'s Notion `DESIGN.md` explicitly calls out under `Known Gaps`: *"Animation/transition timings not extracted; recommend 150–200ms ease."* This `MOTION.md` turns that single line into a complete, tested interaction contract.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.985)`) |
| Micro state (hover, switch, focus) | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 1`), `opacity` |
| Panel / disclosure / ceiling | `240ms` (max `300ms`) | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `150ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `tonal-highlight`, Popover `ink-dissolve` (origin-anchored `scale >= 1`, never `scale(0)`), State Button `flat-replace` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `calm-fade`, Toast `compact-bottom`, Accordion `crisp-snap` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `instant-swap` · Scroll `none` · Data `instant-rows` · Gesture `drag-reorder`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: Native block keyboard toolbar + quiet ink-dissolve slash menu + smooth toggle disclosure
- **Android (`Compose`) & Mini Program**: Compose calm 150ms block handle reveal + 2dp horizontal insertion guide on drag · WXSS writing calm: zero ambient clutter + 0ms page nav + grid-template-rows toggles

## 4. Signature Feel

### 4.1 Toggle List & Callout Disclosure (`accordion`)
- Rotate triangle indicator `0deg -> 90deg` (`160ms ease-out`) and expand nested blocks via `grid-template-rows: 0fr -> 1fr` (`200ms`) with `inert` applied when collapsed.

### 4.2 Ink-Dissolve Caret & Slash Popover (`anchor-popover`)
- Open `/` command menus and action dropdowns using Notion's **zero-scale editorial ink dissolve** (`opacity: 0 -> 1`, `translateY(-3px) -> 0`, `filter: blur(4px -> 0)` over `180–200ms`, `scale: 1`) anchored to the trigger or caret, flipping upward cleanly near the viewport bottom without playful bounce.

### 4.3 Tactile Block Drag & Drop Indicator (`drag-reorder`)
- Lift dragged block preview slightly (`opacity: 0.85`, subtle elevation) while rendering an instant `2px` crisp drop-line guide between sibling blocks (`0ms` snap to insertion slot) so placement feels effortless and exact.

### 4.4 Warm-Up Toolbar Tooltip Group (`tooltip-group`)
- `400ms` initial hover delay on dense formatting icons; once active, `300ms` warm-up window switches adjacent tooltips at `0ms`.

## 5. Do NOT Animate & Reduced Motion

- **Typing, caret movement, or markdown auto-formatting** — MUST stay `0ms` zero-latency.
- **Switching pages in the left sidebar** — swap document canvas at `0ms` so navigating a wiki feels instant.
- **Database table sorting, filtering, or checkbox toggles** — update immediately (`0ms`).
- **Bouncy spring overshoots or decorative gradients** — breaks the quiet paper-and-ink focus of a writing tool.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
