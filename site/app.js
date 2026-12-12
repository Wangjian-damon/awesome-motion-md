(() => {
  'use strict';

  const CATALOG = window.AWESOME_MOTION_CATALOG;
  if (!CATALOG || !Array.isArray(CATALOG.brands) || !CATALOG.brands.length) {
    console.error('awesome-motion-md: catalog.data.js failed to load.');
    return;
  }

  const I18N = {
    en: {
      nav_directory: 'Directory',
      nav_spec: 'Spec v1.0',
      nav_engine: 'MotionKit',
      hero_title: '<span class="h1-muted">DESIGN.md defines how it looks.</span><br />MOTION.md defines how it feels.',
      hero_sub: 'Timing ladders, easing physics, interaction states, and Do-NOT-Animate rules from 15 iconic websites & apps. Feel each one live and copy in one click for Cursor, Claude, ChatGPT, v0, or Lovable.',
      triad_agents: 'How it works — code rules & tests',
      triad_design: 'How it looks — palette, type & surfaces',
      triad_motion: 'How it feels — timing, states & restraint',
      search_label: 'Search brands, apps, or primitives',
      search_placeholder: 'Filter 15 brands (Linear, Duolingo, Apple, WeChat, 小红书…)',
      filter_all: 'All <span>15</span>',
      filter_apps: 'Apps <span>7</span>',
      filter_websites: 'Web <span>5</span>',
      filter_commerce: 'Commerce <span>2</span>',
      filter_ai: 'AI <span>1</span>',
      rail_brand: 'Product',
      rail_tempo: 'Max Tempo',
      row_copy: 'Copy',
      empty_rail: 'No matching products found.',
      btn_copy_ai: 'Copy for AI',
      btn_copy_md: 'MOTION.md',
      btn_png: 'PNG',
      btn_copy: 'Copy',
      btn_copied: 'Copied',
      btn_share_link: 'Copy Link',
      btn_download: 'Download .md',
      toggle_slowmo: '0.25×',
      toggle_raw: 'No Motion',
      toggle_dark: 'Dark',
      toggle_light: 'Light',
      stage_active: 'Live feel preview',
      stage_raw: 'No MOTION.md (static raw)',
      demo_actions: 'Actions ▾',
      pop_copy_link: 'Copy link',
      pop_dup_rule: 'Duplicate rule',
      pop_export_snap: 'Export snapshot',
      pop_toast_copy: 'Copied share link',
      pop_toast_dup: 'Duplicated motion rule',
      pop_toast_export: 'Exported specimen snapshot',
      demo_test_error: 'Trigger Error',
      demo_push_toast: 'Push Toast',
      sb_idle: 'Deploy Changes',
      sb_loading: 'Syncing…',
      sb_success: '✓ Saved',
      sb_error: 'Retry Failed',
      demo_acc_title: 'Guardrail policy & reduced-motion fallback',
      demo_acc_body: 'Expands via CSS grid-template-rows (0fr → 1fr) with zero height reflow, and toggles native inert so keyboard focus never enters hidden controls.',
      tab_instant: 'AI Prompt (0-Setup)',
      tab_raw: 'MOTION.md',
      tab_digest: 'Rules & Do NOT',
      tab_cli: 'CLI & Lint',
      insp_prompt_sub: 'Self-contained — paste straight into Cursor, Claude, ChatGPT, v0, Lovable, or Bolt. Preserves your existing DESIGN.md.',
      digest_primitives: 'Signature Primitives',
      digest_dont: 'Do NOT Animate',
      digest_gaps: 'Analysis Basis & Known Gaps',
      cli_step1: '1. Add to repo root',
      cli_step2: '2. Reference in AGENTS.md / CLAUDE.md',
      cli_step3: '3. Static drift check (MotionKit 18-rule linter)',
      contrast_label: 'Feel the spectrum',
      contrast_sub: 'Try these three poles with 0.25× slow-mo enabled to feel how timing defines product character.',
      footer_engine: 'Open <code>MOTION.md</code> catalog powered by <a href="https://github.com/Wangjian-damon/motion-kit" target="_blank" rel="noopener noreferrer">MotionKit</a> (73 cross-platform physics specs, MCP server &amp; 18-rule static UI auditor).',
      footer_disclaimer: 'MIT License. Independent motion analyses inspired by publicly observable interfaces — not affiliated with or endorsed by any referenced brand.',
      footer_audit: 'UI Auditor',
    },
    zh: {
      nav_directory: '目录',
      nav_spec: '规范 v1.0',
      nav_engine: 'MotionKit',
      hero_title: '<span class="h1-muted">DESIGN.md 决定长什么样，</span><br />MOTION.md 决定交互手感。',
      hero_sub: '整理自 15 个知名网站与国民级 App 的真实交互节奏、缓动物理与禁用清单。在线直接试手感，一键复制零安装指令给 Cursor、Claude、ChatGPT、v0 或 Lovable。',
      triad_agents: '怎么写 — 工程规范与测试',
      triad_design: '长什么样 — 色板、字体与表面',
      triad_motion: '什么手感 — 时长、状态与克制边界',
      search_label: '搜索品牌、App 或动效原语',
      search_placeholder: '筛选 15 个产品（Linear、Duolingo、Apple、微信、小红书…）',
      filter_all: '全部 <span>15</span>',
      filter_apps: 'App <span>7</span>',
      filter_websites: '网站 <span>5</span>',
      filter_commerce: '商业 <span>2</span>',
      filter_ai: 'AI <span>1</span>',
      rail_brand: '产品',
      rail_tempo: '时长上限',
      row_copy: '复制',
      empty_rail: '没有匹配的产品规范。',
      btn_copy_ai: '一键复制 AI 指令',
      btn_copy_md: 'MOTION.md',
      btn_png: '导出 PNG',
      btn_copy: '复制',
      btn_copied: '已复制',
      btn_share_link: '复制链接',
      btn_download: '下载 .md',
      toggle_slowmo: '0.25× 慢放',
      toggle_raw: '关闭动效',
      toggle_dark: '暗色',
      toggle_light: '亮色',
      stage_active: '实时手感预览',
      stage_raw: '无 MOTION.md 裸态',
      demo_actions: '操作菜单 ▾',
      pop_copy_link: '复制分享链接',
      pop_dup_rule: '复用此品牌规则',
      pop_export_snap: '导出规格快照',
      pop_toast_copy: '已复制分享链接',
      pop_toast_dup: '已复用当前品牌规则',
      pop_toast_export: '已导出规格快照',
      demo_test_error: '测试错态',
      demo_push_toast: '弹通知',
      sb_idle: '保存变更',
      sb_loading: '同步中…',
      sb_success: '✓ 已保存',
      sb_error: '失败 · 重试',
      demo_acc_title: '护栏策略与减弱动效降级说明',
      demo_acc_body: '通过 CSS grid-template-rows (0fr → 1fr) 零重排展开，收起时自动附加原生 inert 属性，防止键盘 Tab 焦点误入隐藏区域。',
      tab_instant: '零安装 AI 指令',
      tab_raw: 'MOTION.md 全文',
      tab_digest: '核心原语与禁用',
      tab_cli: 'CLI 与静态体检',
      insp_prompt_sub: '自包含指令，无需装任何 CLI 或 MCP——直接粘到 Cursor、Claude、ChatGPT、v0 或 Lovable，严格保留你原有的 DESIGN.md。',
      digest_primitives: '核心招牌原语',
      digest_dont: '明确不做动效（Do NOT）',
      digest_gaps: '分析依据与已知边界',
      cli_step1: '1. 写入项目根目录',
      cli_step2: '2. 在 AGENTS.md / CLAUDE.md 追加两行',
      cli_step3: '3. 用 MotionKit 18 条静态规则做漂移检查',
      contrast_label: '三档典型手感对照',
      contrast_sub: '建议打开 0.25× 慢放，轮流点下面三个差异最大的产品，一眼看出节奏如何塑造气质。',
      footer_engine: '开放 <code>MOTION.md</code> 目录，底层由 <a href="https://github.com/Wangjian-damon/motion-kit" target="_blank" rel="noopener noreferrer">MotionKit</a> 驱动（73 张跨平台物理规格、MCP 与 18 条零依赖静态 UI 审计）。',
      footer_disclaimer: 'MIT 协议开源。所有规范均为基于公开可观测界面的独立动效分析，与提及品牌无隶属或背书关系。',
      footer_audit: '在线体检台',
    },
  };

  const CONTRAST_POLES = [
    { id: 'linear', enName: 'Linear', zhName: 'Linear', enDesc: 'snap popover · no error shake · 160ms', zhDesc: '利落贴点弹层 · 报错不抖动 · 160ms' },
    { id: 'stripe', enName: 'Stripe', zhName: 'Stripe', enDesc: '3D rotateX fold · micro-nudge · right toast', zhDesc: '3D 透视折页 · 单次微震 · 右侧滑入通知' },
    { id: 'duolingo', enName: 'Duolingo', zhName: 'Duolingo', enDesc: '3D key sink · tilt wobble · bouncy hop', zhDesc: '3D 按键下沉 · 倾角晃动 · Q 弹跳出' },
  ];

  const MECH_LABELS_ZH = {
    popover: {
      'snap-sharp': '极速贴点',
      'perspective-fold': '3D 透视折页',
      'spring-glass': '毛玻璃弹簧过冲',
      'bouncy-hop': '倾角 Q 弹跳出',
      'ink-dissolve': '零缩放墨水溶解',
      'flat-drop': '零缩放机械下拉',
      'blur-morph': '丝滑模糊形变',
    },
    error: {
      'border-flash': '红边脉冲（不抖）',
      'ios-passcode-shake': 'iOS 密码三段高频抖',
      'playful-tilt-shake': '倾角弹性晃动',
      'micro-nudge': '单次克制微震',
      'calm-fade': '安静淡入（不抖）',
      'hud-alert': '居中 HUD 提示（不抖）',
    },
    toast: {
      'compact-bottom': '底部紧凑轻提示',
      'top-island-drop': '顶部灵动岛落入',
      'right-slide': '右侧边缘滑入',
      'center-hud': '居中暗色 HUD 胶囊',
      'bottom-banner': '底部通栏弹性横幅',
      'stacked-sonner': '三层景深堆叠',
    },
    state_button: {
      'crisp-swap': '原地透明直换',
      'vertical-blur-roll': '垂直微糊滚字',
      '3d-key-pop': '3D 键帽弹跳',
      'ink-fade': '墨水柔化直换',
      'flat-replace': '极简平面替换',
      'slide-clean': '干净垂直滑换',
    },
  };

  const params = new URLSearchParams(location.search);
  const savedLang = (() => {
    try { return localStorage.getItem('amm_lang'); } catch { return null; }
  })();
  const initialLang = params.get('lang') === 'zh' || params.get('lang') === 'en'
    ? params.get('lang')
    : (savedLang || (navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en'));
  const initialBrand = CATALOG.brands.find((b) => b.id === params.get('brand'))?.id || CATALOG.brands[0].id;

  const state = {
    lang: initialLang,
    activeBrandId: initialBrand,
    searchQuery: '',
    groupFilter: 'all',
    slowMo: false,
    rawMode: false,
    surface: null,
    inspTab: 'instant',
    sbState: 'idle',
    sbTimers: [],
    streamTimer: null,
    streamLocked: true,
    billingAnnual: false,
    applePillIdx: 0,
    duoStreak: 14,
    duoStep: 0.4,
    familyStep: 0,
    xhsLiked: false,
    xhsCount: 1248,
    spotifyPlaying: true,
    cmdkIdx: 0,
    tabIdx: 0,
    wxSwiped: false,
    wxSheetOpen: false,
    abnbIdx: 0,
    abnbSaved: false,
    figmaTool: 0,
    figmaTipTimer: null,
    figmaCoolTimer: null,
    figmaWarm: false,
    notionToggleOpen: true,
    shopColor: 0,
    shopSize: 1,
    shopQty: 1,
    shopDrawerOpen: false,
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];
  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getBrand(id = state.activeBrandId) {
    return CATALOG.brands.find((b) => b.id === id) || CATALOG.brands[0];
  }

  function parseCubicBezier(str) {
    const m = String(str || '').match(/cubic-bezier\(\s*([0-9.+-]+)\s*,\s*([0-9.+-]+)\s*,\s*([0-9.+-]+)\s*,\s*([0-9.+-]+)\s*\)/i);
    if (!m) return [0.22, 1, 0.36, 1];
    return [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])];
  }

  function getCurveForDisplay(brand) {
    if (brand.id === 'apple' || brand.id === 'duolingo') return brand.easing.move || brand.easing.enter;
    return brand.easing.enter;
  }

  function buildCurveSvgMarkup(easingStr, accent) {
    const [x1, y1, x2, y2] = parseCubicBezier(easingStr);
    const hasOvershoot = y1 > 1.02 || y2 > 1.02;
    const padX = 7;
    const padTop = hasOvershoot ? 10 : 6;
    const padBot = 5;
    const w = 92 - padX * 2;
    const h = 34 - padTop - padBot;

    const mx = (x) => (padX + x * w).toFixed(1);
    const my = (y) => (padTop + (1 - y) * h).toFixed(1);

    return `
      <line x1="${mx(0)}" y1="${my(1)}" x2="${mx(1)}" y2="${my(1)}" stroke="rgba(10,10,10,0.14)" stroke-dasharray="2 2" />
      <line x1="${mx(0)}" y1="${my(0)}" x2="${mx(1)}" y2="${my(1)}" stroke="rgba(10,10,10,0.09)" />
      <path d="M ${mx(0)} ${my(0)} C ${mx(x1)} ${my(y1)}, ${mx(x2)} ${my(y2)}, ${mx(1)} ${my(1)}" fill="none" stroke="${escHtml(accent)}" stroke-width="2" stroke-linecap="round" />
      <circle cx="${mx(0)}" cy="${my(0)}" r="2" fill="#0a0a0a" />
      <circle cx="${mx(1)}" cy="${my(1)}" r="2" fill="${escHtml(accent)}" />
    `;
  }

  function copyWithFeedback(text, btn) {
    const done = () => {
      if (!btn) return;
      const prev = btn.textContent;
      btn.classList.add('is-copied');
      btn.textContent = t('btn_copied');
      setTimeout(() => {
        btn.classList.remove('is-copied');
        btn.textContent = prev;
      }, 1300);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch { /* ignore */ }
    document.body.removeChild(ta);
    cb();
  }

  /* ========================================================================
     Clean Swiss Monochrome Specimen PNG Exporter (1200x675)
     ======================================================================== */

  function wrapCanvasText(ctx, text, maxWidth, maxLines = 2) {
    const raw = String(text || '').trim();
    if (!raw) return [];
    const hasCjk = /[\u4e00-\u9fff]/.test(raw);
    const tokens = hasCjk ? [...raw] : raw.split(/\s+/);
    const joiner = hasCjk ? '' : ' ';
    const lines = [];
    let cur = '';
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const test = cur ? `${cur}${joiner}${tok}` : tok;
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push(cur);
        cur = tok;
        if (lines.length >= maxLines) {
          cur = '';
          break;
        }
      } else {
        cur = test;
      }
    }
    if (cur && lines.length < maxLines) lines.push(cur);
    return lines;
  }

  function exportBrandCardPng(brand) {
    const W = 1200;
    const H = 675;
    const isZh = state.lang === 'zh';
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sansFont = isZh
      ? '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'
      : '-apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
    const monoFont = 'ui-monospace, SFMono-Regular, Menlo, monospace';
    const accent = brand.accent_hint || '#0a0a0a';
    const curveStr = getCurveForDisplay(brand);
    const [x1, y1, x2, y2] = parseCubicBezier(curveStr);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(10,10,10,0.12)';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, W - 56, H - 56);

    ctx.fillStyle = '#71717a';
    ctx.font = `600 14px ${monoFont}`;
    ctx.fillText(`MOTION.md v1.0  /  ${brand.category.toUpperCase()}  /  ${brand.tone.toUpperCase()}`, 72, 86);

    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(84, 138, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0a0a0a';
    ctx.font = `700 48px ${sansFont}`;
    ctx.fillText(`${brand.name}`, 108, 155);

    ctx.fillStyle = '#52525b';
    ctx.font = `400 19px ${sansFont}`;
    const taglineText = isZh ? (brand.tagline_zh || brand.tagline) : brand.tagline;
    wrapCanvasText(ctx, taglineText, 650, 2).forEach((line, idx) => ctx.fillText(line, 72, 198 + idx * 28));

    const tempoItems = isZh
      ? [
          ['按压 PRESS', brand.tempo.press],
          ['微交互 MICRO', brand.tempo.micro],
          ['入场 ENTER', brand.tempo.enter],
          ['面板 PANEL', brand.tempo.panel],
          ['上限 MAX', brand.tempo.max],
        ]
      : [
          ['PRESS', brand.tempo.press],
          ['MICRO', brand.tempo.micro],
          ['ENTER', brand.tempo.enter],
          ['PANEL', brand.tempo.panel],
          ['MAX', brand.tempo.max],
        ];
    tempoItems.forEach(([lbl, val], idx) => {
      const bx = 72 + idx * 130;
      const by = 266;
      ctx.fillStyle = '#fafafa';
      ctx.strokeStyle = 'rgba(10,10,10,0.10)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, 118, 60, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#8c8c96';
      ctx.font = `600 10.5px ${sansFont}`;
      ctx.fillText(lbl, bx + 12, by + 22);

      ctx.fillStyle = '#0a0a0a';
      ctx.font = `600 20px ${monoFont}`;
      ctx.fillText(val, bx + 12, by + 48);
    });

    const gx = 772;
    const gy = 104;
    const gw = 356;
    const gh = 222;
    ctx.fillStyle = '#fafafa';
    ctx.strokeStyle = 'rgba(10,10,10,0.10)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(gx, gy, gw, gh, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#8c8c96';
    ctx.font = `600 11px ${sansFont}`;
    ctx.fillText(isZh ? '核心缓动曲线 / EASING CURVE' : 'EASING / CURVE', gx + 18, gy + 26);
    ctx.fillStyle = '#0a0a0a';
    ctx.font = `500 13px ${monoFont}`;
    ctx.fillText(curveStr, gx + 18, gy + 47);

    const padX = 34;
    const padTop = 78;
    const padBot = 24;
    const pw = gw - padX * 2;
    const ph = gh - padTop - padBot;
    const mx = (u) => gx + padX + u * pw;
    const my = (v) => gy + padTop + (1 - v) * ph;

    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(10,10,10,0.18)';
    ctx.beginPath(); ctx.moveTo(mx(0), my(1)); ctx.lineTo(mx(1), my(1)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(10,10,10,0.10)';
    ctx.beginPath(); ctx.moveTo(mx(0), my(0)); ctx.lineTo(mx(1), my(1)); ctx.stroke();

    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mx(0), my(0));
    ctx.bezierCurveTo(mx(x1), my(y1), mx(x2), my(y2), mx(1), my(1));
    ctx.stroke();

    ctx.strokeStyle = 'rgba(10,10,10,0.09)';
    ctx.beginPath(); ctx.moveTo(72, 354); ctx.lineTo(W - 72, 354); ctx.stroke();

    ctx.fillStyle = '#0a0a0a';
    ctx.font = `600 13px ${sansFont}`;
    ctx.fillText(isZh ? '核心招牌原语' : 'SIGNATURE PRIMITIVES', 72, 392);

    const zhPrims = isZh && Array.isArray(brand.primitives_zh) && brand.primitives_zh.length
      ? brand.primitives_zh.slice(0, 3).map((s) => s.split('：')[0])
      : (brand.primitives || []).slice(0, 3).map((p) => `${p.title} (${p.id})`);

    zhPrims.forEach((label, idx) => {
      const y = 432 + idx * 44;
      ctx.fillStyle = '#8c8c96';
      ctx.font = `500 14px ${monoFont}`;
      ctx.fillText(`0${idx + 1}`, 72, y);
      ctx.fillStyle = '#0a0a0a';
      ctx.font = `600 16px ${sansFont}`;
      const lines = wrapCanvasText(ctx, label, 470, 1);
      ctx.fillText(lines[0] || label, 106, y);
    });

    ctx.fillStyle = '#b91c1c';
    ctx.font = `600 13px ${sansFont}`;
    ctx.fillText(isZh ? '明确不做动效 (DO NOT ANIMATE)' : 'DO NOT ANIMATE', 628, 392);

    ctx.fillStyle = '#52525b';
    ctx.font = `400 14.5px ${sansFont}`;
    const dontItems = isZh && Array.isArray(brand.do_not_zh) && brand.do_not_zh.length
      ? brand.do_not_zh.slice(0, 3)
      : (brand.doNotAnimate || []).slice(0, 3).map((d) => d.replace(/\*\*/g, ''));

    dontItems.forEach((d, idx) => {
      const clean = d.split('—')[0].trim();
      const lines = wrapCanvasText(ctx, `—  ${clean}`, 488, 1);
      ctx.fillText(lines[0] || clean, 628, 432 + idx * 44);
    });

    ctx.strokeStyle = 'rgba(10,10,10,0.09)';
    ctx.beginPath(); ctx.moveTo(72, 578); ctx.lineTo(W - 72, 578); ctx.stroke();

    ctx.fillStyle = '#0a0a0a';
    ctx.font = `500 14px ${sansFont}`;
    ctx.fillText(
      isZh ? 'DESIGN.md 决定长什么样。MOTION.md 决定交互手感。' : 'DESIGN.md defines how it looks. MOTION.md defines how it feels.',
      72,
      612,
    );

    ctx.fillStyle = '#71717a';
    ctx.font = `500 13px ${monoFont}`;
    ctx.textAlign = 'right';
    ctx.fillText('github.com/Wangjian-damon/awesome-motion-md', W - 72, 612);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `${brand.id}-motion-md-${isZh ? 'zh' : 'en'}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();

    pushToast(isZh ? `已导出 ${brand.name} PNG 标本图` : `Exported ${brand.name} specimen PNG`);
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = state.lang === 'zh'
      ? 'MOTION.md — 15 个知名网站与 App 交互物理手感库'
      : 'MOTION.md — Motion Physics from 15 Iconic Websites, Brands & Apps';
    $('#langToggle').textContent = state.lang === 'zh' ? 'EN' : '中文';

    for (const el of $$('[data-i18n]')) {
      const key = el.getAttribute('data-i18n');
      if (!key) continue;
      const val = t(key);
      if (val.includes('<span>')) el.innerHTML = val;
      else el.textContent = val;
    }
    for (const el of $$('[data-i18n-html]')) {
      const key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    }

    const searchEl = $('#brandSearch');
    if (searchEl) searchEl.placeholder = t('search_placeholder');
  }

  function syncUrl() {
    const url = new URL(location.href);
    url.searchParams.set('brand', state.activeBrandId);
    url.searchParams.set('lang', state.lang);
    history.replaceState(null, '', url.toString());
  }

  function applyBrandMotionVars(brand) {
    const mult = state.slowMo ? 4 : 1;
    const root = document.documentElement;
    const ms = brand.tempo_ms;
    const exitMs = Math.max(80, Math.round(ms.enter * 0.75));

    root.style.setProperty('--feel-press', `${Math.round(ms.press * mult)}ms`);
    root.style.setProperty('--feel-micro', `${Math.round(ms.micro * mult)}ms`);
    root.style.setProperty('--feel-enter', `${Math.round(ms.enter * mult)}ms`);
    root.style.setProperty('--feel-panel', `${Math.round(ms.panel * mult)}ms`);
    root.style.setProperty('--feel-exit', `${Math.round(exitMs * mult)}ms`);
    root.style.setProperty('--feel-ease-enter', brand.easing.enter);
    root.style.setProperty('--feel-ease-move', brand.easing.move);
    root.style.setProperty('--feel-ease-exit', brand.easing.exit);
    root.style.setProperty('--feel-ease-press', brand.easing.press);
    root.style.setProperty('--feel-scale-press', String(brand.scale.press));
    root.style.setProperty('--feel-scale-popover', String(brand.scale.popover_enter));
    root.style.setProperty('--feel-accent', brand.accent_hint || '#0a0a0a');
  }

  function renderDirectory() {
    const list = $('#brandList');
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = CATALOG.brands.filter((b) => {
      if (state.groupFilter !== 'all' && b.group !== state.groupFilter) return false;
      if (!q) return true;
      const hay = [
        b.id,
        b.name,
        b.category,
        b.group,
        b.tagline,
        b.tagline_zh,
        b.personality,
        ...(b.budget?.specs || []),
        ...(b.platforms || []),
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      list.innerHTML = `<div class="empty-rail">${escHtml(t('empty_rail'))}</div>`;
      return;
    }

    list.innerHTML = filtered
      .map((b) => {
        const active = b.id === state.activeBrandId;
        return `
          <div class="brand-row${active ? ' is-active' : ''}" data-brand-row="${escHtml(b.id)}">
            <button
              type="button"
              class="brand-select-btn"
              role="option"
              aria-selected="${active ? 'true' : 'false'}"
              data-select-brand="${escHtml(b.id)}"
            >
              <span class="br-left">
                <span class="br-dot" style="background:${escHtml(b.accent_hint)}" aria-hidden="true"></span>
                <span class="br-text">
                  <span class="br-name truncate">${escHtml(b.name)}</span>
                  <span class="br-sub truncate">${escHtml(b.category)}</span>
                </span>
              </span>
              <span class="br-tempo">${escHtml(b.tempo.max)}</span>
            </button>
            <button
              type="button"
              class="br-quick-copy"
              data-row-copy="${escHtml(b.id)}"
              aria-label="Copy ${escHtml(b.name)} AI prompt"
            >${escHtml(t('row_copy'))}</button>
          </div>
        `;
      })
      .join('');
  }

  function renderContrastLinks() {
    $('#contrastLinks').innerHTML = CONTRAST_POLES.map((p) => `
      <button type="button" class="contrast-btn" data-contrast-brand="${escHtml(p.id)}">
        <strong>${escHtml(state.lang === 'zh' ? p.zhName : p.enName)}</strong>
        <span>${escHtml(state.lang === 'zh' ? p.zhDesc : p.enDesc)}</span>
      </button>
    `).join('');
  }

  function renderSpecimenHeaderAndTelemetry(brand) {
    const mult = state.slowMo ? 4 : 1;
    $('#specDot').style.background = brand.accent_hint || '#0a0a0a';
    $('#specName').textContent = brand.name;
    $('#specCategory').textContent = brand.category;
    $('#specTagline').textContent = state.lang === 'zh' ? brand.tagline_zh : brand.tagline;

    const designLink = $('#pairDesignLink');
    if (brand.pairs_with_design_md) {
      designLink.href = brand.pairs_with_design_md;
      designLink.style.display = 'inline-flex';
    } else {
      designLink.style.display = 'none';
    }

    const curveFormula = getCurveForDisplay(brand);
    $('#specCurveCode').textContent = curveFormula;
    $('#specCurveSvg').innerHTML = buildCurveSvgMarkup(curveFormula, brand.accent_hint || '#0a0a0a');

    const metrics = [
      `press ${Math.round(brand.tempo_ms.press * mult)}ms`,
      `enter ${Math.round(brand.tempo_ms.enter * mult)}ms`,
      `max ${brand.tempo.max}`,
    ];
    $('#telemetryMetrics').textContent = metrics.join(' · ');

    const mech = brand.mechanics || {};
    const fmtMech = (axis) => {
      const val = mech[axis] || '';
      if (state.lang === 'zh') return MECH_LABELS_ZH[axis]?.[val] || val;
      return val;
    };
    const dnaItems = state.lang === 'zh'
      ? [
          `弹窗: ${fmtMech('popover')}`,
          `错态: ${fmtMech('error')}`,
          `通知: ${fmtMech('toast')}`,
          `按钮: ${fmtMech('state_button')}`,
        ]
      : [
          `popover: ${fmtMech('popover')}`,
          `error: ${fmtMech('error')}`,
          `toast: ${fmtMech('toast')}`,
          `btn: ${fmtMech('state_button')}`,
        ];
    $('#mechanicsReadout').innerHTML = dnaItems.map((x) => `<span>${escHtml(x)}</span>`).join('');

    const statusEl = $('#stageStatusLabel');
    statusEl.classList.toggle('is-raw', state.rawMode);
    statusEl.textContent = state.rawMode
      ? t('stage_raw')
      : (state.slowMo ? `${t('stage_active')} · 0.25×` : t('stage_active'));

    const effectiveSurface = state.surface || brand.surface_polarity || 'dark';
    const stage = $('#previewStage');
    stage.setAttribute('data-surface', effectiveSurface);
    stage.setAttribute('data-raw', state.rawMode ? 'true' : 'false');
    stage.setAttribute('data-brand', brand.id);
    stage.setAttribute('data-press', mech.press || 'flat-detent');
    stage.setAttribute('data-popover', mech.popover || 'snap-sharp');
    stage.setAttribute('data-state-btn', mech.state_button || 'crisp-swap');
    stage.setAttribute('data-error', mech.error || 'border-flash');
    stage.setAttribute('data-toast', mech.toast || 'compact-bottom');
    stage.setAttribute('data-accordion', mech.accordion || 'crisp-snap');

    const surfaceBtn = $('#surfaceModeBtn');
    const surfaceLabel = $('#surfaceModeLabel');
    surfaceBtn.setAttribute('aria-pressed', effectiveSurface === 'dark' ? 'true' : 'false');
    surfaceLabel.textContent = effectiveSurface === 'dark' ? t('toggle_dark') : t('toggle_light');
  }

  function renderDocs(brand) {
    $('#inspPromptCode').textContent = state.lang === 'zh' ? brand.instantPromptZh : brand.instantPromptEn;
    $('#rawMetaInfo').textContent = `${brand.relPath} · ${brand.lineCount} lines`;
    $('#rawMdCode').textContent = brand.raw;
    $('#inspCliAdd').textContent = `npx github:Wangjian-damon/awesome-motion-md add ${brand.id}`;

    const isZh = state.lang === 'zh';
    if (isZh && Array.isArray(brand.primitives_zh) && brand.primitives_zh.length) {
      $('#digestPrimitives').innerHTML = brand.primitives_zh
        .map((line) => {
          const [head, body] = String(line).split('：');
          return `
            <div class="digest-item">
              <strong>${escHtml(head)}</strong>
              ${body ? `<p>${escHtml(body)}</p>` : ''}
            </div>
          `;
        })
        .join('');
    } else {
      $('#digestPrimitives').innerHTML = (brand.primitives || [])
        .map((p) => `
          <div class="digest-item">
            <strong>${escHtml(p.title)}</strong>
            <code>${escHtml(p.id)}</code>
            <p>${escHtml(p.details[0] || '')}</p>
          </div>
        `)
        .join('');
    }

    const dontSource = isZh && Array.isArray(brand.do_not_zh) && brand.do_not_zh.length
      ? brand.do_not_zh
      : (brand.doNotAnimate || []);
    $('#digestDontList').innerHTML = dontSource
      .map((item) => `<li>${escHtml(item.replace(/\*\*/g, ''))}</li>`)
      .join('');

    $('#digestBasis').textContent = brand.analysis_basis;
    $('#digestGapsList').innerHTML = (brand.knownGaps || [])
      .map((g) => `<li>${escHtml(g)}</li>`)
      .join('');
  }

  /* ========================================================================
     15-Brand Signature Interactive Playgrounds
     ======================================================================== */

  function clearSignatureTimers() {
    if (state.streamTimer) {
      clearInterval(state.streamTimer);
      state.streamTimer = null;
    }
    if (state.figmaTipTimer) {
      clearTimeout(state.figmaTipTimer);
      state.figmaTipTimer = null;
    }
    if (state.figmaCoolTimer) {
      clearTimeout(state.figmaCoolTimer);
      state.figmaCoolTimer = null;
    }
  }

  function renderNumberFlow(el, valStr, prevStr) {
    if (!el) return;
    const chars = String(valStr).split('');
    const prevChars = String(prevStr || '').split('');
    el.innerHTML = chars
      .map((ch, i) => (prevStr && prevChars[i] !== ch && /\d/.test(ch)
        ? `<span class="nf-digit-cell"><span class="nf-digit-val">${escHtml(ch)}</span></span>`
        : `<span>${escHtml(ch)}</span>`))
      .join('');
  }

  function renderSignatureModule(brand) {
    clearSignatureTimers();
    const box = $('#brandSignatureBox');
    const isZh = state.lang === 'zh';

    if (brand.id === 'duolingo') {
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Duolingo · 3D 实体按键 + 连击弹性反馈' : 'Duolingo · 3D Tactile Key + Spring Streak'}</span>
          <span class="sig-hint">${isZh ? '按住下沉 3px，连点体验弹性进度与过冲' : 'Press key for 3px sink; tap repeatedly for elastic progress'}</span>
        </div>
        <div class="duo-progress-track">
          <div id="duoProgressFill" class="duo-progress-fill" style="--duo-p:${state.duoStep}"></div>
        </div>
        <div class="duo-controls">
          <button id="duoCheckBtn" type="button" class="duo-key-btn">${isZh ? '检查答案 (+1)' : 'CHECK ANSWER (+1)'}</button>
          <span id="duoStreakBadge" class="duo-streak-badge"><span id="duoStreakVal">${state.duoStreak}</span> ${isZh ? '连击' : 'streak'}</span>
        </div>
      `;
      $('#duoCheckBtn').addEventListener('click', () => {
        state.duoStreak += 1;
        state.duoStep = state.duoStep >= 0.98 ? 0.25 : Math.min(1, +(state.duoStep + 0.18).toFixed(2));
        $('#duoStreakVal').textContent = String(state.duoStreak);
        $('#duoProgressFill').style.setProperty('--duo-p', String(state.duoStep));
        const badge = $('#duoStreakBadge');
        badge.classList.remove('is-pop');
        void badge.offsetWidth;
        if (!state.rawMode) badge.classList.add('is-pop');
      });
      return;
    }

    if (brand.id === 'linear' || brand.id === 'raycast') {
      const items = brand.id === 'raycast'
        ? (isZh
            ? [
                { label: '剪贴板历史 · 搜索最近复制', kbd: '⌘⇧V' },
                { label: '窗口分屏 · 左半屏停靠', kbd: '⌃⌥←' },
                { label: '快速切换深浅外观', kbd: '⌘K' },
                { label: '脚本命令 · 清理缓存', kbd: '⏎' },
              ]
            : [
                { label: 'Clipboard History · Search recent', kbd: '⌘⇧V' },
                { label: 'Window Management · Left Half', kbd: '⌃⌥←' },
                { label: 'Toggle System Appearance', kbd: '⌘K' },
                { label: 'Script Command · Flush DNS', kbd: '⏎' },
              ])
        : (isZh
            ? [
                { label: '新建任务并立即定位', kbd: 'C' },
                { label: '切换状态：进行中 → 已完成', kbd: 'S' },
                { label: '分配给我本人', kbd: 'I' },
                { label: '复制 Git 分支名', kbd: '⇧⌘C' },
              ]
            : [
                { label: 'Create new issue in triage', kbd: 'C' },
                { label: 'Change status: In Progress → Done', kbd: 'S' },
                { label: 'Assign issue to me', kbd: 'I' },
                { label: 'Copy git branch name', kbd: '⇧⌘C' },
              ]);
      state.cmdkIdx = 0;
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${escHtml(brand.name)} · ${isZh ? '0ms 键盘命令流（16vh 锚定不上下跳）' : '0ms Keyboard Command HUD'}</span>
          <span class="sig-hint">${isZh ? '前缀过滤 + ↑↓ 键瞬时切换' : 'Prefix filter + instant ↑↓ focus'}</span>
        </div>
        <input id="sigCmdkInput" class="cmdk-input" type="text" placeholder="${isZh ? '输入关键词过滤…' : 'Type to filter commands…'}" aria-label="Command palette filter" />
        <div id="sigCmdkList" class="cmdk-list" role="listbox" aria-label="Filtered commands"></div>
      `;
      const input = $('#sigCmdkInput');
      const list = $('#sigCmdkList');
      let filtered = items;
      const drawList = () => {
        if (!filtered.length) {
          list.innerHTML = `<div class="sig-hint">${isZh ? '无匹配项' : 'No matches'}</div>`;
          return;
        }
        if (state.cmdkIdx >= filtered.length) state.cmdkIdx = 0;
        list.innerHTML = filtered
          .map((it, idx) => `
            <button type="button" class="cmdk-item${idx === state.cmdkIdx ? ' is-selected' : ''}" role="option" aria-selected="${idx === state.cmdkIdx ? 'true' : 'false'}" data-cmdk-idx="${idx}">
              <span class="min-w-0 truncate">${escHtml(it.label)}</span>
              <span class="cmdk-kbd">${escHtml(it.kbd)}</span>
            </button>
          `)
          .join('');
      };
      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        filtered = !q
          ? items
          : [
              ...items.filter((i) => i.label.toLowerCase().startsWith(q)),
              ...items.filter((i) => !i.label.toLowerCase().startsWith(q) && i.label.toLowerCase().includes(q)),
            ];
        state.cmdkIdx = 0;
        drawList();
      });
      input.addEventListener('keydown', (e) => {
        if (!filtered.length) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); state.cmdkIdx = (state.cmdkIdx + 1) % filtered.length; drawList(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); state.cmdkIdx = (state.cmdkIdx - 1 + filtered.length) % filtered.length; drawList(); }
        else if (e.key === 'Enter') { e.preventDefault(); pushToast(filtered[state.cmdkIdx].label); }
      });
      list.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cmdk-idx]');
        if (!btn) return;
        state.cmdkIdx = Number(btn.getAttribute('data-cmdk-idx'));
        drawList();
        pushToast(filtered[state.cmdkIdx].label);
      });
      drawList();
      return;
    }

    if (brand.id === 'figma') {
      const tools = isZh
        ? [
            { id: 'V', name: '移动 Move', kbd: 'V' },
            { id: 'F', name: '画框 Frame', kbd: 'F' },
            { id: 'R', name: '矩形 Rect', kbd: 'R' },
            { id: 'P', name: '钢笔 Pen', kbd: 'P' },
            { id: 'T', name: '文本 Text', kbd: 'T' },
            { id: 'C', name: '评论 Comment', kbd: 'C' },
          ]
        : [
            { id: 'V', name: 'Move', kbd: 'V' },
            { id: 'F', name: 'Frame', kbd: 'F' },
            { id: 'R', name: 'Rectangle', kbd: 'R' },
            { id: 'P', name: 'Pen', kbd: 'P' },
            { id: 'T', name: 'Text', kbd: 'T' },
            { id: 'C', name: 'Comment', kbd: 'C' },
          ];
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Figma · 0ms 工具秒切 + 400ms→0ms 热身提示组' : 'Figma · 0ms Tool Switch + 400ms→0ms Warm-Up Tooltip Group'}</span>
          <span id="figmaWarmStatus" class="sig-hint">${isZh ? '当前：冷启动（首悬停 400ms 后显示，相邻工具 0ms 切换）' : 'State: Cold (400ms first hover delay → 0ms across siblings)'}</span>
        </div>
        <div class="figma-dock-stage">
          <div id="figmaTip" class="figma-tip" role="tooltip" aria-hidden="true"></div>
          <div id="figmaDock" class="figma-dock" role="toolbar" aria-label="Canvas tools">
            ${tools.map((tl, idx) => `<button type="button" class="figma-tool${idx === state.figmaTool ? ' is-active' : ''}" data-fig-tool="${idx}" aria-pressed="${idx === state.figmaTool ? 'true' : 'false'}" aria-label="${escHtml(tl.name)} (${escHtml(tl.kbd)})">${escHtml(tl.id)}</button>`).join('')}
          </div>
          <span class="sig-hint" style="font-variant-numeric:tabular-nums">${isZh ? '悬停或 Tab 划过感受热身切换' : 'Hover or Tab across tools'}</span>
        </div>
      `;
      const dock = $('#figmaDock');
      const tip = $('#figmaTip');
      const warmStatus = $('#figmaWarmStatus');
      state.figmaWarm = false;

      const positionTip = (btn, idx) => {
        const tl = tools[idx];
        const stageRect = dock.parentElement.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();
        const x = Math.max(0, Math.round(btnRect.left - stageRect.left + btnRect.width / 2 - 32));
        tip.textContent = `${tl.name} (${tl.kbd})`;
        tip.style.setProperty('--tip-x', `${x}px`);
        tip.classList.add('is-visible');
        tip.setAttribute('aria-hidden', 'false');
      };

      const showTip = (btn, idx) => {
        clearTimeout(state.figmaCoolTimer);
        clearTimeout(state.figmaTipTimer);
        if (state.figmaWarm || state.rawMode) {
          positionTip(btn, idx);
          warmStatus.textContent = isZh ? '热身窗口生效中：0ms 瞬切提示' : 'Warmed up: 0ms sibling swap';
          return;
        }
        const delay = state.slowMo ? 800 : 400;
        warmStatus.textContent = isZh ? `等待冷启动延迟 (${delay}ms)…` : `Cold delay (${delay}ms)…`;
        state.figmaTipTimer = setTimeout(() => {
          state.figmaWarm = true;
          positionTip(btn, idx);
          warmStatus.textContent = isZh ? '已热身：300ms 内划过其余工具 0ms 瞬切' : 'Warmed up: 0ms switch within 300ms window';
        }, delay);
      };

      const hideTipWithCooldown = () => {
        clearTimeout(state.figmaTipTimer);
        tip.classList.remove('is-visible');
        tip.setAttribute('aria-hidden', 'true');
        state.figmaCoolTimer = setTimeout(() => {
          state.figmaWarm = false;
          warmStatus.textContent = isZh ? '当前：冷启动（首悬停 400ms 后显示，相邻工具 0ms 切换）' : 'State: Cold (400ms first hover delay → 0ms across siblings)';
        }, 300);
      };

      dock.addEventListener('pointerover', (e) => {
        const btn = e.target.closest('[data-fig-tool]');
        if (!btn) return;
        showTip(btn, Number(btn.getAttribute('data-fig-tool')));
      });
      dock.addEventListener('focusin', (e) => {
        const btn = e.target.closest('[data-fig-tool]');
        if (!btn) return;
        showTip(btn, Number(btn.getAttribute('data-fig-tool')));
      });
      dock.addEventListener('pointerleave', hideTipWithCooldown);
      dock.addEventListener('focusout', (e) => {
        if (!dock.contains(e.relatedTarget)) hideTipWithCooldown();
      });
      dock.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-fig-tool]');
        if (!btn) return;
        state.figmaTool = Number(btn.getAttribute('data-fig-tool'));
        for (const b of dock.querySelectorAll('[data-fig-tool]')) {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        }
        pushToast(isZh ? `0ms 切换工具：${tools[state.figmaTool].name}` : `0ms Tool Switch: ${tools[state.figmaTool].name}`);
      });
      return;
    }

    if (brand.id === 'stripe') {
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Stripe · 等宽数字连续滚动 (number-flow)' : 'Stripe · Tabular Number Flow'}</span>
          <span class="sig-hint">${isZh ? '仅变化位垂直滚动，列宽纹丝不动' : 'Only changed digits roll; column stays locked'}</span>
        </div>
        <div class="billing-bar">
          <div class="seg-group" role="group" aria-label="Pricing tier">
            <button type="button" class="seg-btn${!state.billingAnnual ? ' is-active' : ''}" data-bill="monthly">${isZh ? '按月' : 'Monthly'}</button>
            <button type="button" class="seg-btn${state.billingAnnual ? ' is-active' : ''}" data-bill="annual">${isZh ? '按年 -20%' : 'Annual -20%'}</button>
          </div>
          <div class="price-readout">
            <span id="stripePriceVal" class="num-flow" aria-live="polite"></span>
            <span class="price-unit">${isZh ? '/ 月' : '/ mo'}</span>
          </div>
        </div>
      `;
      let prevStr = '';
      const getVal = () => (state.billingAnnual ? '$39.00' : '$49.00');
      renderNumberFlow($('#stripePriceVal'), getVal(), prevStr);
      prevStr = getVal();
      box.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-bill]');
        if (!btn) return;
        const nextAnnual = btn.getAttribute('data-bill') === 'annual';
        if (nextAnnual === state.billingAnnual) return;
        state.billingAnnual = nextAnnual;
        for (const b of box.querySelectorAll('[data-bill]')) b.classList.toggle('is-active', b === btn);
        const nextStr = getVal();
        renderNumberFlow($('#stripePriceVal'), nextStr, prevStr);
        prevStr = nextStr;
      });
      return;
    }

    if (brand.id === 'shopify') {
      const colors = isZh ? ['松石黑', '鼠尾草绿'] : ['Obsidian', 'Sage'];
      const sizes = ['M', 'L', 'XL'];
      const unitPrices = [49, 54];
      const getSubtotal = () => `$${(unitPrices[state.shopColor] * state.shopQty).toFixed(2)}`;
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Shopify · SKU 秒切 + 侧滑购物车抽屉 (translate3d)' : 'Shopify · SKU Snaps + Slide-Over Cart Drawer'}</span>
          <span class="sig-hint">${isZh ? '点加入购物车呼出抽屉，改数量看等宽小计滚动' : 'Switch SKU, open Cart Drawer & roll tabular subtotal'}</span>
        </div>
        <div class="shop-card">
          <div class="shop-variants">
            <div class="shop-chip-row" role="group" aria-label="Color variant">
              ${colors.map((c, idx) => `<button type="button" class="shop-chip${idx === state.shopColor ? ' is-active' : ''}" data-shop-color="${idx}">${escHtml(c)}</button>`).join('')}
              ${sizes.map((s, idx) => `<button type="button" class="shop-chip${idx === state.shopSize ? ' is-active' : ''}" data-shop-size="${idx}">${escHtml(s)}</button>`).join('')}
            </div>
            <span class="sig-hint" style="font-variant-numeric:tabular-nums">${isZh ? `单价 $${unitPrices[state.shopColor]}.00 · 0ms 不阻断结账` : `Unit $${unitPrices[state.shopColor]}.00 · Checkout never blocked`}</span>
          </div>
          <button id="shopOpenDrawerBtn" type="button" class="stage-btn">${isZh ? `加入购物车 (${state.shopQty})` : `Add & View Cart (${state.shopQty})`}</button>
        </div>
        <div id="shopDrawerOverlay" class="shop-drawer-overlay" inert>
          <div class="shop-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
            <div>
              <div class="shop-drawer-head">
                <strong style="font-size:13.5px">${isZh ? '购物车抽屉' : 'Cart Drawer'}</strong>
                <button id="shopDrawerCloseBtn" type="button" class="toast-close" aria-label="${isZh ? '关闭购物车' : 'Close cart'}">×</button>
              </div>
              <div class="shop-qty-row">
                <div class="min-w-0">
                  <div class="truncate" style="font-size:13px;font-weight:600">${isZh ? '机能连帽卫衣' : 'Heavyweight Hoodie'}</div>
                  <div id="shopSkuSummary" class="sig-hint">${escHtml(colors[state.shopColor])} · ${escHtml(sizes[state.shopSize])}</div>
                </div>
                <div class="shop-stepper">
                  <button id="shopDecBtn" type="button" class="shop-step-btn" aria-label="${isZh ? '减少数量' : 'Decrease quantity'}">−</button>
                  <span id="shopQtyVal" class="shop-step-val">${state.shopQty}</span>
                  <button id="shopIncBtn" type="button" class="shop-step-btn" aria-label="${isZh ? '增加数量' : 'Increase quantity'}">+</button>
                </div>
              </div>
            </div>
            <div class="shop-drawer-foot">
              <span id="shopSubtotalVal" class="num-flow" style="font-size:20px" aria-live="polite"></span>
              <button id="shopCheckoutBtn" type="button" class="stage-btn" style="background:#95bf47;border-color:#95bf47;color:#111827;font-weight:700">${isZh ? '去结算' : 'Checkout'}</button>
            </div>
          </div>
        </div>
      `;
      let prevSub = getSubtotal();
      const overlay = $('#shopDrawerOverlay');
      const openBtn = $('#shopOpenDrawerBtn');
      renderNumberFlow($('#shopSubtotalVal'), prevSub, '');

      const updateShop = () => {
        $('#shopSkuSummary').textContent = `${colors[state.shopColor]} · ${sizes[state.shopSize]}`;
        $('#shopQtyVal').textContent = String(state.shopQty);
        openBtn.textContent = isZh ? `加入购物车 (${state.shopQty})` : `Add & View Cart (${state.shopQty})`;
        const nextSub = getSubtotal();
        renderNumberFlow($('#shopSubtotalVal'), nextSub, prevSub);
        prevSub = nextSub;
      };

      const setDrawerOpen = (open, restoreFocus = false) => {
        state.shopDrawerOpen = open;
        overlay.classList.toggle('is-open', open);
        if (open) {
          overlay.removeAttribute('inert');
          $('#shopDrawerCloseBtn').focus();
        } else {
          overlay.setAttribute('inert', '');
          if (restoreFocus) openBtn.focus();
        }
      };

      box.addEventListener('click', (e) => {
        const cBtn = e.target.closest('[data-shop-color]');
        if (cBtn) {
          state.shopColor = Number(cBtn.getAttribute('data-shop-color'));
          for (const b of box.querySelectorAll('[data-shop-color]')) b.classList.toggle('is-active', b === cBtn);
          updateShop();
          return;
        }
        const sBtn = e.target.closest('[data-shop-size]');
        if (sBtn) {
          state.shopSize = Number(sBtn.getAttribute('data-shop-size'));
          for (const b of box.querySelectorAll('[data-shop-size]')) b.classList.toggle('is-active', b === sBtn);
          updateShop();
        }
      });

      openBtn.addEventListener('click', () => setDrawerOpen(true));
      $('#shopDrawerCloseBtn').addEventListener('click', () => setDrawerOpen(false, true));
      overlay.addEventListener('click', (e) => { if (e.target === overlay) setDrawerOpen(false, true); });
      $('#shopDecBtn').addEventListener('click', () => { state.shopQty = Math.max(1, state.shopQty - 1); updateShop(); });
      $('#shopIncBtn').addEventListener('click', () => { state.shopQty = Math.min(9, state.shopQty + 1); updateShop(); });
      $('#shopCheckoutBtn').addEventListener('click', () => {
        setDrawerOpen(false, true);
        pushToast(isZh ? `已带入 ${state.shopQty} 件商品进入结账` : `Proceeding to checkout (${state.shopQty} items)`);
      });
      return;
    }

    if (brand.id === 'apple') {
      const tiles = [
        ['Liquid Glass', 'blur 18px', 'is-ios-tile ios-sky'],
        ['Rubber c=0.55', 'hyperbola', 'is-ios-tile ios-coral'],
        ['Spring 0.78', 'interruptible', 'is-ios-tile ios-emerald'],
        ['Snap Sheet', 'velocity', 'is-ios-tile ios-indigo'],
        ['Material Freeze', 'reduced-motion', 'is-ios-tile ios-amber'],
      ];
      const pillStates = isZh
        ? ['Liquid Glass · 点我或拖底轨', '正在同步 iCloud · 72%', '✓ 玻璃材质折射中']
        : ['Liquid Glass · Drag rail behind', 'Syncing iCloud · 72%', '✓ Refracting live'];

      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Apple · Liquid Glass 毛玻璃折射 + 双曲阻尼 (c = 0.55)' : 'Apple · Liquid Glass Refraction + Rubber-Band (c = 0.55)'}</span>
          <span class="sig-hint">${isZh ? '左右拖拽彩色卡片看毛玻璃实时折射，点击悬浮玻璃切换状态' : 'Drag chromatic tiles behind frosted glass; click pill to morph'}</span>
        </div>
        <div class="rubber-stage-wrap">
          <div id="rubberViewport" class="rubber-viewport" aria-label="Draggable rubber-band rail">
            <div id="rubberTrack" class="rubber-track">
              ${tiles.map(([a, b, cls]) => `<div class="rubber-tile ${cls}"><strong>${escHtml(a)}</strong><span>${escHtml(b)}</span></div>`).join('')}
            </div>
          </div>
          <button id="appleGlassPill" type="button" class="liquid-glass-pill">
            <span class="dyn-pill-dot" aria-hidden="true"></span>
            <span id="applePillLabel">${escHtml(pillStates[state.applePillIdx % pillStates.length])}</span>
          </button>
        </div>
      `;
      const vp = $('#rubberViewport');
      const track = $('#rubberTrack');
      const RUBBER_C = 0.55;
      const rubberBand = (x, dim) => (dim <= 0 || x === 0 ? 0 : (x < 0 ? -1 : 1) * ((Math.abs(x) * RUBBER_C * dim) / (dim + RUBBER_C * Math.abs(x))));
      let pos = 0; let startX = 0; let startPos = 0; let dragging = false;
      const getBounds = () => ({ min: Math.min(0, vp.clientWidth - 20 - track.scrollWidth), max: 0, dim: Math.max(180, vp.clientWidth) });
      const setX = (px) => track.style.setProperty('--rb-x', `${px.toFixed(1)}px`);

      vp.addEventListener('pointerdown', (e) => {
        dragging = true; startX = e.clientX; startPos = pos;
        track.classList.add('is-dragging');
        if (vp.setPointerCapture) vp.setPointerCapture(e.pointerId);
      });
      vp.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const { min, max, dim } = getBounds();
        const raw = startPos + (e.clientX - startX);
        let mapped = raw;
        if (state.rawMode) mapped = Math.max(min, Math.min(max, raw));
        else if (raw < min) mapped = min - rubberBand(min - raw, dim);
        else if (raw > max) mapped = max + rubberBand(raw - max, dim);
        setX(mapped);
      });
      const finishDrag = (cancelled) => {
        if (!dragging) return;
        dragging = false;
        track.classList.remove('is-dragging');
        const { min, max } = getBounds();
        pos = Math.max(min, Math.min(max, cancelled ? startPos : pos));
        setX(pos);
      };
      vp.addEventListener('pointerup', (e) => {
        const { min, max } = getBounds();
        pos = Math.max(min, Math.min(max, startPos + (e.clientX - startX)));
        finishDrag(false);
      });
      vp.addEventListener('pointercancel', () => finishDrag(true));

      const glassBtn = $('#appleGlassPill');
      glassBtn.addEventListener('pointermove', (e) => {
        if (state.rawMode) return;
        const rect = glassBtn.getBoundingClientRect();
        glassBtn.style.setProperty('--gx', `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
        glassBtn.style.setProperty('--gy', `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
      });
      glassBtn.addEventListener('click', () => {
        state.applePillIdx = (state.applePillIdx + 1) % pillStates.length;
        $('#applePillLabel').textContent = pillStates[state.applePillIdx];
        if (!state.rawMode) {
          glassBtn.classList.add('is-pulsing');
          setTimeout(() => glassBtn.classList.remove('is-pulsing'), state.slowMo ? 420 : 180);
        }
      });
      return;
    }

    if (brand.id === 'wechat') {
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? '微信 WeChat · 1:1 左滑操作行 + 安全区底部 ActionSheet' : 'WeChat · 1:1 Swipe Action Row + Bottom ActionSheet'}</span>
          <span class="sig-hint">${isZh ? '左滑会话条露出操作，或点击按钮呼出底部半屏菜单' : 'Drag chat row left or open safe-area bottom sheet'}</span>
        </div>
        <div class="wx-swipe-wrap">
          <div class="wx-actions">
            <button id="wxPinBtn" type="button" class="wx-act-btn is-pin">${isZh ? '置顶' : 'Pin'}</button>
            <button id="wxDelBtn" type="button" class="wx-act-btn is-del">${isZh ? '删除' : 'Delete'}</button>
          </div>
          <div id="wxChatRow" class="wx-chat-row" style="--wx-x:${state.wxSwiped ? '-136px' : '0px'}">
            <div style="display:flex;align-items:center;gap:10px;min-width:0">
              <span class="wx-badge" aria-hidden="true">微</span>
              <div class="min-w-0">
                <strong class="wx-row-title truncate">${isZh ? '设计工程群 · 小程序 60fps 评审' : 'Design Engineering · 60fps Spec'}</strong>
                <span class="wx-row-sub truncate">${isZh ? '向右/向左跟手拖动此行，绝不每帧 setData' : 'Drag horizontally — 0 bridge setData during move'}</span>
              </div>
            </div>
            <span class="wx-row-time">22:18</span>
          </div>
        </div>
        <div class="apple-pill-row">
          <button id="wxSwipeToggleBtn" type="button" class="stage-btn">${isZh ? '切换左滑操作态' : 'Toggle Swipe Row'}</button>
          <button id="wxOpenSheetBtn" type="button" class="stage-btn">${isZh ? '打开底部 ActionSheet ↑' : 'Open ActionSheet ↑'}</button>
        </div>
        <div id="wxSheetOverlay" class="wx-stage-overlay" inert>
          <div class="wx-sheet" role="dialog" aria-modal="true" aria-label="WeChat ActionSheet">
            <button type="button" class="wx-sheet-item" data-wx-act="save">${isZh ? '保存动效规范到项目' : 'Save MOTION.md to Repo'}</button>
            <button type="button" class="wx-sheet-item" data-wx-act="share">${isZh ? '转发规范给协作者' : 'Forward to Team'}</button>
            <button id="wxSheetCancelBtn" type="button" class="wx-sheet-item is-cancel">${isZh ? '取消' : 'Cancel'}</button>
          </div>
        </div>
      `;
      const row = $('#wxChatRow');
      const overlay = $('#wxSheetOverlay');
      const openBtn = $('#wxOpenSheetBtn');
      let dragging = false; let startX = 0; let baseX = state.wxSwiped ? -136 : 0;

      const commitSwipe = (open) => {
        state.wxSwiped = open;
        baseX = open ? -136 : 0;
        row.classList.remove('is-dragging');
        row.style.setProperty('--wx-x', `${baseX}px`);
      };

      row.addEventListener('pointerdown', (e) => {
        dragging = true; startX = e.clientX; baseX = state.wxSwiped ? -136 : 0;
        row.classList.add('is-dragging');
        if (row.setPointerCapture) row.setPointerCapture(e.pointerId);
      });
      row.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const nx = Math.max(-136, Math.min(0, baseX + (e.clientX - startX)));
        row.style.setProperty('--wx-x', `${nx.toFixed(1)}px`);
      });
      row.addEventListener('pointerup', (e) => {
        if (!dragging) return;
        dragging = false;
        const nx = baseX + (e.clientX - startX);
        commitSwipe(nx < -64);
      });
      row.addEventListener('pointercancel', () => { dragging = false; commitSwipe(state.wxSwiped); });

      $('#wxSwipeToggleBtn').addEventListener('click', () => commitSwipe(!state.wxSwiped));
      $('#wxPinBtn').addEventListener('click', () => { commitSwipe(false); pushToast(isZh ? '微信 · 已置顶会话' : 'WeChat · Pinned conversation'); });
      $('#wxDelBtn').addEventListener('click', () => { commitSwipe(false); pushToast(isZh ? '微信 · 居中 HUD 确认移除（不抖动）' : 'WeChat · Centered HUD delete confirm'); });

      const setSheetOpen = (open, restoreFocus = false) => {
        state.wxSheetOpen = open;
        overlay.classList.toggle('is-open', open);
        if (open) {
          overlay.removeAttribute('inert');
          overlay.querySelector('.wx-sheet-item').focus();
        } else {
          overlay.setAttribute('inert', '');
          if (restoreFocus) openBtn.focus();
        }
      };

      openBtn.addEventListener('click', () => setSheetOpen(true));
      $('#wxSheetCancelBtn').addEventListener('click', () => setSheetOpen(false, true));
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) { setSheetOpen(false, true); return; }
        const act = e.target.closest('[data-wx-act]');
        if (act) {
          pushToast(act.textContent);
          setSheetOpen(false, true);
        }
      });
      return;
    }

    if (brand.id === 'airbnb') {
      const slides = isZh
        ? [
            { title: '京都岚山庭院loft', loc: '日本 · 京都', price: '¥1,340 / 晚', cls: 's1' },
            { title: '加州大瑟尔海景木屋', loc: '美国 · 加州', price: '¥1,780 / 晚', cls: 's2' },
            { title: '阿马尔菲悬崖露台房', loc: '意大利 · 海岸', price: '¥2,290 / 晚', cls: 's3' },
          ]
        : [
            { title: 'Arashiyama Garden Loft', loc: 'Kyoto, Japan', price: '$184 / night', cls: 's1' },
            { title: 'Big Sur Redwood Cabin', loc: 'California, US', price: '$240 / night', cls: 's2' },
            { title: 'Amalfi Cliffside Terrace', loc: 'Italy Coast', price: '$310 / night', cls: 's3' },
          ];
      const cur = slides[state.abnbIdx % slides.length];
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Airbnb · 房源摄影图集 + 收藏红心 + 毛玻璃浮层' : 'Airbnb · Photo Carousel + Wishlist Pop + Spring Glass'}</span>
          <span class="sig-hint">${isZh ? '点击切换实景卡片与心愿单（顶部「操作菜单」看毛玻璃透底）' : 'Cycle photos, toggle heart & open Actions for spring-glass'}</span>
        </div>
        <div class="abnb-card">
          <div class="abnb-media">
            <div id="abnbSlides" class="abnb-slides" style="--abnb-idx:${state.abnbIdx % slides.length}">
              ${slides.map((s) => `<div class="abnb-slide ${s.cls}"><strong>${escHtml(s.loc)}</strong></div>`).join('')}
            </div>
            <button id="abnbHeartBtn" type="button" class="abnb-heart${state.abnbSaved ? ' is-saved' : ''}" aria-pressed="${state.abnbSaved ? 'true' : 'false'}" aria-label="${isZh ? '收藏房源' : 'Save listing'}">${state.abnbSaved ? '♥' : '♡'}</button>
            <div class="abnb-nav-row">
              <button id="abnbPrevBtn" type="button" class="abnb-nav" aria-label="${isZh ? '上一张' : 'Previous photo'}">‹</button>
              <button id="abnbNextBtn" type="button" class="abnb-nav" aria-label="${isZh ? '下一张' : 'Next photo'}">›</button>
            </div>
          </div>
          <div class="abnb-meta">
            <strong id="abnbTitle" class="truncate" style="font-size:13.5px;color:var(--st-fg)">${escHtml(cur.title)}</strong>
            <span id="abnbLoc" class="sig-hint">${escHtml(cur.loc)}</span>
            <span id="abnbPrice" class="abnb-price">${escHtml(cur.price)}</span>
          </div>
        </div>
      `;
      const syncSlide = () => {
        const s = slides[state.abnbIdx];
        $('#abnbSlides').style.setProperty('--abnb-idx', String(state.abnbIdx));
        $('#abnbTitle').textContent = s.title;
        $('#abnbLoc').textContent = s.loc;
        $('#abnbPrice').textContent = s.price;
      };
      $('#abnbPrevBtn').addEventListener('click', () => { state.abnbIdx = (state.abnbIdx - 1 + slides.length) % slides.length; syncSlide(); });
      $('#abnbNextBtn').addEventListener('click', () => { state.abnbIdx = (state.abnbIdx + 1) % slides.length; syncSlide(); });
      $('#abnbHeartBtn').addEventListener('click', (e) => {
        const btn = e.currentTarget;
        state.abnbSaved = !state.abnbSaved;
        btn.classList.toggle('is-saved', state.abnbSaved);
        btn.setAttribute('aria-pressed', state.abnbSaved ? 'true' : 'false');
        btn.textContent = state.abnbSaved ? '♥' : '♡';
        btn.classList.remove('is-pop');
        void btn.offsetWidth;
        if (!state.rawMode) btn.classList.add('is-pop');
      });
      return;
    }

    if (brand.id === 'family') {
      const steps = isZh
        ? [
            {
              title: '步骤 1 · 确认收款地址',
              body: 'Fluid Tray 首帧静默呈现自然高度（绝不从 0px 展开），内容紧致清晰。',
              rows: [],
            },
            {
              title: '步骤 2 · 核对燃料费与安全校验',
              body: '已自动完成地址信誉与风险摘要校验，多出两行明细时外层托盘沿 cubic-bezier(0.32, 0.72, 0, 1) 平滑增高，下方按钮全程零抖动。',
              rows: [
                ['目标地址信誉', '✓ 已验证安全'],
                ['预估网络费', '$0.14 USDC'],
                ['到账预计时间', '~2.1 sec'],
              ],
            },
            {
              title: '步骤 3 · ✓ 广播成功',
              body: '收起明细后平滑收缩回单行确认高度。',
              rows: [],
            },
          ]
        : [
            {
              title: 'Step 1 · Review Recipient',
              body: 'Fluid Tray renders at its natural first-frame height silently (zero 0px reveal), keeping controls steady.',
              rows: [],
            },
            {
              title: 'Step 2 · Verify Gas Fee & Safety Summary',
              body: 'Extra security rows smoothly expand the outer container via grid-template-rows (320ms cubic-bezier(0.32, 0.72, 0, 1)) without layout jank.',
              rows: [
                ['Address Reputation', '✓ Verified clean'],
                ['Estimated Gas Fee', '$0.14 USDC'],
                ['Settlement Estimate', '~2.1 sec'],
              ],
            },
            {
              title: 'Step 3 · ✓ Confirmed',
              body: 'Smoothly contracts back down to compact receipt height.',
              rows: [],
            },
          ];
      const activeIdx = state.familyStep % steps.length;
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Family · 真实流体高度多步托盘 (grid-template-rows)' : 'Family · Real Fluid-Height Step Tray'}</span>
          <span class="sig-hint">${isZh ? '点下一步感受托盘高度丝滑长高与回缩' : 'Step between short & tall views to watch smooth height morph'}</span>
        </div>
        <div id="familyTrayShell" class="tray-shell">
          ${steps.map((st, idx) => `
            <div class="tray-step-grid${idx === activeIdx ? ' is-active' : ''}" data-tray-step="${idx}"${idx === activeIdx ? '' : ' inert'}>
              <div class="tray-step-inner">
                <div class="tray-content">
                  <strong>${escHtml(st.title)}</strong>
                  <span>${escHtml(st.body)}</span>
                  ${st.rows.length ? `<div class="tray-kv-list">${st.rows.map(([k, v]) => `<div class="tray-kv-row"><span>${escHtml(k)}</span><span>${escHtml(v)}</span></div>`).join('')}</div>` : ''}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="apple-pill-row">
          <button id="familyNextBtn" type="button" class="stage-btn">${isZh ? '下一步 →' : 'Next Step →'}</button>
          <span class="sig-hint" id="familyStepCounter" style="font-variant-numeric:tabular-nums">${activeIdx + 1} / ${steps.length}</span>
        </div>
      `;
      $('#familyNextBtn').addEventListener('click', () => {
        state.familyStep = (state.familyStep + 1) % steps.length;
        for (const panel of box.querySelectorAll('[data-tray-step]')) {
          const on = Number(panel.getAttribute('data-tray-step')) === state.familyStep;
          panel.classList.toggle('is-active', on);
          if (on) panel.removeAttribute('inert');
          else panel.setAttribute('inert', '');
        }
        $('#familyStepCounter').textContent = `${state.familyStep + 1} / ${steps.length}`;
      });
      return;
    }

    if (brand.id === 'xiaohongshu') {
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? '小红书 · 0ms 乐观点赞爆裂' : 'Xiaohongshu · 0ms Optimistic Heart Pop'}</span>
          <span class="sig-hint">${isZh ? '0.85 → 1.24 → 1 微爆 + 等宽计数' : '0.85 → 1.24 → 1 pop + tabular count'}</span>
        </div>
        <div class="xhs-row">
          <div class="min-w-0">
            <strong class="truncate" style="display:block">${isZh ? '极简克制界面交互手感笔记' : 'Restrained Interface Motion Note'}</strong>
            <span class="sig-hint">${isZh ? '固定纵横比零跳变 · 即时响应' : 'Fixed aspect ratio · zero CLS jump'}</span>
          </div>
          <button id="xhsHeartBtn" type="button" class="heart-btn${state.xhsLiked ? ' is-liked' : ''}" aria-pressed="${state.xhsLiked ? 'true' : 'false'}">
            <span class="heart-icon" aria-hidden="true">${state.xhsLiked ? '♥' : '♡'}</span>
            <span id="xhsHeartNum">${state.xhsCount}</span>
          </button>
        </div>
      `;
      $('#xhsHeartBtn').addEventListener('click', (e) => {
        const btn = e.currentTarget;
        state.xhsLiked = !state.xhsLiked;
        state.xhsCount += state.xhsLiked ? 1 : -1;
        btn.classList.toggle('is-liked', state.xhsLiked);
        btn.setAttribute('aria-pressed', state.xhsLiked ? 'true' : 'false');
        btn.querySelector('.heart-icon').textContent = state.xhsLiked ? '♥' : '♡';
        $('#xhsHeartNum').textContent = String(state.xhsCount);
        btn.classList.remove('is-pop');
        void btn.offsetWidth;
        if (!state.rawMode) btn.classList.add('is-pop');
      });
      return;
    }

    if (brand.id === 'spotify') {
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Spotify · 80ms 播放棘轮 + scaleY 频谱' : 'Spotify · 80ms Play Detent + scaleY Bars'}</span>
          <span class="sig-hint">${isZh ? '纯合成层频谱 · 等宽播放时间' : 'Compositor-only scaleY · tabular timer'}</span>
        </div>
        <div class="spotify-row">
          <div style="display:flex;align-items:center;gap:12px;min-width:0">
            <div id="spotEq" class="eq-bars${state.spotifyPlaying ? ' is-playing' : ''}" aria-hidden="true">
              <span class="eq-bar"></span><span class="eq-bar"></span><span class="eq-bar"></span><span class="eq-bar"></span>
            </div>
            <div class="min-w-0">
              <strong class="truncate" style="display:block">${isZh ? '深夜设计系统 · Motion Radio' : 'Midnight Design System'}</strong>
              <span class="sig-hint" style="font-variant-numeric:tabular-nums">02:14 / 03:48</span>
            </div>
          </div>
          <button id="spotPlayBtn" type="button" class="play-fab" aria-label="${isZh ? '切换播放状态' : 'Toggle playback'}">${state.spotifyPlaying ? '❚❚' : '▶'}</button>
        </div>
      `;
      $('#spotPlayBtn').addEventListener('click', (e) => {
        state.spotifyPlaying = !state.spotifyPlaying;
        e.currentTarget.textContent = state.spotifyPlaying ? '❚❚' : '▶';
        $('#spotEq').classList.toggle('is-playing', state.spotifyPlaying);
      });
      return;
    }

    if (brand.id === 'notion') {
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Notion · 150ms 无声块控件 (+ ⋮⋮) + 旋转大纲折叠' : 'Notion · 150ms Stealth Block Controls + Toggle Disclosure'}</span>
          <span class="sig-hint">${isZh ? '悬停/聚焦任意行浮现块手柄，点击三角标平滑展开' : 'Hover or focus rows to reveal handles; toggle folds cleanly'}</span>
        </div>
        <div class="notion-doc">
          <div class="notion-block">
            <div class="notion-handles">
              <button type="button" class="notion-handle-btn" data-n-act="add" aria-label="${isZh ? '插入新块' : 'Insert block'}">+</button>
              <button type="button" class="notion-handle-btn" data-n-act="drag" aria-label="${isZh ? '拖拽排序' : 'Drag handle'}">⋮⋮</button>
            </div>
            <div class="min-w-0">
              <div style="font-size:13px;font-weight:600;color:var(--st-fg)">${isZh ? '写作画布日常保持静默，不抢视线' : 'Writing canvas stays calm until you reach for a block'}</div>
            </div>
          </div>
          <div class="notion-block">
            <div class="notion-handles">
              <button type="button" class="notion-handle-btn" data-n-act="add" aria-label="${isZh ? '插入新块' : 'Insert block'}">+</button>
              <button type="button" class="notion-handle-btn" data-n-act="drag" aria-label="${isZh ? '拖拽排序' : 'Drag handle'}">⋮⋮</button>
            </div>
            <div class="min-w-0" style="flex:1">
              <button id="notionToggleBtn" type="button" class="notion-tri" aria-expanded="${state.notionToggleOpen ? 'true' : 'false'}" aria-controls="notionTogglePanel">
                <span class="notion-tri-icon" aria-hidden="true">▶</span>
                <span>${isZh ? 'Toggle · DESIGN.md 与 MOTION.md 的正交边界' : 'Toggle · Orthogonal boundary with DESIGN.md'}</span>
              </button>
              <div id="notionTogglePanel" class="acc-grid${state.notionToggleOpen ? ' is-open' : ''}"${state.notionToggleOpen ? '' : ' inert'}>
                <div class="acc-inner">
                  <div class="acc-body" style="padding:6px 0 2px">${isZh ? '三角标 160ms 旋转 90°，子块通过 grid-template-rows: 0fr→1fr 无重排展开；切页面保持 0ms。' : 'Triangle rotates 90° in 160ms; nested prose expands via grid-template-rows with zero layout shift.'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      box.addEventListener('click', (e) => {
        const hBtn = e.target.closest('[data-n-act]');
        if (hBtn) {
          pushToast(hBtn.getAttribute('data-n-act') === 'add'
            ? (isZh ? 'Notion · 已唤起 / 斜杠菜单（零缩放溶解）' : 'Notion · Opened slash menu (ink-dissolve)')
            : (isZh ? 'Notion · 2px 放置参考线已对齐插槽' : 'Notion · 2px crisp drop line snapped'));
        }
      });
      const nBtn = $('#notionToggleBtn');
      const nPanel = $('#notionTogglePanel');
      nBtn.addEventListener('click', () => {
        state.notionToggleOpen = !nPanel.classList.contains('is-open');
        nBtn.setAttribute('aria-expanded', state.notionToggleOpen ? 'true' : 'false');
        nPanel.classList.toggle('is-open', state.notionToggleOpen);
        if (state.notionToggleOpen) nPanel.removeAttribute('inert');
        else nPanel.setAttribute('inert', '');
      });
      return;
    }

    if (brand.id === 'vercel') {
      const tabs = isZh ? ['概览', '部署记录', '构建日志', '项目设置'] : ['Overview', 'Deployments', 'Logs', 'Settings'];
      const contents = isZh
        ? [
            '生产环境已就绪 · 仅指示器 180ms 过渡，面板内容 0ms 瞬切。',
            '最近 3 次构建全部通过 MotionKit 零回归校验。',
            '构建日志流已启用 36px 不抢滚轮智能锁底。',
            '严格继承 Geist 黑白极细描边与字体。',
          ]
        : [
            'Production deployment ready · 180ms pill glide, 0ms panel swap.',
            '3 recent builds passed zero-regression checks.',
            'Smart 36px scroll-lock active on build log stream.',
            'Geist monochrome hairlines preserved from DESIGN.md.',
          ];
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Vercel · 0ms 视图瞬切 + 克制指示器' : 'Vercel · 0ms View Swap + Restrained Tabs'}</span>
          <span class="sig-hint">${isZh ? '正文内容零延迟切换，仅激活指示器轻柔过渡' : 'Instant panel swap; only active indicator glides'}</span>
        </div>
        <div class="seg-group" role="tablist" aria-label="Workspace views">
          ${tabs.map((lbl, idx) => `<button type="button" class="seg-btn${idx === state.tabIdx % tabs.length ? ' is-active' : ''}" role="tab" aria-selected="${idx === state.tabIdx % tabs.length ? 'true' : 'false'}" data-vn-tab="${idx}">${escHtml(lbl)}</button>`).join('')}
        </div>
        <div id="vnTabBody" class="tray-content" style="border:1px solid var(--st-border);border-radius:8px;background:var(--st-bg)">
          ${escHtml(contents[state.tabIdx % contents.length])}
        </div>
      `;
      box.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-vn-tab]');
        if (!btn) return;
        state.tabIdx = Number(btn.getAttribute('data-vn-tab'));
        for (const b of box.querySelectorAll('[data-vn-tab]')) {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        }
        $('#vnTabBody').textContent = contents[state.tabIdx % contents.length];
      });
      return;
    }

    // Claude — 220ms Ink-Soft AI Stream + 36px Smart Scroll Lock
    box.innerHTML = `
      <div class="sig-head">
        <span class="sig-title">${isZh ? 'Claude · 220ms 墨水柔显流式 + 36px 不抢滚轮' : 'Claude · 220ms Ink-Soft Stream + 36px Scroll Lock'}</span>
        <span class="sig-hint">${isZh ? '中途上翻立即脱锁，绝不抢滚动条' : 'Scroll up mid-stream — unlocks immediately'}</span>
      </div>
      <div class="claude-think">
        <button id="claudeThinkBtn" type="button" class="claude-think-btn" aria-expanded="true" aria-controls="claudeThinkPanel">
          <span id="claudeThinkLabel">${isZh ? '思考过程 · 展开中（作答时自动轻柔收起）' : 'Extended Thinking · Open (auto-collapses on answer)'}</span>
          <span class="acc-chev" aria-hidden="true">⌄</span>
        </button>
        <div id="claudeThinkPanel" class="acc-grid is-open">
          <div class="acc-inner">
            <div class="acc-body">${isZh ? '校验 DESIGN.md 配色继承、36px 锁底容差与减弱动效降级…' : 'Checking DESIGN.md inheritance, 36px scroll-lock tolerance, reduced-motion fallback…'}</div>
          </div>
        </div>
      </div>
      <div id="claudeStreamBox" class="claude-stream-box" tabindex="0" aria-label="Streaming AI response">
        <span class="sig-hint">${isZh ? '点击下方「开始流式输出」体验 220ms 柔显与思考块自动收纳。' : 'Click "Stream Response" to test 220ms ink softening & smart scroll lock.'}</span>
      </div>
      <div class="claude-stream-bar">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button id="claudeStreamStart" type="button" class="stage-btn">${isZh ? '开始流式输出' : 'Stream Response'}</button>
          <button id="claudeJumpBtn" type="button" class="stage-btn" hidden>${isZh ? '↓ 回到底部' : '↓ Jump to latest'}</button>
        </div>
        <span id="claudeLockPill" class="lock-pill">${isZh ? '锁底：跟随中' : 'Scroll lock: following'}</span>
      </div>
    `;

    const thinkBtn = $('#claudeThinkBtn');
    const thinkPanel = $('#claudeThinkPanel');
    const streamBox = $('#claudeStreamBox');
    const lockPill = $('#claudeLockPill');
    const jumpBtn = $('#claudeJumpBtn');
    let userPinnedThink = false;

    const setThinkOpen = (open) => {
      thinkBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      thinkPanel.classList.toggle('is-open', open);
      if (open) thinkPanel.removeAttribute('inert');
      else thinkPanel.setAttribute('inert', '');
    };
    thinkBtn.addEventListener('click', () => { userPinnedThink = true; setThinkOpen(!thinkPanel.classList.contains('is-open')); });

    const isNearBottom = () => streamBox.scrollHeight <= streamBox.clientHeight || (streamBox.scrollHeight - (streamBox.scrollTop + streamBox.clientHeight) <= 36);
    const updateLockUi = () => {
      lockPill.classList.toggle('is-unlocked', !state.streamLocked);
      lockPill.textContent = state.streamLocked
        ? (isZh ? '锁底：跟随中' : 'Scroll lock: following')
        : (isZh ? '已脱锁（尊重上翻）' : 'Unlocked (respecting scroll)');
      jumpBtn.hidden = state.streamLocked;
    };
    streamBox.addEventListener('scroll', () => { state.streamLocked = isNearBottom(); updateLockUi(); }, { passive: true });
    jumpBtn.addEventListener('click', () => { streamBox.scrollTop = streamBox.scrollHeight; state.streamLocked = true; updateLockUi(); });

    const sampleChunks = isZh
      ? [
          '一个高级的 AI 对话界面，', '靠的不是炫目的紫蓝光圈，', '而是让阅读视线始终保持稳定。\n\n',
          '当新内容抵达时，', '每个片段以独立行内节点追加，', '用 220ms 去模糊淡入抹平网络抖动；',
          '绝不重写整段 DOM，', '你可以随时拖选复制上方文字。\n\n',
          '更重要的是 36px 智能锁底：', '只要往上滚查看前文，', '页面立即停止拉底，',
          '把控制权完整还给读者。',
        ]
      : [
          'A calm AI interface never competes ', 'with the reader using glow blobs. ', 'Each chunk appends as an immutable ',
          'inline span softening in over 220ms.\n\n',
          'Existing prose is never rewritten, ', 'so text selection stays unbroken ', 'while generation continues below.\n\n',
          'A 36px scroll-lock tolerance ', 'releases the scrollbar immediately ', 'when you scroll upward — ',
          'never yanking you back down.',
        ];

    $('#claudeStreamStart').addEventListener('click', () => {
      clearSignatureTimers();
      streamBox.innerHTML = '';
      state.streamLocked = true;
      updateLockUi();
      if (!userPinnedThink) setThinkOpen(false);
      $('#claudeThinkLabel').textContent = isZh
        ? '思考过程 · 已自动轻柔收起'
        : 'Extended Thinking · Auto-collapsed';

      let idx = 0;
      const intervalMs = state.slowMo ? 520 : 170;
      state.streamTimer = setInterval(() => {
        if (idx >= sampleChunks.length) { clearSignatureTimers(); return; }
        const chunk = sampleChunks[idx++];
        chunk.split('\n').forEach((part, pIdx) => {
          if (pIdx > 0) streamBox.appendChild(document.createElement('br'));
          if (part) {
            const span = document.createElement('span');
            span.className = 'stream-chunk';
            span.textContent = part;
            streamBox.appendChild(span);
          }
        });
        if (state.rawMode || state.streamLocked) streamBox.scrollTop = streamBox.scrollHeight;
      }, intervalMs);
    });
  }

  /* ========================================================================
     Shared Stage Controls
     ======================================================================== */

  function clearSbTimers() {
    while (state.sbTimers.length) clearTimeout(state.sbTimers.pop());
  }

  function setStateButton(nextState) {
    const btn = $('#demoStateBtn');
    const prevState = state.sbState;
    state.sbState = nextState;
    btn.setAttribute('data-state', nextState);
    const busy = nextState === 'loading';
    const locked = nextState === 'loading' || nextState === 'success';
    btn.setAttribute('aria-busy', busy ? 'true' : 'false');
    btn.setAttribute('aria-disabled', locked ? 'true' : 'false');

    for (const slot of btn.querySelectorAll('.sb-slot')) {
      const slotName = slot.getAttribute('data-for');
      slot.classList.remove('is-leaving');
      if (slotName === nextState) {
        slot.classList.add('is-current');
        slot.removeAttribute('aria-hidden');
      } else {
        if (slotName === prevState) slot.classList.add('is-leaving');
        slot.classList.remove('is-current');
        slot.setAttribute('aria-hidden', 'true');
      }
    }
  }

  const ERROR_CLASSES = [
    'err-border-flash',
    'err-ios-passcode-shake',
    'err-playful-tilt-shake',
    'err-micro-nudge',
    'err-calm-fade',
    'is-pop-success',
  ];

  function triggerStateButton({ shouldFail = false } = {}) {
    if (state.sbState === 'loading' || state.sbState === 'success') return;
    clearSbTimers();
    const brand = getBrand();
    const mech = brand.mechanics || {};
    const mult = state.slowMo ? 2 : 1;
    const minLoading = state.rawMode ? 80 : 420 * mult;
    setStateButton('loading');

    const t1 = setTimeout(() => {
      const btn = $('#demoStateBtn');
      btn.classList.remove(...ERROR_CLASSES);
      btn.style.animationDuration = '';
      void btn.offsetWidth;

      if (shouldFail) {
        setStateButton('error');
        const errMode = mech.error || 'border-flash';
        if (!state.rawMode) {
          if (errMode === 'hud-alert') {
            pushToast(state.lang === 'zh' ? `${brand.name} 错态：居中 HUD 提示（不抖动）` : `${brand.name} error: centered HUD alert (no shake)`);
          } else {
            btn.classList.add(`err-${errMode}`);
            if (state.slowMo) btn.style.animationDuration = '1200ms';
            if (errMode === 'border-flash' || errMode === 'calm-fade') {
              pushToast(
                state.lang === 'zh'
                  ? `${brand.name} 错态：${MECH_LABELS_ZH.error[errMode]}`
                  : `${brand.name} error: ${errMode} (intentionally no shake)`,
              );
            }
          }
        }
        state.sbTimers.push(setTimeout(() => setStateButton('idle'), 2200));
      } else {
        setStateButton('success');
        if (!state.rawMode && mech.state_button === '3d-key-pop') {
          btn.classList.add('is-pop-success');
          if (state.slowMo) btn.style.animationDuration = '900ms';
        }
        pushToast(
          state.lang === 'zh'
            ? `${brand.name} · ${MECH_LABELS_ZH.state_button[mech.state_button] || mech.state_button}（0px 宽跳）`
            : `${brand.name} · ${mech.state_button} (0px width shift)`,
        );
        state.sbTimers.push(setTimeout(() => setStateButton('idle'), 1500));
      }
    }, minLoading);
    state.sbTimers.push(t1);
  }

  function pushToast(message) {
    const stack = $('#demoToastStack');
    if (!stack) return;
    while (stack.children.length >= 3) stack.firstElementChild.remove();
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.innerHTML = `<span class="min-w-0 truncate">${escHtml(message)}</span>`;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'toast-close';
    closeBtn.setAttribute('aria-label', 'Dismiss notification');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => item.remove());
    item.appendChild(closeBtn);
    stack.appendChild(item);
    setTimeout(() => { if (item.isConnected) item.remove(); }, 3400);
  }

  function initSharedWidgets() {
    setStateButton('idle');
    $('#demoStateBtn').addEventListener('click', () => triggerStateButton({ shouldFail: false }));
    $('#demoFailBtn').addEventListener('click', () => triggerStateButton({ shouldFail: true }));
    $('#demoToastBtn').addEventListener('click', () => {
      const b = getBrand();
      pushToast(state.lang === 'zh' ? `${b.name} 节奏通知 · enter ${b.tempo.enter}` : `${b.name} toast · enter ${b.tempo.enter}`);
    });

    const popBtn = $('#demoPopoverBtn');
    const popMenu = $('#demoPopoverMenu');
    const setPopOpen = (open, restoreFocus = false) => {
      popBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      popMenu.classList.toggle('is-open', open);
      popMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (!open && restoreFocus) popBtn.focus();
    };
    popBtn.addEventListener('click', (e) => { e.stopPropagation(); setPopOpen(!popMenu.classList.contains('is-open')); });
    popMenu.addEventListener('click', (e) => {
      const item = e.target.closest('.popover-item');
      if (!item) return;
      const toastKey = item.getAttribute('data-toast-key');
      pushToast(toastKey ? t(toastKey) : item.textContent);
      setPopOpen(false, true);
    });
    document.addEventListener('click', (e) => {
      if (popMenu.classList.contains('is-open') && !e.target.closest('.popover-wrap')) setPopOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (popMenu.classList.contains('is-open')) { e.preventDefault(); setPopOpen(false, true); }
      const wxOv = $('#wxSheetOverlay');
      if (wxOv && wxOv.classList.contains('is-open')) {
        e.preventDefault();
        state.wxSheetOpen = false;
        wxOv.classList.remove('is-open');
        wxOv.setAttribute('inert', '');
        $('#wxOpenSheetBtn')?.focus();
      }
      const shopOv = $('#shopDrawerOverlay');
      if (shopOv && shopOv.classList.contains('is-open')) {
        e.preventDefault();
        state.shopDrawerOpen = false;
        shopOv.classList.remove('is-open');
        shopOv.setAttribute('inert', '');
        $('#shopOpenDrawerBtn')?.focus();
      }
    });

    const accBtn = $('#demoAccBtn');
    const accPanel = $('#demoAccPanel');
    accBtn.addEventListener('click', () => {
      const open = !accPanel.classList.contains('is-open');
      accBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      accPanel.classList.toggle('is-open', open);
      if (open) accPanel.removeAttribute('inert');
      else accPanel.setAttribute('inert', '');
    });
  }

  function selectBrand(brandId, { scrollTop = false } = {}) {
    const brand = getBrand(brandId);
    state.activeBrandId = brand.id;
    state.surface = null;
    clearSbTimers();
    clearSignatureTimers();
    setStateButton('idle');
    const toastStack = $('#demoToastStack');
    if (toastStack) toastStack.innerHTML = '';
    const popMenu = $('#demoPopoverMenu');
    if (popMenu) {
      popMenu.style.transition = 'none';
      popMenu.classList.remove('is-open');
      popMenu.setAttribute('aria-hidden', 'true');
      $('#demoPopoverBtn')?.setAttribute('aria-expanded', 'false');
    }
    applyBrandMotionVars(brand);
    renderDirectory();
    renderSpecimenHeaderAndTelemetry(brand);
    if (popMenu) {
      void popMenu.offsetWidth;
      popMenu.style.transition = '';
    }
    renderDocs(brand);
    renderSignatureModule(brand);
    syncUrl();
    if (scrollTop) $('#workbench')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function bindEvents() {
    $('#langToggle').addEventListener('click', () => {
      state.lang = state.lang === 'zh' ? 'en' : 'zh';
      try { localStorage.setItem('amm_lang', state.lang); } catch { /* ignore */ }
      applyI18n();
      const b = getBrand();
      renderDirectory();
      renderContrastLinks();
      renderSpecimenHeaderAndTelemetry(b);
      renderDocs(b);
      renderSignatureModule(b);
      syncUrl();
    });

    $('#brandSearch').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderDirectory();
    });

    $('#groupFilters').addEventListener('click', (e) => {
      const tab = e.target.closest('[data-group]');
      if (!tab) return;
      state.groupFilter = tab.getAttribute('data-group');
      for (const tBtn of $$('#groupFilters .group-tab')) tBtn.classList.toggle('is-active', tBtn === tab);
      renderDirectory();
    });

    $('#brandList').addEventListener('click', (e) => {
      const copyBtn = e.target.closest('[data-row-copy]');
      if (copyBtn) {
        const b = getBrand(copyBtn.getAttribute('data-row-copy'));
        copyWithFeedback(state.lang === 'zh' ? b.instantPromptZh : b.instantPromptEn, copyBtn);
        return;
      }
      const selBtn = e.target.closest('[data-select-brand]');
      if (selBtn) selectBrand(selBtn.getAttribute('data-select-brand'));
    });

    $('#contrastLinks').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-contrast-brand]');
      if (!btn) return;
      selectBrand(btn.getAttribute('data-contrast-brand'), { scrollTop: true });
    });

    $('#primaryCopyBtn').addEventListener('click', (e) => {
      const b = getBrand();
      copyWithFeedback(state.lang === 'zh' ? b.instantPromptZh : b.instantPromptEn, e.currentTarget);
    });

    $('#secondaryMdBtn').addEventListener('click', (e) => {
      copyWithFeedback(getBrand().raw, e.currentTarget);
    });

    $('#exportPngBtn').addEventListener('click', () => exportBrandCardPng(getBrand()));

    $('#slowMoBtn').addEventListener('click', (e) => {
      state.slowMo = !state.slowMo;
      e.currentTarget.setAttribute('aria-pressed', state.slowMo ? 'true' : 'false');
      const b = getBrand();
      applyBrandMotionVars(b);
      renderSpecimenHeaderAndTelemetry(b);
    });

    $('#rawModeBtn').addEventListener('click', (e) => {
      state.rawMode = !state.rawMode;
      e.currentTarget.setAttribute('aria-pressed', state.rawMode ? 'true' : 'false');
      renderSpecimenHeaderAndTelemetry(getBrand());
    });

    $('#surfaceModeBtn').addEventListener('click', () => {
      const cur = state.surface || getBrand().surface_polarity || 'dark';
      state.surface = cur === 'dark' ? 'light' : 'dark';
      renderSpecimenHeaderAndTelemetry(getBrand());
    });

    for (const tab of $$('.doc-tab')) {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-insp');
        state.inspTab = target;
        for (const tBtn of $$('.doc-tab')) {
          const on = tBtn === tab;
          tBtn.classList.toggle('is-active', on);
          tBtn.setAttribute('aria-selected', on ? 'true' : 'false');
        }
        for (const panel of $$('.doc-panel')) {
          panel.classList.toggle('is-active', panel.getAttribute('data-insp-panel') === target);
        }
      });
    }

    $('#copyPromptBtn').addEventListener('click', (e) => {
      const b = getBrand();
      copyWithFeedback(state.lang === 'zh' ? b.instantPromptZh : b.instantPromptEn, e.currentTarget);
    });

    $('#copyRawBtn').addEventListener('click', (e) => copyWithFeedback(getBrand().raw, e.currentTarget));
    $('#shareLinkBtn').addEventListener('click', (e) => copyWithFeedback(location.href, e.currentTarget));
    $('#copyCliAddBtn').addEventListener('click', (e) => copyWithFeedback(`npx github:Wangjian-damon/awesome-motion-md add ${state.activeBrandId}`, e.currentTarget));
    $('#copyLintBtn').addEventListener('click', (e) => copyWithFeedback('npx github:Wangjian-damon/motion-kit lint ./src', e.currentTarget));

    $('#downloadRawBtn').addEventListener('click', () => {
      const b = getBrand();
      const blob = new Blob([b.raw], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'MOTION.md';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  applyI18n();
  renderContrastLinks();
  initSharedWidgets();
  bindEvents();
  selectBrand(state.activeBrandId);
})();
