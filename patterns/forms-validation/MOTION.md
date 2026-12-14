---
version: "2.0"
kind: pattern
id: forms-validation
name: Forms & Validation
name_zh: 表单与校验交互
tagline: Complete 27-contract Web + Mobile form standard — async validation, tag chips, conditional flows, dirty bars, plus 6 mobile-native benchmarks (iOS stretch switch, keyboard dock, Stripe accordion, morphing stepper, 3-level cascader, Airbnb focus cards).
tagline_zh: 27 项 Web + 移动端双轨全链路表单标准 — 覆盖 21 项通用表单与流转 + 6 大标杆移动端原生表单模式（iOS 拉长开关、键盘顶置栏、Stripe 折叠结账、美团展开步进、三级半屏联动、Airbnb 聚焦卡片）与必做/必砍取舍。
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
  max_specs: 6
  specs:
    - otp-entry-shake
    - inline-error-grid
    - async-field-validation
    - conditional-form-flow
    - dirty-unsaved-bar
    - zero-jump-submit
primitives_zh:
  - "异步查重与竞态中止（async-field-validation）：键入 0ms 直出，停顿 300ms 后在固定右侧图标槽展示校验中与 ✓/✗ 态变，重新输入瞬间取消在途状态绝不闪旧结果"
  - "Tag 多选芯片与双步退格（tag-chip-input）：选中以 scale(0.92→1) 轻柔入位；空输入框首按 Backspace 先高亮末尾芯片防误删，再按一次移除"
  - "零跳变行内错态与条件联动（inline-error-grid / conditional-form-flow）：报错与条件联动字段块统一经 grid-template-rows: 0fr→1fr（180–220ms）展开并切换 inert，绝不顶跳下方按钮"
  - "长表单错项自动定位（scroll-to-first-error）：提交拦截时平滑滚至首个未通过字段并预留 scroll-margin-top 避开吸顶导航，到位后触发单次高对比聚焦脉冲"
  - "脏数据悬浮保存条（dirty-unsaved-bar）：任意字段修改后从底部安全区弹性升起 Unsaved Changes 栏（放弃/保存），未保存切走时轻微提示，自动保存态零宽跳静默切换"
  - "OTP 阻尼横抖与移动端键盘避让（otp-entry-shake / keyboard-dock）：验证码输错仅轻抖 OTP 行（±9px→±3px，380ms）；移动端与小程序贴合 visualViewport 避让虚拟键盘并守卫 env(safe-area-inset-bottom)"
do_not_zh:
  - "输入框按键回显、字符增删与自动撑高打字过程 — 必须 0ms 原生直出，绝不加输入延迟"
  - "提交失败时晃动整张表单卡片或直接 display:none 硬插报错导致提交按钮瞬间下坠"
  - "忽略异步校验竞态（用户继续打字后旧请求的错误态延迟回写覆盖新输入）"
  - "条件联动字段块或动态增减行直接无过渡硬插 DOM，或收起后未挂 inert 导致键盘 Tab 误入隐藏输入框"
  - "移动端输入框字号小于 16px 引发 iOS 自动缩放，或底部提交栏未避让软键盘与安全区遮挡报错文本"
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
- **Mobile Form Trade-Offs (Must-Do vs. Must-Cut)**:
  - **Must-Do on Mobile**: Keyboard choreography (`>=16px` font to prevent iOS zoom, keyboard-docked `Prev/Next/Done` or `#Tag` bar, top-docked error banner never hidden behind keyboard), `1:1` Bottom Sheet / 3-level region cascader with `env(safe-area-inset-bottom)`, above-finger slider/rating readouts, auto-submit on 6-digit OTP fill, and `pointercancel` rollback.
  - **Must-Cut on Mobile**: Remove all `:hover` tooltips (use tap-to-open light sheet instead); avoid crowded floating labels inside dense `375px` multi-field forms (prefer static top labels); never open multi-column inline dropdowns (`>4` options belong in Bottom Sheets); zero 3D tilt, dynamic blur churn, or `touchmove` `setData` calls.
