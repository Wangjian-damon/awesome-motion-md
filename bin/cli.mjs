#!/usr/bin/env node
/**
 * bin/cli.mjs — Zero-dependency CLI for awesome-motion-md.
 *
 * Usage:
 *   awesome-motion-md list
 *   awesome-motion-md prompt <brand> [--mode instant|setup] [--lang en|zh]
 *   awesome-motion-md add <brand> [--out MOTION.md] [--force]
 *   awesome-motion-md show <brand>
 *   awesome-motion-md validate
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SPEC_VERSION,
  loadAllBrands,
  loadAllPatterns,
  buildInstantPrompt,
  buildRepoSetupPrompt,
  buildPatternInstantPrompt,
  buildPatternRepoSetupPrompt,
} from '../src/schema.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const positional = [];
const flags = new Set();
const flagValues = {};

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--out' || a === '--lang' || a === '--mode') {
    flagValues[a] = args[i + 1] || '';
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
awesome-motion-md · Curated MOTION.md specs for 8 motion categories & 25 iconic websites/apps (Spec v${SPEC_VERSION})

Usage:
  npx github:Wangjian-damon/awesome-motion-md list
  npx github:Wangjian-damon/awesome-motion-md prompt <brand-or-category> [--mode instant|setup] [--lang en|zh]
  npx github:Wangjian-damon/awesome-motion-md add <brand-or-category> [--out MOTION.md] [--force]
  npx github:Wangjian-damon/awesome-motion-md show <brand-or-category>
  npx github:Wangjian-damon/awesome-motion-md validate

Examples:
  npx github:Wangjian-damon/awesome-motion-md prompt data-viz --lang zh    # Category AI prompt (Data Viz & Charts)
  npx github:Wangjian-damon/awesome-motion-md prompt duolingo             # Brand AI prompt
  npx github:Wangjian-damon/awesome-motion-md add forms-validation        # Write ./MOTION.md to repo root

Verify compliance in any repo with MotionKit's zero-dep static auditor:
  npx github:Wangjian-damon/motion-kit lint ./src
`.trim());
}

function findTarget(brands, patterns, rawId) {
  const id = String(rawId || '').trim().toLowerCase();
  const pat = patterns.find((p) => p.dirId === id || p.parsed.meta.id === id);
  if (pat) return pat;
  return brands.find((b) => b.dirId === id || b.parsed.meta.id === id) || null;
}

const brands = loadAllBrands(ROOT);
const patterns = loadAllPatterns(ROOT, { knownBrandIds: new Set(brands.map((b) => b.dirId)) });

if (flags.has('-h') || flags.has('--help') || cmd === 'help') {
  printHelp();
} else if (cmd === 'list') {
  console.log(`\nawesome-motion-md · ${patterns.length} motion categories × ${brands.length} iconic brand specs (Spec v${SPEC_VERSION})\n`);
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
  console.log('\nZero-setup AI prompt: npx github:Wangjian-damon/awesome-motion-md prompt <brand-or-category>');
  console.log('Write to repo root:   npx github:Wangjian-damon/awesome-motion-md add <brand-or-category>\n');
} else if (cmd === 'show') {
  const target = findTarget(brands, patterns, positional[1]);
  if (!target) {
    console.error(`Error: Unknown brand or pattern category "${positional[1] || ''}". Run "list" to inspect available MOTION.md specs.`);
    process.exit(1);
  }
  process.stdout.write(target.raw);
} else if (cmd === 'prompt') {
  const target = findTarget(brands, patterns, positional[1]);
  if (!target) {
    console.error(`Error: Unknown brand or pattern category "${positional[1] || ''}". Run "list" to inspect available MOTION.md specs.`);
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
  const target = findTarget(brands, patterns, positional[1]);
  if (!target) {
    console.error(`Error: Unknown brand or pattern category "${positional[1] || ''}". Run "list" to inspect available MOTION.md specs.`);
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
  console.log('  3. Audit your code before shipping:');
  console.log('     npx github:Wangjian-damon/motion-kit lint ./src');
} else if (cmd === 'validate') {
  let brandOk = 0;
  let patOk = 0;
  let failCount = 0;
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
  console.log(`\nValidated ${brandOk}/${brands.length} brands and ${patOk}/${patterns.length} pattern categories against SPEC.md v${SPEC_VERSION}.`);
  if (failCount > 0) process.exit(1);
} else {
  console.error(`Unknown command: ${cmd}`);
  printHelp();
  process.exit(1);
}
