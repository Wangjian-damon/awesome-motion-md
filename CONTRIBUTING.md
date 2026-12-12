# Contributing to awesome-motion-md

Thanks for helping define the open `MOTION.md` ecosystem!

Quality matters far more than raw brand count: **12 deeply observed, physically accurate, live-verifiable `MOTION.md` files beat 100 guessed templates.**

## How to Contribute a New Brand `MOTION.md`

1. **Read [`SPEC.md`](./SPEC.md) first** — every file must follow v1.0 YAML Frontmatter and all 7 required `##` sections in exact order.
2. **Start from [`motion-md/_TEMPLATE.md`](./motion-md/_TEMPLATE.md)** — copy it to `motion-md/<kebab-brand-id>/MOTION.md`.
3. **Observe real interactions, don't invent parameters**:
   - Inspect live transitions, timing functions, durations, hover/focus behavior, loading guards, and reduced-motion behavior in real browsers or public native platforms.
   - Cite your evidence honestly in `analysis_basis`, and clearly document what could NOT be measured directly in `## 7. Known Gaps & Verification Gate`.
4. **Stay strictly orthogonal to `DESIGN.md`**:
   - Never redefine brand color palettes, typography scales, or layout grids inside `MOTION.md`.
5. **Respect hard craft boundaries**:
   - Keep routine UI transitions `<= 450ms` and `tempo` ladder strictly non-decreasing.
   - Never recommend `scale(0)` entrances, `ease-in` entrances, `transition: all`, or unscoped `:hover`.
   - Cap `budget.specs` to `3–6` cohesive primitives and list at least 3 concrete `Do NOT Animate` rules.
   - **Zero private library leaks**: do not use `.mk-*`, `v-mk-*`, or `--mk-*` identifiers.
6. **Add the Independent Analysis Disclaimer** right beneath the `# <Brand> — MOTION.md` title, and never commit proprietary logos, fonts, or copyrighted source code.
7. **Compile & verify before opening a PR**:

```bash
npm run check
```

## Improving an Existing `MOTION.md`

- Measured more accurate timing/easing values on a live site? Open an issue or PR with DevTools measurements or reproducible screen captures.
- Spotted an AI agent misinterpreting a rule? Tighten the wording in `motion-md/<brand>/MOTION.md` and re-run `npm run check`.
