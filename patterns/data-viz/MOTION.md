---
version: "2.0"
kind: pattern
id: data-viz
name: Data Viz & Charts
name_zh: 数据可视化与图表
tagline: Baseline-anchored chart growth, stroke-dashoffset path drawing, tabular-nums continuity, and zero-reflow live metric pulses.
tagline_zh: 底线锚定的柱状生长、路径描边绘制、等宽数字连续滚动，以及零重排实时行情脉冲。
tier: core
tone: restrained
platforms:
  - web
  - desktop
  - ios
  - android
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#10b981"
related_brands:
  - stripe
  - vercel
  - lark
  - perplexity
tempo:
  press: 70ms
  micro: 140ms
  enter: 240ms
  panel: 360ms
  max: 420ms
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.22, 1, 0.36, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
native_mapping:
  ios: "Swift Charts animated .interpolationMethod / strokeEnd (<=380ms) + .numericText() tabular transitions"
  android: "Compose Canvas drawPath / animateFloatAsState(<=360ms) + monospace tabular Style"
  miniprogram: "Canvas 2D / ECharts compositor scaleY bars + 0ms sort/filter + crisp color tint updates"
budget:
  max_specs: 5
  specs:
    - bar-grow
    - sparkline-draw
    - progress-ring
    - cell-flash
    - number-flow
primitives_zh:
  - "底线生长柱图（bar-grow）：transform-origin 锚定 bottom center，仅动 scaleY(0.02→1)，相邻柱体交错 <=35ms（禁止直接过渡 height 触发重排）"
  - "路径描边折线（sparkline-draw）：SVG path 驱动 stroke-dashoffset 在 <=420ms 内顺畅绘出，切换季度/维度时直接丝滑插值过渡"
  - "环形进度指标（progress-ring）：圆弧 stroke-dashoffset 搭配圆心 tabular-nums 百分比同步到位，零旋转晕眩"
  - "实时数据微闪（cell-flash）：行情或协同数值变动后触发 240–360ms 语义底色微闪（涨绿/跌红），列宽与小数点纹丝不动"
  - "等宽数字滚轮（number-flow）：仅变化数位独立垂直滚动 240ms，配合 font-variant-numeric: tabular-nums 杜绝表格列宽抖动"
do_not_zh:
  - "表格排序、搜索过滤与跨维度切 tab — 行顺序必须 0ms 瞬时落定，严禁整表 FLIP 洗牌重排"
  - "静态 KPI 卡片或图表的无限循环呼吸动画 — 数据区必须绝对冷静以保障可读性"
  - "柱状图与环图 Hover 十字准线/提示浮层延迟 — 指针跟随必须 0ms 贴手响应，不带拖泥带水延迟"
  - "使用 height / width / top 驱动柱状图或折线容器增长 — 必须全部走合成层 scaleY 与 SVG 描边属性"
reduced_motion:
  core: instant
  decorative: off
  material: freeze
analysis_basis: Analytical telemetry conventions synthesized from Stripe Dashboard, Vercel Analytics, Lark Bitable, and modern SVG compositor chart engineering.
---

# Data Viz & Charts — MOTION.md

> Functional domain pattern for charts, KPI rings, live tickers, and analytical tables. Preserve existing palette, typography, and grid tokens from `./DESIGN.md`.

## 1. Motion Philosophy

Data visualization exists for **fast comprehension, comparison accuracy, and trust**. Every frame of animation in charts and telemetry must encode data change—never compete with reading numbers. Entrances reveal hierarchy once (from bottom baseline upward or left-to-right along the time axis), while live updates use restrained semantic tints so column alignment never shifts by a single pixel.

