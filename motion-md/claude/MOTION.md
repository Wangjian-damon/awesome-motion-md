---
version: "2.0"
id: claude
name: Claude
category: AI & LLM Platforms
scenarios:
  - ai-product
tagline: Calm editorial AI streaming — 220ms ink-soft token reveal, 36px scroll-respecting auto-follow, and quiet thinking disclosures.
tagline_zh: 沉静编辑感 AI 流式交互 — 220ms 墨水柔显输出、36px 不抢滚轮智能锁底与安静折叠的思考过程。
primitives_zh:
  - "墨水柔显流式与 36px 智能锁底（ai-stream）：仅新到达文本块做 220ms 柔显，用户一旦上翻 >36px 立即脱锁绝不抢滚动条"
  - "安静思考块与自动收纳（accordion）：基于 grid-template-rows: 0fr→1fr（220ms）展开思考过程，开始作答时自动轻柔收起"
  - "编辑感零缩放溶解弹层（anchor-popover）：菜单以 opacity + blur(3px→0) 安静淡溶显现，报错仅静默淡入不抖动"
do_not_zh:
  - "生成过程中无脑 scrollTop = scrollHeight 跟用户抢滚动条 — 上翻阅读必须立刻让权"
  - "每个 token 重写整段 innerHTML 或逐字弹簧跳跃 — 导致闪烁并破坏文字划选复制"
  - "AI 模板味霓虹紫蓝光环、彩虹呼吸边框或左侧历史会话切换动画（0ms 瞬切）"
personality: calm-editorial-ai
tone: restrained
platforms:
  - web
  - desktop
  - ios
pairs_with_design_md: https://getdesign.md/claude/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#c96442"
tempo:
  press: 80ms
  micro: 160ms
  enter: 220ms
  panel: 280ms
  max: 360ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.98
  popover_enter: 1.0
  modal_enter: 0.98
mechanics:
  press: tonal-highlight
  popover: ink-dissolve
  state_button: ink-fade
  error: calm-fade
  toast: compact-bottom
  accordion: blur-reveal
macro:
  page_transition: editorial-fade
  scroll: smart-lock-36px
  data_feedback: blur-to-sharp
  gesture: none
native_mapping:
  ios: "SwiftUI .easeOut(duration: 0.22) ink opacity + inert thinking disclosure; never hijack scroll"
  android: "Compose AnimatedVisibility (expandVertically 240ms) + LazyColumn scroll lock >=36dp"
  miniprogram: "WXSS pure opacity 220ms chunk reveal + scroll-view lower-threshold respect"
budget:
  max_specs: 5
  specs:
    - ai-stream
    - accordion
    - fluid-height
    - dynamic-pill
    - tooltip-group
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Claude web interface observations (streaming prose, extended thinking disclosure, composer auto-resize) and compositor-only AI UI engineering benchmarks.
---

# Claude — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Claude. Not affiliated with or endorsed by Anthropic, PBC.

## 1. Motion Philosophy & Tempo

AI interfaces fail when they feel frantic—neon glows, jittering cursors, bouncing tokens, and auto-scroll fighting the reader. Claude's motion language takes the opposite stance: **quiet editorial composure**. Reading long-form reasoning requires a stable canvas where motion reduces cognitive friction instead of competing for attention.

Streaming chunks soften gently into view (`220ms`) like ink settling on paper; Extended Thinking panels expand smoothly without layout jump and tuck themselves away once the final answer begins; the input composer grows fluidly with multi-line prompts without jolting message history.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Micro state (hover, switch, focus) | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 1`), `opacity` |
| Panel / disclosure / ceiling | `280ms` (max `360ms`) | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `165ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `tonal-highlight`, Popover `ink-dissolve` (origin-anchored `scale >= 1`, never `scale(0)`), State Button `ink-fade` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `calm-fade`, Toast `compact-bottom`, Accordion `blur-reveal` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `editorial-fade` · Scroll `smart-lock-36px` · Data `blur-to-sharp` · Gesture `none`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: SwiftUI .easeOut(duration: 0.22) ink opacity + inert thinking disclosure; never hijack scroll
- **Android (`Compose`) & Mini Program**: Compose AnimatedVisibility (expandVertically 240ms) + LazyColumn scroll lock >=36dp · WXSS pure opacity 220ms chunk reveal + scroll-view lower-threshold respect

## 4. Signature Feel

### 4.1 Ink-Soft Token Stream & Smart Scroll Lock (`ai-stream`)
- Append each incoming text chunk as an immutable inline `<span>` animating `opacity: 0 -> 1` + `filter: blur(2px) -> none` over `220ms cubic-bezier(0.22, 1, 0.36, 1)` — smoothing uneven network bursts while keeping prior text selectable.
- Maintain a pure `isNearBottom(scrollTop, scrollHeight, clientHeight, threshold = 36)` lock state (passive scroll listener). Auto-follow ONLY while `locked === true`.

### 4.2 Quiet Thinking & Tool Disclosure (`accordion`)
- Render Extended Thinking or tool-call traces in a lower-contrast surface using `display: grid; grid-template-rows: 0fr -> 1fr` (`220ms cubic-bezier(0.22, 1, 0.36, 1)`), with `inert` applied when collapsed.
- When final answer streaming begins, auto-collapse the thinking panel once smoothly (`220ms`) unless the user explicitly clicked to keep it open.

### 4.3 Fluid Composer & Tray Container (`fluid-height`)
- Measure inner wrapper height with `ResizeObserver` when attachments, pasted snippets, or multi-line prompts change composer height, smoothing transitions (`240–280ms`) while suppressing animation on initial mount (`first-frame silent guard`).

### 4.4 Calm Status Pill (`dynamic-pill`)
- Display live agent phases (`Thinking`, `Reading file`, `Done`) in a restrained compact pill with subtle opacity breathing (`1.4s`, disabled under reduced motion) and smooth crossfade between phase labels.

## 5. Do NOT Animate & Reduced Motion

- **Fighting the user's scroll bar during generation** — unconditional `scrollTop = scrollHeight` on every token is a P0 UX failure; always honor upward scroll immediately.
- **Re-rendering whole message `innerHTML` per token** — causes flicker, repaints the entire thread, and breaks text selection/copying mid-stream.
- **Per-character bounce, slide-up, or synthetic typewriter lag** — never artificially slow down real tokens or make text hop vertically.
- **Sidebar conversation switching** — switch threads at `0ms` so navigating chat history feels instantaneous.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
