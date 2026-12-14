---
version: "2.0"
kind: pattern
id: layout-transitions
name: Layout & Transitions
name_zh: 页面转场与空间布局
tagline: Background Peek depth scaling, grid-template-rows fluid-height trays, directional tab pills, and top-anchored command palettes.
tagline_zh: 背景景深缩退（Peek 视窗）、grid-template-rows 流体高度托盘、方向感 Tab 滑块与顶部 16vh 锚定指令面板。
tier: core
tone: balanced
platforms:
  - web
  - desktop
  - ios
  - android
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#0ea5e9"
related_brands:
  - family
  - arc
  - things
  - xiaohongshu
  - notion
tempo:
  press: 80ms
  micro: 150ms
  enter: 240ms
  panel: 340ms
  max: 400ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.32, 0.72, 0, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
native_mapping:
  ios: "SwiftUI MatchedGeometryEffect + NavigationStack push + Fluid sheet detents"
  android: "Compose AnimatedContent + SharedTransitionLayout + Predictive back scale"
  miniprogram: "WXSS grid-template-rows fluid trays + 2px DnD drop lines + Skyline shared hero"
budget:
  max_specs: 5
  specs:
    - peek-depth-scale
    - fluid-height-tray
    - sliding-tab-pill
    - command-palette-anchor
    - shared-card-expand
primitives_zh:
  - "景深缩退视窗（peek-depth-scale）：Peek/弹窗弹出时底层父画布退至 scale(0.95) 配合圆角微收与原生 inert 聚焦隔离，关闭无条件恢复触发焦点"
  - "真实流体高度托盘（fluid-height-tray）：多步确认与明细展开严格经由 CSS grid-template-rows (0fr→1fr) 在 320ms 内丝滑撑高/回缩，绝不动画 height"
  - "方向感 Tab 药丸（sliding-tab-pill）：仅激活背景药丸以 200ms 沿 translateX 滑向目标标签，下方正文内容保持 0ms 瞬切零拖影"
  - "顶部锚定指令面板（command-palette-anchor）：padding-top: min(16vh, 120px) 顶部锚定，搜词过滤减行时输入框位置纹丝不动"
  - "卡片连续展开（shared-card-expand）：列表项展开或进入详情时维持视觉锚点连续，首帧就以自然高度呈现而非从 0px 撑开"
do_not_zh:
  - "过渡 CSS height / max-height 属性实现面板与抽屉伸缩 — 会引起严重布局重排掉帧"
  - "导航栏/工作区 Tab 切换把整块正文文字做 300ms+ 交叉淡入延迟 — 正文切换必须 0ms 跟手"
  - "模态层开启期间未对底层页面加 inert — 键盘 Tab 会漏进半暗化的背景按钮"
  - "居中垂直定位指令面板（top: 50%） — 筛选列表缩减时搜索框会剧烈上下跳动"
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Structural spatial choreography across Family App tray transitions, Arc Peek modals, Things 3 inline unfolds, and Linear Command Palette.
---

# Layout & Transitions — MOTION.md

> Functional domain pattern for modals, drawers, multi-step trays, tabs, command palettes, and shared spatial transitions. Preserve surface hierarchy and border tokens from `./DESIGN.md`.

## 1. Motion Philosophy

Spatial layout transitions explain **depth and continuity without breaking speed**. When an overlay opens, pushing the parent surface back subtly (`scale(0.95)`) teaches layering without blur overload; when a multi-step flow changes size, CSS Grid tracks smoothly absorb new rows; and when switching dense workspace tabs, the indicator pill glides cleanly while the content swaps at `0ms` so workflows never lag.

All surface colors, shadows, borders, and typography inherit directly from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Tab indicator pill glide | `180–220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`translateX`) |
| Tab panel body swap | `0ms` | instant | none |
| Fluid tray height morph | `280–340ms` | `cubic-bezier(0.32, 0.72, 0, 1)` | `grid-template-rows`, `opacity` |
| Peek overlay + backdrop scale | `240–320ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`scale(0.95)`), `opacity` |
| Command palette enter | `160–200ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform`, `opacity` |

