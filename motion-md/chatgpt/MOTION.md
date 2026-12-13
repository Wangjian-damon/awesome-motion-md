---
version: "1.1"
id: chatgpt
name: ChatGPT (OpenAI)
category: AI & LLM Platforms
scenarios:
  - ai-product
  - mobile-app
tagline: Conversational AI fluidity — living voice orb transitions, calm Canvas split choreography, and non-blocking stream pacing.
tagline_zh: 对话式 AI 流畅交互 — 呼吸语音球体态变、沉稳 Canvas 分屏转场与不抢滚轮的流式生成。
primitives_zh:
  - "语音球体三态呼吸（voice-orb）：仅通过 transform scale 与 opacity 在聆听/思考/说话间平滑过渡，绝不触碰宽高重排"
  - "Canvas 分屏与编辑器滑入（shared-element）：280ms 水平分屏压缩对话栏，保持光标位置与上下文连续"
  - "36px 智能锁底流式输出（ai-stream）：上翻超过 36px 立即停止拉底并显示回底胶囊，弱动效下冻结语音球光晕"
do_not_zh:
  - "生成回复期间强制 scrollTop 到底部抢夺用户视线"
  - "侧边栏历史对话切换或开启新对话加整页转场动画（必须 0ms 瞬切）"
  - "普通消息列表或输入框套用紫蓝渐变霓虹流光边框"
personality: conversational-fluidity
tone: balanced
platforms:
  - web
  - ios
  - android
  - desktop
pairs_with_design_md: https://getdesign.md/apple/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#10a37f"
tempo:
  press: 80ms
  micro: 150ms
  enter: 240ms
  panel: 320ms
  max: 380ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.32, 0.72, 0, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.96
  popover_enter: 0.92
  modal_enter: 0.94
mechanics:
  press: squishy-spring
  popover: blur-morph
  state_button: vertical-blur-roll
  error: calm-fade
  toast: compact-bottom
  accordion: blur-reveal
macro:
  page_transition: editorial-fade
  scroll: smart-lock-36px
  data_feedback: blur-to-sharp
  gesture: none
budget:
  max_specs: 5
  specs:
    - ai-stream
    - voice-wave
    - fluid-height
    - anchor-popover
    - state-button
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public ChatGPT web, macOS desktop, and iOS Voice Mode observations focused on Canvas panel handoffs, multi-state voice orb physics, and non-blocking streaming.
---

# ChatGPT (OpenAI) — MOTION.md

> Independent motion analysis inspired by publicly observable UX in ChatGPT. Not affiliated with or endorsed by OpenAI.

## 1. Motion Philosophy

ChatGPT bridges **everyday mass-market approachability with dense workspace tooling**. Its motion language centers on two distinct anchors: a calm, legible streaming thread that respects reader control (`36px` smart scroll-lock), and an organic **living voice orb** (`Listening -> Thinking -> Speaking`) driven purely by compositor `scale` and `opacity` waves so conversational cadence feels alive without exhausting battery or fighting screen readers.

Opening Canvas or switching tools smoothly parts the layout with heavily damped `cubic-bezier(0.32, 0.72, 0, 1)` curves (`280–320ms`), while routine prompt submission, thread switching, and Stop actions remain instant (`0ms`).

This file governs **time, physics, interaction states, and restraint only**. Inherit clean monochrome surfaces, rounded composer chrome, and brand tokens untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Button / model-chip press | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.96)`) |
| Hover reveal / action bar fade | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `background-color`, `transform` |
| Stream chunk reveal / popover / orb morph | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `transform`, `filter` (`blur(5px -> 0)` on morph only) |
| Canvas split drawer / sidebar glide | `320ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform` (`translate3d`), `opacity` |
| Dismiss / collapse | `170ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Compositor-only voice orb**: Drive idle/thinking/speaking orb pulses solely via `transform: scale(...)` and `opacity`; never mutate `box-shadow` blur radii or `width`/`height` per frame.
- **No `transition: all`**: Specify transitioned properties explicitly; ceiling strictly `<= 380ms`.

