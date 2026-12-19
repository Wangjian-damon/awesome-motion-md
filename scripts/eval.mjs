#!/usr/bin/env node
/**
 * scripts/eval.mjs — Quantitative Quality Evaluation Benchmark for awesome-motion-md.
 *
 * Goes beyond syntax/schema smoke tests to enforce measurable quality gates in CI:
 *   Suite 1: Extractor Ground-Truth Benchmark (minified .15s CSS, CSS vars, Tailwind v4,
 *            Framer springs, CSS linear(), noisy 30s marquees, live WAAPI probe)
 *            -> Gates: 100% SPEC v2.0 pass, 100% tone accuracy, Enter Tempo MAE <= 30ms.
 *   Suite 2: Contract Audit Discrimination Benchmark (Unguided AI vs MOTION.md-Compliant UI,
 *            including brand-specific tempo.max enforcement + self-audit of ./site).
 *            -> Gates: 100% separation, all Good = 100/100, mean delta >= +40 pts, ./site 0 P0.
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseMotionMd, validateMotionMd } from '../src/schema.mjs';
import { analyzeMotionSignals, renderExtractedMotionMd, compileMotionFromProbe } from '../src/extractor-core.mjs';
import { auditSource, auditPath, loadMotionContract } from '../src/auditor.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let failures = 0;

function check(cond, msg) {
  if (!cond) {
    failures++;
    console.error(`  ✗ FAIL: ${msg}`);
  }
}

console.log('\nawesome-motion-md · Quantitative Quality Benchmark (npm run eval)\n');

/* ============================================================================
 * SUITE 1: Extractor Production Ground-Truth Benchmark
 * ============================================================================ */
console.log('Suite 1 · Extractor Production Ground-Truth Accuracy');

