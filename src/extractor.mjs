/**
 * extractor.mjs — Node.js I/O adapters for Tri-Track MOTION.md extraction:
 *   Track A: extractFromUrl(url)        — live HTTP HTML + linked CSS extraction (zero deps)
 *   Track B: extractFromDirectory(dir)  — local codebase CSS/SCSS/TSX/Vue/Framer/GSAP scan
 *   Track C: extractFromProbeFile(file) — compile Browser Motion Probe JSON -> MOTION.md
 */

import fs from 'node:fs';
import path from 'node:path';
import { parseMotionMd, validateMotionMd } from './schema.mjs';
import {
  analyzeMotionSignals,
  compileMotionFromProbe,
  renderExtractedMotionMd,
  getBrowserProbeScript,
  slugifyId,
  humanizeName,
} from './extractor-core.mjs';

export {
  analyzeMotionSignals,
  compileMotionFromProbe,
  renderExtractedMotionMd,
  getBrowserProbeScript,
};

const SCAN_EXTS = new Set(['.css', '.scss', '.sass', '.less', '.tsx', '.jsx', '.ts', '.js', '.mjs', '.vue', '.svelte', '.html']);
const IGNORE_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.nuxt', '.output', 'coverage', '.turbo', 'vendor']);

function validateGenerated(markdown, expectedId) {
  const parsed = parseMotionMd(markdown);
  const res = validateMotionMd(parsed, { expectedId, raw: markdown });
  return { parsed, validation: res };
}

/**
 * Track B: Scan a local project directory or single file for CSS/Tailwind/Framer/GSAP motion signals.
 */
export function extractFromDirectory(targetPath, { name = '', id = '', maxFiles = 400, maxFileBytes = 350_000 } = {}) {
  const absTarget = path.resolve(targetPath);
  if (!fs.existsSync(absTarget)) {
    throw new Error(`Path not found: ${absTarget}`);
  }

  const stat = fs.statSync(absTarget);
  const cssChunks = [];
  const codeChunks = [];
  let filesScanned = 0;

  const visitFile = (filePath) => {
    if (filesScanned >= maxFiles) return;
    const base = path.basename(filePath);
    if (/\.(?:min|bundle|data|browser)\.js$/i.test(base)) return;
    const ext = path.extname(filePath).toLowerCase();
    if (!SCAN_EXTS.has(ext)) return;
    try {
      const fStat = fs.statSync(filePath);
      if (fStat.size > maxFileBytes) return;
      const content = fs.readFileSync(filePath, 'utf8');
      filesScanned += 1;
      if (ext === '.css' || ext === '.scss' || ext === '.sass' || ext === '.less') {
        cssChunks.push(content);
      } else {
        codeChunks.push(content);
        if (ext === '.html' || ext === '.vue' || ext === '.svelte') {
          for (const m of content.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
            cssChunks.push(m[1]);
          }
        }
      }
    } catch {
      /* skip unreadable files */
    }
  };

  const walk = (dir) => {
    if (filesScanned >= maxFiles) return;
    let entries = [];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      if (filesScanned >= maxFiles) break;
      if (ent.name.startsWith('.') && ent.name !== '.css') continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        if (!IGNORE_DIRS.has(ent.name)) walk(full);
      } else if (ent.isFile()) {
        visitFile(full);
      }
    }
  };

  if (stat.isFile()) visitFile(absTarget);
  else walk(absTarget);

  const baseFolder = path.basename(stat.isFile() ? path.dirname(absTarget) : absTarget);
  const resolvedId = slugifyId(id || name || baseFolder, 'local-project');
  const resolvedName = name || humanizeName(resolvedId, 'Local Project');

  const analysis = analyzeMotionSignals({
    sourceLabel: path.relative(process.cwd(), absTarget) || baseFolder,
    sourceKind: 'codebase',
    name: resolvedName,
    id: resolvedId,
    cssChunks,
    codeChunks,
  });
  analysis.evidence.filesScanned = filesScanned;

  const markdown = renderExtractedMotionMd(analysis);
  const { parsed, validation } = validateGenerated(markdown, analysis.id);
  return { analysis, markdown, parsed, validation };
}

