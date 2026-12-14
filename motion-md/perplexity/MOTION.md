---
version: "2.0"
id: perplexity
name: Perplexity
category: AI & Answer Engines
scenarios:
  - ai-product
  - saas-dashboard
tagline: Citation-speed clarity — crisp stage-by-stage research progress, instant source pill grounding, and restrained tabular scanability.
tagline_zh: 溯源检索级明晰手感 — 清晰的阶段检索进度条、克制的引用角标弹卡与零闪烁流式综合作答。
primitives_zh:
  - "多阶段检索管线胶囊（dynamic-pill）：从检索→精读来源→综合中顺滑推进阶段文案，最少停留 >=400ms 避免闪烁"
  - "行内引用角标与悬停源卡（anchor-popover）：点击/聚焦 [1][2] 即刻在触发旁 170ms 贴点展开来源摘要，绝不抖动正文"
  - "等宽来源计数与瞬时来源过滤（number-flow）：引用总数用 tabular-nums 滚动递增，点按过滤来源 0ms 响应"
do_not_zh:
  - "每收到一个字就重排来源卡片网格，导致引用数字跳动打断阅读"
  - "引用悬浮卡从 scale(0) 弹出或未包在 @media (hover: hover) 导致手机粘滞"
  - "综合回答开始后仍强制锁底拉扯已上翻核对来源的读者"
personality: citation-speed-clarity
tone: restrained
platforms:
  - web
  - desktop
  - ios
  - android
pairs_with_design_md: https://getdesign.md/perplexity/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#20808d"
tempo:
  press: 70ms
  micro: 130ms
  enter: 170ms
  panel: 240ms
  max: 300ms
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.98
  popover_enter: 0.97
  modal_enter: 0.97
mechanics:
  press: flat-detent
  popover: snap-sharp
  state_button: crisp-swap
  error: border-flash
  toast: compact-bottom
  accordion: smooth-poise
macro:
  page_transition: editorial-fade
  scroll: smart-lock-36px
  data_feedback: tabular-roll
  gesture: none
forms:
  input_focus: instant-ring
  toggle: crisp-snap
  select: snap-list
  slider_stepper: tabular-detent
  upload: dropzone-glow
  validation: border-flash-only
canvas:
  dnd: none
  selection: none
  shortcuts: inline-kbd-hint
spatial_3d: off
native_mapping:
  ios: "SwiftUI smooth 220ms citation card push + stage progress bar scaleX + interactive pop"
  android: "Compose HorizontalPager + 200ms source sheet reveal with instant focus management"
  miniprogram: "WXSS stage checklist + instant citation pill drawer above env(safe-area-inset-bottom)"
budget:
  max_specs: 5
  specs:
    - dynamic-pill
    - anchor-popover
    - ai-stream
    - number-flow
    - accordion
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Perplexity web and iOS answer-engine observations (step-by-step search pipeline, citation pill cards, Pro search accordion).
---

# Perplexity — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Perplexity. Not affiliated with or endorsed by Perplexity AI, Inc.

## 1. Motion Philosophy

An answer engine lives or dies by **verifiable trust at search speed**. Unlike pure chat toys, Perplexity choreographs progressive proof: transparent steps (`Searching -> Reading 12 sources -> Synthesizing`) advance crisply, source count badges lock their width with `tabular-nums`, and superscript citations (`[1]`, `[2]`) reveal anchored preview cards in `170ms` without nudging surrounding prose by even a single pixel.

Notice Perplexity shares editorial clarity with Claude yet moves a half-gear faster (`170ms` popovers, `300ms` max ceiling) because verification workflows demand instant switching between answer text and primary sources.

This file governs **time, physics, interaction states, and restraint only**. Inherit teal accents, paper-crisp typography, and card surfaces untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Citation pill / source chip press | `70ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`), `background-color` |
| Source hover tint / step status fade | `130ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `opacity`, `background-color`, `border-color` |
| Citation preview card / follow-up menu | `170ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`scale(0.97) translateY(-3px)` -> `1`), `opacity` |
| Reasoning steps accordion / source drawer | `240ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity`, `grid-template-rows` |
| Dismiss / close | `120ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Zero prose shift**: Citation pills and source cards MUST reserve steady dimensions upfront (`min-w-0` + fixed pill metrics) so inline synthesis never jitters horizontally as citations arrive.
- **Compositor-only**: Never animate `width`/`height` on progress indicators or `transition: all`.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; flat-detent press (`70ms`); crisp `0ms` `:focus-visible` | Trigger-anchored sharp list (170ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `none`; HUD: `inline-kbd-hint` | Native wheel (scroll: `smart-lock-36px`); data: `tabular-roll`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`240ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `none`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | SwiftUI smooth 220ms citation card push + stage progress bar scaleX + interactive pop; Compose HorizontalPager + 200ms source sheet reveal with instant focus management | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS stage checklist + instant citation pill drawer above env(safe-area-inset-bottom)** |

