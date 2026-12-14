#!/usr/bin/env node
/**
 * scripts/build.mjs — Single-source compiler for awesome-motion-md.
 *
 * Reads motion-md/<brand>/MOTION.md -> validates against SPEC.md v1.0 -> emits:
 *   1. dist/catalog.json
 *   2. site/catalog.data.js
 *   3. llms.txt
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SPEC_VERSION,
  loadAllBrands,
  loadAllPatterns,
  parseDurationMs,
  getBrandGroup,
  buildInstantPrompt,
  buildRepoSetupPrompt,
  buildPatternInstantPrompt,
  buildPatternRepoSetupPrompt,
} from '../src/schema.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const loaded = loadAllBrands(ROOT);
if (loaded.length === 0) {
  console.error('Error: No motion-md/*/MOTION.md files found.');
  process.exit(1);
}

const brandIdSet = new Set(loaded.map((b) => b.dirId));
const loadedPatterns = loadAllPatterns(ROOT, { knownBrandIds: brandIdSet });
if (loadedPatterns.length === 0) {
  console.error('Error: No patterns/*/MOTION.md files found.');
  process.exit(1);
}

let hasErrors = false;
for (const item of [...loaded, ...loadedPatterns]) {
  if (!item.validation.ok) {
    hasErrors = true;
    console.error(`✗ ${item.relPath} failed SPEC.md v${SPEC_VERSION} validation:`);
    for (const err of item.validation.errors) {
      console.error(`  - ${err}`);
    }
  }
}

for (const pat of loadedPatterns) {
  if (brandIdSet.has(pat.dirId)) {
    hasErrors = true;
    console.error(`✗ ID collision between brand and pattern category: "${pat.dirId}"`);
  }
}

if (hasErrors) process.exit(1);

const brands = loaded.map(({ relPath, raw, parsed }) => {
  const m = parsed.meta;
  const tempoMs = {
    press: parseDurationMs(m.tempo.press),
    micro: parseDurationMs(m.tempo.micro),
    enter: parseDurationMs(m.tempo.enter),
    panel: parseDurationMs(m.tempo.panel),
    max: parseDurationMs(m.tempo.max),
  };

  return {
    id: m.id,
    name: m.name,
    category: m.category,
    group: getBrandGroup(m),
    scenarios: Array.isArray(m.scenarios) ? m.scenarios : [],
    tagline: m.tagline,
    tagline_zh: m.tagline_zh,
    personality: m.personality,
    tone: m.tone,
    platforms: m.platforms,
    pairs_with_design_md: m.pairs_with_design_md || '',
    inherits: m.inherits || './DESIGN.md',
    surface_polarity: m.surface_polarity || 'dark',
    accent_hint: m.accent_hint || '#5e6ad2',
    tempo: m.tempo,
    tempo_ms: tempoMs,
    easing: m.easing,
    scale: m.scale,
    mechanics: m.mechanics,
    macro: m.macro || null,
    spring: m.spring || null,
    budget: m.budget,
    reduced_motion: m.reduced_motion,
    analysis_basis: m.analysis_basis,
    relPath,
    lineCount: parsed.lineCount,
    charCount: parsed.charCount,
    philosophy: parsed.philosophy,
    primitives: parsed.primitives,
    primitives_zh: Array.isArray(m.primitives_zh) ? m.primitives_zh : [],
    doNotAnimate: parsed.doNotAnimate,
    do_not_zh: Array.isArray(m.do_not_zh) ? m.do_not_zh : [],
    knownGaps: parsed.knownGaps,
    instantPromptEn: buildInstantPrompt(parsed, { lang: 'en' }),
    instantPromptZh: buildInstantPrompt(parsed, { lang: 'zh' }),
    agentPromptEn: buildRepoSetupPrompt(m, { lang: 'en' }),
    agentPromptZh: buildRepoSetupPrompt(m, { lang: 'zh' }),
    raw,
  };
});

const patterns = loadedPatterns.map(({ relPath, raw, parsed }) => {
  const m = parsed.meta;
  const tempoMs = {
    press: parseDurationMs(m.tempo.press),
    micro: parseDurationMs(m.tempo.micro),
    enter: parseDurationMs(m.tempo.enter),
    panel: parseDurationMs(m.tempo.panel),
    max: parseDurationMs(m.tempo.max),
  };

  return {
    id: m.id,
    kind: 'pattern',
    name: m.name,
    name_zh: m.name_zh,
    tier: m.tier,
    tone: m.tone,
    tagline: m.tagline,
    tagline_zh: m.tagline_zh,
    platforms: m.platforms,
    inherits: m.inherits || './DESIGN.md',
    surface_polarity: m.surface_polarity || 'dark',
    accent_hint: m.accent_hint || '#0a0a0a',
    related_brands: Array.isArray(m.related_brands) ? m.related_brands : [],
    tempo: m.tempo,
    tempo_ms: tempoMs,
    easing: m.easing,
    budget: m.budget,
    reduced_motion: m.reduced_motion,
    analysis_basis: m.analysis_basis,
    relPath,
    lineCount: parsed.lineCount,
    charCount: parsed.charCount,
    philosophy: parsed.philosophy,
    primitives: parsed.primitives,
    primitives_zh: Array.isArray(m.primitives_zh) ? m.primitives_zh : [],
    doNotAnimate: parsed.doNotAnimate,
    do_not_zh: Array.isArray(m.do_not_zh) ? m.do_not_zh : [],
    knownGaps: parsed.knownGaps,
    instantPromptEn: buildPatternInstantPrompt(parsed, { lang: 'en' }),
    instantPromptZh: buildPatternInstantPrompt(parsed, { lang: 'zh' }),
    agentPromptEn: buildPatternRepoSetupPrompt(m, { lang: 'en' }),
    agentPromptZh: buildPatternRepoSetupPrompt(m, { lang: 'zh' }),
    raw,
  };
});

