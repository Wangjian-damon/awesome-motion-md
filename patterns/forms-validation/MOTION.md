---
version: "2.0"
kind: pattern
id: forms-validation
name: Forms & Validation
name_zh: 表单与校验交互
tagline: Zero-jump grid-template-rows inline errors, iOS damped passcode shakes, OTP entry rhythm, and scaleX strength meters.
tagline_zh: 基于 grid-template-rows 的零跳变行内报错、iOS 阻尼验证码横抖、等宽密码强度条与零宽跳提交按钮。
tier: core
tone: balanced
platforms:
  - web
  - desktop
  - ios
  - android
  - miniprogram
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#2563eb"
related_brands:
  - stripe
  - linear
  - apple
  - shopify
tempo:
  press: 70ms
  micro: 140ms
  enter: 200ms
  panel: 280ms
  max: 380ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.25, 1, 0.5, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
native_mapping:
  ios: "SwiftUI FocusState + .animation(.easeOut(0.18)) inline error + UITextContentType.oneTimeCode"
  android: "Compose AnimatedVisibility(expandVertically 180ms) inline errors + OutlinedTextField ring"
  miniprogram: "WXSS grid-template-rows errors + >=16px input font + env(safe-area-inset-bottom) submit dock"
budget:
  max_specs: 5
  specs:
    - otp-entry-shake
    - inline-error-grid
    - strength-meter-bar
    - zero-jump-submit
    - focus-ring-detent
primitives_zh:
  - "OTP 验证码与错码阻尼抖动（otp-entry-shake）：单格填入时微弹窗焦点框 120ms，输错触发经典 iOS 三段高频阻尼横抖（±9px→±6px→±3px，380ms）且保留输入聚焦可重试"
  - "零跳变行内校验（inline-error-grid）：错误提示用 CSS grid-template-rows: 0fr→1fr（180ms）并同步切换 inert，绝不突兀顶跳下方按钮，禁止 animate height/margin"
  - "合成层强度刻度条（strength-meter-bar）：密码强度条严格通过 transform: scaleX()（transform-origin: left）配合分段色阶平滑推进，零布局重排"
  - "零宽跳防误触提交（zero-jump-submit）：四态（默认/提交中/已通过/重试）同叠于 grid-area: 1/1，提交锁用 aria-disabled+400ms 防闪烁，按钮宽度像素级锁定"
  - "零延迟键盘聚焦环（focus-ring-detent）：Tab 切入输入框 0ms 亮起高对比焦点描边与标签高亮，不抢打字回显帧率"
do_not_zh:
  - "输入框按键回显与字符录入 — 必须 0ms 原生直出，绝不加字符逐字淡入或输入延迟"
  - "提交失败时晃动整张表单卡片或页面 — 仅允许轻抖出错字段组或闪烁红框，防止眩晕与误触"
  - "使用 display:none 突兀插入行内报错文本导致提交按钮瞬间下坠 — 必须用 grid-template-rows 或预留空间过渡"
  - "禁用提交按钮时直接使用原生 disabled 属性 — 需改用 aria-disabled + aria-busy 防止键盘焦点丢失"
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Production checkout and authentication flows observed across Stripe Checkout, Apple ID passcode UI, Linear settings, and Shopify checkout validation.
---

# Forms & Validation — MOTION.md

> Functional domain pattern for inputs, multi-step checkout, OTP verification, and inline validation. Preserve existing field borders, radii, and palette from `./DESIGN.md`.

## 1. Motion Philosophy

Good form motion creates **calm confidence and unmistakable validation feedback** without ever interrupting fast typing or shifting targets under the user's cursor. Typing stays instant (`0ms`), focus shifts feel responsive, inline error disclosures glide smoothly via CSS Grid tracks (`0fr -> 1fr`) instead of jerking sibling controls, and localized passcode/OTP shakes clearly signal rejection while staying immediately re-editable.

