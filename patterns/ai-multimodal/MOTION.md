---
version: "2.0"
kind: pattern
id: ai-multimodal
name: AI & Multimodal
name_zh: AI 与流式多模态
tagline: 220ms ink-soft streaming with 36px scroll-lock respect, auto-collapsing thinking blocks, 3-state voice orb, and blur-to-sharp emergence.
tagline_zh: 220ms 墨水柔显流式输出、36px 不抢滚轮智能锁底、自动收起思考块、三态语音球体与生成式 UI 渐清显影。
tier: core
tone: restrained
platforms:
  - web
  - desktop
  - ios
  - android
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#d97757"
related_brands:
  - claude
  - chatgpt
  - cursor
  - perplexity
  - v0
tempo:
  press: 75ms
  micro: 140ms
  enter: 220ms
  panel: 320ms
  max: 380ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.25, 1, 0.5, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
native_mapping:
  ios: "SwiftUI smooth chunk opacity + ScrollViewReader respect user upward drag >36pt"
  android: "Compose LazyColumn userScrollEnabled smart follow + animated Voice Orb scale"
  miniprogram: "WXSS 220ms appended span fade + scroll-view smart lock + bottom composer safe-area"
budget:
  max_specs: 5
  specs:
    - ink-stream-36px-lock
    - voice-orb-states
    - thinking-auto-collapse
    - blur-to-sharp-emerge
    - inline-diff-flash
primitives_zh:
  - "220ms 柔显与 36px 不抢滚轮（ink-stream-36px-lock）：每个到达的流式 Chunk 追加为不可变行内节点，经 220ms 去模糊柔显平滑网络抖动；用户上翻超出 36px 立即解除自动滚底"
  - "三态合成层语音球体（voice-orb-states）：聆听 / 思考 / 播报三态仅靠规模与频率微调平滑过渡，严禁炫耀性 blur-3xl 紫蓝光斑与重绘滤镜"
  - "自动收起思考过程（thinking-auto-collapse）：推理阶段展开展示进程，首字作答落地瞬间经 grid-template-rows 轻柔收拢且不顶跳已有正文"
  - "生成式 UI 渐清显影（blur-to-sharp-emerge）：流式生成组件画布以 blur(6px)→0 + opacity 280ms 柔和落地，切预览/源码 Tab 保持 0ms"
  - "行内代码 Diff 采纳微闪（inline-diff-flash）：0ms 弹出幽灵补全，确认/拒绝仅给变动行 260ms 绿/红极轻底色脉冲，代码行数与缩进纹丝不动"
do_not_zh:
  - "在用户手动向上滚动重读历史时强行把滚动条拉回底部 — AI 产品第一大负向体验"
  - "每收到一个新 Token 就重写整段容器 innerHTML — 破坏用户正在拖选复制文字的选区并引发高度闪烁"
  - "装饰性紫蓝渐变背景或巨型 blur-3xl 发光球遮挡对话核心内容"
  - "在高频编程 IDE（类 Cursor）对行内补全或文件树加慢速滑动延迟 — 补全提示必须 0ms 直出"
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Production conversational & generative UI patterns across Claude, ChatGPT Voice, Cursor inline diffs, Perplexity research steps, and v0 canvas emergence.
---

# AI & Multimodal — MOTION.md

> Functional domain pattern for streaming LLMs, multimodal voice orbs, reasoning disclosures, generative UI previews, and AI code diffs. Preserve brand colors, dark/light surfaces, and typography from `./DESIGN.md`.

## 1. Motion Philosophy

AI interfaces communicate **live cognitive progress without visual anxiety or scroll theft**. Calm ink softening (`220ms`) smooths jagged network chunks, strict `36px` scroll locking respects the human reader the instant they scroll upward to re-read, thinking traces collapse out of the way gracefully once the answer starts, and inline code diffs confirm edits with subtle color pulses rather than jarring height shifts.

