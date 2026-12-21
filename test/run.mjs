import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let passed = 0;
let failed = 0;

async function test(name, fn) {
  try {
    await fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (err) {
    failed++;
    console.error(`  ✗ ${name}`);
    console.error(`    ${err?.stack || err}`);
  }
}

console.log('\nawesome-motion-md · Test Suite\n');

const {
  SPEC_VERSION,
  parseMotionMd,
  validateMotionMd,
  validateStandardMd,
  validatePatternMd,
  loadStandard,
  parseDurationMs,
  buildInstantPrompt,
  buildRepoSetupPrompt,
  buildPatternInstantPrompt,
  getBrandGroup,
  REQUIRED_SECTIONS_UNIVERSAL,
} = await import('../src/schema.mjs');

const EXPECTED_PATTERNS = [
  'ai-multimodal',
  'controls-feedback',
  'data-viz',
  'forms-validation',
  'gestures-mobile',
  'layout-transitions',
  'scroll-editorial',
  'spatial-3d',
];

const EXPECTED_BRANDS = [
  'airbnb',
  'apple',
  'arc',
  'chatgpt',
  'claude',
  'cursor',
  'duolingo',
  'family',
  'figma',
  'framer',
  'lark',
  'linear',
  'notion',
  'perplexity',
  'raycast',
  'shopify',
  'spotify',
  'stripe',
  'telegram',
  'things',
  'tiktok',
  'v0',
  'vercel',
  'wechat',
  'xiaohongshu',
];

await test('parseDurationMs parses ms and s strings cleanly', () => {
  assert.equal(parseDurationMs('160ms'), 160);
  assert.equal(parseDurationMs('0.25s'), 250);
  assert.equal(parseDurationMs(120), 120);
  assert.equal(parseDurationMs('invalid'), null);
});

await test('parseMotionMd parses nested YAML frontmatter, 5 Universal Laws, native_mapping, and Do-NOT bullets', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'motion-md/linear/MOTION.md'), 'utf8');
  const parsed = parseMotionMd(raw);
  assert.equal(parsed.meta.version, SPEC_VERSION);
  assert.equal(parsed.meta.id, 'linear');
  assert.equal(parsed.meta.name, 'Linear');
  assert.equal(parsed.meta.tone, 'restrained');
  assert.deepEqual(parsed.meta.platforms, ['web', 'desktop']);
  assert.equal(parsed.meta.tempo.press, '70ms');
  assert.equal(parsed.meta.tempo.max, '260ms');
  assert.equal(parsed.meta.scale.popover_enter, 0.98);
  assert.equal(parsed.meta.mechanics.popover, 'snap-sharp');
  assert.equal(parsed.meta.mechanics.error, 'border-flash');
  assert.equal(parsed.meta.budget.max_specs, 5);
  assert.ok(parsed.meta.budget.specs.includes('command-palette'));
  assert.ok(parsed.meta.native_mapping?.ios);
  assert.ok(parsed.meta.native_mapping?.android);
  assert.ok(parsed.meta.native_mapping?.miniprogram);
  assert.equal(parsed.sections.length, REQUIRED_SECTIONS_UNIVERSAL.length);
  assert.ok(parsed.lineCount <= 165, `Expected concise <=165 lines, got ${parsed.lineCount}`);
  assert.ok(parsed.doNotAnimate.length >= 4);
  assert.ok(parsed.primitives.length >= 4);
});

await test('validateMotionMd catches private library leaks (.mk- / v-mk- / --mk-)', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'motion-md/linear/MOTION.md'), 'utf8');
  const leaky = raw + '\n\nUse `.mk-pop` with `--mk-ease-out`.\n';
  const result = validateMotionMd(parseMotionMd(leaky), { expectedId: 'linear', raw: leaky });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => /private library leak/i.test(e)));
});

await test('validateMotionMd rejects scale(0) popups and tempo ceiling > 450ms', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'motion-md/stripe/MOTION.md'), 'utf8');
  const bad = raw
    .replace('popover_enter: 0.96', 'popover_enter: 0')
    .replace('max: 360ms', 'max: 600ms');
  const result = validateMotionMd(parseMotionMd(bad), { expectedId: 'stripe', raw: bad });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => /popover_enter/i.test(e)));
  assert.ok(result.errors.some((e) => /tempo\.max/i.test(e)));
});

await test('validateMotionMd rejects mismatched folder id and missing required sections', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'motion-md/claude/MOTION.md'), 'utf8');
  const broken = raw.replace('## 5. Do NOT Animate & Reduced Motion', '## 5. Random Notes');
  const result = validateMotionMd(parseMotionMd(broken), { expectedId: 'wrong-id', raw: broken });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => /folder id/i.test(e)));
  assert.ok(result.errors.some((e) => /Do NOT Animate/i.test(e)));
});

await test('standard/MOTION.md passes concise 5-Law v2.0 validation (<= 165 lines)', () => {
  const std = loadStandard(ROOT);
  assert.ok(std, 'Missing standard/MOTION.md');
  assert.equal(std.validation.ok, true, `standard/MOTION.md failed validation: ${std.validation.errors.join('; ')}`);
  assert.equal(std.parsed.meta.version, SPEC_VERSION);
  assert.equal(std.parsed.meta.kind, 'standard');
  assert.equal(std.parsed.sections.length, REQUIRED_SECTIONS_UNIVERSAL.length);
  assert.ok(std.parsed.lineCount <= 165, `standard/MOTION.md must stay concise (<=165 lines), got ${std.parsed.lineCount}`);
  const resDirect = validateStandardMd(std.parsed, { raw: std.raw });
  assert.equal(resDirect.ok, true);
  const en = buildInstantPrompt(std.parsed, { lang: 'en' });
  const zh = buildInstantPrompt(std.parsed, { lang: 'zh' });
  assert.doesNotMatch(en, /\bnpx\b/);
  assert.doesNotMatch(zh, /\bnpx\b/);
  assert.match(en, /Open Standard/i);
  assert.match(zh, /通用基准标准/);
});

await test(`all ${EXPECTED_BRANDS.length} shipped brand MOTION.md files pass concise 5-Law v2.0 validation`, () => {
  for (const id of EXPECTED_BRANDS) {
    const filePath = path.join(ROOT, 'motion-md', id, 'MOTION.md');
    assert.ok(fs.existsSync(filePath), `Missing ${filePath}`);
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = parseMotionMd(raw);
    const res = validateMotionMd(parsed, { expectedId: id, raw });
    assert.equal(res.ok, true, `${id} failed validation: ${res.errors.join('; ')}`);
    assert.equal(parsed.meta.version, SPEC_VERSION, `${id} expected version ${SPEC_VERSION}`);
    assert.equal(parsed.meta.id, id);
    assert.equal(parsed.sections.length, REQUIRED_SECTIONS_UNIVERSAL.length, `${id} expected 5 Universal Laws sections`);
    assert.ok(parsed.lineCount <= 165, `${id} expected concise <=165 lines, got ${parsed.lineCount}`);
  }
});

