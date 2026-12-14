---
version: "2.0"
id: cursor
name: Cursor
category: AI Code Editors
scenarios:
  - ai-product
  - saas-dashboard
tagline: Sub-120ms IDE velocity — zero-latency Tab ghost completions, razor-crisp inline diff accept flashes, and unshakeable code stability.
tagline_zh: 亚 120ms IDE 编程极速 — 零延迟 Tab 幽灵补全、干脆的行内 Diff 采纳/拒绝微闪与绝对稳定的代码区。
primitives_zh:
  - "Tab 幽灵补全与 0ms 代码安定（diff-highlight）：内联补全零位移直接就位，按 Tab 即刻实体化，绝不挤动行号与滚动位置"
  - "行内 Diff 采纳/拒绝微闪（state-button）：⌘Y 采纳闪一瞬克制绿晕、⌘N 拒绝利落退场（180ms 淡出），报错仅红边提示绝不晃代码框"
  - "极速 Composer 浮层（command-palette）：顶部锚定不上下跳动，@ 文件引用补全前缀过滤 0ms 响应"
do_not_zh:
  - "代码编辑器打字、光标移动或自动缩进加任何延迟动画（必须 0ms）"
  - "行内 Diff 采纳时做 Q 弹过冲或让代码行号上下弹跳（必须纹丝不动）"
  - "Composer 对话框或斜杠命令菜单加慢速模糊展开拖慢敲代码节奏"
personality: ide-ai-velocity
tone: restrained
platforms:
  - desktop
  - web
pairs_with_design_md: https://getdesign.md/linear/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#3b82f6"
tempo:
  press: 60ms
  micro: 100ms
  enter: 140ms
  panel: 190ms
  max: 240ms
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.22, 1, 0.36, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985
  popover_enter: 0.98
  modal_enter: 0.98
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
  data_feedback: live-flash
  gesture: none
native_mapping:
  ios: "N/A (Desktop IDE focus) — iPad keyboard shortcut HUD follows 120ms ease-out snap"
  android: "N/A (Desktop IDE focus) — tablet parity follows 0ms diff/autocomplete visibility"
  miniprogram: "Desktop/Web IDE pattern only: 0ms ghost code inline, 240ms semantic green/red line flash"
budget:
  max_specs: 4
  specs:
    - state-button
    - anchor-popover
    - command-palette
    - accordion
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Cursor IDE & Composer interface observations (instant Tab accept, crisp Accept/Reject diff feedback, ultra-tight <=240ms chrome).
---

# Cursor — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Cursor. Not affiliated with or endorsed by Anysphere, Inc.

## 1. Motion Philosophy & Tempo

In an AI code editor, **every superfluous frame between thought and syntax feels like input lag**. Cursor pushes restraint even further than Linear or Raycast inside code workflows: editor keystrokes, ghost-text rendering, `@` context completion filtering, and file tree switches happen at `0ms`, while surrounding Composer UI chrome caps tightly at `240ms` (`100–140ms` typical) with crisp, flash-free semantic highlights when accepting (`⌘Y`) or rejecting (`⌘N`) inline code diffs.

This file governs **time, physics, interaction states, and restraint only**. Preserve dark IDE contrast ladders, monospace syntax tokens, and diff greens/reds untouched from `./DESIGN.md`.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `60ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.985)`) |
| Micro state (hover, switch, focus) | `100ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `140ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`>= 0.98`), `opacity` |
| Panel / disclosure / ceiling | `190ms` (max `240ms`) | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `105ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `flat-detent`, Popover `snap-sharp` (origin-anchored `scale >= 0.98`, never `scale(0)`), State Button `flat-replace` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `border-flash`, Toast `compact-bottom`, Accordion `crisp-snap` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `instant-swap` · Scroll `none` · Data `live-flash` · Gesture `none`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: N/A (Desktop IDE focus) — iPad keyboard shortcut HUD follows 120ms ease-out snap
- **Android (`Compose`) & Mini Program**: N/A (Desktop IDE focus) — tablet parity follows 0ms diff/autocomplete visibility · Desktop/Web IDE pattern only: 0ms ghost code inline, 240ms semantic green/red line flash

## 4. Signature Feel

### 4.1 Semantic Diff Flash (`state-button`)
- When a code hunk is accepted (`⌘Y`) or rejected (`⌘N`), flash a crisp `190ms` background tint along the settled block without shaking or bouncing lines vertically, and swap hunk controls cleanly in place (`flat-replace`).

### 4.2 Instant `@` Context & Slash Popover (`anchor-popover`)
- Anchor `@Files` / `@Docs` dropdowns at the caret (`140ms`, `scale(0.98)`), filtering prefix matches at `0ms` as the developer types.

### 4.3 Top-Anchored Composer Bar (`command-palette`)
- Pin inline `⌘K` edit bar without shifting scroll context; restore editor cursor position seamlessly on close.

### 4.4 Multi-File Patch Accordion (`accordion`)
- Collapse/expand modified file diffs cleanly via `grid-template-rows: 0fr -> 1fr` (`180ms`) + `inert` so keyboard focus skips folded patches.

## 5. Do NOT Animate & Reduced Motion

- **Tab ghost-text fade-ins that delay visibility** — suggestions must appear crisp immediately (`0ms`).
- **Shaking editor panes or error highlights** — flashes border calmly (`border-flash`), never shakes code lines.
- **Animated cursor carets in custom inputs** — keep coding inputs instant and crisp.
- **Row shuffling in `@file` autocomplete** — filter and reorder at `0ms`.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
