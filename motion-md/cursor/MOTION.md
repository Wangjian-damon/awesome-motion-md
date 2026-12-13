---
version: "1.1"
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

## 3. Interaction State Matrix

- **Hover**: Wrap inline Accept/Reject chunk button highlights strictly inside `@media (hover: hover)` (`100ms`).
- **Active / Press**: `scale(0.985)` (`60ms`) on compact toolbar pills; instant state-chip replace (`flat-replace`).
- **Focus (`:focus-visible`)**: Sharp `1.5px` blue selection border on Composer input and diff actions; restore editor caret focus immediately after inline edit dismiss (`Escape`).
- **Async Generating (`Generating…`)**: Quiet razor progress stripe (`>= 400ms` anti-flash guard once shown) while keeping `⌘Backspace` Stop/Reject instantaneously actionable.
- **Break-UI Resilience**: Long workspace paths, branch labels, and `@file.tsx` badges MUST enforce `min-w-0` + `truncate`; line/hunk numbers enforce `tabular-nums`.

## 4. Signature Motion Primitives

### 4.1 Semantic Diff Flash (`state-button`)
- When a code hunk is accepted (`⌘Y`) or rejected (`⌘N`), flash a crisp `190ms` background tint along the settled block without shaking or bouncing lines vertically, and swap hunk controls cleanly in place (`flat-replace`).

### 4.2 Instant `@` Context & Slash Popover (`anchor-popover`)
- Anchor `@Files` / `@Docs` dropdowns at the caret (`140ms`, `scale(0.98)`), filtering prefix matches at `0ms` as the developer types.

### 4.3 Top-Anchored Composer Bar (`command-palette`)
- Pin inline `⌘K` edit bar without shifting scroll context; restore editor cursor position seamlessly on close.

### 4.4 Multi-File Patch Accordion (`accordion`)
- Collapse/expand modified file diffs cleanly via `grid-template-rows: 0fr -> 1fr` (`180ms`) + `inert` so keyboard focus skips folded patches.

## 5. Do NOT Animate

- **Tab ghost-text fade-ins that delay visibility** — suggestions must appear crisp immediately (`0ms`).
- **Shaking editor panes or error highlights** — flashes border calmly (`border-flash`), never shakes code lines.
- **Animated cursor carets in custom inputs** — keep coding inputs instant and crisp.
- **Row shuffling in `@file` autocomplete** — filter and reorder at `0ms`.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse popover scales and accordion glides to `1ms` crisp opacity cues while keeping semantic diff green/red indicators crisp.
  - `decorative`: Off completely.
  - `material`: Freeze translucent command overlays statically.
- **Scroll-Anchor Pitfall**: Streaming code into an upper hunk while reading lower lines must never scroll-hijack the active editor viewport.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Cursor's underlying VS Code Electron text buffer and Monaco decoration layer run custom Canvas/DOM layout hooks outside standard website CSS; this contract governs AI IDE panels, web playgrounds, and diff review components.

### Verification Gate
- [ ] All routine UI transitions stay `<= 240ms`, autocomplete filtering runs at `0ms`, and zero code-row jitter occurs.
- [ ] Esc reliably restores caret/trigger focus and `prefers-reduced-motion: reduce` strips displacement cleanly.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
