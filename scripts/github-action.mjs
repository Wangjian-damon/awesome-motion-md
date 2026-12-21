#!/usr/bin/env node
/**
 * scripts/github-action.mjs — Zero-dependency runner for Wangjian-damon/awesome-motion-md GitHub Action.
 *
 * Audits target UI code against the active MOTION.md contract, emits GitHub workflow annotations,
 * writes Job Step Summary + action outputs, and optionally posts/updates an idempotent PR comment.
 */

import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { auditPath, formatAuditReport } from '../src/auditor.mjs';

export const PR_COMMENT_MARKER = '<!-- awesome-motion-md-audit -->';

export function parseBool(val, fallback = false) {
  if (val === undefined || val === null || val === '') return fallback;
  const norm = String(val).trim().toLowerCase();
  if (['true', '1', 'yes', 'on'].includes(norm)) return true;
  if (['false', '0', 'no', 'off'].includes(norm)) return false;
  return fallback;
}

function escapeMdCell(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/\|/g, '\\|')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\[/g, '\\[')
    .replace(/\]/g, '\\]')
    .replace(/`/g, "'")
    .replace(/\r?\n/g, ' ')
    .trim();
}

export function escapeAnnotation(str) {
  return String(str || '')
    .replace(/%/g, '%25')
    .replace(/\r/g, '%0D')
    .replace(/\n/g, '%0A');
}

export function escapeAnnotationProperty(str) {
  return escapeAnnotation(str).replace(/:/g, '%3A').replace(/,/g, '%2C');
}

export function formatGithubMarkdown(result, { targetPath = './src', minScore = 85 } = {}) {
  const passed = result.counts.p0 === 0 && result.score >= minScore;
  const statusIcon = passed ? '✅' : '❌';
  const statusText = passed ? 'PASS' : 'FAIL';

  const lines = [
    PR_COMMENT_MARKER,
    `### ${statusIcon} MOTION.md Contract Audit — **${result.score}/100 (${result.grade})** · ${statusText}`,
    '',
    '| Metric | Value |',
    '|---|---|',
    `| Target | \`${escapeMdCell(targetPath)}\` (${result.filesScanned} file(s)) |`,
    `| Active Contract | \`${escapeMdCell(result.contract.name)}\` (max \`${result.contract.maxTempoMs}ms\`) |`,
    `| Gate | \`P0 == 0\` & \`score >= ${minScore}\` |`,
    `| Violations | **${result.counts.total}** (P0: **${result.counts.p0}** · P1: **${result.counts.p1}**) |`,
    '',
  ];

  if (result.issues.length === 0) {
    lines.push('Zero contract violations detected — compositor-only physics, reduced-motion safety, and tempo ceiling all verified.');
  } else {
    const shown = result.issues.slice(0, 20);
    lines.push('| Severity | Location | Rule | Detail |');
    lines.push('|---|---|---|---|');
    for (const iss of shown) {
      const loc = `\`${escapeMdCell(iss.file)}:${iss.line}\``;
      lines.push(`| **${iss.severity}** | ${loc} | \`${escapeMdCell(iss.ruleId)}\` | ${escapeMdCell(iss.message)} |`);
    }
    if (result.issues.length > shown.length) {
      lines.push('');
      lines.push(`_Showing first ${shown.length} of ${result.issues.length} violations._`);
    }
  }

  lines.push('');
  lines.push('<sub>Powered by <a href="https://github.com/Wangjian-damon/awesome-motion-md">awesome-motion-md</a> · <code>npx awesome-motion-md audit</code></sub>');
  return lines.join('\n');
}

function parseNextLink(linkHeader) {
  if (!linkHeader) return null;
  const m = String(linkHeader).match(/<([^>]+)>\s*;\s*rel="next"/i);
  return m ? m[1] : null;
}

async function upsertPrComment({ apiBase, repo, prNumber, token, body }) {
  const headers = {
    authorization: `Bearer ${token}`,
    accept: 'application/vnd.github+json',
    'content-type': 'application/json',
    'user-agent': 'awesome-motion-md-action/0.3',
    'x-github-api-version': '2022-11-28',
  };

  let existing = null;
  let nextUrl = `${apiBase}/repos/${repo}/issues/${prNumber}/comments?per_page=100`;
  for (let page = 0; page < 5 && nextUrl && !existing; page++) {
    const listRes = await fetch(nextUrl, { headers });
    if (!listRes.ok) {
      throw new Error(`HTTP ${listRes.status} listing PR comments`);
    }
    const comments = await listRes.json();
    if (Array.isArray(comments)) {
      existing =
        comments.find((c) => typeof c?.body === 'string' && c.body.trimStart().startsWith(PR_COMMENT_MARKER)) || null;
    }
    nextUrl = parseNextLink(listRes.headers?.get?.('link'));
  }

  if (existing?.id) {
    const patchUrl = `${apiBase}/repos/${repo}/issues/comments/${existing.id}`;
    const patchRes = await fetch(patchUrl, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ body }),
    });
    if (!patchRes.ok) throw new Error(`HTTP ${patchRes.status} updating PR comment`);
    return { action: 'updated', id: existing.id };
  }

  const createUrl = `${apiBase}/repos/${repo}/issues/${prNumber}/comments`;
  const createRes = await fetch(createUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({ body }),
  });
  if (!createRes.ok) throw new Error(`HTTP ${createRes.status} creating PR comment`);
  const created = await createRes.json();
  return { action: 'created', id: created?.id ?? null };
}

