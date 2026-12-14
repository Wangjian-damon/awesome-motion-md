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
forms:
  input_focus: border-tint
  toggle: spring-thumb
  select: fold-menu
  slider_stepper: tabular-detent
  upload: dropzone-glow
  validation: inline-grid-0fr
canvas:
  dnd: none
  selection: none
  shortcuts: inline-kbd-hint
spatial_3d: off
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

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; squishy-spring press (`80ms`); crisp `0ms` `:focus-visible` | Subtle 3D perspective fold dropdown (240ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `inline-kbd-hint` | Native wheel (scroll: `smart-lock-36px`); data: `blur-to-sharp`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`320ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `none`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | UIKit/SwiftUI smooth 220ms fade chunks + UIImpactFeedbackGenerator(.light) on voice orb transitions; Compose tween(220, FastOutSlowIn) + IME WindowInsets smooth composer lift | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS immutable rich-text append + fixed bottom composer with env(safe-area-inset-bottom)** |

- **Hover**: Wrap message copy/regenerate/thumbs-up reveals inside `@media (hover: hover)` (`150ms` opacity); ensure touch users keep essential actions reachable cleanly.
- **Active / Press**: `scale(0.96)` (`80ms`) on Send, Voice toggle, and Canvas pills; revert immediately on `pointercancel`.
- **Focus (`:focus-visible`)**: Crisp `2px` high-contrast ring on composer inputs, thread list buttons, and modal controls; restore trigger focus on `Escape`.
- **Error & Retry States**: On rate-limit or network dropout, keep typed prompt intact and fade inline error banner calmly (`calm-fade`, ZERO shake) with immediate Retry button.
- **Break-UI Resilience**: Long model names, artifact titles, and attachment filenames MUST combine `min-w-0` + `truncate`; token counters and voice timers enforce `tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `squishy-spring` press (`scale(0.96)`) + `@media (hover: hover)` tint | `80ms` / `150ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `150ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `150ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `vertical-blur-roll` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `240ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + 140ms smooth focus ring tint | `0ms` type / `150ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick | `150ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: subtle 3D fold list on Desktop; ActionSheet on Mobile | `240ms` desk / `320ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout | `0ms` scrub / `80ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: subtle dragover border highlight + scaleX progress fill | `150ms`–`240ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `calm-fade` / `inline-grid-0fr` | `150ms` / `380ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)) | `240ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `blur-morph` (`scale(0.92) -> 1`, trigger corner origin) | `240ms` in / `150ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.94)` (editorial-fade) with `inert` scrim | `240ms`–`320ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `320ms` `cubic-bezier(0.32, 0.72, 0, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `compact-bottom` capped at `<=3` visible cards | `240ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Calm opacity cross-dissolve (`180–240ms`) | `240ms` | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `150ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `blur-reveal` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `320ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: lightweight kbd badges with 0ms mode switching; filter list `0ms` | `240ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `320ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`150ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `blur-to-sharp`; `scaleY` bars & `stroke-dashoffset` arcs | `240ms`–`380ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `smart-lock-36px` (zero scroll hijacking; `once: true`) | `0ms` scrub / `320ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `none` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `320ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `240ms`–`380ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Multi-State Voice Orb (`voice-wave`)
- Transition seamlessly between `Listening` (calm `1.0 -> 1.06` concentric ring breath), `Thinking` (tight `0.94 -> 1.03` cadence), and `Speaking` (expressive rhythmic cadence) via CSS custom properties + `transform` / `opacity` only.
- Under `prefers-reduced-motion: reduce`, freeze scaling waves immediately and show clear text/ring status cues.

### 5.2 Scroll-Respecting AI Stream (`ai-stream`)
- Append chunks without rewriting preceding DOM nodes; honor `isNearBottom(scrollTop, scrollHeight, clientHeight, 36)` so upward user scroll unlocks following instantaneously.

### 5.3 Blur-Morph Model & Tool Popover (`anchor-popover`)
- Reveal model switcher and attachment menus from `scale(0.92) translateY(-4px)` + `blur(5px -> 0)` over `240ms`, keeping `blur` static once open.

### 5.4 Fluid Composer Auto-Resize (`fluid-height`)
- Smoothly adapt prompt box height as multi-line code or attachments are pasted while suppressing mount-time `0px` reveal (`first-frame silent guard`).

### 5.5 Zero-Width-Jump Action Button (`state-button`)
- Stack states inside CSS Grid `grid-area: 1 / 1` with vertical blur-roll (`±0.7em` + `blur(2.5px)`) and `>= 400ms` loading anti-flash guard.

## 6. Do NOT Animate

- **Unconditional scroll-to-bottom hijacking during long responses** — P0 usability failure when users review earlier code.
- **Animating `width` or `box-shadow` spread continuously on Voice Mode orbs** — drains mobile battery and drops frames.
- **Conversation thread switching (`New Chat` / history items)** — swap threads instantaneously at `0ms`.
- **Neon purple-blue AI slop glows behind cards or composer borders** — keep surfaces clean and calm.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse stream blurs, popover slides, and vertical text rolls to `1ms` crisp opacity states while keeping `36px` scroll-lock active.
  - `decorative`: Freeze breathing voice orb scale waves into static state indicators.
  - `material`: Lock Canvas header and popover backdrops statically without blur transitions.
- **Composer Caret Pitfall**: Opening or closing Canvas side-by-side panes must preserve composer scroll and caret selection cleanly.

## 8. Known Gaps & Verification Gate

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
