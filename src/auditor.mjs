/**
 * auditor.mjs — Zero-dependency contract-aware MOTION.md compliance auditor (0–100 score).
 *
 * Audits CSS / HTML / TSX / JSX / Vue / Svelte files against the 5 Universal Laws
 * AND against the active ./MOTION.md contract's tempo.max ceiling (e.g., 260ms for Linear).
 */

import fs from 'node:fs';
import path from 'node:path';
import { parseMotionMd, parseDurationMs } from './schema.mjs';

const AUDIT_EXTS = new Set(['.css', '.scss', '.less', '.html', '.tsx', '.jsx', '.vue', '.svelte']);
const IGNORE_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.nuxt', 'coverage', 'vendor']);
const LAYOUT_PROPS_RE = /\b(?:width|height|top|left|right|bottom|margin|padding)\b/i;

const WEIGHTS = {
  'no-scale-zero': { severity: 'P0', penalty: 25, maxPenalty: 50 },
  'require-reduced-motion': { severity: 'P0', penalty: 20, maxPenalty: 20 },
  'no-transition-all': { severity: 'P1', penalty: 15, maxPenalty: 30 },
  'no-layout-transition': { severity: 'P1', penalty: 15, maxPenalty: 30 },
  'tempo-ceiling-exceeded': { severity: 'P1', penalty: 12, maxPenalty: 24 },
  'no-ease-in-enter': { severity: 'P1', penalty: 10, maxPenalty: 20 },
  'visible-focus-ring': { severity: 'P1', penalty: 10, maxPenalty: 20 },
  'scoped-hover-guard': { severity: 'P1', penalty: 8, maxPenalty: 16 },
};

function parseTimeMs(numStr, unit) {
  const n = Number(numStr);
  if (!Number.isFinite(n) || n <= 0) return null;
  return unit.toLowerCase() === 's' ? Math.round(n * 1000) : Math.round(n);
}

function lineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index && i < text.length; i++) {
    if (text.charCodeAt(i) === 10) line++;
  }
  return line;
}

function stripCssCommentsPreserveLines(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
}

function extractCssRegions(raw, ext) {
  if (ext === '.css' || ext === '.scss' || ext === '.less') {
    return [{ css: raw, baseLine: 1 }];
  }
  if (ext === '.html' || ext === '.vue' || ext === '.svelte') {
    const regions = [];
    for (const m of raw.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
      const openEnd = m.index + m[0].indexOf('>') + 1;
      regions.push({ css: m[1], baseLine: lineNumberAt(raw, openEnd) });
    }
    return regions;
  }
  return [];
}

function findUnprotectedHovers(cleanCss, baseLine) {
  const hits = [];
  let braceDepth = 0;
  let hoverGuardDepth = null;
  const lines = cleanCss.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/@media[^{]*hover\s*:\s*hover/i.test(line)) {
      hoverGuardDepth = braceDepth + 1;
    }
    if (/:hover\b/i.test(line) && hoverGuardDepth === null && !/^\s*@media\b/i.test(line)) {
      hits.push({ line: baseLine + i, snippet: line.trim().slice(0, 80) });
    }
    for (const ch of line) {
      if (ch === '{') braceDepth++;
      else if (ch === '}') {
        braceDepth = Math.max(0, braceDepth - 1);
        if (hoverGuardDepth !== null && braceDepth < hoverGuardDepth) hoverGuardDepth = null;
      }
    }
  }
  return hits;
}

/**
 * Load contract constraints from a MOTION.md file (or fall back to universal defaults).
 */
export function loadMotionContract(motionPath = null) {
  const candidate = motionPath
    ? path.resolve(motionPath)
    : (fs.existsSync(path.resolve(process.cwd(), 'MOTION.md')) ? path.resolve(process.cwd(), 'MOTION.md') : null);
  if (!candidate || !fs.existsSync(candidate)) {
    return {
      source: 'universal-default',
      name: 'MOTION.md Universal Default',
      maxTempoMs: 450,
    };
  }
  const raw = fs.readFileSync(candidate, 'utf8');
  const parsed = parseMotionMd(raw);
  const maxMs = parseDurationMs(parsed.meta?.tempo?.max) || 450;
  return {
    source: path.relative(process.cwd(), candidate) || candidate,
    name: parsed.meta?.name || 'MOTION.md',
    id: parsed.meta?.id || 'custom',
    maxTempoMs: maxMs,
    tone: parsed.meta?.tone || 'balanced',
  };
}

/**
 * Audit a single source string against the active MOTION.md contract.
 */