## 3. Interaction State Matrix

- **Hover**: Wrap message copy/regenerate/thumbs-up reveals inside `@media (hover: hover)` (`150ms` opacity); ensure touch users keep essential actions reachable cleanly.
- **Active / Press**: `scale(0.96)` (`80ms`) on Send, Voice toggle, and Canvas pills; revert immediately on `pointercancel`.
- **Focus (`:focus-visible`)**: Crisp `2px` high-contrast ring on composer inputs, thread list buttons, and modal controls; restore trigger focus on `Escape`.
- **Error & Retry States**: On rate-limit or network dropout, keep typed prompt intact and fade inline error banner calmly (`calm-fade`, ZERO shake) with immediate Retry button.
- **Break-UI Resilience**: Long model names, artifact titles, and attachment filenames MUST combine `min-w-0` + `truncate`; token counters and voice timers enforce `tabular-nums`.

## 4. Signature Motion Primitives

### 4.1 Multi-State Voice Orb (`voice-wave`)
- Transition seamlessly between `Listening` (calm `1.0 -> 1.06` concentric ring breath), `Thinking` (tight `0.94 -> 1.03` cadence), and `Speaking` (expressive rhythmic cadence) via CSS custom properties + `transform` / `opacity` only.
- Under `prefers-reduced-motion: reduce`, freeze scaling waves immediately and show clear text/ring status cues.

### 4.2 Scroll-Respecting AI Stream (`ai-stream`)
- Append chunks without rewriting preceding DOM nodes; honor `isNearBottom(scrollTop, scrollHeight, clientHeight, 36)` so upward user scroll unlocks following instantaneously.

### 4.3 Blur-Morph Model & Tool Popover (`anchor-popover`)
- Reveal model switcher and attachment menus from `scale(0.92) translateY(-4px)` + `blur(5px -> 0)` over `240ms`, keeping `blur` static once open.

### 4.4 Fluid Composer Auto-Resize (`fluid-height`)
- Smoothly adapt prompt box height as multi-line code or attachments are pasted while suppressing mount-time `0px` reveal (`first-frame silent guard`).

### 4.5 Zero-Width-Jump Action Button (`state-button`)
- Stack states inside CSS Grid `grid-area: 1 / 1` with vertical blur-roll (`±0.7em` + `blur(2.5px)`) and `>= 400ms` loading anti-flash guard.

## 5. Do NOT Animate

- **Unconditional scroll-to-bottom hijacking during long responses** — P0 usability failure when users review earlier code.
- **Animating `width` or `box-shadow` spread continuously on Voice Mode orbs** — drains mobile battery and drops frames.
- **Conversation thread switching (`New Chat` / history items)** — swap threads instantaneously at `0ms`.
- **Neon purple-blue AI slop glows behind cards or composer borders** — keep surfaces clean and calm.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse stream blurs, popover slides, and vertical text rolls to `1ms` crisp opacity states while keeping `36px` scroll-lock active.
  - `decorative`: Freeze breathing voice orb scale waves into static state indicators.
  - `material`: Lock Canvas header and popover backdrops statically without blur transitions.
- **Composer Caret Pitfall**: Opening or closing Canvas side-by-side panes must preserve composer scroll and caret selection cleanly.

## 7. Known Gaps & Verification Gate

### Known Gaps
- ChatGPT's native WebRTC / iOS Voice Mode audio-FFT amplitude reactivity depends on live microphone PCM streams outside static CSS curves; this spec defines the multi-state motion envelope and DOM state choreography.
- Exact proprietary React Spring / Framer Motion configs are harmonized into the `150–320ms` band.

### Verification Gate
- [ ] Voice orb animates strictly via `transform` and `opacity`, freezes cleanly under `prefers-reduced-motion: reduce`.
- [ ] AI stream releases auto-follow instantaneously when user scrolls upward `> 36px`.
- [ ] All `:hover` rules stay inside `@media (hover: hover)` and zero `transition: all` exists.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
