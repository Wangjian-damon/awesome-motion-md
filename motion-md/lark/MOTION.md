---
version: "2.0"
id: lark
name: Lark (飞书)
category: Enterprise Collaboration & Docs
scenarios:
  - saas-dashboard
  - mobile-app
tagline: Enterprise collaboration crispness — 0ms Bitable/view switches, 2px Kanban drop lines, and restrained live-sync cell flashes.
tagline_zh: 企业级多维协作效率 — 0ms 多维表/看板秒切、精准 2px 拖拽插槽线与克制的协同更新微闪。
primitives_zh:
  - "多维视图与看板秒切（tabs-direction）：列表/看板/甘特图切换内容 0ms 瞬达，只移动轻微顶部指示条（140ms）"
  - "实时协同单元格微闪（live-flash）：他人更新记录或跨列流转任务后，触发 320ms 淡蓝浅晕提醒且零布局跳变"
  - "零模糊极简浮层与 2px 拖拽线（drag-reorder）：菜单 160ms scale(0.98) 干脆贴点弹出，拖拽换列零抖动就位"
do_not_zh:
  - "千人大型多维表格排序或筛选时套用 FLIP 列表重排延迟（必须 0ms 立即更新）"
  - "企业表单按钮加滑稽弹跳、报错晃动或慢速 >320ms 抽屉"
  - "IM 消息框或审批按钮缺失 min-w-0 + truncate 导致中英文混排撑爆卡片"
personality: enterprise-crisp-sync
tone: restrained
platforms:
  - web
  - desktop
  - ios
  - android
pairs_with_design_md: https://getdesign.md/notion/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#3370ff"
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
  press: 0.985
  popover_enter: 0.98
  modal_enter: 0.97
mechanics:
  press: flat-detent
  popover: snap-sharp
  state_button: crisp-swap
  error: border-flash
  toast: compact-bottom
  accordion: crisp-snap
macro:
  page_transition: modal-scale-down
  scroll: sticky-fade
  data_feedback: live-flash
  gesture: drag-reorder
forms:
  input_focus: instant-ring
  toggle: crisp-snap
  select: snap-list
  slider_stepper: tabular-detent
  upload: scaleX-progress
  validation: border-flash-only
canvas:
  dnd: drop-line-2px
  selection: instant-marquee
  shortcuts: top-16vh-hud
spatial_3d: off
native_mapping:
  ios: "Native collaborative sheet push + instant Bitable view toggle + restrained 360ms remote update cell tint"
  android: "Compose fast tween(180) workspace drawer + crisp 2dp drop-line Kanban reorder"
  miniprogram: "WXSS zero-shuffle table sort (0ms) + 2px Kanban insertion indicator + safe-area approval footer"
budget:
  max_specs: 5
  specs:
    - drag-reorder
    - tabs-direction
    - anchor-popover
    - state-button
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Lark / Feishu Docs, Bitable, and Messenger desktop/mobile UX observations emphasizing dense CJK enterprise ergonomics and multiplayer sync discipline.
---

# Lark (飞书) — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Lark / Feishu. Not affiliated with or endorsed by ByteDance Ltd.

## 1. Motion Philosophy

Enterprise suites (docs, IM, calendar, and Base/Bitable spreadsheets) handle **maximum information density in CJK + English mixed environments**. Lark succeeds because motion stays invisible during routine work (`0ms` view switching, `0ms` query filtering, `130ms` hover tints) while surfacing subtle, helpful signals strictly where collaboration occurs: crisp `2px` drop-line snaps during Kanban drag-reorder and brief `320ms` light-blue cell tint flashes (`live-flash`) when a teammate updates a record or status changes.