const catalog = {
  name: 'awesome-motion-md',
  specVersion: SPEC_VERSION,
  count: brands.length,
  patternCount: patterns.length,
  generatedFrom: 'motion-md/*/MOTION.md + patterns/*/MOTION.md',
  engineRepo: 'https://github.com/Wangjian-damon/motion-kit',
  brands,
  patterns,
};

// 1. Write dist/catalog.json
fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, 'dist', 'catalog.json'),
  JSON.stringify(catalog, null, 2) + '\n',
  'utf8',
);

// 2. Write site/catalog.data.js (works over HTTP and file:// with zero bundler)
fs.mkdirSync(path.join(ROOT, 'site'), { recursive: true });
const siteJs = [
  '// Auto-generated by scripts/build.mjs from motion-md/*/MOTION.md and patterns/*/MOTION.md — DO NOT EDIT BY HAND.',
  `window.AWESOME_MOTION_CATALOG = ${JSON.stringify(catalog)};`,
  '',
].join('\n');
fs.writeFileSync(path.join(ROOT, 'site', 'catalog.data.js'), siteJs, 'utf8');

// 3. Write llms.txt
const llmsLines = [
  '# awesome-motion-md',
  '',
  `> Curated MOTION.md specifications across ${patterns.length} functional motion domains and ${brands.length} iconic websites, brands, and apps — the missing dynamic half of DESIGN.md for AI coding agents.`,
  '',
  '## The AI Frontend Triad',
  '- `AGENTS.md`: How the codebase works (architecture, tests, boundaries)',
  '- `DESIGN.md`: How the UI looks (colors, typography, spacing, static surfaces)',
  '- `MOTION.md`: How the UI feels & moves (tempo, easing, 6-axis micro mechanics, 4-axis macro contracts, physics budget, Do-NOT-Animate restraint)',
  '',
  '## Specification & Zero-Setup Tooling',
  '- Spec v1.1: https://raw.githubusercontent.com/Wangjian-damon/awesome-motion-md/main/SPEC.md',
  '- Print zero-setup instant AI prompt: `npx github:Wangjian-damon/awesome-motion-md prompt <brand-or-category>`',
  '- Drop MOTION.md into repo root: `npx github:Wangjian-damon/awesome-motion-md add <brand-or-category>`',
  '- Static Motion & UI Craft Auditor (MotionKit engine): `npx github:Wangjian-damon/motion-kit lint ./src`',
  '- MotionKit MCP & 73 Atomic Physics Specs: https://github.com/Wangjian-damon/motion-kit',
  '',
  `## Motion Pattern Categories (${patterns.length})`,
  '',
  ...patterns.map(
    (p) =>
      `- **${p.name} / ${p.name_zh}** (\`${p.id}\` | tier: ${p.tier} | max ${p.tempo.max} | refs: ${(p.related_brands || []).join(', ')}): ${p.tagline}\n  - Raw MOTION.md: https://raw.githubusercontent.com/Wangjian-damon/awesome-motion-md/main/${p.relPath}`,
  ),
  '',
  `## Curated Brand MOTION.md Collection (${brands.length})`,
  '',
  ...brands.map(
    (b) =>
      `- **${b.name}** (\`${b.id}\` | ${b.category} | scenarios: ${(b.scenarios || []).join(', ')} | max ${b.tempo.max} | ${b.tone}): ${b.tagline}\n  - Raw MOTION.md: https://raw.githubusercontent.com/Wangjian-damon/awesome-motion-md/main/${b.relPath}\n  - Pairs with DESIGN.md: ${b.pairs_with_design_md || 'Any ./DESIGN.md'}`,
  ),
  '',
];
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llmsLines.join('\n'), 'utf8');