- **Break-UI Resilience**: Labels, field descriptions, and inline validation copy inside flex/grid forms MUST use `min-w-0` + clean wrapping (`truncate` where appropriate), and every clickable pill/button maintains comfortable touch clearance (`>= 44px` on mobile).

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Physics & Spec | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Forms | Text Input / Textarea | Keystroke / Focus | Keystroke echo **`0ms`**; subtle `border-color` & focus ring tint | `0ms` / `140ms` | Unique `id`+`name`; `>=16px` font on mobile to avoid iOS zoom |
| Forms | Floating Label | Empty -> Focus/Value | `translate3d(0,-100%,0) scale(0.84)` (`transform-origin: left`) | `160ms` `ease-out` | Never animate `font-size` or `top` layout properties |
| Forms | Async Field Validation | Debounce -> Check -> Result | Fixed trailing status slot (`spinner -> ✓/✗`); **abort stale check at `0ms`** on retype | `300ms` debounce / `160ms` swap | Reserve trailing icon width so input text never shifts horizontally |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Thumb `translateX` glide (`150ms`) + crisp check stroke reveal | `150ms` `enter` | Immediate state reflect for assistive tech; clear `:focus-visible` |
| Forms | Indeterminate Checkbox (Tri-State) | Unchecked <-> Partial <-> All | Smooth `140ms` morph between horizontal dash (`-`) and checkmark (`✓`) | `140ms` `enter` | Expose `aria-checked="mixed"` cleanly for permission trees & batch tables |
| Forms | Select & Searchable Combobox | Open / Filter / Choose | Desktop: trigger-anchored menu (`scale 0.94->1`, `0ms` filter); Mobile: safe-area Bottom Sheet | `180ms` / `280ms` | Full `↑↓` / `Enter` / `Esc` navigation; unconditional focus return |
| Forms | Multi-Select & Tag Chips Input | Add Chip / `×` / Backspace | Chip enters `scale(0.92)->1` (`160ms`); empty-input `Backspace` arms last chip first before delete | `160ms` in / `120ms` out | Prevents accidental tag wipe; maintain `min-w-0` wrapping inside flex field |
| Forms | Date / DateRange / Time Picker | Month Switch / Range Hover | Desktop: directional month slide (`±16px`, `180ms`) + range band highlight; Mobile: inertia Wheel / Calendar Sheet | `180ms` / `280ms` | Provide keyboard date entry fallback alongside visual calendar grid |
| Forms | Cascader / Region Drill-Down | Parent -> Child Level | Desktop: adjacent column fade-slide (`160ms`); Mobile: breadcrumb tabs + horizontal level push (`240ms`) | `160ms` / `240ms` | Never clip deep breadcrumb labels; scroll active column into view cleanly |
| Forms | Auto-Grow Textarea, Counter & Password Peek | Type / Near Limit / Eye Toggle | `0ms` line growth; `tabular-nums` counter tint near cap; clear `×` fade (`120ms`); eye icon swap | `0ms` type / `120ms` | Keep cursor visible above bottom bar; preserve `aria-pressed` on password toggle |
| Forms | Slider, Dual Range & Rating Stars | Drag Thumb / Hover / Tap Star | `1:1` direct drag (`0ms` lag) + live floating readout; star tap pop `scale(0.88->1.12->1)` | `0ms` drag / `180ms` pop | Lock numeric tooltips in `tabular-nums`; expose keyboard arrows & `aria-valuenow` |
| Forms | Multi-File Upload Queue & Thumbnails | Dragover / Queue / Retry / Done | Dropzone border highlight (`140ms`); per-file `scaleX` bar; queue rows enter/exit via `0fr->1fr`; thumbnail fade | `140ms–220ms` | Never transition CSS `width`; support inline per-file cancel & retry without resetting siblings |
| Forms | OTP / Passcode Row | Digit Entry / Wrong Code | Auto-advance `1ch` boxes; wrong code shakes row `±9px->±6px->±3px` (`380ms`) | `120ms` / `380ms` | Shake ONLY the OTP container; support paste-all & immediate re-typing |
| Form Flow | Inline Validation Error | Invalid -> Valid | Reveal smoothly via CSS `grid-template-rows: 0fr -> 1fr` + `opacity` | `180ms` `enter` | Toggle `inert` when hidden; announce via `aria-live="polite"` |
| Form Flow | Scroll-to-First-Error & Error Summary | Submit Blocked on Long Form | Smooth scroll to first invalid field honoring `scroll-margin-top` + single focus pulse + top summary anchor | `260ms` scroll / `200ms` pulse | Never hide focused invalid field behind sticky navbars; move focus explicitly |
| Form Flow | Conditional Fields Block | Toggle Dependent Section | Reveal/hide dependent field groups via `grid-template-rows: 0fr -> 1fr` (`220ms`) | `220ms` `enter` | Mandatory native `inert` while collapsed so hidden required inputs cannot trap Tab |
| Form Flow | Dynamic Form Array (Add / Remove Row) | `+ Add Row` / Delete / Undo | New row expands `0fr -> 1fr` (`200ms`) and focuses first input; remove collapses smoothly + Undo toast | `200ms` / `160ms` | Avoid jarring neighbor teleport; preserve focus on next row or Add button after delete |
| Form Flow | Multi-Step Form Wizard | Next / Back / Step Error | Directional horizontal enter (`±20px`, `240ms`), top `scaleX` progress bar, fluid step height; error blocks advance | `240ms` `move` | Synchronize container height via Grid tracks; respect reduced motion (`1ms` swap) |
| Form Flow | Dirty State / Unsaved Changes Bar & Autosave | First Edit / Leave Guard / Save | Bottom floating bar slides up from safe-area (`translateY(100%)->0`, `240ms`); gentle nudge on blocked nav; quiet `Saving… -> Saved` | `240ms` / `160ms` | Pad with `env(safe-area-inset-bottom)`; never cover primary form errors |
| Form Flow | Mobile Virtual Keyboard & Sticky Submit | Input Focus on Touch / MiniProgram | Track `visualViewport` / `keyboardHeight` to dock submit bar above virtual keyboard without flashing on blur | `200ms` `move` | Keep active input + its inline error scrolled cleanly above keyboard top edge |
| Form Flow | Submit State Button & Form Skeleton | Edit Load / `idle -> loading -> ok` | Initial edit fetch renders CLS=0 skeleton (`<=200ms` settle); Submit stacks 4 slots in `grid-area: 1/1` (`>=400ms` hold) | `160ms`–`200ms` | `0px` horizontal width shift; use `aria-disabled="true"` + `aria-busy="true"` |
| Mobile Form | iOS Stretch Switch & Grouped Row | Press-Hold / Release | Thumb elongates subtly horizontally on `:active` (`scaleX(1.18)`), then springs cleanly to target detent | `70ms` / `180ms` | Pair light haptic detent; keep full grouped row `>=48px` tappable |
| Mobile Form | Keyboard-Docked Accessory & Top Error | Input Focus / Submit Error | Lift `Prev/Next/Done` or `#Tag` bar above `visualViewport`; show error banner at top so keyboard never hides it | `200ms` `move` | Never put critical error toast at bottom under soft keyboard; input font `>=16px` |
| Mobile Form | Adaptive Payment / Method Accordion | Switch Payment / Billing | Active payment block expands `0fr -> 1fr` (`220ms`), siblings fold with `inert`; card brand icon pops `scale(0.88->1)` | `220ms` `enter` | Auto-advance expiry/CVC focus cleanly; zero vertical jump on sibling cards |
| Mobile Form | Morphing Cart Stepper (`+ -> - 1 +`) | Tap `+` from `0 -> >=1` | Compact circular `+` reveals `- 1 +` pill smoothly via `transform`/`opacity` (`180ms`, `tabular-nums`); folds back at `0` | `180ms` `enter` | Never animate raw CSS `width` jitter; enforce `>=44px` mobile hit area |
| Mobile Form | Half-Screen 3-Level Region Cascader | Province -> City -> District | Safe-area Bottom Sheet with top breadcrumb tabs sliding child levels horizontally (`translateX`, `220ms`); auto-commits leaf | `220ms` `move` | Clear `env(safe-area-inset-bottom)`; set `inert` on obscured page behind scrim |
| Mobile Form | Collapsible Focus-Card Form (`Where/When/Who`) | Tap Section Summary Card | Expanded card unfolds via `0fr -> 1fr` (`240ms`) while sibling sections condense into 1-line summary pills (or 1-tap auto-advance) | `240ms` `move` | Focuses small mobile screen on 1 active input task; `inert` collapsed cards |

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
- **iOS Zoom-on-Focus & Virtual Keyboard Pitfall**: Ensure form `<input>` font size stays `>= 16px` on narrow mobile viewports so iOS Safari does not auto-zoom on focus, and declare `scroll-margin-top` on fields so scroll-to-first-error never hides inputs beneath sticky headers or virtual keyboards.
- **Async Validation Race Pitfall**: Always tag async validation requests with an incrementing sequence token or `AbortController`; if the user types another character mid-flight, discard stale results immediately so a late `✗ taken` badge never overwrites valid input.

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
