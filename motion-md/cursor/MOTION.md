---
version: "2.0"
id: cursor
name: Cursor
category: AI Code Editors
scenarios:
  - ai-product
  - saas-dashboard
tagline: Sub-120ms IDE velocity — zero-latency Tab ghost completions, razor-crisp inline diff accept flashes, and unshakeable code stability.
tagline_zh: 亚 120ms IDE 编程极速 — 零延迟 Tab 幽灵补全、干脆的行内 Diff 采纳/拒绝微闪与绝对稳定的代码区。
primitives_zh:
  - "Tab 幽灵补全与 0ms 代码安定（diff-highlight）：内联补全零位移直接就位，按 Tab 即刻实体化，绝不挤动行号与滚动位置"
  - "行内 Diff 采纳/拒绝微闪（state-button）：⌘Y 采纳闪一瞬克制绿晕、⌘N 拒绝利落退场（180ms 淡出），报错仅红边提示绝不晃代码框"
  - "极速 Composer 浮层（command-palette）：顶部锚定不上下跳动，@ 文件引用补全前缀过滤 0ms 响应"
do_not_zh:
  - "代码编辑器打字、光标移动或自动缩进加任何延迟动画（必须 0ms）"
  - "行内 Diff 采纳时做 Q 弹过冲或让代码行号上下弹跳（必须纹丝不动）"
  - "Composer 对话框或斜杠命令菜单加慢速模糊展开拖慢敲代码节奏"
personality: ide-ai-velocity
tone: restrained
platforms:
  - desktop
  - web
pairs_with_design_md: https://getdesign.md/linear/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#3b82f6"
tempo:
  press: 60ms
  micro: 100ms
  enter: 140ms
  panel: 190ms
  max: 240ms
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.22, 1, 0.36, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985
  popover_enter: 0.98
  modal_enter: 0.98
mechanics:
  press: flat-detent
  popover: snap-sharp
  state_button: flat-replace
  error: border-flash
  toast: compact-bottom
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: none
  data_feedback: live-flash
  gesture: none
forms:
  input_focus: instant-ring
  toggle: crisp-snap
  select: snap-list
  slider_stepper: crisp-step
  upload: scaleX-progress
  validation: border-flash-only
canvas:
  dnd: drop-line-2px
  selection: instant-marquee
  shortcuts: top-16vh-hud
spatial_3d: off
native_mapping:
  ios: "N/A (Desktop IDE focus) — iPad keyboard shortcut HUD follows 120ms ease-out snap"
  android: "N/A (Desktop IDE focus) — tablet parity follows 0ms diff/autocomplete visibility"
  miniprogram: "Desktop/Web IDE pattern only: 0ms ghost code inline, 240ms semantic green/red line flash"
budget:
  max_specs: 4
  specs:
    - state-button
    - anchor-popover
    - command-palette
    - accordion
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Cursor IDE & Composer interface observations (instant Tab accept, crisp Accept/Reject diff feedback, ultra-tight <=240ms chrome).
---

# Cursor — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Cursor. Not affiliated with or endorsed by Anysphere, Inc.

## 1. Motion Philosophy

In an AI code editor, **every superfluous frame between thought and syntax feels like input lag**. Cursor pushes restraint even further than Linear or Raycast inside code workflows: editor keystrokes, ghost-text rendering, `@` context completion filtering, and file tree switches happen at `0ms`, while surrounding Composer UI chrome caps tightly at `240ms` (`100–140ms` typical) with crisp, flash-free semantic highlights when accepting (`⌘Y`) or rejecting (`⌘N`) inline code diffs.

This file governs **time, physics, interaction states, and restraint only**. Preserve dark IDE contrast ladders, monospace syntax tokens, and diff greens/reds untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Accept / Reject / keycap press | `60ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.985)`) |
| Tab hover / tool badge / pill swap | `100ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `opacity`, `background-color`, `border-color` |
| `@` context popover / inline edit box | `140ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`scale(0.98) translateY(-2px)` -> `1`), `opacity` |
| Accepted diff settle highlight / drawer | `190ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `background-color`, `opacity`, `transform` |
| Dismiss / close | `100ms` | `cubic-bezier(0.4, 0, 1, 1)` | `opacity`, `transform` |

- **Zero code jump**: Accepting an inline diff MUST never shift surrounding line numbers or bounce the viewport vertically.
- **No `transition: all`**: Reserve compositor motion strictly for chrome overlays; leave editor canvas `0ms`.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; flat-detent press (`60ms`); crisp `0ms` `:focus-visible` | Trigger-anchored sharp list (140ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `drop-line-2px`; HUD: `top-16vh-hud` | Native wheel (scroll: `none`); data: `live-flash`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`190ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `none`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | N/A (Desktop IDE focus) — iPad keyboard shortcut HUD follows 120ms ease-out snap; N/A (Desktop IDE focus) — tablet parity follows 0ms diff/autocomplete visibility | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **Desktop/Web IDE pattern only: 0ms ghost code inline, 240ms semantic green/red line flash** |

