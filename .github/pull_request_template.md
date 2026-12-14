## Summary
<!-- What does this PR add or improve? -->

## Type of Change
- [ ] New brand feel preset (`motion-md/<id>/MOTION.md`)
- [ ] Optional domain add-on improvement (`patterns/<id>/MOTION.md`)
- [ ] Universal standard (`standard/MOTION.md`) or `SPEC.md` update
- [ ] Interactive workbench / tooling / documentation

## SPEC.md v2.0 Checklist (required for `MOTION.md` changes)
- [ ] Strictly orthogonal to `DESIGN.md` (defines motion physics & restraint, never forces palette/font/layout rewrites)
- [ ] Brand & Standard files stay concise (`<= 165` lines) and follow the **5 Universal Laws**
- [ ] Compositor-only properties (`transform`, `opacity`, `clip-path`, `grid-template-rows`); no `transition: all`, no `scale(0)` popups
- [ ] Includes concrete `native_mapping` (`ios`, `android`, `miniprogram`) and `Do NOT Animate` guardrails
- [ ] Zero private library tokens (`.mk-`, `v-mk-`, `--mk-`)
- [ ] Ran `npm run check` locally and committed regenerated `dist/`, `site/catalog.data.js`, `llms.txt`, `README*`, and `PROMPTS*`
