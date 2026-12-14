---
version: "2.0"
id: claude
name: Claude
category: AI & LLM Platforms
scenarios:
  - ai-product
tagline: Calm editorial AI streaming — 220ms ink-soft token reveal, 36px scroll-respecting auto-follow, and quiet thinking disclosures.
tagline_zh: 沉静编辑感 AI 流式交互 — 220ms 墨水柔显输出、36px 不抢滚轮智能锁底与安静折叠的思考过程。
primitives_zh:
  - "墨水柔显流式与 36px 智能锁底（ai-stream）：仅新到达文本块做 220ms 柔显，用户一旦上翻 >36px 立即脱锁绝不抢滚动条"
  - "安静思考块与自动收纳（accordion）：基于 grid-template-rows: 0fr→1fr（220ms）展开思考过程，开始作答时自动轻柔收起"
  - "编辑感零缩放溶解弹层（anchor-popover）：菜单以 opacity + blur(3px→0) 安静淡溶显现，报错仅静默淡入不抖动"
do_not_zh:
  - "生成过程中无脑 scrollTop = scrollHeight 跟用户抢滚动条 — 上翻阅读必须立刻让权"
  - "每个 token 重写整段 innerHTML 或逐字弹簧跳跃 — 导致闪烁并破坏文字划选复制"
  - "AI 模板味霓虹紫蓝光环、彩虹呼吸边框或左侧历史会话切换动画（0ms 瞬切）"
personality: calm-editorial-ai
tone: restrained
platforms:
  - web
  - desktop
  - ios
pairs_with_design_md: https://getdesign.md/claude/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#c96442"
tempo:
  press: 80ms
  micro: 160ms
  enter: 220ms
  panel: 280ms
  max: 360ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.98
  popover_enter: 1.0
  modal_enter: 0.98
mechanics:
  press: tonal-highlight
  popover: ink-dissolve
  state_button: ink-fade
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
  toggle: flat-slide
  select: native-sheet
  slider_stepper: tabular-detent
  upload: dropzone-glow
  validation: inline-grid-0fr
canvas:
  dnd: none
  selection: stealth-handles
  shortcuts: inline-kbd-hint
spatial_3d: off
native_mapping:
  ios: "SwiftUI .easeOut(duration: 0.22) ink opacity + inert thinking disclosure; never hijack scroll"
  android: "Compose AnimatedVisibility (expandVertically 240ms) + LazyColumn scroll lock >=36dp"
  miniprogram: "WXSS pure opacity 220ms chunk reveal + scroll-view lower-threshold respect"
budget:
  max_specs: 5
  specs:
    - ai-stream
    - accordion
    - fluid-height
    - dynamic-pill
    - tooltip-group
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Claude web interface observations (streaming prose, extended thinking disclosure, composer auto-resize) and compositor-only AI UI engineering benchmarks.
---

# Claude — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Claude. Not affiliated with or endorsed by Anthropic, PBC.

## 1. Motion Philosophy

AI interfaces fail when they feel frantic—neon glows, jittering cursors, bouncing tokens, and auto-scroll fighting the reader. Claude's motion language takes the opposite stance: **quiet editorial composure**. Reading long-form reasoning requires a stable canvas where motion reduces cognitive friction instead of competing for attention.

Streaming chunks soften gently into view (`220ms`) like ink settling on paper; Extended Thinking panels expand smoothly without layout jump and tuck themselves away once the final answer begins; the input composer grows fluidly with multi-line prompts without jolting message history.

