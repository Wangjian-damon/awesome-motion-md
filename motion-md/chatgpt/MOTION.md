---
version: "2.0"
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
native_mapping:
  ios: "UIKit/SwiftUI smooth 220ms fade chunks + UIImpactFeedbackGenerator(.light) on voice orb transitions"
  android: "Compose tween(220, FastOutSlowIn) + IME WindowInsets smooth composer lift"
  miniprogram: "WXSS immutable rich-text append + fixed bottom composer with env(safe-area-inset-bottom)"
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

## 1. Motion Philosophy & Tempo

ChatGPT bridges **everyday mass-market approachability with dense workspace tooling**. Its motion language centers on two distinct anchors: a calm, legible streaming thread that respects reader control (`36px` smart scroll-lock), and an organic **living voice orb** (`Listening -> Thinking -> Speaking`) driven purely by compositor `scale` and `opacity` waves so conversational cadence feels alive without exhausting battery or fighting screen readers.

Opening Canvas or switching tools smoothly parts the layout with heavily damped `cubic-bezier(0.32, 0.72, 0, 1)` curves (`280–320ms`), while routine prompt submission, thread switching, and Stop actions remain instant (`0ms`).

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.96)`) |
| Micro state (hover, switch, focus) | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.92`), `opacity` |
| Panel / disclosure / ceiling | `320ms` (max `380ms`) | `cubic-bezier(0.32, 0.72, 0, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `squishy-spring`, Popover `blur-morph` (origin-anchored `scale >= 0.92`, never `scale(0)`), State Button `vertical-blur-roll` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `calm-fade`, Toast `compact-bottom`, Accordion `blur-reveal` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `editorial-fade` · Scroll `smart-lock-36px` · Data `blur-to-sharp` · Gesture `none`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: UIKit/SwiftUI smooth 220ms fade chunks + UIImpactFeedbackGenerator(.light) on voice orb transitions
- **Android (`Compose`) & Mini Program**: Compose tween(220, FastOutSlowIn) + IME WindowInsets smooth composer lift · WXSS immutable rich-text append + fixed bottom composer with env(safe-area-inset-bottom)

## 4. Signature Feel

### 4.1 Multi-State Voice Orb (`voice-wave`)
- Transition seamlessly between `Listening` (calm `1.0 -> 1.06` concentric ring breath), `Thinking` (tight `0.94 -> 1.03` cadence), and `Speaking` (expressive rhythmic cadence) via CSS custom properties + `transform` / `opacity` only.
- Under `prefers-reduced-motion: reduce`, freeze scaling waves immediately and show clear text/ring status cues.

### 4.2 Scroll-Respecting AI Stream (`ai-stream`)
- Append chunks without rewriting preceding DOM nodes; honor `isNearBottom(scrollTop, scrollHeight, clientHeight, 36)` so upward user scroll unlocks following instantaneously.

### 4.3 Blur-Morph Model & Tool Popover (`anchor-popover`)
- Reveal model switcher and attachment menus from `scale(0.92) translateY(-4px)` + `blur(5px -> 0)` over `240ms`, keeping `blur` static once open.

### 4.4 Fluid Composer Auto-Resize (`fluid-height`)
- Smoothly adapt prompt box height as multi-line code or attachments are pasted while suppressing mount-time `0px` reveal (`first-frame silent guard`).

## 5. Do NOT Animate & Reduced Motion

- **Unconditional scroll-to-bottom hijacking during long responses** — P0 usability failure when users review earlier code.
- **Animating `width` or `box-shadow` spread continuously on Voice Mode orbs** — drains mobile battery and drops frames.
- **Conversation thread switching (`New Chat` / history items)** — swap threads instantaneously at `0ms`.
- **Neon purple-blue AI slop glows behind cards or composer borders** — keep surfaces clean and calm.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
