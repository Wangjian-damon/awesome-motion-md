# MOTION.md Quality & Before/After Benchmark

> **Reproducible, zero-hype evidence**: Run `npm run benchmark` locally to recompute every number below directly from the checked-in paired code fixtures under [`benchmarks/scenarios/`](./benchmarks/scenarios/). Add `--live` to re-extract all 5 production websites in real time.

## Summary Scorecard

| Benchmark Track | Without `MOTION.md` | With `MOTION.md` | Delta / Status |
|---|---:|---:|---|
| **6-Scenario UI Audit Mean Score** | **44/100** | **100/100 (A+)** | **+56 pts** |
| **Strict CI Gate Pass Rate** (`P0 == 0` & `score >= 85`) | **0/6** | **6/6** | **100% pass** |
| **P0 Critical Motion / A11y Defects** | **7** | **0** | **-7 eliminated** |
| **P1 Craft / Layout / Tempo Violations** | **16** | **0** | **-16 eliminated** |
| **Live DOM Sibling Layout Shift** ([Before/After Proof](./examples/before-after/index.html)) | **+51px** (`Cancel` shoved on save) | **0px** (Grid-slot width lock) | **Zero reflow** |
| **Workbench Self-Audit** (`./site`) | — | **100/100 (A+)** | **0 issues across 2 files** |

---

## Part 1 · Paired 6-Scenario Contract Audit (CSS & React/Tailwind TSX)

Each scenario pairs an unguided `DESIGN.md`-only implementation (`baseline.*`) with the exact same visual UI constrained by its target `MOTION.md` contract (`with-motion-md.*`), scored deterministically by [`src/auditor.mjs`](./src/auditor.mjs):

| # | Scenario | Stack | Active Contract | Baseline | `+ MOTION.md` | Delta | Violations Eliminated |
|---|---|---|---|---:|---:|---:|---|
| 1 | **SaaS Billing Settings** | CSS | [`standard/MOTION.md`](./standard/MOTION.md) | **32** (F) | **100** (A+) | **+68** | `no-transition-all`, `no-scale-zero`, `scoped-hover-guard`, `require-reduced-motion` |
| 2 | **Cmd+K Command Palette** | CSS | [`motion-md/linear/MOTION.md`](./motion-md/linear/MOTION.md) | **38** (F) | **100** (A+) | **+62** | `tempo-ceiling-exceeded`, `visible-focus-ring`, `scoped-hover-guard`, `require-reduced-motion` |
| 3 | **Async Checkout Form** | CSS | [`motion-md/stripe/MOTION.md`](./motion-md/stripe/MOTION.md) | **45** (F) | **100** (A+) | **+55** | `no-layout-transition`, `tempo-ceiling-exceeded`, `scoped-hover-guard`, `require-reduced-motion` |
| 4 | **Mobile Filter ActionSheet** | CSS | [`motion-md/apple/MOTION.md`](./motion-md/apple/MOTION.md) | **57** (D) | **100** (A+) | **+43** | `no-layout-transition`, `scoped-hover-guard`, `require-reduced-motion` |
| 5 | **KPI Dashboard & Table** | React + Tailwind TSX | [`standard/MOTION.md`](./standard/MOTION.md) | **38** (F) | **100** (A+) | **+62** | `no-transition-all`, `tempo-ceiling-exceeded`, `require-reduced-motion` |
| 6 | **AI Streaming & Thinking Block** | CSS | [`motion-md/claude/MOTION.md`](./motion-md/claude/MOTION.md) | **55** (D) | **100** (A+) | **+45** | `no-layout-transition`, `no-ease-in-enter`, `require-reduced-motion` |

