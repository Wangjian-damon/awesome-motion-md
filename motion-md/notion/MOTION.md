---
version: "1.1"
id: notion
name: Notion
category: Workspace & Collaborative Docs
scenarios:
  - saas-dashboard
  - creative-canvas
tagline: Quiet editorial workspace calm — 150–200ms stealth block controls, crisp toggle disclosures, and zero distraction while writing.
tagline_zh: 安静克制的文档协作空间 — 150–200ms 轻柔浮现块控件、利落折叠大纲与零打扰写作体验。
primitives_zh:
  - "折叠大纲与标注展开（accordion）：三角标 160ms 旋转 0deg→90deg，通过 grid-template-rows 0fr→1fr 无重排展开并附加 inert"
  - "零缩放墨水溶解弹层（anchor-popover）：从 translateY(-3px) + filter: blur(4px)→0 在 200ms 安静溶现，绝不弹跳缩放"
  - "无声块控件与 2px 拖拽线（drag-reorder）：块悬停/聚焦在 150ms 静默浮现 +/⋮⋮，拖拽放置提示线 0ms 瞬贴插槽"
do_not_zh:
  - "打字、光标移动或 Markdown 实时转换 — 必须保持 0ms 零延迟"
  - "左侧大纲切换文档页面 — 必须 0ms 瞬切画布"
  - "弹性过冲、报错摇晃按钮或装饰性渐变光斑 — 严格维持纸墨阅读专注感"
personality: quiet-workspace
tone: restrained
platforms:
  - web
  - desktop
  - ios
pairs_with_design_md: https://getdesign.md/notion/design-md
inherits: ./DESIGN.md
surface_polarity: light
accent_hint: "#5645d4"
tempo:
  press: 75ms
  micro: 150ms
  enter: 200ms
  panel: 240ms
  max: 300ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.65, 0, 0.35, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985
  popover_enter: 1.0
  modal_enter: 0.97
mechanics:
  press: tonal-highlight
  popover: ink-dissolve
  state_button: flat-replace
  error: calm-fade
  toast: compact-bottom
  accordion: crisp-snap
macro:
  page_transition: instant-swap
  scroll: none
  data_feedback: instant-rows
  gesture: drag-reorder
budget:
  max_specs: 5
  specs:
    - accordion
    - anchor-popover
    - drag-reorder
    - tooltip-group
    - toast-stack
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Notion web & workspace observations plus filling the explicit animation/timing Known Gap noted in Notion DESIGN.md.
---

# Notion — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Notion. Not affiliated with or endorsed by Notion Labs, Inc.

## 1. Motion Philosophy

A writing and knowledge workspace succeeds when **the interface disappears until you reach for it**. Notion's motion language is intentionally understated (`150–200ms`): drag handles (`⋮⋮`) and `+` block triggers fade in quietly on hover, toggle blocks unfold crisply without jumping prose, and `/` slash command menus pop directly beside your caret with zero flourish.

`awesome-design-md`'s Notion `DESIGN.md` explicitly calls out under `Known Gaps`: *"Animation/transition timings not extracted; recommend 150–200ms ease."* This `MOTION.md` turns that single line into a complete, tested interaction contract.

This file governs **time, physics, interaction states, and restraint only**. Inherit paper-white surfaces, warm charcoal text, and Notion typography untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Toolbar / icon press | `75ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`), `background-color` |
| Stealth block handle reveal / hover tint | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `background-color` |
| Slash menu / toggle accordion / peek popover | `200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity`, `filter` (`blur(4px -> 0)` ink dissolve on popovers, `scale: 1`), `transform` (`translateY`), `grid-template-rows` |
| Side peek / sidebar collapse | `240ms` | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity` |
| Exit / dismiss | `130ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Compositor-only**: Animate `transform`, `opacity`, and `grid-template-rows` for toggle blocks; never use `transition: all` or animate block `height` / `margin`.
- **Zero visual noise**: Keep curves strictly critically damped with zero bounce.

