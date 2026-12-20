/**
 * extractor-core.mjs — Pure, zero-dependency motion signal analyzer & SPEC v2.0 MOTION.md compiler.
 *
 * Shared by:
 *   1. Node CLI (`npx awesome-motion-md extract <url | ./dir | probe.json>`)
 *   2. Browser Extract Modal (`site/`) for zero-backend live probe compilation
 */

export const EXTRACTOR_SCHEMA_VERSION = '2.0';
export const PROBE_FORMAT = 'awesome-motion-probe@1';

const LAYOUT_PROPS = new Set(['width', 'height', 'top', 'left', 'right', 'bottom', 'margin', 'padding', 'font-size', 'border-width']);
const COMPOSITOR_PROPS = new Set(['transform', 'opacity', 'clip-path', 'filter', 'backdrop-filter', 'translate', 'scale', 'rotate', 'grid-template-rows']);

const TAILWIND_DURATIONS = {
  75: 75,
  100: 100,
  150: 150,
  200: 200,
  300: 300,
  500: 500,
  700: 700,
};

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

function roundMs(n) {
  return Math.max(40, Math.round(n / 5) * 5);
}

function quantile(sorted, q) {
  if (!sorted.length) return null;
  const idx = (sorted.length - 1) * q;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}

export function slugifyId(input, fallback = 'extracted-site') {
  const raw = String(input || '')
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/.*$/, '')
    .replace(/\.[a-z]{2,6}$/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const clean = raw.slice(0, 36).replace(/-+$/g, '');
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(clean) ? clean : fallback;
}

export function humanizeName(input, fallback = 'Extracted Site') {
  const id = slugifyId(input, '');
  if (!id) return fallback;
  return id
    .split('-')
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ''))
    .join(' ');
}

function parseTimeTokenToMs(valStr) {
  const m = String(valStr || '').trim().match(/^(\d*\.\d+|\d+)(ms|s)$/i);
  if (!m) return null;
  const num = Number(m[1]);
  if (!Number.isFinite(num) || num <= 0) return null;
  return m[2].toLowerCase() === 's' ? Math.round(num * 1000) : Math.round(num);
}

function extractFirstDurationPerClause(declVal) {
  const results = [];
  // Split comma-separated transition/animation layers without splitting inside cubic-bezier(...)
  const clauses = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < declVal.length; i++) {
    const ch = declVal[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    else if (ch === ',' && depth === 0) {
      clauses.push(declVal.slice(start, i));
      start = i + 1;
    }
  }
  clauses.push(declVal.slice(start));

  const timeRe = /(?:^|[\s,:(\/+*])(\d*\.\d+|\d+)(ms|s)(?![a-zA-Z0-9_-])/gi;
  for (const clause of clauses) {
    const cleaned = clause.replace(/\([^)]*\)/g, ' ');
    timeRe.lastIndex = 0;
    const m = timeRe.exec(cleaned);
    if (m) {
      const ms = parseTimeTokenToMs(`${m[1]}${m[2]}`);
      if (ms !== null) results.push(ms);
    }
  }
  return results;
}

function normalizeBezier(str) {
  const m = String(str || '').match(/cubic-bezier\(\s*([-+]?\d*\.?\d+)\s*,\s*([-+]?\d*\.?\d+)\s*,\s*([-+]?\d*\.?\d+)\s*,\s*([-+]?\d*\.?\d+)\s*\)/i);
  if (!m) return null;
  const nums = m.slice(1, 5).map((v) => Number(Number(v).toFixed(3)));
  if (nums.some((n) => !Number.isFinite(n))) return null;
  if (nums[0] < 0 || nums[0] > 1 || nums[2] < 0 || nums[2] > 1) return null;
  return {
    css: `cubic-bezier(${nums.join(', ')})`,
    pts: nums,
    overshoot: nums[1] > 1.02 || nums[3] > 1.02 || nums[1] < -0.02 || nums[3] < -0.02,
    isEaseOut: nums[2] <= 0.55 && nums[3] >= 0.85 && (nums[0] <= 0.35 || nums[1] >= 0.35),
    isEaseIn: nums[0] >= 0.35 && nums[1] <= 0.15 && nums[2] >= 0.8,
  };
}

