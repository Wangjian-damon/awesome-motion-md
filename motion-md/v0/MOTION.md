---
version: "1.1"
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

## 1. Motion Philosophy

v0 combines Vercel's **razor-sharp Geist monochrome discipline** with the specific problem of **generative UI emergence**: when an AI synthesizes an interactive component live, snapping raw DOM fragments in looks jittery, yet bouncing them in from `scale(0)` looks amateurish. Instead, v0 materializes fresh preview surfaces smoothly via a restrained `blur(8px) scale(0.985) -> clear` settle (`220–260ms`), while flipping between `Preview` and `Code` stays instantaneously `0ms`.

This file governs **time, physics, interaction states, and restraint only**. Inherit crisp Geist monochrome borders, typography, and `#0070f3` / `#171717` tokens untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Segmented toggle / copy press | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Prompt chip hover / border tint | `140ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `background-color`, `border-color`, `opacity` |
| Generative blur-to-sharp emergence | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `transform` (`scale(0.985)` -> `1`), static/one-shot `filter` |
| Prompt bar resize / Sonner expansion | `260ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity` |
| Exit / dismiss | `140ms` | `cubic-bezier(0.4, 0, 1, 1)` | `opacity`, `transform` |

- **One-shot materialization**: Apply `blur-to-sharp` strictly on newly synthesized generation states—never replay it when toggling `Preview` and `Code` tabs.
- **No `transition: all`**: Keep split-pane dividers crisp (`transition: none` during active drag).

## 3. Interaction State Matrix

- **Hover**: Wrap `:hover` highlights on version cards, Viewport toggles (`Desktop / Mobile`), and Copy buttons strictly inside `@media (hover: hover)`.
- **Active / Press**: Crisp `scale(0.98)` (`75ms`); Copy Code swaps `Copy -> ✓ Copied` in place with `0px` horizontal jump (`>= 400ms` loading anti-flash on async deploy).
- **Focus (`:focus-visible`)**: High-contrast `2px` ring on segmented preview tabs and version history items.
- **Break-UI Resilience**: Long prompt snippets, component file tabs, and deploy URLs MUST enforce `min-w-0` + `truncate`; version timestamps use `tabular-nums`.

## 4. Signature Motion Primitives

### 4.1 Generative Blur-to-Sharp Reveal (`ai-stream`)
- Transition freshly generated preview containers from `opacity: 0; filter: blur(8px); transform: scale(0.985)` to crisp focus in `220ms` so streamed AST updates feel cohesive.

### 4.2 Zero-Latency Preview / Code Swap (`tabs-direction`)
- Glide active indicator cleanly (`180ms`) while flipping between rendered Preview and source Code panels at `0ms`.

### 4.3 Depth-Stacked Sonner Confirmations (`toast-stack`)
- Stack deploy/copy confirmations up to `3` layers (`scale 1 / 0.95 / 0.90`) collapsing smoothly when hovered.

### 4.4 Prompt Composer Growth (`fluid-height`)
- Smoothly adapt prompt box height with first-frame silent guard (`0ms` initial mount).

### 4.5 Zero-Jump Deploy CTA (`state-button`)
- Stack `Deploy / Deploying… / ✓ Live` in one CSS Grid cell (`grid-area: 1 / 1`).

## 5. Do NOT Animate

- **Re-animating preview containers on `Preview / Code` switches** — panel swaps MUST stay `0ms`.
- **Animating split-pane divider positions during pointer drag** — keep `1:1` zero transition while dragging.
- **Bouncy hero gradients or decorative glowing blobs** — undermines Geist monochrome tool feel.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Disable `blur(8px)` materialization, scale offsets, and toast depth motion (`1ms` crisp opacity reveal).
  - `decorative`: Off completely.
  - `material`: Freeze blurred glass toolbars statically.
- **Iframe Focus Pitfall**: Never steal keyboard focus from the prompt composer when background sandbox iframes finish mounting.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Sandboxed live React runtime compilation timings vary with network/bundle size; CSS rules govern the surrounding shell and reveal threshold.

### Verification Gate
- [ ] Routine shell transitions stay `<= 320ms`, `Preview`/`Code` switches take `0ms`, and split dividers disable transitions during drag.
- [ ] `:hover` stays inside `@media (hover: hover)` and `prefers-reduced-motion: reduce` disables blur & scale cleanly.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
