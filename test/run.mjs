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
  parseMotionMd,
  validateMotionMd,
  parseDurationMs,
  buildInstantPrompt,
  buildRepoSetupPrompt,
  getBrandGroup,
  REQUIRED_SECTIONS,
} = await import('../src/schema.mjs');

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

await test('parseMotionMd parses nested YAML frontmatter, lists, numbers, sections, and Do-NOT bullets', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'motion-md/linear/MOTION.md'), 'utf8');
  const parsed = parseMotionMd(raw);
  assert.equal(parsed.meta.version, '1.1');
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
  assert.equal(parsed.sections.length, REQUIRED_SECTIONS.length);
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
  const broken = raw.replace('## 5. Do NOT Animate', '## 5. Random Notes');
  const result = validateMotionMd(parseMotionMd(broken), { expectedId: 'wrong-id', raw: broken });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => /folder id/i.test(e)));
  assert.ok(result.errors.some((e) => /Do NOT Animate/i.test(e)));
});

await test(`all ${EXPECTED_BRANDS.length} shipped brand MOTION.md files pass strict v1.0 validation`, () => {
  for (const id of EXPECTED_BRANDS) {
    const filePath = path.join(ROOT, 'motion-md', id, 'MOTION.md');
    assert.ok(fs.existsSync(filePath), `Missing ${filePath}`);
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = parseMotionMd(raw);
    const res = validateMotionMd(parsed, { expectedId: id, raw });
    assert.equal(res.ok, true, `${id} failed validation: ${res.errors.join('; ')}`);
    assert.equal(parsed.meta.id, id);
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
  assert.equal(catalog.specVersion, '1.1');
  assert.equal(catalog.count, EXPECTED_BRANDS.length);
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
    assert.match(b.instantPromptEn, /Macro & full-page motion contract/i, `Missing macro in EN prompt on ${b.id}`);
    assert.match(b.instantPromptZh, /整页与场景级动态契约/, `Missing macro in ZH prompt on ${b.id}`);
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

  assert.match(readmeEn, /\.\/assets\/compare-demo\.gif/, 'README.md must embed ./assets/compare-demo.gif');
  assert.match(readmeZh, /\.\/assets\/compare-demo\.gif/, 'README.zh-CN.md must embed ./assets/compare-demo.gif');

  const ogStat = fs.statSync(path.join(ROOT, 'assets/og-cover.png'));
  const gifStat = fs.statSync(path.join(ROOT, 'assets/compare-demo.gif'));
  assert.ok(ogStat.size > 10_000, 'assets/og-cover.png looks empty');
  assert.ok(gifStat.size > 20_000 && gifStat.size < 3_000_000, `assets/compare-demo.gif size unexpected: ${gifStat.size}`);

  const llms = fs.readFileSync(llmsPath, 'utf8');
  for (const id of ids) {
    assert.ok(llms.includes(`motion-md/${id}/MOTION.md`), `llms.txt missing ${id}`);
  }

  execFileSync(process.execPath, ['--check', siteDataPath], { stdio: 'pipe' });
  execFileSync(process.execPath, ['--check', path.join(ROOT, 'site/app.js')], { stdio: 'pipe' });
});

await test('CLI list, show, prompt (instant & setup), validate, and add work end-to-end', () => {
  const cli = path.join(ROOT, 'bin/cli.mjs');

  const listOut = execFileSync(process.execPath, [cli, 'list'], { encoding: 'utf8' });
  assert.match(listOut, /duolingo/i);
  assert.match(listOut, /wechat/i);
  assert.match(listOut, /xiaohongshu/i);

  const showOut = execFileSync(process.execPath, [cli, 'show', 'duolingo'], { encoding: 'utf8' });
  assert.match(showOut, /# Duolingo — MOTION\.md/);

  const instantOut = execFileSync(process.execPath, [cli, 'prompt', 'wechat', '--lang', 'zh'], { encoding: 'utf8' });
  assert.match(instantOut, /WeChat/);
  assert.doesNotMatch(instantOut, /\bnpx\b/);

  const setupOut = execFileSync(process.execPath, [cli, 'prompt', 'claude', '--mode', 'setup', '--lang', 'en'], { encoding: 'utf8' });
  assert.match(setupOut, /npx github:Wangjian-damon\/awesome-motion-md add claude/);

  const valOut = execFileSync(process.execPath, [cli, 'validate'], { encoding: 'utf8' });
  assert.match(valOut, /25\/25/);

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

    execFileSync(process.execPath, [cli, 'add', 'linear', '--force'], { cwd: tmpDir, encoding: 'utf8' });
    const overwritten = fs.readFileSync(path.join(tmpDir, 'MOTION.md'), 'utf8');
    assert.match(overwritten, /# Linear — MOTION\.md/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

console.log(`\nResult: ${passed} passed, ${failed} failed\n`);
if (failed > 0) process.exit(1);
