---
version: "2.0"
id: v0
name: v0 (Vercel AI)
category: AI UI Generators
scenarios:
  - ai-product
  - creative-canvas
tagline: Generative UI materialization — soft blur-to-sharp preview emergence, 0ms Preview/Code swaps, and Sonner craft discipline.
tagline_zh: 生成式 UI 揭幕手感 — 柔和去模糊显影画布、0ms 预览/代码秒切与 Sonner 堆叠通知。
primitives_zh:
  - "生成画布去模糊揭幕（blur-to-sharp）：AI 组件就绪瞬间由 blur(8px) scale(0.985) 在 240ms 凝实清晰，绝不从 scale(0) 炸出"
  - "Preview / Code 双视图 0ms 秒切（tabs-direction）：顶部胶囊 180ms 滑移，右侧画布与源码面板 0ms 瞬切零白屏"
  - "三层景深 Sonner 与视口宽度切换（toast-stack）：Desktop/Mobile 视图克制过渡，最多堆叠 3 张 Sonner 提示"
do_not_zh:
  - "每次点击 Preview / Code 都重播卡片整块出场动画"
  - "长代码或预览容器使用 transition: all 导致拖拉窗口卡顿"
  - "生成期间禁止用户在右侧查看或复制已生成源码（锁死滚轮）"
personality: generative-ui-clarity
tone: restrained
platforms:
  - web
pairs_with_design_md: https://getdesign.md/vercel/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#171717"
tempo:
  press: 75ms
  micro: 140ms
  enter: 220ms
  panel: 260ms
  max: 320ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.98
  popover_enter: 0.95
  modal_enter: 0.97
mechanics:
  press: flat-detent
  popover: blur-morph
  state_button: crisp-swap
  error: border-flash
  toast: stacked-sonner
  accordion: blur-reveal
macro:
  page_transition: editorial-fade
  scroll: smart-lock-36px
  data_feedback: blur-to-sharp
  gesture: none
forms:
  input_focus: border-tint
  toggle: crisp-snap
  select: snap-list
  slider_stepper: crisp-step
  upload: dropzone-glow
  validation: inline-grid-0fr
canvas:
  dnd: none
  selection: instant-marquee
  shortcuts: top-16vh-hud
spatial_3d: off
native_mapping:
  ios: "Mobile companion preview: blur-to-sharp fade + 0ms Code/Preview switch + Bottom ActionSheet"
  android: "Compose tween(260) generative preview crossfade + instant tab switch + safe edge insets"
  miniprogram: "WebView component preview with 0ms code toggle + <=3 stacked Sonner toast limit"
budget:
  max_specs: 5
  specs:
    - fluid-height
    - tabs-direction
    - toast-stack
    - state-button
    - ai-stream
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public v0.dev web workspace observations (generative preview emergence, Preview/Code switcher, version diff toasts, Geist monochrome restraint).
---

# v0 (Vercel AI) — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Vercel's v0. Not affiliated with or endorsed by Vercel Inc.

## 1. Motion Philosophy

v0 combines Vercel's **razor-sharp Geist monochrome discipline** with the specific problem of **generative UI emergence**: when an AI synthesizes an interactive component live, snapping raw DOM fragments in looks jittery, yet bouncing them in from `scale(0)` looks amateurish. Instead, v0 materializes fresh preview surfaces smoothly via a restrained `blur(8px) scale(0.985) -> clear` settle (`220–260ms`), while flipping between `Preview` and `Code` stays instantaneously `0ms`.

This file governs **time, physics, interaction states, and restraint only**. Inherit crisp Geist monochrome borders, typography, and `#0070f3` / `#171717` tokens untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Segmented toggle / copy press | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Prompt chip hover / border tint | `140ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `background-color`, `border-color`, `opacity` |
| Generative blur-to-sharp emergence | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `transform` (`scale(0.985)` -> `1`), static/one-shot `filter` |
| Prompt bar resize / Sonner expansion | `260ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity` |
| Exit / dismiss | `140ms` | `cubic-bezier(0.4, 0, 1, 1)` | `opacity`, `transform` |

- **One-shot materialization**: Apply `blur-to-sharp` strictly on newly synthesized generation states—never replay it when toggling `Preview` and `Code` tabs.
- **No `transition: all`**: Keep split-pane dividers crisp (`transition: none` during active drag).

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; flat-detent press (`75ms`); crisp `0ms` `:focus-visible` | Trigger-anchored sharp list (220ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `top-16vh-hud` | Native wheel (scroll: `smart-lock-36px`); data: `blur-to-sharp`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`260ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `none`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | Mobile companion preview: blur-to-sharp fade + 0ms Code/Preview switch + Bottom ActionSheet; Compose tween(260) generative preview crossfade + instant tab switch + safe edge insets | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WebView component preview with 0ms code toggle + <=3 stacked Sonner toast limit** |

