import assert from 'node:assert/strict';
import fs from 'node:fs';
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
  REQUIRED_SECTIONS_V2,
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

await test('parseMotionMd parses nested YAML frontmatter, v2.0 blocks, matrices, sections, and Do-NOT bullets', () => {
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
  assert.ok(parsed.meta.forms?.validation);
  assert.ok(parsed.meta.canvas?.dnd);
  assert.ok(parsed.meta.native_mapping?.ios);
  assert.ok(parsed.meta.native_mapping?.android);
  assert.ok(parsed.meta.native_mapping?.miniprogram);
  assert.equal(parsed.sections.length, REQUIRED_SECTIONS_V2.length);
  assert.ok(parsed.platformMatrix?.rows?.length >= 4);
  assert.ok(parsed.componentMatrix?.rows?.length >= 25);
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
  const broken = raw.replace('## 6. Do NOT Animate', '## 6. Random Notes');
  const result = validateMotionMd(parseMotionMd(broken), { expectedId: 'wrong-id', raw: broken });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => /folder id/i.test(e)));
  assert.ok(result.errors.some((e) => /Do NOT Animate/i.test(e)));
});

await test('standard/MOTION.md passes strict v2.0 validation and enumerates 70+ components & flows × 4 platforms', () => {
  const std = loadStandard(ROOT);
  assert.ok(std, 'Missing standard/MOTION.md');
  assert.equal(std.validation.ok, true, `standard/MOTION.md failed validation: ${std.validation.errors.join('; ')}`);
  assert.equal(std.parsed.meta.version, SPEC_VERSION);
  assert.equal(std.parsed.meta.kind, 'standard');
  assert.equal(std.parsed.platformMatrix?.rows?.length, 4);
  const compRows = std.parsed.componentMatrix?.rows || [];
  assert.ok(compRows.length >= 70, `Expected >= 70 enumerated components & flows in standard/MOTION.md, got ${compRows.length}`);
  assert.ok(compRows.some((r) => r[0] === 'Form Flow'), 'standard/MOTION.md must include Form Flow orchestration contracts');
  assert.ok(compRows.some((r) => r[0] === 'Mobile Form'), 'standard/MOTION.md must include Mobile Form benchmark contracts');
  const resDirect = validateStandardMd(std.parsed, { raw: std.raw });
  assert.equal(resDirect.ok, true);
  const en = buildInstantPrompt(std.parsed, { lang: 'en' });
  const zh = buildInstantPrompt(std.parsed, { lang: 'zh' });
  assert.doesNotMatch(en, /\bnpx\b/);
  assert.doesNotMatch(zh, /\bnpx\b/);
  assert.match(en, /Open Standard/i);
  assert.match(zh, /通用基准标准/);
});