await test(`all ${EXPECTED_PATTERNS.length} domain pattern MOTION.md files pass strict validation with zero leaks`, () => {
  const brandSet = new Set(EXPECTED_BRANDS);
  for (const id of EXPECTED_PATTERNS) {
    assert.equal(brandSet.has(id), false, `Pattern id "${id}" collides with a brand id`);
    const filePath = path.join(ROOT, 'patterns', id, 'MOTION.md');
    assert.ok(fs.existsSync(filePath), `Missing ${filePath}`);
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = parseMotionMd(raw);
    const res = validatePatternMd(parsed, { expectedId: id, raw, knownBrandIds: brandSet });
    assert.equal(res.ok, true, `${id} pattern failed validation: ${res.errors.join('; ')}`);
    const rowCount = (parsed.componentMatrix?.rows || []).length;
    assert.ok(rowCount >= 8, `${id} pattern expected >= 8 enumerated rows, got ${rowCount}`);
    if (id === 'forms-validation') {
      assert.ok(rowCount >= 26, `forms-validation expected >= 26 enumerated Web + Mobile controls & flows, got ${rowCount}`);
      assert.ok(parsed.componentMatrix.rows.some((r) => r[0] === 'Mobile Form'), 'forms-validation must include Mobile Form benchmarks');
    }
    const promptEn = buildPatternInstantPrompt(parsed, { lang: 'en' });
    const promptZh = buildPatternInstantPrompt(parsed, { lang: 'zh' });
    assert.doesNotMatch(promptEn, /\bnpx\b/);
    assert.doesNotMatch(promptZh, /\bnpx\b/);
    assert.match(promptZh, /核心原语规范：/);
  }
});

await test('buildInstantPrompt generates zero-CLI, self-contained bilingual prompts', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'motion-md/duolingo/MOTION.md'), 'utf8');
  const parsed = parseMotionMd(raw);
  const en = buildInstantPrompt(parsed, { lang: 'en' });
  const zh = buildInstantPrompt(parsed, { lang: 'zh' });

  assert.doesNotMatch(en, /\bnpx\b/, 'Instant prompt must not require npx CLI');
  assert.doesNotMatch(zh, /\bnpx\b/, 'Chinese instant prompt must not require npx CLI');
  assert.match(en, /Duolingo/);
  assert.match(en, /DESIGN\.md/);
  assert.match(en, /cubic-bezier\(0\.34, 1\.42, 0\.64, 1\)/);
  assert.match(en, /Do NOT animate/i);
  assert.match(zh, /Duolingo/);
  assert.match(zh, /DESIGN\.md/);
  assert.match(zh, /Do NOT Animate/);
});

await test('buildRepoSetupPrompt and getBrandGroup map cleanly', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'motion-md/wechat/MOTION.md'), 'utf8');
  const parsed = parseMotionMd(raw);
  const setup = buildRepoSetupPrompt(parsed.meta, { lang: 'en' });
  assert.match(setup, /add wechat/);
  assert.match(setup, /motion-kit lint/);
  assert.equal(getBrandGroup(parsed.meta), 'apps');
  assert.equal(getBrandGroup({ id: 'linear', category: 'Developer Tools & SaaS' }), 'websites');
  assert.equal(getBrandGroup({ id: 'stripe', category: 'Fintech & Payments' }), 'commerce');
  assert.equal(getBrandGroup({ id: 'claude', category: 'AI & LLM Platforms' }), 'ai');
  assert.equal(getBrandGroup({ id: 'chatgpt', category: 'AI & LLM Platforms' }), 'ai');
  assert.equal(getBrandGroup({ id: 'framer', category: 'Landing Pages & Scroll Craft' }), 'websites');
  assert.equal(getBrandGroup({ id: 'tiktok', category: 'Short Video & Gesture Feeds' }), 'apps');
  assert.equal(getBrandGroup({ id: 'things', category: 'Native Productivity Apps' }), 'apps');
});