This file governs **time, physics, interaction states, and restraint only**. Inherit Anthropic's warm ivory paper surfaces, editorial serif/sans pairing, and terracotta accents untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Action button / copy press | `80ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.97)`) |
| Toolbar hover, tooltip switch, status pill | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `color`, `background-color`, `transform` |
| Token chunk soften / popover / thinking toggle | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `filter` (`blur(2px -> 0)` on new chunk only), `transform`, `grid-template-rows` |
| Composer / artifact tray height adapt | `280ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `height` via measured inner wrapper / `grid-template-rows` |
| Exit / auto-collapse | `180ms` | `cubic-bezier(0.4, 0, 1, 1)` | `opacity`, `transform`, `grid-template-rows` |

- **Zero-jank prose**: Never rewrite `innerHTML` or animate layout properties of already-rendered paragraphs during streaming; append lightweight inline nodes only so text selection stays unbroken.
- **No `transition: all`**: Specify exact transitioned properties and stay strictly `<= 360ms` on routine UI interactions.
- **No AI gimmickry**: Never use `linear` transitions on UI panels, `scale(0)` menus, or continuous rainbow/purple border spins.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; tonal-highlight press (`80ms`); crisp `0ms` `:focus-visible` | Flat vertical dropdown (220ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `inline-kbd-hint` | Native wheel (scroll: `smart-lock-36px`); data: `blur-to-sharp`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`280ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `none`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | SwiftUI .easeOut(duration: 0.22) ink opacity + inert thinking disclosure; never hijack scroll; Compose AnimatedVisibility (expandVertically 240ms) + LazyColumn scroll lock >=36dp | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS pure opacity 220ms chunk reveal + scroll-view lower-threshold respect** |