## 3. Interaction State Matrix

- **Stealth Hover (`@media (hover: hover)`)**: Fade marginalia controls (`+`, drag handle, comment icon) cleanly `0 -> 1` in `150ms` on row hover or keyboard `:focus-within`; on touch screens keep essential actions discoverable without relying on hover.
- **Active / Press**: Gentle tonal surface press (`75ms`) on sidebar items and toolbar icons; `scale(0.98)` strictly on primary CTA buttons.
- **Focus (`:focus-visible`)**: Clean blue/brand focus outline on toggles, database view tabs, and dialog controls; never steal caret focus unintentionally.
- **Async Sync & AI Actions**: Quiet inline status badge (`Saving… -> Saved`) without modal interruptions; hold explicit button spinners `>= 400ms` with `aria-disabled="true"`.
- **Break-UI Resilience**: Long page titles, breadcrumbs, and database select tags MUST combine `min-w-0` + `truncate`; database numeric columns MUST enforce `tabular-nums`.

## 4. Signature Motion Primitives

### 4.1 Toggle List & Callout Disclosure (`accordion`)
- Rotate triangle indicator `0deg -> 90deg` (`160ms ease-out`) and expand nested blocks via `grid-template-rows: 0fr -> 1fr` (`200ms`) with `inert` applied when collapsed.

### 4.2 Ink-Dissolve Caret & Slash Popover (`anchor-popover`)
- Open `/` command menus and action dropdowns using Notion's **zero-scale editorial ink dissolve** (`opacity: 0 -> 1`, `translateY(-3px) -> 0`, `filter: blur(4px -> 0)` over `180–200ms`, `scale: 1`) anchored to the trigger or caret, flipping upward cleanly near the viewport bottom without playful bounce.

### 4.3 Tactile Block Drag & Drop Indicator (`drag-reorder`)
- Lift dragged block preview slightly (`opacity: 0.85`, subtle elevation) while rendering an instant `2px` crisp drop-line guide between sibling blocks (`0ms` snap to insertion slot) so placement feels effortless and exact.

### 4.4 Warm-Up Toolbar Tooltip Group (`tooltip-group`)
- `400ms` initial hover delay on dense formatting icons; once active, `300ms` warm-up window switches adjacent tooltips at `0ms`.

### 4.5 Quiet Undo Toast (`toast-stack`)
- Compact bottom-center confirmation (`Moved to Trash · Undo`) fading up `8px` in `180ms`, staying out of the typing zone.

## 5. Do NOT Animate

- **Typing, caret movement, or markdown auto-formatting** — MUST stay `0ms` zero-latency.
- **Switching pages in the left sidebar** — swap document canvas at `0ms` so navigating a wiki feels instant.
- **Database table sorting, filtering, or checkbox toggles** — update immediately (`0ms`).
- **Bouncy spring overshoots or decorative gradients** — breaks the quiet paper-and-ink focus of a writing tool.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse toggle expands, side-peek slides, and popover scales to `1ms` opacity updates while keeping triangle rotation state and `inert` focus isolation intact.
  - `decorative`: Off completely.
  - `material`: Freeze floating top bars statically.
- **Keyboard Marginalia Pitfall**: Controls hidden with `opacity: 0` on hover MUST also become visible on `:focus-within` so keyboard users can reach block menus.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Notion's multiplayer presence cursors and collaborative CRDT conflict merges are real-time sync behaviors outside CSS motion tokens.
- Exact internal desktop/web durations are harmonized into the `150–240ms` quiet workspace band.

### Verification Gate
- [ ] Routine transitions stay `<= 300ms`, zero `transition: all`, and typing/page-switching stay `0ms`.
- [ ] Toggle disclosures use `grid-template-rows` + `inert`, `:hover` stays inside `@media (hover: hover)`, and `prefers-reduced-motion: reduce` removes travel cleanly.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