Always inherit colors, hairlines, dark/light polarity, and font scales from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Series filter tap / detent | `70ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`), `opacity` |
| Crosshair / tooltip follow | `0–140ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform`, `opacity` |
| Bar / sparkline data transition | `240–360ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`scaleY`), `stroke-dashoffset` |
| Live cell semantic flash | `320ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `background-color`, `opacity` |
| Chart mount path reveal ceiling | `<= 420ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `stroke-dashoffset`, `transform`, `opacity` |

- **Compositor-only discipline**: Never transition bar `height`, `width`, or flex sizes. Scale bars from the baseline (`transform-origin: center bottom; transform: scaleY(var(--value))`).
- **Tabular invariance**: Lock all metric cells, axes, and KPI readouts with `font-variant-numeric: tabular-nums` so numbers can roll without jiggling decimals or units.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlay / Container Strategy | Touch & Safe Area Guardrails | Runtime & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** | Strict `@media (hover: hover)`; keyboard focus parity | Corner-anchored overlays / instant tables | Precision mouse & keyboard shortcut flow | Passive scroll + compositor transforms `<=420ms` |
| **Mobile Web / H5** | Zero sticky `:hover`; clean `:active` tap highlight | Bottom ActionSheet for multi-select drawers | `>=44×44px` hit targets + `env(safe-area-inset-bottom)` | Bind BOTH `pointerup` & `pointercancel` cleanly |
| **Native (`ios` / `android`)** | Spring velocity handoff & hardware haptics | Platform native sheets & shared transitions | Velocity-projected detents & edge-back swipe | Swift Charts animated .interpolationMethod / strokeEnd (<=380ms) + .numericText() tabular transitions; Compose Canvas drawPath / animateFloatAsState(<=360ms) + monospace tabular Style |
| **Mini Program** | `.hover-class` active tap only | Fixed bottom drawer + mask `catchtouchmove` | Mandatory `env(safe-area-inset-bottom)` clearance | **Canvas 2D / ECharts compositor scaleY bars + 0ms sort/filter + crisp color tint updates** |

- **Hover / Focus Crosshair**: Wrap bar/point hover highlights inside `@media (hover: hover)` and mirror full value inspection via keyboard focus (`:focus-visible`). Crosshair snap stays `<= 40ms` so scrubbing feels instant.
- **Active / Dataset Switch**: Switching timeframes (`7D`, `Q1 -> Q2 -> Q3`) morphs existing series geometry directly over `240–320ms` rather than wiping to empty and re-mounting from zero.
- **Async Loading**: Replace full-chart spinners with calm static skeletons or opacity dimming (`0.55`) while keeping axes and previous baselines anchored.
- **Error / Empty States**: Render clear zero-line baselines and inline retry prompts (`0ms` layout jump). Never wobble data tables on fetch failures.
- **Break-UI Resilience**: Chart titles, legend labels, and metric names inside flex/grid cards MUST pair `min-w-0` with `truncate` alongside generous clickable series pills (`>= 36px` desktop / `44px` touch).

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Physics & Spec | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Data | Bar Chart (Vertical/Horizontal) | Mount / Dataset Switch | `transform: scaleY()` from bottom baseline (`<=35ms` stagger) | `320ms` `enter` | Never animate CSS `height`; preserve zero-value hairline |
| Data | Sparkline / Area Trendline | Mount / Period Toggle | SVG `stroke-dashoffset` sweep along `pathLength` | `380ms–420ms` `enter` | Pad top/right `viewBox` by `>=6px` to prevent stroke clip |
| Data | KPI Progress Ring / Gauge | Metric Update | Circular arc `stroke-dashoffset` + `tabular-nums` center readout | `360ms` `move` | Avoid continuous idle spinner loops on resting KPIs |
| Data | Pie / Donut / Stacked Segment | Hover / Legend Isolate | Active slice lifts subtly (`scale 1.03`); non-hovered series dim to `opacity: 0.35` (`160ms`) | `160ms` `enter` | Mirror hover isolation cleanly on keyboard focus (`:focus-visible`) |
| Data | Multi-Series Toggle & Axis Rescale | Legend Click / Range Switch | Morph remaining series smoothly (`260–320ms`) while grid axes fade-swap without full teardown | `280–320ms` | Never flash blank empty canvas between timeframe toggles |
| Data | Scatter / Bubble Zoom & Pan | Drag Pan / Wheel Zoom / Reset | `0ms` direct `1:1` pan tracking; double-click/Reset button eases back in `240ms` | `0ms` pan / `240ms` | Keep axis labels locked at `tabular-nums`; expose keyboard zoom buttons |
| Data | Live Ticker / Table Cell | Realtime Value Delta | Single-digit vertical roll + `320ms` green/crimson tint flash | `240ms–320ms` | Strict `font-variant-numeric: tabular-nums` so decimals stay locked |
| Data | Dense Data Table Sort / Filter | Column Click / Search | **`0ms` instant row settle** (zero FLIP row shuffling) | `0ms` | Keeps comparison accuracy unbroken during rapid sorting |
| Data | Expandable Table Detail Row | Row Caret Toggle | Caret rotates `90deg` (`140ms`); nested detail tray expands via `grid-template-rows: 0fr -> 1fr` | `200ms` `enter` | Toggle `inert` on collapsed sub-row; never animate table cell `height` |
| Data | Table Column Resize & Sticky Shadow | Drag Divider / Horizontal Scroll | `0ms` `1px` vertical resize guide line; sticky column drop shadow fades in past `scrollLeft > 0` (`140ms`) | `0ms` / `140ms` | Avoid reflowing all rows per pixel when dragging wide datasets |
| Data | Bulk Selection Floating Action Bar | `selectedCount >= 1` | Bottom safe-area action bar rises `translateY(16px)->0` (`200ms`) with `tabular-nums` count | `200ms` `enter` | Pad with `env(safe-area-inset-bottom)`; `Esc` clears selection cleanly |
| Data | Crosshair & Chart Tooltip | Pointer Move / Keyboard Focus | `0ms–40ms` instant snap along chart axes | `<=40ms` | Hover rules scoped inside `@media (hover: hover)`; accessible on focus |
| Data | Chart / Table Skeleton Settle | Async Fetch -> Loaded | Static/soft opacity skeleton (`CLS = 0`) crossfades into real data in `<=180ms` | `<=180ms` | Reserve exact chart height & table row cadence before fetch resolves |

## 5. Signature Motion Primitives

### 5.1 Baseline-Anchored Bar Growth (`bar-grow`)
- Anchor bars at `transform-origin: center bottom` and drive elevation exclusively with `transform: scaleY(var(--bar-ratio))` over `320ms cubic-bezier(0.16, 1, 0.3, 1)` — never animating CSS `height`.
- Cap stagger across adjacent bars at `<= 35ms` per bar (total stagger span `<= 180ms`) and remove stagger delays immediately on subsequent hover interactions.

### 5.2 Sparkline & Area Path Draw (`sparkline-draw`)
- Animate SVG trendlines via `stroke-dasharray` + `stroke-dashoffset` over `420ms cubic-bezier(0.16, 1, 0.3, 1)` on initial reveal, fading companion area fills in cleanly over `240ms`.
- When switching datasets, interpolate point coordinates or path segments smoothly without tearing down the axes.

### 5.3 KPI Progress Ring (`progress-ring`)
- Sweep circular gauge arcs using `stroke-dashoffset` over `360ms cubic-bezier(0.22, 1, 0.36, 1)` while ticking the centered `tabular-nums` metric in lockstep.
- Keep ring stroke caps rounded (`stroke-linecap="round"`) and static once settled.

### 5.4 Semantic Live Cell Flash (`cell-flash`)
- Highlight live ticker or collaborative table updates with a restrained `320ms` semantic tint wash (`emerald` positive / `crimson` negative tint fading to transparent) while keeping row height and cell width fixed.
- Separate tick cadence (`>= 500ms` or user-driven updates) from ambient visual noise so numbers stay legible.

### 5.5 Tabular Number Flow (`number-flow`)
- Roll only changed digits vertically inside fixed-width cells (`240ms cubic-bezier(0.22, 1, 0.36, 1)`) while currency symbols, decimals, and trailing units stay locked in place.

## 6. Do NOT Animate

- **Table sorting, filtering, or pagination** — rows MUST snap into their updated order at `0ms`; multi-row FLIP shuffling disorients analysts comparing adjacent values.
- **Continuous idle pulsing or bobbing on settled charts** — telemetry surfaces remain completely still until real data or user input arrives.
- **Hover tooltip trailing latency** — data inspection tooltips MUST track the pointer or focused bar without >60ms spring lag or `scale(0)` zooms.
- **CSS `height` / `width` layout transitions on bars or sparkline wrappers** — strictly forbidden due to frame drops across dashboards.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Render bars (`scaleY(var(--v))`), sparklines (`stroke-dashoffset: 0`), progress rings, and final numbers immediately (`1ms`), preserving semantic `cell-flash` color indicators and full hover/focus tooltips.
  - `decorative`: Disable stagger waves and digit slide rolls completely.
  - `material`: Freeze any translucent chart tooltips to solid high-contrast surfaces.
- **Canvas / SVG Clipping Pitfall**: Leave `4–8px` internal SVG viewBox padding above `100%` data peaks so rounded caps and peak nodes are never clipped against the frame border.
- **Zero-Data Collapse Pitfall**: Enforce a minimum `scaleY(0.02)` visible hairline for non-zero series slots rather than disappearing cleanly so empty categories remain inspectable.

## 8. Known Gaps & Verification Gate

### Known Gaps
- WebGL / Canvas heatmaps with >10,000 points require GPU instanced buffers rather than DOM SVG nodes; keep the same duration ceiling (`<= 420ms`) and instant sort rules.

### Verification Gate
- [ ] Zero CSS `transition: all` or `transition: height` on chart bars, gauges, or tables.
- [ ] All numeric KPIs, axis ticks, and live cells declare `font-variant-numeric: tabular-nums`.
- [ ] Toggling datasets (`Q1 -> Q2 -> Q3`) never shifts card geometry or axis heights.
- [ ] Static craft audit passes cleanly:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
