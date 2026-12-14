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
forms:
  input_focus: border-tint
  toggle: squish-pop
  select: native-sheet
  slider_stepper: spring-thumb
  upload: optimistic-card
  validation: playful-nudge
canvas:
  dnd: lifted-card-spring
  selection: none
  shortcuts: inline-kbd-hint
spatial_3d: hero-only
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

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; 3d-key-sink press (`75ms`); crisp `0ms` `:focus-visible` | Flat vertical dropdown (240ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `lifted-card-spring`; HUD: `inline-kbd-hint` | Native wheel (scroll: `none`); data: `optimistic-pop`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; 3D key bottom-lip compress (`translateY(3px)`), `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`340ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `drag-reorder`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | SwiftUI .spring(response: 0.30, dampingFraction: 0.64) + UIImpactFeedbackGenerator(.medium); Compose spring(dampingRatio = 0.64f, stiffness = 380f) + HapticFeedbackType.TextHandleMove | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS 3D key bottom-lip transform + wx.vibrateShort({type:"medium"}) on milestones; 0 touchmove setData** |

- **Hover**: Scope `:hover` elevation or brightness shifts inside `@media (hover: hover)` so touch taps never freeze in a highlighted state.
- **Active / Press**: Compress primary 3D buttons down by `3px` along Y (collapsing bottom lip shadow cleanly in `75ms`) and subtly scale flat icon triggers to `0.96`.
- **Focus (`:focus-visible`)**: Bold `2–3px` outer focus ring with `2px` offset so keyboard learners navigate answer choices effortlessly.
- **Correct vs Mistake Feedback**: Correct checks slide up a celebratory footer banner (`240ms`) + spring-scale the streak counter (`1 -> 1.12 -> 1`); wrong answers trigger a fast `320ms` damped horizontal shake (`±5px` via independent CSS `translate`) and keep retry immediately actionable.
- **Touch Targets & Break-UI**: Enforce `>= 48x48px` tap targets on mobile answer chips; pair `min-w-0` + `truncate` on long lesson titles or streak badges.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `3d-key-sink` press (`scale(0.96)`) + `@media (hover: hover)` tint | `75ms` / `150ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `150ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `150ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `3d-key-pop` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `240ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + 140ms smooth focus ring tint | `0ms` type / `150ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `150ms` `cubic-bezier(0.34, 1.42, 0.64, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: chunky 3D detent + elastic pop feedback | `150ms` `cubic-bezier(0.34, 1.42, 0.64, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile | `240ms` desk / `340ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 drag + weighted thumb detent & release settle | `0ms` scrub / `75ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: 0ms optimistic attachment preview + scaleX transfer indicator | `150ms`–`240ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `playful-tilt-shake` / `playful-nudge` | `150ms` / `420ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: localized gentle nudge (±3–7px) that never blocks immediate re-edit) | `240ms` `cubic-bezier(0.34, 1.42, 0.64, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `bouncy-hop` (`scale(0.86) -> 1`, trigger corner origin) | `240ms` in / `150ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.88)` (directional-push) with `inert` scrim | `240ms`–`340ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `340ms` `cubic-bezier(0.34, 1.32, 0.64, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `bottom-banner` capped at `<=3` visible cards | `240ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Directional horizontal/stacked view push | `240ms` | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `150ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `spring-unfold` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `340ms` `cubic-bezier(0.34, 1.42, 0.64, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: lightweight kbd badges with 0ms mode switching; filter list `0ms` | `240ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | DnD Reorder: tactile scale(1.03) lift + soft elevation + damped slot settle | `0ms` guide / `340ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`150ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `optimistic-pop`; `scaleY` bars & `stroke-dashoffset` arcs | `240ms`–`420ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `none` (zero scroll hijacking; `once: true`) | `0ms` scrub / `340ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `drag-reorder` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `340ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `hero-only` | `240ms`–`420ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 3D Tactile Key-Press Button (`tactile-key-button`)
- Pair a solid `4px` bottom lip shadow with `transform: translateY(3px)` on `:active` (`75ms`) so the button physically clicks into the surface rather than merely dimming.
- Keep `idle / checking / correct / retry` labels stacked in one CSS Grid cell (`grid-area: 1 / 1`) for `0px` width jump, with `>= 400ms` min loading guard when calling remote grading.

### 5.2 Elastic Streak & XP Pop (`streak-number-pop`)
- On increment, roll only changed digits vertically with `tabular-nums` and pulse the badge scale `1 -> 1.12 -> 1` in `240ms cubic-bezier(0.34, 1.42, 0.64, 1)` without displacing adjacent HUD counters.

### 5.3 Spring Progress Bar (`progress-spring-bar`)
- Drive lesson fill strictly via `transform: scaleX(var(--progress))` (`transform-origin: left center`) over `340ms cubic-bezier(0.34, 1.32, 0.64, 1)` — zero width reflow, subtle elastic settle at the new milestone.

### 5.4 Interruptible Feedback Sheet (`answer-feedback-sheet`)
- Slide result sheet up from `translate3d(0, 100%, 0)` in `260ms` with immediate `Continue` button focusability (zero artificial delay before acceptance).

### 5.5 Playful Tilt Mistake Wobble (`mistake-shake`)
- Animate independent CSS `translate` + slight `rotate` (`0 -> -7px/-2deg -> 7px/2deg -> -4px/-1deg -> 2px/0.5deg -> 0`) in `360ms` so wrong answers feel unmistakably playful and physical without blocking immediate retry.

## 6. Do NOT Animate

- **Blocking the Continue / Next button during reward animations** — fast learners must be able to hammer through exercises at `0ms` friction.
- **Continuous idle bouncing on resting cards or buttons** — keep energy reserved strictly for user-triggered moments and milestones.
- **Typing latency in fill-in-the-blank inputs** — keystroke entry stays `0ms`.
- **Entering modals from `scale(0)`** — always start `>= scale(0.92)` so cards feel chunky and solid, never fragile.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Remove spring overshoot, shake, and vertical slide; retain clear color/icon confirmation and instant `1ms` opacity/state transitions.
  - `decorative`: Disable confetti bursts, character celebration loops, and streak sparkles completely.
  - `material`: Freeze surface gloss/shine highlights statically.
- **Consecutive Shake Pitfall**: Triggering two wrong answers in a row fails to replay CSS keyframes unless `.is-shaking` is removed and forced to flush before re-adding.
- **Pointer-Cancel Pitfall**: If a mobile learner presses a 3D button and scrolls away, release the depressed lip immediately on `pointercancel`.

## 8. Known Gaps & Verification Gate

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
