<p align="right"><strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a></p>

# Awesome MOTION.md

[![License: MIT](https://img.shields.io/badge/License-MIT-141311.svg)](./LICENSE)
[![Spec v2.0](https://img.shields.io/badge/MOTION.md%20Spec-v2.0-c94718.svg)](./SPEC.md)
[![Open Standard](https://img.shields.io/badge/Universal%20Standard-72%20Components%20%26%20Flows-111111.svg)](./standard/MOTION.md)
[![8 Motion Categories](https://img.shields.io/badge/8%20Domains-104%20Motion%20Contracts-0f766e.svg)](#browse-by-motion-category-8-functional-domains)
[![25 Iconic Brands](https://img.shields.io/badge/Curated%20Brands-25%20Websites%20%26%20Apps-15803d.svg)](#1-click-copy-collection-25-iconic-websites-brands--apps)
[![Zero Install Paste](https://img.shields.io/badge/Zero%20Install-1--Click%20AI%20Copy-c94718.svg)](#instant-1-click-ai-prompts-zero-install)
[![Powered by MotionKit](https://img.shields.io/badge/Engine-MotionKit-5e6ad2.svg)](https://github.com/Wangjian-damon/motion-kit)

> **`DESIGN.md` defines how it looks. `MOTION.md` defines how it feels.**
>
> Introducing **[`MOTION.md` Open Standard v2.0](./standard/MOTION.md)** — a neutral, full-surface behavioral standard enumerating **72 UI components & flows** (including **27 Web + Mobile Form contracts**: async validation, tag chips, conditional blocks, dirty bars, plus 6 iconic mobile-native benchmarks: iOS stretch switch, keyboard-docked accessory & top error, Stripe adaptive accordion, morphing stepper, 3-level half-screen cascader & Airbnb focus cards) plus **104 domain contracts** across **8 Domains** & **25 Iconic Brands**.

**[Live Standard v2.0 Lab & Export PNG](https://wangjian-damon.github.io/awesome-motion-md/)** · **[Universal `standard/MOTION.md`](./standard/MOTION.md)** · **[Forms Studio](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=forms-validation&lang=en)** · **[4× Compare Arena](https://wangjian-damon.github.io/awesome-motion-md/#compare)** · **[`MOTION.md` Spec v2.0](./SPEC.md)** · **[`llms.txt`](./llms.txt)**

<p align="center">
  <a href="https://wangjian-damon.github.io/awesome-motion-md/?lang=en#compare">
    <img src="./assets/compare-demo.gif" alt="4-Column Synchronized Motion Comparison: No MOTION.md vs Linear vs Apple vs Duolingo" width="100%" />
  </a>
  <br />
  <em>Same popover, save button, and error triggered simultaneously: <strong>No MOTION.md</strong> (abrupt scale(0.05) + width-jumping button) vs <strong>Linear</strong> vs <strong>Apple</strong> (Liquid Glass) vs <strong>Duolingo</strong> — <a href="https://wangjian-damon.github.io/awesome-motion-md/?lang=en#compare">try 4× Compare live →</a></em>
</p>

---

## Why `DESIGN.md` Alone Still Feels Static

Static `DESIGN.md` files (popularized by Google Stitch and [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)) solved visual consistency — colors, typography, spacing, and static surfaces. Yet they explicitly leave animation timings, `:hover`, loading states, gestures, and restraint out of scope.

Without a motion contract, AI agents still ship `transition: all`, `scale(0)` popups, flickering spinners, width-jumping submit buttons, sticky mobile hovers, and scroll-fighting AI chats.

| File | Primary Reader | What It Governs |
|---|---|---|
| `AGENTS.md` | Coding agents | How the repository **works** (architecture, commands, tests) |
| `DESIGN.md` | Design / UI agents | How the interface **looks** (palette, typography, spacing, static surfaces) |
| **`MOTION.md`** | **UI & Motion agents** | How the interface **feels & moves** (tempo ceiling, easing physics, hover/loading states, capped primitives & `Do NOT Animate` restraint) |

Every `MOTION.md` v2.0 spec is **strictly orthogonal to `DESIGN.md`**: it leaves your visual tokens untouched and explicitly contracts **72 UI components & flows** plus **Web Desktop ⇄ Mobile Web H5 ⇄ iOS/Android ⇄ MiniProgram** equivalents (including the neutral starter **[`standard/MOTION.md`](./standard/MOTION.md)**).

---

## Browse by Motion Category (8 Functional Domains)

Need domain-specific motion beyond generic buttons and error shakes — like animated **SVG Data Viz charts**, zero-jump **Forms & OTP validation**, or strict Showcase-only **3D tilt & Liquid Glass**? Start with our **8 functional `patterns/*/MOTION.md` specs**:

<!-- AUTOGEN:PATTERNS_EN:START -->
| Category | Tier | Max Tempo | Signature Mechanics | Files & Interactive Studio |
|---|---|---:|---|---|
| **[Data Viz & Charts](./patterns/data-viz/MOTION.md)** | `core` | `420ms` | Baseline-anchored chart growth, stroke-dashoffset path drawing, tabular-nums continuity, and zero-reflow live metric pulses. | [`MOTION.md`](./patterns/data-viz/MOTION.md) · [Live Studio](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=data-viz&lang=en) |
| **[Forms & Validation](./patterns/forms-validation/MOTION.md)** | `core` | `380ms` | Complete 27-contract Web + Mobile form standard — async validation, tag chips, conditional flows, dirty bars, plus 6 mobile-native benchmarks (iOS stretch switch, keyboard dock, Stripe accordion, morphing stepper, 3-level cascader, Airbnb focus cards). | [`MOTION.md`](./patterns/forms-validation/MOTION.md) · [Live Studio](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=forms-validation&lang=en) |
| **[Controls & Feedback](./patterns/controls-feedback/MOTION.md)** | `core` | `360ms` | Tactile press physics spectrum, trigger-anchored popovers, depth-stacked toasts, warm-up tooltip groups, and graded error cues. | [`MOTION.md`](./patterns/controls-feedback/MOTION.md) · [Live Studio](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=controls-feedback&lang=en) |
| **[Layout & Transitions](./patterns/layout-transitions/MOTION.md)** | `core` | `400ms` | Background Peek depth scaling, grid-template-rows fluid-height trays, directional tab pills, and top-anchored command palettes. | [`MOTION.md`](./patterns/layout-transitions/MOTION.md) · [Live Studio](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=layout-transitions&lang=en) |
| **[Scroll & Editorial](./patterns/scroll-editorial/MOTION.md)** | `core` | `440ms` | Once-only viewport chapter reveals with <=45ms stagger caps, 1:1 scrubbed reading progress, and calm sticky header elevation. | [`MOTION.md`](./patterns/scroll-editorial/MOTION.md) · [Live Studio](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=scroll-editorial&lang=en) |
| **[Gestures & Mobile](./patterns/gestures-mobile/MOTION.md)** | `core` | `420ms` | Hyperbolic c=0.55 rubber-band overscroll, 1:1 swipe row actions, velocity-projected snap sheets, and pointercancel safety. | [`MOTION.md`](./patterns/gestures-mobile/MOTION.md) · [Live Studio](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=gestures-mobile&lang=en) |
| **[AI & Multimodal](./patterns/ai-multimodal/MOTION.md)** | `core` | `380ms` | 220ms ink-soft streaming with 36px scroll-lock respect, auto-collapsing thinking blocks, 3-state voice orb, and blur-to-sharp emergence. | [`MOTION.md`](./patterns/ai-multimodal/MOTION.md) · [Live Studio](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=ai-multimodal&lang=en) |
| **[3D Spatial & Glass](./patterns/spatial-3d/MOTION.md)** | `showcase` | `440ms` | Showcase-only 3D perspective tilt, pointer-coupled metallic sheen, backface-hidden flips, and Liquid Glass refraction. | [`MOTION.md`](./patterns/spatial-3d/MOTION.md) · [Live Studio](https://wangjian-damon.github.io/awesome-motion-md/?view=category&cat=spatial-3d&lang=en) |
<!-- AUTOGEN:PATTERNS_EN:END -->

---

## 1-Click Copy Collection (25 Iconic Websites, Brands & Apps)

<!-- AUTOGEN:COLLECTION_EN:START -->
| Brand / Product | Category | Max Tempo | Tone | Signature Feel | Files & Pairing |
|---|---|---:|---|---|---|
| **[Linear](./motion-md/linear/MOTION.md)** | Developer Tools & SaaS | `260ms` | `restrained` | Surgical keyboard-first precision — 120–180ms zero-overshoot transitions, instant list focus, and zero wasted frames. | [`MOTION.md`](./motion-md/linear/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=linear&lang=en) · [DESIGN.md](https://getdesign.md/linear/design-md) |
| **[Duolingo](./motion-md/duolingo/MOTION.md)** | Consumer Apps & Gamified UX | `420ms` | `showcase` | Playful 3D tactile key-press sink, energetic spring overshoot rewards, and crisp mistake recovery that never blocks your next tap. | [`MOTION.md`](./motion-md/duolingo/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=duolingo&lang=en) · [DESIGN.md](https://getdesign.md/duolingo/design-md) |
| **[Apple](./motion-md/apple/MOTION.md)** | Consumer Tech & Native OS | `420ms` | `balanced` | Tactile spring physics & velocity continuity — interruptible gestures, iOS rubber-band damping (c=0.55), and physical weight. | [`MOTION.md`](./motion-md/apple/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=apple&lang=en) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[ChatGPT (OpenAI)](./motion-md/chatgpt/MOTION.md)** | AI & LLM Platforms | `380ms` | `balanced` | Conversational AI fluidity — living voice orb transitions, calm Canvas split choreography, and non-blocking stream pacing. | [`MOTION.md`](./motion-md/chatgpt/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=chatgpt&lang=en) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[Claude](./motion-md/claude/MOTION.md)** | AI & LLM Platforms | `360ms` | `restrained` | Calm editorial AI streaming — 220ms ink-soft token reveal, 36px scroll-respecting auto-follow, and quiet thinking disclosures. | [`MOTION.md`](./motion-md/claude/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=claude&lang=en) · [DESIGN.md](https://getdesign.md/claude/design-md) |
| **[Framer](./motion-md/framer/MOTION.md)** | Landing Pages & Scroll Craft | `420ms` | `showcase` | Editorial scroll choreography — 1:1 scrubbed transforms, capped once-only section reveals (<=45ms stagger), and spring poise. | [`MOTION.md`](./motion-md/framer/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=framer&lang=en) · [DESIGN.md](https://getdesign.md/framer/design-md) |
| **[Stripe](./motion-md/stripe/MOTION.md)** | Fintech & Payments | `360ms` | `balanced` | Calm financial choreography — measured 150–260ms deceleration, tabular numeric continuity, and unshakeable layout stability. | [`MOTION.md`](./motion-md/stripe/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=stripe&lang=en) · [DESIGN.md](https://getdesign.md/stripe/design-md) |
| **[Cursor](./motion-md/cursor/MOTION.md)** | AI Code Editors | `240ms` | `restrained` | Sub-120ms IDE velocity — zero-latency Tab ghost completions, razor-crisp inline diff accept flashes, and unshakeable code stability. | [`MOTION.md`](./motion-md/cursor/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=cursor&lang=en) · [DESIGN.md](https://getdesign.md/linear/design-md) |
| **[Perplexity](./motion-md/perplexity/MOTION.md)** | AI & Answer Engines | `300ms` | `restrained` | Citation-speed clarity — crisp stage-by-stage research progress, instant source pill grounding, and restrained tabular scanability. | [`MOTION.md`](./motion-md/perplexity/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=perplexity&lang=en) · [DESIGN.md](https://getdesign.md/perplexity/design-md) |
| **[v0 (Vercel AI)](./motion-md/v0/MOTION.md)** | AI UI Generators | `320ms` | `restrained` | Generative UI materialization — soft blur-to-sharp preview emergence, 0ms Preview/Code swaps, and Sonner craft discipline. | [`MOTION.md`](./motion-md/v0/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=v0&lang=en) · [DESIGN.md](https://getdesign.md/vercel/design-md) |
| **[Arc Browser](./motion-md/arc/MOTION.md)** | Spatial Browsers & Workspace UI | `340ms` | `balanced` | Spatial window depth — framed Peek previews that push parent space to scale(0.95), spring-glass overlays, and tactile Space shifts. | [`MOTION.md`](./motion-md/arc/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=arc&lang=en) · [DESIGN.md](https://getdesign.md/raycast/design-md) |
| **[Family App](./motion-md/family/MOTION.md)** | Consumer Apps & Micro-Interactions | `380ms` | `balanced` | Design-engineering micro-interaction benchmark — fluid-height trays, zero-jump state buttons, and soft continuous pill morphs. | [`MOTION.md`](./motion-md/family/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=family&lang=en) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[WeChat (微信)](./motion-md/wechat/MOTION.md)** | Super Apps & Mini Programs | `360ms` | `restrained` | Native Chinese mobile restraint — 1:1 edge-back swipe, damped pull-to-refresh, crisp action sheets, and 60fps MiniProgram WXSS discipline. | [`MOTION.md`](./motion-md/wechat/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=wechat&lang=en) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[Xiaohongshu (小红书)](./motion-md/xiaohongshu/MOTION.md)** | Social Discovery & Mobile Apps | `380ms` | `balanced` | Media-first shared continuity — card-to-detail zoom, crisp double-tap heart burst, elastic image pager, and fast comment sheets. | [`MOTION.md`](./motion-md/xiaohongshu/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=xiaohongshu&lang=en) · [DESIGN.md](https://getdesign.md/pinterest/design-md) |
| **[TikTok (抖音)](./motion-md/tiktok/MOTION.md)** | Short Video & Gesture Feeds | `380ms` | `showcase` | Full-bleed vertical snap momentum — 1:1 swipe paging, rapid multi-tap heart burst, and hyperbolic boundary damping. | [`MOTION.md`](./motion-md/tiktok/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=tiktok&lang=en) · [DESIGN.md](https://getdesign.md/spotify/design-md) |
| **[Telegram](./motion-md/telegram/MOTION.md)** | Messaging & 120fps Mobile Apps | `300ms` | `balanced` | 120fps messaging elasticity — upward spring bubble send launch, instant emoji reaction pop, and 1:1 swipe-to-reply. | [`MOTION.md`](./motion-md/telegram/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=telegram&lang=en) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[Lark (飞书)](./motion-md/lark/MOTION.md)** | Enterprise Collaboration & Docs | `300ms` | `restrained` | Enterprise collaboration crispness — 0ms Bitable/view switches, 2px Kanban drop lines, and restrained live-sync cell flashes. | [`MOTION.md`](./motion-md/lark/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=lark&lang=en) · [DESIGN.md](https://getdesign.md/notion/design-md) |
| **[Things 3](./motion-md/things/MOTION.md)** | Native Productivity Apps | `360ms` | `balanced` | Tactile list craftsmanship — inline card unfold expansion, crisp checkbox spring ticks, and physical Magic Plus momentum. | [`MOTION.md`](./motion-md/things/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=things&lang=en) · [DESIGN.md](https://getdesign.md/apple/design-md) |
| **[Vercel](./motion-md/vercel/MOTION.md)** | Developer Tools & Cloud | `300ms` | `restrained` | Razor-sharp monochrome minimalism — 140–200ms hairline feedback, zero-bounce deployment transitions, and quiet log streaming. | [`MOTION.md`](./motion-md/vercel/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=vercel&lang=en) · [DESIGN.md](https://getdesign.md/vercel/design-md) |
| **[Raycast](./motion-md/raycast/MOTION.md)** | Developer Tools & Launchers | `240ms` | `restrained` | Sub-160ms command HUD velocity — instant keyboard focus, crisp directional panel push, and zero frame latency for power users. | [`MOTION.md`](./motion-md/raycast/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=raycast&lang=en) · [DESIGN.md](https://getdesign.md/raycast/design-md) |
| **[Airbnb](./motion-md/airbnb/MOTION.md)** | Travel & Consumer Marketplaces | `400ms` | `balanced` | Warm hospitality choreography — fluid card-to-listing continuity, tactile filter sheets, and calm photography-first poise. | [`MOTION.md`](./motion-md/airbnb/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=airbnb&lang=en) · [DESIGN.md](https://getdesign.md/airbnb/design-md) |
| **[Spotify](./motion-md/spotify/MOTION.md)** | Media & Audio Apps | `380ms` | `balanced` | Dark tactile media flow — 80ms play/like press detents, continuous Now Playing expand, and rhythmic zero-reflow equalizer bars. | [`MOTION.md`](./motion-md/spotify/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=spotify&lang=en) · [DESIGN.md](https://getdesign.md/spotify/design-md) |
| **[Notion](./motion-md/notion/MOTION.md)** | Workspace & Collaborative Docs | `300ms` | `restrained` | Quiet editorial workspace calm — 150–200ms stealth block controls, crisp toggle disclosures, and zero distraction while writing. | [`MOTION.md`](./motion-md/notion/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=notion&lang=en) · [DESIGN.md](https://getdesign.md/notion/design-md) |
| **[Figma](./motion-md/figma/MOTION.md)** | Creative Tools & Canvas UI | `280ms` | `restrained` | Instrument-grade spatial responsiveness — 100–180ms floating HUD popovers, warm-up tooltip groups, and zero-lag tool switching. | [`MOTION.md`](./motion-md/figma/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=figma&lang=en) · [DESIGN.md](https://getdesign.md/figma/design-md) |
| **[Shopify](./motion-md/shopify/MOTION.md)** | E-Commerce & Retail Platforms | `360ms` | `balanced` | High-conversion retail tactility — 180–280ms slide-out cart drawers, crisp SKU variant snaps, and tabular price updates. | [`MOTION.md`](./motion-md/shopify/MOTION.md) · [Live Feel](https://wangjian-damon.github.io/awesome-motion-md/?brand=shopify&lang=en) · [DESIGN.md](https://getdesign.md/shopify/design-md) |
<!-- AUTOGEN:COLLECTION_EN:END -->

---

## Instant 1-Click AI Prompts (Zero Install)

Expand any brand below and click GitHub's built-in **Copy** button on the top-right of the code block. Paste straight into **ChatGPT, Claude, Cursor, v0, Lovable, or Bolt** alongside your screen — no CLI or setup needed:

<!-- AUTOGEN:PROMPTS_EN:START -->
<details>
<summary><strong>Linear</strong> — Surgical keyboard-first precision — 120–180ms zero-overshoot transitions, instant list focus, and zero wasted frames. (<code>max 260ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Linear (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Surgical keyboard-first precision — 120–180ms zero-overshoot transitions, instant list focus, and zero wasted frames.
- Tempo ladder: press 70ms | micro 120ms | enter 160ms | panel 220ms | hard max 260ms
- Curves: enter cubic-bezier(0.16, 1, 0.3, 1) | move cubic-bezier(0.65, 0, 0.35, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot)
  * Popover / menu: Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot)
  * State button: Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump)
  * Error / rejection: NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble)
  * Toast / alert: Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`)
  * Accordion: Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Instant `0ms` route & sidebar view swap (zero page-level transition latency)
  * Scroll choreography: Zero decorative scroll reveals — 100% native instant scrolling across dense UI
  * Data & feed updates: `0ms` instant sorting, search filtering, and dense row focus updates
  * Gesture physics: Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + instant 2px focus ring
  * Toggles: Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap
  * Select / Datepicker: Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 0ms track scrub + crisp button press detent
  * Upload / Dropzone: File Upload: compositor scaleX progress bar (no width reflow)
  * Validation / Inline Error: Validation: instant semantic red ring flash + zero-jump inline message (never wobble)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line
  * Selection: Canvas Selection: 0ms marquee box & crisp selection bounds
  * Shortcut HUD: Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): UIViewPropertyAnimator easeOut(0.16) / SwiftUI .snappy(duration: 0.16, extraBounce: 0)
  * Android (Jetpack Compose): Compose tween(160, CubicBezierEasing(0.16f, 1f, 0.3f, 1f)), instant state swap
  * MiniProgram (WXS / Skyline): WXSS compositor transform/opacity <=160ms; 0ms tab & list triage; env(safe-area-inset-bottom)
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Command Palette (command-palette): Anchor vertically at `padding-top: min(16vh, 120px)` instead of dead center so filtering items never makes the search bar bounce vertically.
  2. Zero-Shift Crisp Action Button (state-button): Place `idle`, `loading`, `success`, and `error` labels in the same CSS Grid cell (`grid-area: 1 / 1`) so button width stays pixel-identical across states.
  3. Trigger-Anchored Razor Snap Menu (anchor-popover): Align `transform-origin` to the trigger corner (`top right`, `top left`, or `bottom left`).
- Do NOT animate:
  - Arrow-key / `J`/`K` row focus movement — MUST be instant (`0ms`); a sliding highlight bar lags behind rapid keyboard triage.
  - Live search & filter re-ordering — MUST settle immediately (`0ms`) without shuffling rows through FLIP delays.
  - Bulk checkboxes, status toggles, and priority badges — instant feedback or `<= 80ms` color swap only; no confetti or pop bounce.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Linear MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Duolingo</strong> — Playful 3D tactile key-press sink, energetic spring overshoot rewards, and crisp mistake recovery that never blocks your next tap. (<code>max 420ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Duolingo (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Playful 3D tactile key-press sink, energetic spring overshoot rewards, and crisp mistake recovery that never blocks your next tap.
- Tempo ladder: press 75ms | micro 150ms | enter 240ms | panel 340ms | hard max 420ms
- Curves: enter cubic-bezier(0.34, 1.42, 0.64, 1) | move cubic-bezier(0.34, 1.32, 0.64, 1) | exit cubic-bezier(0.4, 0, 1, 1) (spring response 0.3s, damping 0.64)
- Core controls & overlay mechanics:
  * Press: 3D physical bottom-lip sink (`translateY(3px)` collapsing 4px solid lip shadow in `75ms`)
  * Popover / menu: Playful chunky hop (`scale(0.86) translateY(-10px) rotate(-1.5deg)` -> elastic bounce settle)
  * State button: 3D key-lip compress + energetic spring pop (`scale(1 -> 1.06 -> 1)`) upon success
  * Error / rejection: Chunky playful tilt-wobble (`±7px` + `rotate(±2deg)`, `360ms`) keeping retry instantly clickable
  * Toast / alert: Bold full-width bottom feedback banner rising with elastic pop (`translateY(14px)` -> overshoot)
  * Accordion: Spring-weighted unfold (`320ms` subtle overshoot + lively chevron flip) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit)
  * Scroll choreography: Zero decorative scroll reveals — 100% native instant scrolling across dense UI
  * Data & feed updates: `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network
  * Gesture physics: Lifted card elevation + `0ms` crisp `2px` drop-line slot snapping
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + 140ms smooth focus ring tint
  * Toggles: Switch/Checkbox/Radio: chunky 3D detent + elastic pop feedback
  * Select / Datepicker: Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 drag + weighted thumb detent & release settle
  * Upload / Dropzone: File Upload: 0ms optimistic attachment preview + scaleX transfer indicator
  * Validation / Inline Error: Validation: localized gentle nudge (±3–7px) that never blocks immediate re-edit
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: DnD Reorder: tactile scale(1.03) lift + soft elevation + damped slot settle
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Shortcut HUD: lightweight kbd badges with 0ms mode switching
  * 3D & material boundary: Hero/Showcase artifacts ONLY (±10deg clamped); strictly OFF inside forms/tables
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): SwiftUI .spring(response: 0.30, dampingFraction: 0.64) + UIImpactFeedbackGenerator(.medium)
  * Android (Jetpack Compose): Compose spring(dampingRatio = 0.64f, stiffness = 380f) + HapticFeedbackType.TextHandleMove
  * MiniProgram (WXS / Skyline): WXSS 3D key bottom-lip transform + wx.vibrateShort({type:\"medium\"}) on milestones; 0 touchmove setData
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. 3D Tactile Key-Press Button (tactile-key-button): Pair a solid `4px` bottom lip shadow with `transform: translateY(3px)` on `:active` (`75ms`) so the button physically clicks into the surface rather than merely dimming.
  2. Elastic Streak & XP Pop (streak-number-pop): On increment, roll only changed digits vertically with `tabular-nums` and pulse the badge scale `1 -> 1.12 -> 1` in `240ms cubic-bezier(0.34, 1.42, 0.64, 1)` without displacing adjacent HUD counters.
  3. Spring Progress Bar (progress-spring-bar): Drive lesson fill strictly via `transform: scaleX(var(--progress))` (`transform-origin: left center`) over `340ms cubic-bezier(0.34, 1.32, 0.64, 1)` — zero width reflow, subtle elastic settle at the new milestone.
- Do NOT animate:
  - Blocking the Continue / Next button during reward animations — fast learners must be able to hammer through exercises at `0ms` friction.
  - Continuous idle bouncing on resting cards or buttons — keep energy reserved strictly for user-triggered moments and milestones.
  - Typing latency in fill-in-the-blank inputs — keystroke entry stays `0ms`.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Duolingo MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Apple</strong> — Tactile spring physics & velocity continuity — interruptible gestures, iOS rubber-band damping (c=0.55), and physical weight. (<code>max 420ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Apple (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Tactile spring physics & velocity continuity — interruptible gestures, iOS rubber-band damping (c=0.55), and physical weight.
- Tempo ladder: press 90ms | micro 180ms | enter 280ms | panel 380ms | hard max 420ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.34, 1.24, 0.64, 1) | exit cubic-bezier(0.4, 0, 1, 1) (spring response 0.35s, damping 0.78, rubber-band c=0.55)
- Core controls & overlay mechanics:
  * Press: Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound)
  * Popover / menu: Translucent spring pop (`scale(0.88)` + `backdrop-filter: blur(14px)` with elastic overshoot from trigger corner)
  * State button: Vertical blur-roll label swap (`±0.7em` + `blur(2.5px)` inside `grid-area: 1/1`, exit faster than enter)
  * Error / rejection: Classic iOS 3-cycle rapid damped horizontal passcode shake (`±9px -> ±6px -> ±3px`, `400ms`)
  * Toast / alert: Top-center Dynamic Island drop (`translateY(-14px) scale(0.90)` spring pill from top)
  * Accordion: Spring-weighted unfold (`320ms` subtle overshoot + lively chevron flip) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Background canvas depth-scale regression (`scale(0.94–0.95)`) behind entering overlay/sheet
  * Scroll choreography: Once-only scroll narrative reveal (`translateY(16px)` + `opacity`, `<=45ms` stagger cap)
  * Data & feed updates: `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network
  * Gesture physics: Hyperbolic boundary resistance (`c=0.55`: `(x*0.55*dim)/(dim+0.55*|x|)`) + `pointercancel` rollback
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + 140ms smooth focus ring tint
  * Toggles: Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick
  * Select / Datepicker: Select/Datepicker: frosted spring-glass menu on Desktop; detent sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 drag + weighted thumb detent & release settle
  * Upload / Dropzone: File Upload: 0ms optimistic attachment preview + scaleX transfer indicator
  * Validation / Inline Error: Validation: smooth inline Grid errors on text fields; 3-cycle damped shake only on wrong OTP/PIN
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: DnD Reorder: tactile scale(1.03) lift + soft elevation + damped slot settle
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Shortcut HUD: lightweight kbd badges with 0ms mode switching
  * 3D & material boundary: Frozen frosted translucent surfaces + specular hairlines over rich backdrops
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): SwiftUI .spring(response: 0.35, dampingFraction: 0.78) + UIScrollView c=0.55 + UISheetPresentationController
  * Android (Jetpack Compose): Compose spring(dampingRatio = 0.78f) + predictive back & ModalBottomSheet edge-to-edge insets
  * MiniProgram (WXS / Skyline): WXSS cubic-bezier(0.22,1,0.36,1) + WXS c=0.55 rubber-band worklet + safe-area-inset-bottom
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Hyperbolic Rubber-Band Overscroll (rubber-band): Inside scroll/drag bounds, track pointer `1:1` with `transition: none`.
  2. Multi-Detent Interactive Sheet (snap-sheet): Support explicit detent stops (e.g., `collapsed`, `half`, `full`) and project release destination using velocity (`projected = pos + velocity * 140ms`) so a quick flick snaps cleanly even before crossing the geometric midpoint.
  3. Continuous Dynamic Pill (dynamic-pill): Morph status states (`idle -> active -> expanded -> complete`) with unified `280ms` continuity and a subtle status indicator pulse (no abrupt mounting/unmounting jumps).
- Do NOT animate:
  - Non-interruptible full-screen locks — never block touch/click input while a sheet or menu finishes closing.
  - Linear or unbounded overscroll (`x * 0.5` or `Math.sqrt(x)`) — breaks physical asymptote and snaps harshly at the boundary.
  - Sticky `:hover` states on touch screens — always guard with `@media (hover: hover)`.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Apple MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>ChatGPT (OpenAI)</strong> — Conversational AI fluidity — living voice orb transitions, calm Canvas split choreography, and non-blocking stream pacing. (<code>max 380ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match ChatGPT (OpenAI) (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Conversational AI fluidity — living voice orb transitions, calm Canvas split choreography, and non-blocking stream pacing.
- Tempo ladder: press 80ms | micro 150ms | enter 240ms | panel 320ms | hard max 380ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.32, 0.72, 0, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound)
  * Popover / menu: Silky blur-morph reveal (`scale(0.92)` + `blur(5px -> 0)` with heavily damped curve)
  * State button: Vertical blur-roll label swap (`±0.7em` + `blur(2.5px)` inside `grid-area: 1/1`, exit faster than enter)
  * Error / rejection: NO shake — quiet color/opacity transition into calm inline retry state
  * Toast / alert: Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`)
  * Accordion: Soft blur-to-clear inner copy reveal (`blur(3px -> 0)`) inside `grid-template-rows` + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide)
  * Scroll choreography: AI/Feed `36px` smart scroll lock — instant auto-unlock when user scrolls upward
  * Data & feed updates: Soft blur-to-sharp generative emergence (`blur(4–8px)->0` + `opacity` for AI output/UI)
  * Gesture physics: Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + 140ms smooth focus ring tint
  * Toggles: Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick
  * Select / Datepicker: Select/Datepicker: subtle 3D fold list on Desktop; ActionSheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout
  * Upload / Dropzone: File Upload: subtle dragover border highlight + scaleX progress fill
  * Validation / Inline Error: Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Shortcut HUD: lightweight kbd badges with 0ms mode switching
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): UIKit/SwiftUI smooth 220ms fade chunks + UIImpactFeedbackGenerator(.light) on voice orb transitions
  * Android (Jetpack Compose): Compose tween(220, FastOutSlowIn) + IME WindowInsets smooth composer lift
  * MiniProgram (WXS / Skyline): WXSS immutable rich-text append + fixed bottom composer with env(safe-area-inset-bottom)
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Multi-State Voice Orb (voice-wave): Transition seamlessly between `Listening` (calm `1.0 -> 1.06` concentric ring breath), `Thinking` (tight `0.94 -> 1.03` cadence), and `Speaking` (expressive rhythmic cadence) via CSS custom properties + `transform` / `opacity` only.
  2. Scroll-Respecting AI Stream (ai-stream): Append chunks without rewriting preceding DOM nodes; honor `isNearBottom(scrollTop, scrollHeight, clientHeight, 36)` so upward user scroll unlocks following instantaneously.
  3. Blur-Morph Model & Tool Popover (anchor-popover): Reveal model switcher and attachment menus from `scale(0.92) translateY(-4px)` + `blur(5px -> 0)` over `240ms`, keeping `blur` static once open.
- Do NOT animate:
  - Unconditional scroll-to-bottom hijacking during long responses — P0 usability failure when users review earlier code.
  - Animating `width` or `box-shadow` spread continuously on Voice Mode orbs — drains mobile battery and drops frames.
  - Conversation thread switching (`New Chat` / history items) — swap threads instantaneously at `0ms`.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · ChatGPT (OpenAI) MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Claude</strong> — Calm editorial AI streaming — 220ms ink-soft token reveal, 36px scroll-respecting auto-follow, and quiet thinking disclosures. (<code>max 360ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Claude (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Calm editorial AI streaming — 220ms ink-soft token reveal, 36px scroll-respecting auto-follow, and quiet thinking disclosures.
- Tempo ladder: press 80ms | micro 160ms | enter 220ms | panel 280ms | hard max 360ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.65, 0, 0.35, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Flat tonal surface press (gentle contrast darken, minimal/zero scale shift)
  * Popover / menu: Editorial ink dissolve (ZERO scale zoom — pure `opacity: 0->1` + `blur(3px->0)` + `translateY(-2px)`)
  * State button: Quiet ink-blur crossfade (`opacity` + `blur(2px->0)`, zero vertical motion)
  * Error / rejection: NO shake — quiet color/opacity transition into calm inline retry state
  * Toast / alert: Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`)
  * Accordion: Soft blur-to-clear inner copy reveal (`blur(3px -> 0)`) inside `grid-template-rows` + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide)
  * Scroll choreography: AI/Feed `36px` smart scroll lock — instant auto-unlock when user scrolls upward
  * Data & feed updates: Soft blur-to-sharp generative emergence (`blur(4–8px)->0` + `opacity` for AI output/UI)
  * Gesture physics: Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + 140ms smooth focus ring tint
  * Toggles: Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble
  * Select / Datepicker: Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout
  * Upload / Dropzone: File Upload: subtle dragover border highlight + scaleX progress fill
  * Validation / Inline Error: Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Block Selection: quiet 150ms stealth handles revealed strictly on row hover/focus
  * Shortcut HUD: Shortcut HUD: lightweight kbd badges with 0ms mode switching
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): SwiftUI .easeOut(duration: 0.22) ink opacity + inert thinking disclosure; never hijack scroll
  * Android (Jetpack Compose): Compose AnimatedVisibility (expandVertically 240ms) + LazyColumn scroll lock >=36dp
  * MiniProgram (WXS / Skyline): WXSS pure opacity 220ms chunk reveal + scroll-view lower-threshold respect
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Ink-Soft Token Stream & Smart Scroll Lock (ai-stream): Append each incoming text chunk as an immutable inline `<span>` animating `opacity: 0 -> 1` + `filter: blur(2px) -> none` over `220ms cubic-bezier(0.22, 1, 0.36, 1)` — smoothing uneven network bursts while keeping prior text selectable.
  2. Quiet Thinking & Tool Disclosure (accordion): Render Extended Thinking or tool-call traces in a lower-contrast surface using `display: grid; grid-template-rows: 0fr -> 1fr` (`220ms cubic-bezier(0.22, 1, 0.36, 1)`), with `inert` applied when collapsed.
  3. Fluid Composer & Tray Container (fluid-height): Measure inner wrapper height with `ResizeObserver` when attachments, pasted snippets, or multi-line prompts change composer height, smoothing transitions (`240–280ms`) while suppressing animation on initial mount (`first-frame silent guard`).
- Do NOT animate:
  - Fighting the user's scroll bar during generation — unconditional `scrollTop = scrollHeight` on every token is a P0 UX failure; always honor upward scroll immediately.
  - Re-rendering whole message `innerHTML` per token — causes flicker, repaints the entire thread, and breaks text selection/copying mid-stream.
  - Per-character bounce, slide-up, or synthetic typewriter lag — never artificially slow down real tokens or make text hop vertically.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Claude MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Framer</strong> — Editorial scroll choreography — 1:1 scrubbed transforms, capped once-only section reveals (<=45ms stagger), and spring poise. (<code>max 420ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Framer (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Editorial scroll choreography — 1:1 scrubbed transforms, capped once-only section reveals (<=45ms stagger), and spring poise.
- Tempo ladder: press 85ms | micro 160ms | enter 280ms | panel 380ms | hard max 420ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.32, 0.72, 0, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound)
  * Popover / menu: 3D perspective card hinge unfold (`perspective(700px) rotateX(-9deg) translateY(-6px)` -> flat, `220ms`)
  * State button: Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise)
  * Error / rejection: Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring
  * Toast / alert: Right-edge horizontal slide-in (`translateX(18px) -> 0`, `220ms` quart-out)
  * Accordion: Spring-weighted unfold (`320ms` subtle overshoot + lively chevron flip) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide)
  * Scroll choreography: Once-only scroll narrative reveal (`translateY(16px)` + `opacity`, `<=45ms` stagger cap)
  * Data & feed updates: Soft blur-to-sharp generative emergence (`blur(4–8px)->0` + `opacity` for AI output/UI)
  * Gesture physics: Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + 140ms smooth focus ring tint
  * Toggles: Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick
  * Select / Datepicker: Select/Datepicker: subtle 3D fold list on Desktop; ActionSheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 drag + weighted thumb detent & release settle
  * Upload / Dropzone: File Upload: subtle dragover border highlight + scaleX progress fill
  * Validation / Inline Error: Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: DnD Reorder: tactile scale(1.03) lift + soft elevation + damped slot settle
  * Selection: Canvas Selection: 0ms marquee box & crisp selection bounds
  * Shortcut HUD: Shortcut HUD: lightweight kbd badges with 0ms mode switching
  * 3D & material boundary: Scoped showcase 3D tilt/flip for landing hero cards; freezes flat under reduced motion
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): CADisplayLink / SwiftUI visualEffect scroll scrub + .spring(0.38, damping: 0.76)
  * Android (Jetpack Compose): Compose graphicsLayer 1:1 scroll offset + once-only LaunchedEffect reveals
  * MiniProgram (WXS / Skyline): WXSS intersection-observer once-only reveal (<=45ms stagger) + disabled 3D tilt on low-end devices
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Once-Only Editorial Scroll Reveal (scroll-fade): Trigger via `IntersectionObserver` (`threshold: 0.15`, unobserve immediately after firing) translating cleanly from `translate3d(0, 18px, 0)` + `opacity: 0` over `280–340ms` with `<= 45ms` sibling stagger cap (`<= 180ms` total delay budget).
  2. 1:1 Scroll-Scrubbed Progress & Depth (fluid-height): Map container scroll ratio `[0, 1]` directly to `--sc-p` driving `scaleX(var(--sc-p))` track progress and bounded `translate3d` depth layers (`transition: none` during active scroll scrub).
  3. 3D Perspective Top-Nav Mega Menu (anchor-popover): Unfold showcase dropdowns via `perspective(700px) rotateX(-12deg) translateY(-6px)` -> flat (`280ms`), restoring focus on `Escape`.
- Do NOT animate:
  - Delaying above-the-fold hero text with >150ms fade-in — destroys Largest Contentful Paint (LCP) metrics and feels sluggish.
  - Resetting scroll reveals when scrolling back up — causes dizzying flicker when visitors re-read sections.
  - Animating `background-position`, `width`, or heavy SVG filters on scroll — starves main-thread scroll frames below 60fps.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Framer MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Stripe</strong> — Calm financial choreography — measured 150–260ms deceleration, tabular numeric continuity, and unshakeable layout stability. (<code>max 360ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Stripe (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Calm financial choreography — measured 150–260ms deceleration, tabular numeric continuity, and unshakeable layout stability.
- Tempo ladder: press 80ms | micro 150ms | enter 220ms | panel 300ms | hard max 360ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.65, 0, 0.35, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Subtle directional poise (`scale(0.97)` press + `2–3px` trailing chevron nudge on hover)
  * Popover / menu: 3D perspective card hinge unfold (`perspective(700px) rotateX(-9deg) translateY(-6px)` -> flat, `220ms`)
  * State button: Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise)
  * Error / rejection: Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring
  * Toast / alert: Right-edge horizontal slide-in (`translateX(18px) -> 0`, `220ms` quart-out)
  * Accordion: Measured editorial `grid-template-rows` glide (`240ms quart-out`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide)
  * Scroll choreography: Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset)
  * Data & feed updates: `tabular-nums` single-digit vertical roll (`240–300ms`) with locked decimal/column alignment
  * Gesture physics: Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms typing + compact floating/lifting label transform (translateY + scale)
  * Toggles: Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble
  * Select / Datepicker: Select/Datepicker: subtle 3D fold list on Desktop; ActionSheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout
  * Upload / Dropzone: File Upload: compositor scaleX progress bar (no width reflow)
  * Validation / Inline Error: Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Shortcut HUD: lightweight kbd badges with 0ms mode switching
  * 3D & material boundary: Hero/Showcase artifacts ONLY (±10deg clamped); strictly OFF inside forms/tables
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): Stripe iOS PaymentSheet: cubic-bezier(0.22,1,0.36,1), 0px jump grid validation, tabular numbers
  * Android (Jetpack Compose): PaymentSheet BottomSheet + Compose animateIntAsState tabular totals; crisp 220ms error reveal
  * MiniProgram (WXS / Skyline): WeChat Pay sheet restraint: 0ms card input, grid-template-rows errors, env(safe-area-inset-bottom)
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Tabular Numeric Continuity (number-flow): When switching Monthly/Annual billing or updating live volume metrics, split numeric tokens from the right (ones place leftward) so only digits that actually changed roll vertically (`280–300ms cubic-bezier(0.22, 1, 0.36, 1)`).
  2. Zero-Jump Payment / Save Button (state-button): Stack `idle`, `loading`, `success`, and `error` labels inside `display: inline-grid` (`grid-area: 1 / 1`) to guarantee `0px` horizontal shift across checkout or settings submission.
  3. Smooth Policy & Tax Disclosure (accordion): Expand/collapse advanced billing, webhook signing, or FAQ sections using `display: grid; grid-template-rows: 0fr -> 1fr` (`220ms cubic-bezier(0.22, 1, 0.36, 1)`) with `min-height: 0; overflow: hidden` on the inner wrapper.
- Do NOT animate:
  - Live card number / CVC / amount typing — zero motion latency (`0ms`); formatting must never lag behind input.
  - Financial table sorting, search filtering, and pagination — instant swap (`0ms`) so analysts scan numbers without visual nausea.
  - Playful bounce on monetary totals or error states — avoid rubbery overshoots (`cubic-bezier` y2 > `1`) that undermine financial seriousness.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Stripe MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Cursor</strong> — Sub-120ms IDE velocity — zero-latency Tab ghost completions, razor-crisp inline diff accept flashes, and unshakeable code stability. (<code>max 240ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Cursor (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Sub-120ms IDE velocity — zero-latency Tab ghost completions, razor-crisp inline diff accept flashes, and unshakeable code stability.
- Tempo ladder: press 60ms | micro 100ms | enter 140ms | panel 190ms | hard max 240ms
- Curves: enter cubic-bezier(0.16, 1, 0.3, 1) | move cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot)
  * Popover / menu: Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot)
  * State button: Direct flat icon/label replacement (`100ms` crisp swap, no slide or blur)
  * Error / rejection: NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble)
  * Toast / alert: Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`)
  * Accordion: Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Instant `0ms` route & sidebar view swap (zero page-level transition latency)
  * Scroll choreography: Zero decorative scroll reveals — 100% native instant scrolling across dense UI
  * Data & feed updates: Brief restrained cell/diff highlight flash (`180–360ms` background tint, zero reflow)
  * Gesture physics: Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + instant 2px focus ring
  * Toggles: Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap
  * Select / Datepicker: Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 0ms track scrub + crisp button press detent
  * Upload / Dropzone: File Upload: compositor scaleX progress bar (no width reflow)
  * Validation / Inline Error: Validation: instant semantic red ring flash + zero-jump inline message (never wobble)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line
  * Selection: Canvas Selection: 0ms marquee box & crisp selection bounds
  * Shortcut HUD: Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): N/A (Desktop IDE focus) — iPad keyboard shortcut HUD follows 120ms ease-out snap
  * Android (Jetpack Compose): N/A (Desktop IDE focus) — tablet parity follows 0ms diff/autocomplete visibility
  * MiniProgram (WXS / Skyline): Desktop/Web IDE pattern only: 0ms ghost code inline, 240ms semantic green/red line flash
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Semantic Diff Flash (state-button): When a code hunk is accepted (`⌘Y`) or rejected (`⌘N`), flash a crisp `190ms` background tint along the settled block without shaking or bouncing lines vertically, and swap hunk controls cleanly in place (`flat-replace`).
  2. Instant `@` Context & Slash Popover (anchor-popover): Anchor `@Files` / `@Docs` dropdowns at the caret (`140ms`, `scale(0.98)`), filtering prefix matches at `0ms` as the developer types.
  3. Top-Anchored Composer Bar (command-palette): Pin inline `⌘K` edit bar without shifting scroll context; restore editor cursor position seamlessly on close.
- Do NOT animate:
  - Tab ghost-text fade-ins that delay visibility — suggestions must appear crisp immediately (`0ms`).
  - Shaking editor panes or error highlights — flashes border calmly (`border-flash`), never shakes code lines.
  - Animated cursor carets in custom inputs — keep coding inputs instant and crisp.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Cursor MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Perplexity</strong> — Citation-speed clarity — crisp stage-by-stage research progress, instant source pill grounding, and restrained tabular scanability. (<code>max 300ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Perplexity (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Citation-speed clarity — crisp stage-by-stage research progress, instant source pill grounding, and restrained tabular scanability.
- Tempo ladder: press 70ms | micro 130ms | enter 170ms | panel 240ms | hard max 300ms
- Curves: enter cubic-bezier(0.16, 1, 0.3, 1) | move cubic-bezier(0.65, 0, 0.35, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot)
  * Popover / menu: Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot)
  * State button: Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump)
  * Error / rejection: NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble)
  * Toast / alert: Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`)
  * Accordion: Measured editorial `grid-template-rows` glide (`240ms quart-out`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide)
  * Scroll choreography: AI/Feed `36px` smart scroll lock — instant auto-unlock when user scrolls upward
  * Data & feed updates: `tabular-nums` single-digit vertical roll (`240–300ms`) with locked decimal/column alignment
  * Gesture physics: Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + instant 2px focus ring
  * Toggles: Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap
  * Select / Datepicker: Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout
  * Upload / Dropzone: File Upload: subtle dragover border highlight + scaleX progress fill
  * Validation / Inline Error: Validation: instant semantic red ring flash + zero-jump inline message (never wobble)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Shortcut HUD: lightweight kbd badges with 0ms mode switching
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): SwiftUI smooth 220ms citation card push + stage progress bar scaleX + interactive pop
  * Android (Jetpack Compose): Compose HorizontalPager + 200ms source sheet reveal with instant focus management
  * MiniProgram (WXS / Skyline): WXSS stage checklist + instant citation pill drawer above env(safe-area-inset-bottom)
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Progressive Research Pipeline Pill (dynamic-pill): Advance discrete stages (`Searching -> Reading sources -> Synthesizing`) with clean crossfade (`170ms`) and `scaleX(...)` progress track (`240ms`), auto-collapsing finished step details smoothly once the answer stabilizes.
  2. Trigger-Anchored Citation Card (anchor-popover): Reveal the source preview card from `scale(0.97) translateY(-3px)` anchored directly to the hovered or clicked `[n]` citation badge (`170ms`), restoring focus to the pill on `Escape`.
  3. Non-Blocking Answer Stream (ai-stream): Stream synthesis tokens softly without disturbing the pinned top source strip; release scroll lock instantaneously past `36px` upward user scroll.
- Do NOT animate:
  - Reflowing the horizontal source row mid-answer — allocate source slots calmly without jumping already-rendered domain cards.
  - Jumping scroll position when users expand related follow-up questions — keep anchors predictable (`0ms` jump protection).
  - Wobbly error shakes on empty searches — flash crisp border/inline cue cleanly (`border-flash`).
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Perplexity MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>v0 (Vercel AI)</strong> — Generative UI materialization — soft blur-to-sharp preview emergence, 0ms Preview/Code swaps, and Sonner craft discipline. (<code>max 320ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match v0 (Vercel AI) (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Generative UI materialization — soft blur-to-sharp preview emergence, 0ms Preview/Code swaps, and Sonner craft discipline.
- Tempo ladder: press 75ms | micro 140ms | enter 220ms | panel 260ms | hard max 320ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.65, 0, 0.35, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot)
  * Popover / menu: Silky blur-morph reveal (`scale(0.92)` + `blur(5px -> 0)` with heavily damped curve)
  * State button: Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump)
  * Error / rejection: NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble)
  * Toast / alert: 3-layer depth-stacked Sonner cards (`scale 1 / 0.95 / 0.90` expanding cleanly on hover)
  * Accordion: Soft blur-to-clear inner copy reveal (`blur(3px -> 0)`) inside `grid-template-rows` + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide)
  * Scroll choreography: AI/Feed `36px` smart scroll lock — instant auto-unlock when user scrolls upward
  * Data & feed updates: Soft blur-to-sharp generative emergence (`blur(4–8px)->0` + `opacity` for AI output/UI)
  * Gesture physics: Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + 140ms smooth focus ring tint
  * Toggles: Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap
  * Select / Datepicker: Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 0ms track scrub + crisp button press detent
  * Upload / Dropzone: File Upload: subtle dragover border highlight + scaleX progress fill
  * Validation / Inline Error: Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Canvas Selection: 0ms marquee box & crisp selection bounds
  * Shortcut HUD: Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): Mobile companion preview: blur-to-sharp fade + 0ms Code/Preview switch + Bottom ActionSheet
  * Android (Jetpack Compose): Compose tween(260) generative preview crossfade + instant tab switch + safe edge insets
  * MiniProgram (WXS / Skyline): WebView component preview with 0ms code toggle + <=3 stacked Sonner toast limit
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Generative Blur-to-Sharp Reveal (ai-stream): Transition freshly generated preview containers from `opacity: 0; filter: blur(8px); transform: scale(0.985)` to crisp focus in `220ms` so streamed AST updates feel cohesive.
  2. Zero-Latency Preview / Code Swap (tabs-direction): Glide active indicator cleanly (`180ms`) while flipping between rendered Preview and source Code panels at `0ms`.
  3. Depth-Stacked Sonner Confirmations (toast-stack): Stack deploy/copy confirmations up to `3` layers (`scale 1 / 0.95 / 0.90`) collapsing smoothly when hovered.
- Do NOT animate:
  - Re-animating preview containers on `Preview / Code` switches — panel swaps MUST stay `0ms`.
  - Animating split-pane divider positions during pointer drag — keep `1:1` zero transition while dragging.
  - Bouncy hero gradients or decorative glowing blobs — undermines Geist monochrome tool feel.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · v0 (Vercel AI) MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Arc Browser</strong> — Spatial window depth — framed Peek previews that push parent space to scale(0.95), spring-glass overlays, and tactile Space shifts. (<code>max 340ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Arc Browser (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Spatial window depth — framed Peek previews that push parent space to scale(0.95), spring-glass overlays, and tactile Space shifts.
- Tempo ladder: press 80ms | micro 150ms | enter 240ms | panel 320ms | hard max 340ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.32, 0.72, 0, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound)
  * Popover / menu: Translucent spring pop (`scale(0.88)` + `backdrop-filter: blur(14px)` with elastic overshoot from trigger corner)
  * State button: Vertical blur-roll label swap (`±0.7em` + `blur(2.5px)` inside `grid-area: 1/1`, exit faster than enter)
  * Error / rejection: Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring
  * Toast / alert: Top-center Dynamic Island drop (`translateY(-14px) scale(0.90)` spring pill from top)
  * Accordion: Measured editorial `grid-template-rows` glide (`240ms quart-out`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Background canvas depth-scale regression (`scale(0.94–0.95)`) behind entering overlay/sheet
  * Scroll choreography: Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset)
  * Data & feed updates: Brief restrained cell/diff highlight flash (`180–360ms` background tint, zero reflow)
  * Gesture physics: `1:1` horizontal row/edge swipe (`touch-action: pan-y`), `>28%` commit or clean spring revert
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + 140ms smooth focus ring tint
  * Toggles: Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick
  * Select / Datepicker: Select/Datepicker: frosted spring-glass menu on Desktop; detent sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 drag + weighted thumb detent & release settle
  * Upload / Dropzone: File Upload: 0ms optimistic attachment preview + scaleX transfer indicator
  * Validation / Inline Error: Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: DnD Reorder: tactile scale(1.03) lift + soft elevation + damped slot settle
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops
  * 3D & material boundary: Frozen frosted translucent surfaces + specular hairlines over rich backdrops
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): Arc Search Mobile: modal-scale-down scale(0.95) parent Peek + spring-glass pill + swipe-edge navigation
  * Android (Jetpack Compose): Compose graphicsLayer scale(0.95) backdrop depth + predictive back gesture continuity
  * MiniProgram (WXS / Skyline): WXSS Peek card scale(0.95) parent depth wrapper + 0ms top-16vh space filter switcher
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Framed Peek Depth Modal (shared-element): Transition parent container to `transform: scale(0.95); opacity: 0.72` while foreground Peek card enters from `scale(0.94) translate3d(0, 16px, 0)` over `320ms cubic-bezier(0.32, 0.72, 0, 1)` with `inert` on background controls.
  2. Spring-Glass Space Overlay (anchor-popover): Launch site/command popovers from `scale(0.90)` with static `backdrop-filter: blur(20px) saturate(185%)` and subtle spring overshoot (`240ms`).
  3. Directional Space Indicator (tabs-direction): Glide Space tabs (`Personal / Work / Research`) horizontally via `transform` (`240ms`) while switching pinned context cleanly.
- Do NOT animate:
  - Mutating `backdrop-filter` pixel blur radius across frames — causes heavy GPU repaints on HiDPI laptops.
  - Slow `> 400ms` tab switching between active browser views — keep active workspace switching snappy (`<= 240ms`).
  - Leaving background parent buttons focusable while Peek is open — always apply `inert` to scaled-back canvas.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Arc Browser MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Family App</strong> — Design-engineering micro-interaction benchmark — fluid-height trays, zero-jump state buttons, and soft continuous pill morphs. (<code>max 380ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Family App (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Design-engineering micro-interaction benchmark — fluid-height trays, zero-jump state buttons, and soft continuous pill morphs.
- Tempo ladder: press 80ms | micro 160ms | enter 240ms | panel 320ms | hard max 380ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.32, 0.72, 0, 1) | exit cubic-bezier(0.4, 0, 1, 1) (spring response 0.32s, damping 0.86)
- Core controls & overlay mechanics:
  * Press: Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound)
  * Popover / menu: Silky blur-morph reveal (`scale(0.92)` + `blur(5px -> 0)` with heavily damped curve)
  * State button: Vertical blur-roll label swap (`±0.7em` + `blur(2.5px)` inside `grid-area: 1/1`, exit faster than enter)
  * Error / rejection: Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring
  * Toast / alert: 3-layer depth-stacked Sonner cards (`scale 1 / 0.95 / 0.90` expanding cleanly on hover)
  * Accordion: Soft blur-to-clear inner copy reveal (`blur(3px -> 0)`) inside `grid-template-rows` + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit)
  * Scroll choreography: AI/Feed `36px` smart scroll lock — instant auto-unlock when user scrolls upward
  * Data & feed updates: `tabular-nums` single-digit vertical roll (`240–300ms`) with locked decimal/column alignment
  * Gesture physics: Velocity-projected multi-detent bottom/peek sheet (`pos + v * 140ms`) with `inert` scrim
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + 140ms smooth focus ring tint
  * Toggles: Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick
  * Select / Datepicker: Select/Datepicker: frosted spring-glass menu on Desktop; detent sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 drag + weighted thumb detent & release settle
  * Upload / Dropzone: File Upload: 0ms optimistic attachment preview + scaleX transfer indicator
  * Validation / Inline Error: Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Inline keyboard hints only
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): Family iOS benchmark: fluid-height UIViewPropertyAnimator tray + numeric blur roll + haptic micro-ticks
  * Android (Jetpack Compose): Compose animateContentSize(spring(0.85f)) tray + zero-shift AnimatedContent state buttons
  * MiniProgram (WXS / Skyline): WXSS grid-template-rows fluid tray + stacked <=3 notification layer + safe-area bottom tray
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Fluid-Height Multi-Step Tray (fluid-height): Measure an inner content wrapper via `ResizeObserver` and transition outer container smoothly over `300–320ms cubic-bezier(0.32, 0.72, 0, 1)` as users step between views (e.g., Review -> Confirm -> Receipt).
  2. Zero-Width-Jump State Button (state-button): Stack all 4 states inside `display: inline-grid` (`grid-area: 1 / 1`); outgoing label translates `-0.7em` + `blur(2px)` in `160ms`, incoming label enters from `+0.7em` in `240ms`.
  3. Continuous Dynamic Pill (dynamic-pill): Transition status indicators (`Idle -> Processing -> Confirmed`) inside one continuous pill geometry (`240ms`) with subtle status-dot pulse and crisp copy crossfade.
- Do NOT animate:
  - Initial height unfold from `0px` on first mount — fluid containers must open silently at their natural first-frame height.
  - Button width resizing when swapping labels — never animate `width` across loading/success states; stack in CSS Grid.
  - Rapid keyboard/PIN digit entry — digits register immediately (`0ms`) with crisp tactile dot feedback only.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Family App MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>WeChat (微信)</strong> — Native Chinese mobile restraint — 1:1 edge-back swipe, damped pull-to-refresh, crisp action sheets, and 60fps MiniProgram WXSS discipline. (<code>max 360ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match WeChat (微信) (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Native Chinese mobile restraint — 1:1 edge-back swipe, damped pull-to-refresh, crisp action sheets, and 60fps MiniProgram WXSS discipline.
- Tempo ladder: press 75ms | micro 150ms | enter 240ms | panel 300ms | hard max 360ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.32, 0.72, 0, 1) | exit cubic-bezier(0.4, 0, 1, 1) (spring response 0.3s, damping 0.92, rubber-band c=0.55)
- Core controls & overlay mechanics:
  * Press: Flat tonal surface press (gentle contrast darken, minimal/zero scale shift)
  * Popover / menu: Clean mechanical vertical drop (ZERO scale — critically damped `translateY(-10px -> 0)` sheet drop)
  * State button: Direct flat icon/label replacement (`100ms` crisp swap, no slide or blur)
  * Error / rejection: NO shake — centered dark HUD alert capsule (`scale(0.94)` crisp fade)
  * Toast / alert: Centered dark translucent HUD capsule (`scale(0.94) -> 1`, `160ms`, native mobile pattern)
  * Accordion: Critically damped mechanical slide (`260ms cubic-bezier(0.32, 0.72, 0, 1)`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit)
  * Scroll choreography: Velocity-locked vertical/horizontal snap paging (`1:1` drag, crisp decelerated lock)
  * Data & feed updates: `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network
  * Gesture physics: `1:1` horizontal row/edge swipe (`touch-action: pan-y`), `>28%` commit or clean spring revert
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms typing + soft surface fill tint & crisp hairline focus
  * Toggles: Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble
  * Select / Datepicker: Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 0ms track scrub + crisp button press detent
  * Upload / Dropzone: File Upload: compositor scaleX progress bar (no width reflow)
  * Validation / Inline Error: Validation: centered dark HUD alert + inline focus scroll (zero widget shake)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Inline keyboard hints only
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): UIKit native navigation push (300ms critical-damp) + UIAlertController ActionSheet + edge swipe-back
  * Android (Jetpack Compose): Jetpack Material bottom sheet (280ms FastOutSlowIn) + centered translucent Toast HUD
  * MiniProgram (WXS / Skyline): WeChat WXS / Skyline worklet (STRICT 0 setData inside touchmove) + padding-bottom: env(safe-area-inset-bottom)
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. 1:1 Edge-Back Gesture (edge-back): Activate from left `24px` screen edge; track horizontal drag `1:1` (`transition: none`) while revealing underlying page at `0.3×` parallax offset.
  2. Safe-Area Bottom ActionSheet (bottom-sheet): Slide sheet up from `translate3d(0, 100%, 0)` in `300ms cubic-bezier(0.32, 0.72, 0, 1)` with `200ms` backdrop fade (`0 -> 0.5`).
  3. Damped Pull-to-Refresh (pull-refresh): Apply hyperbolic damping (`c = 0.55`) past scroll top `0`, triggering refresh cleanly past `64px` effective pull with a compact 3-dot progress indicator, then settling smoothly back in `280ms`.
- Do NOT animate:
  - Calling `setData` / `setState` on every `touchmove` frame — guarantees frame drops and sluggish gesture lag in Mini Programs and mobile browsers.
  - Bottom tab switching (`Chats / Contacts / Discover / Me`) — MUST swap at `0ms` instantaneously with zero slide delay.
  - Bare `:hover` rules on mobile touch webviews — causes stuck grey bars after tapping rows.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · WeChat (微信) MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Xiaohongshu (小红书)</strong> — Media-first shared continuity — card-to-detail zoom, crisp double-tap heart burst, elastic image pager, and fast comment sheets. (<code>max 380ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Xiaohongshu (小红书) (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Media-first shared continuity — card-to-detail zoom, crisp double-tap heart burst, elastic image pager, and fast comment sheets.
- Tempo ladder: press 75ms | micro 150ms | enter 240ms | panel 320ms | hard max 380ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.32, 0.72, 0, 1) | exit cubic-bezier(0.4, 0, 1, 1) (spring response 0.3s, damping 0.76, rubber-band c=0.55)
- Core controls & overlay mechanics:
  * Press: Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound)
  * Popover / menu: Playful chunky hop (`scale(0.86) translateY(-10px) rotate(-1.5deg)` -> elastic bounce settle)
  * State button: 3D key-lip compress + energetic spring pop (`scale(1 -> 1.06 -> 1)`) upon success
  * Error / rejection: NO shake — centered dark HUD alert capsule (`scale(0.94)` crisp fade)
  * Toast / alert: Centered dark translucent HUD capsule (`scale(0.94) -> 1`, `160ms`, native mobile pattern)
  * Accordion: Measured editorial `grid-template-rows` glide (`240ms quart-out`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Continuous shared-element / framed Peek continuity (`300–340ms` scale + translate morph)
  * Scroll choreography: Velocity-locked vertical/horizontal snap paging (`1:1` drag, crisp decelerated lock)
  * Data & feed updates: `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network
  * Gesture physics: Velocity-projected multi-detent bottom/peek sheet (`pos + v * 140ms`) with `inert` scrim
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms typing + soft surface fill tint & crisp hairline focus
  * Toggles: Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick
  * Select / Datepicker: Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 0ms track scrub + crisp button press detent
  * Upload / Dropzone: File Upload: 0ms optimistic attachment preview + scaleX transfer indicator
  * Validation / Inline Error: Validation: centered dark HUD alert + inline focus scroll (zero widget shake)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Inline keyboard hints only
  * 3D & material boundary: Hero/Showcase artifacts ONLY (±10deg clamped); strictly OFF inside forms/tables
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): iOS MatchedGeometryEffect masonry card -> detail zoom + Hero carousel + Bottom comment detent
  * Android (Jetpack Compose): Compose SharedTransitionLayout image hero + NestedScroll comment bottom sheet
  * MiniProgram (WXS / Skyline): Skyline shared-element card hero + WXS optimistic double-tap heart burst (0ms lag)
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Waterfall-to-Detail Continuity (shared-element): Pair the feed card cover and detail media frame via native View Transitions (`view-transition-name` handed off cleanly without duplicate names alive simultaneously) or FLIP `scale`/`translate` over `300–320ms`.
  2. Crisp Heart & Collect Micro-Pop (heart-burst-tap): On click or double-tap on media, animate heart icon scale (`0.85 -> 1.2 -> 1`, `220ms`) and immediately increment the adjacent `tabular-nums` counter (`0ms` optimistic UI—never wait for network round-trip).
  3. Elastic Multi-Photo Pager (rubber-band): Snap horizontally between carousel slides with `touch-action: pan-y` and velocity handoff; past first/last photo, apply hyperbolic rubber-band resistance (`c = 0.55`) and `320ms` rebound on release.
- Do NOT animate:
  - Staggered fade-in on infinite-scroll masonry cards — makes fast scrolling feel sluggish and hides content behind blank fades.
  - Waiting for API response before toggling Like/Collect — social taps must respond optimistically in `0ms`.
  - Animating aspect-ratio or height after images decode — always lock box dimensions upfront.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Xiaohongshu (小红书) MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>TikTok (抖音)</strong> — Full-bleed vertical snap momentum — 1:1 swipe paging, rapid multi-tap heart burst, and hyperbolic boundary damping. (<code>max 380ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match TikTok (抖音) (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Full-bleed vertical snap momentum — 1:1 swipe paging, rapid multi-tap heart burst, and hyperbolic boundary damping.
- Tempo ladder: press 75ms | micro 150ms | enter 240ms | panel 320ms | hard max 380ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.32, 0.72, 0, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound)
  * Popover / menu: Playful chunky hop (`scale(0.86) translateY(-10px) rotate(-1.5deg)` -> elastic bounce settle)
  * State button: 3D key-lip compress + energetic spring pop (`scale(1 -> 1.06 -> 1)`) upon success
  * Error / rejection: NO shake — centered dark HUD alert capsule (`scale(0.94)` crisp fade)
  * Toast / alert: Centered dark translucent HUD capsule (`scale(0.94) -> 1`, `160ms`, native mobile pattern)
  * Accordion: Critically damped mechanical slide (`260ms cubic-bezier(0.32, 0.72, 0, 1)`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit)
  * Scroll choreography: Velocity-locked vertical/horizontal snap paging (`1:1` drag, crisp decelerated lock)
  * Data & feed updates: `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network
  * Gesture physics: Hyperbolic boundary resistance (`c=0.55`: `(x*0.55*dim)/(dim+0.55*|x|)`) + `pointercancel` rollback
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms typing + soft surface fill tint & crisp hairline focus
  * Toggles: Switch/Checkbox/Radio: chunky 3D detent + elastic pop feedback
  * Select / Datepicker: Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 drag + weighted thumb detent & release settle
  * Upload / Dropzone: File Upload: 0ms optimistic attachment preview + scaleX transfer indicator
  * Validation / Inline Error: Validation: centered dark HUD alert + inline focus scroll (zero widget shake)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Inline keyboard hints only
  * 3D & material boundary: Hero/Showcase artifacts ONLY (±10deg clamped); strictly OFF inside forms/tables
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): iOS UIPageViewController / UIScrollView isPagingEnabled 1:1 vertical snap + rapid multi-tap heart overlay
  * Android (Jetpack Compose): Compose VerticalPager 120Hz settle + hardware-accelerated heart burst particle fade
  * MiniProgram (WXS / Skyline): Skyline swiper vertical=true 1:1 snap + WXS double-tap optimistic count (zero setData per frame)
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Vertical Velocity-Snap Paging (snap-sheet): Track swipe distance `1:1` and commit next/prev slide via `transform: translate3d(0, calc(var(--idx) * -100%), 0)` (`320ms`) once threshold (`>22%` or velocity flick) passes; handle `pointercancel` cleanly.
  2. Multi-Tap Optimistic Heart Burst (heart-burst-tap): Fire `0ms` optimistic crimson fill + `scale(0.85 -> 1.24 -> 1)` bounce (`200ms`) and immediately increment adjacent `tabular-nums` counter.
  3. Hyperbolic Feed Boundary (rubber-band): Apply `c = 0.55` damping when pulling past reel `#1` (`offset = (|x| * 0.55 * dim) / (dim + 0.55 * |x|)`) with clean `320ms` spring return.
- Do NOT animate:
  - Scrubbing video timeline bar with CSS transition — scrubbing MUST stay `1:1` (`transition: none`).
  - Continuous pulsing/bouncing on right-rail Share icons — distracting over fullscreen video; reserve energy for active likes/follows.
  - Using `touchmove` `setState`/`setData` on Mini Programs / H5 — always update CSS variables directly on the UI thread.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · TikTok (抖音) MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Telegram</strong> — 120fps messaging elasticity — upward spring bubble send launch, instant emoji reaction pop, and 1:1 swipe-to-reply. (<code>max 300ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Telegram (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: 120fps messaging elasticity — upward spring bubble send launch, instant emoji reaction pop, and 1:1 swipe-to-reply.
- Tempo ladder: press 70ms | micro 140ms | enter 220ms | panel 280ms | hard max 300ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.34, 1.22, 0.64, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound)
  * Popover / menu: Translucent spring pop (`scale(0.88)` + `backdrop-filter: blur(14px)` with elastic overshoot from trigger corner)
  * State button: Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise)
  * Error / rejection: Classic iOS 3-cycle rapid damped horizontal passcode shake (`±9px -> ±6px -> ±3px`, `400ms`)
  * Toast / alert: Top-center Dynamic Island drop (`translateY(-14px) scale(0.90)` spring pill from top)
  * Accordion: Critically damped mechanical slide (`260ms cubic-bezier(0.32, 0.72, 0, 1)`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit)
  * Scroll choreography: Velocity-locked vertical/horizontal snap paging (`1:1` drag, crisp decelerated lock)
  * Data & feed updates: `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network
  * Gesture physics: `1:1` horizontal row/edge swipe (`touch-action: pan-y`), `>28%` commit or clean spring revert
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + 140ms smooth focus ring tint
  * Toggles: Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble
  * Select / Datepicker: Select/Datepicker: frosted spring-glass menu on Desktop; detent sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 drag + weighted thumb detent & release settle
  * Upload / Dropzone: File Upload: compositor scaleX progress bar (no width reflow)
  * Validation / Inline Error: Validation: smooth inline Grid errors on text fields; 3-cycle damped shake only on wrong OTP/PIN
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Shortcut HUD: lightweight kbd badges with 0ms mode switching
  * 3D & material boundary: Frozen frosted translucent surfaces + specular hairlines over rich backdrops
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): Telegram 120fps CADisplayLink message bubble upward spring launch + frosted spring-glass menus + c=0.55
  * Android (Jetpack Compose): Compose spring(dampingRatio = 0.76f) bubble insert + 1:1 swipe-to-reply row threshold
  * MiniProgram (WXS / Skyline): WXSS cubic-bezier(0.34,1.24,0.64,1) bubble entry + touch-action: pan-y swipe row + safe-area composer
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Optimistic Bubble Launch (toast-stack): Insert newly sent messages at `0ms` animating smoothly from `translate3d(0, 14px, 0) scale(0.92)` -> `1` over `220ms cubic-bezier(0.34, 1.22, 0.64, 1)` while auto-scrolling cleanly only if near bottom.
  2. 1:1 Swipe-to-Reply Row (swipe-action): Track horizontal bubble drag `1:1` (`touch-action: pan-y`), latch reply badge past `56px` drag, and rebound cleanly in `240ms` on release.
  3. Reaction Micro-Burst (heart-burst-tap): Pop added emoji counters `0.86 -> 1.20 -> 1` (`180ms`) with `tabular-nums` alignment so bubble height never jitters.
- Do NOT animate:
  - Waiting on network round-trip before animating bubble appearance — breaks chat immediacy.
  - Switching between chats in the sidebar list — switch threads instantaneously at `0ms`.
  - Auto-playing looping animated stickers uncontrollably under reduced motion — respect user accessibility preferences immediately.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Telegram MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Lark (飞书)</strong> — Enterprise collaboration crispness — 0ms Bitable/view switches, 2px Kanban drop lines, and restrained live-sync cell flashes. (<code>max 300ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Lark (飞书) (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Enterprise collaboration crispness — 0ms Bitable/view switches, 2px Kanban drop lines, and restrained live-sync cell flashes.
- Tempo ladder: press 70ms | micro 130ms | enter 170ms | panel 240ms | hard max 300ms
- Curves: enter cubic-bezier(0.16, 1, 0.3, 1) | move cubic-bezier(0.65, 0, 0.35, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot)
  * Popover / menu: Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot)
  * State button: Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump)
  * Error / rejection: NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble)
  * Toast / alert: Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`)
  * Accordion: Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Background canvas depth-scale regression (`scale(0.94–0.95)`) behind entering overlay/sheet
  * Scroll choreography: Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset)
  * Data & feed updates: Brief restrained cell/diff highlight flash (`180–360ms` background tint, zero reflow)
  * Gesture physics: Lifted card elevation + `0ms` crisp `2px` drop-line slot snapping
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + instant 2px focus ring
  * Toggles: Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap
  * Select / Datepicker: Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout
  * Upload / Dropzone: File Upload: compositor scaleX progress bar (no width reflow)
  * Validation / Inline Error: Validation: instant semantic red ring flash + zero-jump inline message (never wobble)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line
  * Selection: Canvas Selection: 0ms marquee box & crisp selection bounds
  * Shortcut HUD: Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): Native collaborative sheet push + instant Bitable view toggle + restrained 360ms remote update cell tint
  * Android (Jetpack Compose): Compose fast tween(180) workspace drawer + crisp 2dp drop-line Kanban reorder
  * MiniProgram (WXS / Skyline): WXSS zero-shuffle table sort (0ms) + 2px Kanban insertion indicator + safe-area approval footer
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Multiplayer Live-Update Cell Flash (state-button): When a task advances status or remote sync mutates a field, pulse a calm `320ms` soft blue highlight tint (`rgba(51, 112, 255, 0.16) -> transparent`) with `0px` reflow instead of jittering numbers or popping confetti.
  2. Crisp Kanban & Row Drag-Reorder (drag-reorder): Render an immediate `2px` accent drop indicator between target rows/columns (`0ms` snap) and settle moved cards cleanly within `220ms`.
  3. Zero-Delay Multi-View Switch (tabs-direction): Swap `Table / Kanban / Gantt / Gallery` views instantaneously (`0ms`), animating only the `140ms` tab underline indicator.
- Do NOT animate:
  - Sorting or filtering 1,000-row Base spreadsheets with FLIP transitions — causes massive DOM thrash; apply `0ms` instant updates.
  - IM channel or doc tree switching — must switch at `0ms` instantaneously.
  - Error shaking on compact table inputs — highlight border calmly (`border-flash`) without misaligning grid columns.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Lark (飞书) MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Things 3</strong> — Tactile list craftsmanship — inline card unfold expansion, crisp checkbox spring ticks, and physical Magic Plus momentum. (<code>max 360ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Things 3 (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Tactile list craftsmanship — inline card unfold expansion, crisp checkbox spring ticks, and physical Magic Plus momentum.
- Tempo ladder: press 80ms | micro 150ms | enter 240ms | panel 300ms | hard max 360ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.32, 0.72, 0, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound)
  * Popover / menu: Silky blur-morph reveal (`scale(0.92)` + `blur(5px -> 0)` with heavily damped curve)
  * State button: Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise)
  * Error / rejection: Classic iOS 3-cycle rapid damped horizontal passcode shake (`±9px -> ±6px -> ±3px`, `400ms`)
  * Toast / alert: Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`)
  * Accordion: Spring-weighted unfold (`320ms` subtle overshoot + lively chevron flip) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit)
  * Scroll choreography: Zero decorative scroll reveals — 100% native instant scrolling across dense UI
  * Data & feed updates: `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network
  * Gesture physics: Lifted card elevation + `0ms` crisp `2px` drop-line slot snapping
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + 140ms smooth focus ring tint
  * Toggles: Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick
  * Select / Datepicker: Select/Datepicker: subtle 3D fold list on Desktop; ActionSheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 drag + weighted thumb detent & release settle
  * Upload / Dropzone: File Upload: compositor scaleX progress bar (no width reflow)
  * Validation / Inline Error: Validation: smooth inline Grid errors on text fields; 3-cycle damped shake only on wrong OTP/PIN
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: DnD Reorder: tactile scale(1.03) lift + soft elevation + damped slot settle
  * Selection: Block Selection: quiet 150ms stealth handles revealed strictly on row hover/focus
  * Shortcut HUD: Shortcut HUD: lightweight kbd badges with 0ms mode switching
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): SwiftUI inline row unfold + Magic Plus draggable spring drop target + gentle checkbox tick pop
  * Android (Jetpack Compose): Compose animateContentSize task expansion + haptic drag-and-drop list reorder
  * MiniProgram (WXS / Skyline): WXSS grid-template-rows task detail unfold + physical card elevation lift on long-press drag
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Inline Card Unfold Morph (accordion): Smoothly open clicked row metadata via `grid-template-rows: 0fr -> 1fr` (`280ms cubic-bezier(0.32, 0.72, 0, 1)`) while elevating the active card with clean resting border contrast, toggling `inert` cleanly when closed.
  2. Tactile Checkbox Pop (tap-feedback): On toggle, pop checkmark box `scale(0.86 -> 1.14 -> 1)` in `180ms` with instant color state change (`0ms` optimistic response).
  3. Lifted Drag & Drop Reorder (drag-reorder): Lift dragged row gently (`scale(1.02)` + crisp drop shadow) while showing a steady `2px` accent insertion guide between sibling rows (`0ms` slot snap).
- Do NOT animate:
  - Immediately deleting/hiding checked rows while user is still clicking down a list — causes misclicks on adjacent items.
  - Scrolling sidebar filters (`Inbox / Today / Anytime`) — switch views cleanly at `0ms`.
  - Direct `height` transitions on list items — always use `grid-template-rows` or measured wrappers.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Things 3 MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Vercel</strong> — Razor-sharp monochrome minimalism — 140–200ms hairline feedback, zero-bounce deployment transitions, and quiet log streaming. (<code>max 300ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Vercel (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Razor-sharp monochrome minimalism — 140–200ms hairline feedback, zero-bounce deployment transitions, and quiet log streaming.
- Tempo ladder: press 75ms | micro 140ms | enter 180ms | panel 240ms | hard max 300ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.65, 0, 0.35, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot)
  * Popover / menu: Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot)
  * State button: Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump)
  * Error / rejection: NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble)
  * Toast / alert: 3-layer depth-stacked Sonner cards (`scale 1 / 0.95 / 0.90` expanding cleanly on hover)
  * Accordion: Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Instant `0ms` route & sidebar view swap (zero page-level transition latency)
  * Scroll choreography: Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset)
  * Data & feed updates: `0ms` instant sorting, search filtering, and dense row focus updates
  * Gesture physics: Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + instant 2px focus ring
  * Toggles: Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap
  * Select / Datepicker: Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 0ms track scrub + crisp button press detent
  * Upload / Dropzone: File Upload: compositor scaleX progress bar (no width reflow)
  * Validation / Inline Error: Validation: instant semantic red ring flash + zero-jump inline message (never wobble)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): Mobile dashboard web/PWA: crisp <=240ms hairline fades + 0ms tab/log stream switches
  * Android (Jetpack Compose): Compose monochrome bottom sheet + 36dp smart scroll lock on build logs
  * MiniProgram (WXS / Skyline): WXSS crisp 160ms hairline state transitions + 0ms route/deployment status tab switches
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Zero-Jump Deploy & Copy Button (state-button): Stack `idle / loading / success / error` inside one CSS Grid cell (`grid-area: 1 / 1`) with `140ms` exit / `180ms` enter and `>= 400ms` min loading guard.
  2. Directional Hover & Active Tab Pill (tabs-direction): Glide a subtle neutral pill or hairline underline between adjacent project tabs (`Overview / Deployments / Logs / Settings`) using `transform` (`180ms cubic-bezier(0.22, 1, 0.36, 1)`), while swapping tab content immediately (`0ms`).
  3. Stacked Notification Toasts (toast-stack): Stack up to `3` crisp Geist/Sonner-style notifications with front-to-back depth scaling (`1`, `0.95`, `0.90`), expanding cleanly on hover and dismissing smoothly via horizontal swipe.
- Do NOT animate:
  - Build log line re-renders or fighting upward scroll — respect reader scroll position immediately.
  - Tab content body transitions — keep tab panel swaps instant (`0ms`); animate only the indicator pill.
  - Search / environment-variable filtering — update rows at `0ms`.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Vercel MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Raycast</strong> — Sub-160ms command HUD velocity — instant keyboard focus, crisp directional panel push, and zero frame latency for power users. (<code>max 240ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Raycast (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Sub-160ms command HUD velocity — instant keyboard focus, crisp directional panel push, and zero frame latency for power users.
- Tempo ladder: press 65ms | micro 110ms | enter 150ms | panel 200ms | hard max 240ms
- Curves: enter cubic-bezier(0.16, 1, 0.3, 1) | move cubic-bezier(0.22, 1, 0.36, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot)
  * Popover / menu: Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot)
  * State button: Direct flat icon/label replacement (`100ms` crisp swap, no slide or blur)
  * Error / rejection: NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble)
  * Toast / alert: Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`)
  * Accordion: Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Instant `0ms` route & sidebar view swap (zero page-level transition latency)
  * Scroll choreography: Zero decorative scroll reveals — 100% native instant scrolling across dense UI
  * Data & feed updates: `0ms` instant sorting, search filtering, and dense row focus updates
  * Gesture physics: Keyboard/pointer precision first — zero drag-gesture intercept overhead
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + instant 2px focus ring
  * Toggles: Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap
  * Select / Datepicker: Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 0ms track scrub + crisp button press detent
  * Upload / Dropzone: File Upload: compositor scaleX progress bar (no width reflow)
  * Validation / Inline Error: Validation: instant semantic red ring flash + zero-jump inline message (never wobble)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): Raycast iOS Companion: 0ms keyboard search list filter + top-anchored command drawer
  * Android (Jetpack Compose): Tablet/Mobile quick launcher: 140ms directional panel push + 0ms key navigation
  * MiniProgram (WXS / Skyline): Desktop-first pattern: 16vh anchored launcher + 0ms arrow selection & query filtering
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Ultra-Fast Command HUD (command-palette): Pin top anchor at `min(16vh, 110px)` so filtering down to 1 item never shifts the search input vertically.
  2. Bottom-Right `⌘K` Action Popover (anchor-popover): Anchor `transform-origin: bottom right` right above the Actions footer button, entering from `scale(0.97) translateY(6px)` in `150ms`.
  3. Compact Footer HUD Toast (toast-stack): Replace the footer status strip briefly (`150ms` fade + `4px` rise) with crisp confirmation (`Copied to Clipboard`, `Extension Installed`) without spawning tall floating banners over results.
- Do NOT animate:
  - Arrow-key selection highlight chasing down the list — MUST snap at `0ms` so holding `ArrowDown` stays razor-responsive.
  - Live query filtering or extension search list reflow — `0ms` instant updates only.
  - Elastic spring bounce or slow `> 240ms` modal reveals — breaks launcher velocity.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Raycast MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Airbnb</strong> — Warm hospitality choreography — fluid card-to-listing continuity, tactile filter sheets, and calm photography-first poise. (<code>max 400ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Airbnb (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Warm hospitality choreography — fluid card-to-listing continuity, tactile filter sheets, and calm photography-first poise.
- Tempo ladder: press 85ms | micro 160ms | enter 250ms | panel 340ms | hard max 400ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.32, 0.72, 0, 1) | exit cubic-bezier(0.4, 0, 1, 1) (spring response 0.34s, damping 0.84, rubber-band c=0.55)
- Core controls & overlay mechanics:
  * Press: Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound)
  * Popover / menu: Translucent spring pop (`scale(0.88)` + `backdrop-filter: blur(14px)` with elastic overshoot from trigger corner)
  * State button: Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise)
  * Error / rejection: Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring
  * Toast / alert: Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`)
  * Accordion: Measured editorial `grid-template-rows` glide (`240ms quart-out`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Continuous shared-element / framed Peek continuity (`300–340ms` scale + translate morph)
  * Scroll choreography: Once-only scroll narrative reveal (`translateY(16px)` + `opacity`, `<=45ms` stagger cap)
  * Data & feed updates: `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network
  * Gesture physics: Velocity-projected multi-detent bottom/peek sheet (`pos + v * 140ms`) with `inert` scrim
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms typing + compact floating/lifting label transform (translateY + scale)
  * Toggles: Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick
  * Select / Datepicker: Select/Datepicker: frosted spring-glass menu on Desktop; detent sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout
  * Upload / Dropzone: File Upload: 0ms optimistic attachment preview + scaleX transfer indicator
  * Validation / Inline Error: Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Inline keyboard hints only
  * 3D & material boundary: Hero/Showcase artifacts ONLY (±10deg clamped); strictly OFF inside forms/tables
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): Shared-element listing photo transition + spring-glass search filter sheet + optimistic wishlist pop
  * Android (Jetpack Compose): Compose SharedElement card hero + ModalBottomSheet guest/date picker with safe insets
  * MiniProgram (WXS / Skyline): Skyline hero photo zoom + WXS horizontal gallery pager + env(safe-area-inset-bottom) booking bar
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Listing & Search Pill Continuity (shared-element): Transition compact top search pill into expanded Who/When/Where bar cleanly (`280–320ms`), keeping focus cleanly inside the chosen field.
  2. Map & Listing Detent Sheet (snap-sheet): Glide the listing drawer smoothly across map peek (`18%`), half (`55%`), and full (`92%`) stops with `1:1` drag tracking (`transition: none`) and velocity projection on release (`340ms` settle).
  3. Spring-Glass Date & Guest Popover (anchor-popover): Open calendar, filter, and guest menus from `scale(0.91) translateY(-6px)` aligned to the clicked trigger segment with `spring-glass` lightness (`250ms cubic-bezier(0.34, 1.32, 0.64, 1)`, static `backdrop-filter: blur(22px) saturate(190%)` over translucent warm/dark surface), restoring focus on `Escape`.
- Do NOT animate:
  - Calendar month typing or guest stepper rapid clicks — counts update immediately (`0ms`) without queuing animations.
  - Heavy card elevation jumps across dense search grids — keep resting cards grounded so photos stand out.
  - Blocking map pan/zoom while bottom sheet settles — keep map and sheet gestures cleanly interruptible.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Airbnb MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Spotify</strong> — Dark tactile media flow — 80ms play/like press detents, continuous Now Playing expand, and rhythmic zero-reflow equalizer bars. (<code>max 380ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Spotify (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Dark tactile media flow — 80ms play/like press detents, continuous Now Playing expand, and rhythmic zero-reflow equalizer bars.
- Tempo ladder: press 80ms | micro 150ms | enter 220ms | panel 320ms | hard max 380ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.32, 0.72, 0, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound)
  * Popover / menu: Clean mechanical vertical drop (ZERO scale — critically damped `translateY(-10px -> 0)` sheet drop)
  * State button: Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump)
  * Error / rejection: NO shake — quiet color/opacity transition into calm inline retry state
  * Toast / alert: Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`)
  * Accordion: Critically damped mechanical slide (`260ms cubic-bezier(0.32, 0.72, 0, 1)`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Continuous shared-element / framed Peek continuity (`300–340ms` scale + translate morph)
  * Scroll choreography: Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset)
  * Data & feed updates: `0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network
  * Gesture physics: Hyperbolic boundary resistance (`c=0.55`: `(x*0.55*dim)/(dim+0.55*|x|)`) + `pointercancel` rollback
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms typing + soft surface fill tint & crisp hairline focus
  * Toggles: Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick
  * Select / Datepicker: Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout
  * Upload / Dropzone: File Upload: compositor scaleX progress bar (no width reflow)
  * Validation / Inline Error: Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Shortcut HUD: lightweight kbd badges with 0ms mode switching
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): UIKit 80ms play/like press detent + interactive swipe-up Now Playing mini-bar -> fullscreen sheet
  * Android (Jetpack Compose): Compose BottomSheetScaffold mini-player expand + 60fps scaleY equalizer bars
  * MiniProgram (WXS / Skyline): WXSS compositor scaleY visualizer + 80ms touch-bar play detent + safe-area player bar
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Tactile Play Button Reveal & Detent (play-button-detent): On album card hover (`@media (hover: hover)`), reveal the floating Play circle from `translate3d(0, 6px, 0)` + `opacity: 0` in `150ms ease-out`; scale cleanly to `1.04` on hover and `0.95` on press (`80ms`).
  2. Mini-Player to Now Playing Continuity (shared-element): Expand docked player into full artwork sheet in `320ms cubic-bezier(0.32, 0.72, 0, 1)` with interruptible drag-down dismissal on mobile.
  3. Zero-Reflow Playing Equalizer (voice-wave): Drive 3–5 miniature spectrum bars strictly with `transform: scaleY(var(--bar-h))` (`transform-origin: bottom`)—never mutate `height`.
- Do NOT animate:
  - Audio timeline & volume knob while dragging — MUST stay `1:1` instantaneous (`transition: none`) so scrubbing feels tight.
  - Playlist/album route switching — swap views immediately (`0ms`) without blocking transitions.
  - Mutating `height` per frame on spectrum bars — forces 60fps layout reflow; always use `transform: scaleY()`.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Spotify MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Notion</strong> — Quiet editorial workspace calm — 150–200ms stealth block controls, crisp toggle disclosures, and zero distraction while writing. (<code>max 300ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Notion (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Quiet editorial workspace calm — 150–200ms stealth block controls, crisp toggle disclosures, and zero distraction while writing.
- Tempo ladder: press 75ms | micro 150ms | enter 200ms | panel 240ms | hard max 300ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.65, 0, 0.35, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Flat tonal surface press (gentle contrast darken, minimal/zero scale shift)
  * Popover / menu: Editorial ink dissolve (ZERO scale zoom — pure `opacity: 0->1` + `blur(3px->0)` + `translateY(-2px)`)
  * State button: Direct flat icon/label replacement (`100ms` crisp swap, no slide or blur)
  * Error / rejection: NO shake — quiet color/opacity transition into calm inline retry state
  * Toast / alert: Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`)
  * Accordion: Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Instant `0ms` route & sidebar view swap (zero page-level transition latency)
  * Scroll choreography: Zero decorative scroll reveals — 100% native instant scrolling across dense UI
  * Data & feed updates: `0ms` instant sorting, search filtering, and dense row focus updates
  * Gesture physics: Lifted card elevation + `0ms` crisp `2px` drop-line slot snapping
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms typing + soft surface fill tint & crisp hairline focus
  * Toggles: Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble
  * Select / Datepicker: Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 0ms track scrub + crisp button press detent
  * Upload / Dropzone: File Upload: subtle dragover border highlight + scaleX progress fill
  * Validation / Inline Error: Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line
  * Selection: Block Selection: quiet 150ms stealth handles revealed strictly on row hover/focus
  * Shortcut HUD: Shortcut HUD: lightweight kbd badges with 0ms mode switching
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): Native block keyboard toolbar + quiet ink-dissolve slash menu + smooth toggle disclosure
  * Android (Jetpack Compose): Compose calm 150ms block handle reveal + 2dp horizontal insertion guide on drag
  * MiniProgram (WXS / Skyline): WXSS writing calm: zero ambient clutter + 0ms page nav + grid-template-rows toggles
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Toggle List & Callout Disclosure (accordion): Rotate triangle indicator `0deg -> 90deg` (`160ms ease-out`) and expand nested blocks via `grid-template-rows: 0fr -> 1fr` (`200ms`) with `inert` applied when collapsed.
  2. Ink-Dissolve Caret & Slash Popover (anchor-popover): Open `/` command menus and action dropdowns using Notion's zero-scale editorial ink dissolve (`opacity: 0 -> 1`, `translateY(-3px) -> 0`, `filter: blur(4px -> 0)` over `180–200ms`, `scale: 1`) anchored to the trigger or caret, flipping upward cleanly near the viewport bottom without playful bounce.
  3. Tactile Block Drag & Drop Indicator (drag-reorder): Lift dragged block preview slightly (`opacity: 0.85`, subtle elevation) while rendering an instant `2px` crisp drop-line guide between sibling blocks (`0ms` snap to insertion slot) so placement feels effortless and exact.
- Do NOT animate:
  - Typing, caret movement, or markdown auto-formatting — MUST stay `0ms` zero-latency.
  - Switching pages in the left sidebar — swap document canvas at `0ms` so navigating a wiki feels instant.
  - Database table sorting, filtering, or checkbox toggles — update immediately (`0ms`).
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Notion MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Figma</strong> — Instrument-grade spatial responsiveness — 100–180ms floating HUD popovers, warm-up tooltip groups, and zero-lag tool switching. (<code>max 280ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Figma (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: Instrument-grade spatial responsiveness — 100–180ms floating HUD popovers, warm-up tooltip groups, and zero-lag tool switching.
- Tempo ladder: press 65ms | micro 120ms | enter 170ms | panel 220ms | hard max 280ms
- Curves: enter cubic-bezier(0.16, 1, 0.3, 1) | move cubic-bezier(0.65, 0, 0.35, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot)
  * Popover / menu: Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot)
  * State button: Direct flat icon/label replacement (`100ms` crisp swap, no slide or blur)
  * Error / rejection: NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble)
  * Toast / alert: Centered dark translucent HUD capsule (`scale(0.94) -> 1`, `160ms`, native mobile pattern)
  * Accordion: Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Instant `0ms` route & sidebar view swap (zero page-level transition latency)
  * Scroll choreography: Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset)
  * Data & feed updates: `0ms` instant sorting, search filtering, and dense row focus updates
  * Gesture physics: Lifted card elevation + `0ms` crisp `2px` drop-line slot snapping
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms keystroke echo + instant 2px focus ring
  * Toggles: Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap
  * Select / Datepicker: Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout
  * Upload / Dropzone: File Upload: subtle dragover border highlight + scaleX progress fill
  * Validation / Inline Error: Validation: instant semantic red ring flash + zero-jump inline message (never wobble)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line
  * Selection: Canvas Selection: 0ms marquee box & crisp selection bounds
  * Shortcut HUD: Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): Figma Mirror / iPad: 0ms tool select + touch-guarded toolbar popovers
  * Android (Jetpack Compose): Figma Mobile prototype viewer: instant frame swap + c=0.55 boundary scroll pan
  * MiniProgram (WXS / Skyline): Instrument canvas parity: 400ms->0ms tooltip warmup group + 0ms marquee & tool swap
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Warm-Up Toolbar Tooltip Group (tooltip-group): Wait `400ms` before showing the first icon tooltip (e.g., `Frame F`), then keep a `300ms` warm-up window so sliding across sibling tools (`Text T`, `Comment C`) swaps labels instantaneously at `0ms` with shortcut hints intact.
  2. Trigger-Anchored Inspector Popover (anchor-popover): Anchor floating fill/stroke/variable pickers directly next to their swatch (`transform-origin` aligned to trigger edge), entering from `scale(0.96)` + `opacity: 0` in `170ms` and flipping cleanly away from viewport edges.
  3. Quick Actions Palette (command-palette): Top-anchored (`min(16vh, 110px)`) `⌘/` Quick Actions search entering in `160ms` with `0ms` prefix filtering and unconditional focus restoration on `Escape`.
- Do NOT animate:
  - Tool selection (`V/F/R/T`) or layer-tree click highlight — MUST switch in `0ms`.
  - Numeric scrubber dragging or color picker pointer tracking — `transition: none` for `1:1` precision.
  - Canvas pan/zoom inertia conflicting with DOM transitions — keep chrome strictly decoupled from canvas rendering.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Figma MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>

<details>
<summary><strong>Shopify</strong> — High-conversion retail tactility — 180–280ms slide-out cart drawers, crisp SKU variant snaps, and tabular price updates. (<code>max 360ms</code> · click to copy AI prompt)</summary>

```text
Upgrade this UI's motion physics and full component contract to match Shopify (SPEC v2.0 — preserve my existing DESIGN.md colors and fonts):

- Kinetic character: High-conversion retail tactility — 180–280ms slide-out cart drawers, crisp SKU variant snaps, and tabular price updates.
- Tempo ladder: press 80ms | micro 150ms | enter 220ms | panel 300ms | hard max 360ms
- Curves: enter cubic-bezier(0.22, 1, 0.36, 1) | move cubic-bezier(0.32, 0.72, 0, 1) | exit cubic-bezier(0.4, 0, 1, 1)
- Core controls & overlay mechanics:
  * Press: Subtle directional poise (`scale(0.97)` press + `2–3px` trailing chevron nudge on hover)
  * Popover / menu: 3D perspective card hinge unfold (`perspective(700px) rotateX(-9deg) translateY(-6px)` -> flat, `220ms`)
  * State button: Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise)
  * Error / rejection: Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring
  * Toast / alert: Right-edge horizontal slide-in (`translateX(18px) -> 0`, `220ms` quart-out)
  * Accordion: Critically damped mechanical slide (`260ms cubic-bezier(0.32, 0.72, 0, 1)`) + `inert`
- Macro & full-page motion contract (routes / scroll / data / gestures):
  * Page & route transition: Background canvas depth-scale regression (`scale(0.94–0.95)`) behind entering overlay/sheet
  * Scroll choreography: Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset)
  * Data & feed updates: `tabular-nums` single-digit vertical roll (`240–300ms`) with locked decimal/column alignment
  * Gesture physics: Velocity-projected multi-detent bottom/peek sheet (`pos + v * 140ms`) with `inert` scrim
- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):
  * Input & Label: 0ms typing + compact floating/lifting label transform (translateY + scale)
  * Toggles: Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble
  * Select / Datepicker: Select/Datepicker: subtle 3D fold list on Desktop; ActionSheet on Mobile
  * Slider / Stepper: Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout
  * Upload / Dropzone: File Upload: compositor scaleX progress bar (no width reflow)
  * Validation / Inline Error: Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)
- Canvas DnD, selection, shortcuts & Showcase 3D scope:
  * DnD reorder: No drag-reorder canvas layer
  * Selection: Standard native text/pointer selection
  * Shortcut HUD: Inline keyboard hints only
  * 3D & material boundary: OFF in core workflow views (strictly 2D flat performance)
- Web Desktop vs. Mobile & Native implementation contract:
  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation
  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel
  * iOS (SwiftUI / UIKit): Shop App: crisp SKU tap swap (0ms block checkout) + slide cart sheet + tabular subtotal roll
  * Android (Jetpack Compose): Compose slide-over cart drawer + tabular-nums price updates + inline checkout errors
  * MiniProgram (WXS / Skyline): WeChat Retail MiniProgram: 0ms SKU switch + safe-area cart footer + scaleX loading bars
- Enumerated component & flow coverage (26 contracts): Primary / Secondary Button · Icon Button + Tooltip · Zero-Jump State Button · Text Input / Textarea · Floating / Inset Label · Switch / Checkbox / Radio · Select / Combobox / Datepicker · Slider / Stepper / Rating · File Upload / Dropzone · OTP / Passcode Entry · Inline Validation Message · Popover / Dropdown Menu (+14 more in Section 4 of MOTION.md)
- Signature primitives:
  1. Zero-Jump Add-to-Cart Button (state-button): Stack `Add to Cart / Adding… / ✓ Added / Sold Out` inside `display: inline-grid` (`grid-area: 1 / 1`) so sticky buy bars never jump horizontally; enforce `400ms` minimum loading guard.
  2. Slide-Over Cart Drawer & Mobile SKU Sheet (bottom-sheet): Desktop cart slides in from `translate3d(100%, 0, 0) -> 0` (`300ms`); mobile SKU selector slides up from `translate3d(0, 100%, 0) -> 0` (`300ms`) with `env(safe-area-inset-bottom)` clearance and clean backdrop fade (`200ms`).
  3. Tabular Cart Subtotal Roll (number-flow): When shoppers increment quantity or apply a discount code, roll only changed digits smoothly (`240ms`) while keeping currency symbols and decimal alignment rock-steady.
- Do NOT animate:
  - Blocking the Checkout button while an Add-to-Cart animation plays — Checkout must always be immediately clickable.
  - Slow `> 400ms` full-page scroll-reveal delays on product grids — hides buyable merchandise and hurts conversion.
  - Double-tap hover traps on mobile product cards — always wrap hover-only Quick Add reveals inside `@media (hover: hover)`.
- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.

Source: awesome-motion-md · Shopify MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)
```
</details>
<!-- AUTOGEN:PROMPTS_EN:END -->

---

## Repo-Level Usage (CLI & CI Verification)

Want your coding agent to remember the motion contract permanently across an entire repository?

```bash
# 1. Drop the neutral Universal Standard OR any category/brand MOTION.md into project root
npx github:Wangjian-damon/awesome-motion-md add standard
npx github:Wangjian-damon/awesome-motion-md add forms-validation
npx github:Wangjian-damon/awesome-motion-md add linear

# Or print a zero-setup instant AI prompt in terminal
npx github:Wangjian-damon/awesome-motion-md prompt standard --lang en
npx github:Wangjian-damon/awesome-motion-md prompt wechat --lang zh

# 2. Verify compliance before shipping (18 zero-dep rules powered by MotionKit)
npx github:Wangjian-damon/motion-kit lint ./src
```

Add two lines to `AGENTS.md` / `CLAUDE.md` / Cursor rules:

```markdown
Before building or editing any UI, read `./DESIGN.md` for visual tokens
and `./MOTION.md` for motion tempo, interaction states, and Do-NOT-Animate rules.
```

---

## Powered by MotionKit Engine

`awesome-motion-md` is the lightweight open front-door collection of iconic `MOTION.md` files. Pair it with **[MotionKit](https://github.com/Wangjian-damon/motion-kit)** for deeper motion engineering infrastructure:

- **73 Cross-Platform Atomic Physics Specs** (React, Vue, Tailwind, Taro/MiniProgram, SwiftUI, Flutter, Vanilla)
- **18-Rule Zero-Dependency Static Auditor** (`motion-kit lint ./src --prompt` / `--sarif`)
- **1-Sentence UI & Motion Composer** (`motion-kit plan "<intent>" --from ./DESIGN.md`)
- **Built-In MCP Server** (`claude mcp add motion-kit -- npx -y github:Wangjian-damon/motion-kit mcp`)

---

## Development & Verification

```bash
npm run check
```

Want to contribute another iconic website, brand, or app? Read **[CONTRIBUTING.md](./CONTRIBUTING.md)** and **[SPEC.md](./SPEC.md)**.

---

## License & Disclaimer

Licensed under the **[MIT License](./LICENSE)**.

All `MOTION.md` files in this repository are independent motion and interaction design analyses inspired by publicly observable interfaces and published design engineering principles. This project is not affiliated with, endorsed by, or sponsored by any referenced brand.