// 4. Sync README.md and README.zh-CN.md auto-generated tables & 1-click foldable prompt blocks
function replaceMarkerBlock(content, markerName, replacement) {
  const startTag = `<!-- AUTOGEN:${markerName}:START -->`;
  const endTag = `<!-- AUTOGEN:${markerName}:END -->`;
  const startIdx = content.indexOf(startTag);
  const endIdx = content.indexOf(endTag);
  if (startIdx === -1 || endIdx === -1) return content;
  return content.slice(0, startIdx + startTag.length) + '\n' + replacement.trim() + '\n' + content.slice(endIdx);
}

const LIVE_SITE_URL = 'https://wangjian-damon.github.io/awesome-motion-md/';

const patternsTableEn = [
  '| Category | Tier | Max Tempo | Signature Mechanics | Files & Interactive Studio |',
  '|---|---|---:|---|---|',
  ...patterns.map(
    (p) =>
      `| **[${p.name}](./${p.relPath})** | \`${p.tier}\` | \`${p.tempo.max}\` | ${p.tagline} | [\`MOTION.md\`](./${p.relPath}) · [Live Studio](${LIVE_SITE_URL}?view=category&cat=${p.id}&lang=en) |`,
  ),
].join('\n');

const patternsTableZh = [
  '| 动效功能分类 | 级别 | 时长上限 | 核心手感与原语 | 规范文档与交互台 |',
  '|---|---|---:|---|---|',
  ...patterns.map(
    (p) =>
      `| **[${p.name_zh} (${p.name})](./${p.relPath})** | \`${p.tier}\` | \`${p.tempo.max}\` | ${p.tagline_zh} | [\`MOTION.md\`](./${p.relPath}) · [在线试手感](${LIVE_SITE_URL}?view=category&cat=${p.id}&lang=zh) |`,
  ),
].join('\n');

const tableEn = [
  '| Brand / Product | Category | Max Tempo | Tone | Signature Feel | Files & Pairing |',
  '|---|---|---:|---|---|---|',
  ...brands.map(
    (b) =>
      `| **[${b.name}](./${b.relPath})** | ${b.category} | \`${b.tempo.max}\` | \`${b.tone}\` | ${b.tagline} | [\`MOTION.md\`](./${b.relPath}) · [Live Feel](${LIVE_SITE_URL}?brand=${b.id}&lang=en)${b.pairs_with_design_md ? ` · [DESIGN.md](${b.pairs_with_design_md})` : ''} |`,
  ),
].join('\n');

const tableZh = [
  '| 网站 / 品牌 / App | 分类 | 时长上限 | 档位 | 核心动态手感 | 文件与体验 |',
  '|---|---|---:|---|---|---|',
  ...brands.map(
    (b) =>
      `| **[${b.name}](./${b.relPath})** | ${b.category} | \`${b.tempo.max}\` | \`${b.tone}\` | ${b.tagline_zh} | [\`MOTION.md\`](./${b.relPath}) · [在线试手感](${LIVE_SITE_URL}?brand=${b.id}&lang=zh)${b.pairs_with_design_md ? ` · [DESIGN.md](${b.pairs_with_design_md})` : ''} |`,
  ),
].join('\n');

const promptsEn = brands
  .map(
    (b) =>
      `<details>\n<summary><strong>${b.name}</strong> — ${b.tagline} (<code>max ${b.tempo.max}</code> · click to copy AI prompt)</summary>\n\n\`\`\`text\n${b.instantPromptEn}\n\`\`\`\n</details>`,
  )
  .join('\n\n');

const promptsZh = brands
  .map(
    (b) =>
      `<details>\n<summary><strong>${b.name}</strong> — ${b.tagline_zh}（<code>上限 ${b.tempo.max}</code> · 展开一键复制 AI 指令）</summary>\n\n\`\`\`text\n${b.instantPromptZh}\n\`\`\`\n</details>`,
  )
  .join('\n\n');

const readmeEnPath = path.join(ROOT, 'README.md');
if (fs.existsSync(readmeEnPath)) {
  let md = fs.readFileSync(readmeEnPath, 'utf8');
  md = replaceMarkerBlock(md, 'PATTERNS_EN', patternsTableEn);
  md = replaceMarkerBlock(md, 'COLLECTION_EN', tableEn);
  md = replaceMarkerBlock(md, 'PROMPTS_EN', promptsEn);
  fs.writeFileSync(readmeEnPath, md, 'utf8');
}

const readmeZhPath = path.join(ROOT, 'README.zh-CN.md');
if (fs.existsSync(readmeZhPath)) {
  let md = fs.readFileSync(readmeZhPath, 'utf8');
  md = replaceMarkerBlock(md, 'PATTERNS_ZH', patternsTableZh);
  md = replaceMarkerBlock(md, 'COLLECTION_ZH', tableZh);
  md = replaceMarkerBlock(md, 'PROMPTS_ZH', promptsZh);
  fs.writeFileSync(readmeZhPath, md, 'utf8');
}

console.log(`✓ Built awesome-motion-md catalog (${brands.length} brands + ${patterns.length} pattern categories) -> dist/catalog.json, site/catalog.data.js, llms.txt, READMEs`);