All palette tokens, bubble surfaces, monochrome/syntax typography, and brand accents remain strictly inherited from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Prompt action / diff key detent | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Ghost completion / Tab code preview | `0ms` | instant | `opacity` |
| Streamed chunk ink soften | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, subtle `filter: blur(2px->0)` |
| Thinking block `grid-template-rows` fold | `260ms` | `cubic-bezier(0.25, 1, 0.5, 1)` | `grid-template-rows`, `opacity` |
| Generative UI emerge & Voice state | `280–340ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, restrained `blur` |

- **Compositor-only Voice Orb**: Animate voice states (`Listening / Thinking / Speaking`) with crisp `transform: scale()` and `opacity` layers — NEVER `box-shadow` blur spreads or CPU-heavy multi-layer `blur-3xl` glow blobs.
- **Scroll-respect invariant**: Never fight `scrollTop` once the user is `> 36px` away from bottom. Offer a quiet floating `↓ Jump to latest` pill instead.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlay / Container Strategy | Touch & Safe Area Guardrails | Runtime & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** | Strict `@media (hover: hover)`; keyboard focus parity | Corner-anchored overlays / instant tables | Precision mouse & keyboard shortcut flow | Passive scroll + compositor transforms `<=380ms` |
| **Mobile Web / H5** | Zero sticky `:hover`; clean `:active` tap highlight | Bottom ActionSheet for multi-select drawers | `>=44×44px` hit targets + `env(safe-area-inset-bottom)` | Bind BOTH `pointerup` & `pointercancel` cleanly |
| **Native (`ios` / `android`)** | Spring velocity handoff & hardware haptics | Platform native sheets & shared transitions | Velocity-projected detents & edge-back swipe | SwiftUI smooth chunk opacity + ScrollViewReader respect user upward drag >36pt; Compose LazyColumn userScrollEnabled smart follow + animated Voice Orb scale |
| **Mini Program** | `.hover-class` active tap only | Fixed bottom drawer + mask `catchtouchmove` | Mandatory `env(safe-area-inset-bottom)` clearance | **WXSS 220ms appended span fade + scroll-view smart lock + bottom composer safe-area** |

- **Hover**: Prompt suggestion chips, copy buttons, and citation pills highlight within `@media (hover: hover)` in `<= 120ms`.
- **Active / Thinking State**: While reasoning runs, display calm single-line step progression or expandable thinking trace (`grid-template-rows`); auto-collapse gracefully as soon as final tokens stream unless user manually pinned it open.
- **Focus (`:focus-visible`)**: Keep prompt composer textarea, Stop Generating button, and Diff Accept/Reject buttons cleanly reachable with crisp `0ms` focus outlines.
- **Async Streaming**: Append new text spans incrementally (`appendChild`) so active DOM text selection (`window.getSelection()`) is NEVER wiped mid-stream.
- **Error / Interrupted Stream**: Preserve streamed partial text in place, show a calm inline Retry control (`0ms` layout jump), and never shake the conversation thread.
- **Break-UI Resilience**: Long citation titles, branch names, and code file paths in AI chips MUST pair `min-w-0` + `truncate`; streamed stage counts use `tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Physics & Spec | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| AI | Token / Prose Stream | Chunk Arrival / Scroll Up | Append immutable inline spans (`220ms` ink fade); unlock above `36px` | `220ms` | NEVER rewrite parent innerHTML (breaks user text selection) |
| AI | Multi-Modal Prompt Composer | Type / Attach / Stop Stream | `0ms` auto-grow typing; attachment chips enter `scale(0.92)->1`; **Stop button swaps at `0ms`** | `0ms` / `160ms` | Keep composer pinned cleanly above mobile virtual keyboard & safe-area |
| AI | Thinking Accordion | Reasoning -> Answer Starts | Expandable `grid-template-rows`; gently auto-folds on first answer token | `260ms` `move` | Preserve manual pin state if user explicitly clicked to inspect reasoning |
| AI | Tool-Call / Agent Execution Timeline | `pending -> running -> done/err` | Status glyph morphs cleanly (`160ms`); JSON arguments expand via `0fr -> 1fr` (`200ms`) | `160–200ms` | Use `tabular-nums` on elapsed latency; keep failed tool error visible without shake |
| AI | Compositor Voice Orb | Listening / Thinking / Speaking | Pure `transform: scale()` + `opacity` concentric pulse transitions | `240–340ms` | Zero CPU `blur-3xl` purple-blue glow blobs or layout repaints |
| AI | Streaming Artifact / Split Canvas | Open / Close Side Artifact | Workspace splits smoothly (`260ms` compositor slide/opacity) while keeping chat stream readable | `260ms` `move` | Instant `0ms` toggle between Preview / Code tabs inside artifact pane |
| AI | Inline Citation Hover Preview | Hover / Focus Citation `[1]` | `240ms` warm-up popover (`scale 0.95->1`) anchored near badge showing source excerpt | `180ms` `enter` | Guard hover in `@media (hover: hover)`; accessible via keyboard focus / mobile tap sheet |
| AI | Regenerate / Branch Version Switch | Click `< 2 / 3 >` | **`0ms` instant branch content swap** with `tabular-nums` counter — zero full-thread flash | `0ms` | Keep scroll position anchored to the user's prompt header |
| AI | Inline Code Diff & UI Emerge | ⌘Y/⌘N / Canvas Generate | `0ms` ghost completion; `260ms` semantic green/crimson line flash; `blur(6px)->0` | `0ms`–`280ms` | Zero line-number or indent shift when accepting diffs |
| AI | Progressive Image / Media Generation | Generating -> Settled | Aspect-locked placeholder (`CLS = 0`) clears softly via `blur(10px) -> 0` + `opacity` (`320ms`) | `320ms` `enter` | Flatten blur sweep instantly under `prefers-reduced-motion: reduce` |

