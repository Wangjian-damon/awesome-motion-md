# awesome-motion-md — Agent & Contributor Guidelines

`awesome-motion-md` is the open collection of brand-inspired `MOTION.md` specifications — the missing dynamic half of `DESIGN.md`.

## Single Source of Truth

- `motion-md/<brand>/MOTION.md` files are the **only** source of truth.
- Never hand-edit `dist/catalog.json`, `site/catalog.data.js`, or `llms.txt`. Always edit `motion-md/<brand>/MOTION.md` and run `npm run build`.

## Hard Quality Rules

1. **Follow `SPEC.md` v1.0**: Valid YAML Frontmatter + all 7 required `##` sections in exact order.
2. **Zero Library Leaks**: Never reference private CSS classes or variables (`.mk-*`, `v-mk-*`, `--mk-*`) inside `motion-md/*/MOTION.md`.
3. **Orthogonal to `DESIGN.md`**: Do not redefine brand color palettes, fonts, or layout systems; govern tempo, easing, physics, interaction states, and restraint.
4. **Honest Evidence**: Include an independence disclaimer and explicit `Known Gaps` separating observed behavior from engineering inference.
5. **Website Craft Floor**: Any changes to `site/` must pass `motion-kit lint` with zero P0/P1 findings and full `prefers-reduced-motion` support.

## Required Check Before Commit

```bash
npm run check
```