async function fetchWithTimeout(url, timeoutMs = 10_000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'user-agent': 'awesome-motion-md/0.2 (+https://github.com/Wangjian-damon/awesome-motion-md)',
        accept: 'text/html,text/css,*/*;q=0.8',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Track A: Fetch a live website URL (HTML + linked stylesheets) and extract a SPEC v2.0 MOTION.md.
 */
export async function extractFromUrl(rawUrl, { name = '', id = '', timeoutMs = 10_000, maxStylesheets = 12 } = {}) {
  let targetUrl;
  try {
    targetUrl = new URL(rawUrl);
  } catch {
    throw new Error(`Invalid URL: "${rawUrl}"`);
  }
  if (targetUrl.protocol !== 'http:' && targetUrl.protocol !== 'https:') {
    throw new Error(`Unsupported protocol "${targetUrl.protocol}". Only http:// and https:// are supported.`);
  }

  const html = await fetchWithTimeout(targetUrl.toString(), timeoutMs);
  if (/cf-browser-verification|challenges\.cloudflare\.com|captcha-delivery|g-recaptcha/i.test(html) && html.length < 18_000) {
    throw new Error(
      `Target site appears gated by an anti-bot/CAPTCHA challenge. Use the Browser Motion Probe instead: run \`npx awesome-motion-md probe\` in your open browser tab.`,
    );
  }

  const cssChunks = [];
  const codeChunks = [];

  for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    cssChunks.push(m[1]);
  }
  for (const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    if (m[1] && m[1].length < 250_000) codeChunks.push(m[1]);
  }
  codeChunks.push(html.slice(0, 250_000));

  // Collect <link rel="stylesheet" href="..."> URLs
  const sheetUrls = [];
  const seenUrls = new Set();
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = m[0];
    if (!/rel\s*=\s*["'][^"']*stylesheet/i.test(tag)) continue;
    const hrefMatch = tag.match(/href\s*=\s*["']([^"']+)["']/i);
    if (!hrefMatch) continue;
    try {
      const abs = new URL(hrefMatch[1], targetUrl).toString();
      if (!seenUrls.has(abs) && sheetUrls.length < maxStylesheets) {
        seenUrls.add(abs);
        sheetUrls.push(abs);
      }
    } catch {
      /* ignore malformed href */
    }
  }

  let stylesheetsFetched = 0;
  await Promise.all(
    sheetUrls.map(async (u) => {
      try {
        const css = await fetchWithTimeout(u, Math.min(timeoutMs, 7000));
        if (css && css.length <= 1_500_000) {
          cssChunks.push(css);
          stylesheetsFetched += 1;
        }
      } catch {
        /* non-fatal: continue with remaining stylesheets */
      }
    }),
  );

  const titleMatch = html.match(/<title\b[^>]*>([^<]+)<\/title>/i);
  const rawTitle = titleMatch ? titleMatch[1].split(/[|—–-]/)[0].trim().slice(0, 42) : '';
  const resolvedId = slugifyId(id || targetUrl.hostname, 'extracted-site');
  const resolvedName = name || (rawTitle && rawTitle.length >= 2 ? rawTitle : humanizeName(resolvedId, targetUrl.hostname));

  const analysis = analyzeMotionSignals({
    sourceLabel: targetUrl.hostname + (targetUrl.pathname !== '/' ? targetUrl.pathname : ''),
    sourceKind: 'url',
    name: resolvedName,
    id: resolvedId,
    cssChunks,
    codeChunks,
  });
  analysis.evidence.stylesheetsFetched = stylesheetsFetched;
  analysis.evidence.stylesheetsDiscovered = sheetUrls.length;

  const markdown = renderExtractedMotionMd(analysis);
  const { parsed, validation } = validateGenerated(markdown, analysis.id);
  return { analysis, markdown, parsed, validation };
}

/**
 * Track C: Compile a Browser Motion Probe JSON file into MOTION.md.
 */
export function extractFromProbeFile(jsonPath, options = {}) {
  const abs = path.resolve(jsonPath);
  if (!fs.existsSync(abs)) throw new Error(`Probe file not found: ${abs}`);
  const rawJson = fs.readFileSync(abs, 'utf8');
  const { analysis, markdown } = compileMotionFromProbe(rawJson, options);
  const { parsed, validation } = validateGenerated(markdown, analysis.id);
  return { analysis, markdown, parsed, validation };
}

/**
 * Smart router: URL -> Track A, .json probe file -> Track C, local dir/file -> Track B.
 */
export async function extractTarget(target, options = {}) {
  const trimmed = String(target || '').trim();
  if (!trimmed) throw new Error('Missing target. Pass a URL (https://...), a local directory (./src), or a probe.json file.');
  if (/^https?:\/\//i.test(trimmed)) {
    return extractFromUrl(trimmed, options);
  }
  if (/\.json$/i.test(trimmed) && fs.existsSync(path.resolve(trimmed))) {
    return extractFromProbeFile(trimmed, options);
  }
  return extractFromDirectory(trimmed, options);
}