## 5. Signature Motion Primitives

### 5.1 Ink-Soft Stream + 36px Smart Scroll Lock (`ink-stream-36px-lock`)
- Append each streamed chunk as an immutable inline node fading cleanly over `220ms` (`opacity: 0.25 -> 1`, optional `blur(2px -> 0)`). Check `scrollHeight - (scrollTop + clientHeight) <= 36`; if user scrolls up beyond `36px`, unlock immediately and render a quiet jump pill.

### 5.2 3-State Compositor Voice Orb (`voice-orb-states`)
- Morph smoothly across `Listening` (steady calm scale detent), `Thinking` (tight concentric orbital shift), and `Speaking` (audio-driven compositor scale pulse) while keeping surrounding chat controls rock steady.

### 5.3 Auto-Collapsing Thinking Block (`thinking-auto-collapse`)
- Wrap extended reasoning notes in `grid-template-rows: 0fr -> 1fr` (`inert` when folded) and auto-collapse smoothly (`260ms`) once the answer stream starts unless explicitly pinned open by the user.

### 5.4 Blur-to-Sharp Generative UI Emergence (`blur-to-sharp-emerge`)
- Materialize generated UI blocks softly (`blur(6px) -> 0` + `scale(0.97) -> 1` + `opacity` over `280ms`), keeping Preview/Code mode switches strictly `0ms`.

### 5.5 Zero-Shift Inline Code Diff Flash (`inline-diff-flash`)
- Show ghost code inline at `0ms` latency; on accept (`⌘Y`) or reject (`⌘N`), flash the changed code lines briefly (`260ms` semantic green/crimson wash fading cleanly) with zero font size or indent shift.

## 6. Do NOT Animate

- **Re-writing parent container HTML per streamed token** — breaks text selection and jitters reading flow.
- **Auto-scrolling to bottom when the reader scrolled up (`> 36px` tolerance)** — always respect manual scroll control.
- **Cliché purple-blue `blur-3xl` glow blobs or bouncing AI sparkle icons** cluttering chat canvases.
- **Latency on IDE inline code completions or Stop Generating buttons** — keep controls `0ms` responsive.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Render incoming streamed chunks directly at `opacity: 1; filter: none`, replace pulsing voice orbs with static status rings/labels, and collapse thinking blocks crisply (`1ms`).
  - `decorative`: Disable ink blur filters and continuous speaking oscillations.
  - `material`: Freeze blurred glass citation popovers to opaque high-contrast panels.
- **Selection Wipe Pitfall**: Never replace existing streamed paragraphs during live updates; append only new span fragments so users can highlight and copy earlier sentences mid-generation.

## 8. Known Gaps & Verification Gate

### Known Gaps
- True microphone amplitude reactivity requires Web Audio `AnalyserNode` binding; showcase clean deterministic idle/thinking/speaking states when microphone permission is absent.

### Verification Gate
- [ ] Scrolling upward `> 36px` mid-stream immediately disengages auto-follow and surfaces a clean jump-to-bottom control.
- [ ] Text selection inside streamed output survives live token arrival unbroken.
- [ ] Voice Orb uses compositor-only transforms without `blur-3xl` cliché gradients.
- [ ] Static audit passes cleanly:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