await test('compiled artifacts exist, contain all 25 brands, and parse with zero JS syntax errors', () => {
  const catalogPath = path.join(ROOT, 'dist/catalog.json');
  const siteDataPath = path.join(ROOT, 'site/catalog.data.js');
  const llmsPath = path.join(ROOT, 'llms.txt');
  assert.ok(fs.existsSync(catalogPath), 'dist/catalog.json missing');
  assert.ok(fs.existsSync(siteDataPath), 'site/catalog.data.js missing');
  assert.ok(fs.existsSync(llmsPath), 'llms.txt missing');

  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  assert.equal(catalog.specVersion, SPEC_VERSION);
  assert.equal(catalog.standardCount, 1);
  assert.equal(catalog.standard?.id, 'standard');
  assert.ok((catalog.standard?.lineCount || 999) <= 165);
  assert.equal(catalog.count, EXPECTED_BRANDS.length);
  assert.equal(catalog.patternCount, EXPECTED_PATTERNS.length);
  assert.ok(Array.isArray(catalog.patterns), 'Missing patterns array in catalog');
  const patIds = catalog.patterns.map((p) => p.id).sort();
  assert.deepEqual(patIds, EXPECTED_PATTERNS);
  const brandSet = new Set(EXPECTED_BRANDS);
  for (const p of catalog.patterns) {
    assert.ok(p.instantPromptEn && p.instantPromptZh, `Missing instant prompts on pattern ${p.id}`);
    assert.ok(Array.isArray(p.primitives_zh) && p.primitives_zh.length >= 3, `Missing >=3 primitives_zh on pattern ${p.id}`);
    assert.ok(Array.isArray(p.do_not_zh) && p.do_not_zh.length >= 3, `Missing >=3 do_not_zh on pattern ${p.id}`);
    assert.ok(Array.isArray(p.related_brands) && p.related_brands.length >= 1, `Missing related_brands on pattern ${p.id}`);
    for (const rb of p.related_brands) {
      assert.ok(brandSet.has(rb), `Unknown related_brand "${rb}" on pattern ${p.id}`);
    }
    const zhBlock = (p.instantPromptZh.split('- 核心原语规范：')[1] || '').split('- 工程底线：')[0] || '';
    const zhBullets = zhBlock.split('\n').map((l) => l.trim()).filter((l) => /^(?:\d+\.|-)\s+/.test(l));
    assert.ok(zhBullets.length >= 6, `Expected >=6 localized Chinese bullets on pattern ${p.id}, got ${zhBullets.length}`);
    for (const line of zhBullets) {
      assert.match(line, /[\u4e00-\u9fff]/, `Unlocalized bullet in pattern ${p.id}: ${line}`);
    }
  }
  const ids = catalog.brands.map((b) => b.id).sort();
  assert.deepEqual(ids, EXPECTED_BRANDS);
  const popovers = new Set();
  const errors = new Set();
  const toasts = new Set();
  const stateBtns = new Set();
  const pageTrans = new Set();
  const scrolls = new Set();
  const dataFbs = new Set();
  const gestures = new Set();
  for (const b of catalog.brands) {
    assert.ok(b.instantPromptEn && b.instantPromptZh, `Missing instant prompts on ${b.id}`);
    assert.ok(Array.isArray(b.scenarios) && b.scenarios.length >= 1, `Missing scenarios on ${b.id}`);
    assert.ok(b.macro?.page_transition && b.macro?.scroll && b.macro?.data_feedback && b.macro?.gesture, `Missing 4-axis macro on ${b.id}`);
    assert.ok(b.native_mapping?.ios && b.native_mapping?.android && b.native_mapping?.miniprogram, `Missing native_mapping on ${b.id}`);
    assert.ok(b.lineCount <= 165, `Expected concise <=165 lines on ${b.id}, got ${b.lineCount}`);
    assert.match(b.instantPromptEn, /Macro & full-page motion contract/i, `Missing macro in EN prompt on ${b.id}`);
    assert.match(b.instantPromptZh, /整页与场景级动态契约/, `Missing macro in ZH prompt on ${b.id}`);
    assert.match(b.instantPromptZh, /Web ⇄ 移动端与原生通则/, `Missing cross-platform parity in ZH prompt on ${b.id}`);
    assert.ok(Array.isArray(b.primitives_zh) && b.primitives_zh.length >= 3, `Missing >=3 primitives_zh on ${b.id}`);
    assert.ok(Array.isArray(b.do_not_zh) && b.do_not_zh.length >= 3, `Missing >=3 do_not_zh on ${b.id}`);
    assert.ok(b.group, `Missing group on ${b.id}`);
    assert.ok(b.mechanics?.popover && b.mechanics?.error && b.mechanics?.toast, `Missing mechanics on ${b.id}`);

    // Ensure every bullet inside Chinese instant prompt primitives & Do-NOT sections is localized (contains CJK characters)
    const zhBulletsBlock = (b.instantPromptZh.split('- 重点招牌原语：')[1] || '').split('- 工程底线：')[0] || '';
    const zhBullets = zhBulletsBlock
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => /^(?:\d+\.|-)\s+/.test(l));
    assert.ok(zhBullets.length >= 6, `Expected >=6 localized Chinese bullets on ${b.id}, got ${zhBullets.length}`);
    for (const line of zhBullets) {
      assert.match(line, /[\u4e00-\u9fff]/, `Unlocalized English bullet leaked in ${b.id} instantPromptZh: ${line}`);
    }

    popovers.add(b.mechanics.popover);
    errors.add(b.mechanics.error);
    toasts.add(b.mechanics.toast);
    stateBtns.add(b.mechanics.state_button);
    pageTrans.add(b.macro.page_transition);
    scrolls.add(b.macro.scroll);
    dataFbs.add(b.macro.data_feedback);
    gestures.add(b.macro.gesture);
  }
  assert.ok(popovers.size >= 6, `Expected >=6 distinct popover mechanics across brands, got ${popovers.size}`);
  assert.ok(errors.size >= 5, `Expected >=5 distinct error mechanics across brands, got ${errors.size}`);
  assert.ok(toasts.size >= 5, `Expected >=5 distinct toast mechanics across brands, got ${toasts.size}`);
  assert.ok(stateBtns.size >= 5, `Expected >=5 distinct state_button mechanics across brands, got ${stateBtns.size}`);
  assert.ok(pageTrans.size >= 4, `Expected >=4 distinct macro.page_transition across brands, got ${pageTrans.size}`);
  assert.ok(scrolls.size >= 4, `Expected >=4 distinct macro.scroll across brands, got ${scrolls.size}`);
  assert.ok(dataFbs.size >= 4, `Expected >=4 distinct macro.data_feedback across brands, got ${dataFbs.size}`);
  assert.ok(gestures.size >= 4, `Expected >=4 distinct macro.gesture across brands, got ${gestures.size}`);

  const readmeEn = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  const readmeZh = fs.readFileSync(path.join(ROOT, 'README.zh-CN.md'), 'utf8');
  assert.doesNotMatch(readmeEn, /\.\/site\/index\.html/, 'README.md still contains broken relative ./site/index.html links');
  assert.doesNotMatch(readmeZh, /\.\/site\/index\.html/, 'README.zh-CN.md still contains broken relative ./site/index.html links');
  assert.match(readmeEn, /https:\/\/wangjian-damon\.github\.io\/awesome-motion-md\//);
  assert.match(readmeZh, /https:\/\/wangjian-damon\.github\.io\/awesome-motion-md\//);

  const siteCss = fs.readFileSync(path.join(ROOT, 'site/styles.css'), 'utf8');
  assert.match(siteCss, /\.tray-step-grid[\s\S]*grid-template-rows/, 'Family fluid-height tray must animate via grid-template-rows');

  const rootHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const siteHtml = fs.readFileSync(path.join(ROOT, 'site/index.html'), 'utf8');
  assert.match(rootHtml, /assets\/og-cover\.png/, 'index.html missing og:image');
  assert.match(siteHtml, /assets\/og-cover\.png/, 'site/index.html missing og:image');
  assert.match(siteHtml, /twitter:card" content="summary_large_image"/, 'site/index.html missing twitter:card');
  assert.match(siteHtml, /id="compareGrid"/, 'site/index.html missing #compareGrid');
  assert.match(siteHtml, /id="cmpAutoBtn"/, 'site/index.html missing #cmpAutoBtn');
  assert.match(siteHtml, /id="stagePlatformSeg"/, 'site/index.html missing #stagePlatformSeg');
  assert.match(siteHtml, /data-mob-open="forms-mobile"/, 'site/index.html missing mobile quick link');
  assert.match(siteHtml, /id="stageViewportFrame"/, 'site/index.html missing #stageViewportFrame');
  assert.match(siteHtml, /id="stdActionSheet"/, 'site/index.html missing #stdActionSheet');
  assert.match(siteHtml, /id="addonsGrid"/, 'site/index.html missing #addonsGrid');
  assert.match(siteHtml, /id="addonModalScrim"/, 'site/index.html missing #addonModalScrim');
  assert.match(siteHtml, /id="categoryStudioBody"/, 'site/index.html missing #categoryStudioBody');
  assert.match(readmeEn, /\?view=category&cat=data-viz&lang=en/, 'README.md missing data-viz category link');
  assert.match(readmeZh, /\?view=category&cat=data-viz&lang=zh/, 'README.zh-CN.md missing data-viz category link');

  assert.match(readmeEn, /\.\/assets\/before-after-real\.gif/, 'README.md must embed ./assets/before-after-real.gif');
  assert.match(readmeZh, /\.\/assets\/before-after-real\.gif/, 'README.zh-CN.md must embed ./assets/before-after-real.gif');
  assert.match(readmeEn, /\.\/assets\/compare-demo\.gif/, 'README.md must embed ./assets/compare-demo.gif');
  assert.match(readmeZh, /\.\/assets\/compare-demo\.gif/, 'README.zh-CN.md must embed ./assets/compare-demo.gif');

  const ogStat = fs.statSync(path.join(ROOT, 'assets/og-cover.png'));
  const gifStat = fs.statSync(path.join(ROOT, 'assets/compare-demo.gif'));
  const baGifStat = fs.statSync(path.join(ROOT, 'assets/before-after-real.gif'));
  assert.ok(ogStat.size > 10_000, 'assets/og-cover.png looks empty');
  assert.ok(gifStat.size > 20_000 && gifStat.size < 3_000_000, `assets/compare-demo.gif size unexpected: ${gifStat.size}`);
  assert.ok(baGifStat.size > 20_000 && baGifStat.size < 3_000_000, `assets/before-after-real.gif size unexpected: ${baGifStat.size}`);
  assert.ok(fs.existsSync(path.join(ROOT, 'examples/before-after/index.html')), 'examples/before-after/index.html missing');
  assert.ok(fs.existsSync(path.join(ROOT, 'skills/motion-md/SKILL.md')), 'skills/motion-md/SKILL.md missing');
  assert.ok(fs.existsSync(path.join(ROOT, 'PROMPTS.md')), 'PROMPTS.md missing');
  assert.ok(fs.existsSync(path.join(ROOT, 'PROMPTS.zh-CN.md')), 'PROMPTS.zh-CN.md missing');
  assert.ok(fs.existsSync(path.join(ROOT, '.github/workflows/ci.yml')), '.github/workflows/ci.yml missing');
  assert.ok(fs.existsSync(path.join(ROOT, 'site/extractor.browser.js')), 'site/extractor.browser.js missing');
  assert.match(siteHtml, /id="extractModalScrim"/, 'site/index.html missing #extractModalScrim');
  assert.match(siteHtml, /id="openExtractBtn"/, 'site/index.html missing #openExtractBtn');
  execFileSync(process.execPath, ['--check', path.join(ROOT, 'site/extractor.browser.js')], { stdio: 'pipe' });

  const llms = fs.readFileSync(llmsPath, 'utf8');
  assert.ok(llms.includes('standard/MOTION.md'), 'llms.txt missing standard/MOTION.md');
  for (const id of ids) {
    assert.ok(llms.includes(`motion-md/${id}/MOTION.md`), `llms.txt missing ${id}`);
  }
  for (const pId of patIds) {
    assert.ok(llms.includes(`patterns/${pId}/MOTION.md`), `llms.txt missing pattern ${pId}`);
  }

  execFileSync(process.execPath, ['--check', siteDataPath], { stdio: 'pipe' });
  execFileSync(process.execPath, ['--check', path.join(ROOT, 'site/app.js')], { stdio: 'pipe' });
});

await test('CLI list, show, prompt (instant & setup), validate, and add work end-to-end', () => {
  const cli = path.join(ROOT, 'bin/cli.mjs');

  const listOut = execFileSync(process.execPath, [cli, 'list'], { encoding: 'utf8' });
  assert.match(listOut, /standard/i);
  assert.match(listOut, /data-viz/i);
  assert.match(listOut, /forms-validation/i);
  assert.match(listOut, /spatial-3d/i);
  assert.match(listOut, /duolingo/i);
  assert.match(listOut, /wechat/i);
  assert.match(listOut, /xiaohongshu/i);

  const showStdOut = execFileSync(process.execPath, [cli, 'show', 'standard'], { encoding: 'utf8' });
  assert.match(showStdOut, /# MOTION\.md — Universal Open Standard/);
  const showOut = execFileSync(process.execPath, [cli, 'show', 'duolingo'], { encoding: 'utf8' });
  assert.match(showOut, /# Duolingo — MOTION\.md/);
  const showPatOut = execFileSync(process.execPath, [cli, 'show', 'data-viz'], { encoding: 'utf8' });
  assert.match(showPatOut, /# Data Viz & Charts — MOTION\.md/);

  const stdPromptOut = execFileSync(process.execPath, [cli, 'prompt', 'standard', '--lang', 'zh'], { encoding: 'utf8' });
  assert.match(stdPromptOut, /通用基准标准/);
  assert.doesNotMatch(stdPromptOut, /\bnpx\b/);

  const instantOut = execFileSync(process.execPath, [cli, 'prompt', 'wechat', '--lang', 'zh'], { encoding: 'utf8' });
  assert.match(instantOut, /WeChat/);
  assert.doesNotMatch(instantOut, /\bnpx\b/);

  const patPromptOut = execFileSync(process.execPath, [cli, 'prompt', 'forms-validation', '--lang', 'zh'], { encoding: 'utf8' });
  assert.match(patPromptOut, /表单与校验交互/);
  assert.doesNotMatch(patPromptOut, /\bnpx\b/);

  const setupOut = execFileSync(process.execPath, [cli, 'prompt', 'claude', '--mode', 'setup', '--lang', 'en'], { encoding: 'utf8' });
  assert.match(setupOut, /npx awesome-motion-md add claude/);
  const setupPatOut = execFileSync(process.execPath, [cli, 'prompt', 'spatial-3d', '--mode', 'setup', '--lang', 'en'], { encoding: 'utf8' });
  assert.match(setupPatOut, /npx awesome-motion-md add spatial-3d/);

  const valOut = execFileSync(process.execPath, [cli, 'validate'], { encoding: 'utf8' });
  assert.match(valOut, /1\/1 standard/);
  assert.match(valOut, /25\/25/);
  assert.match(valOut, /8\/8/);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'amm-test-'));
  try {
    execFileSync(process.execPath, [cli, 'add', 'duolingo'], { cwd: tmpDir, encoding: 'utf8' });
    const written = fs.readFileSync(path.join(tmpDir, 'MOTION.md'), 'utf8');
    assert.match(written, /# Duolingo — MOTION\.md/);

    let threw = false;
    try {
      execFileSync(process.execPath, [cli, 'add', 'linear'], { cwd: tmpDir, stdio: 'pipe' });
    } catch {
      threw = true;
    }
    assert.equal(threw, true, 'add without --force should refuse overwriting existing MOTION.md');

    execFileSync(process.execPath, [cli, 'add', 'standard', '--force'], { cwd: tmpDir, encoding: 'utf8' });
    const stdWritten = fs.readFileSync(path.join(tmpDir, 'MOTION.md'), 'utf8');
    assert.match(stdWritten, /# MOTION\.md — Universal Open Standard/);

    execFileSync(process.execPath, [cli, 'add', 'data-viz', '--force'], { cwd: tmpDir, encoding: 'utf8' });
    const patWritten = fs.readFileSync(path.join(tmpDir, 'MOTION.md'), 'utf8');
    assert.match(patWritten, /# Data Viz & Charts — MOTION\.md/);

    execFileSync(process.execPath, [cli, 'add', 'linear', '--force'], { cwd: tmpDir, encoding: 'utf8' });
    const overwritten = fs.readFileSync(path.join(tmpDir, 'MOTION.md'), 'utf8');
    assert.match(overwritten, /# Linear — MOTION\.md/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

const {
  extractFromDirectory,
  extractFromUrl,
  compileMotionFromProbe,
  getBrowserProbeScript,
} = await import('../src/extractor.mjs');

await test('Track B (extractFromDirectory) extracts springs, curves, sanitizes guardrails & passes SPEC v2.0', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'amm-ext-dir-'));
  try {
    fs.writeFileSync(
      path.join(tmpDir, 'styles.css'),
      `
      .card { transition: transform 180ms cubic-bezier(0.34, 1.24, 0.64, 1), opacity 140ms ease-out; backdrop-filter: blur(16px); }
      .bad { transition: all 800ms ease; transform: scale(0); }
      @keyframes menuPop { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }
      `,
      'utf8',
    );
    fs.writeFileSync(
      path.join(tmpDir, 'App.tsx'),
      `
      import { motion } from 'framer-motion';
      const spring = { type: 'spring', stiffness: 420, damping: 28, mass: 1 };
      export const Box = () => <motion.div transition={{ ...spring, ease: [0.22, 1, 0.36, 1], duration: 0.22 }} />;
      `,
      'utf8',
    );
    const { analysis, markdown, parsed, validation } = extractFromDirectory(tmpDir, { name: 'Acme Studio', id: 'acme-studio' });
    assert.equal(validation.ok, true, `Extracted MOTION.md failed SPEC v2.0: ${validation.errors.join('; ')}`);
    assert.ok(parsed.lineCount <= 165, `Expected <=165 lines, got ${parsed.lineCount}`);
    assert.ok(analysis.tempo_ms.max <= 450, `Expected max <=450ms, got ${analysis.tempo_ms.max}`);
    assert.equal(analysis.spring?.stiffness, 420);
    assert.equal(analysis.spring?.damping, 28);
    assert.ok(analysis.evidence.libraries.includes('Framer Motion / Motion'));
    assert.ok(analysis.evidence.libraries.includes('Backdrop Blur / Glass'));
    assert.equal(analysis.evidence.guardrails.transitionAllCount, 1);
    assert.equal(analysis.evidence.guardrails.scaleZeroCount, 1);
    assert.equal(analysis.evidence.guardrails.exceededCeiling, true);
    assert.match(markdown, /Sanitized 1 observed `transition: all`/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

await test('Track A (extractFromUrl) fetches live HTML + linked CSS and outputs valid SPEC v2.0 MOTION.md', async () => {
  const server = http.createServer((req, res) => {
    if (req.url === '/app.css') {
      res.writeHead(200, { 'content-type': 'text/css' });
      res.end(`
        .btn { transition: transform 75ms cubic-bezier(0.2, 0, 0, 1), opacity 150ms cubic-bezier(0.22, 1, 0.36, 1); }
        .pop { transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1); }
        @media (hover: hover) { .btn:hover { opacity: 0.9; } }
        @media (prefers-reduced-motion: reduce) { * { transition-duration: 0.01ms; } }
      `);
      return;
    }
    res.writeHead(200, { 'content-type': 'text/html' });
    res.end('<!doctype html><html><head><title>Kite Cloud | Workspace</title><link rel="stylesheet" href="/app.css"></head><body><button class="btn">Save</button></body></html>');
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    const { analysis, validation, parsed } = await extractFromUrl(`http://127.0.0.1:${port}/`);
    assert.equal(validation.ok, true, `URL extracted MOTION.md failed SPEC v2.0: ${validation.errors.join('; ')}`);
    assert.equal(analysis.name, 'Kite Cloud');
    assert.equal(analysis.evidence.stylesheetsFetched, 1);
    assert.equal(analysis.evidence.guardrails.hasReducedMotion, true);
    assert.equal(analysis.evidence.guardrails.hasHoverMediaGuard, true);
    assert.ok(parsed.lineCount <= 165);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

await test('Track C (Browser Probe) & CLI extract/probe commands work end-to-end', () => {
  const probeScript = getBrowserProbeScript();
  assert.match(probeScript, /awesome-motion-probe@1/);
  assert.match(probeScript, /getAnimations/);

  const probePayload = {
    format: 'awesome-motion-probe@1',
    url: 'https://demo.example.com',
    host: 'demo.example.com',
    title: 'Demo App',
    meta: { surfacePolarity: 'dark', accentHint: '#5e6ad2' },
    cssRules: ['.menu { transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1); }'],
    animations: [
      { name: 'slideIn', duration: 190, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', properties: ['transform', 'opacity'], hasScaleZero: false },
      { name: 'press', duration: 75, easing: 'cubic-bezier(0.2, 0, 0, 1)', properties: ['transform'], hasScaleZero: false },
    ],
  };
  const { analysis, markdown } = compileMotionFromProbe(probePayload);
  const parsed = parseMotionMd(markdown);
  const v = validateMotionMd(parsed, { expectedId: analysis.id, raw: markdown });
  assert.equal(v.ok, true, `Probe compiled MOTION.md failed SPEC v2.0: ${v.errors.join('; ')}`);
  assert.equal(analysis.surface_polarity, 'dark');
  assert.equal(analysis.evidence.liveAnimationsCaptured, 2);

  const cli = path.join(ROOT, 'bin/cli.mjs');
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'amm-cli-ext-'));
  try {
    const probeFile = path.join(tmpDir, 'probe.json');
    const outFile = path.join(tmpDir, 'OUT_MOTION.md');
    fs.writeFileSync(probeFile, JSON.stringify(probePayload), 'utf8');

    const cliProbe = execFileSync(process.execPath, [cli, 'probe'], { encoding: 'utf8' });
    assert.match(cliProbe, /awesome-motion-probe@1/);

    const cliOut = execFileSync(process.execPath, [cli, 'extract', probeFile, '--out', outFile, '--force'], { encoding: 'utf8' });
    assert.match(cliOut, /SPEC v2:\s+PASS/);
    assert.ok(fs.existsSync(outFile));

    // Self-verifying loop: validate an external extracted MOTION.md file via CLI
    const valFileOut = execFileSync(process.execPath, [cli, 'validate', outFile], { encoding: 'utf8' });
    assert.match(valFileOut, /is valid SPEC\.md v2\.0/);

    // Invalid file must fail with non-zero exit code
    const badFile = path.join(tmpDir, 'BAD_MOTION.md');
    fs.writeFileSync(badFile, '# Not a valid MOTION.md\n', 'utf8');
    let failedBad = false;
    try {
      execFileSync(process.execPath, [cli, 'validate', badFile], { stdio: 'pipe' });
    } catch {
      failedBad = true;
    }
    assert.equal(failedBad, true, 'validate <bad-file> must exit non-zero');

    const jsonOut = JSON.parse(execFileSync(process.execPath, [cli, 'extract', probeFile, '--json'], { encoding: 'utf8' }));
    assert.equal(jsonOut.validation.ok, true);
    assert.equal(jsonOut.analysis.evidence.liveAnimationsCaptured, 2);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

await test('CLI audit verifies MOTION.md compliance with contract tempo.max, --json, and --strict gates', () => {
  const cli = path.join(ROOT, 'bin/cli.mjs');
  const siteJson = JSON.parse(
    execFileSync(
      process.execPath,
      [cli, 'audit', path.join(ROOT, 'site'), '--motion', path.join(ROOT, 'standard/MOTION.md'), '--json', '--strict'],
      { encoding: 'utf8' },
    ),
  );
  assert.equal(siteJson.ok, true);
  assert.equal(siteJson.score, 100);
  assert.equal(siteJson.counts.total, 0);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'amm-audit-'));
  try {
    const badCss = path.join(tmpDir, 'bad.css');
    fs.writeFileSync(badCss, '.pop { transform: scale(0); transition: all 380ms ease-in; }\n', 'utf8');
    let failedStrict = false;
    try {
      execFileSync(
        process.execPath,
        [cli, 'audit', badCss, '--motion', path.join(ROOT, 'motion-md/linear/MOTION.md'), '--strict'],
        { stdio: 'pipe' },
      );
    } catch {
      failedStrict = true;
    }
    assert.equal(failedStrict, true, 'audit --strict must exit non-zero on contract violations');

    const badJson = JSON.parse(
      execFileSync(
        process.execPath,
        [cli, 'audit', badCss, '--motion', path.join(ROOT, 'motion-md/linear/MOTION.md'), '--json'],
        { encoding: 'utf8' },
      ),
    );
    assert.equal(badJson.ok, false);
    assert.ok(badJson.issues.some((i) => i.ruleId === 'no-scale-zero'));
    assert.ok(badJson.issues.some((i) => i.ruleId === 'tempo-ceiling-exceeded'));
    assert.ok(badJson.issues.some((i) => i.ruleId === 'require-reduced-motion'));

    // Explicit nonexistent --motion file must fail hard (no silent fallback)
    let failedMissingContract = false;
    try {
      execFileSync(process.execPath, [cli, 'audit', badCss, '--motion', path.join(tmpDir, 'nope.md'), '--strict'], { stdio: 'pipe' });
    } catch {
      failedMissingContract = true;
    }
    assert.equal(failedMissingContract, true, 'explicit nonexistent --motion file must exit non-zero');

    // Missing flag value (--motion --strict) must fail hard (never swallow --strict)
    let failedMalformedFlag = false;
    try {
      execFileSync(process.execPath, [cli, 'audit', badCss, '--motion', '--strict'], { stdio: 'pipe' });
    } catch {
      failedMalformedFlag = true;
    }
    assert.equal(failedMalformedFlag, true, 'flag without value (--motion --strict) must exit non-zero');

    // Multi-file project with global prefers-reduced-motion in globals.css passes 100/100
    const multiGood = path.join(tmpDir, 'multi-good');
    fs.mkdirSync(multiGood, { recursive: true });
    fs.writeFileSync(path.join(multiGood, 'globals.css'), '@media (prefers-reduced-motion: reduce) { * { transition-duration: 0.01ms !important; } }\n', 'utf8');
    fs.writeFileSync(path.join(multiGood, 'Button.module.css'), '.btn { transition: transform 150ms cubic-bezier(0.22, 1, 0.36, 1), border-bottom-color 140ms var(--all-ease); }\n', 'utf8');
    fs.writeFileSync(path.join(multiGood, 'Card.tsx'), '// Replaced transition-all and scale-0\nexport const Card = () => <div className="transition-transform duration-150" />;\n', 'utf8');
    const multiGoodJson = JSON.parse(
      execFileSync(process.execPath, [cli, 'audit', multiGood, '--motion', path.join(ROOT, 'standard/MOTION.md'), '--json', '--strict'], { encoding: 'utf8' }),
    );
    assert.equal(multiGoodJson.ok, true, `Clean multi-file repo should pass: ${JSON.stringify(multiGoodJson.issues)}`);
    assert.equal(multiGoodJson.score, 100);
    assert.equal(multiGoodJson.filesScanned, 3);

    // Multi-file project with ZERO reduced-motion anywhere still fails P0
    const multiBad = path.join(tmpDir, 'multi-bad');
    fs.mkdirSync(multiBad, { recursive: true });
    fs.writeFileSync(path.join(multiBad, 'a.css'), '.a { transition: opacity 150ms ease-out; }\n', 'utf8');
    fs.writeFileSync(path.join(multiBad, 'b.tsx'), 'export const B = () => <div className="transition-opacity duration-150" />;\n', 'utf8');
    const multiBadJson = JSON.parse(execFileSync(process.execPath, [cli, 'audit', multiBad, '--json'], { encoding: 'utf8' }));
    assert.equal(multiBadJson.ok, false);
    assert.ok(multiBadJson.issues.some((i) => i.ruleId === 'require-reduced-motion'));

    // Empty dir returns cleanly
    const emptyDir = path.join(tmpDir, 'empty');
    fs.mkdirSync(emptyDir, { recursive: true });
    const emptyJson = JSON.parse(execFileSync(process.execPath, [cli, 'audit', emptyDir, '--json'], { encoding: 'utf8' }));
    assert.equal(emptyJson.ok, true);
    assert.equal(emptyJson.filesScanned, 0);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

const { auditSource } = await import('../src/auditor.mjs');
const { analyzeMotionSignals } = await import('../src/extractor-core.mjs');

await test('auditor CSS/JSX edge cases: vars, delays, scaleX(0), minified & multi-line @media, transition-property: all', () => {
  const std = { maxTempoMs: 380, name: 'Standard' };

  // Zero false positives on valid CSS patterns
  const cleanEdgeCss = `
    :root { --transition-duration: 600ms; --card-transition: all 500ms ease-in; --bottom-sheet-ease: cubic-bezier(0.22, 1, 0.36, 1); --all-ease: ease-out; }
    .progress { transform: scaleX(0); transition: transform 160ms var(--bottom-sheet-ease); }
    .bar { transform: scaleY(0); transition: border-bottom-color 150ms var(--all-ease); }
    .tooltip { transition: opacity 150ms ease-out 400ms; }
    .a { color: red; } @media (hover: hover) {
      .good:hover { color: blue; }
    }
    @media (pointer: fine) and
      (hover: hover) {
      .also-good:hover { opacity: 0.9; }
    }
    @media (prefers-reduced-motion: reduce) { * { transition-duration: 0.01ms; } }
  `;
  const cleanRes = auditSource(cleanEdgeCss, 'edge.css', std);
  assert.equal(cleanRes.score, 100, `Unexpected false positives: ${JSON.stringify(cleanRes.issues)}`);

  // True positives caught accurately
  const badMinified = `.bad:hover{color:red}@media(hover:hover){.good:hover{color:blue}}.p{transition-property:all}.s{transform:scale(0,0)}@media(prefers-reduced-motion:reduce){*{transition-duration:.01ms}}`;
  const badMinRes = auditSource(badMinified, 'min.css', std);
  assert.ok(badMinRes.issues.some((i) => i.ruleId === 'scoped-hover-guard'), 'must catch bare :hover before @media(hover:hover) on same line');
  assert.ok(badMinRes.issues.some((i) => i.ruleId === 'no-transition-all'), 'must catch transition-property: all');
  assert.ok(badMinRes.issues.some((i) => i.ruleId === 'no-scale-zero'), 'must catch scale(0, 0)');
  assert.equal(badMinRes.issues.filter((i) => i.ruleId === 'scoped-hover-guard').length, 1);

  // Tailwind arbitrary duration-[600ms] caught, comments ignored
  const tsxRes = auditSource(
    `// scale-0 transition-all duration-700\nexport const X = () => <div className="transition-transform duration-[600ms] motion-reduce:transition-none" />;`,
    'X.tsx',
    std,
  );
  assert.equal(tsxRes.issues.length, 1);
  assert.equal(tsxRes.issues[0].ruleId, 'tempo-ceiling-exceeded');
});

await test('extractor edge cases: identifier durations (fade2s), CSS comments, --marquee vars, preload links & title matching', async () => {
  // 1. Comments, identifier collisions (fade2s), and --marquee-animation-duration
  const a1 = analyzeMotionSignals({
    sourceLabel: 'edge.css',
    cssChunks: [
      `/* transition: all 900ms; transform: scale(0); */`,
      `:root { --marquee-animation-duration: 1.5s; --speed-fast: .14s; }`,
      `.el { animation: fade2s .16s ease-out; transform: scaleX(0); }`,
    ],
  });
  assert.equal(a1.evidence.guardrails.transitionAllCount, 0, 'CSS comments must not trigger transitionAllCount');
  assert.equal(a1.evidence.guardrails.scaleZeroCount, 0, 'CSS comments and scaleX(0) must not trigger scaleZeroCount');
  assert.equal(a1.evidence.durationsSampled, 2, `Expected exactly 2 durations (.14s and .16s), got ${a1.evidence.durationsSampled}`);
  assert.equal(a1.evidence.rawMaxObservedMs, 160, `fade2s / --marquee-animation-duration leaked into max: ${a1.evidence.rawMaxObservedMs}`);

  // 2. <link rel="preload" as="style"> with &amp; + hostname-aware title matching (short token & hyphenated)
  const server = http.createServer((req, res) => {
    if (req.url?.startsWith('/chunk.css')) {
      res.writeHead(200, { 'content-type': 'text/css' });
      res.end('.x { transition: transform .15s cubic-bezier(.32,.72,0,1), opacity .12s ease-out; }');
      return;
    }
    res.writeHead(200, { 'content-type': 'text/html' });
    res.end(
      '<!doctype html><html><head><title>Go: Fast Learning | Duolingo</title>' +
        '<link rel="preload" as="style" href="/chunk.css?v=1&amp;x=2"></head><body></body></html>',
    );
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    const res = await extractFromUrl(`http://127.0.0.1:${port}/`, { id: 'duolingo' });
    assert.equal(res.validation.ok, true);
    assert.equal(res.analysis.name, 'Duolingo', `Short token "Go" should not hijack title, got "${res.analysis.name}"`);
    assert.equal(res.analysis.evidence.stylesheetsFetched, 1, 'preload as=style with &amp; should fetch cleanly');
    assert.equal(res.analysis.easing.enter, 'cubic-bezier(0.32, 0.72, 0, 1)');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

const { runGithubAction, PR_COMMENT_MARKER, escapeAnnotationProperty } = await import('../scripts/github-action.mjs');
const { runBenchmark } = await import('../scripts/benchmark-ai.mjs');
const { auditPath } = await import('../src/auditor.mjs');

await test('GitHub Action runner (action.yml + scripts/github-action.mjs) writes outputs, step summary & idempotent PR comments', async () => {
  const actionYml = fs.readFileSync(path.join(ROOT, 'action.yml'), 'utf8');
  assert.match(actionYml, /using:\s*'composite'/);
  assert.match(actionYml, /INPUT_PATH:\s*\$\{\{\s*inputs\.path\s*\}\}/, 'action.yml must pass inputs via env to avoid shell injection');

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'amm-gha-'));
  const requests = [];
  let mode = 'create';
  const apiServer = http.createServer((req, res) => {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      requests.push({ method: req.method, url: req.url, body });
      if (mode === 'forbidden') {
        res.writeHead(403, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ message: 'Resource not accessible by integration' }));
        return;
      }
      if (req.method === 'GET') {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify(mode === 'update' ? [{ id: 777, body: `${PR_COMMENT_MARKER}\nold` }] : []));
        return;
      }
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ id: 888 }));
    });
  });

  await new Promise((resolve) => apiServer.listen(0, '127.0.0.1', resolve));
  const { port } = apiServer.address();
  try {
    const outFile = path.join(tmpDir, 'github_output.txt');
    const sumFile = path.join(tmpDir, 'step_summary.md');
    const evtFile = path.join(tmpDir, 'event.json');
    fs.writeFileSync(outFile, '', 'utf8');
    fs.writeFileSync(sumFile, '', 'utf8');
    fs.writeFileSync(evtFile, JSON.stringify({ pull_request: { number: 42 } }), 'utf8');

    const baseEnv = {
      INPUT_PATH: path.join(ROOT, 'site'),
      INPUT_MOTION: path.join(ROOT, 'standard/MOTION.md'),
      INPUT_STRICT: 'true',
      INPUT_MIN_SCORE: '95',
      INPUT_COMMENT_PR: 'true',
      INPUT_TOKEN: 'test-token',
      GITHUB_OUTPUT: outFile,
      GITHUB_STEP_SUMMARY: sumFile,
      GITHUB_EVENT_NAME: 'pull_request',
      GITHUB_EVENT_PATH: evtFile,
      GITHUB_REPOSITORY: 'Wangjian-damon/awesome-motion-md',
      GITHUB_API_URL: `http://127.0.0.1:${port}`,
    };

    // 1. Create new PR comment
    const r1 = await runGithubAction(baseEnv);
    assert.equal(r1.passed, true);
    assert.equal(r1.result.score, 100);
    assert.equal(r1.prCommentStatus, 'created');
    assert.match(fs.readFileSync(outFile, 'utf8'), /score=100\ngrade=A\+\nok=true/);
    assert.match(fs.readFileSync(sumFile, 'utf8'), /MOTION\.md Contract Audit/);
    assert.ok(requests.some((r) => r.method === 'POST' && r.url === '/repos/Wangjian-damon/awesome-motion-md/issues/42/comments'));

    // 2. Update existing idempotent PR comment
    mode = 'update';
    const r2 = await runGithubAction(baseEnv);
    assert.equal(r2.prCommentStatus, 'updated');
    assert.ok(requests.some((r) => r.method === 'PATCH' && r.url === '/repos/Wangjian-damon/awesome-motion-md/issues/comments/777'));

    // 3. Fork PR 403 must degrade gracefully without throwing
    mode = 'forbidden';
    const r3 = await runGithubAction(baseEnv);
    assert.equal(r3.passed, true);
    assert.equal(r3.prCommentStatus, 'failed');

    // 4. Empty INPUT_MIN_SCORE must default to 85 (not 0), and property escaping handles : and ,
    const rEmptyMin = await runGithubAction({ ...baseEnv, INPUT_MIN_SCORE: '   ', INPUT_COMMENT_PR: 'false' });
    assert.equal(rEmptyMin.minScore, 85);
    assert.equal(escapeAnnotationProperty('src/a:b,c\nd%e'), 'src/a%3Ab%2Cc%0Ad%25e');

    // 5. CLI subprocess exit codes: strict=true fails (exit 1), strict=false passes (exit 0)
    const badCss = path.join(tmpDir, 'bad.css');
    fs.writeFileSync(badCss, '.pop { transform: scale(0); transition: all 500ms ease; }\n', 'utf8');
    const ghaScript = path.join(ROOT, 'scripts/github-action.mjs');
    let strictFailed = false;
    try {
      execFileSync(process.execPath, [ghaScript], {
        env: { ...process.env, INPUT_PATH: badCss, INPUT_STRICT: 'true', INPUT_COMMENT_PR: 'false' },
        stdio: 'pipe',
      });
    } catch {
      strictFailed = true;
    }
    assert.equal(strictFailed, true, 'github-action.mjs with strict=true must exit non-zero on failing audit');

    execFileSync(process.execPath, [ghaScript], {
      env: { ...process.env, INPUT_PATH: badCss, INPUT_STRICT: 'false', INPUT_COMMENT_PR: 'false' },
      stdio: 'pipe',
    });
  } finally {
    await new Promise((resolve) => apiServer.close(resolve));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

await test('Reproducible 6-scenario benchmark produces strong separation and matches BENCHMARK.md', async () => {
  const { summary, scenarios, markdown } = await runBenchmark({ live: false, writeFiles: false });
  assert.equal(scenarios.length, 6);
  assert.equal(summary.withMotionMeanScore, 100);
  assert.equal(summary.withMotionPassCount, 6);
  assert.equal(summary.baselinePassCount, 0);
  assert.ok(summary.meanScoreDelta >= 40, `Expected benchmark delta >= +40, got +${summary.meanScoreDelta}`);
  const checkedInMd = fs.readFileSync(path.join(ROOT, 'BENCHMARK.md'), 'utf8');
  assert.equal(checkedInMd, markdown, 'BENCHMARK.md is out of sync with scripts/benchmark-ai.mjs');
  assert.ok(fs.existsSync(path.join(ROOT, 'benchmarks/results.json')), 'benchmarks/results.json missing');
});

await test('MV3 Chrome Extension (extension/) has valid manifest, byte-synced extractor, crisp icons, and 100/100 audit score', () => {
  const extDir = path.join(ROOT, 'extension');
  const manifest = JSON.parse(fs.readFileSync(path.join(extDir, 'manifest.json'), 'utf8'));
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.action?.default_popup, 'popup.html');
  assert.deepEqual(manifest.permissions, ['activeTab', 'scripting', 'clipboardWrite']);

  for (const iconSize of ['16', '48', '128']) {
    const iconFile = path.join(extDir, manifest.icons[iconSize]);
    assert.ok(fs.existsSync(iconFile), `Missing extension icon ${iconFile}`);
    const header = fs.readFileSync(iconFile).subarray(0, 8);
    assert.deepEqual([...header], [137, 80, 78, 71, 13, 10, 26, 10], `${iconFile} is not a valid PNG`);
  }

  // Exact byte parity between site/extractor.browser.js and extension/extractor.browser.js
  const siteBundle = fs.readFileSync(path.join(ROOT, 'site/extractor.browser.js'), 'utf8');
  const extBundle = fs.readFileSync(path.join(extDir, 'extractor.browser.js'), 'utf8');
  assert.equal(extBundle, siteBundle, 'extension/extractor.browser.js drifted from site/extractor.browser.js');

  // Syntax check all JS files
  for (const js of ['extractor.browser.js', 'popup.js', 'live-recorder.js']) {
    execFileSync(process.execPath, ['--check', path.join(extDir, js)], { stdio: 'pipe' });
  }

  // Self-audit extension UI against standard/MOTION.md
  const extAudit = auditPath(extDir, { motionPath: path.join(ROOT, 'standard/MOTION.md') });
  assert.equal(extAudit.score, 100, `extension/ UI failed self-audit: ${JSON.stringify(extAudit.issues)}`);
});

console.log(`\nResult: ${passed} passed, ${failed} failed\n`);
if (failed > 0) process.exit(1);