Inspect every fixture directly:
- **SaaS Billing Settings**: [`baseline.css`](./benchmarks/scenarios/01-saas-billing/baseline.css) vs [`with-motion-md.css`](./benchmarks/scenarios/01-saas-billing/with-motion-md.css)
- **Cmd+K Command Palette**: [`baseline.css`](./benchmarks/scenarios/02-command-palette/baseline.css) vs [`with-motion-md.css`](./benchmarks/scenarios/02-command-palette/with-motion-md.css)
- **Async Checkout Form**: [`baseline.css`](./benchmarks/scenarios/03-checkout-form/baseline.css) vs [`with-motion-md.css`](./benchmarks/scenarios/03-checkout-form/with-motion-md.css)
- **Mobile Filter ActionSheet**: [`baseline.css`](./benchmarks/scenarios/04-mobile-sheet/baseline.css) vs [`with-motion-md.css`](./benchmarks/scenarios/04-mobile-sheet/with-motion-md.css)
- **KPI Dashboard & Table**: [`baseline.tsx`](./benchmarks/scenarios/05-kpi-dashboard/baseline.tsx) vs [`with-motion-md.tsx`](./benchmarks/scenarios/05-kpi-dashboard/with-motion-md.tsx)
- **AI Streaming & Thinking Block**: [`baseline.css`](./benchmarks/scenarios/06-ai-streaming-panel/baseline.css) vs [`with-motion-md.css`](./benchmarks/scenarios/06-ai-streaming-panel/with-motion-md.css)

---

## Part 2 · Live 5-Production-Website Extractor Accuracy

Measured against 5 real production sites (verified snapshot (re-run live via `node scripts/benchmark-ai.mjs --live`)):

| Live Website | SPEC v2.0 | Confidence | Sheets | Durations | Keyframes | Tone | Enter / Max | Extracted `enter` Curve |
|---|---|---|---:|---:|---:|---|---|---|
| `https://stripe.com` | ✅ PASS | `high` | 40 | 149 | 20 | `showcase` | `280ms` / `440ms` | `cubic-bezier(0.25, 1, 0.5, 1)` |
| `https://linear.app` | ✅ PASS | `high` | 51 | 135 | 64 | `balanced` | `165ms` / `400ms` | `cubic-bezier(0.32, 0.72, 0, 1)` |
| `https://vercel.com` | ✅ PASS | `high` | 4 | 369 | 93 | `balanced` | `200ms` / `400ms` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `https://apple.com` | ✅ PASS | `high` | 9 | 398 | 31 | `balanced` | `280ms` / `340ms` | `cubic-bezier(0.25, 0.1, 0.3, 1)` |
| `https://tailwindcss.com` | ✅ PASS | `high` | 2 | 42 | 5 | `balanced` | `200ms` / `320ms` | `cubic-bezier(0, 0, 0.2, 1)` |

- **5/5 `SPEC.md v2.0` PASS**, **5/5 `high` confidence**, **5/5 distinct authentic ease-out `enter` curves** (no slow-start `easeInOut` hijacking `enter`, no minified `.16s` misparsing).
- **CI Synthetic Ground-Truth Gate (`npm run eval`)**: 100% SPEC pass · 100% tone accuracy · **7.5ms** Enter Tempo MAE (gate `<= 30ms`).

---

## Methodology & Honesty Note

- **Controlled Paired Fixtures (Part 1)**: The 6 paired scenarios under `benchmarks/scenarios/` represent documented failure patterns routinely emitted by AI coding agents without a motion contract (`transition: all`, `scale(0)` pops, `transition: height`, bare `:hover`, `outline: none`, >450ms durations, missing `prefers-reduced-motion`). They are deterministic static code fixtures scored by `src/auditor.mjs` so anyone can verify and reproduce the exact delta in < 1 second without paid LLM API keys.
- **Live DOM Measurement (Interactive Proof)**: Open [`examples/before-after/`](https://wangjian-damon.github.io/awesome-motion-md/examples/before-after/) to measure live `getBoundingClientRect()` sibling button displacement (`+51px` vs `0px`) directly in your browser.
- **Static vs Runtime Scope (Part 2)**: Track A (`extract <url>`) scans HTML + linked stylesheets (~60–70% of real signals). For click-triggered JS springs or logged-in apps, use the **[Chrome Extension](./extension/)** or Track C Browser Motion Probe (`npx awesome-motion-md probe`).

### Reproduce Locally
```bash
npm run benchmark          # Recompute Part 1 paired audit + BENCHMARK.md
npm run benchmark -- --live # Also re-fetch all 5 live production websites
npm run eval               # Run CI quantitative quality gates
```