- **Hover**: Wrap `:hover` highlights on version cards, Viewport toggles (`Desktop / Mobile`), and Copy buttons strictly inside `@media (hover: hover)`.
- **Active / Press**: Crisp `scale(0.98)` (`75ms`); Copy Code swaps `Copy -> ✓ Copied` in place with `0px` horizontal jump (`>= 400ms` loading anti-flash on async deploy).
- **Focus (`:focus-visible`)**: High-contrast `2px` ring on segmented preview tabs and version history items.
- **Break-UI Resilience**: Long prompt snippets, component file tabs, and deploy URLs MUST enforce `min-w-0` + `truncate`; version timestamps use `tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `flat-detent` press (`scale(0.98)`) + `@media (hover: hover)` tint | `75ms` / `140ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `140ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `140ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `crisp-swap` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `220ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + 140ms smooth focus ring tint | `0ms` type / `140ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `140ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap | `140ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile | `220ms` desk / `260ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 0ms track scrub + crisp button press detent | `0ms` scrub / `75ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: subtle dragover border highlight + scaleX progress fill | `140ms`–`220ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `border-flash` / `inline-grid-0fr` | `140ms` / `320ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)) | `220ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `blur-morph` (`scale(0.95) -> 1`, trigger corner origin) | `220ms` in / `140ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.97)` (editorial-fade) with `inert` scrim | `220ms`–`260ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `260ms` `cubic-bezier(0.65, 0, 0.35, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `stacked-sonner` capped at `<=3` visible cards | `220ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Calm opacity cross-dissolve (`180–240ms`) | `0ms` instant | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `140ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `blur-reveal` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `260ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops; filter list `0ms` | `220ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `260ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Canvas Selection: 0ms marquee box & crisp selection bounds | `0ms`–`140ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `blur-to-sharp`; `scaleY` bars & `stroke-dashoffset` arcs | `220ms`–`320ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `smart-lock-36px` (zero scroll hijacking; `once: true`) | `0ms` scrub / `260ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `none` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `260ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `220ms`–`320ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Generative Blur-to-Sharp Reveal (`ai-stream`)
- Transition freshly generated preview containers from `opacity: 0; filter: blur(8px); transform: scale(0.985)` to crisp focus in `220ms` so streamed AST updates feel cohesive.

### 5.2 Zero-Latency Preview / Code Swap (`tabs-direction`)
- Glide active indicator cleanly (`180ms`) while flipping between rendered Preview and source Code panels at `0ms`.

### 5.3 Depth-Stacked Sonner Confirmations (`toast-stack`)
- Stack deploy/copy confirmations up to `3` layers (`scale 1 / 0.95 / 0.90`) collapsing smoothly when hovered.

### 5.4 Prompt Composer Growth (`fluid-height`)
- Smoothly adapt prompt box height with first-frame silent guard (`0ms` initial mount).

### 5.5 Zero-Jump Deploy CTA (`state-button`)
- Stack `Deploy / Deploying… / ✓ Live` in one CSS Grid cell (`grid-area: 1 / 1`).

## 6. Do NOT Animate

- **Re-animating preview containers on `Preview / Code` switches** — panel swaps MUST stay `0ms`.
- **Animating split-pane divider positions during pointer drag** — keep `1:1` zero transition while dragging.
- **Bouncy hero gradients or decorative glowing blobs** — undermines Geist monochrome tool feel.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Disable `blur(8px)` materialization, scale offsets, and toast depth motion (`1ms` crisp opacity reveal).
  - `decorative`: Off completely.
  - `material`: Freeze blurred glass toolbars statically.
- **Iframe Focus Pitfall**: Never steal keyboard focus from the prompt composer when background sandbox iframes finish mounting.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Sandboxed live React runtime compilation timings vary with network/bundle size; CSS rules govern the surrounding shell and reveal threshold.

### Verification Gate
- [ ] Routine shell transitions stay `<= 320ms`, `Preview`/`Code` switches take `0ms`, and split dividers disable transitions during drag.
- [ ] `:hover` stays inside `@media (hover: hover)` and `prefers-reduced-motion: reduce` disables blur & scale cleanly.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