function readPrNumber(env) {
  if (env.GITHUB_EVENT_NAME !== 'pull_request' && env.GITHUB_EVENT_NAME !== 'pull_request_target') {
    return null;
  }
  const eventPath = env.GITHUB_EVENT_PATH;
  if (!eventPath || !fs.existsSync(eventPath)) return null;
  try {
    const payload = JSON.parse(fs.readFileSync(eventPath, 'utf8'));
    const num = payload?.pull_request?.number ?? payload?.number;
    return Number.isInteger(num) && num > 0 ? num : null;
  } catch {
    return null;
  }
}

export async function runGithubAction(env = process.env) {
  const targetPath = (env.INPUT_PATH || './src').trim();
  const motionPath = (env.INPUT_MOTION || '').trim() || null;
  const strict = parseBool(env.INPUT_STRICT, true);
  const commentPr = parseBool(env.INPUT_COMMENT_PR, true);
  const rawMin = String(env.INPUT_MIN_SCORE ?? '').trim();
  const parsedMin = rawMin === '' ? 85 : Number(rawMin);
  const minScore = Number.isFinite(parsedMin) ? Math.max(0, Math.min(100, Math.round(parsedMin))) : 85;

  const result = auditPath(targetPath, { motionPath });
  const passed = result.counts.p0 === 0 && result.score >= minScore;
  const reportText = formatAuditReport(result);
  const summaryMd = formatGithubMarkdown(result, { targetPath, minScore });

  console.log(reportText);

  // Emit workflow annotations (capped at 25 to avoid noisy logs)
  for (const iss of result.issues.slice(0, 25)) {
    const level = iss.severity === 'P0' ? 'error' : 'warning';
    const file = escapeAnnotationProperty(iss.file);
    const msg = escapeAnnotation(`[${iss.ruleId}] ${iss.message}`);
    console.log(`::${level} file=${file},line=${iss.line}::${msg}`);
  }

  // Write GITHUB_OUTPUT
  if (env.GITHUB_OUTPUT) {
    const outLines = [
      `score=${result.score}`,
      `grade=${result.grade}`,
      `ok=${passed}`,
      `p0=${result.counts.p0}`,
      `p1=${result.counts.p1}`,
      `total-issues=${result.counts.total}`,
      `files-scanned=${result.filesScanned}`,
      '',
    ].join('\n');
    fs.appendFileSync(env.GITHUB_OUTPUT, outLines, 'utf8');
  }

  // Write GITHUB_STEP_SUMMARY
  if (env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(env.GITHUB_STEP_SUMMARY, summaryMd + '\n\n', 'utf8');
  }

  // Optional idempotent PR comment (graceful non-fatal skip on fork PRs lacking write token)
  let prCommentStatus = 'skipped';
  const prNumber = readPrNumber(env);
  const token = (env.INPUT_TOKEN || env.GITHUB_TOKEN || '').trim();
  const repo = (env.GITHUB_REPOSITORY || '').trim();
  if (commentPr && prNumber && token && repo) {
    const apiBase = (env.GITHUB_API_URL || 'https://api.github.com').replace(/\/+$/, '');
    try {
      const res = await upsertPrComment({ apiBase, repo, prNumber, token, body: summaryMd });
      prCommentStatus = res.action;
    } catch (err) {
      prCommentStatus = 'failed';
      console.log(`::warning::MOTION.md PR comment skipped (${escapeAnnotation(err?.message || err)})`);
    }
  }

  return { result, passed, strict, minScore, summaryMd, prCommentStatus };
}

function isInvokedDirectly() {
  if (!process.argv[1]) return false;
  try {
    return import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href;
  } catch {
    return import.meta.url === pathToFileURL(process.argv[1]).href;
  }
}

if (isInvokedDirectly()) {
  try {
    const { passed, strict, minScore, result } = await runGithubAction(process.env);
    if (strict && !passed) {
      console.error(
        `::error::MOTION.md Contract Audit failed gate (score ${result.score}/100, min ${minScore}; P0=${result.counts.p0}).`,
      );
      process.exit(1);
    }
  } catch (err) {
    console.error(`::error::MOTION.md Contract Audit error: ${escapeAnnotation(err?.message || err)}`);
    process.exit(1);
  }
}
