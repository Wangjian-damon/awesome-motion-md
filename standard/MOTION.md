---
version: "2.0"
id: standard
kind: standard
name: MOTION.md Open Standard
name_zh: MOTION.md 通用基准标准
category: Universal Reference Standard
scenarios:
  - saas-dashboard
  - mobile-app
  - ecommerce
  - ai-product
  - landing-scroll
tagline: Neutral full-surface motion baseline — 72 component & flow contracts across Forms, Form Flow, Mobile Forms, Controls, Overlays, Data, Canvas, Scroll, Gestures, AI, 3D, and 4-platform parity.
tagline_zh: 中立通用的全组件动效与交互标准 — 完整枚举 72 项组件、流转与移动端原生表单契约（含 27 项 Web+移动全链路表单）及 Web / 移动端 / 小程序 / 原生跨端规范。
primitives_zh:
  - "全组件零布局重排底线（zero-layout-thrash）：所有常规交互仅动 transform / opacity / grid-template-rows / stroke-dashoffset，按钮提交与表单校验 0px 跳变"
  - "双端自适应交互（web-mobile-parity）：桌面端严格以 @media (hover: hover) 配触发角锚定；移动端自动切换 >=44px 热区、env(safe-area-inset-bottom) 底部 ActionSheet 与 pointercancel 必回滚"
  - "表单全链路无障碍节律（forms-contract）：键入回显 0ms 直出、Switch/Checkbox 清脆贴位、Upload scaleX 进度条、grid-template-rows (0fr→1fr) 行内报错并锁定 inert 焦点"
  - "数据冷静与画布效率（data-canvas-discipline）：表格排序/搜索/筛选强制 0ms；图表经由底线 scaleY 与路径 stroke-dashoffset 绘出，数字锁定 tabular-nums"
  - "Showcase 3D 与减弱动效隔离（reduced-motion-isolation）：3D 倾角与毛玻璃仅限 Hero/会员卡焦点且严格 <= ±10deg；prefers-reduced-motion 下展平一切空间位移与滤镜扫光"
do_not_zh:
  - "任何界面书写 transition: all 或过渡 width / height / margin / top / left 布局属性"
  - "弹出层、Tooltip、下拉框使用 transform: scale(0) 或在触屏无 @media (hover: hover) 保护裸写 :hover"
  - "输入按键回显、表格排序/筛选/翻页、高频导航切路由或移动端主 Tab 强加过渡延迟（必须 0ms 瞬切）"
  - "在普通高频表单或表格中塞入持续呼吸脉冲、超过 ±10deg 的 3D 旋转，或在小程序 touchmove 里高频 setData"
personality: universal-baseline
tone: balanced
platforms:
  - web
  - desktop
  - ios
  - android
  - miniprogram
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#0a0a0a"
tempo:
  press: 75ms
  micro: 140ms
  enter: 200ms
  panel: 280ms
  max: 380ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.25, 1, 0.5, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.975
  popover_enter: 0.94
  modal_enter: 0.95
mechanics:
  press: flat-detent
  popover: snap-sharp
  state_button: crisp-swap
  error: border-flash
  toast: compact-bottom
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: sticky-fade
  data_feedback: tabular-roll
  gesture: snap-sheet
forms:
  input_focus: border-tint
  toggle: crisp-snap
  select: snap-list
  slider_stepper: tabular-detent
  upload: scaleX-progress
  validation: inline-grid-0fr
canvas:
  dnd: drop-line-2px
  selection: instant-marquee
  shortcuts: top-16vh-hud
spatial_3d: hero-only
native_mapping:
  ios: "UIViewPropertyAnimator / SwiftUI .snappy(duration: 0.24, extraBounce: 0) + UIImpactFeedbackGenerator"
  android: "Jetpack Compose tween(200ms, FastOutSlowInEasing) / spring(dampingRatio = 0.85f) + windowInsetsPadding"
  miniprogram: "WeChat WXSS transform/opacity + WXS / Skyline Worklet (0 bridge setData inside touchmove) + safe-area-inset-bottom"
budget:
  max_specs: 5
  specs:
    - forms-contract
    - web-mobile-parity
    - zero-layout-thrash
    - data-canvas-discipline
    - reduced-motion-isolation
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Synthesized open baseline uniting W3C WCAG reduced-motion, Apple HIG, Material Motion, and cross-platform Web/Mobile/MiniProgram engineering invariants.
---

