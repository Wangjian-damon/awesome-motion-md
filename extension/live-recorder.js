/**
 * extension/live-recorder.js — MV3-safe floating Web Animations API recorder injected on user click.
 * Lets users interact with popovers, drawers, and modals on logged-in pages and copy probe JSON.
 */
(() => {
  if (window.__AWESOME_MOTION_PROBE_ACTIVE__) return;
  window.__AWESOME_MOTION_PROBE_ACTIVE__ = true;

  const cssRules = [];
  const seenCss = new Set();
  const motionSignalRe =
    /transition|animation|keyframes|cubic-bezier|prefers-reduced-motion|backdrop-filter|hover\s*:\s*hover|view-transition|--[a-z0-9-]*(?:speed|duration|ease|timing|motion)/i;

  const addCss = (t) => {
    if (!t || seenCss.has(t) || cssRules.length >= 1200) return;
    if (motionSignalRe.test(t)) {
      seenCss.add(t);
      cssRules.push(t.slice(0, 800));
    }
  };

  const walkRuleList = (ruleList) => {
    for (const r of Array.from(ruleList || [])) {
      if (cssRules.length >= 1200) break;
      addCss(r.cssText);
      if (r.cssRules && r.cssRules.length) {
        walkRuleList(r.cssRules);
      }
    }
  };

  for (const sheet of Array.from(document.styleSheets || [])) {
    try {
      walkRuleList(sheet.cssRules);
    } catch {
      /* cross-origin stylesheet skipped */
    }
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
        const props = [
          ...new Set(
            kfs
              .flatMap((k) => Object.keys(k))
              .filter((k) => !['offset', 'computedOffset', 'easing', 'composite'].includes(k)),
          ),
        ];
        const hasScaleZero = kfs.some(
          (k) =>
            typeof k.transform === 'string' &&
            /(?<![a-zA-Z0-9_-])scale(?:3d)?\(\s*0(?:\.0+)?\s*(?:\)|,\s*0(?:\.0+)?\s*(?:[,)]))/i.test(k.transform),
        );
        const key = `${anim.animationName || anim.transitionProperty || props.join(',')}:${dur}:${timing.easing}`;
        if (!captured.has(key) && captured.size < 200) {
          captured.set(key, {
            name: anim.animationName || anim.transitionProperty || '',
            duration: dur,
            easing: String(timing.easing || 'linear'),
            properties: props,
            hasScaleZero,
          });
        }
      } catch {
        /* ignore */
      }
    }
  };

  poll();
  const iv = setInterval(poll, 160);

  const parseBgRgb = (el) => {
    if (!el) return null;
    const bg = getComputedStyle(el).backgroundColor || '';
    const m = bg.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
    if (!m) return null;
    const alpha = m[4] !== undefined ? Number(m[4]) : 1;
    if (!Number.isFinite(alpha) || alpha === 0) return null;
    return [Number(m[1]), Number(m[2]), Number(m[3])];
  };
  const rgb = parseBgRgb(document.body) || parseBgRgb(document.documentElement) || [255, 255, 255];
  const lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;

  const hostNode = document.body || document.documentElement;
  if (!hostNode) {
    clearInterval(iv);
    window.__AWESOME_MOTION_PROBE_ACTIVE__ = false;
    return;
  }

  const bar = document.createElement('div');
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'MOTION.md Live Recorder');
  Object.assign(bar.style, {
    position: 'fixed',
    right: '16px',
    bottom: '16px',
    zIndex: '2147483647',
    background: '#0a0a0a',
    color: '#ffffff',
    font: '12px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace',
    padding: '10px 12px',
    borderRadius: '10px',
    boxShadow: '0 12px 32px rgba(0,0,0,.32)',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    border: '1px solid rgba(255,255,255,.16)',
  });

  const stat = document.createElement('span');
  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.textContent = 'Copy Telemetry JSON';
  Object.assign(copyBtn.style, {
    background: '#ffffff',
    color: '#0a0a0a',
    border: 'none',
    borderRadius: '6px',
    padding: '5px 9px',
    font: '600 11.5px/1 -apple-system,sans-serif',
    cursor: 'pointer',
  });

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Close MOTION.md Recorder');
  closeBtn.textContent = '×';
  Object.assign(closeBtn.style, {
    background: 'transparent',
    color: '#a1a1aa',
    border: 'none',
    fontSize: '16px',
    cursor: 'pointer',
    padding: '0 4px',
  });

  const refresh = () => {
    stat.textContent = `● MOTION.md Probe · ${cssRules.length} CSS · ${captured.size} live`;
  };
  refresh();
  const uiIv = setInterval(refresh, 300);

  const cleanup = () => {
    clearInterval(iv);
    clearInterval(uiIv);
    bar.remove();
    window.__AWESOME_MOTION_PROBE_ACTIVE__ = false;
  };

  copyBtn.onclick = async () => {
    poll();
    const payload = JSON.stringify(
      {
        format: 'awesome-motion-probe@1',
        url: location.href,
        host: location.hostname,
        title: (document.title || location.hostname).split(/[|—–\-:]/)[0].trim().slice(0, 40),
        capturedAt: new Date().toISOString(),
        meta: { surfacePolarity: lum < 0.45 ? 'dark' : 'light' },
        cssRules,
        animations: [...captured.values()],
      },
      null,
      2,
    );
    try {
      await navigator.clipboard.writeText(payload);
      copyBtn.textContent = '✓ Copied! Paste in MOTION.md';
      setTimeout(cleanup, 1200);
    } catch {
      window.prompt('Copy MOTION.md Probe JSON:', payload);
      cleanup();
    }
  };

  closeBtn.onclick = cleanup;
  bar.append(stat, copyBtn, closeBtn);
  hostNode.appendChild(bar);
})();