- **Zero `height`/`max-height` transitions**: Morph vertical containers strictly via `grid-template-rows: 0fr -> 1fr` on dedicated track children with `overflow: hidden`.
- **Natural first paint**: Trays, drawers, and modals must render at their natural initial height without animating up from `0px` on first mount.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlay / Container Strategy | Touch & Safe Area Guardrails | Runtime & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** | Strict `@media (hover: hover)`; keyboard focus parity | Corner-anchored overlays / instant tables | Precision mouse & keyboard shortcut flow | Passive scroll + compositor transforms `<=400ms` |
| **Mobile Web / H5** | Zero sticky `:hover`; clean `:active` tap highlight | Bottom ActionSheet for multi-select drawers | `>=44×44px` hit targets + `env(safe-area-inset-bottom)` | Bind BOTH `pointerup` & `pointercancel` cleanly |
| **Native (`ios` / `android`)** | Spring velocity handoff & hardware haptics | Platform native sheets & shared transitions | Velocity-projected detents & edge-back swipe | SwiftUI MatchedGeometryEffect + NavigationStack push + Fluid sheet detents; Compose AnimatedContent + SharedTransitionLayout + Predictive back scale |
| **Mini Program** | `.hover-class` active tap only | Fixed bottom drawer + mask `catchtouchmove` | Mandatory `env(safe-area-inset-bottom)` clearance | **WXSS grid-template-rows fluid trays + 2px DnD drop lines + Skyline shared hero** |

- **Hover**: Tab items and list cards transition subtle tint (`<= 120ms`) inside `@media (hover: hover)`; never alter card layout dimensions on hover.
- **Active / Press**: List triggers compress gently (`scale(0.985)` in `80ms`) right before opening an expanded detail layer.
- **Focus (`:focus-visible`)**: Opening a modal or Peek overlay MUST save the triggering element, move focus cleanly inside, apply `inert` to obscured siblings/background, and restore exact trigger focus on `Escape`.
- **Async Loading**: Swap sub-panel contents calmly without resizing the outer shell until new step height is known.
- **Error / Empty States**: Expand inline empty or retry panels cleanly using Grid tracks without closing the active tray unexpectedly.
- **Break-UI Resilience**: Multi-line headings and card descriptions inside expandable grids require `min-w-0` + clean overflow handling so Grid collapse never forces horizontal scrollbars.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Physics & Spec | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Layout | Peek Modal / Dialog | Open / Dismiss | Overlay enters `scale(0.95)->1`; parent recedes to `scale(0.95)` | `240–320ms` | Set `inert` on scaled background; restore focus cleanly on `Esc` |
| Layout | Stacked / Nested Dialogs | Child Modal Over Parent | Parent recedes `scale(0.96) translateY(-8px)` with dimmed scrim (`220ms`); snaps back on child close | `220ms` `move` | Apply `inert` to parent modal while child is open; cap stack depth `<=2` |
| Layout | Slide-Over Inspector Drawer | Open / Close Side Panel | Desktop: slides from edge via `translateX(100%)->0` (`260ms`); Mobile: converts to Bottom Sheet | `260–300ms` | Trap focus & toggle `inert` on workspace canvas behind modal drawers |
| Layout | Collapsible Sidebar & Split Resizer | Toggle Rail / Drag Divider | Rail collapse swaps icons cleanly (`200ms`, zero text reflow wrap); divider tracks pointer `1:1` (`0ms`) | `0ms` drag / `200ms` | Keep fixed label width or `white-space: nowrap` so labels never jitter mid-collapse |
| Layout | Fluid-Height Step Tray | Step Height Change | CSS `grid-template-rows: 0fr -> 1fr` smoothly adapts tray height | `280–340ms` | Initial mount renders silently at natural height (never from `0px`) |
| Layout | Segmented Tabs | Tab Selection | Active indicator pill glides via `translateX`; **body swaps `0ms`** | `180ms` / `0ms` | Proper `role="tablist"` + `aria-selected` keyboard navigation |
| Layout | Breadcrumb / Sub-Route Drill-Down | Navigate Deeper / Back | Desktop productivity: **`0ms` instant swap**; Mobile / consumer stack: directional `translateX` push (`260ms`) | `0ms` / `260ms` | Never block click input during transition; keep breadcrumb overflow scrollable |
| Layout | Command Palette (`⌘K`) | Open / Filter Query | Anchored top `min(16vh, 120px)`; arrow navigation **`0ms`** | `160ms` / `0ms` | Search input stays rock steady vertically when matches shrink to zero |
| Layout | Filterable Grid / Masonry Reflow | Category Filter Toggle | Calm opacity settle (`180ms`) with capped `<=30ms` stagger (avoid chaotic 20-card FLIP collisions) | `180–220ms` | Keep grid column tracks stable (`CLS = 0`) and instant under reduced motion |
| Layout | Shared Media Lightbox Zoom | Thumbnail -> Fullscreen | Origin-anchored scale expansion (`280ms`) + swipe-down / `Esc` shrink-back to thumbnail | `280ms` `move` | Return focus to exact clicked thumbnail button upon dismissal |
| Canvas | Drag-and-Drop Reorder | Lift / Slot Drag / Drop | Elevated card shadow + crisp `0ms` `2px` drop-line slot marker | `0ms` / `220ms` | Keyboard Space + Arrow reorder alternative required |
| Canvas | Marquee Box & Handles | Pointer Select / Row Focus | `0ms` canvas box selection; `150ms` stealth row handles on focus | `0ms–150ms` | Unfocused document/canvas rows remain completely quiet |