# MOTION.md Open Standard — v2.0

> The neutral, brand-agnostic **universal baseline for interactive UI motion**. Pair directly with any `./DESIGN.md` or customize tokens per product domain.

## 1. Motion Philosophy

UI motion is **infrastructure, not decoration**. Every animation in an application serves one of three measurable jobs: **(1) confirm direct manipulation immediately** (`60–90ms` press, `1:1` drag tracking), **(2) preserve spatial orientation** (`160–280ms` trigger-anchored popovers, `scale(0.95)` backdrops, fluid disclosure tracks), or **(3) absorb network variance gracefully** (`>=400ms` anti-flash loaders, `220ms` ink streaming).

Everything else—keyboard typing, dense list navigation, table sorting, tab panel bodies—stays strictly **`0ms` instantaneous**. All colors, radii, typography, and surface elevations remain governed untouched by `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Pointer / tap press detent | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.975)`) |
| Micro-feedback (hover tint, switch, checkbox) | `140ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `background-color`, `border-color` |
| Popover, Select dropdown, Modal, Command HUD | `200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.94`), `opacity` |
| Exit / dismiss (always faster than enter) | `140ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |
| Sheet, Accordion, Chart draw, Toast stack | `280ms` (max `380ms`) | `cubic-bezier(0.25, 1, 0.5, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |

- **Compositor-only discipline**: Animate ONLY GPU-friendly properties (`transform`, `opacity`, SVG `stroke-dashoffset`, and CSS Grid `grid-template-rows`). NEVER use `transition: all`, and NEVER animate `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Curve & Scale Safety**: NEVER use `ease-in` on entrances, bare `linear` on discrete UI (`> 80ms`), or uniform `scale(0)` on entering overlays.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlays, Selects & Modals | Touch Targets, Safe Area & Gestures | Scroll, Performance & Native Bridge |
|---|---|---|---|---|
| **Web Desktop** (`web`, `desktop`) | Wrap all `:hover` in `@media (hover: hover)`; warm-up tooltip groups (`400ms -> 0ms`); crisp `0ms` `:focus-visible` outlines | Corner-anchored Popovers (`scale >= 0.94`), top-`16vh` Command HUD (`Esc` restores exact trigger focus) | Full pointer precision; keyboard arrow triage & table sorting stay `0ms`; right-click / dropdown menus stay anchored near trigger | Native mouse-wheel physics; zero scroll hijacking; passive scroll listeners; `tabular-nums` on all numeric columns |
| **Mobile Web / H5** (`ios`, `android` webview) | **Zero sticky `:hover`**; replace hover cues with `75ms` `:active` surface tint clearing on `pointercancel` | Convert multi-option `<select>` & menus to **Bottom ActionSheet** (`inert` scrim behind sheet) rather than tiny desktop popovers | Enforce `>= 44×44px` hit areas; pad fixed bottom bars/sheets with `calc(12px + env(safe-area-inset-bottom))`; `touch-action: pan-y` on swipe rows | Bind BOTH `pointerup` and `pointercancel` on every drag; iOS `c=0.55` rubber-band asymptote; disable continuous heavy blur churn |
| **Native Mobile** (`ios` / `android`) | Hardware haptics paired with `75–90ms` spring detents; zero hover dependency | SwiftUI `.sheet` detents (`medium`/`large`); Android `ModalBottomSheet` with predictive back & edge-to-edge insets | Velocity-projected snap detents (`pos + v * 140ms`); native interactive edge-back swipe | `UIViewPropertyAnimator` / Compose `animate*AsState` (`120Hz` ProMotion safe); honor `Reduce Motion` / `ANIMATOR_DURATION_SCALE` |
| **Mini Program** (`miniprogram`) | Strictly `:active` press feedback (`.button-hover` / class toggle); zero hover selectors | Custom fixed bottom drawers (`translate3d(0,100%,0)`) with explicit mask `catchtouchmove` scroll lock | `env(safe-area-inset-bottom)` mandatory on all fixed footers/ActionSheets; generous `>= 88rpx` touch targets | **NEVER call `this.setData()` inside `touchmove`**; drive `1:1` drag via WXS / Skyline Worklets and commit state once on `touchend` |

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Physics & Spec | Tempo / Easing | Constraint & Accessibility |
|---|---|---|---|---|---|
| Controls | Button (Primary / Secondary) | Hover / Active / Disabled | Subtle tint inside `@media (hover: hover)`; `scale(0.975)` on `:active` | `75ms` press / `140ms` | Use `aria-disabled="true"` when busy so focus never drops |
| Controls | Split Button & Menu Caret | Main Action vs Caret | Primary side triggers `75ms` detent; caret rotates `180deg` (`160ms`) and anchors menu | `75ms` / `160ms` | Separate focus targets with clear `aria-label` on caret |
| Controls | Icon-Only Button & Warm Tooltip | Hover / Sibling Switch | `140ms` tint + warm-up Tooltip (`400ms` cold -> **`0ms`** sibling switch across `300ms` window) | `140ms` / `400ms->0ms` | Mandatory `aria-label`; `>= 44×44px` touch box on mobile |
| Controls | Zero-Jump State Button | `idle -> loading -> ok/err` | Grid stack `grid-area: 1 / 1`; `>= 400ms` anti-flash spinner hold | `160ms` fade/slide | `0px` button width shift; `aria-busy="true"` |
| Controls | Copy-to-Clipboard Morph | Click Copy -> Copied | Icon morph `copy -> ✓` (`scale 0.86->1`, `160ms`), reverts quietly after `1600ms` | `160ms` `enter` | Announce via `aria-live="polite"`; zero button width bounce |
| Controls | Destructive Confirm / Hold | Delete -> Confirm | Width-locked 2-step inline confirm OR `scaleX` press-and-hold bar (`600ms`, cancels on early release) | `160ms` swap | Mandatory keyboard confirm path alongside pointer hold |
| Controls | Inline Alert Banner | Mount / Dismiss | Expand/collapse cleanly via CSS `grid-template-rows: 0fr -> 1fr` + `opacity` | `180ms` `enter` | Toggle `inert` while collapsed so hidden close controls cannot steal Tab |
| Controls | Notification Badge & Progress Bar | Count Change / Progress | `tabular-nums` increment pop (`scale 0.85->1.08->1`, zero idle pulse); determinate `scaleX(p)` | `200ms` `enter` | Never run continuous bounce loops on resting badges; `role="progressbar"` |
| Forms | Text Input / Textarea | Typing / Focus / Blur | Keystroke echo **`0ms`**; smooth border tint & `:focus-visible` halo | `0ms` type / `140ms` focus | Font-size `>= 16px` on mobile web to avoid iOS zoom; explicit `id`/`name` |
| Forms | Floating Label | Empty -> Focused / Filled | `translate3d(0, -100%, 0) scale(0.84)` above baseline (`transform-origin: left`) | `160ms` `ease-out` | Compositor `transform` only — NEVER animate `font-size` or `top` |
| Forms | Async Field Validation | Debounce -> Check -> Result | Fixed trailing status slot (`spinner -> ✓/✗`); **abort stale check at `0ms`** on retype | `300ms` / `160ms` | Reserve trailing slot width so input text never jumps; tag requests with sequence token |
| Forms | Switch / Checkbox / Radio | Toggle Checked | Switch thumb `translateX` glide (`160ms`); check stroke tick draw | `160ms` `enter` | Visible focus ring; instantaneous state toggle for screen readers |
| Forms | Indeterminate Checkbox (Tri-State) | Unchecked <-> Partial <-> All | Smooth `140ms` morph between horizontal dash (`-`) and checkmark (`✓`) | `140ms` `enter` | Expose `aria-checked="mixed"` cleanly for trees and bulk select tables |
| Forms | Select & Searchable Combobox | Open / Filter / Select | Desktop: corner-anchored list (`scale 0.94->1`, `0ms` filter); Mobile: Bottom ActionSheet | `180ms` / `280ms` mobile | Full `↑↓` / `Enter` / `Esc` keyboard support; `Esc` restores focus |
| Forms | Multi-Select & Tag Chips Input | Add Chip / `×` / Backspace | Chip enters `scale(0.92)->1` (`160ms`); empty-input `Backspace` arms last chip first before deleting | `160ms` in / `120ms` out | Prevents accidental tag wipe; `min-w-0` wrapping inside flex field |
| Forms | Date / DateRange / Time Picker | Month Switch / Range Hover | Desktop: directional month slide (`±16px`, `180ms`) + range highlight; Mobile: Wheel / Calendar Sheet | `180ms` / `280ms` | Keyboard date input fallback alongside visual calendar grid |
| Forms | Cascader / Region Drill-Down | Parent -> Child Level | Desktop: adjacent column fade-slide (`160ms`); Mobile: breadcrumb tabs + horizontal push (`240ms`) | `160ms` / `240ms` | Scroll active column into view; never clip deep breadcrumb labels |
| Forms | Auto-Grow Textarea, Counter & Password Peek | Type / Near Limit / Eye Toggle | `0ms` line growth; `tabular-nums` counter tint near limit; clear `×` fade (`120ms`); eye toggle | `0ms` type / `120ms` | Keep caret visible above bottom bar; `aria-pressed` on visibility toggle |
| Forms | Slider, Dual Range & Rating Stars | Drag Thumb / +/- / Star Tap | `1:1` direct drag (`0ms` lag) + live tooltip; `75ms` step detent; star tap `scale(0.88->1.12->1)` | `0ms` drag / `180ms` pop | Numeric readouts locked with `tabular-nums`; keyboard arrows supported |
| Forms | Multi-File Upload Queue & Thumbnails | Dragover / Queue / Retry | Border highlight (`140ms`), per-file `transform: scaleX(p)`, queue rows `0fr->1fr`, thumbnail fade | `140ms–220ms` | Never animate CSS `width`; per-file cancel/retry without resetting siblings |
| Forms | OTP / PIN Verification | Digit Fill / Wrong Code | Auto-advance `1ch` boxes; wrong code triggers damped `±9px->±6px->±3px` shake (`380ms`) | `120ms` / `380ms` err | Shake ONLY the OTP group; support paste-all & immediate re-typing |
| Form Flow | Inline Field Validation Error | Invalid -> Valid | Expand message via CSS `grid-template-rows: 0fr -> 1fr` + `opacity` | `180ms` `enter` | Toggle native `inert` when collapsed; zero submit button hop |
| Form Flow | Scroll-to-First-Error & Summary | Submit Blocked on Long Form | Smooth scroll to first invalid field honoring `scroll-margin-top` + single focus pulse + top summary | `260ms` / `200ms` pulse | Never hide invalid input under sticky headers; move focus explicitly |
| Form Flow | Conditional Fields Block | Toggle Dependent Section | Reveal/hide dependent field groups via `grid-template-rows: 0fr -> 1fr` (`220ms`) | `220ms` `enter` | Set `inert` while collapsed so hidden fields cannot trap Tab navigation |
| Form Flow | Dynamic Form Array (Add / Remove Row) | `+ Add Row` / Delete / Undo | Insert row via `0fr -> 1fr` (`200ms`) & focus first field; delete collapses smoothly + Undo toast | `200ms` / `160ms` | Maintain logical keyboard focus after row removal |
| Form Flow | Multi-Step Form Wizard | Next / Back / Blocked Step | Directional horizontal enter (`±20px`, `240ms`), `scaleX` step bar, fluid tray height | `240ms` `move` | Validation error blocks step advance cleanly without wiping entered values |
| Form Flow | Dirty State / Unsaved Changes Bar & Autosave | First Edit / Leave / Save | Floating bottom bar slides up from safe-area (`translateY(100%)->0`, `240ms`); gentle nudge on blocked nav | `240ms` / `160ms` | Pad with `env(safe-area-inset-bottom)`; quiet `Saving… -> Saved` autosave swap |
| Form Flow | Mobile Virtual Keyboard & Sticky Submit | Input Focus on Touch / MiniProgram | Track `visualViewport` / `keyboardHeight` to dock submit bar above soft keyboard cleanly | `200ms` `move` | Keep active input + inline error above keyboard top edge without blur flicker |
| Form Flow | Form Skeleton Load & Submit | Edit Fetch / Async Submit | Edit page loads with CLS=0 skeleton (`<=200ms` settle); submit uses zero-jump `grid-area: 1/1` | `160ms–200ms` | Reserve exact field heights on edit forms; `aria-disabled="true"` during submit |
| Mobile Form | iOS Stretch Switch & Grouped Row | Press-Hold / Release | Thumb elongates subtly horizontally on `:active` (`scaleX(1.18)`), then springs cleanly to target detent | `70ms` / `180ms` | Pair light haptic detent; keep full grouped row `>=48px` tappable |
| Mobile Form | Keyboard-Docked Accessory & Top Error | Input Focus / Submit Error | Lift `Prev/Next/Done` or `#Tag` bar above `visualViewport`; show error banner at top so soft keyboard never hides it | `200ms` `move` | Never put critical error toast at bottom under soft keyboard; input font `>=16px` |
| Mobile Form | Adaptive Payment / Method Accordion | Switch Payment / Billing | Active payment block expands `0fr -> 1fr` (`220ms`), siblings fold with `inert`; card brand icon pops `scale(0.88->1)` | `220ms` `enter` | Auto-advance expiry/CVC focus cleanly; zero vertical jump on sibling cards |
| Mobile Form | Morphing Cart Stepper (`+ -> - 1 +`) | Tap `+` from `0 -> >=1` | Compact circular `+` reveals `- 1 +` pill via compositor `transform`/`opacity` (`180ms`, `tabular-nums`); folds back at `0` | `180ms` `enter` | Never animate raw CSS `width` jitter; enforce `>=44px` mobile hit area |
| Mobile Form | Half-Screen 3-Level Region Cascader | Province -> City -> District | Safe-area Bottom Sheet with top breadcrumb tabs pushing child levels horizontally (`translateX`, `220ms`); auto-commits leaf | `220ms` `move` | Clear `env(safe-area-inset-bottom)`; set `inert` on obscured background behind scrim |
| Mobile Form | Collapsible Focus-Card Form (`Where/When/Who`) | Tap Section Summary Card | Expanded card unfolds via `0fr -> 1fr` (`240ms`) while sibling sections condense into 1-line summary pills | `240ms` `move` | Keeps small mobile viewport focused on 1 task at a time; `inert` collapsed cards |
| Overlays | Popover / Dropdown Menu | Open / Item Click / Esc | Anchor `transform-origin` to trigger corner; `scale(0.94) -> 1` | `180ms` in / `130ms` out | **Never `scale(0)`**; unconditional trigger focus restoration on close |
| Overlays | Context Menu (Right-Click / Long-Press) | Open at Pointer | Compute viewport edge flip before revealing (`scale 0.94->1`, `140ms`) | `140ms` in / `100ms` out | Never clip off viewport edges; `Esc` closes cleanly |
| Overlays | Modal / Peek Dialog | Open / Dismiss | Scrim `opacity 0 -> 1` + card `scale(0.95) -> 1` (optional parent `scale(0.95)`) | `220ms` in / `160ms` out | Set `inert` on obscured background; trap & restore focus safely |
| Overlays | Stacked / Nested Dialogs | Child Over Parent | Parent recedes `scale(0.96) translateY(-8px)` (`220ms`); restores cleanly on child dismiss | `220ms` `move` | Apply `inert` to obscured parent dialog; cap modal stack depth `<= 2` |
| Overlays | Drawer / Bottom ActionSheet | Slide Open / Swipe Dismiss | Desktop right drawer (`translateX`); Mobile bottom (`translateY` + drag velocity) | `280ms` `move` | Pad footer with `env(safe-area-inset-bottom)` on mobile |
| Overlays | Toast / Notification Stack | Push / Hover / Swipe Out | Cap `<= 3` stacked cards (`scale 1 / 0.95 / 0.90`); hover fans cleanly | `200ms` `enter` | Dismissible via × button (`aria-label`) or drag swipe threshold |
| Navigation | Route / Sidebar View Switch | Click Route / Menu Item | Instant **`0ms`** content swap on productivity UI (`180ms` fade on editorial; `260ms` push on mobile) | `0ms`–`260ms` | Never block click input during route updates |
| Navigation | Collapsible Sidebar & Split Resizer | Toggle Rail / Drag Handle | Rail collapses cleanly (`200ms`, `white-space: nowrap` prevents wrap jitter); divider tracks `1:1` (`0ms`) | `0ms` drag / `200ms` | Avoid layout thrash while dragging split-pane dividers |
| Navigation | Tabs & Segmented Control | Tab Switch | Indicator pill glides via `translateX` (`180ms`); tab body content **`0ms`** | `180ms` pill / `0ms` body | Expose proper `role="tablist"` / `aria-selected` semantics |
| Navigation | Accordion / Disclosure | Expand / Collapse | `grid-template-rows: 0fr -> 1fr` + chevron `rotate(180deg)` | `220ms` `enter` | Toggle `inert` on collapsed panels; never animate `height` |
| Navigation | Multi-Step Fluid Tray | Step Height Change | Stack steps inside CSS Grid tracks so container height morphs smoothly | `280ms` `move` | First frame renders silently at natural height (never from `0px`) |
| Navigation | Command Palette (`⌘K`) & Lightbox | Open / Query / Media Zoom | `⌘K` anchored top `min(16vh, 120px)` (`0ms` filter); Lightbox zooms from clicked thumbnail | `160ms` / `280ms` | Cache & restore `document.activeElement` unconditionally on `Esc` |
| Data | Dense Table Sort / Filter | Column Sort / Search | **`0ms` instant row re-order** — no FLIP multi-row shuffle | `0ms` | Lock numeric columns with `tabular-nums` |
| Data | Expandable Table Row & Column Resize | Caret Toggle / Drag Divider | Sub-row expands `0fr -> 1fr` (`200ms`); column resize uses `0ms` guide + sticky edge shadow fade (`140ms`) | `0ms` / `200ms` | Toggle `inert` on collapsed row details; zero multi-row thrash |
| Data | Bulk Selection Floating Action Bar | `selectedCount >= 1` | Bottom safe-area action bar rises `translateY(16px)->0` (`200ms`) with `tabular-nums` badge | `200ms` `enter` | Pad with `env(safe-area-inset-bottom)`; `Esc` clears selection |
| Data | Live Cell Flash & Number Flow | Live Metric Update | Changed digits roll vertically (`240ms`) + subtle `320ms` tint fade | `240ms–320ms` | Column width & decimal points stay pixel-locked |
| Data | Bar / Sparkline / KPI Ring | Mount / Quarter Toggle | Baseline `scaleY` bars (`<=35ms` stagger) & `stroke-dashoffset` SVG draw | `320ms–380ms` | Never animate `height`; leave SVG peak viewBox padding |
| Data | Pie / Donut / Multi-Series Legend | Hover Slice / Toggle Series | Active segment lifts `scale(1.03)`; inactive series dim `opacity: 0.35` (`160ms`); smooth rescale (`300ms`) | `160ms–300ms` | Mirror hover isolation on keyboard `:focus-visible`; never flash empty chart |
| Data | Scatter Pan / Crosshair Tooltip | Drag Pan / Hover Data Point | `0ms` direct pan & `<=40ms` crosshair snap; zoom reset eases cleanly (`240ms`) | `0ms`–`240ms` | Guard hover in `@media (hover: hover)`; keyboard zoom fallback |
| Data | Skeleton / Loading State | Async Fetch (`>150ms`) | Subtle opacity pulse (`0.4 -> 0.85`) settling calmly into content | `<= 200ms` settle | Reserve exact card/chart aspect ratio (`CLS = 0`) |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Hover / Drop | Slight card lift + crisp **`0ms` `2px` drop-line** slot marker | `0ms` guide / `220ms` drop | Avoid continuous neighbor layout shifts; include keyboard reorder arrows |
| Canvas | Marquee Box & Block Handles | Drag Box / Row Focus | `0ms` border box tracking on canvas; `150ms` stealth row handles on hover | `0ms`–`150ms` | Keep unselected canvas chrome completely quiet |
| Scroll | Reading Progress & Chapters | Page Scroll / Reveal | `1:1` `scaleX` top bar; `once-only` section reveal (`<=45ms` stagger cap) | `0ms` scrub / `280ms` once | **Zero scroll hijacking**; never re-hide chapters on scroll-up |
| Scroll | Horizontal Snap Carousel & Edge Fade | Swipe / Prev-Next Click | CSS `scroll-snap-type: x mandatory` + edge `mask-image` fade + button smooth scroll | `0ms` swipe / `280ms` | Expose visible keyboard prev/next buttons alongside touch swipe |
| Scroll | TOC ScrollSpy & Back-to-Top | Section Change / Scroll `>400px` | Active TOC indicator glides `translateY` (`180ms`); Back-to-Top fades in `scale(0.92)->1` (`180ms`) | `180ms` | Passive observer only; pad floating button above mobile safe area |
| Scroll | Sticky Split-Panel & Infinite Sentinel | Scroll Breakpoint / Bottom Load | Pinned visual crossfades (`240ms`); infinite list appends CLS=0 skeletons calmly (`<=180ms`) | `180ms–240ms` | Never jump scroll offset on append; keep bounded parallax OFF in reduced motion |
| Gestures | Overscroll & Row Swipe | Touch Boundary / Swipe | iOS `c=0.55` asymptote (`transition: none`); swipe row with `touch-action: pan-y` | `0ms` drag / `320ms` snap | Mandatory `pointercancel` handler alongside `pointerup` |
| Gestures | Pull-to-Refresh & Snap Sheet | Pull Past Top / Flick Sheet | Damped pull detent (`>=400ms` hold); sheet velocity projection (`pos + v * 140ms`) | `0ms` drag / `280ms` | Clear `env(safe-area-inset-bottom)` + `inert` scrim |
| Gestures | Bottom Tab Bar & Long-Press Peek | Tap Tab / Hold `350ms` | **Tab view swaps `0ms`** + `140ms` icon detent; long-press lifts `scale(1.03)` (`180ms`) | `0ms` / `140–200ms` | `>=44px` touch boxes; cancel long-press cleanly if pointer drifts `>8px` |
| Gestures | Pinch-to-Zoom & Edge-Back Swipe | Pinch / Left-Edge Drag | Origin-locked zoom (`1x<->2.5x`) + swipe-down dismiss; `1:1` edge-back with dimmed parallax | `0ms` drag / `260ms` | Coordinate with iOS/Android system back; never lock 1x vertical scroll |
| Gestures | Draggable PiP / Floating Bubble | Drag & Edge-Magnet Snap | `1:1` pointer drag snapping cleanly to nearest safe-area screen edge on release | `0ms` drag / `280ms` | Bind `pointercancel` rollback; respect top status bar & bottom safe area |
| AI | Ink Stream & Smart Scroll Lock | Token Chunk / Scroll Up | `220ms` ink fade on appended spans; unlock follow past `36px` upward scroll | `220ms` | Never rewrite parent HTML mid-stream (preserves text selection) |
| AI | Prompt Composer & Branch Switch | Type / Attach / Stop / `< 2/3 >` | `0ms` auto-grow typing, Stop button & version switch (`tabular-nums`); chips `scale(0.92)->1` | `0ms` / `160ms` | Dock composer smoothly above mobile virtual keyboard |
| AI | Thinking Fold, Tool Timeline & Citations | Reasoning / Tool / `[1]` Hover | Grid `0fr->1fr` auto-fold & tool JSON; `240ms` warm citation preview popover | `180–260ms` | Preserve manual pin state; hover citation guarded in `@media (hover: hover)` |
| AI | Voice Orb, Diff Flash & Media Emerge | Voice / `⌘Y` / Generate UI | Compositor scale Voice Orb; `260ms` diff tint; aspect-locked `blur(8px)->0` media emerge | `240–320ms` | Zero cliché purple-blue `blur-3xl` glow blobs; flatten blur in reduced motion |
| Showcase 3D | Pointer Tilt, Depth Stack & Flip | Hero Artifact Focus | Clamped `<= ±10deg` tilt, 2–3 `translateZ` strata, `preserve-3d` `rotateY(180deg)` flip | `280ms–380ms` | **Strictly Showcase Hero ONLY** — OFF in forms/tables; freezes flat in reduced motion |
| Showcase 3D | Liquid Glass & Bounded Magnetic CTA | Hero Overlay / CTA Hover | Static `backdrop-filter: blur(18px)` (`>=4.5:1` contrast) + bounded `<=6px` Hero CTA pull | `200ms–280ms` | Guard inside `@media (hover: hover)`; freezes static under `prefers-reduced-motion` |