- **Hover**: Wrap source-card lifts and inline citation preview triggers inside `@media (hover: hover)`; support click/tap to pin citation cards cleanly on touchscreens.
- **Active / Press**: `scale(0.98)` (`70ms`) on Pro toggle, Search submit, and citation chips; zero bounce.
- **Focus (`:focus-visible`)**: Crisp `2px` teal ring around inline `[1]` superscripts, related questions, and source cards.
- **Pipeline Stage Anti-Flash**: Hold active search stages (`Searching…`) for `>= 400ms` minimum per step when cached hits resolve instantly, preventing confusing 1-frame flicker.
- **Break-UI Resilience**: Long domain URLs, citation titles, and page snippets MUST pair `min-w-0` + `truncate` / `line-clamp-2`; source indices and citation counts use `tabular-nums`.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `flat-detent` press (`scale(0.98)`) + `@media (hover: hover)` tint | `70ms` / `130ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `130ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `130ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `crisp-swap` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `170ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + instant 2px focus ring | `0ms` type / `130ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `130ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap | `130ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile | `170ms` desk / `240ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout | `0ms` scrub / `70ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: subtle dragover border highlight + scaleX progress fill | `130ms`–`170ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `border-flash` / `border-flash-only` | `130ms` / `300ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: instant semantic red ring flash + zero-jump inline message (never wobble)) | `170ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `snap-sharp` (`scale(0.97) -> 1`, trigger corner origin) | `170ms` in / `130ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.97)` (editorial-fade) with `inert` scrim | `170ms`–`240ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `240ms` `cubic-bezier(0.65, 0, 0.35, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `compact-bottom` capped at `<=3` visible cards | `170ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Calm opacity cross-dissolve (`180–240ms`) | `0ms` instant | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `130ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `smooth-poise` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `240ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: lightweight kbd badges with 0ms mode switching; filter list `0ms` | `170ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | No drag-reorder canvas layer | `0ms` guide / `240ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Standard native text/pointer selection | `0ms`–`130ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `tabular-roll`; `scaleY` bars & `stroke-dashoffset` arcs | `170ms`–`300ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `smart-lock-36px` (zero scroll hijacking; `once: true`) | `0ms` scrub / `240ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `none` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `240ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `170ms`–`300ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Progressive Research Pipeline Pill (`dynamic-pill`)
- Advance discrete stages (`Searching -> Reading sources -> Synthesizing`) with clean crossfade (`170ms`) and `scaleX(...)` progress track (`240ms`), auto-collapsing finished step details smoothly once the answer stabilizes.

### 5.2 Trigger-Anchored Citation Card (`anchor-popover`)
- Reveal the source preview card from `scale(0.97) translateY(-3px)` anchored directly to the hovered or clicked `[n]` citation badge (`170ms`), restoring focus to the pill on `Escape`.

### 5.3 Non-Blocking Answer Stream (`ai-stream`)
- Stream synthesis tokens softly without disturbing the pinned top source strip; release scroll lock instantaneously past `36px` upward user scroll.

### 5.4 Tabular Source Counter (`number-flow`)
- Roll source badge counters cleanly with `tabular-nums` as verified domains land, holding adjacent chips steady.

### 5.5 Pro Reasoning Accordion (`accordion`)
- Expand/collapse multi-hop query logs via `grid-template-rows: 0fr -> 1fr` (`240ms`) + `inert` when closed.

## 6. Do NOT Animate

- **Reflowing the horizontal source row mid-answer** — allocate source slots calmly without jumping already-rendered domain cards.
- **Jumping scroll position when users expand related follow-up questions** — keep anchors predictable (`0ms` jump protection).
- **Wobbly error shakes on empty searches** — flash crisp border/inline cue cleanly (`border-flash`).

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse citation popover scales, step transitions, and accordion glides into crisp `1ms` opacity fades while preserving citation preview access and smart scroll-lock.
  - `decorative`: Turn off step shimmer pulses completely.
  - `material`: Freeze floating top thread header statically.
- **Touch Citation Pitfall**: Hover-only citation tooltips are unreadable on iOS/Android; bind click/tap toggle alongside keyboard focus cleanly.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Multi-agent Pro Search backend streaming latency determines true step timings; timings here standardize the perceptual UI envelope (`130–240ms`).

### Verification Gate
- [ ] Inline `[1]` citations never shift line height or prose wrapping when toggled or hovered.
- [ ] Routine transitions stay `<= 300ms`, `:hover` stays inside `@media (hover: hover)`, and `prefers-reduced-motion: reduce` removes displacement.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