export function auditSource(rawCode, filename = 'input.css', contract = { maxTempoMs: 450, name: 'MOTION.md Universal Default' }) {
  const raw = String(rawCode || '');
  const ext = path.extname(filename).toLowerCase() || '.css';
  const maxTempoMs = contract?.maxTempoMs || 450;
  const issues = [];

  const pushIssue = (ruleId, line, message, snippet = '') => {
    const meta = WEIGHTS[ruleId] || { severity: 'P1' };
    issues.push({ file: filename, line, ruleId, severity: meta.severity, message, snippet });
  };

  const cssRegions = extractCssRegions(raw, ext);
  const hasAnyMotion =
    /\b(?:transition|animation)(?:-duration)?\s*:|@keyframes\b|\btransition-(?:all|transform|opacity|colors)\b|\banimate-(?:bounce|ping|pulse|spin)\b/i.test(raw);
  const hasReducedMotion = /prefers-reduced-motion\s*:\s*reduce|\bmotion-reduce:/i.test(raw);
  const hasFocusVisible = /:focus-visible\b|\bfocus-visible:/i.test(raw);

  // 1. Check CSS regions accurately
  for (const reg of cssRegions) {
    const clean = stripCssCommentsPreserveLines(reg.css);

    // transition: all & layout transitions & tempo ceiling & ease-in
    const transRe = /\btransition(?:-duration|-property|-timing-function)?\s*:\s*([^;{}]+)/gi;
    for (const m of clean.matchAll(transRe)) {
      const propName = m[0].split(':')[0].trim().toLowerCase();
      const val = m[1];
      const line = reg.baseLine + lineNumberAt(clean, m.index) - 1;

      if (propName === 'transition' && /\ball\b/i.test(val)) {
        pushIssue('no-transition-all', line, 'Avoid `transition: all`; explicitly list compositor properties (`transform`, `opacity`).', m[0].trim().slice(0, 80));
      }
      if ((propName === 'transition' || propName === 'transition-property') && LAYOUT_PROPS_RE.test(val)) {
        pushIssue('no-layout-transition', line, 'Avoid transitioning layout properties (`width`/`height`/`top`/`left`/`margin`/`padding`); use `transform` or `grid-template-rows: 0fr -> 1fr`.', m[0].trim().slice(0, 80));
      }
      if (/\bease-in\b(?!-out)/i.test(val)) {
        pushIssue('no-ease-in-enter', line, 'Avoid `ease-in` on routine transitions; entrances should decelerate with `cubic-bezier(0.22, 1, 0.36, 1)` or `ease-out`.', m[0].trim().slice(0, 80));
      }

      // Check routine transition durations against contract tempo.max (skip CSS calc/var expressions)
      if (!/calc\(|var\(/i.test(val)) {
        const cleanedNoParens = val.replace(/\([^)]*\)/g, ' ');
        for (const tm of cleanedNoParens.matchAll(/(?:^|[^\d.])(\d*\.\d+|\d+)(ms|s)(?![a-zA-Z0-9_-])/gi)) {
          const ms = parseTimeMs(tm[1], tm[2]);
          if (ms !== null && ms > maxTempoMs && ms <= 5000) {
            pushIssue(
              'tempo-ceiling-exceeded',
              line,
              `Transition duration ${ms}ms exceeds ${contract.name} ceiling (${maxTempoMs}ms).`,
              m[0].trim().slice(0, 80),
            );
            break;
          }
        }
      }
    }

    // scale(0) pops
    for (const m of clean.matchAll(/scale(?:3d|X|Y)?\(\s*0(?:\.0+)?\s*(?:[,)])/gi)) {
      const line = reg.baseLine + lineNumberAt(clean, m.index) - 1;
      pushIssue('no-scale-zero', line, 'Never scale overlays from `scale(0)`; anchor to trigger corner starting at `scale(0.94–0.98)`.', m[0]);
    }

    // outline: none without :focus-visible
    if (!hasFocusVisible) {
      for (const m of clean.matchAll(/\boutline\s*:\s*(?:none|0)\b/gi)) {
        const line = reg.baseLine + lineNumberAt(clean, m.index) - 1;
        pushIssue('visible-focus-ring', line, 'Removing `outline` without a `:focus-visible` ring breaks keyboard navigation.', m[0]);
        break;
      }
    }

    // Unprotected :hover outside @media (hover: hover)
    const bareHovers = findUnprotectedHovers(clean, reg.baseLine);
    if (bareHovers.length > 0) {
      pushIssue(
        'scoped-hover-guard',
        bareHovers[0].line,
        `Found ${bareHovers.length} bare \`:hover\` rule(s) outside \`@media (hover: hover)\` (causes sticky touch hover on mobile).`,
        bareHovers[0].snippet,
      );
    }
  }

  // 2. Check JSX / TSX / HTML Tailwind utilities
  if (ext !== '.css' && ext !== '.scss' && ext !== '.less') {
    for (const m of raw.matchAll(/\btransition-all\b/g)) {
      pushIssue('no-transition-all', lineNumberAt(raw, m.index), 'Replace Tailwind `transition-all` with `transition-transform` or `transition-opacity`.', m[0]);
    }
    for (const m of raw.matchAll(/\bscale-0\b/g)) {
      pushIssue('no-scale-zero', lineNumberAt(raw, m.index), 'Replace Tailwind `scale-0` with `scale-95` anchored to trigger origin.', m[0]);
    }
    for (const m of raw.matchAll(/\bduration-(\d{3,4})\b/g)) {
      const ms = Number(m[1]);
      if (ms > maxTempoMs) {
        pushIssue('tempo-ceiling-exceeded', lineNumberAt(raw, m.index), `Tailwind \`duration-${ms}\` (${ms}ms) exceeds ${contract.name} ceiling (${maxTempoMs}ms).`, m[0]);
      }
    }
    if (!hasFocusVisible && /\boutline-none\b/.test(raw)) {
      const idx = raw.indexOf('outline-none');
      pushIssue('visible-focus-ring', lineNumberAt(raw, idx), 'Tailwind `outline-none` requires an explicit `focus-visible:ring-2` indicator.', 'outline-none');
    }
  }

  // 3. Reduced-motion fallback check
  if (hasAnyMotion && !hasReducedMotion) {
    pushIssue('require-reduced-motion', 1, 'File defines transitions/animations without `@media (prefers-reduced-motion: reduce)` or `motion-reduce:`.', 'prefers-reduced-motion');
  }

  return scoreAuditIssues(issues, { filesScanned: 1, contract });
}

export function scoreAuditIssues(issues, { filesScanned = 1, contract = { maxTempoMs: 450, name: 'MOTION.md Universal Default' } } = {}) {
  const ruleDeductions = new Map();
  let p0 = 0;
  let p1 = 0;

  for (const iss of issues) {
    if (iss.severity === 'P0') p0++;
    else p1++;
    const w = WEIGHTS[iss.ruleId] || { penalty: 10, maxPenalty: 20 };
    const prev = ruleDeductions.get(iss.ruleId) || 0;
    ruleDeductions.set(iss.ruleId, Math.min(w.maxPenalty, prev + w.penalty));
  }

  let totalPenalty = 0;
  for (const val of ruleDeductions.values()) totalPenalty += val;
  const score = Math.max(0, 100 - totalPenalty);
  const grade = score >= 98 ? 'A+' : score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 65 ? 'C' : score >= 50 ? 'D' : 'F';

  return {
    score,
    grade,
    ok: p0 === 0 && score >= 85,
    filesScanned,
    counts: { total: issues.length, p0, p1 },
    contract,
    issues,
  };
}

/**
 * Audit a file or directory against an optional MOTION.md contract.
 */
export function auditPath(targetPath, { motionPath = null, maxFiles = 300 } = {}) {
  const absTarget = path.resolve(targetPath);
  if (!fs.existsSync(absTarget)) throw new Error(`Target not found: ${absTarget}`);
  const contract = loadMotionContract(motionPath);
  const stat = fs.statSync(absTarget);

  const files = [];
  const walk = (dir) => {
    if (files.length >= maxFiles) return;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (files.length >= maxFiles) break;
      if (ent.name.startsWith('.')) continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        if (!IGNORE_DIRS.has(ent.name)) walk(full);
      } else if (ent.isFile()) {
        const ext = path.extname(ent.name).toLowerCase();
        if (AUDIT_EXTS.has(ext) && !/\.(?:min|bundle|data|browser)\.js$/i.test(ent.name)) {
          files.push(full);
        }
      }
    }
  };

  if (stat.isFile()) files.push(absTarget);
  else walk(absTarget);

  const allIssues = [];
  for (const f of files) {
    const rel = path.relative(process.cwd(), f) || path.basename(f);
    const content = fs.readFileSync(f, 'utf8');
    const res = auditSource(content, rel, contract);
    allIssues.push(...res.issues);
  }

  return scoreAuditIssues(allIssues, { filesScanned: files.length, contract });
}

export function formatAuditReport(result) {
  const { score, grade, filesScanned, counts, contract, issues } = result;
  const header =
    counts.total === 0
      ? `✓ MOTION.md Audit clean · Score ${score}/100 (${grade}) · contract: ${contract.name} (max ${contract.maxTempoMs}ms) · scanned ${filesScanned} file(s), 0 issues.`
      : `MOTION.md Audit · Score ${score}/100 (${grade}) · contract: ${contract.name} (max ${contract.maxTempoMs}ms) · scanned ${filesScanned} file(s), found ${counts.total} issue(s) (P0: ${counts.p0} · P1: ${counts.p1})`;

  if (!issues.length) return header;

  const lines = [header, ''];
  const byFile = new Map();
  for (const iss of issues) {
    const arr = byFile.get(iss.file) || [];
    arr.push(iss);
    byFile.set(iss.file, arr);
  }
  for (const [file, list] of byFile.entries()) {
    lines.push(file);
    for (const iss of list) {
      lines.push(`  [${iss.severity}] L${iss.line} ${iss.ruleId}: ${iss.message}${iss.snippet ? ` — ${iss.snippet}` : ''}`);
    }
  }
  return lines.join('\n');
}
