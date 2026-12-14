---
version: "2.0"
id: v0
name: v0 (Vercel AI)
category: AI UI Generators
scenarios:
  - ai-product
  - creative-canvas
tagline: Generative UI materialization — soft blur-to-sharp preview emergence, 0ms Preview/Code swaps, and Sonner craft discipline.
tagline_zh: 生成式 UI 揭幕手感 — 柔和去模糊显影画布、0ms 预览/代码秒切与 Sonner 堆叠通知。
primitives_zh:
  - "生成画布去模糊揭幕（blur-to-sharp）：AI 组件就绪瞬间由 blur(8px) scale(0.985) 在 240ms 凝实清晰，绝不从 scale(0) 炸出"
  - "Preview / Code 双视图 0ms 秒切（tabs-direction）：顶部胶囊 180ms 滑移，右侧画布与源码面板 0ms 瞬切零白屏"
  - "三层景深 Sonner 与视口宽度切换（toast-stack）：Desktop/Mobile 视图克制过渡，最多堆叠 3 张 Sonner 提示"
do_not_zh:
  - "每次点击 Preview / Code 都重播卡片整块出场动画"
  - "长代码或预览容器使用 transition: all 导致拖拉窗口卡顿"
  - "生成期间禁止用户在右侧查看或复制已生成源码（锁死滚轮）"
personality: generative-ui-clarity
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
  enter: 220ms
  panel: 260ms
  max: 320ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.98
  popover_enter: 0.95
  modal_enter: 0.97
mechanics:
  press: flat-detent
  popover: blur-morph
  state_button: crisp-swap
  error: border-flash
  toast: stacked-sonner
  accordion: blur-reveal
macro:
  page_transition: editorial-fade
  scroll: smart-lock-36px
  data_feedback: blur-to-sharp
  gesture: none
native_mapping:
  ios: "Mobile companion preview: blur-to-sharp fade + 0ms Code/Preview switch + Bottom ActionSheet"
  android: "Compose tween(260) generative preview crossfade + instant tab switch + safe edge insets"
  miniprogram: "WebView component preview with 0ms code toggle + <=3 stacked Sonner toast limit"
budget:
  max_specs: 5
  specs:
    - fluid-height
    - tabs-direction
    - toast-stack
    - state-button
    - ai-stream
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public v0.dev web workspace observations (generative preview emergence, Preview/Code switcher, version diff toasts, Geist monochrome restraint).
---

# v0 (Vercel AI) — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Vercel's v0. Not affiliated with or endorsed by Vercel Inc.

## 1. Motion Philosophy & Tempo

v0 combines Vercel's **razor-sharp Geist monochrome discipline** with the specific problem of **generative UI emergence**: when an AI synthesizes an interactive component live, snapping raw DOM fragments in looks jittery, yet bouncing them in from `scale(0)` looks amateurish. Instead, v0 materializes fresh preview surfaces smoothly via a restrained `blur(8px) scale(0.985) -> clear` settle (`220–260ms`), while flipping between `Preview` and `Code` stays instantaneously `0ms`.

This file governs **time, physics, interaction states, and restraint only**. Inherit crisp Geist monochrome borders, typography, and `#0070f3` / `#171717` tokens untouched from `./DESIGN.md`.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Micro state (hover, switch, focus) | `140ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.95`), `opacity` |
| Panel / disclosure / ceiling | `260ms` (max `320ms`) | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `165ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `flat-detent`, Popover `blur-morph` (origin-anchored `scale >= 0.95`, never `scale(0)`), State Button `crisp-swap` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `border-flash`, Toast `stacked-sonner`, Accordion `blur-reveal` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `editorial-fade` · Scroll `smart-lock-36px` · Data `blur-to-sharp` · Gesture `none`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: Mobile companion preview: blur-to-sharp fade + 0ms Code/Preview switch + Bottom ActionSheet
- **Android (`Compose`) & Mini Program**: Compose tween(260) generative preview crossfade + instant tab switch + safe edge insets · WebView component preview with 0ms code toggle + <=3 stacked Sonner toast limit

## 4. Signature Feel

### 4.1 Generative Blur-to-Sharp Reveal (`ai-stream`)
- Transition freshly generated preview containers from `opacity: 0; filter: blur(8px); transform: scale(0.985)` to crisp focus in `220ms` so streamed AST updates feel cohesive.

### 4.2 Zero-Latency Preview / Code Swap (`tabs-direction`)
- Glide active indicator cleanly (`180ms`) while flipping between rendered Preview and source Code panels at `0ms`.

### 4.3 Depth-Stacked Sonner Confirmations (`toast-stack`)
- Stack deploy/copy confirmations up to `3` layers (`scale 1 / 0.95 / 0.90`) collapsing smoothly when hovered.

### 4.4 Prompt Composer Growth (`fluid-height`)
- Smoothly adapt prompt box height with first-frame silent guard (`0ms` initial mount).

## 5. Do NOT Animate & Reduced Motion

- **Re-animating preview containers on `Preview / Code` switches** — panel swaps MUST stay `0ms`.
- **Animating split-pane divider positions during pointer drag** — keep `1:1` zero transition while dragging.
- **Bouncy hero gradients or decorative glowing blobs** — undermines Geist monochrome tool feel.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
