---
version: "1.1"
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

## 3. Interaction State Matrix

- **Hover**: Wrap source-card lifts and inline citation preview triggers inside `@media (hover: hover)`; support click/tap to pin citation cards cleanly on touchscreens.
- **Active / Press**: `scale(0.98)` (`70ms`) on Pro toggle, Search submit, and citation chips; zero bounce.
- **Focus (`:focus-visible`)**: Crisp `2px` teal ring around inline `[1]` superscripts, related questions, and source cards.
- **Pipeline Stage Anti-Flash**: Hold active search stages (`Searching…`) for `>= 400ms` minimum per step when cached hits resolve instantly, preventing confusing 1-frame flicker.
- **Break-UI Resilience**: Long domain URLs, citation titles, and page snippets MUST pair `min-w-0` + `truncate` / `line-clamp-2`; source indices and citation counts use `tabular-nums`.

## 4. Signature Motion Primitives

### 4.1 Progressive Research Pipeline Pill (`dynamic-pill`)
- Advance discrete stages (`Searching -> Reading sources -> Synthesizing`) with clean crossfade (`170ms`) and `scaleX(...)` progress track (`240ms`), auto-collapsing finished step details smoothly once the answer stabilizes.

### 4.2 Trigger-Anchored Citation Card (`anchor-popover`)
- Reveal the source preview card from `scale(0.97) translateY(-3px)` anchored directly to the hovered or clicked `[n]` citation badge (`170ms`), restoring focus to the pill on `Escape`.

### 4.3 Non-Blocking Answer Stream (`ai-stream`)
- Stream synthesis tokens softly without disturbing the pinned top source strip; release scroll lock instantaneously past `36px` upward user scroll.

### 4.4 Tabular Source Counter (`number-flow`)
- Roll source badge counters cleanly with `tabular-nums` as verified domains land, holding adjacent chips steady.

### 4.5 Pro Reasoning Accordion (`accordion`)
- Expand/collapse multi-hop query logs via `grid-template-rows: 0fr -> 1fr` (`240ms`) + `inert` when closed.

## 5. Do NOT Animate

- **Reflowing the horizontal source row mid-answer** — allocate source slots calmly without jumping already-rendered domain cards.
- **Jumping scroll position when users expand related follow-up questions** — keep anchors predictable (`0ms` jump protection).
- **Wobbly error shakes on empty searches** — flash crisp border/inline cue cleanly (`border-flash`).

## 6. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Collapse citation popover scales, step transitions, and accordion glides into crisp `1ms` opacity fades while preserving citation preview access and smart scroll-lock.
  - `decorative`: Turn off step shimmer pulses completely.
  - `material`: Freeze floating top thread header statically.
- **Touch Citation Pitfall**: Hover-only citation tooltips are unreadable on iOS/Android; bind click/tap toggle alongside keyboard focus cleanly.

## 7. Known Gaps & Verification Gate

### Known Gaps
- Multi-agent Pro Search backend streaming latency determines true step timings; timings here standardize the perceptual UI envelope (`130–240ms`).

### Verification Gate
- [ ] Inline `[1]` citations never shift line height or prose wrapping when toggled or hovered.
- [ ] Routine transitions stay `<= 300ms`, `:hover` stays inside `@media (hover: hover)`, and `prefers-reduced-motion: reduce` removes displacement.
- [ ] Run automated static audit before merging:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