All input tokens, label typography, and error colors remain strictly inherited from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Keyboard focus ring onset | `0–90ms` | `cubic-bezier(0.2, 0, 0, 1)` | `border-color`, `box-shadow` |
| Input button press detent | `70ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.985)`) |
| Inline error / helper expand | `180ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `grid-template-rows`, `opacity` |
| Strength meter advance | `240ms` | `cubic-bezier(0.25, 1, 0.5, 1)` | `transform` (`scaleX`), `background-color` |
| Passcode / OTP error shake | `380ms` | `cubic-bezier(0.36, 0.07, 0.19, 0.97)` | `transform` (`translateX`) |

- **Zero layout thrash**: Never animate `height`, `max-height`, `margin-top`, or button `width` during form state changes.
- **Typing immediacy**: Character entry, backspace, and paste must remain `0ms` instantaneous with zero character animations.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlay / Container Strategy | Touch & Safe Area Guardrails | Runtime & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** | Strict `@media (hover: hover)`; keyboard focus parity | Corner-anchored overlays / instant tables | Precision mouse & keyboard shortcut flow | Passive scroll + compositor transforms `<=380ms` |
| **Mobile Web / H5** | Zero sticky `:hover`; clean `:active` tap highlight | Bottom ActionSheet for multi-select drawers | `>=44×44px` hit targets + `env(safe-area-inset-bottom)` | Bind BOTH `pointerup` & `pointercancel` cleanly |
| **Native (`ios` / `android`)** | Spring velocity handoff & hardware haptics | Platform native sheets & shared transitions | Velocity-projected detents & edge-back swipe | SwiftUI FocusState + .animation(.easeOut(0.18)) inline error + UITextContentType.oneTimeCode; Compose AnimatedVisibility(expandVertically 180ms) inline errors + OutlinedTextField ring |
| **Mini Program** | `.hover-class` active tap only | Fixed bottom drawer + mask `catchtouchmove` | Mandatory `env(safe-area-inset-bottom)` clearance | **WXSS grid-template-rows errors + >=16px input font + env(safe-area-inset-bottom) submit dock** |

- **Hover**: Border darken or tint transitions inside `@media (hover: hover)` in `<= 120ms`; never shift padding or vertical height on hover.
- **Active / Focus (`:focus-visible`)**: High-contrast focus ring illuminates immediately (`0ms`). Multi-slot OTP inputs auto-advance focus without scroll jumping.
- **Async Submit Loading**: Lock re-submission via `aria-disabled="true"` and `aria-busy="true"` (preserving keyboard focus) and hold a `>= 400ms` loading slot inside `grid-area: 1 / 1` so fast endpoints never flicker.
- **Validation Error States**: Trigger an unmistakable error cue (instant semantic red border flash for dense SaaS forms, OR tight `380ms` horizontal damped shake `±9px -> ±6px -> ±3px` specifically for PIN/OTP rejection) paired with accessible `aria-live="polite"` error text.
- **Break-UI Resilience**: Labels, field descriptions, and inline validation copy inside flex/grid forms MUST use `min-w-0` + clean wrapping (`truncate` where appropriate), and every clickable pill/button maintains comfortable touch clearance (`>= 44px` on mobile).

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Physics & Spec | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Forms | Text Input / Textarea | Keystroke / Focus | Keystroke echo **`0ms`**; subtle `border-color` & focus ring tint | `0ms` / `140ms` | Unique `id`+`name`; `>=16px` font on mobile to avoid iOS zoom |
| Forms | Floating Label | Empty -> Focus/Value | `translate3d(0,-100%,0) scale(0.84)` (`transform-origin: left`) | `160ms` `ease-out` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Thumb `translateX` glide (`150ms`) + crisp check stroke reveal | `150ms` `enter` | Immediate state reflect for assistive tech; clear `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose Option | Desktop: trigger-anchored menu; Mobile: safe-area Bottom Sheet | `180ms` / `280ms` | Support Arrow keys + `Enter` + `Esc` focus return |
| Forms | Slider / Stepper | Thumb Scrub / +/- Tap | `1:1` continuous track drag (`0ms` lag) + `70ms` tap detent | `0ms` / `70ms` | Readouts locked with `tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | Border highlight + upload fill strictly via `transform: scaleX()` | `140ms–220ms` | Never transition CSS `width` for progress bars |
| Forms | OTP / Passcode Row | Digit Entry / Wrong Code | Auto-advance `1ch` boxes; wrong code shakes row `±9px->±3px` | `120ms` / `380ms` | Shake ONLY the OTP container; keep fields immediately editable |
| Forms | Inline Validation Error | Invalid -> Valid | Reveal smoothly via CSS `grid-template-rows: 0fr -> 1fr` | `180ms` `enter` | Toggle `inert` when hidden so focus never enters collapsed error actions |
| Forms | Submit State Button | `idle -> loading -> done` | Grid overlay `grid-area: 1/1` (`>=400ms` anti-flash hold) | `160ms` fade | `0px` horizontal width shift; use `aria-disabled="true"` |

## 5. Signature Motion Primitives

### 5.1 6-Digit OTP Entry & Passcode Shake (`otp-entry-shake`)
- Keep individual `1ch` monospace OTP cells locked at equal widths (`tabular-nums`) with a subtle `120ms` border-focus highlight and valid-entry tint stagger (`<= 30ms` per digit).
- On wrong code submission, run a crisp 3-cycle damped horizontal shake (`±9px -> ±6px -> ±3px` over `380ms`) on the OTP row only, never shifting surrounding buttons, and allow immediate re-typing.

### 5.2 Zero-Jump Inline Error Grid (`inline-error-grid`)
- Wrap validation error rows in CSS Grid (`grid-template-rows: 0fr` -> `1fr` over `180ms cubic-bezier(0.22, 1, 0.36, 1)`) with `overflow: hidden` inner track and native `inert` while collapsed.
- Below-field hints appear smoothly without teleporting submit controls downward unexpectedly.

### 5.3 Compositor Strength Meter (`strength-meter-bar`)
- Drive fill progress strictly with `transform: scaleX(var(--strength))` (`transform-origin: left center`) over `240ms` paired with crisp semantic color steps (`weak -> fair -> strong`).
- Label text swaps cleanly in place (`120ms`) without wrapping lines or nudging the bar vertically.

### 5.4 Zero-Width-Jump Submit Button (`zero-jump-submit`)
- Stack `idle`, `loading`, `success`, and `retry` slots inside CSS `grid-area: 1 / 1` so horizontal button bounds never change by even `1px` between states.
- Hold `loading` for a minimum `400ms` window before settling into `success` or `error`.

### 5.5 Focus Ring Detent (`focus-ring-detent`)
- Instant `0ms` focus ring visibility on keyboard navigation paired with clean `70ms` tactile press compression (`scale(0.985)`) on submit/toggle buttons.

## 6. Do NOT Animate

- **Keystroke characters or caret movement** — typing latency must be `0ms`.
- **Shaking entire page forms or checkout panels on a single field error** — localize feedback to the specific input or OTP row.
- **Layout `height` / `margin` transitions for error banners** — always use `grid-template-rows: 0fr -> 1fr` or fixed reserved hint slots.
- **Native `disabled` during async submission** — drops focus unexpectedly; use `aria-disabled="true"` + `aria-busy="true"` instead.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse horizontal shake keyframes and strength-bar glide to instant (`1ms`), preserving instant semantic red/green borders, `grid-template-rows` error visibility, and clear text feedback.
  - `decorative`: Off completely.
  - `material`: Freeze any subtle frosted glass overlays inside auth cards to solid high-contrast surfaces.
- **Mobile Autofill / Password Manager Warning**: Every form `<input>` and `<select>` MUST carry stable `id`, `name`, and accessible labels so browsers and password managers do not emit DOM warnings or misaligned autofill overlays.
- **iOS Zoom-on-Focus Pitfall**: Ensure form `<input>` font size stays `>= 16px` on narrow mobile viewports so iOS Safari does not auto-zoom the viewport on focus.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Browser native HTML5 constraint validation bubbles cannot be styled via CSS; suppress default browser popups (`novalidate` with JS validation) when rendering custom inline Grid errors while preserving native semantic attributes.

### Verification Gate
- [ ] Triggering inline errors produces zero submit button width jump and zero sudden layout teleportation.
- [ ] Every `<input>` has unique `id` + `name` and zero JS console autofill warnings.
- [ ] Collapsing inline errors restores `inert` cleanly so hidden links cannot steal focus.
- [ ] Static audit passes cleanly:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
