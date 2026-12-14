---
version: "2.0"
id: figma
name: Figma
category: Creative Tools & Canvas UI
scenarios:
  - creative-canvas
  - saas-dashboard
tagline: Instrument-grade spatial responsiveness — 100–180ms floating HUD popovers, warm-up tooltip groups, and zero-lag tool switching.
tagline_zh: 精密设计工具级空间响应 — 100–180ms 悬浮属性面板、热身提示组与 0ms 工具秒切手感。
primitives_zh:
  - "工具栏热身 Tooltip 组（tooltip-group）：首个悬停静等 400ms 再出现（防扫过闪烁），热身期 300ms 内划过相邻工具 0ms 秒切"
  - "0ms 工具秒切与贴边检查器弹层（anchor-popover）：工具激活态 0ms 锁定，色彩/样式面板在触发旁 170ms 贴点弹出"
  - "数值条调节与折叠区块（accordion）：X/Y/W/H 数值拖拽 1:1 零过渡，右侧 Auto Layout 区块用 grid-template-rows 200ms 折叠"
do_not_zh:
  - "切换画布工具（V/F/R/T）或点击图层列表高亮加延迟动画 — 必须 0ms 立即生效"
  - "每个工具栏图标各自设 300ms 延迟导致快速横扫时满屏气泡乱闪（必须共用热身状态）"
  - "对数字滑块/取色器加弹性过冲 — 专业制图工具必须干脆可控"
personality: canvas-instrument
tone: restrained
platforms:
  - web
  - desktop
pairs_with_design_md: https://getdesign.md/figma/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#0d99ff"
tempo:
  press: 65ms
  micro: 120ms
  enter: 170ms
  panel: 220ms
  max: 280ms
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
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
  state_button: flat-replace
  error: border-flash
  toast: center-hud
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: sticky-fade
  data_feedback: instant-rows
  gesture: drag-reorder
native_mapping:
  ios: "Figma Mirror / iPad: 0ms tool select + touch-guarded toolbar popovers"
  android: "Figma Mobile prototype viewer: instant frame swap + c=0.55 boundary scroll pan"
  miniprogram: "Instrument canvas parity: 400ms->0ms tooltip warmup group + 0ms marquee & tool swap"
budget:
  max_specs: 5
  specs:
    - tooltip-group
    - anchor-popover
    - command-palette
    - accordion
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Figma editor & UI3 floating panel observations (zero-lag toolbars, warm-up tooltips, anchored color/component popovers).
---

# Figma — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Figma. Not affiliated with or endorsed by Figma, Inc.

## 1. Motion Philosophy & Tempo

Creative canvas tools demand **zero visual interference between hand and canvas**. In Figma's UI3 floating chrome, toolbars and inspector panels behave like crisp drafting instruments: switching tools (`V / F / T / R`) responds in `0ms`, dense toolbar icons use warm-up tooltip groups so scanning across 10 buttons never flashes nervously, and color pickers or property popovers anchor cleanly beside their trigger (`170ms`) without covering the artboard.

`awesome-design-md`'s Figma `DESIGN.md` explicitly omits animations per its no-interaction policy. This `MOTION.md` provides the exact tool-grade motion rules without touching visual tokens.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `65ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.985)`) |
| Micro state (hover, switch, focus) | `120ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `170ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`>= 0.97`), `opacity` |
| Panel / disclosure / ceiling | `220ms` (max `280ms`) | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `128ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `flat-detent`, Popover `snap-sharp` (origin-anchored `scale >= 0.97`, never `scale(0)`), State Button `flat-replace` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `border-flash`, Toast `center-hud`, Accordion `crisp-snap` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `instant-swap` · Scroll `sticky-fade` · Data `instant-rows` · Gesture `drag-reorder`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: Figma Mirror / iPad: 0ms tool select + touch-guarded toolbar popovers
- **Android (`Compose`) & Mini Program**: Figma Mobile prototype viewer: instant frame swap + c=0.55 boundary scroll pan · Instrument canvas parity: 400ms->0ms tooltip warmup group + 0ms marquee & tool swap

## 4. Signature Feel

### 4.1 Warm-Up Toolbar Tooltip Group (`tooltip-group`)
- Wait `400ms` before showing the first icon tooltip (e.g., `Frame F`), then keep a `300ms` warm-up window so sliding across sibling tools (`Text T`, `Comment C`) swaps labels instantaneously at `0ms` with shortcut hints intact.

### 4.2 Trigger-Anchored Inspector Popover (`anchor-popover`)
- Anchor floating fill/stroke/variable pickers directly next to their swatch (`transform-origin` aligned to trigger edge), entering from `scale(0.96)` + `opacity: 0` in `170ms` and flipping cleanly away from viewport edges.

### 4.3 Quick Actions Palette (`command-palette`)
- Top-anchored (`min(16vh, 110px)`) `⌘/` Quick Actions search entering in `160ms` with `0ms` prefix filtering and unconditional focus restoration on `Escape`.

### 4.4 Inspector Section Disclosure (`accordion`)
- Collapse/expand Auto Layout, Effects, or Export sections via `grid-template-rows: 0fr -> 1fr` (`200ms`) + `inert` when hidden.

## 5. Do NOT Animate & Reduced Motion

- **Tool selection (`V/F/R/T`) or layer-tree click highlight** — MUST switch in `0ms`.
- **Numeric scrubber dragging or color picker pointer tracking** — `transition: none` for `1:1` precision.
- **Canvas pan/zoom inertia conflicting with DOM transitions** — keep chrome strictly decoupled from canvas rendering.
- **Bouncy springs or oversized modal scales** — creative pros expect drafting-table precision, not toy animations.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