## 5. Signature Motion Primitives

### 5.1 Full Form Contract (`forms-contract`)
- Keep keystroke echo `0ms`, swap Switch/Checkbox thumbs cleanly (`<=160ms`), drive Dropzone upload bars via `transform: scaleX()`, expand inline errors smoothly via `grid-template-rows: 0fr -> 1fr`, and convert `<select>` menus to safe-area Bottom ActionSheets on mobile viewports.

### 5.2 Web vs. Mobile & Native Parity (`web-mobile-parity`)
- Guard desktop hover inside `@media (hover: hover)`, enforce `>= 44×44px` hit areas and `env(safe-area-inset-bottom)` on mobile, bind `pointercancel` on every drag gesture, and prohibit per-frame `setData` in Mini Programs.

### 5.3 Zero Layout Thrash (`zero-layout-thrash`)
- Lock dynamic numbers with `tabular-nums`, stack Submit button states in `grid-area: 1 / 1` with a `>= 400ms` loading guard, and restrict animations to compositor `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`.

### 5.4 Data & Canvas Discipline (`data-canvas-discipline`)
- Keep table sort/filter/search at `0ms`, animate charts strictly from baselines or path lengths (`<= 380ms`), and signal DnD slots with crisp `2px` drop lines and `16vh`-anchored `⌘K` palettes.