- **Hover**: Scope all `:hover` highlights inside `@media (hover: hover)`. Reveal secondary message actions (copy, retry, feedback) gently (`160ms` opacity) on hover or keyboard `:focus-within` without shifting message spacing.
- **Active / Press**: Crisp `scale(0.97)` (`80ms`) on Send, Stop, and Copy buttons; immediately reflect copied state (`Copy -> Copied`) with zero width jump.
- **Focus (`:focus-visible`)**: Clear focus ring on composer, model selector, attachment buttons, and thinking accordion headers; pressing `Escape` closes popovers and returns focus cleanly.
- **Streaming / Generating State**: Show a calm, subtle live status indicator (`Thinking...` / `Searching...`) rather than aggressive flashing spinners; keep the `Stop` button immediately clickable at all times with zero animation delay.
- **Empty / Error / Retry States**: Anchor network or rate-limit errors inline right beneath the failed turn with a **calm opacity/color transition (`calm-fade`, ZERO shake)** and an immediate one-click Retry action; never clear the user's unsent prompt.
- **Popovers & Action Menus**: Use **editorial ink dissolve** (`opacity: 0 -> 1` + `filter: blur(3px -> 0)` + `translateY(-2px)`, **ZERO scale zoom**) so menus feel quiet and literary rather than bouncy.
- **Break-UI Resilience**: Long code lines, file attachment names, and artifact titles MUST enforce `min-w-0` + `truncate` or horizontal scroll containment so narrow viewports never overflow horizontally.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `tonal-highlight` press (`scale(0.98)`) + `@media (hover: hover)` tint | `80ms` / `160ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `160ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `160ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `ink-fade` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `220ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + 140ms smooth focus ring tint | `0ms` type / `160ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `160ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble | `160ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile | `220ms` desk / `280ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout | `0ms` scrub / `80ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: subtle dragover border highlight + scaleX progress fill | `160ms`–`220ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `calm-fade` / `inline-grid-0fr` | `160ms` / `360ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)) | `220ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `ink-dissolve` (`scale(1) -> 1`, trigger corner origin) | `220ms` in / `160ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.98)` (editorial-fade) with `inert` scrim | `220ms`–`280ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `280ms` `cubic-bezier(0.65, 0, 0.35, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `compact-bottom` capped at `<=3` visible cards | `220ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Calm opacity cross-dissolve (`180–240ms`) | `0ms` instant | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `160ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `blur-reveal` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `280ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: lightweight kbd badges with 0ms mode switching; filter list `0ms` | `220ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `280ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Block Selection: quiet 150ms stealth handles revealed strictly on row hover/focus | `0ms`–`160ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `blur-to-sharp`; `scaleY` bars & `stroke-dashoffset` arcs | `220ms`–`360ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `smart-lock-36px` (zero scroll hijacking; `once: true`) | `0ms` scrub / `280ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `none` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `280ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `220ms`–`360ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Ink-Soft Token Stream & Smart Scroll Lock (`ai-stream`)
- Append each incoming text chunk as an immutable inline `<span>` animating `opacity: 0 -> 1` + `filter: blur(2px) -> none` over `220ms cubic-bezier(0.22, 1, 0.36, 1)` — smoothing uneven network bursts while keeping prior text selectable.
- Maintain a pure `isNearBottom(scrollTop, scrollHeight, clientHeight, threshold = 36)` lock state (passive scroll listener). Auto-follow ONLY while `locked === true`.
- The instant a user scrolls upward beyond `36px`, unlock immediately (NEVER yank the scrollbar back) and surface a quiet floating `"Jump to latest"` pill (`160ms` fade-in); re-lock automatically when the user returns within `36px` of bottom.

### 5.2 Quiet Thinking & Tool Disclosure (`accordion`)
- Render Extended Thinking or tool-call traces in a lower-contrast surface using `display: grid; grid-template-rows: 0fr -> 1fr` (`220ms cubic-bezier(0.22, 1, 0.36, 1)`), with `inert` applied when collapsed.
- When final answer streaming begins, auto-collapse the thinking panel once smoothly (`220ms`) unless the user explicitly clicked to keep it open.

### 5.3 Fluid Composer & Tray Container (`fluid-height`)
- Measure inner wrapper height with `ResizeObserver` when attachments, pasted snippets, or multi-line prompts change composer height, smoothing transitions (`240–280ms`) while suppressing animation on initial mount (`first-frame silent guard`).

### 5.4 Calm Status Pill (`dynamic-pill`)
- Display live agent phases (`Thinking`, `Reading file`, `Done`) in a restrained compact pill with subtle opacity breathing (`1.4s`, disabled under reduced motion) and smooth crossfade between phase labels.

### 5.5 Warm-Up Action Tooltip Group (`tooltip-group`)
- On dense composer/message icon toolbars, wait `400ms` before showing the first tooltip to prevent hover noise; once open, maintain a `300ms` warm-up window so moving across sibling icons switches tooltips at `0ms` instantaneously.

## 6. Do NOT Animate

- **Fighting the user's scroll bar during generation** — unconditional `scrollTop = scrollHeight` on every token is a P0 UX failure; always honor upward scroll immediately.
- **Re-rendering whole message `innerHTML` per token** — causes flicker, repaints the entire thread, and breaks text selection/copying mid-stream.
- **Per-character bounce, slide-up, or synthetic typewriter lag** — never artificially slow down real tokens or make text hop vertically.
- **Sidebar conversation switching** — switch threads at `0ms` so navigating chat history feels instantaneous.
- **AI-slop decoration** — no purple-blue glowing aura behind the prompt box, no pulsing rainbow borders, no decorative `blur-3xl` blobs.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Disable per-chunk fade/blur (`animation: none`) so tokens render crisp immediately; collapse accordion/popover/pill transforms to `1ms` opacity fades while **fully preserving smart scroll lock and auto-unlock behavior**.
  - `decorative`: Turn off thinking-dot breathing and ambient shimmer completely (render a static indicator).
  - `material`: Freeze floating composer/header glass backdrops to solid or static surfaces.
- **Subpixel Scroll-Lock Pitfall**: Never test bottom lock with strict equality `scrollTop + clientHeight === scrollHeight` — HiDPI fractional pixels fail by `0.5–2px`. Always use a `24–40px` tolerance (`36px` default).
- **Focus & Scroll-Hijack Pitfall**: Focusing the composer on thread load must not jump an intentionally scrolled-up reader back to the bottom (`focus({ preventScroll: true })`).

## 8. Known Gaps & Verification Gate

### Known Gaps
- Claude's side-by-side Artifacts pane resize physics and native mobile voice-mode waveforms vary across clients and are not fully documented here.
- Exact Anthropic internal CSS token names and React animation hooks are proprietary; timing constants (`160–280ms`, `36px` lock tolerance) reflect publicly observable UX and verified AI-streaming ergonomics.

### Verification Gate
- [ ] Scrolling upward `> 36px` during active token streaming immediately stops auto-scroll and allows clean text selection without flicker.
- [ ] Thinking accordion animates via `grid-template-rows` (never `height`), sets `inert` when closed, and respects manual user override.
- [ ] Under `prefers-reduced-motion: reduce`, token blur/fade disables while smart scroll-lock continues working.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