- **Hover**: Wrap inline Accept/Reject chunk button highlights strictly inside `@media (hover: hover)` (`100ms`).
- **Active / Press**: `scale(0.985)` (`60ms`) on compact toolbar pills; instant state-chip replace (`flat-replace`).
- **Focus (`:focus-visible`)**: Sharp `1.5px` blue selection border on Composer input and diff actions; restore editor caret focus immediately after inline edit dismiss (`Escape`).
- **Async Generating (`Generating…`)**: Quiet razor progress stripe (`>= 400ms` anti-flash guard once shown) while keeping `⌘Backspace` Stop/Reject instantaneously actionable.
- **Break-UI Resilience**: Long workspace paths, branch labels, and `@file.tsx` badges MUST enforce `min-w-0` + `truncate`; line/hunk numbers enforce `tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `flat-detent` press (`scale(0.985)`) + `@media (hover: hover)` tint | `60ms` / `100ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `100ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `100ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `flat-replace` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `140ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + instant 2px focus ring | `0ms` type / `100ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `100ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap | `100ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile | `140ms` desk / `190ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 0ms track scrub + crisp button press detent | `0ms` scrub / `60ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: compositor scaleX progress bar (no width reflow) | `100ms`–`140ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `border-flash` / `border-flash-only` | `100ms` / `240ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: instant semantic red ring flash + zero-jump inline message (never wobble)) | `140ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `snap-sharp` (`scale(0.98) -> 1`, trigger corner origin) | `140ms` in / `100ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.98)` (instant-swap) with `inert` scrim | `140ms`–`190ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `190ms` `cubic-bezier(0.22, 1, 0.36, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `compact-bottom` capped at `<=3` visible cards | `140ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | `0ms` instant route/sidebar view swap | `0ms` instant | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `100ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `crisp-snap` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `190ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops; filter list `0ms` | `140ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line | `0ms` guide / `190ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Canvas Selection: 0ms marquee box & crisp selection bounds | `0ms`–`100ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `live-flash`; `scaleY` bars & `stroke-dashoffset` arcs | `140ms`–`240ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `none` (zero scroll hijacking; `once: true`) | `0ms` scrub / `190ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `none` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `190ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `140ms`–`240ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Semantic Diff Flash (`state-button`)
- When a code hunk is accepted (`⌘Y`) or rejected (`⌘N`), flash a crisp `190ms` background tint along the settled block without shaking or bouncing lines vertically, and swap hunk controls cleanly in place (`flat-replace`).

### 5.2 Instant `@` Context & Slash Popover (`anchor-popover`)
- Anchor `@Files` / `@Docs` dropdowns at the caret (`140ms`, `scale(0.98)`), filtering prefix matches at `0ms` as the developer types.

### 5.3 Top-Anchored Composer Bar (`command-palette`)
- Pin inline `⌘K` edit bar without shifting scroll context; restore editor cursor position seamlessly on close.

### 5.4 Multi-File Patch Accordion (`accordion`)
- Collapse/expand modified file diffs cleanly via `grid-template-rows: 0fr -> 1fr` (`180ms`) + `inert` so keyboard focus skips folded patches.

## 6. Do NOT Animate

- **Tab ghost-text fade-ins that delay visibility** — suggestions must appear crisp immediately (`0ms`).
- **Shaking editor panes or error highlights** — flashes border calmly (`border-flash`), never shakes code lines.
- **Animated cursor carets in custom inputs** — keep coding inputs instant and crisp.
- **Row shuffling in `@file` autocomplete** — filter and reorder at `0ms`.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse popover scales and accordion glides to `1ms` crisp opacity cues while keeping semantic diff green/red indicators crisp.
  - `decorative`: Off completely.
  - `material`: Freeze translucent command overlays statically.
- **Scroll-Anchor Pitfall**: Streaming code into an upper hunk while reading lower lines must never scroll-hijack the active editor viewport.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Cursor's underlying VS Code Electron text buffer and Monaco decoration layer run custom Canvas/DOM layout hooks outside standard website CSS; this contract governs AI IDE panels, web playgrounds, and diff review components.

### Verification Gate
- [ ] All routine UI transitions stay `<= 240ms`, autocomplete filtering runs at `0ms`, and zero code-row jitter occurs.
- [ ] Esc reliably restores caret/trigger focus and `prefers-reduced-motion: reduce` strips displacement cleanly.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