await test(`all ${EXPECTED_BRANDS.length} shipped brand MOTION.md files pass strict v2.0 validation`, () => {
  for (const id of EXPECTED_BRANDS) {
    const filePath = path.join(ROOT, 'motion-md', id, 'MOTION.md');
    assert.ok(fs.existsSync(filePath), `Missing ${filePath}`);
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = parseMotionMd(raw);
    const res = validateMotionMd(parsed, { expectedId: id, raw });
    assert.equal(res.ok, true, `${id} failed validation: ${res.errors.join('; ')}`);
    assert.equal(parsed.meta.version, SPEC_VERSION, `${id} expected version ${SPEC_VERSION}`);
    assert.equal(parsed.meta.id, id);
    assert.equal(parsed.platformMatrix?.rows?.length, 4, `${id} expected 4 platform contract rows`);
    assert.ok((parsed.componentMatrix?.rows?.length || 0) >= 25, `${id} expected >= 25 component matrix rows`);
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
  assert.ok((catalog.standard?.componentMatrix?.rows?.length || 0) >= 30);
  assert.equal(catalog.standard?.platformMatrix?.rows?.length, 4);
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
  const formFocus = new Set();
  const formToggle = new Set();
  const formValidations = new Set();
  const canvasDnd = new Set();
  const spatial3d = new Set();
  for (const b of catalog.brands) {
    assert.ok(b.instantPromptEn && b.instantPromptZh, `Missing instant prompts on ${b.id}`);
    assert.ok(Array.isArray(b.scenarios) && b.scenarios.length >= 1, `Missing scenarios on ${b.id}`);
    assert.ok(b.macro?.page_transition && b.macro?.scroll && b.macro?.data_feedback && b.macro?.gesture, `Missing 4-axis macro on ${b.id}`);
    assert.ok(b.forms?.input_focus && b.forms?.toggle && b.forms?.validation, `Missing v2.0 forms contract on ${b.id}`);
    assert.ok(b.canvas?.dnd && b.canvas?.selection && b.canvas?.shortcuts, `Missing v2.0 canvas contract on ${b.id}`);
    assert.ok(b.native_mapping?.ios && b.native_mapping?.android && b.native_mapping?.miniprogram, `Missing native_mapping on ${b.id}`);
    assert.equal(b.platformMatrix?.rows?.length, 4, `Expected 4 platform rows on ${b.id}`);
    assert.ok((b.componentMatrix?.rows?.length || 0) >= 25, `Expected >=25 component rows on ${b.id}`);
    assert.match(b.instantPromptEn, /Macro & full-page motion contract/i, `Missing macro in EN prompt on ${b.id}`);
    assert.match(b.instantPromptZh, /整页与场景级动态契约/, `Missing macro in ZH prompt on ${b.id}`);
    assert.match(b.instantPromptZh, /表单全组件动效契约/, `Missing forms contract in ZH prompt on ${b.id}`);
    assert.match(b.instantPromptZh, /Web 桌面端、移动端与原生实现对照契约/, `Missing cross-platform contract in ZH prompt on ${b.id}`);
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
    formFocus.add(b.forms.input_focus);
    formToggle.add(b.forms.toggle);
    formValidations.add(b.forms.validation);
    canvasDnd.add(b.canvas.dnd);
    if (b.spatial_3d) spatial3d.add(b.spatial_3d);
  }
  assert.ok(popovers.size >= 6, `Expected >=6 distinct popover mechanics across brands, got ${popovers.size}`);
  assert.ok(errors.size >= 5, `Expected >=5 distinct error mechanics across brands, got ${errors.size}`);
  assert.ok(toasts.size >= 5, `Expected >=5 distinct toast mechanics across brands, got ${toasts.size}`);
  assert.ok(stateBtns.size >= 5, `Expected >=5 distinct state_button mechanics across brands, got ${stateBtns.size}`);
  assert.ok(pageTrans.size >= 4, `Expected >=4 distinct macro.page_transition across brands, got ${pageTrans.size}`);
  assert.ok(scrolls.size >= 4, `Expected >=4 distinct macro.scroll across brands, got ${scrolls.size}`);
  assert.ok(dataFbs.size >= 4, `Expected >=4 distinct macro.data_feedback across brands, got ${dataFbs.size}`);
  assert.ok(gestures.size >= 4, `Expected >=4 distinct macro.gesture across brands, got ${gestures.size}`);
  assert.ok(formFocus.size >= 3, `Expected >=3 distinct forms.input_focus across brands, got ${formFocus.size}`);
  assert.ok(formToggle.size >= 3, `Expected >=3 distinct forms.toggle across brands, got ${formToggle.size}`);
  assert.ok(formValidations.size >= 3, `Expected >=3 distinct forms.validation across brands, got ${formValidations.size}`);
  assert.ok(canvasDnd.size >= 3, `Expected >=3 distinct canvas.dnd across brands, got ${canvasDnd.size}`);
  assert.ok(spatial3d.size >= 2, `Expected >=2 distinct spatial_3d policies across brands, got ${spatial3d.size}`);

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
  assert.match(siteHtml, /id="viewModeTabs"/, 'site/index.html missing #viewModeTabs');
  assert.match(siteHtml, /id="navStandard"/, 'site/index.html missing #navStandard');
  assert.match(siteHtml, /id="stagePlatformSwitch"/, 'site/index.html missing #stagePlatformSwitch');
  assert.match(siteHtml, /id="stageLabTabs"/, 'site/index.html missing #stageLabTabs');
  assert.match(siteHtml, /id="stageViewportFrame"/, 'site/index.html missing #stageViewportFrame');
  assert.match(siteHtml, /id="stdActionSheet"/, 'site/index.html missing #stdActionSheet');
  assert.match(siteHtml, /id="compMatrixSearch"/, 'site/index.html missing #compMatrixSearch');
  assert.match(siteHtml, /id="compMatrixTable"/, 'site/index.html missing #compMatrixTable');
  assert.match(siteHtml, /id="stdDirtyBar"/, 'site/index.html missing #stdDirtyBar');
  assert.match(siteHtml, /id="stdRatingGroup"/, 'site/index.html missing #stdRatingGroup');
  assert.match(siteHtml, /id="stdMorphStepper"/, 'site/index.html missing #stdMorphStepper');
  assert.match(siteHtml, /id="stdCascaderBtn"/, 'site/index.html missing #stdCascaderBtn');
  assert.match(siteHtml, /id="stdKbToggleBtn"/, 'site/index.html missing #stdKbToggleBtn');
  assert.match(siteHtml, /id="platMatrixTable"/, 'site/index.html missing #platMatrixTable');
  assert.match(siteHtml, /id="categoryStage"/, 'site/index.html missing #categoryStage');
  assert.match(siteHtml, /id="categoryStudioBody"/, 'site/index.html missing #categoryStudioBody');
  assert.match(readmeEn, /\?view=category&cat=data-viz&lang=en/, 'README.md missing data-viz category link');
  assert.match(readmeZh, /\?view=category&cat=data-viz&lang=zh/, 'README.zh-CN.md missing data-viz category link');

  assert.match(readmeEn, /\.\/assets\/compare-demo\.gif/, 'README.md must embed ./assets/compare-demo.gif');
  assert.match(readmeZh, /\.\/assets\/compare-demo\.gif/, 'README.zh-CN.md must embed ./assets/compare-demo.gif');

  const ogStat = fs.statSync(path.join(ROOT, 'assets/og-cover.png'));
  const gifStat = fs.statSync(path.join(ROOT, 'assets/compare-demo.gif'));
  assert.ok(ogStat.size > 10_000, 'assets/og-cover.png looks empty');
  assert.ok(gifStat.size > 20_000 && gifStat.size < 3_000_000, `assets/compare-demo.gif size unexpected: ${gifStat.size}`);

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
  assert.match(showStdOut, /# MOTION\.md Open Standard — v2\.0/);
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
  assert.match(setupOut, /npx github:Wangjian-damon\/awesome-motion-md add claude/);
  const setupPatOut = execFileSync(process.execPath, [cli, 'prompt', 'spatial-3d', '--mode', 'setup', '--lang', 'en'], { encoding: 'utf8' });
  assert.match(setupPatOut, /npx github:Wangjian-damon\/awesome-motion-md add spatial-3d/);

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
    assert.match(stdWritten, /# MOTION\.md Open Standard — v2\.0/);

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

console.log(`\nResult: ${passed} passed, ${failed} failed\n`);
if (failed > 0) process.exit(1);
