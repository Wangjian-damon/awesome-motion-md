#!/usr/bin/env node
/**
 * bin/cli.mjs — Zero-dependency CLI for awesome-motion-md.
 *
 * Usage:
 *   awesome-motion-md list
 *   awesome-motion-md prompt <brand> [--mode instant|setup] [--lang en|zh]
 *   awesome-motion-md add <brand> [--out MOTION.md] [--force]
 *   awesome-motion-md extract <url|dir|probe.json> [--out MOTION.md] [--name "..."] [--json] [--force]
 *   awesome-motion-md audit <dir|file> [--motion ./MOTION.md] [--json] [--strict]
 *   awesome-motion-md probe
 *   awesome-motion-md show <brand>
 *   awesome-motion-md validate [path/to/MOTION.md]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SPEC_VERSION,
  parseMotionMd,
  validateMotionMd,
  loadStandard,
  loadAllBrands,
  loadAllPatterns,
  buildInstantPrompt,
  buildRepoSetupPrompt,
  buildPatternInstantPrompt,
  buildPatternRepoSetupPrompt,
} from '../src/schema.mjs';
import { extractTarget, getBrowserProbeScript } from '../src/extractor.mjs';
import { auditPath, formatAuditReport } from '../src/auditor.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const positional = [];
const flags = new Set();
const flagValues = {};

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--out' || a === '--lang' || a === '--mode' || a === '--name' || a === '--id' || a === '--motion') {
    const next = args[i + 1];
    if (!next || next.startsWith('-')) {
      console.error(`Error: Missing value for flag ${a}.`);
      process.exit(1);
    }
    flagValues[a] = next;
    i++;
  } else if (a.startsWith('--') || a === '-h') {
    flags.add(a);
  } else {
    positional.push(a);
  }
}

const cmd = positional[0] || 'help';

function printHelp() {
  console.log(`
awesome-motion-md · MOTION.md v${SPEC_VERSION} Open Standard + 8 motion categories & 25 iconic websites/apps

Usage:
  npx awesome-motion-md list
  npx awesome-motion-md prompt <standard|brand|category> [--mode instant|setup] [--lang en|zh]
  npx awesome-motion-md add <standard|brand|category> [--out MOTION.md] [--force]
  npx awesome-motion-md extract <url|dir|probe.json> [--out MOTION.md] [--name "..."] [--json] [--force]
  npx awesome-motion-md audit <dir|file> [--motion ./MOTION.md] [--json] [--strict]
  npx awesome-motion-md probe
  npx awesome-motion-md show <standard|brand|category>
  npx awesome-motion-md validate [path/to/MOTION.md]

Examples:
  npx awesome-motion-md extract https://stripe.com --out MOTION.md   # Extract from any live site
  npx awesome-motion-md extract ./src --out MOTION.md                # Extract from local codebase
  npx awesome-motion-md audit ./src --strict                         # Score UI against active ./MOTION.md
  npx awesome-motion-md probe | pbcopy                               # Copy live browser WAAPI probe
  npx awesome-motion-md prompt standard --lang zh                    # Universal Open Standard prompt
  npx awesome-motion-md add standard                                 # Write neutral standard ./MOTION.md
  npx awesome-motion-md prompt linear                                # Brand AI prompt

Verify compliance in any repo (built-in contract audit or extended 18-rule MotionKit lint):
  npx awesome-motion-md audit ./src --strict
  npx github:Wangjian-damon/motion-kit lint ./src
`.trim());
}

function findTarget(standard, brands, patterns, rawId) {
  const id = String(rawId || '').trim().toLowerCase();
  if (standard && (id === 'standard' || id === 'std' || id === 'base')) return standard;
  const pat = patterns.find((p) => p.dirId === id || p.parsed.meta.id === id);
  if (pat) return pat;
  return brands.find((b) => b.dirId === id || b.parsed.meta.id === id) || null;
}

const standard = loadStandard(ROOT);
const brands = loadAllBrands(ROOT);
const patterns = loadAllPatterns(ROOT, { knownBrandIds: new Set(brands.map((b) => b.dirId)) });

if (flags.has('-h') || flags.has('--help') || cmd === 'help') {
  printHelp();
} else if (cmd === 'audit') {
  const target = positional[1] || '.';
  try {
    const result = auditPath(target, { motionPath: flagValues['--motion'] || null });
    if (flags.has('--json')) {
      process.stdout.write(JSON.stringify(result, null, 2) + '\n');
    } else {
      console.log(formatAuditReport(result));
    }
    if (flags.has('--strict') && !result.ok) {
      process.exit(1);
    }
  } catch (err) {
    console.error(`Audit failed: ${err?.message || err}`);
    process.exit(1);
  }
} else if (cmd === 'probe') {
  process.stdout.write(getBrowserProbeScript() + '\n');
} else if (cmd === 'extract') {
  const target = positional[1];
  if (!target) {
    console.error('Error: Missing target. Pass a URL (https://...), local directory (./src), or probe.json file.');
    console.error('Example: npx awesome-motion-md extract ./src --out MOTION.md');
    process.exit(1);
  }
  try {
    const result = await extractTarget(target, {
      name: flagValues['--name'] || '',
      id: flagValues['--id'] || '',
    });
    const { analysis, markdown, parsed, validation } = result;
    if (flags.has('--json')) {
      process.stdout.write(JSON.stringify({ analysis, validation, markdown }, null, 2) + '\n');
    } else if (flagValues['--out']) {
      const outPath = path.resolve(process.cwd(), flagValues['--out']);
      if (fs.existsSync(outPath) && !flags.has('--force')) {
        console.error(`Error: ${flagValues['--out']} already exists. Pass --force to overwrite.`);
        process.exit(1);
      }
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, markdown, 'utf8');
      const ev = analysis.evidence;
      console.log(`✓ Extracted ${analysis.name} MOTION.md -> ${outPath}`);
      console.log(`  Source:   ${analysis.sourceKind} (${analysis.sourceLabel}) · confidence: ${ev.confidence}`);
      console.log(`  Physics:  press ${analysis.tempo.press} · enter ${analysis.tempo.enter} · max ${analysis.tempo.max} · ${analysis.easing.enter}`);
      console.log(`  Signals:  ${ev.durationsSampled} durations, ${ev.uniqueCurves.length} curves, ${ev.keyframesCount} keyframes${ev.liveAnimationsCaptured ? `, ${ev.liveAnimationsCaptured} live WAAPI` : ''}`);
      console.log(`  SPEC v2:  ${validation.ok ? `PASS (${parsed.lineCount} lines)` : `WARNINGS: ${validation.errors.join('; ')}`}`);
    } else {
      process.stdout.write(markdown);
      console.error(`\n# Extracted ${analysis.name} (${analysis.sourceKind}) · max ${analysis.tempo.max} · ${analysis.easing.enter} · SPEC v2.0 ${validation.ok ? 'PASS' : 'WARN'} (${parsed.lineCount} lines)`);
    }
  } catch (err) {
    console.error(`Extract failed: ${err?.message || err}`);
    process.exit(1);
  }
} else if (cmd === 'list') {
  console.log(`\nawesome-motion-md · Open Standard v${SPEC_VERSION} + ${patterns.length} motion categories × ${brands.length} iconic brand specs\n`);
  if (standard) {
    const sm = standard.parsed.meta;
    console.log('Universal Open Standard (1):');
    console.log(
      `  ${sm.id.padEnd(20)} ${'standard'.padEnd(9)} max ${(sm.tempo?.max || '').padEnd(6)} ${sm.name} (${sm.name_zh})`,
    );
    console.log('');
  }
  console.log(`Motion Pattern Categories (${patterns.length}):`);
  for (const p of patterns) {
    const m = p.parsed.meta;
    console.log(
      `  ${m.id.padEnd(20)} ${(m.tier || 'core').padEnd(9)} max ${(m.tempo?.max || '').padEnd(6)} ${m.name} (${m.name_zh})`,
    );
  }
  console.log(`\nIconic Brand & App Specs (${brands.length}):`);
  for (const b of brands) {
    const m = b.parsed.meta;
    console.log(
      `  ${m.id.padEnd(13)} ${m.name.padEnd(18)} max ${(m.tempo?.max || '').padEnd(6)} [${m.tone.padEnd(10)}] ${m.tagline}`,
    );
  }
  console.log('\nZero-setup AI prompt: npx awesome-motion-md prompt <standard|brand|category>');
  console.log('Write to repo root:   npx awesome-motion-md add <standard|brand|category>\n');
} else if (cmd === 'show') {
  const target = findTarget(standard, brands, patterns, positional[1]);
  if (!target) {
    console.error(`Error: Unknown spec "${positional[1] || ''}". Try "standard" or run "list" to inspect available MOTION.md specs.`);
    process.exit(1);
  }
  process.stdout.write(target.raw);
} else if (cmd === 'prompt') {
  const target = findTarget(standard, brands, patterns, positional[1]);
  if (!target) {
    console.error(`Error: Unknown spec "${positional[1] || ''}". Try "standard" or run "list" to inspect available MOTION.md specs.`);
    process.exit(1);
  }
  const lang = flagValues['--lang'] || 'en';
  const mode = String(flagValues['--mode'] || 'instant').toLowerCase();
  const isPattern = target.kind === 'pattern';
  if (mode === 'setup') {
    console.log(isPattern ? buildPatternRepoSetupPrompt(target.parsed.meta, { lang }) : buildRepoSetupPrompt(target.parsed.meta, { lang }));
  } else {
    console.log(isPattern ? buildPatternInstantPrompt(target.parsed, { lang }) : buildInstantPrompt(target.parsed, { lang }));
  }
} else if (cmd === 'add') {
  const target = findTarget(standard, brands, patterns, positional[1]);
  if (!target) {
    console.error(`Error: Unknown spec "${positional[1] || ''}". Try "standard" or run "list" to inspect available MOTION.md specs.`);
    process.exit(1);
  }
  const outRel = flagValues['--out'] || 'MOTION.md';
  const outPath = path.resolve(process.cwd(), outRel);
  if (fs.existsSync(outPath) && !flags.has('--force')) {
    console.error(`Error: ${outRel} already exists. Pass --force to overwrite or --out <path> to write elsewhere.`);
    process.exit(1);
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, target.raw, 'utf8');

  const m = target.parsed.meta;
  console.log(`✓ Wrote ${m.name} MOTION.md -> ${outPath}`);
  console.log('');
  console.log('Next steps:');
  console.log('  1. Add 2 lines to AGENTS.md / CLAUDE.md / .cursor/rules:');
  console.log('     "Before building or editing UI, read ./DESIGN.md for visual tokens and ./MOTION.md for motion tempo, interaction states, and Do-NOT-Animate rules."');
  if (m.pairs_with_design_md) {
    console.log(`  2. Pair with matching DESIGN.md: ${m.pairs_with_design_md}`);
  }
  console.log('  3. Audit your code against this MOTION.md contract before shipping:');
  console.log('     npx awesome-motion-md audit ./src --strict');
  console.log('     # Optional deeper 18-rule craft check: npx github:Wangjian-damon/motion-kit lint ./src');
} else if (cmd === 'validate') {
  if (positional[1]) {
    const filePath = path.resolve(process.cwd(), positional[1]);
    if (!fs.existsSync(filePath)) {
      console.error(`Error: File not found: ${filePath}`);
      process.exit(1);
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = parseMotionMd(raw);
    const res = validateMotionMd(parsed, { raw });
    if (res.ok) {
      const m = parsed.meta;
      console.log(`✓ ${positional[1]} is valid SPEC.md v${m.version || SPEC_VERSION} (${parsed.lineCount} lines, max ${m.tempo?.max || '?'}, tone ${m.tone || '?'})`);
    } else {
      console.error(`✗ ${positional[1]} failed SPEC.md v${SPEC_VERSION} validation (${res.errors.length} issue(s)):`);
      for (const e of res.errors) console.error(`  - ${e}`);
      process.exit(1);
    }
  } else {
    let stdOk = 0;
    let brandOk = 0;
    let patOk = 0;
    let failCount = 0;
    if (!standard) {
      failCount++;
      console.error('  ✗ standard/MOTION.md missing');
    } else if (standard.validation.ok) {
      stdOk = 1;
      console.log(`  ✓ ${standard.relPath} (${standard.parsed.lineCount} lines, max ${standard.parsed.meta.tempo.max}, ${standard.parsed.meta.budget.specs.length} specs)`);
    } else {
      failCount++;
      console.error(`  ✗ ${standard.relPath}`);
      for (const e of standard.validation.errors) console.error(`      - ${e}`);
    }
    for (const b of brands) {
      if (b.validation.ok) {
        brandOk++;
        console.log(`  ✓ ${b.relPath} (${b.parsed.lineCount} lines, max ${b.parsed.meta.tempo.max}, ${b.parsed.meta.budget.specs.length} specs)`);
      } else {
        failCount++;
        console.error(`  ✗ ${b.relPath}`);
        for (const e of b.validation.errors) console.error(`      - ${e}`);
      }
    }
    for (const p of patterns) {
      if (p.validation.ok) {
        patOk++;
        console.log(`  ✓ ${p.relPath} (${p.parsed.lineCount} lines, tier ${p.parsed.meta.tier}, max ${p.parsed.meta.tempo.max}, ${p.parsed.meta.budget.specs.length} specs)`);
      } else {
        failCount++;
        console.error(`  ✗ ${p.relPath}`);
        for (const e of p.validation.errors) console.error(`      - ${e}`);
      }
    }
    console.log(`\nValidated ${stdOk}/1 standard, ${brandOk}/${brands.length} brands, and ${patOk}/${patterns.length} pattern categories against SPEC.md v${SPEC_VERSION}.`);
    if (failCount > 0) process.exit(1);
  }
} else {
  console.error(`Unknown command: ${cmd}`);
  printHelp();
  process.exit(1);
}
