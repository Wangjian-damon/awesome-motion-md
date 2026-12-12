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
  buildInstantPrompt,
  buildRepoSetupPrompt,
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
awesome-motion-md · Curated MOTION.md specs for iconic websites, brands & apps (Spec v${SPEC_VERSION})

Usage:
  npx github:Wangjian-damon/awesome-motion-md list
  npx github:Wangjian-damon/awesome-motion-md prompt <brand> [--mode instant|setup] [--lang en|zh]
  npx github:Wangjian-damon/awesome-motion-md add <brand> [--out MOTION.md] [--force]
  npx github:Wangjian-damon/awesome-motion-md show <brand>
  npx github:Wangjian-damon/awesome-motion-md validate

Examples:
  npx github:Wangjian-damon/awesome-motion-md prompt duolingo          # Zero-setup paste-anywhere AI prompt
  npx github:Wangjian-damon/awesome-motion-md prompt wechat --lang zh  # Chinese instant AI prompt
  npx github:Wangjian-damon/awesome-motion-md add linear               # Write ./MOTION.md to repo root

Verify compliance in any repo with MotionKit's zero-dep static auditor:
  npx github:Wangjian-damon/motion-kit lint ./src
`.trim());
}

function findBrand(brands, rawId) {
  const id = String(rawId || '').trim().toLowerCase();
  return brands.find((b) => b.dirId === id || b.parsed.meta.id === id);
}

const brands = loadAllBrands(ROOT);

if (flags.has('-h') || flags.has('--help') || cmd === 'help') {
  printHelp();
} else if (cmd === 'list') {
  console.log(`\nawesome-motion-md · ${brands.length} curated MOTION.md specs (Spec v${SPEC_VERSION})\n`);
  for (const b of brands) {
    const m = b.parsed.meta;
    console.log(
      `  ${m.id.padEnd(13)} ${m.name.padEnd(18)} max ${(m.tempo?.max || '').padEnd(6)} [${m.tone.padEnd(10)}] ${m.tagline}`,
    );
  }
  console.log('\nZero-setup AI prompt: npx github:Wangjian-damon/awesome-motion-md prompt <brand>');
  console.log('Write to repo root:   npx github:Wangjian-damon/awesome-motion-md add <brand>\n');
} else if (cmd === 'show') {
  const target = findBrand(brands, positional[1]);
  if (!target) {
    console.error(`Error: Unknown brand "${positional[1] || ''}". Run "list" to inspect available MOTION.md specs.`);
    process.exit(1);
  }
  process.stdout.write(target.raw);
} else if (cmd === 'prompt') {
  const target = findBrand(brands, positional[1]);
  if (!target) {
    console.error(`Error: Unknown brand "${positional[1] || ''}". Run "list" to inspect available MOTION.md specs.`);
    process.exit(1);
  }
  const lang = flagValues['--lang'] || 'en';
  const mode = String(flagValues['--mode'] || 'instant').toLowerCase();
  if (mode === 'setup') {
    console.log(buildRepoSetupPrompt(target.parsed.meta, { lang }));
  } else {
    console.log(buildInstantPrompt(target.parsed, { lang }));
  }
} else if (cmd === 'add') {
  const target = findBrand(brands, positional[1]);
  if (!target) {
    console.error(`Error: Unknown brand "${positional[1] || ''}". Run "list" to inspect available MOTION.md specs.`);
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
  let okCount = 0;
  let failCount = 0;
  for (const b of brands) {
    if (b.validation.ok) {
      okCount++;
      console.log(`  ✓ ${b.relPath} (${b.parsed.lineCount} lines, max ${b.parsed.meta.tempo.max}, ${b.parsed.meta.budget.specs.length} specs)`);
    } else {
      failCount++;
      console.error(`  ✗ ${b.relPath}`);
      for (const e of b.validation.errors) console.error(`      - ${e}`);
    }
  }
  console.log(`\nValidated ${okCount}/${brands.length} MOTION.md files against SPEC.md v${SPEC_VERSION}.`);
  if (failCount > 0) process.exit(1);
} else {
  console.error(`Unknown command: ${cmd}`);
  printHelp();
  process.exit(1);
}
