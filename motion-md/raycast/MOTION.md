---
version: "1.1"
id: raycast
name: Raycast
category: Developer Tools & Launchers
scenarios:
  - saas-dashboard
tagline: Sub-160ms command HUD velocity — instant keyboard focus, crisp directional panel push, and zero frame latency for power users.
tagline_zh: 亚 160ms 启动器级极速手感 — 0ms 键盘聚焦、利落层级推入与专为效率狂人打磨的零滞后反馈。
primitives_zh:
  - "亚 160ms 命令 HUD 与顶部 16vh 锚定（command-palette）：前缀优先 0ms 过滤结果，↑↓ 键选中状态零动画直接跳焦"
  - "右下角 ⌘K 触发角贴点菜单（anchor-popover）：从 scale(0.97) translateY(6px) 150ms 利落弹出，Esc 无条件还原焦点"
  - "底部状态条紧凑 HUD 轻提示（toast-stack）：在底部状态栏轻量替换 150ms 确认文本（已复制/已执行），绝不遮挡搜索结果"
do_not_zh:
  - "↑↓ 方向键切换选中行时做滑动高亮动画 — 必须 0ms 瞬时响应连按"
  - "静止不动的鼠标指针意外触发 hover 抢走键盘当前高亮（需 pointermove 门槛）"
  - "任何 >240ms 的慢速弹层或弹性 Q 弹过冲 — 在启动器场景会显得卡顿发黏"
personality: launcher-velocity
tone: restrained
platforms:
  - desktop
  - web
pairs_with_design_md: https://getdesign.md/raycast/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#ff6363"
tempo:
  press: 65ms
  micro: 110ms
  enter: 150ms
  panel: 200ms
  max: 240ms
easing:
  enter: cubic-bezier(0.16, 1, 0.3, 1)
  move: cubic-bezier(0.22, 1, 0.36, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.985
  popover_enter: 0.98
  modal_enter: 0.97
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
  data_feedback: instant-rows
  gesture: none
budget:
  max_specs: 5
  specs:
    - command-palette
    - anchor-popover
    - toast-stack
    - tabs-direction
    - tooltip-group
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Raycast launcher & web documentation observations (sub-160ms HUD invocation, instant keyboard list traversal, bottom action popovers).
---

# Raycast — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Raycast. Not affiliated with or endorsed by Raycast Technologies Ltd.

## 1. Motion Philosophy

Raycast is the fastest end of the UI motion spectrum: **an instrument built for hands that never leave the keyboard**. Opening the command HUD (`150ms`), pulling up the `⌘K` Action Panel from the bottom-right footer (`150ms`), or showing a quick HUD confirmation toast happens so crisply that the interface feels wired directly into your nervous system.

Note that `awesome-design-md`'s Raycast `DESIGN.md` explicitly notes hover states and in-product command-palette interactions under `Known Gaps`. This `MOTION.md` fills those exact keyboard-first motion contracts cleanly.

This file governs **time, physics, interaction states, and restraint only**. Inherit dark obsidian glass, coral red accents, and monospace shortcut pills untouched from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Keycap / button press | `65ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Shortcut hint / row hover tint | `110ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `opacity`, `background-color`, `color` |
| HUD / `⌘K` action popover enter | `150ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`scale(0.97) translateY(-4px)` -> `1`), `opacity` |
| Sub-view push / footer toast | `200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity` |
| Dismiss / close | `100ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

- **Hard ceiling `240ms`**: Anything slower than `240ms` feels broken in a launcher workflow.
- **Compositor-only**: Animate `transform` and `opacity` only; zero `transition: all` and zero layout transitions.

## 3. Interaction State Matrix

- **Keyboard Focus & Selection**: Highlight active command row instantaneously (`0ms` index switch) with high-contrast surface fill; keep focus visible at all times and restore exact trigger focus on `Escape`.
- **Hover**: Guard pointer `:hover` inside `@media (hover: hover)` and prevent stationary mouse cursors from fighting active keyboard arrow navigation (`pointermove` threshold before mouse steals highlight).
- **Active / Press**: Tight `scale(0.98)` (`65ms`) on footer buttons and extension cards; zero scale on command list rows.
- **Async Extension Loading**: Display a razor-thin top progress shimmer inside the HUD header bar while fetching remote extensions (`>= 400ms` min display once shown) without blocking typing or `Escape`.
- **Break-UI Resilience**: Long extension titles, subtitle paths, and keycap hints MUST enforce `min-w-0` + `truncate` so right-aligned shortcut badges never wrap or collide.

## 4. Signature Motion Primitives

### 4.1 Ultra-Fast Command HUD (`command-palette`)
- Pin top anchor at `min(16vh, 110px)` so filtering down to 1 item never shifts the search input vertically.
- Enter from `scale(0.97) translateY(-6px)` + `opacity: 0` in `150ms cubic-bezier(0.16, 1, 0.3, 1)`; dismiss in `100ms`.
- Prefix-first filtering updates list results at `0ms`; `ArrowUp`/`ArrowDown` wrap cleanly via modular index math and restore saved focus on close.

### 4.2 Bottom-Right `⌘K` Action Popover (`anchor-popover`)
- Anchor `transform-origin: bottom right` right above the Actions footer button, entering from `scale(0.97) translateY(6px)` in `150ms`.

### 4.3 Compact Footer HUD Toast (`toast-stack`)
- Replace the footer status strip briefly (`150ms` fade + `4px` rise) with crisp confirmation (`Copied to Clipboard`, `Extension Installed`) without spawning tall floating banners over results.

### 4.4 Directional Sub-View Shift (`tabs-direction`)
- When drilling into a detail pane or switching tabs, apply a subtle `10px` horizontal directional offset (`180ms`) matching forward/back mental model.

### 4.5 Warm-Up Keycap Tooltip (`tooltip-group`)
- `400ms` first hover delay with `300ms` instant sibling switch window on compact icon bars.

## 5. Do NOT Animate

- **Arrow-key selection highlight chasing down the list** — MUST snap at `0ms` so holding `ArrowDown` stays razor-responsive.
- **Live query filtering or extension search list reflow** — `0ms` instant updates only.
- **Elastic spring bounce or slow `> 240ms` modal reveals** — breaks launcher velocity.
- **Mouse pointer overriding keyboard selection without movement** — only transfer highlight to pointer on intentional `pointermove`.

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse `scale(0.97)` and directional shifts to `1ms` crisp opacity reveals while keeping full `⌘K` shortcuts and focus restoration.
  - `decorative`: Disable marketing stripe/glow animations completely.
  - `material`: Freeze dark HUD backdrop blur statically.
- **Keyboard-vs-Mouse Collision Pitfall**: When scrolling filtered items with arrow keys, if the mouse cursor rests over the list, firing `mouseenter` on scroll steals selection back to the pointer. Gate pointer selection behind real pointer movement.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Raycast's native macOS AppKit/Swift launcher uses system vibrancy materials (`NSVisualEffectView`) and native window shadows outside browser CSS; this spec defines the exact web/Electron HUD motion contract.
- Marketing site hero stripe animations are intentionally excluded from this productivity HUD spec.

### Verification Gate
- [ ] All routine transitions stay `<= 240ms`, command filtering and arrow navigation operate at `0ms`, and `Escape` restores exact prior focus.
- [ ] `:hover` stays inside `@media (hover: hover)` and `prefers-reduced-motion: reduce` removes all spatial displacement.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
