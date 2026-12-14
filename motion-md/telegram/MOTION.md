---
version: "2.0"
id: telegram
name: Telegram
category: Messaging & 120fps Mobile Apps
scenarios:
  - mobile-app
  - media-social
tagline: 120fps messaging elasticity — upward spring bubble send launch, instant emoji reaction pop, and 1:1 swipe-to-reply.
tagline_zh: 120fps 即时通讯弹性 — 消息气泡上飞弹性落位、表情回应即时微爆与 1:1 右滑引用回复。
primitives_zh:
  - "消息气泡弹性发送轨迹（message-launch）：发出瞬间沿 translateY(14px) scale(0.92)→1 在 220ms 轻弹入列，0ms 上屏绝不卡输入框"
  - "表情 Reaction 微爆与计数滚动（heart-burst-tap）：点击表情回应 0.85→1.2→1 干脆弹出，等宽数字即时更新"
  - "1:1 跟手滑扫引用（swipe-edge）：左滑单条气泡 1:1 露引用图标，超过阈值触发轻推回弹并自动聚焦输入框"
do_not_zh:
  - "等服务器 ACK 返回才把发出消息渲染进聊天列表（必须 0ms 乐观上屏）"
  - "切换不同会话窗口加整页飞入过渡（必须 0ms 瞬切）"
  - "在高频消息滚屏上加每条消息渐入延迟动画"
personality: high-fps-messaging
tone: balanced
platforms:
  - ios
  - android
  - desktop
  - web
pairs_with_design_md: https://getdesign.md/apple/design-md
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#229ed9"
tempo:
  press: 70ms
  micro: 140ms
  enter: 220ms
  panel: 280ms
  max: 300ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.34, 1.22, 0.64, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
scale:
  press: 0.95
  popover_enter: 0.89
  modal_enter: 0.93
mechanics:
  press: squishy-spring
  popover: spring-glass
  state_button: slide-clean
  error: ios-passcode-shake
  toast: top-island-drop
  accordion: mechanical-slide
macro:
  page_transition: directional-push
  scroll: snap-paging
  data_feedback: optimistic-pop
  gesture: swipe-edge
native_mapping:
  ios: "Telegram 120fps CADisplayLink message bubble upward spring launch + frosted spring-glass menus + c=0.55"
  android: "Compose spring(dampingRatio = 0.76f) bubble insert + 1:1 swipe-to-reply row threshold"
  miniprogram: "WXSS cubic-bezier(0.34,1.24,0.64,1) bubble entry + touch-action: pan-y swipe row + safe-area composer"
budget:
  max_specs: 5
  specs:
    - swipe-action
    - heart-burst-tap
    - anchor-popover
    - toast-stack
    - snap-sheet
reduced_motion:
  core: reduce-to-fade
  decorative: off
  material: freeze
analysis_basis: Public Telegram mobile & desktop messaging UX observations (sub-300ms bubble launch, spring-glass context menus, swipe-to-reply, reaction pops).
---

# Telegram — MOTION.md

> Independent motion analysis inspired by publicly observable UX in Telegram. Not affiliated with or endorsed by Telegram Messenger Inc.

## 1. Motion Philosophy & Tempo

Telegram is the benchmark for **120fps responsive chat physics**: hitting Send immediately launches your message bubble upward from the composer (`translateY(14px) scale(0.92) -> 1` in `220ms cubic-bezier(0.34, 1.22, 0.64, 1)`) at `0ms` optimistic latency while keeping the keyboard and input unobstructed. Long-pressing a bubble opens a frosted translucent context menu (`spring-glass`) directly at the message anchor, while swiping a row horizontally latches a reply quote and snaps back smoothly.

This file governs **time, physics, interaction states, and restraint only**. Inherit Telegram Sky Blue (`#229ed9`), chat wallpaper contrast, and bubble typography untouched from `./DESIGN.md`.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `70ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.95)`) |
| Micro state (hover, switch, focus) | `140ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` (`>= 0.89`), `opacity` |
| Panel / disclosure / ceiling | `280ms` (max `300ms`) | `cubic-bezier(0.34, 1.22, 0.64, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `165ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `squishy-spring`, Popover `spring-glass` (origin-anchored `scale >= 0.89`, never `scale(0)`), State Button `slide-clean` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `ios-passcode-shake`, Toast `top-island-drop`, Accordion `mechanical-slide` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `directional-push` · Scroll `snap-paging` · Data `optimistic-pop` · Gesture `swipe-edge`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: Telegram 120fps CADisplayLink message bubble upward spring launch + frosted spring-glass menus + c=0.55
- **Android (`Compose`) & Mini Program**: Compose spring(dampingRatio = 0.76f) bubble insert + 1:1 swipe-to-reply row threshold · WXSS cubic-bezier(0.34,1.24,0.64,1) bubble entry + touch-action: pan-y swipe row + safe-area composer

## 4. Signature Feel

### 4.1 Optimistic Bubble Launch (`toast-stack`)
- Insert newly sent messages at `0ms` animating smoothly from `translate3d(0, 14px, 0) scale(0.92)` -> `1` over `220ms cubic-bezier(0.34, 1.22, 0.64, 1)` while auto-scrolling cleanly only if near bottom.

### 4.2 1:1 Swipe-to-Reply Row (`swipe-action`)
- Track horizontal bubble drag `1:1` (`touch-action: pan-y`), latch reply badge past `56px` drag, and rebound cleanly in `240ms` on release.

### 4.3 Reaction Micro-Burst (`heart-burst-tap`)
- Pop added emoji counters `0.86 -> 1.20 -> 1` (`180ms`) with `tabular-nums` alignment so bubble height never jitters.

### 4.4 Spring-Glass Context Menu (`anchor-popover`)
- Reveal message options from `scale(0.89)` with frosted translucent glass (`backdrop-filter: blur(18px)`) anchored cleanly next to the tapped bubble (`220ms`).

## 5. Do NOT Animate & Reduced Motion

- **Waiting on network round-trip before animating bubble appearance** — breaks chat immediacy.
- **Switching between chats in the sidebar list** — switch threads instantaneously at `0ms`.
- **Auto-playing looping animated stickers uncontrollably under reduced motion** — respect user accessibility preferences immediately.
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