### 5.5 Reduced-Motion & 3D Isolation (`reduced-motion-isolation`)
- Contain 3D perspective (`<= ±10deg`) and Liquid Glass strictly to Showcase Hero cards, flattening transforms to `none` and collapsing motion transitions to `1ms` when `prefers-reduced-motion: reduce` is active.

## 6. Do NOT Animate

- **Using `transition: all` or animating CSS `width`, `height`, `top`, `left`, `margin`, or `padding`**.
- **Starting Popovers/Tooltips/Dialogs from `scale(0)`** or forgetting `@media (hover: hover)` around `:hover`.
- **Adding latency to keystrokes, dense table sorting/filtering, tab panel bodies, or mobile bottom tab switches** (`0ms` mandatory).
- **Calling `setData` / React `setState` inside high-frequency `touchmove` / `pointermove` handlers** or omitting `pointercancel` cleanup.
- **Putting 3D rotations, continuous pulse loops, or scroll hijacking inside productive forms, tables, or long lists**.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse spatial movement (`translate`, `scale`, 3D tilt, error shake) to `none` and transitions to `1ms` opacity crossfades while keeping functional state visibility, `:focus-visible`, and `grid-template-rows` disclosures accessible.
  - `decorative`: Off completely (no stagger waves, floating blurs, or specular sweeps).
  - `material`: Freeze translucent headers, dropdowns, and Liquid Glass surfaces to legible static layers.
