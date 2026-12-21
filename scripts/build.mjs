#!/usr/bin/env node
/**
 * scripts/build.mjs — Single-source compiler for awesome-motion-md.
 *
 * Reads standard/MOTION.md + motion-md/<brand>/MOTION.md + patterns/<cat>/MOTION.md
 * Validates against SPEC.md v2.0 -> emits:
 *   1. dist/catalog.json
 *   2. site/catalog.data.js
 *   3. llms.txt
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SPEC_VERSION,
  loadStandard,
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

const loadedStandard = loadStandard(ROOT);
if (!loadedStandard) {
  console.error('Error: standard/MOTION.md not found.');
  process.exit(1);
}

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
for (const item of [loadedStandard, ...loaded, ...loadedPatterns]) {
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

function compileSpecItem({ relPath, raw, parsed }, { kind }) {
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
    kind,
    name: m.name,
    name_zh: m.name_zh || m.name,
    category: m.category,
    group: kind === 'standard' ? 'standard' : getBrandGroup(m),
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
    forms: m.forms || null,
    canvas: m.canvas || null,
    spatial_3d: m.spatial_3d || null,
    native_mapping: m.native_mapping || null,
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
    platformMatrix: parsed.platformMatrix || null,
    componentMatrix: parsed.componentMatrix || null,
    instantPromptEn: buildInstantPrompt(parsed, { lang: 'en' }),
    instantPromptZh: buildInstantPrompt(parsed, { lang: 'zh' }),
    agentPromptEn: buildRepoSetupPrompt(m, { lang: 'en' }),
    agentPromptZh: buildRepoSetupPrompt(m, { lang: 'zh' }),
    raw,
  };
}

const standard = compileSpecItem(loadedStandard, { kind: 'standard' });
const brands = loaded.map((item) => compileSpecItem(item, { kind: 'brand' }));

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
    forms: m.forms || null,
    canvas: m.canvas || null,
    spatial_3d: m.spatial_3d || null,
    native_mapping: m.native_mapping || null,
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
    platformMatrix: parsed.platformMatrix || null,
    componentMatrix: parsed.componentMatrix || null,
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
  standardCount: 1,
  count: brands.length,
  patternCount: patterns.length,
  generatedFrom: 'standard/MOTION.md + motion-md/*/MOTION.md + patterns/*/MOTION.md',
  engineRepo: 'https://github.com/Wangjian-damon/motion-kit',
  standard,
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

// 2. Write lean site/catalog.data.js (works over HTTP and file:// with zero bundler)
const toSiteItem = (item) => ({
  id: item.id,
  kind: item.kind,
  tier: item.tier,
  name: item.name,
  name_zh: item.name_zh,
  category: item.category,
  group: item.group,
  scenarios: item.scenarios,
  tagline: item.tagline,
  tagline_zh: item.tagline_zh,
  personality: item.personality,
  tone: item.tone,
  platforms: item.platforms,
  pairs_with_design_md: item.pairs_with_design_md,
  surface_polarity: item.surface_polarity,
  accent_hint: item.accent_hint,
  tempo: item.tempo,
  tempo_ms: item.tempo_ms,
  easing: item.easing,
  scale: item.scale,
  mechanics: item.mechanics,
  macro: item.macro,
  relPath: item.relPath,
  lineCount: item.lineCount,
  specCount: item.componentMatrix?.rows?.length || 0,
  primitives: item.primitives,
  primitives_zh: item.primitives_zh,
  doNotAnimate: item.doNotAnimate,
  do_not_zh: item.do_not_zh,
  instantPromptEn: item.instantPromptEn,
  instantPromptZh: item.instantPromptZh,
  raw: item.raw,
});
const siteCatalog = {
  name: catalog.name,
  specVersion: catalog.specVersion,
  standardCount: catalog.standardCount,
  count: catalog.count,
  patternCount: catalog.patternCount,
  standard: toSiteItem(standard),
  brands: brands.map(toSiteItem),
  patterns: patterns.map(toSiteItem),
};
fs.mkdirSync(path.join(ROOT, 'site'), { recursive: true });
const siteJs = [
  '// Auto-generated by scripts/build.mjs from standard/MOTION.md, motion-md/*/MOTION.md, and patterns/*/MOTION.md — DO NOT EDIT BY HAND.',
  `window.AWESOME_MOTION_CATALOG = ${JSON.stringify(siteCatalog)};`,
  '',
].join('\n');
fs.writeFileSync(path.join(ROOT, 'site', 'catalog.data.js'), siteJs, 'utf8');

// 2b. Write site/extractor.browser.js (single-source browser build of src/extractor-core.mjs)
const extractorCoreSrc = fs.readFileSync(path.join(ROOT, 'src', 'extractor-core.mjs'), 'utf8');
const strippedExtractorSrc = extractorCoreSrc.replace(/^export\s+(?=(?:const|function)\s+)/gm, '');
const extractorBrowserJs = [
  '// Auto-generated by scripts/build.mjs from src/extractor-core.mjs — DO NOT EDIT BY HAND.',
  '(function () {',
  "  'use strict';",
  strippedExtractorSrc,
  '  window.AWESOME_MOTION_EXTRACTOR = {',
  '    PROBE_FORMAT,',
  '    analyzeMotionSignals,',
  '    compileMotionFromProbe,',
  '    renderExtractedMotionMd,',
  '    getBrowserProbeScript,',
  '  };',
  '})();',
  '',
].join('\n');
fs.writeFileSync(path.join(ROOT, 'site', 'extractor.browser.js'), extractorBrowserJs, 'utf8');
fs.mkdirSync(path.join(ROOT, 'extension'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'extension', 'extractor.browser.js'), extractorBrowserJs, 'utf8');

// 3. Write llms.txt
const llmsLines = [
  '# awesome-motion-md',
  '',
  `> Open MOTION.md v${SPEC_VERSION} standard — one ~130-line universal motion contract built on 5 physics laws (Web + Mobile + iOS/Android/MiniProgram parity), plus ${brands.length} iconic brand feels and ${patterns.length} optional domain add-ons.`,
  '',
  '## The AI Frontend Triad',
  '- `AGENTS.md`: How the codebase works (architecture, tests, boundaries)',
  '- `DESIGN.md`: How the UI looks (colors, typography, spacing, static surfaces)',
  '- `MOTION.md`: How the UI feels & moves (full-component matrix, Web/Mobile/Native contract, tempo, easing, mechanics, physics budget, Do-NOT-Animate restraint)',
  '',
  '## Specification & Zero-Setup Tooling',
  `- Spec v${SPEC_VERSION}: https://raw.githubusercontent.com/Wangjian-damon/awesome-motion-md/main/SPEC.md`,
  '- Universal Open Standard (`standard/MOTION.md`): https://raw.githubusercontent.com/Wangjian-damon/awesome-motion-md/main/standard/MOTION.md',
  '- Install as Agent Skill (Claude Code / Cursor / Codex / Antigravity): `npx skills add Wangjian-damon/awesome-motion-md`',
  '- Live Before vs. After Proof: https://wangjian-damon.github.io/awesome-motion-md/examples/before-after/',
  '- Extract MOTION.md from any URL, local codebase, or browser probe: `npx awesome-motion-md extract <https://site | ./src | probe.json> --out MOTION.md`',
  '- Print live browser Web Animations probe: `npx awesome-motion-md probe`',
  '- Print zero-setup instant AI prompt: `npx awesome-motion-md prompt <standard|brand|category>`',
  '- Drop MOTION.md into repo root: `npx awesome-motion-md add <standard|brand|category>`',
  '- Audit UI code against active ./MOTION.md contract (0–100 score + tempo.max gate): `npx awesome-motion-md audit ./src --strict`',
  '- Reusable GitHub Action (`action.yml`): `uses: Wangjian-damon/awesome-motion-md@v0.3.0` (0–100 PR audit comment & strict CI gate)',
  '- Chrome Extension (MV3 offline extractor & live click recorder): `extension/`',
  '- Reproducible Before/After Benchmark (`BENCHMARK.md`): `npm run benchmark`',
  '- Static Motion & UI Craft Auditor (MotionKit engine): `npx github:Wangjian-damon/motion-kit lint ./src`',
  '- MotionKit MCP & 73 Atomic Physics Specs: https://github.com/Wangjian-damon/motion-kit',
  '',
  '## MOTION.md v2.0 Open Standard (Universal Starter)',
  '',
  `- **${standard.name} / ${standard.name_zh}** (\`${standard.id}\` | max ${standard.tempo.max} | ${(standard.platforms || []).join(', ')}): ${standard.tagline}`,
  `  - Raw MOTION.md: https://raw.githubusercontent.com/Wangjian-damon/awesome-motion-md/main/${standard.relPath}`,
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

const patternPromptsEn = patterns
  .map(
    (p) =>
      `<details>\n<summary><strong>${p.name}</strong> — ${p.tagline} (<code>${p.tier}</code> · <code>max ${p.tempo.max}</code>)</summary>\n\n\`\`\`text\n${p.instantPromptEn}\n\`\`\`\n</details>`,
  )
  .join('\n\n');

const patternPromptsZh = patterns
  .map(
    (p) =>
      `<details>\n<summary><strong>${p.name_zh} (${p.name})</strong> — ${p.tagline_zh}（<code>${p.tier}</code> · <code>上限 ${p.tempo.max}</code>）</summary>\n\n\`\`\`text\n${p.instantPromptZh}\n\`\`\`\n</details>`,
  )
  .join('\n\n');

// Emit dedicated PROMPTS.md & PROMPTS.zh-CN.md so main READMEs stay crisp and fast-loading
fs.writeFileSync(
  path.join(ROOT, 'PROMPTS.md'),
  [
    '<p align="right"><strong>English</strong> · <a href="./PROMPTS.zh-CN.md">简体中文</a> · <a href="./README.md">← Back to README</a></p>',
    '',
    '# Zero-Setup Copy-Paste AI Prompts (MOTION.md v2.0)',
    '',
    '> Paste any prompt below directly into **Cursor, Claude, ChatGPT, v0, or Lovable**. Zero CLI or MCP required. Preserves your existing `DESIGN.md` untouched.',
    '',
    '## Universal Standard (Recommended Default)',
    '',
    '```text',
    standard.instantPromptEn,
    '```',
    '',
    `## 25 Iconic Brand Feels`,
    '',
    promptsEn,
    '',
    `## 8 Optional Domain Add-Ons`,
    '',
    patternPromptsEn,
    '',
  ].join('\n'),
  'utf8',
);

fs.writeFileSync(
  path.join(ROOT, 'PROMPTS.zh-CN.md'),
  [
    '<p align="right"><a href="./PROMPTS.md">English</a> · <strong>简体中文</strong> · <a href="./README.zh-CN.md">← 返回主文档</a></p>',
    '',
    '# 零安装一键复制 AI 动效指令大全（MOTION.md v2.0）',
    '',
    '> 直接复制下方任意指令，粘贴给 **Cursor、Claude、ChatGPT、v0 或 Lovable** 即可生效，无需安装任何 CLI 或 MCP，严格保留你原有的 `DESIGN.md` 视觉风格。',
    '',
    '## 通用基准标准（默认推荐）',
    '',
    '```text',
    standard.instantPromptZh,
    '```',
    '',
    `## 25 套标杆品牌动效气质`,
    '',
    promptsZh,
    '',
    `## 8 套可选场景扩展包`,
    '',
    patternPromptsZh,
    '',
  ].join('\n'),
  'utf8',
);

const readmeEnPath = path.join(ROOT, 'README.md');
if (fs.existsSync(readmeEnPath)) {
  let md = fs.readFileSync(readmeEnPath, 'utf8');
  md = replaceMarkerBlock(md, 'PATTERNS_EN', patternsTableEn);
  md = replaceMarkerBlock(md, 'COLLECTION_EN', tableEn);
  fs.writeFileSync(readmeEnPath, md, 'utf8');
}

const readmeZhPath = path.join(ROOT, 'README.zh-CN.md');
if (fs.existsSync(readmeZhPath)) {
  let md = fs.readFileSync(readmeZhPath, 'utf8');
  md = replaceMarkerBlock(md, 'PATTERNS_ZH', patternsTableZh);
  md = replaceMarkerBlock(md, 'COLLECTION_ZH', tableZh);
  fs.writeFileSync(readmeZhPath, md, 'utf8');
}

console.log(`✓ Built awesome-motion-md catalog (1 standard + ${brands.length} brands + ${patterns.length} pattern categories) -> dist/catalog.json, site/catalog.data.js, llms.txt, READMEs, PROMPTS`);