const extractorCases = [
  {
    name: 'Linear-style minified Next.js CSS (.16s + --speed vars + 30s marquee noise)',
    input: {
      sourceLabel: 'linear.app',
      sourceKind: 'url',
      name: 'Linear Minified',
      id: 'linear-minified',
      cssChunks: [
        `:root{--speed-quickTransition:.1s;--speed-highlightFadeOut:.15s;--speed-regularTransition:.25s;--Marquee-duration:30s;--blink-duration:1.2s}` +
          `.bg1{transition:opacity .15s cubic-bezier(.455,.03,.515,.955)}.bg2{transition:opacity .15s cubic-bezier(.455,.03,.515,.955)}.bg3{transition:opacity .15s cubic-bezier(.455,.03,.515,.955)}` +
          `.a{transition:opacity .12s cubic-bezier(.25,.46,.45,.94),transform .16s cubic-bezier(.32,.72,0,1)}` +
          `.b{transition:background-color .15s ease-out,border-color .18s ease-out}` +
          `.c{transition:transform .2s cubic-bezier(.32,.72,0,1)}.d{transition:opacity .25s ease-out}` +
          `.nav{backdrop-filter:blur(12px)}@media(hover:hover){.a:hover{opacity:.9}}@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms}}`,
      ],
    },
    expect: {
      tone: 'restrained',
      targetEnterMs: 160,
      maxAllowedEnterErrMs: 35,
      maxCeilingMs: 280,
      minDurations: 8,
      requireEnterCurve: 'cubic-bezier(0.32, 0.72, 0, 1)',
    },
  },
  {
    name: 'Apple-style expressive glass + overshoot curve',
    input: {
      sourceLabel: 'apple.com',
      sourceKind: 'url',
      name: 'Apple Glass',
      id: 'apple-glass',
      cssChunks: [
        `.pill{backdrop-filter:blur(18px);transition:transform 280ms cubic-bezier(.34,1.24,.64,1),opacity 180ms ease-out}` +
          `.btn{transition:transform 90ms cubic-bezier(.2,0,0,1)}.sheet{transition:transform 360ms cubic-bezier(.34,1.24,.64,1)}` +
          `.card{transition:transform 320ms cubic-bezier(.34,1.24,.64,1)}.pop{transition:transform 240ms cubic-bezier(.34,1.24,.64,1)}`,
      ],
    },
    expect: {
      tone: 'showcase',
      targetEnterMs: 260,
      maxAllowedEnterErrMs: 40,
      maxCeilingMs: 440,
      requireLib: 'Backdrop Blur / Glass',
    },
  },
  {
    name: 'Tailwind v4 @theme + balanced utility transitions',
    input: {
      sourceLabel: 'tailwindcss.com',
      sourceKind: 'codebase',
      name: 'Tailwind v4 App',
      id: 'tailwind-v4-app',
      cssChunks: [
        `@theme { --ease-out: cubic-bezier(0.22, 1, 0.36, 1); --duration-fast: 150ms; --duration-base: 220ms; }` +
          `.menu { transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease-out; }` +
          `.panel { transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1); }`,
      ],
      codeChunks: [
        `<button className="transition-transform duration-75 hover:opacity-90">Press</button>` +
          `<div className="transition-opacity duration-200">Card</div>` +
          `<aside className="transition-transform duration-300">Drawer</aside>`,
      ],
    },
    expect: {
      tone: 'balanced',
      targetEnterMs: 205,
      maxAllowedEnterErrMs: 35,
      maxCeilingMs: 360,
      requireLib: 'Tailwind v4 @theme Motion Tokens',
    },
  },
  {
    name: 'Framer Motion spring + legacy dirty CSS auto-sanitization',
    input: {
      sourceLabel: 'dirty-legacy-app',
      sourceKind: 'codebase',
      name: 'Legacy Spring App',
      id: 'legacy-spring-app',
      cssChunks: [
        `.bad { transition: all 900ms ease; transform: scale(0); }` +
          `.ok { transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 140ms ease-out; }` +
          `.panel { transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1); }`,
      ],
      codeChunks: [
        `import { motion } from 'framer-motion';` +
          `const cfg = { type: 'spring', stiffness: 380, damping: 28, mass: 1 };` +
          `export const X = () => <motion.div transition={{ ...cfg, duration: 0.2 }} />;`,
      ],
    },
    expect: {
      tone: 'showcase',
      targetEnterMs: 200,
      maxAllowedEnterErrMs: 40,
      maxCeilingMs: 450,
      requireLib: 'Framer Motion / Motion',
      requireSpringStiffness: 380,
      requireSanitizedAll: 1,
    },
  },
  {
    name: 'Vercel-style fast tool with CSS linear() spring + 1 footer scroll-timeline',
    input: {
      sourceLabel: 'vercel.com',
      sourceKind: 'url',
      name: 'Vercel Fast',
      id: 'vercel-fast',
      cssChunks: [
        `.btn{transition:transform 80ms cubic-bezier(.2,0,0,1),background-color 130ms cubic-bezier(.4,0,.2,1)}` +
          `.pop{transition:transform 150ms cubic-bezier(.4,0,.2,1),opacity 140ms cubic-bezier(.4,0,.2,1)}` +
          `.drawer{transition:transform 220ms linear(0,0.009,0.035 2.1%,0.141,0.281 6.7%,0.723 12.9%,0.938 16.7%,1)}` +
          `.hero-progress{animation-timeline:scroll()}`,
      ],
    },
    expect: {
      tone: 'restrained',
      targetEnterMs: 145,
      maxAllowedEnterErrMs: 35,
      maxCeilingMs: 280,
      requireLib: 'CSS linear() Springs',
    },
  },
  {
    name: 'Live Browser Probe JSON (dark mode + WAAPI captures)',
    probe: {
      format: 'awesome-motion-probe@1',
      url: 'https://raycast.com',
      host: 'raycast.com',
      title: 'Raycast',
      meta: { surfacePolarity: 'dark', accentHint: '#ff6363' },
      cssRules: [
        '.item { transition: background-color 110ms cubic-bezier(0.22, 1, 0.36, 1); }',
        '@media (hover: hover) { .item:hover { opacity: 0.95; } }',
        '@media (prefers-reduced-motion: reduce) { * { transition-duration: 0.01ms; } }',
      ],
      animations: [
        { name: 'hud-open', duration: 150, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', properties: ['transform', 'opacity'], hasScaleZero: false },
        { name: 'press', duration: 70, easing: 'cubic-bezier(0.2, 0, 0, 1)', properties: ['transform'], hasScaleZero: false },
        { name: 'panel', duration: 200, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', properties: ['transform', 'opacity'], hasScaleZero: false },
      ],
    },
    expect: {
      tone: 'restrained',
      targetEnterMs: 150,
      maxAllowedEnterErrMs: 30,
      maxCeilingMs: 260,
      requireSurface: 'dark',
    },
  },
];

let specPassCount = 0;
let toneCorrectCount = 0;
let totalEnterErr = 0;

for (const tc of extractorCases) {
  let analysis;
  let markdown;
  if (tc.probe) {
    ({ analysis, markdown } = compileMotionFromProbe(tc.probe));
  } else {
    analysis = analyzeMotionSignals(tc.input);
    markdown = renderExtractedMotionMd(analysis);
  }
  const parsed = parseMotionMd(markdown);
  const v = validateMotionMd(parsed, { expectedId: analysis.id, raw: markdown });
  if (v.ok) specPassCount++;
  const enterErr = Math.abs(analysis.tempo_ms.enter - tc.expect.targetEnterMs);
  totalEnterErr += enterErr;
  const toneOk = analysis.tone === tc.expect.tone;
  if (toneOk) toneCorrectCount++;

  check(v.ok, `[${tc.name}] SPEC v2.0 failed: ${v.errors.join('; ')}`);
  check(toneOk, `[${tc.name}] tone expected "${tc.expect.tone}", got "${analysis.tone}" (enter=${analysis.tempo.enter}, max=${analysis.tempo.max})`);
  check(enterErr <= tc.expect.maxAllowedEnterErrMs, `[${tc.name}] enter tempo error ${enterErr}ms > ${tc.expect.maxAllowedEnterErrMs}ms (got ${analysis.tempo.enter}, target ${tc.expect.targetEnterMs}ms)`);
  check(analysis.tempo_ms.max <= tc.expect.maxCeilingMs, `[${tc.name}] max tempo ${analysis.tempo.max} > ${tc.expect.maxCeilingMs}ms`);
  if (tc.expect.minDurations) {
    check(analysis.evidence.durationsSampled >= tc.expect.minDurations, `[${tc.name}] sampled ${analysis.evidence.durationsSampled} durations < ${tc.expect.minDurations}`);
  }
  if (tc.expect.requireLib) {
    check(analysis.evidence.libraries.includes(tc.expect.requireLib), `[${tc.name}] missing lib "${tc.expect.requireLib}" (got: ${analysis.evidence.libraries.join(', ')})`);
  }
  if (tc.expect.requireSpringStiffness) {
    check(analysis.spring?.stiffness === tc.expect.requireSpringStiffness, `[${tc.name}] spring stiffness expected ${tc.expect.requireSpringStiffness}, got ${analysis.spring?.stiffness}`);
  }
  if (tc.expect.requireSanitizedAll) {
    check(analysis.evidence.guardrails.transitionAllCount >= tc.expect.requireSanitizedAll, `[${tc.name}] transition:all not flagged`);
  }
  if (tc.expect.requireSurface) {
    check(analysis.surface_polarity === tc.expect.requireSurface, `[${tc.name}] surface expected ${tc.expect.requireSurface}, got ${analysis.surface_polarity}`);
  }
  if (tc.expect.requireEnterCurve) {
    check(analysis.easing.enter === tc.expect.requireEnterCurve, `[${tc.name}] enterCurve expected ${tc.expect.requireEnterCurve}, got ${analysis.easing.enter}`);
  }

  console.log(
    `  ✓ ${tc.name}\n` +
      `      tone=${analysis.tone} | enter=${analysis.tempo.enter} (err ${enterErr}ms) | max=${analysis.tempo.max} | samples=${analysis.evidence.durationsSampled} | SPEC=${v.ok ? 'PASS' : 'FAIL'}`,
  );
}

const enterMae = Math.round((totalEnterErr / extractorCases.length) * 10) / 10;
const toneAcc = Math.round((toneCorrectCount / extractorCases.length) * 100);
const specRate = Math.round((specPassCount / extractorCases.length) * 100);
check(enterMae <= 30, `Suite 1 Enter Tempo MAE ${enterMae}ms exceeds 30ms threshold`);
console.log(`  → Suite 1 Summary: SPEC Pass ${specRate}% · Tone Accuracy ${toneAcc}% · Enter Tempo MAE ${enterMae}ms\n`);

/* ============================================================================
 * SUITE 2: Contract Audit Discrimination Benchmark (Before vs After MOTION.md)
 * ============================================================================ */
console.log('Suite 2 · Contract Audit Discrimination (Unguided AI vs MOTION.md-Compliant)');

const linearContract = loadMotionContract(path.join(ROOT, 'motion-md/linear/MOTION.md'));
const stdContract = loadMotionContract(path.join(ROOT, 'standard/MOTION.md'));

const badSamples = [
  {
    name: 'Unguided AI Modal (scale(0) + transition: all + no reduced-motion)',
    contract: stdContract,
    file: 'bad-modal.css',
    code: `.modal { transform: scale(0); transition: all 420ms ease; } .btn:hover { opacity: 0.8; }`,
  },
  {
    name: 'Unguided AI Form (transition: height + ease-in + outline: none)',
    contract: stdContract,
    file: 'bad-form.css',
    code: `.err { transition: height 550ms ease-in; } .input { outline: none; }`,
  },
  {
    name: 'Unguided Tailwind Card (transition-all + scale-0 + duration-700 + outline-none)',
    contract: stdContract,
    file: 'BadCard.tsx',
    code: `export const Bad = () => <button className="transition-all duration-700 scale-0 outline-none">Save</button>;`,
  },
  {
    name: 'Linear Contract Breach (380ms exceeds Linear 260ms max + bare hover)',
    contract: linearContract,
    file: 'slow-for-linear.css',
    code: `.pop { transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1); } .row:hover { background: #111; }`,
  },
];

const goodSamples = [
  {
    name: 'MOTION.md Modal (origin scale(0.96) + GPU-only + reduced-motion)',
    contract: stdContract,
    file: 'good-modal.css',
    code: `
      .modal { transform-origin: top right; transform: scale(0.96); opacity: 0; transition: transform 170ms cubic-bezier(0.22, 1, 0.36, 1), opacity 140ms cubic-bezier(0.22, 1, 0.36, 1); }
      @media (hover: hover) { .btn:hover { opacity: 0.92; } }
      @media (prefers-reduced-motion: reduce) { .modal { transition-duration: 0.01ms; } }
    `,
  },
  {
    name: 'MOTION.md Form (0fr->1fr grid + focus-visible + reduced-motion)',
    contract: stdContract,
    file: 'good-form.css',
    code: `
      .err { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 180ms cubic-bezier(0.22, 1, 0.36, 1); }
      .input:focus-visible { outline: 2px solid #0a0a0a; outline-offset: 2px; }
      @media (prefers-reduced-motion: reduce) { .err { transition-duration: 0.01ms; } }
    `,
  },
  {
    name: 'MOTION.md Tailwind Card (transition-transform + duration-150 + motion-reduce + focus-visible)',
    contract: stdContract,
    file: 'GoodCard.tsx',
    code: `export const Good = () => <button className="transition-transform duration-150 motion-reduce:transition-none focus-visible:ring-2">Save</button>;`,
  },
  {
    name: 'Linear Contract Compliant (160ms <= 260ms + scoped hover + reduced-motion)',
    contract: linearContract,
    file: 'fast-for-linear.css',
    code: `
      .pop { transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1), opacity 140ms cubic-bezier(0.22, 1, 0.36, 1); }
      @media (hover: hover) { .row:hover { background-color: #111; } }
      @media (prefers-reduced-motion: reduce) { .pop { transition-duration: 0.01ms; } }
    `,
  },
];

let badSum = 0;
for (const s of badSamples) {
  const r = auditSource(s.code, s.file, s.contract);
  badSum += r.score;
  check(!r.ok && r.score <= 75, `[Bad Sample: ${s.name}] expected fail & score <= 75, got ${r.score} (ok=${r.ok})`);
  console.log(`  ✓ Bad  [${String(r.score).padStart(3)}/100 ${r.grade}] ${s.name} (${r.issues.map((i) => i.ruleId).join(', ')})`);
}

let goodSum = 0;
for (const s of goodSamples) {
  const r = auditSource(s.code, s.file, s.contract);
  goodSum += r.score;
  check(r.ok && r.score === 100, `[Good Sample: ${s.name}] expected 100/100, got ${r.score} (${r.issues.map((i) => i.ruleId).join(', ')})`);
  console.log(`  ✓ Good [${String(r.score).padStart(3)}/100 ${r.grade}] ${s.name}`);
}

const badMean = Math.round(badSum / badSamples.length);
const goodMean = Math.round(goodSum / goodSamples.length);
const delta = goodMean - badMean;
check(delta >= 40, `Expected Good-vs-Bad mean score delta >= +40, got +${delta}`);

// Self-audit ./site against ./standard/MOTION.md
const siteAudit = auditPath(path.join(ROOT, 'site'), { motionPath: path.join(ROOT, 'standard/MOTION.md') });
check(siteAudit.counts.p0 === 0 && siteAudit.score >= 95, `./site self-audit failed: score ${siteAudit.score}/100, issues: ${siteAudit.issues.map((i) => `${i.file}:${i.line} ${i.ruleId}`).join('; ')}`);
console.log(`  ✓ Self-Audit ./site [${siteAudit.score}/100 ${siteAudit.grade}] (${siteAudit.counts.total} issues across ${siteAudit.filesScanned} files)`);
console.log(`  → Suite 2 Summary: Bad Mean ${badMean}/100 vs Good Mean ${goodMean}/100 (Separation +${delta} pts)\n`);

if (failures > 0) {
  console.error(`Eval FAILED with ${failures} gate violation(s).`);
  process.exit(1);
}
console.log('✓ All quantitative quality eval gates PASSED.\n');
