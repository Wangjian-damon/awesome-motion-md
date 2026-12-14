---
version: "2.0"
id: duolingo
name: Duolingo
category: Consumer Apps & Gamified UX
scenarios:
  - mobile-app
tagline: Playful 3D tactile key-press sink, energetic spring overshoot rewards, and crisp mistake recovery that never blocks your next tap.
tagline_zh: 实体按键下沉感、多巴胺 Q 弹过冲奖励与永不阻塞连点的错题抖动反馈。
primitives_zh:
  - "3D 实体按键（tactile-key-button）：搭配底部 4px 立体阴影与 :active 75ms translateY(3px) 下沉，真正像实体键帽按进界面"
  - "弹性连击与进度条（progress-spring-bar）：仅通过 transform: scaleX() + tabular-nums 驱动弹性过冲（340ms），零重排不阻塞连点"
  - "俏皮倾角错题晃动（mistake-shake）：答错触发 ±7px 与 ±2deg 弹性晃动（360ms），结束后立刻可点击重答"
do_not_zh:
  - "在奖励动画期间锁死「继续/下一题」按钮 — 必须随时允许 0ms 无摩擦连点跳过"
  - "静止卡片或默认按钮持续空闲弹跳 — 能量仅用于用户触发的关键时刻"
  - "填空输入延迟或从 scale(0) 弹窗 — 键入保持 0ms，弹层起步 >=0.86"
personality: juicy-gamified
tone: showcase
platforms:
  - ios
  - android
  - web
pairs_with_design_md: https://getdesign.md/duolingo/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#58cc02"
tempo:
  press: 75ms
  micro: 150ms
  enter: 240ms
  panel: 340ms
  max: 420ms
easing:
  enter: cubic-bezier(0.34, 1.42, 0.64, 1)
  move: cubic-bezier(0.34, 1.32, 0.64, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.96
  popover_enter: 0.86
  modal_enter: 0.88
mechanics:
  press: 3d-key-sink
  popover: bouncy-hop
  state_button: 3d-key-pop
  error: playful-tilt-shake
  toast: bottom-banner
  accordion: spring-unfold
macro:
  page_transition: directional-push
  scroll: none
  data_feedback: optimistic-pop
  gesture: drag-reorder
spring:
  response: 0.30
  damping_ratio: 0.64
native_mapping:
  ios: "SwiftUI .spring(response: 0.30, dampingFraction: 0.64) + UIImpactFeedbackGenerator(.medium)"
  android: "Compose spring(dampingRatio = 0.64f, stiffness = 380f) + HapticFeedbackType.TextHandleMove"
  miniprogram: "WXSS 3D key bottom-lip transform + wx.vibrateShort({type:\"medium\"}) on milestones; 0 touchmove setData"
budget:
  max_specs: 5
  specs:
    - tactile-key-button
    - streak-number-pop
    - progress-spring-bar
    - answer-feedback-sheet
    - mistake-shake
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Duolingo web & mobile lesson flows, published Duolingo design engineering principles on tactile chunkiness and celebratory feedback.
---

# Duolingo — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Duolingo. Not affiliated with or endorsed by Duolingo, Inc.

## 1. Motion Philosophy & Tempo

Duolingo sits at the opposite pole from ultra-austere productivity tools: **every tap should feel like pressing a joyful, physical toy key**. Buttons carry a bottom lip that physically compresses downward on press, progress bars spring forward with a hint of elastic overshoot (`cubic-bezier(0.34, 1.42, 0.64, 1)`), and streak counters celebrate milestones cleanly without slowing down rapid learners.

The secret behind Duolingo's craft is **controlled exuberance**: energy is concentrated strictly on active decisions (tapping an answer tile, hitting Check, advancing a streak), while resting cards stay calm and the Continue button is ALWAYS immediately clickable mid-celebration.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.96)`) |
| Micro state (hover, switch, focus) | `150ms` | `cubic-bezier(0.34, 1.42, 0.64, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `240ms` | `cubic-bezier(0.34, 1.42, 0.64, 1)` | `transform` (`>= 0.86`), `opacity` |
| Panel / disclosure / ceiling | `340ms` (max `420ms`) | `cubic-bezier(0.34, 1.32, 0.64, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset` (spring response `0.3s`, damping `0.64`). NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `3d-key-sink`, Popover `bouncy-hop` (origin-anchored `scale >= 0.86`, never `scale(0)`), State Button `3d-key-pop` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `playful-tilt-shake`, Toast `bottom-banner`, Accordion `spring-unfold` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `directional-push` · Scroll `none` · Data `optimistic-pop` · Gesture `drag-reorder`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: SwiftUI .spring(response: 0.30, dampingFraction: 0.64) + UIImpactFeedbackGenerator(.medium)
- **Android (`Compose`) & Mini Program**: Compose spring(dampingRatio = 0.64f, stiffness = 380f) + HapticFeedbackType.TextHandleMove · WXSS 3D key bottom-lip transform + wx.vibrateShort({type:\"medium\"}) on milestones; 0 touchmove setData

## 4. Signature Feel

### 4.1 3D Tactile Key-Press Button (`tactile-key-button`)
- Pair a solid `4px` bottom lip shadow with `transform: translateY(3px)` on `:active` (`75ms`) so the button physically clicks into the surface rather than merely dimming.
- Keep `idle / checking / correct / retry` labels stacked in one CSS Grid cell (`grid-area: 1 / 1`) for `0px` width jump, with `>= 400ms` min loading guard when calling remote grading.

### 4.2 Elastic Streak & XP Pop (`streak-number-pop`)
- On increment, roll only changed digits vertically with `tabular-nums` and pulse the badge scale `1 -> 1.12 -> 1` in `240ms cubic-bezier(0.34, 1.42, 0.64, 1)` without displacing adjacent HUD counters.

### 4.3 Spring Progress Bar (`progress-spring-bar`)
- Drive lesson fill strictly via `transform: scaleX(var(--progress))` (`transform-origin: left center`) over `340ms cubic-bezier(0.34, 1.32, 0.64, 1)` — zero width reflow, subtle elastic settle at the new milestone.

### 4.4 Interruptible Feedback Sheet (`answer-feedback-sheet`)
- Slide result sheet up from `translate3d(0, 100%, 0)` in `260ms` with immediate `Continue` button focusability (zero artificial delay before acceptance).

## 5. Do NOT Animate & Reduced Motion

- **Blocking the Continue / Next button during reward animations** — fast learners must be able to hammer through exercises at `0ms` friction.
- **Continuous idle bouncing on resting cards or buttons** — keep energy reserved strictly for user-triggered moments and milestones.
- **Typing latency in fill-in-the-blank inputs** — keystroke entry stays `0ms`.
- **Entering modals from `scale(0)`** — always start `>= scale(0.92)` so cards feel chunky and solid, never fragile.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
