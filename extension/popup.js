/**
 * extension/popup.js — MV3 popup controller for MOTION.md Extractor.
 * Zero external deps, zero network calls; compiles MOTION.md 100% locally via extractor.browser.js.
 */
(function () {
  'use strict';

  const captureBtn = document.getElementById('captureBtn');
  const recorderBtn = document.getElementById('recorderBtn');
  const statusMsg = document.getElementById('statusMsg');
  const resultSection = document.getElementById('resultSection');
  const siteNameEl = document.getElementById('siteName');
  const toneBadgeEl = document.getElementById('toneBadge');
  const confBadgeEl = document.getElementById('confBadge');
  const tPressEl = document.getElementById('tPress');
  const tMicroEl = document.getElementById('tMicro');
  const tEnterEl = document.getElementById('tEnter');
  const tPanelEl = document.getElementById('tPanel');
  const tMaxEl = document.getElementById('tMax');
  const enterCurveEl = document.getElementById('enterCurve');
  const signalsSummaryEl = document.getElementById('signalsSummary');
  const copyMdBtn = document.getElementById('copyMdBtn');
  const downloadMdBtn = document.getElementById('downloadMdBtn');
  const copyProbeBtn = document.getElementById('copyProbeBtn');
  const togglePreviewBtn = document.getElementById('togglePreviewBtn');
  const previewPanel = document.getElementById('previewPanel');
  const mdPreview = document.getElementById('mdPreview');

  let lastCompiled = null;
  let lastProbePayload = null;

  function setBtnSlot(btn, state) {
    btn.dataset.state = state;
    for (const slot of btn.querySelectorAll('.slot')) {
      const active = slot.dataset.slot === state;
      slot.classList.toggle('is-visible', active);
      slot.setAttribute('aria-hidden', active ? 'false' : 'true');
    }
  }

  function setStatus(text, isError = false) {
    statusMsg.textContent = text;
    statusMsg.classList.toggle('is-error', isError);
  }

  function renderCompiled(probePayload) {
    const extractor = window.AWESOME_MOTION_EXTRACTOR;
    if (!extractor || !extractor.compileMotionFromProbe) {
      setStatus('Extractor engine failed to load.', true);
      return;
    }
    const compiled = extractor.compileMotionFromProbe(probePayload);
    lastCompiled = compiled;
    lastProbePayload = probePayload;

    const { analysis, markdown } = compiled;
    const ev = analysis.evidence;
    const confShort = String(ev.confidence || 'low').split(' ')[0];

    siteNameEl.textContent = analysis.name;
    toneBadgeEl.textContent = analysis.tone;
    confBadgeEl.textContent = `conf: ${confShort}`;
    tPressEl.textContent = analysis.tempo.press;
    tMicroEl.textContent = analysis.tempo.micro;
    tEnterEl.textContent = analysis.tempo.enter;
    tPanelEl.textContent = analysis.tempo.panel;
    tMaxEl.textContent = analysis.tempo.max;
    enterCurveEl.textContent = analysis.easing.enter;
    signalsSummaryEl.textContent = `${ev.durationsSampled} dur · ${ev.uniqueCurves.length} curves · ${ev.keyframesCount} kf · ${ev.liveAnimationsCaptured} live`;
    mdPreview.textContent = markdown;
    resultSection.hidden = false;

    const sheetNote = probePayload?.meta?.crossOriginSheetsSkipped
      ? ` (${probePayload.meta.crossOriginSheetsSkipped} cross-origin sheet(s) skipped — use CLI for full CSS)`
      : '';
    setStatus(`Extracted ${analysis.name} (${markdown.split('\n').length} lines, SPEC v2.0).${sheetNote}`);
  }

  /**
   * Pure self-contained function injected into the active tab via chrome.scripting.executeScript.
   */
  function collectPageMotionTelemetry() {
    const cssRules = [];
    const seenCss = new Set();
    let crossOriginSheetsSkipped = 0;
    const motionSignalRe =
      /transition|animation|keyframes|cubic-bezier|prefers-reduced-motion|backdrop-filter|hover\s*:\s*hover|view-transition|--[a-z0-9-]*(?:speed|duration|ease|timing|motion)/i;

    const addRuleText = (txt) => {
      if (!txt || seenCss.has(txt) || cssRules.length >= 1200) return;
      if (motionSignalRe.test(txt)) {
        seenCss.add(txt);
        cssRules.push(txt.slice(0, 800));
      }
    };

    const walkRuleList = (ruleList) => {
      for (const r of Array.from(ruleList || [])) {
        if (cssRules.length >= 1200) break;
        addRuleText(r.cssText);
        if (r.cssRules && r.cssRules.length) {
          walkRuleList(r.cssRules);
        }
      }
    };

    for (const sheet of Array.from(document.styleSheets || [])) {
      try {
        walkRuleList(sheet.cssRules);
      } catch {
        crossOriginSheetsSkipped += 1;
      }
    }

    const captured = new Map();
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
        /* ignore inaccessible animation */
      }
    }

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

    const hostSlug = (location.hostname || '')
      .toLowerCase()
      .replace(/^www\./, '')
      .replace(/\.[a-z]{2,6}$/i, '')
      .replace(/[^a-z0-9]/g, '');
    const titleParts = (document.title || '')
      .split(/[|—–\-:]/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 2 && s.length <= 42);
    const exactTitle = titleParts.find((p) => p.toLowerCase().replace(/[^a-z0-9]/g, '') === hostSlug);
    const pickedTitle = exactTitle || titleParts[0] || location.hostname;

    return {
      format: 'awesome-motion-probe@1',
      url: location.href,
      host: location.hostname,
      title: pickedTitle,
      capturedAt: new Date().toISOString(),
      meta: {
        surfacePolarity: lum < 0.45 ? 'dark' : 'light',
        crossOriginSheetsSkipped,
      },
      cssRules,
      animations: [...captured.values()],
    };
  }

  async function getActiveTab() {
    if (typeof chrome === 'undefined' || !chrome.tabs || !chrome.scripting) {
      return null;
    }
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    return tab || null;
  }

  function isProtectedUrl(url) {
    return !url || /^(?:chrome|chrome-extension|edge|about|devtools|view-source):/i.test(url);
  }

  captureBtn.addEventListener('click', async () => {
    setBtnSlot(captureBtn, 'busy');
    try {
      const tab = await getActiveTab();
      if (!tab) {
        // Standalone non-extension preview mode (lets developers test popup UI directly in browser)
        renderCompiled({
          format: 'awesome-motion-probe@1',
          url: 'https://linear.app',
          host: 'linear.app',
          title: 'Linear (Standalone Preview)',
          meta: { surfacePolarity: 'dark' },
          cssRules: [
            ':root { --speed-quickTransition: .1s; --speed-regularTransition: .18s; }',
            '.dialog { transition: transform .16s cubic-bezier(.32,.72,0,1), opacity .12s ease-out; }',
            '@media (hover: hover) { .row:hover { opacity: .92; } }',
            '@media (prefers-reduced-motion: reduce) { * { transition-duration: .01ms; } }',
          ],
          animations: [
            { name: 'dialogIn', duration: 160, easing: 'cubic-bezier(0.32, 0.72, 0, 1)', properties: ['transform', 'opacity'], hasScaleZero: false },
          ],
        });
        setBtnSlot(captureBtn, 'done');
        return;
      }

      if (isProtectedUrl(tab.url)) {
        setStatus('Chrome blocks extensions on browser-internal pages (chrome://). Open any http(s) website first.', true);
        setBtnSlot(captureBtn, 'idle');
        return;
      }

      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: collectPageMotionTelemetry,
      });
      const payload = results?.[0]?.result;
      if (!payload) {
        setStatus('Could not collect telemetry from this page.', true);
        setBtnSlot(captureBtn, 'idle');
        return;
      }
      renderCompiled(payload);
      setBtnSlot(captureBtn, 'done');
    } catch (err) {
      setStatus(`Capture error: ${err?.message || err}`, true);
      setBtnSlot(captureBtn, 'idle');
    }
  });

  recorderBtn.addEventListener('click', async () => {
    try {
      const tab = await getActiveTab();
      if (!tab) {
        setStatus('Live Click Recorder requires loading this folder as an unpacked Chrome extension.', true);
        return;
      }
      if (isProtectedUrl(tab.url)) {
        setStatus('Open a regular http(s) page to launch the floating Live Click Recorder.', true);
        return;
      }
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['live-recorder.js'],
      });
      setStatus('Live Click Recorder launched on page — interact with menus/modals, then click "Copy Telemetry JSON" on the floating bar.');
    } catch (err) {
      setStatus(`Recorder error: ${err?.message || err}`, true);
    }
  });

  async function copyWithFeedback(btn, text) {
    try {
      await navigator.clipboard.writeText(text);
      setBtnSlot(btn, 'copied');
      setTimeout(() => setBtnSlot(btn, 'idle'), 1400);
    } catch {
      setStatus('Clipboard write blocked by browser permissions.', true);
    }
  }

  copyMdBtn.addEventListener('click', () => {
    if (lastCompiled?.markdown) copyWithFeedback(copyMdBtn, lastCompiled.markdown);
  });

  copyProbeBtn.addEventListener('click', () => {
    if (lastProbePayload) copyWithFeedback(copyProbeBtn, JSON.stringify(lastProbePayload, null, 2));
  });

  downloadMdBtn.addEventListener('click', () => {
    if (!lastCompiled?.markdown) return;
    const blob = new Blob([lastCompiled.markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lastCompiled.analysis.id || 'extracted'}-MOTION.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  togglePreviewBtn.addEventListener('click', () => {
    const expanded = togglePreviewBtn.getAttribute('aria-expanded') === 'true';
    const next = !expanded;
    togglePreviewBtn.setAttribute('aria-expanded', String(next));
    previewPanel.classList.toggle('is-open', next);
    if (next) previewPanel.removeAttribute('inert');
    else previewPanel.setAttribute('inert', '');
  });
})();
