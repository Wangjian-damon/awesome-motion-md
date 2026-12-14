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

## 1. Motion Philosophy & Tempo

An answer engine lives or dies by **verifiable trust at search speed**. Unlike pure chat toys, Perplexity choreographs progressive proof: transparent steps (`Searching -> Reading 12 sources -> Synthesizing`) advance crisply, source count badges lock their width with `tabular-nums`, and superscript citations (`[1]`, `[2]`) reveal anchored preview cards in `170ms` without nudging surrounding prose by even a single pixel.

Notice Perplexity shares editorial clarity with Claude yet moves a half-gear faster (`170ms` popovers, `300ms` max ceiling) because verification workflows demand instant switching between answer text and primary sources.

| Role | Duration | Easing | Properties |
|---|---:|---|---|
| Press / tap detent | `70ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform` (`scale(0.98)`) |
| Micro state (hover, switch, focus) | `130ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform`, `opacity`, `color`, `border-color` |
| Overlay enter (popover, dropdown, modal) | `170ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`>= 0.97`), `opacity` |
| Panel / disclosure / ceiling | `240ms` (max `300ms`) | `cubic-bezier(0.65, 0, 0.35, 1)` | `transform`, `opacity`, `grid-template-rows`, `stroke-dashoffset` |
| Exit / dismiss (faster than enter) | `128ms` | `cubic-bezier(0.4, 0, 1, 1)` | `transform`, `opacity` |

## 2. Universal Physics & Continuity Laws

- **Compositor-Only**: Animate ONLY `transform`, `opacity`, `grid-template-rows`, and `stroke-dashoffset`. NEVER write `transition: all` or transition `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Calibrated Feel**: Press `flat-detent`, Popover `snap-sharp` (origin-anchored `scale >= 0.97`, never `scale(0)`), State Button `crisp-swap` (width-locked `grid-area: 1/1`, `>=400ms` anti-flash), Error `border-flash`, Toast `compact-bottom`, Accordion `smooth-poise` (`0fr -> 1fr` + `inert`).
- **Zero-Shift Forms & Data**: Keep keystroke echo, search filtering, and table sorting strictly `0ms`; expand inline validation errors via `0fr -> 1fr` + `inert`; drive upload/progress bars via `scaleX()`; lock numeric readouts with `tabular-nums`.
- **Macro Continuity**: Route `editorial-fade` · Scroll `smart-lock-36px` · Data `tabular-roll` · Gesture `none`.

## 3. Web, Mobile & Native Parity

- **Web Desktop**: Wrap every `:hover` inside `@media (hover: hover)`; anchor popovers/selects to trigger corners; keep `:focus-visible` instant (`0ms`) and restore focus unconditionally on `Escape`.
- **Mobile Web / H5**: Zero sticky `:hover` or hover tooltips; enforce `>= 44×44px` hit areas and `>= 16px` input font size; convert `>4`-option selects/pickers into safe-area Bottom ActionSheets (`env(safe-area-inset-bottom)` + `inert` scrim); place critical validation errors inline or top-docked above soft keyboards; bind BOTH `pointerup` and `pointercancel`.
- **iOS (`SwiftUI / UIKit`)**: SwiftUI smooth 220ms citation card push + stage progress bar scaleX + interactive pop
- **Android (`Compose`) & Mini Program**: Compose HorizontalPager + 200ms source sheet reveal with instant focus management · WXSS stage checklist + instant citation pill drawer above env(safe-area-inset-bottom)

## 4. Signature Feel

### 4.1 Progressive Research Pipeline Pill (`dynamic-pill`)
- Advance discrete stages (`Searching -> Reading sources -> Synthesizing`) with clean crossfade (`170ms`) and `scaleX(...)` progress track (`240ms`), auto-collapsing finished step details smoothly once the answer stabilizes.

### 4.2 Trigger-Anchored Citation Card (`anchor-popover`)
- Reveal the source preview card from `scale(0.97) translateY(-3px)` anchored directly to the hovered or clicked `[n]` citation badge (`170ms`), restoring focus to the pill on `Escape`.

### 4.3 Non-Blocking Answer Stream (`ai-stream`)
- Stream synthesis tokens softly without disturbing the pinned top source strip; release scroll lock instantaneously past `36px` upward user scroll.

### 4.4 Tabular Source Counter (`number-flow`)
- Roll source badge counters cleanly with `tabular-nums` as verified domains land, holding adjacent chips steady.

## 5. Do NOT Animate & Reduced Motion

- **Reflowing the horizontal source row mid-answer** — allocate source slots calmly without jumping already-rendered domain cards.
- **Jumping scroll position when users expand related follow-up questions** — keep anchors predictable (`0ms` jump protection).
- **Wobbly error shakes on empty searches** — flash crisp border/inline cue cleanly (`border-flash`).
- **`prefers-reduced-motion: reduce`**: `core` = `reduce-to-fade` (`1ms`, zero spatial travel/3D); `decorative` = `off`; `material` = `freeze`.
- **Verification Gate**: Preserve `./DESIGN.md` visual tokens untouched and verify before shipping with `npx github:Wangjian-damon/motion-kit lint ./src`.