- **Mobile Autofill & iOS Focus Pitfall**: Assign unique `id`, `name`, and `aria-label` to every `<input>`/`<select>`, and keep mobile input font size `>= 16px` to stop WebKit auto-zoom.
- **Focus Trap / `inert` Pitfall**: Toggle native `inert` on every collapsed accordion/tray step and on obscured backgrounds behind modals or ActionSheets, restoring `document.activeElement` unconditionally on `Escape`.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Browser CSS cannot invoke native hardware CoreHaptics or Android `VibrationEffect`; pair visual `75ms` touch detents cleanly when wrapping in Capacitor, React Native, or Mini Program APIs.
- True View Transitions across MPA documents depend on browser `@view-transition` support and degrade gracefully to clean `0ms` swaps elsewhere.

### Verification Gate
- [ ] All routine UI transitions stay `<= 380ms` (`max <= 450ms`), zero `transition: all`, zero layout transitions, and zero `scale(0)`.
- [ ] Every interactive form control, table metric, canvas handle, and mobile bottom bar obeys Section 3 (Web/Mobile parity) and Section 4 (Component Matrix).
- [ ] Under `prefers-reduced-motion: reduce`, spatial travel and 3D perspective flatten cleanly while states remain legible.
- [ ] Run automated static audit across Web/React/Vue/Taro/MiniProgram files before shipping:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
