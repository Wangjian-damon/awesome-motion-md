---
version: "1.1"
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

## 1. Motion Philosophy

Duolingo sits at the opposite pole from ultra-austere productivity tools: **every tap should feel like pressing a joyful, physical toy key**. Buttons carry a bottom lip that physically compresses downward on press, progress bars spring forward with a hint of elastic overshoot (`cubic-bezier(0.34, 1.42, 0.64, 1)`), and streak counters celebrate milestones cleanly without slowing down rapid learners.

The secret behind Duolingo's craft is **controlled exuberance**: energy is concentrated strictly on active decisions (tapping an answer tile, hitting Check, advancing a streak), while resting cards stay calm and the Continue button is ALWAYS immediately clickable mid-celebration.

This file governs **time, physics, interaction states, and restraint only**. Inherit Feather Green, chunky rounded surfaces, and typography untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| 3D key-lip press compression | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`translateY(3px)` / `scale(0.96)`), `box-shadow` |
| Word tile select / badge pop | `150ms` | `cubic-bezier(0.34, 1.42, 0.64, 1)` | `transform`, `opacity`, `background-color`, `border-color` |
| Streak increment / card pop-in | `240ms` | `cubic-bezier(0.34, 1.42, 0.64, 1)` | `transform` (`scale(0.92)` -> `1`), `opacity` |
| Lesson feedback banner / progress surge | `340ms` | `cubic-bezier(0.34, 1.32, 0.64, 1)` | `transform`, `opacity` |
| Dismiss / reset | `160ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Compositor-first**: Animate `transform` and `opacity` (plus crisp shadow offset for the tactile key lip). Never use `transition: all` or animate `width`/`height` layout properties.
- **Interruptible celebration**: Reward animations must NEVER block the next tap; pressing Continue mid-bounce immediately advances the state.

## 3. Interaction State Matrix

- **Hover**: Scope `:hover` elevation or brightness shifts inside `@media (hover: hover)` so touch taps never freeze in a highlighted state.
- **Active / Press**: Compress primary 3D buttons down by `3px` along Y (collapsing bottom lip shadow cleanly in `75ms`) and subtly scale flat icon triggers to `0.96`.
- **Focus (`:focus-visible`)**: Bold `2–3px` outer focus ring with `2px` offset so keyboard learners navigate answer choices effortlessly.
- **Correct vs Mistake Feedback**: Correct checks slide up a celebratory footer banner (`240ms`) + spring-scale the streak counter (`1 -> 1.12 -> 1`); wrong answers trigger a fast `320ms` damped horizontal shake (`±5px` via independent CSS `translate`) and keep retry immediately actionable.
- **Touch Targets & Break-UI**: Enforce `>= 48x48px` tap targets on mobile answer chips; pair `min-w-0` + `truncate` on long lesson titles or streak badges.

## 4. Signature Motion Primitives

### 4.1 3D Tactile Key-Press Button (`tactile-key-button`)
- Pair a solid `4px` bottom lip shadow with `transform: translateY(3px)` on `:active` (`75ms`) so the button physically clicks into the surface rather than merely dimming.
- Keep `idle / checking / correct / retry` labels stacked in one CSS Grid cell (`grid-area: 1 / 1`) for `0px` width jump, with `>= 400ms` min loading guard when calling remote grading.

### 4.2 Elastic Streak & XP Pop (`streak-number-pop`)
- On increment, roll only changed digits vertically with `tabular-nums` and pulse the badge scale `1 -> 1.12 -> 1` in `240ms cubic-bezier(0.34, 1.42, 0.64, 1)` without displacing adjacent HUD counters.

### 4.3 Spring Progress Bar (`progress-spring-bar`)
- Drive lesson fill strictly via `transform: scaleX(var(--progress))` (`transform-origin: left center`) over `340ms cubic-bezier(0.34, 1.32, 0.64, 1)` — zero width reflow, subtle elastic settle at the new milestone.

### 4.4 Interruptible Feedback Sheet (`answer-feedback-sheet`)
- Slide result sheet up from `translate3d(0, 100%, 0)` in `260ms` with immediate `Continue` button focusability (zero artificial delay before acceptance).

### 4.5 Playful Tilt Mistake Wobble (`mistake-shake`)
- Animate independent CSS `translate` + slight `rotate` (`0 -> -7px/-2deg -> 7px/2deg -> -4px/-1deg -> 2px/0.5deg -> 0`) in `360ms` so wrong answers feel unmistakably playful and physical without blocking immediate retry.

## 5. Do NOT Animate

- **Blocking the Continue / Next button during reward animations** — fast learners must be able to hammer through exercises at `0ms` friction.
- **Continuous idle bouncing on resting cards or buttons** — keep energy reserved strictly for user-triggered moments and milestones.
- **Typing latency in fill-in-the-blank inputs** — keystroke entry stays `0ms`.
- **Entering modals from `scale(0)`** — always start `>= scale(0.92)` so cards feel chunky and solid, never fragile.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Remove spring overshoot, shake, and vertical slide; retain clear color/icon confirmation and instant `1ms` opacity/state transitions.
  - `decorative`: Disable confetti bursts, character celebration loops, and streak sparkles completely.
  - `material`: Freeze surface gloss/shine highlights statically.
- **Consecutive Shake Pitfall**: Triggering two wrong answers in a row fails to replay CSS keyframes unless `.is-shaking` is removed and forced to flush before re-adding.
- **Pointer-Cancel Pitfall**: If a mobile learner presses a 3D button and scrolls away, release the depressed lip immediately on `pointercancel`.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Duolingo's character mascot animations rely on Rive state machines and custom vector rigs outside standard CSS/DOM specs; this file captures the UI control physics and feedback choreography surrounding them.
- Exact native iOS/Android spring stiffness constants vary by device class; web bezier equivalents target the same perceptual bounce (`dampingRatio ~0.64`).

### Verification Gate
- [ ] All routine UI transitions stay `<= 420ms`, use `transform`/`opacity` (never `width` on progress bars or `transition: all`), and remain interruptible.
- [ ] `:hover` rules stay inside `@media (hover: hover)`, mobile chips are `>= 44x44px`, and `prefers-reduced-motion: reduce` strips overshoot/shake cleanly.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