## 5. Signature Motion Primitives

### 5.1 Background Peek Depth Scale (`peek-depth-scale`)
- On opening a framed preview or sheet, regress the background canvas smoothly to `transform: scale(0.95)` + subtle dimming (`280ms cubic-bezier(0.22, 1, 0.36, 1)`) while setting `inert` on the scaled background.

### 5.2 Fluid-Height Multi-Step Tray (`fluid-height-tray`)
- Stack step views inside `grid-template-rows: 0fr -> 1fr` wrappers (`320ms cubic-bezier(0.32, 0.72, 0, 1)`) toggling native `inert` on inactive steps so height adapts effortlessly between short confirmations and detailed review rows.

### 5.3 Directional Tab Indicator (`sliding-tab-pill`)
- Slide the active pill indicator via `transform: translateX(...)` over `200ms` while swapping tab body panels cleanly at `0ms` so fast tab clicking feels instant.

### 5.4 Top-Anchored Command Palette (`command-palette-anchor`)
- Pin the command modal vertically via `padding-top: min(16vh, 120px)` so filtering down to zero results never makes the search input hop down the screen.

### 5.5 Continuous Card Unfold (`shared-card-expand`)
- Preserve spatial anchor continuity when expanding inline task cards or preview thumbnails (`scale(0.96) -> 1`, never `scale(0)`).

## 6. Do NOT Animate

- **CSS `height`, `max-height`, or `margin`** during accordion, tray, or drawer transitions.
- **300ms+ fade delays on high-frequency workspace tab panels** — swap body panels immediately at `0ms`.
- **Center-vertical alignment (`justify-content: center`) on filterable Command Palettes** — causes jarring vertical bounce while typing queries.
- **Animating obscured background inputs without `inert`** — traps keyboard users inside dimmed background controls.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Disable background `scale(0.95)`, tray glides, and sliding pill travel (`1ms`), preserving instant `0fr/1fr` step switches, `inert` isolation, and focus restoration.
  - `decorative`: Off completely.
  - `material`: Freeze blurred overlay scrims to solid semi-opaque backdrops.
- **`inert` Focus Trap Pitfall**: Always clear `inert` before moving focus back to a restored background trigger on close; moving focus onto an `inert` node silently drops focus to `<body>`.

## 8. Known Gaps & Verification Gate

### Known Gaps
- True cross-route View Transitions (`document.startViewTransition`) require progressive fallback to clean `0ms` swap on browsers without View Transition support.

### Verification Gate
- [ ] Background canvas applies `inert` when Peek/Modal overlays open, and `Escape` restores exact trigger focus.
- [ ] All collapsible trays and accordions use `grid-template-rows: 0fr -> 1fr` instead of `height` transitions.
- [ ] Workspace tab bodies swap at `0ms` while only the pill indicator slides smoothly.
- [ ] Static audit passes cleanly:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