function yamlStr(val) {
  const s = String(val ?? '')
    .replace(/\r?\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return JSON.stringify(s);
}

function sanitizeNoPrivateLeaks(text) {
  return String(text || '')
    .replace(/--mk-/gi, '--motion-')
    .replace(/\.mk-/gi, '.motion-')
    .replace(/\bv-mk-/gi, 'v-motion-');
}

/**
 * Analyze raw CSS / code / live browser animation sources into structured motion telemetry.
 */
export function analyzeMotionSignals({
  sourceLabel = 'target',
  sourceKind = 'url',
  name = '',
  id = '',
  cssChunks = [],
  codeChunks = [],
  liveAnimations = [],
  metaHints = {},
} = {}) {
  const durations = [];
  const curveCounts = new Map();
  const springs = [];
  const keyframeNames = new Set();
  const animatedCompositorProps = new Set();
  const animatedLayoutProps = new Set();
  const cssVars = new Set();
  const libraries = new Set();

  let transitionAllCount = 0;
  let scaleZeroCount = 0;
  let hasReducedMotion = Boolean(metaHints.hasReducedMotion);
  let hasHoverMediaGuard = Boolean(metaHints.hasHoverMediaGuard);
  let hasBackdropBlur = Boolean(metaHints.hasBackdropBlur);
  let hasViewTransitions = Boolean(metaHints.hasViewTransitions);
  let hasScrollTimeline = Boolean(metaHints.hasScrollTimeline);
  let hasGridRowsReveal = Boolean(metaHints.hasGridRowsReveal);

  const recordDuration = (ms) => {
    if (typeof ms !== 'number' || !Number.isFinite(ms)) return;
    if (ms >= 15 && ms <= 2500) durations.push(Math.round(ms));
  };

  const recordCurve = (raw) => {
    const parsed = normalizeBezier(raw);
    if (!parsed) return;
    const prev = curveCounts.get(parsed.css) || { ...parsed, count: 0 };
    prev.count += 1;
    curveCounts.set(parsed.css, prev);
  };

  const scanCss = (css) => {
    const text = String(css || '').replace(/\/\*[\s\S]*?\*\//g, ' ');
    if (!text) return;

    // 1. Durations in transition / animation declarations (supports minified .15s & multi-layer clauses; excludes --custom-vars)
    const durDeclRe = /(?<![a-zA-Z0-9_-])(?:transition|animation)(?:-duration)?\s*:\s*([^;{}]+)/gi;
    for (const m of text.matchAll(durDeclRe)) {
      const val = m[1];
      if (/(?<![a-zA-Z0-9-])all(?![a-zA-Z0-9-])/i.test(val.replace(/\([^)]*\)/g, ' ')) && /transition(?:-property)?\s*:/i.test(m[0])) {
        transitionAllCount += 1;
      }
      for (const ms of extractFirstDurationPerClause(val)) {
        recordDuration(ms);
      }
      const lower = val.toLowerCase();
      for (const prop of COMPOSITOR_PROPS) {
        if (lower.includes(prop)) animatedCompositorProps.add(prop);
      }
      for (const prop of LAYOUT_PROPS) {
        if (new RegExp(`(?<![a-zA-Z0-9-])${prop}(?![a-zA-Z0-9-])`).test(lower)) animatedLayoutProps.add(prop);
      }
    }

    // 1b. Motion duration CSS custom properties (--speed-quickTransition: .1s, --duration-fast: 140ms)
    const varDurRe = /(--[a-zA-Z0-9-]*(?:speed|duration|transition|timing)[a-zA-Z0-9-]*)\s*:\s*([^;{}]+)/gi;
    for (const m of text.matchAll(varDurRe)) {
      const varName = m[1];
      const varVal = m[2];
      if (/marquee|blink|pulse|spin|shimmer|orbit|float|ticker/i.test(varName)) continue;
      for (const tm of varVal.matchAll(/(?:^|[\s,:(\/+*])(\d*\.\d+|\d+)(ms|s)(?![a-zA-Z0-9_-])/gi)) {
        const ms = parseTimeTokenToMs(`${tm[1]}${tm[2]}`);
        if (ms !== null && ms <= 800) recordDuration(ms);
      }
    }

    // 2. cubic-bezier(...) & modern CSS linear(...) spring occurrences
    for (const m of text.matchAll(/cubic-bezier\([^)]+\)/gi)) {
      recordCurve(m[0]);
    }
    if (/linear\(\s*0\s*,[^)]{12,}\)/i.test(text)) {
      libraries.add('CSS linear() Springs');
    }
    if (/@theme\s*\{[\s\S]{0,1200}--(?:ease|animate|duration)-/i.test(text)) {
      libraries.add('Tailwind v4 @theme Motion Tokens');
    }

    // 3. @keyframes blocks & properties
    const kfRe = /@(?:-webkit-)?keyframes\s+([a-zA-Z0-9_-]+)\s*\{/g;
    for (const m of text.matchAll(kfRe)) {
      keyframeNames.add(m[1]);
    }

    // 4. Uniform scale(0) pop detection (allows 1-axis scaleX(0)/scaleY(0) progress bars & charts)
    const s0 = text.match(/(?<![a-zA-Z0-9_-])scale(?:3d)?\(\s*0(?:\.0+)?\s*(?:\)|,\s*0(?:\.0+)?\s*(?:[,)]))/gi);
    if (s0) scaleZeroCount += s0.length;

    // 5. Craft signals & modern CSS APIs
    if (/prefers-reduced-motion\s*:\s*reduce/i.test(text)) hasReducedMotion = true;
    if (/hover\s*:\s*hover/i.test(text)) hasHoverMediaGuard = true;
    if (/backdrop-filter\s*:\s*[^;{}]*blur\(/i.test(text)) {
      hasBackdropBlur = true;
      libraries.add('Backdrop Blur / Glass');
    }
    if (/@view-transition|view-transition-name\s*:/i.test(text)) {
      hasViewTransitions = true;
      libraries.add('View Transitions API');
    }
    if (/animation-timeline\s*:\s*(?:scroll|view)\(/i.test(text)) {
      hasScrollTimeline = true;
      libraries.add('CSS Scroll-Driven Animations');
    }
    if (/transition[^;{}]*grid-template-rows/i.test(text)) {
      hasGridRowsReveal = true;
      animatedCompositorProps.add('grid-template-rows');
    }

    // 6. Motion custom properties
    for (const m of text.matchAll(/--(?:[a-z0-9-]*)(?:ease|easing|duration|motion|timing|spring|transition)[a-z0-9-]*/gi)) {
      if (cssVars.size < 16) cssVars.add(m[0]);
    }
  };

  const scanCode = (code) => {
    const text = String(code || '');
    if (!text) return;

    // Library fingerprints (strict import / invocation / CDN signatures to avoid prose false positives)
    if (/from\s+['"](?:framer-motion|motion\/react)['"]|require\(\s*['"]framer-motion['"]\s*\)|<motion\.[a-z]+/i.test(text)) {
      libraries.add('Framer Motion / Motion');
    }
    if (/from\s+['"]gsap(?:\/[^'"]*)?['"]|\bgsap\.(?:to|from|fromTo|timeline|registerPlugin)\(|\/gsap(?:\.min)?\.js\b/i.test(text)) {
      libraries.add('GSAP');
    }
    if (/from\s+['"](?:lenis|@studio-freight\/lenis)['"]|\bnew\s+Lenis\(|\/lenis(?:\.min)?\.js\b/i.test(text)) {
      libraries.add('Lenis Smooth Scroll');
    }
    if (/from\s+['"](?:lottie-web|lottie-react|@lottiefiles\/[^'"]*|@dotlottie\/[^'"]*)['"]|\blottie\.loadAnimation\(|\/lottie(?:\.min)?\.js\b/i.test(text)) {
      libraries.add('Lottie');
    }
    if (/class(?:Name)?\s*=\s*["'`][^"'`]*\b(?:transition-(?:all|transform|opacity|colors)|duration-(?:75|100|150|200|300|500))\b/.test(text)) {
      libraries.add('Tailwind CSS Transitions');
    }

    // Tailwind utility scan
    for (const m of text.matchAll(/\bduration-(\d{2,3})\b/g)) {
      const n = TAILWIND_DURATIONS[Number(m[1])];
      if (n) recordDuration(n);
    }
    for (const m of text.matchAll(/\bduration-\[(\d*\.\d+|\d+)(ms|s)\]/gi)) {
      const ms = parseTimeTokenToMs(`${m[1]}${m[2]}`);
      if (ms !== null) recordDuration(ms);
    }
    for (const m of text.matchAll(/\bease-\[(cubic-bezier\([^\]\)]+\))\]/gi)) {
      recordCurve(m[1].replace(/_/g, ' '));
    }
    if (/\btransition-all\b/.test(text)) transitionAllCount += 1;

    // Framer Motion ease arrays: ease: [0.22, 1, 0.36, 1]
    for (const m of text.matchAll(/\bease\s*:\s*\[\s*([-+]?\d*\.?\d+)\s*,\s*([-+]?\d*\.?\d+)\s*,\s*([-+]?\d*\.?\d+)\s*,\s*([-+]?\d*\.?\d+)\s*\]/g)) {
      recordCurve(`cubic-bezier(${m[1]}, ${m[2]}, ${m[3]}, ${m[4]})`);
    }

    // JS duration: 0.22 / .22 (seconds) or duration: 220 (ms)
    for (const m of text.matchAll(/\bduration\s*:\s*(\d*\.\d+|\d+)(?![a-zA-Z0-9_])/g)) {
      const n = Number(m[1]);
      if (n > 0 && n <= 2.5) recordDuration(Math.round(n * 1000));
      else if (n >= 30 && n <= 2500) recordDuration(Math.round(n));
    }

    // Spring parameters: stiffness + damping (+ optional mass)
    const springRe = /\{[^{}]{0,220}?\bstiffness\s*:\s*(\d+(?:\.\d+)?)[^{}]{0,140}?\bdamping\s*:\s*(\d+(?:\.\d+)?)[^{}]{0,120}?\}/g;
    for (const m of text.matchAll(springRe)) {
      const stiffness = Number(m[1]);
      const damping = Number(m[2]);
      const massMatch = m[0].match(/\bmass\s*:\s*(\d+(?:\.\d+)?)/);
      const mass = massMatch ? Number(massMatch[1]) : 1;
      if (stiffness >= 40 && stiffness <= 2000 && damping >= 4 && damping <= 200 && mass > 0 && mass <= 10) {
        const zeta = damping / (2 * Math.sqrt(stiffness * mass));
        springs.push({
          stiffness: Math.round(stiffness),
          damping: Math.round(damping),
          mass: Number(mass.toFixed(2)),
          zeta: Number(zeta.toFixed(2)),
        });
      }
    }

    // Also scan CSS-in-JS embedded bezier/transition strings
    for (const m of text.matchAll(/cubic-bezier\([^)]+\)/gi)) {
      recordCurve(m[0]);
    }
    if (/prefers-reduced-motion/i.test(text)) hasReducedMotion = true;
  };

  for (const chunk of cssChunks) scanCss(chunk);
  for (const chunk of codeChunks) scanCode(chunk);

  // Live Web Animations API telemetry (from browser probe)
  if (Array.isArray(liveAnimations) && liveAnimations.length > 0) {
    libraries.add('Web Animations API (Live Captured)');
    for (const anim of liveAnimations) {
      if (typeof anim?.duration === 'number') recordDuration(anim.duration);
      if (typeof anim?.easing === 'string') recordCurve(anim.easing);
      if (Array.isArray(anim?.properties)) {
        for (const p of anim.properties) {
          const lp = String(p || '').toLowerCase();
          if (COMPOSITOR_PROPS.has(lp)) animatedCompositorProps.add(lp);
          if (LAYOUT_PROPS.has(lp)) animatedLayoutProps.add(lp);
        }
      }
      if (anim?.name && typeof anim.name === 'string') keyframeNames.add(anim.name);
      if (anim?.hasScaleZero) scaleZeroCount += 1;
    }
  }

  // Compute Tempo Ladder (strictly non-decreasing, <= 450ms routine ceiling)
  const sortedDurs = [...durations].sort((a, b) => a - b);
  const rawMaxObserved = sortedDurs.length ? sortedDurs[sortedDurs.length - 1] : null;
  const uiDurs = sortedDurs.filter((d) => d >= 40 && d <= 550);
  const pool = uiDurs.length >= 3 ? uiDurs : sortedDurs;

  let pressMs = pool.length ? roundMs(clamp(quantile(pool, 0.12), 55, 100)) : 75;
  let microMs = pool.length ? roundMs(clamp(quantile(pool, 0.32), pressMs + 20, 170)) : 140;
  let enterMs = pool.length ? roundMs(clamp(quantile(pool, 0.58), microMs + 15, 280)) : 200;
  let panelMs = pool.length ? roundMs(clamp(quantile(pool, 0.8), enterMs + 25, 360)) : 280;
  let maxMs = pool.length ? roundMs(clamp(quantile(pool, 0.9), panelMs + 20, 440)) : 380;

  // Enforce strict monotonic non-decreasing ladder <= 450ms
  microMs = Math.max(pressMs, microMs);
  enterMs = Math.max(microMs, enterMs);
  panelMs = Math.max(enterMs, panelMs);
  maxMs = Math.min(450, Math.max(panelMs, maxMs));

  // Pick top measured easing curves (falling back cleanly to SPEC v2.0 defaults)
  const rankedCurves = [...curveCounts.values()].sort((a, b) => b.count - a.count);
  const enterCandidate = rankedCurves.find((c) => !c.isEaseIn && (c.isEaseOut || c.overshoot)) || rankedCurves.find((c) => !c.isEaseIn);
  const moveCandidate = rankedCurves.find((c) => c.css !== enterCandidate?.css && !c.isEaseIn) || enterCandidate;
  const exitCandidate = rankedCurves.find((c) => c.isEaseIn);

  const primarySpring = springs.length ? springs[0] : null;
  const hasOvershoot = Boolean(enterCandidate?.overshoot || (primarySpring && primarySpring.zeta < 0.85));

  const easing = {
    enter: enterCandidate ? enterCandidate.css : 'cubic-bezier(0.22, 1, 0.36, 1)',
    move: moveCandidate ? moveCandidate.css : 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    exit: exitCandidate ? exitCandidate.css : 'cubic-bezier(0.4, 0, 1, 1)',
    press: 'cubic-bezier(0.2, 0, 0, 1)',
  };

  // Classify tone strictly from kinetic cadence (not hijacked by a single navbar blur or footer scroll rule)
  let tone = 'balanced';
  if (!hasOvershoot && enterMs <= 185 && maxMs <= 310) {
    tone = 'restrained';
  } else if (
    hasOvershoot ||
    (hasScrollTimeline && enterMs >= 210) ||
    (hasBackdropBlur && enterMs >= 220 && maxMs >= 350)
  ) {
    tone = 'showcase';
  }

  const scale = {
    press: tone === 'restrained' ? 0.985 : (hasOvershoot ? 0.96 : 0.975),
    popover_enter: hasOvershoot ? 0.92 : (tone === 'restrained' ? 0.98 : 0.96),
    modal_enter: tone === 'restrained' ? 0.98 : 0.96,
  };

  const mechanics = {
    press: tone === 'restrained' ? 'flat-detent' : (hasOvershoot ? 'squishy-spring' : 'arrow-nudge'),
    popover: hasBackdropBlur ? 'spring-glass' : (tone === 'restrained' ? 'snap-sharp' : (hasOvershoot ? 'bouncy-hop' : 'blur-morph')),
    state_button: tone === 'restrained' ? 'crisp-swap' : (hasOvershoot ? 'vertical-blur-roll' : 'slide-clean'),
    error: tone === 'restrained' ? 'border-flash' : (hasOvershoot ? 'ios-passcode-shake' : 'micro-nudge'),
    toast: hasBackdropBlur ? 'top-island-drop' : (tone === 'restrained' ? 'compact-bottom' : 'stacked-sonner'),
    accordion: hasOvershoot ? 'spring-unfold' : (tone === 'restrained' ? 'crisp-snap' : 'smooth-poise'),
  };

  const macro = {
    page_transition: hasViewTransitions ? 'shared-element' : (tone === 'restrained' ? 'instant-swap' : 'editorial-fade'),
    scroll: hasScrollTimeline ? 'narrative-reveal' : (tone === 'restrained' ? 'none' : 'sticky-fade'),
    data_feedback: tone === 'restrained' ? 'instant-rows' : 'tabular-roll',
    gesture: hasBackdropBlur || hasOvershoot ? 'rubber-band' : 'snap-sheet',
  };

  const finalId = slugifyId(id || name || sourceLabel, 'extracted-motion');
  const finalName = name || humanizeName(finalId, 'Extracted Motion');

  // Evidence confidence
  const totalSignals = durations.length + rankedCurves.length + springs.length + liveAnimations.length;
  const confidence =
    liveAnimations.length >= 3 || (durations.length >= 8 && rankedCurves.length >= 2)
      ? 'high'
      : totalSignals >= 3
        ? 'medium'
        : 'low (fallback defaults applied where CSS/JS signals were absent)';

  return {
    id: finalId,
    name: finalName,
    sourceLabel,
    sourceKind,
    tone,
    tempo: {
      press: `${pressMs}ms`,
      micro: `${microMs}ms`,
      enter: `${enterMs}ms`,
      panel: `${panelMs}ms`,
      max: `${maxMs}ms`,
    },
    tempo_ms: { press: pressMs, micro: microMs, enter: enterMs, panel: panelMs, max: maxMs },
    easing,
    scale,
    mechanics,
    macro,
    spring: primarySpring,
    surface_polarity: metaHints.surfacePolarity === 'dark' ? 'dark' : 'light',
    accent_hint: /^#[0-9a-fA-F]{6}$/.test(String(metaHints.accentHint || '')) ? metaHints.accentHint : '#0a0a0a',
    evidence: {
      confidence,
      durationsSampled: durations.length,
      rawMaxObservedMs: rawMaxObserved,
      uniqueCurves: rankedCurves.slice(0, 5).map((c) => ({ css: c.css, count: c.count, overshoot: c.overshoot })),
      springsDetected: springs.slice(0, 3),
      keyframesCount: keyframeNames.size,
      keyframeSamples: [...keyframeNames].slice(0, 8),
      liveAnimationsCaptured: liveAnimations.length,
      libraries: [...libraries],
      cssVars: [...cssVars].slice(0, 8),
      compositorProps: [...animatedCompositorProps],
      layoutProps: [...animatedLayoutProps],
      guardrails: {
        hasReducedMotion,
        hasHoverMediaGuard,
        hasBackdropBlur,
        hasViewTransitions,
        hasScrollTimeline,
        hasGridRowsReveal,
        transitionAllCount,
        scaleZeroCount,
        exceededCeiling: Boolean(rawMaxObserved && rawMaxObserved > 450),
      },
    },
  };
}

/**
 * Render an analysis object into a strictly SPEC.md v2.0 compliant (~125-145 lines) MOTION.md.
 */
export function renderExtractedMotionMd(analysis) {
  const a = analysis;
  const ev = a.evidence;
  const g = ev.guardrails;

  const stackSummary = ev.libraries.length ? ev.libraries.join(', ') : 'Standard CSS transitions';
  const taglineEn =
    a.tone === 'restrained'
      ? `Extracted crisp ${a.tempo.max}-capped motion contract from ${a.sourceLabel} (${stackSummary}) — zero-overshoot deceleration and compositor-only discipline.`
      : a.tone === 'showcase'
        ? `Extracted expressive ${a.tempo.max}-capped motion contract from ${a.sourceLabel} (${stackSummary}) — tactile curves, optical/scroll polish, and sanitized guardrails.`
        : `Extracted balanced ${a.tempo.max}-capped motion contract from ${a.sourceLabel} (${stackSummary}) — consistent tempo ladder, zero-shift disclosures, and Web/Mobile parity.`;

  const taglineZh = `抽取自 ${a.sourceLabel} 的实测动效协议（上限 ${a.tempo.max}，${stackSummary}）— 保留原有视觉，统一节奏、合成层连续性与跨端护栏。`;

  const personality =
    a.tone === 'restrained'
      ? `Crisp, low-latency (${a.tempo.enter} enter / ${a.tempo.max} ceiling) with disciplined deceleration and zero unnecessary bounce.`
      : a.tone === 'showcase'
        ? `Expressive kinetic cadence (${a.tempo.enter} enter / ${a.tempo.max} ceiling) balancing signature feel with strict reduced-motion and layout-shift guardrails.`
        : `Balanced modern product cadence (${a.tempo.enter} enter / ${a.tempo.max} ceiling) anchored on ${a.easing.enter} deceleration.`;

  const springYaml = a.spring
    ? [
        'spring:',
        `  stiffness: ${a.spring.stiffness}`,
        `  damping: ${a.spring.damping}`,
        `  mass: ${a.spring.mass}`,
      ]
    : [];

  const sanitizedNotes = [];
  if (g.transitionAllCount > 0) {
    sanitizedNotes.push(`Sanitized ${g.transitionAllCount} observed \`transition: all\` declaration(s) into explicit compositor-only properties.`);
  }
  if (g.scaleZeroCount > 0) {
    sanitizedNotes.push(`Sanitized ${g.scaleZeroCount} zero-scale entry pattern(s) up to \`scale(${a.scale.popover_enter})\` origin-anchored reveals.`);
  }
  if (g.exceededCeiling) {
    sanitizedNotes.push(`Capped observed \`${ev.rawMaxObservedMs}ms\` duration down to the \`${a.tempo.max}\` routine UI ceiling.`);
  }
  if (!g.hasReducedMotion) {
    sanitizedNotes.push('Added mandatory `@media (prefers-reduced-motion: reduce)` collapse (not detected in source CSS).');
  }
  if (!g.hasHoverMediaGuard) {
    sanitizedNotes.push('Scoped desktop `:hover` inside `@media (hover: hover)` to prevent sticky mobile touch states.');
  }

  const topCurvesStr = ev.uniqueCurves.length
    ? ev.uniqueCurves.slice(0, 3).map((c) => `\`${c.css}\` (${c.count}×)`).join(', ')
    : `\`${a.easing.enter}\` (SPEC v2.0 default — no custom cubic-bezier tokens observed)`;

  const iosMap = a.spring
    ? `SwiftUI .spring(stiffness: ${a.spring.stiffness}, damping: ${a.spring.damping}) + UIImpactFeedbackGenerator`
    : `UIViewPropertyAnimator / SwiftUI .snappy(duration: ${(a.tempo_ms.enter / 1000).toFixed(2)}, extraBounce: 0)`;
  const androidMap = a.spring
    ? `spring(stiffness = ${a.spring.stiffness}f, dampingRatio = ${Math.min(1, Math.max(0.55, a.spring.zeta))}f) + windowInsets`
    : `tween(${a.tempo_ms.enter}ms, FastOutSlowInEasing) + windowInsetsPadding`;
  const miniMap = 'WXSS transform/opacity + WXS / Skyline Worklet (zero setData in touchmove)';

  const lines = [
    '---',
    `version: "${EXTRACTOR_SCHEMA_VERSION}"`,
    `id: ${a.id}`,
    `name: ${yamlStr(a.name)}`,
    `category: ${yamlStr('Extracted Motion Profile')}`,
    'scenarios:',
    '  - saas-dashboard',
    '  - landing-scroll',
    `tagline: ${yamlStr(taglineEn)}`,
    `tagline_zh: ${yamlStr(taglineZh)}`,
    `personality: ${yamlStr(personality)}`,
    `tone: ${a.tone}`,
    'platforms:',
    '  - web',
    '  - ios',
    '  - android',
    '  - miniprogram',
    'inherits: standard',
    `surface_polarity: ${a.surface_polarity}`,
    `accent_hint: ${yamlStr(a.accent_hint)}`,
    'tempo:',
    `  press: ${a.tempo.press}`,
    `  micro: ${a.tempo.micro}`,
    `  enter: ${a.tempo.enter}`,
    `  panel: ${a.tempo.panel}`,
    `  max: ${a.tempo.max}`,
    'easing:',
    `  enter: ${yamlStr(a.easing.enter)}`,
    `  move: ${yamlStr(a.easing.move)}`,
    `  exit: ${yamlStr(a.easing.exit)}`,
    `  press: ${yamlStr(a.easing.press)}`,
    'scale:',
    `  press: ${a.scale.press}`,
    `  popover_enter: ${a.scale.popover_enter}`,
    `  modal_enter: ${a.scale.modal_enter}`,
    ...springYaml,
    'mechanics:',
    `  press: ${a.mechanics.press}`,
    `  popover: ${a.mechanics.popover}`,
    `  state_button: ${a.mechanics.state_button}`,
    `  error: ${a.mechanics.error}`,
    `  toast: ${a.mechanics.toast}`,
    `  accordion: ${a.mechanics.accordion}`,
    'macro:',
    `  page_transition: ${a.macro.page_transition}`,
    `  scroll: ${a.macro.scroll}`,
    `  data_feedback: ${a.macro.data_feedback}`,
    `  gesture: ${a.macro.gesture}`,
    'native_mapping:',
    `  ios: ${yamlStr(iosMap)}`,
    `  android: ${yamlStr(androidMap)}`,
    `  miniprogram: ${yamlStr(miniMap)}`,
    'budget:',
    '  max_specs: 4',
    '  specs:',
    '    - extracted-tempo-ladder',
    '    - compositor-continuity',
    '    - web-mobile-parity',
    '    - reduced-motion-safe',
    'reduced_motion:',
    '  core: instant-opacity-swap',
    '  decorative: disable',
    '  material: static-fallback',
    `analysis_basis: ${yamlStr(`Automated ${a.sourceKind} extraction from ${a.sourceLabel} (confidence: ${ev.confidence}; ${ev.durationsSampled} durations, ${ev.uniqueCurves.length} curves, ${ev.liveAnimationsCaptured} live WAAPI captures).`)}`,
    '---',
    '',
    `# ${a.name} — MOTION.md`,
    '',
    '> **Orthogonal to `DESIGN.md`**: Preserve existing colors, typography, spacing, and static surfaces. This extracted contract governs only timing, physics, continuity, and restraint.',
    '',
    '## 1. Motion Philosophy & Tempo',
    '',
    `${personality} Extracted from \`${a.sourceLabel}\` (${a.sourceKind} scan · confidence: **${ev.confidence}**).`,
    '',
    `- **0ms Instant**: Typing, text selection, table sorting, tab/filter switches, and keyboard navigation never animate.`,
    `- **Tempo Ladder**: Press \`${a.tempo.press}\` · Micro \`${a.tempo.micro}\` · Enter \`${a.tempo.enter}\` · Panel \`${a.tempo.panel}\` · Hard ceiling \`${a.tempo.max}\` (exit ~25% faster than enter).`,
    `- **Primary Curves**: Enter \`${a.easing.enter}\` · Move \`${a.easing.move}\` · Exit \`${a.easing.exit}\`.`,
    '',
    '## 2. Universal Physics & Continuity Laws',
    '',
    '- **Compositor-Only**: Animate only `transform`, `opacity`, `clip-path`, and `grid-template-rows` (`0fr -> 1fr`). Never animate `width`, `height`, `top`, `left`, `margin`, or `padding`.',
    `- **Origin-Anchored Overlays**: Menus and popovers open from their trigger corner starting at \`scale(${a.scale.popover_enter})\` — never from zero scale or viewport center.`,
    '- **Zero-Shift Continuity**: Lock stateful button widths via overlapping CSS Grid slots (`grid-area: 1 / 1`); expand inline errors and disclosures with `0fr -> 1fr` + native `inert`; enforce `tabular-nums` on live numbers.',
    '- **Interruptible Motion**: Mid-flight reversals inherit current visual position with zero jump or frozen click locks.',
    '',
    '## 3. Web, Mobile & Native Parity',
    '',
    '- **Web Desktop**: Guard all hover rules inside `@media (hover: hover) and (pointer: fine)`; keep `:focus-visible` outlines unmistakable; anchor dropdowns to triggers.',
    '- **Mobile H5 / Touch**: Zero sticky `:hover`; `>= 44×44px` hit areas; inputs `>= 16px` (prevents iOS auto-zoom); `> 4` options switch to bottom safe-area ActionSheets (`env(safe-area-inset-bottom)`); handle `pointercancel` on every drag.',
    `- **Native Mapping**: iOS \`${iosMap}\` · Android \`${androidMap}\` · MiniProgram \`${miniMap}\`.`,
    '',
    '## 4. Signature Feel',
    '',
    '### 4.1 Measured Curves & Stack Fingerprint (`measured-signals`)',
    `- **Detected Stack**: ${stackSummary}.`,
    `- **Top Easing Curves**: ${topCurvesStr}.`,
    `- **Measured Samples**: ${ev.durationsSampled} duration tokens, ${ev.keyframesCount} \`@keyframes\`${ev.springsDetected.length ? `, spring \`{ stiffness: ${a.spring.stiffness}, damping: ${a.spring.damping}, mass: ${a.spring.mass} }\`` : ''}${ev.liveAnimationsCaptured ? `, ${ev.liveAnimationsCaptured} live Web Animations captured` : ''}.`,
    ...(ev.cssVars.length ? [`- **Motion CSS Tokens**: ${ev.cssVars.slice(0, 5).map((v) => `\`${v}\``).join(', ')}.`] : []),
    '',
    '### 4.2 Guardrail Audit & Auto-Sanitization (`guardrail-audit`)',
    ...(sanitizedNotes.length
      ? sanitizedNotes.slice(0, 4).map((n) => `- ${n}`)
      : ['- Source already respects routine duration ceiling, compositor discipline, and reduced-motion hygiene.']),
    '',
    '## 5. Do NOT Animate & Reduced Motion',
    '',
    '- **No `transition: all`**: Always list explicit composited properties.',
    '- **No Layout Reflow Animations**: Never transition `width`, `height`, `top`, `left`, or jump form layout on validation.',
    '- **No Decorative 3D or Scroll-Jacking**: Keep everyday forms, lists, and dense tables flat and native-scrolling.',
    '- **Reduced Motion (`prefers-reduced-motion: reduce`)**: Collapse spatial transforms and springs to instant (`0.01ms`) opacity/state swaps while keeping focus rings, loading clarity, and error messages intact.',
    '',
  ];

  return sanitizeNoPrivateLeaks(lines.join('\n'));
}

/**
 * Compile a live Browser Motion Probe JSON payload into { analysis, markdown }.
 */
export function compileMotionFromProbe(probeInput, options = {}) {
  const probe = typeof probeInput === 'string' ? JSON.parse(probeInput) : probeInput;
  if (!probe || typeof probe !== 'object') {
    throw new Error('Invalid probe JSON: expected an object from Motion Probe.');
  }
  const sourceLabel = options.sourceLabel || probe.url || probe.host || probe.title || 'browser-probe';
  const analysis = analyzeMotionSignals({
    sourceLabel,
    sourceKind: 'browser-probe',
    name: options.name || probe.title || '',
    id: options.id || probe.host || '',
    cssChunks: Array.isArray(probe.cssRules) ? probe.cssRules : [],
    codeChunks: Array.isArray(probe.scriptHints) ? probe.scriptHints : [],
    liveAnimations: Array.isArray(probe.animations) ? probe.animations : [],
    metaHints: probe.meta || {},
  });
  const markdown = renderExtractedMotionMd(analysis);
  return { analysis, markdown };
}

/**
 * Zero-dependency browser snippet users can paste in DevTools Console (or run as Bookmarklet)
 * on ANY website to capture real CSS rules + live interactive Web Animations API telemetry.
 */
export function getBrowserProbeScript() {
  return `(() => {
  if (window.__AWESOME_MOTION_PROBE_ACTIVE__) return;
  window.__AWESOME_MOTION_PROBE_ACTIVE__ = true;
  const cssRules = [];
  const seenCss = new Set();
  const addCss = (t) => {
    if (!t || seenCss.has(t) || cssRules.length >= 600) return;
    if (/transition|animation|keyframes|cubic-bezier|prefers-reduced-motion|backdrop-filter|hover:\s*hover|view-transition/i.test(t)) {
      seenCss.add(t);
      cssRules.push(t.slice(0, 600));
    }
  };
  for (const sheet of Array.from(document.styleSheets || [])) {
    try {
      for (const r of Array.from(sheet.cssRules || [])) addCss(r.cssText);
    } catch { /* cross-origin stylesheet skipped */ }
  }
  const captured = new Map();
  const poll = () => {
    for (const anim of document.getAnimations ? document.getAnimations() : []) {
      try {
        const eff = anim.effect;
        if (!eff || !eff.getTiming) continue;
        const timing = eff.getTiming();
        const dur = typeof timing.duration === 'number' ? Math.round(timing.duration) : 0;
        if (dur < 15 || dur > 2500) continue;
        const kfs = eff.getKeyframes ? eff.getKeyframes() : [];
        const props = [...new Set(kfs.flatMap((k) => Object.keys(k)).filter((k) => !['offset', 'computedOffset', 'easing', 'composite'].includes(k)))];
        const hasScaleZero = kfs.some((k) => typeof k.transform === 'string' && /scale(?:3d|X|Y)?\\(\\s*0(?:\\.0+)?\\s*[,)]/i.test(k.transform));
        const key = (anim.animationName || anim.transitionProperty || props.join(',')) + ':' + dur + ':' + timing.easing;
        if (!captured.has(key) && captured.size < 200) {
          captured.set(key, { name: anim.animationName || anim.transitionProperty || '', duration: dur, easing: String(timing.easing || 'linear'), properties: props, hasScaleZero });
        }
      } catch { /* ignore */ }
    }
  };
  poll();
  const iv = setInterval(poll, 160);
  const bg = getComputedStyle(document.body).backgroundColor || '';
  const rgb = bg.match(/\\d+/g)?.map(Number) || [255, 255, 255];
  const lum = (0.299 * (rgb[0] ?? 255) + 0.587 * (rgb[1] ?? 255) + 0.114 * (rgb[2] ?? 255)) / 255;
  const bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;background:#0a0a0a;color:#fff;font:12px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;padding:10px 12px;border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,.32);display:flex;align-items:center;gap:10px;border:1px solid rgba(255,255,255,.16);';
  const stat = document.createElement('span');
  const copyBtn = document.createElement('button');
  copyBtn.textContent = 'Copy Telemetry JSON';
  copyBtn.style.cssText = 'background:#fff;color:#0a0a0a;border:none;border-radius:6px;padding:5px 9px;font:600 11.5px/1 -apple-system,sans-serif;cursor:pointer;';
  const closeBtn = document.createElement('button');
  closeBtn.textContent = '×';
  closeBtn.style.cssText = 'background:transparent;color:#a1a1aa;border:none;font-size:16px;cursor:pointer;padding:0 4px;';
  const refresh = () => { stat.textContent = '● MOTION.md Probe · ' + cssRules.length + ' CSS · ' + captured.size + ' live'; };
  refresh();
  const uiIv = setInterval(refresh, 300);
  const cleanup = () => { clearInterval(iv); clearInterval(uiIv); bar.remove(); window.__AWESOME_MOTION_PROBE_ACTIVE__ = false; };
  copyBtn.onclick = async () => {
    poll();
    const payload = JSON.stringify({
      format: '${PROBE_FORMAT}',
      url: location.href,
      host: location.hostname,
      title: (document.title || location.hostname).split(/[|—–-]/)[0].trim().slice(0, 40),
      capturedAt: new Date().toISOString(),
      meta: { surfacePolarity: lum < 0.45 ? 'dark' : 'light' },
      cssRules,
      animations: [...captured.values()],
    }, null, 2);
    try { await navigator.clipboard.writeText(payload); copyBtn.textContent = '✓ Copied! Paste in MOTION.md'; setTimeout(cleanup, 1200); }
    catch { window.prompt('Copy MOTION.md Probe JSON:', payload); cleanup(); }
  };
  closeBtn.onclick = cleanup;
  bar.append(stat, copyBtn, closeBtn);
  document.body.appendChild(bar);
})();`;
}