This file governs **time, physics, interaction states, and restraint only**. Inherit clean enterprise whites, `#3370ff` Feishu Blue, and compact table densities untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Button / cell click detent | `70ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.985)`) |
| Hover toolbar / tab underline glide | `130ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `opacity`, `background-color`, `transform` |
| Context menu / Base filter popover | `170ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`scale(0.98) translateY(-2px)` -> `1`), `opacity` |
| Right record drawer / Kanban settle | `240ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity` |
| Collaborative cell update flash | `320ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `background-color`, `border-color` |

- **Zero enterprise bloat**: Keep routine UI capped strictly at `300ms`; zero bounce overshoots on business approvals or tables.
- **CJK + English Break-UI Safety**: Every Kanban card title, mention chip, and table cell MUST combine `min-w-0` + `truncate` and `tabular-nums` on counts/dates.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Data & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | All `:hover` inside `@media (hover: hover)`; flat-detent press (`70ms`); crisp `0ms` `:focus-visible` | Trigger-anchored sharp list (170ms); `Esc` restores trigger focus | Precision pointer & keyboard triage; canvas DnD: `drop-line-2px`; HUD: `top-16vh-hud` | Native wheel (scroll: `sticky-fade`); data: `live-flash`; sorting `0ms` |
| **Mobile Web / H5** (`ios`, `android`) | **Zero sticky `:hover`**; Crisp `:active` compress/tint clearing cleanly on `pointercancel`, `>=44px` hit box | Convert Selects/Menus into **Bottom ActionSheet** (`240ms`) with `inert` scrim | Mandatory `>=44×44px` hit area + `env(safe-area-inset-bottom)`; `touch-action: pan-y` | Bind BOTH `pointerup` and `pointercancel`; gesture mode: `drag-reorder`; input font `>=16px` |
| **Native Mobile** (`ios` / `android`) | Native touch ripple / spring squeeze + optional hardware haptic detent | Native collaborative sheet push + instant Bitable view toggle + restrained 360ms remote update cell tint; Compose fast tween(180) workspace drawer + crisp 2dp drop-line Kanban reorder | Interactive edge-back & velocity-projected sheet detents (`pos + v * 140ms`) | Respect OS Reduce Motion & Android Animator Duration Scale natively |
| **Mini Program** (`miniprogram`) | Press feedback via `.active` / `hover-class`; never ship bare `:hover` rules | Fixed bottom ActionSheet (`translate3d(0,100%,0)`) with mask `catchtouchmove` | Mandatory `padding-bottom: env(safe-area-inset-bottom)` on fixed footers | **WXSS zero-shuffle table sort (0ms) + 2px Kanban insertion indicator + safe-area approval footer** |

- **Hover**: Wrap block handle reveals and table row highlights inside `@media (hover: hover)` (`130ms`).
- **Active / Press**: Tight `scale(0.985)` (`70ms`) on Approval/Create CTAs; zero scale distortion on table rows.
- **Focus (`:focus-visible`)**: Sharp `2px` `#3370ff` focus ring around active grid cells, dropdowns, and modal buttons; restore exact grid cell focus on `Escape`.
- **Approval & Async Guard**: Hold `Submit Approval` spinner state `>= 400ms` once clicked (`aria-disabled="true"` + `aria-busy="true"`), swapping in place cleanly (`crisp-swap`).
- **Break-UI Resilience**: Bilingual (`中/EN`) strings expand longer than English-only baselines—enforce safe truncation and sticky horizontal scroll masks on wide Base tables.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Behavior & Mechanics | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Controls | Primary / Secondary Button | Hover / `:active` | `flat-detent` press (`scale(0.985)`) + `@media (hover: hover)` tint | `70ms` / `130ms` | Maintain `aria-disabled="true"` when busy; `>=44px` hit target on mobile |
| Controls | Icon Button + Tooltip | Hover / Focus Dwell | `130ms` tint + warm-up Tooltip (`400ms` cold -> `0ms` sibling swap) | `130ms` / `400->0ms` | Mandatory `aria-label`; clear open timer immediately on `pointerleave` |
| Controls | Zero-Jump State Button | `idle -> loading -> done` | `crisp-swap` inside CSS `grid-area: 1/1`; `>=400ms` anti-flash | `170ms` fade/swap | `0px` button width change across states; never native `disabled` |
| Forms | Text Input / Textarea | Keystroke / Focus | 0ms keystroke echo + instant 2px focus ring | `0ms` type / `130ms` focus | Unique `id`+`name`; `>=16px` font on mobile web |
| Forms | Floating / Inset Label | Empty -> Active/Filled | `translate3d(0,-100%,0) scale(0.84)` above baseline (`transform-origin: left`) | `130ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Never animate `font-size` or `top` layout properties |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap | `130ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Instant aria state reflect; crisp high-contrast `:focus-visible` |
| Forms | Select / Combobox / Datepicker | Open / Choose | Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile | `170ms` desk / `240ms` mob | Arrow keys + `Esc` focus return on desktop; safe-area sheet on mobile |
| Forms | Slider / Stepper / Rating | Scrub / Increment | Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout | `0ms` scrub / `70ms` | Lock numeric values with `font-variant-numeric: tabular-nums` |
| Forms | File Upload / Dropzone | Dragover / Progress | File Upload: compositor scaleX progress bar (no width reflow) | `130ms`–`170ms` | Drive progress strictly via `transform: scaleX()` (never CSS `width`) |
| Forms | OTP / Passcode Entry | Fill / Error Submit | Inline auto-advance; error: `border-flash` / `border-flash-only` | `130ms` / `300ms` | Shake ONLY the local input group (never whole screen); stays editable |
| Forms | Inline Validation Message | Error Reveal / Clear | Expand via CSS `grid-template-rows: 0fr -> 1fr` (Validation: instant semantic red ring flash + zero-jump inline message (never wobble)) | `170ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Toggle `inert` when collapsed; zero sibling button teleportation |
| Overlays | Popover / Dropdown Menu | Trigger / Close | `snap-sharp` (`scale(0.98) -> 1`, trigger corner origin) | `170ms` in / `130ms` out | Never `scale(0)`; `Esc` & click unconditionally return trigger focus |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Start `scale(0.97)` (modal-scale-down) with `inert` scrim | `170ms`–`240ms` | Never trap focus behind invisible overlay; fast exit deceleration |
| Overlays | Drawer / Bottom ActionSheet | Slide / Drag Dismiss | Desktop side `translateX` / Mobile `translateY` + drag velocity projection | `240ms` `cubic-bezier(0.65, 0, 0.35, 1)` | Pad footer with `env(safe-area-inset-bottom)`; bind `pointercancel` |
| Overlays | Toast / Notification | Push / Stack / Dismiss | `compact-bottom` capped at `<=3` visible cards | `170ms` in | Dismissible via `×` (`aria-label`) or drag threshold |
| Navigation | Route / Sidebar Switch | Navigate View | Background canvas recedes to `scale(0.95)` | `0ms` instant | Zero blocking full-screen locks between route switches |
| Navigation | Tabs & Segmented Control | Switch Tab | Pill glides along `translateX`; panel body swaps at **`0ms`** | `130ms` pill / `0ms` body | Full `role="tablist"` & arrow key support |
| Navigation | Accordion & Fluid Tray | Toggle / Step Morph | `crisp-snap` via `grid-template-rows: 0fr -> 1fr` + chevron rotate | `240ms` `cubic-bezier(0.16, 1, 0.3, 1)` | Mandatory `inert` when collapsed; natural initial tray height |
| Canvas | Command Palette (`⌘K`) | Open / Type Filter | Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops; filter list `0ms` | `170ms` open / `0ms` filter | Top-anchored (`16vh`) so filtering never jumps search bar vertically |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line | `0ms` guide / `240ms` | Keyboard fallback required; 0 `touchmove` bridge churn |
| Canvas | Selection & Block Handles | Marquee / Row Focus | Canvas Selection: 0ms marquee box & crisp selection bounds | `0ms`–`130ms` | Keep resting content calm without idle floating controls |
| Data | Table Sort / Filter / Search | Column / Query Change | **`0ms` instant settle** (`instant-rows`) — never shuffle table rows | `0ms` | Enforce `min-w-0` + `truncate` and `tabular-nums` on every cell |
| Data | Charts, Metrics & Skeletons | Mount / Update / Fetch | Feedback `live-flash`; `scaleY` bars & `stroke-dashoffset` arcs | `170ms`–`300ms` | Never animate bar `height`; calm skeletons settle cleanly |
| Scroll | Scroll & Viewport Reveal | Scroll Offset / Enter | Scroll mode: `sticky-fade` (zero scroll hijacking; `once: true`) | `0ms` scrub / `240ms` | Cap stagger `<=45ms`; never re-hide chapters on scroll up |
| Gestures | Overscroll & Swipe Row | Touch Edge / Drag Row | Gesture mode: `drag-reorder` (`c=0.55` rubber-band; `pan-y` lock) | `0ms` drag / `240ms` | Always handle BOTH `pointerup` and `pointercancel` |
| AI & 3D | Streaming AI & Showcase 3D | Tokens / Hero Showcase | AI `220ms` ink stream (`36px` scroll lock); Showcase 3D: `off` | `170ms`–`300ms` | Never steal upward reader scroll; freeze all 3D under reduced motion |

## 5. Signature Motion Primitives

### 5.1 Multiplayer Live-Update Cell Flash (`state-button`)
- When a task advances status or remote sync mutates a field, pulse a calm `320ms` soft blue highlight tint (`rgba(51, 112, 255, 0.16) -> transparent`) with `0px` reflow instead of jittering numbers or popping confetti.

### 5.2 Crisp Kanban & Row Drag-Reorder (`drag-reorder`)
- Render an immediate `2px` accent drop indicator between target rows/columns (`0ms` snap) and settle moved cards cleanly within `220ms`.

### 5.3 Zero-Delay Multi-View Switch (`tabs-direction`)
- Swap `Table / Kanban / Gantt / Gallery` views instantaneously (`0ms`), animating only the `140ms` tab underline indicator.

### 5.4 Razor Trigger-Anchored Menu (`anchor-popover`)
- Open field-type and permission popovers from `scale(0.98) translateY(-2px)` (`170ms`, zero blur, zero bounce).

### 5.5 Bottom Confirmation Toast (`toast-stack`)
- Brief bottom pill confirmation (`Record updated`, `Link copied`, `170ms`).

## 6. Do NOT Animate

- **Sorting or filtering 1,000-row Base spreadsheets with FLIP transitions** — causes massive DOM thrash; apply `0ms` instant updates.
- **IM channel or doc tree switching** — must switch at `0ms` instantaneously.
- **Error shaking on compact table inputs** — highlight border calmly (`border-flash`) without misaligning grid columns.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse drawers, popover scales, and tab glides to `1ms` opacity fades; keep subtle semantic flash hues accessible without motion displacement.
  - `decorative`: Off completely.
  - `material`: Freeze sticky header blur bars statically.
- **Modal Depth Pitfall**: When opening a full record card preview over Base/Kanban (`modal-scale-down`), apply `inert` to the background grid so Tab navigation stays inside the record modal.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Lark's canvas-rendered Docs/Sheets virtualization engines and multiplayer presence cursors are WebGL/Canvas implementations outside standard CSS motion rules.

### Verification Gate
- [ ] Routine transitions stay `<= 300ms`, table sort/filter updates run at `0ms`, and CJK/English labels combine `min-w-0` + `truncate`.
- [ ] `:hover` stays inside `@media (hover: hover)` and `prefers-reduced-motion: reduce` disables displacement.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
