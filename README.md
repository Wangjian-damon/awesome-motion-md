<p align="right"><strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a></p>

# Awesome MOTION.md

[![License: MIT](https://img.shields.io/badge/License-MIT-141311.svg)](./LICENSE)
[![npm](https://img.shields.io/npm/v/awesome-motion-md?color=cb3837&label=npm)](https://www.npmjs.com/package/awesome-motion-md)
[![CI](https://github.com/Wangjian-damon/awesome-motion-md/actions/workflows/ci.yml/badge.svg)](https://github.com/Wangjian-damon/awesome-motion-md/actions/workflows/ci.yml)
[![Spec v2.0](https://img.shields.io/badge/MOTION.md%20Spec-v2.0-c94718.svg)](./SPEC.md)
[![Universal Contract](https://img.shields.io/badge/Universal%20Standard-5%20Laws%20%C2%B7%20~130%20Lines-111111.svg)](./standard/MOTION.md)
[![25 Brand Feels](https://img.shields.io/badge/25%20Brand%20Feels-1--Click%20Switch-15803d.svg)](#25-iconic-brand-feels)
[![Agent Skill](https://img.shields.io/badge/Agent%20Skill-npx%20skills%20add-5e6ad2.svg)](./skills/motion-md/SKILL.md)

> **`DESIGN.md` defines how it looks. `MOTION.md` defines how it feels.**
>
> One concise **~130-line** universal motion contract built on **5 Physics Laws** — drop [`standard/MOTION.md`](./standard/MOTION.md) (or switch among **25 iconic brand feels** like `Linear`, `Apple`, `Stripe`, `Duolingo`, `Claude`, `WeChat`) into **any** UI so Cursor, Claude, ChatGPT, v0, and Lovable stop shipping cheap AI animations while leaving your `DESIGN.md` untouched.

**[Live Universal Sandbox](https://wangjian-damon.github.io/awesome-motion-md/)** · **[Extract from Any Site](https://wangjian-damon.github.io/awesome-motion-md/?extract=1)** · **[Chrome Extension](./extension/)** · **[Before / After Proof](https://wangjian-damon.github.io/awesome-motion-md/examples/before-after/)** · **[Benchmark (`BENCHMARK.md`)](./BENCHMARK.md)** · **[Copy Prompts](./PROMPTS.md)**

<p align="center">
  <a href="https://wangjian-damon.github.io/awesome-motion-md/examples/before-after/">
    <img src="./assets/before-after-real.gif" alt="Same Prompt, Same DESIGN.md — Without MOTION.md vs With standard/MOTION.md" width="100%" />
  </a>
  <br />
  <em><strong>Same prompt, pixel-identical <code>DESIGN.md</code> — only <code>standard/MOTION.md</code> added on the right:</strong> left pops menus from <code>scale(0)</code>, snaps errors with layout jump, and shoves <code>Cancel</code> +51px on save; right stays 0px width-locked, corner-anchored, and compositor-only — <a href="https://wangjian-damon.github.io/awesome-motion-md/examples/before-after/">try live side-by-side →</a></em>
</p>

---

## 30-Second Quick Start

Pick whichever workflow fits your stack — **zero runtime dependencies**:

### Option 1 · Install as an Agent Skill (Claude Code / Cursor / Codex / Antigravity)

```bash
npx skills add Wangjian-damon/awesome-motion-md
```

### Option 2 · Zero-Install 1-Click Copy (Any AI Chat / v0 / Lovable)

1. Open the **[Live Universal Sandbox](https://wangjian-damon.github.io/awesome-motion-md/)** (or grab offline prompts in **[`PROMPTS.md`](./PROMPTS.md)**).
2. Click **Copy for AI** on **Universal Standard** — or preview & pick any of the **25 Brand Feels**.
3. Paste straight into your prompt. Your colors, fonts, and layout stay **100% untouched**.

### Option 3 · Drop `MOTION.md` Into Your Repo Root

```bash
# Universal neutral baseline (~130 lines, works on any UI)
npx awesome-motion-md add standard

# Or switch to any brand feel (linear | apple | stripe | duolingo | claude | wechat ...)
npx awesome-motion-md add apple
```

### Option 4 · Extract `MOTION.md` From Any Website, Codebase, or Chrome Tab (v0.3)

Just like `DESIGN.md` extractors pull static tokens, you can extract real measured motion physics (CSS durations, `cubic-bezier` curves, `@keyframes`, Framer Motion / GSAP springs, live Web Animations & guardrail audit) into a strictly validated SPEC v2.0 `MOTION.md`:

```bash
# Track A · Extract from any live website URL (HTML + linked stylesheets, zero deps)
npx awesome-motion-md extract https://stripe.com --out MOTION.md

# Track B · Extract from your existing codebase (CSS / Tailwind / Framer Motion / GSAP springs)
npx awesome-motion-md extract ./src --out MOTION.md

# Track C · Live Browser Probe or 1-Click MV3 Chrome Extension (./extension/)
npx awesome-motion-md probe | pbcopy   # or load ./extension in chrome://extensions
```

> **Honest scope note**: Static URL extraction captures stylesheet timings, curves, keyframes, and library fingerprints (~60–70%; 5/5 `high` confidence across `stripe.com`, `linear.app`, `vercel.com`, `apple.com`, `tailwindcss.com` — see **[`BENCHMARK.md`](./BENCHMARK.md)**). For click-triggered overlays and JS-computed springs on logged-in sites, use the **[MV3 Chrome Extension](./extension/)** or **[Live Browser Probe](https://wangjian-damon.github.io/awesome-motion-md/?extract=1)** to compile `MOTION.md` and **preview that site's real physics live in the sandbox**.

---

## Why `DESIGN.md` Alone Still Feels Static

Static `DESIGN.md` files (popularized by Google Stitch and [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)) solved visual consistency — palette, typography, spacing, and surfaces — while leaving motion out of scope. Without a motion contract, AI agents still ship `transition: all`, `scale(0)` popups, width-jumping submit buttons, sticky mobile hovers, and scroll-fighting feeds.

| File | Governs | Example Rules |
|---|---|---|
| `AGENTS.md` | How it **works** | Architecture, commands, tests, boundaries |
| `DESIGN.md` | How it **looks** | Palette, typography, spacing, static surfaces |
| **`MOTION.md`** | How it **feels** | Tempo ladder, compositor physics, Web ⇄ Mobile parity & `Do NOT Animate` restraint |

### The 5 Universal Laws (inside [`standard/MOTION.md`](./standard/MOTION.md))

| # | Universal Law | What It Prevents |
|---|---|---|
| **1** | **Tempo Ladder** (`0ms` typing/sort/tabs · `75ms` press · `<=380ms` ceiling · exit faster than enter) | Sluggish `300ms+` tabs, laggy filters, robotic symmetric fades |
| **2** | **Compositor Physics & Zero-Shift Continuity** (`transform`/`opacity`/`0fr→1fr` + `inert` · width-locked buttons · `tabular-nums`) | `width`/`height` layout thrash, `+51px` jumping submit buttons, center `scale(0)` popups |
| **3** | **Web, Mobile & Native Parity** (`@media (hover: hover)` desktop · `>=44px` mobile hit + auto Bottom Sheet + `pointercancel` · iOS/Android/MiniProgram mapping) | Sticky iOS hover bugs, tiny tap targets, keyboard-hidden errors, MiniProgram `setData` jank |
| **4** | **Signature Feel** (neutral baseline or 1-click swap among 25 iconic brand presets) | Generic identical "AI template" feel across radically different products |
| **5** | **Do NOT Animate & Reduced Motion** (bans `transition: all`, form 3D tilt, scroll-jacking; full `prefers-reduced-motion` collapse) | Motion sickness, dizzy 3D forms, inaccessible focus traps |

---

## Same UI, 4 Different Brand Feels (Synchronized Arena)

<p align="center">
  <a href="https://wangjian-damon.github.io/awesome-motion-md/?lang=en#compare">
    <img src="./assets/compare-demo.gif" alt="4-Column Synchronized Motion Comparison: No MOTION.md vs Linear vs Apple vs Duolingo" width="100%" />
  </a>
  <br />
  <em>Same popover, save button, and error triggered simultaneously: <strong>No MOTION.md</strong> vs <strong>Linear</strong> (snap, no shake) vs <strong>Apple</strong> (Liquid Glass + passcode shake) vs <strong>Duolingo</strong> (3D tactile bounce) — <a href="https://wangjian-damon.github.io/awesome-motion-md/?lang=en#compare">try 4× Compare live →</a></em>
</p>

---

## 25 Iconic Brand Feels

Every preset follows the exact same **~130-line 5-Law contract** (`SPEC.md v2.0`) and pairs cleanly with `DESIGN.md`. Want offline copy-paste AI prompts for all 25? See **[`PROMPTS.md`](./PROMPTS.md)**.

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

## Optional Domain Add-Ons (8 Specialized Surfaces)

One universal `MOTION.md` covers 95% of UI. Need deep checklists for specialized surfaces (including **27 Web + Mobile-Native Form patterns** or **Showcase 3D / Liquid Glass**)? Preview them live on the site or copy an optional add-on:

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

## Contract Audit, GitHub Action, Benchmark & Contributing

- **Verify locally that your UI obeys your active `./MOTION.md` contract** (catches `scale(0)`, missing `prefers-reduced-motion`, `transition: all`, layout transitions, bare mobile `:hover`, and brand `tempo.max` breaches):
  ```bash
  npx awesome-motion-md audit ./src --strict
  ```
- **Enforce automatically on every Pull Request** with the built-in zero-dep **GitHub Action** ([`action.yml`](./action.yml) — posts an idempotent 0–100 audit summary comment & fails on P0 / score drop; add `permissions: { pull-requests: write }` for PR comments):
  ```yaml
  - uses: Wangjian-damon/awesome-motion-md@v0.3.0
    with:
      path: ./src
      motion: ./MOTION.md
      strict: 'true'
  ```
- **Inspect reproducible quality proof**: See **[`BENCHMARK.md`](./BENCHMARK.md)** (6 paired UI scenarios + live 5-website extraction accuracy; re-run anytime via `npm run benchmark`).
- **Need deeper 18-rule static craft checks & 73 atomic physics cards?** Pair with **[MotionKit](https://github.com/Wangjian-damon/motion-kit)**: `npx github:Wangjian-damon/motion-kit lint ./src`.
- **Add a Brand Feel**: Read [`SPEC.md`](./SPEC.md) and [`CONTRIBUTING.md`](./CONTRIBUTING.md), or open a [Brand Request Issue](https://github.com/Wangjian-damon/awesome-motion-md/issues/new?template=add-brand.yml). Every PR runs `npm run check` (`build` + `validate` + `test` + quantitative `npm run eval` benchmark) in CI.

## License & Disclaimer

[MIT](./LICENSE). All brand `MOTION.md` files are independent motion analyses inspired by publicly observable interfaces — not affiliated with, endorsed by, or reproducing proprietary assets of any referenced company.
