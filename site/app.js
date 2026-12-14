(() => {
  'use strict';

  const CATALOG = window.AWESOME_MOTION_CATALOG;
  if (!CATALOG || !Array.isArray(CATALOG.brands) || !CATALOG.brands.length) {
    console.error('awesome-motion-md: catalog.data.js failed to load.');
    return;
  }

  const I18N = {
    en: {
      nav_standard: 'Standard v2.0',
      nav_categories: 'Categories (8)',
      nav_brands: 'Brands (25)',
      nav_compare: '4× Compare',
      nav_spec: 'Spec v2.0',
      nav_engine: 'MotionKit',
      hero_title: '<span class="h1-muted">DESIGN.md defines how it looks.</span><br />MOTION.md defines how it feels.',
      hero_sub: 'Open MOTION.md v2.0 standard enumerating 72 component & flow contracts (27 Web + Mobile Form contracts, plus 104 across 8 domains) with 4-platform parity and 25 iconic brands.',
      triad_agents: 'How it works — code rules & tests',
      triad_design: 'How it looks — palette, type & surfaces',
      triad_motion: 'How it feels — timing, states & restraint',
      mode_standard: 'Open Standard <span>v2.0</span>',
      mode_category: 'By Category <span>8</span>',
      mode_brand: 'By Brand <span>25</span>',
      mode_hint_standard: 'Neutral universal baseline enumerating 72 UI components & flows (including 6 mobile-native form benchmarks) across Web, Mobile H5, iOS/Android & MiniProgram.',
      mode_hint_category: '104 deep domain contracts across Forms (27 Web+Mobile), Controls (13), Data Viz (13), Layout (12), Scroll (10), Gestures (10), AI (10) & 3D (9).',
      mode_hint_brand: 'Compare 25 iconic websites & apps across 6 micro physics, Forms/Canvas contracts & Web/Mobile parity.',
      plat_web: 'Web Desktop',
      plat_mobile: 'Mobile Touch',
      lab_forms: 'Forms Suite',
      lab_controls: 'Controls & Overlays',
      lab_data: 'Data & Canvas',
      lab_mobile: 'Mobile & Native',
      lab_signature: 'Signature',
      std_email_label: 'Work email (0ms typing, 160ms float)',
      std_email_err: 'Valid domain required — revealed via 0fr → 1fr grid with 0px jump.',
      std_switch_lbl: 'iOS Stretch Switch',
      std_check_lbl: 'Compositor-only',
      std_select_lbl: 'Target Surface (auto ActionSheet in Mobile Touch)',
      std_cond_lbl: 'Conditional fields (0fr → 1fr + inert)',
      std_slider_lbl: 'Spring Stiffness & Stepper',
      std_rating_lbl: 'Rating (0.88→1.12→1 tap pop)',
      std_dz_idle: 'Drop MOTION.md or click to test scaleX upload',
      std_submit: 'Validate & Save',
      std_toggle_err: 'Toggle Error',
      std_top_err: 'Top-docked error — stays visible above soft keyboard',
      std_kb_btn: 'Soft Keyboard',
      std_kb_done: 'Done',
      std_casc_title: '3-Level Region Cascader (Half-Screen)',
      std_dirty_msg: 'Unsaved changes detected — floating safe-area bar',
      std_discard: 'Discard',
      std_save_changes: 'Save',
      comp_search_placeholder: 'Filter matrix at 0ms (async, keyboard, cascader, tooltip…)',
      std_chart_title: 'Baseline Chart & 0ms Table Sort',
      std_sort_btn: 'Sort 0ms',
      std_replay_btn: 'Replay',
      std_dnd_title: 'Canvas DnD (2px Drop Line) & ⌘K HUD',
      std_hud_msg: 'Top-16vh Command HUD · Instant row focus · Esc closes',
      std_swipe_title: 'Touch Drag / Swipe Row + pointercancel Guard',
      std_swipe_btn: 'Reveal Actions',
      std_swipe_act: 'Archive · ≥44px',
      std_swipe_card: 'Drag left or tap “Reveal Actions” — snaps via translate3d + Safe Area',
      std_native_title: 'iOS / Android / MiniProgram Parity',
      std_sheet_title: 'Choose Target Surface (Safe-Area Bottom Sheet)',
      tab_components: 'Component Matrix',
      tab_platforms: 'Web / Mobile / Native',
      insp_comp_sub: 'Enumerated component behavior contract compiled directly from Section 4 of the active MOTION.md v2.0 spec.',
      insp_plat_sub: 'Cross-platform behavioral parity across Web Desktop, Mobile H5, Native iOS/Android, and WeChat MiniProgram.',
      rail_standard: 'Standard Sections',
      search_label: 'Search brands, apps, or scenarios',
      search_placeholder: 'Filter 25 brands (Linear, ChatGPT, Framer, Duolingo, Apple, 抖音…)',
      filter_all: 'All <span>25</span>',
      filter_apps: 'Apps <span>10</span>',
      filter_websites: 'Web <span>8</span>',
      filter_commerce: 'Commerce <span>2</span>',
      filter_ai: 'AI <span>5</span>',
      scenario_label: 'Scenario:',
      sc_all: 'All',
      sc_ai: 'AI & Voice',
      sc_landing: 'Scroll Landing',
      sc_saas: 'SaaS & Tooling',
      sc_mobile: 'Mobile & Gestures',
      sc_ecom: 'E-Commerce',
      rail_category: 'Motion Category',
      rail_brand: 'Product',
      rail_tempo: 'Max Tempo',
      stage_studio: 'Live studio',
      cat_related_label: 'Refs:',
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
      cmp_title: '4× Side-by-Side Feel Arena',
      cmp_sub: 'Trigger all 4 columns at once to see why MOTION.md matters vs. unguided raw AI output.',
      cmp_pop: 'Trigger Popovers',
      cmp_save: 'Trigger Save',
      cmp_err: 'Trigger Errors',
      cmp_auto: 'Auto Showcase',
      cmp_raw_name: 'No MOTION.md',
      cmp_raw_meta: 'scale(0.05) center · width jumps · mechanical',
      footer_engine: 'Open <code>MOTION.md</code> catalog powered by <a href="https://github.com/Wangjian-damon/motion-kit" target="_blank" rel="noopener noreferrer">MotionKit</a> (73 cross-platform physics specs, MCP server &amp; 18-rule static UI auditor).',
      footer_disclaimer: 'MIT License. Independent motion analyses inspired by publicly observable interfaces — not affiliated with or endorsed by any referenced brand.',
      footer_audit: 'UI Auditor',
    },
    zh: {
      nav_standard: '通用标准 v2.0',
      nav_categories: '按动效分类 (8)',
      nav_brands: '按品牌风格 (25)',
      nav_compare: '4 格对比',
      nav_spec: '规范 v2.0',
      nav_engine: 'MotionKit',
      hero_title: '<span class="h1-muted">DESIGN.md 决定长什么样，</span><br />MOTION.md 决定交互手感。',
      hero_sub: '开放 MOTION.md v2.0 通用交互标准——完整枚举 72 项通用组件与流转契约（含 27 项 Web + 移动端双轨表单与校验，8 大功能域共 104 项细分契约）及 4 端跨平台规范。',
      triad_agents: '怎么写 — 工程规范与测试',
      triad_design: '长什么样 — 色板、字体与表面',
      triad_motion: '什么手感 — 时长、状态与克制边界',
      mode_standard: '通用标准 <span>v2.0</span>',
      mode_category: '按动效分类 <span>8</span>',
      mode_brand: '按品牌风格 <span>25</span>',
      mode_hint_standard: '中立通用的 72 项全组件基准规范：覆盖 Web + 移动端双轨表单（含 6 大标杆移动端原生模式）、控件、图表与 4 端契约。',
      mode_hint_category: '8 大功能域共 104 项生产级契约：表单与校验 (27·含移动端)、控件 (13)、图表 (13)、布局 (12)、滚动 (10)、手势 (10)、AI (10)、3D (9)。',
      mode_hint_brand: '横向对比 25 个知名网站与国民级 App 的基础物理、表单/画布行为及 Web/移动端跨端细节。',
      plat_web: 'Web 桌面端',
      plat_mobile: '移动端触控',
      lab_forms: '表单全套',
      lab_controls: '控件与浮层',
      lab_data: '图表与画布',
      lab_mobile: '移动与原生',
      lab_signature: '架构/签名',
      std_email_label: '工作邮箱（键入 0ms · 浮动标签 160ms）',
      std_email_err: '请输入有效域名邮箱 — grid-template-rows (0fr→1fr) 零跳变展开报错。',
      std_switch_lbl: 'iOS 拉长开关',
      std_check_lbl: '仅合成层属性',
      std_select_lbl: '目标端选择（移动触控态自动切底部 ActionSheet）',
      std_cond_lbl: '条件联动字段块（0fr → 1fr + inert）',
      std_slider_lbl: '弹簧节奏阈值 & 步进器',
      std_rating_lbl: '评分星级（0.88→1.12→1 轻过冲）',
      std_dz_idle: '点击测试文件上传进度（纯 transform: scaleX）',
      std_submit: '校验并提交',
      std_toggle_err: '触发行内错态',
      std_top_err: '顶部避让红条 — 软键盘弹起时绝不遮挡报错',
      std_kb_btn: '模拟软键盘',
      std_kb_done: '完成',
      std_casc_title: '省市区三级半屏联动（微信 / 淘宝模式）',
      std_dirty_msg: '检测到未保存修改 — 底部安全区悬浮挽留条',
      std_discard: '放弃',
      std_save_changes: '保存更改',
      comp_search_placeholder: '0ms 即时检索组件矩阵（如 异步 / keyboard / cascader / wizard / 拖拽…）',
      std_chart_title: '底线柱状图生长 & 0ms 表格瞬时排序',
      std_sort_btn: '0ms 排序',
      std_replay_btn: '重播绘制',
      std_dnd_title: '画布拖拽排序 (2px 插入线) & ⌘K 快捷键 HUD',
      std_hud_msg: '顶部 16vh 指令 HUD · 上下行无延迟直跳 · Esc 关闭',
      std_swipe_title: '左滑操作条 & pointercancel 必回滚',
      std_swipe_btn: '滑出操作',
      std_swipe_act: '归档 · ≥44px',
      std_swipe_card: '向左拖动或点“滑出操作” — translate3d 跟手贴合底部安全区',
      std_native_title: 'iOS / Android / 小程序原生映射对照',
      std_sheet_title: '选择目标平台（底部安全区 ActionSheet）',
      tab_components: '全组件枚举',
      tab_platforms: 'Web / 移动 / 原生',
      insp_comp_sub: '直接编译自当前 MOTION.md v2.0 第 4 节的结构化全组件交互矩阵。',
      insp_plat_sub: '覆盖 Web 桌面端、移动 H5、iOS / Android 原生与微信小程序的跨端行为对照契约。',
      rail_standard: '标准模块直达',
      search_label: '搜索品牌、App、场景或动效原语',
      search_placeholder: '筛选 25 个产品（Linear、ChatGPT、Framer、Cursor、飞书、抖音…）',
      filter_all: '全部 <span>25</span>',
      filter_apps: 'App <span>10</span>',
      filter_websites: '网站 <span>8</span>',
      filter_commerce: '商业 <span>2</span>',
      filter_ai: 'AI <span>5</span>',
      scenario_label: '场景直达:',
      sc_all: '全部场景',
      sc_ai: 'AI 产品',
      sc_landing: '滚动官网',
      sc_saas: 'SaaS 与工具',
      sc_mobile: '移动手势 App',
      sc_ecom: '电商与转化',
      rail_category: '动效功能分类',
      rail_brand: '产品',
      rail_tempo: '时长上限',
      stage_studio: '专属交互实验室',
      cat_related_label: '代表产品:',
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
      cmp_title: '4 格同屏手感对照台',
      cmp_sub: '一键同时触发 4 栏的菜单、保存与错态反馈，一眼对比「无 MOTION.md」与各家大厂物理手感的差距。',
      cmp_pop: '同时弹菜单',
      cmp_save: '同时点保存',
      cmp_err: '同时触发错态',
      cmp_auto: '自动演示一轮',
      cmp_raw_name: '无 MOTION.md 裸态',
      cmp_raw_meta: '居中硬缩 · 按钮宽度乱跳 · 机械生硬',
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
    macro_scroll: {
      none: '0ms 原生滚屏',
      'sticky-fade': '吸顶描边淡出',
      'narrative-reveal': '仅一次滚动叙事',
      'snap-paging': '速度吸附翻页',
      'smart-lock-36px': '36px 不抢滚轮',
    },
    macro_gesture: {
      none: '键盘指针优先',
      'rubber-band': '橡胶阻尼 c=0.55',
      'swipe-edge': '1:1 边缘横滑',
      'drag-reorder': '2px 拖拽插槽线',
      'snap-sheet': '多停靠半屏抽屉',
    },
  };

  const params = new URLSearchParams(location.search);
  const standardSpec = CATALOG.standard || null;
  const patterns = Array.isArray(CATALOG.patterns) ? CATALOG.patterns : [];
  const savedLang = (() => {
    try { return localStorage.getItem('amm_lang'); } catch { return null; }
  })();
  const initialLang = params.get('lang') === 'zh' || params.get('lang') === 'en'
    ? params.get('lang')
    : (savedLang || (navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en'));
  const urlView = params.get('view');
  const urlCat = params.get('cat');
  const urlBrand = params.get('brand');
  const initialBrand = CATALOG.brands.find((b) => b.id === urlBrand)?.id || CATALOG.brands[0].id;
  const initialCategory = patterns.find((p) => p.id === urlCat)?.id || patterns[0]?.id || 'data-viz';
  const initialViewMode = urlView === 'brand' || (urlBrand && urlView !== 'category' && urlView !== 'standard' && !urlCat)
    ? 'brand'
    : (urlView === 'category' || (urlCat && urlView !== 'standard')
        ? (patterns.length ? 'category' : 'brand')
        : (standardSpec ? 'standard' : (patterns.length ? 'category' : 'brand')));

  const state = {
    lang: initialLang,
    viewMode: initialViewMode,
    platform: 'web',
    labTab: initialViewMode === 'brand' ? 'signature' : 'forms',
    stdRailKey: 'forms',
    compDomainFilter: 'all',
    compSearchQuery: '',
    stdRating: 4,
    stdDirty: false,
    stdMorphQty: 0,
    stdKbOpen: false,
    stdCascLevel: 0,
    stdCascPath: ['浙江', '杭州', '西湖'],
    stdCascHideTimer: null,
    fvStudioTrack: 'web',
    mfPayMethod: 'card',
    mfCardNum: '4242 4242',
    mfAirbnbOpen: 0,
    mfMorphQty: 0,
    mfKbOpen: true,
    mfTopErrOpen: false,
    mfCascLevel: 0,
    mfCascPath: ['浙江', '杭州', '西湖'],
    mfStepQ: 0,
    fvTags: ['Web', 'iOS', 'MiniProgram'],
    fvTagArmed: false,
    fvCondOpen: false,
    fvApprovers: ['alex@acme.io'],
    fvLastRemoved: null,
    fvWizStep: 0,
    fvWizDir: 1,
    fvDirty: false,
    fvPwdHidden: false,
    stdSelectedSurface: 'Web SaaS Dashboard',
    stdStepCount: 3,
    stdErrOpen: false,
    stdUploadTimer: null,
    stdChartSorted: false,
    stdSwipeOpen: false,
    stdFormBtnState: 'idle',
    stdFormTimers: [],
    stdDropFlashTimer: null,
    stdSheetHideTimer: null,
    activeCategoryId: initialCategory,
    activeBrandId: initialBrand,
    catTimers: [],
    dvQuarter: 0,
    dvLiveAuto: false,
    fvPwd: 'motion-craft-2026',
    fvErrOpen: false,
    s3dFlipped: false,
    s3dFlips: 1,
    s3dGlassTile: 0,
    cfPopStyle: 'snap-sharp',
    ltStep: 0,
    ltTab: 0,
    searchQuery: '',
    groupFilter: 'all',
    scenarioFilter: 'all',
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
    gptMode: 'listening',
    pplxStep: 2,
    pplxCiteOpen: false,
    curDiffState: 'pending',
    v0Mode: 'preview',
    framerScrub: 100,
    arcPeekOpen: false,
    thingsOpen: true,
    thingsDone: false,
    ttIdx: 0,
    ttLikes: 4208,
    ttLiked: false,
    tgMsgs: [],
    tgReact: 3,
    tgReacted: false,
    larkStage: 0,
    compareSlots: ['linear', 'apple', 'duolingo'],
    compareSlowMo: false,
    comparePopOpen: false,
    compareTimers: [],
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

  function getPattern(id = state.activeCategoryId) {
    return patterns.find((p) => p.id === id) || patterns[0];
  }

  function getActiveItem() {
    if (state.viewMode === 'standard' && standardSpec) return standardSpec;
    if (state.viewMode === 'category' && patterns.length) return getPattern();
    return getBrand();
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

  function exportBrandCardPng(item) {
    const W = 1200;
    const H = 675;
    const isZh = state.lang === 'zh';
    const isPattern = item.kind === 'pattern';
    const displayName = isPattern && isZh ? (item.name_zh || item.name) : item.name;
    const subTag = isPattern ? `${item.tier || 'core'} pattern` : (item.category || 'motion');
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sansFont = isZh
      ? '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'
      : '-apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
    const monoFont = 'ui-monospace, SFMono-Regular, Menlo, monospace';
    const accent = item.accent_hint || '#0a0a0a';
    const curveStr = getCurveForDisplay(item);
    const [x1, y1, x2, y2] = parseCubicBezier(curveStr);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(10,10,10,0.12)';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, W - 56, H - 56);

    ctx.fillStyle = '#71717a';
    ctx.font = `600 14px ${monoFont}`;
    ctx.fillText(`MOTION.md v1.1  /  ${subTag.toUpperCase()}  /  ${item.tone.toUpperCase()}`, 72, 86);

    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(84, 138, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0a0a0a';
    ctx.font = `700 44px ${sansFont}`;
    ctx.fillText(`${displayName}`, 108, 154);

    ctx.fillStyle = '#52525b';
    ctx.font = `400 19px ${sansFont}`;
    const taglineText = isZh ? (item.tagline_zh || item.tagline) : item.tagline;
    wrapCanvasText(ctx, taglineText, 650, 2).forEach((line, idx) => ctx.fillText(line, 72, 198 + idx * 28));

    const tempoItems = isZh
      ? [
          ['按压 PRESS', item.tempo.press],
          ['微交互 MICRO', item.tempo.micro],
          ['入场 ENTER', item.tempo.enter],
          ['面板 PANEL', item.tempo.panel],
          ['上限 MAX', item.tempo.max],
        ]
      : [
          ['PRESS', item.tempo.press],
          ['MICRO', item.tempo.micro],
          ['ENTER', item.tempo.enter],
          ['PANEL', item.tempo.panel],
          ['MAX', item.tempo.max],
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

    const zhPrims = isZh && Array.isArray(item.primitives_zh) && item.primitives_zh.length
      ? item.primitives_zh.slice(0, 3).map((s) => s.split('：')[0])
      : (item.primitives || []).slice(0, 3).map((p) => `${p.title} (${p.id})`);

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
    const dontItems = isZh && Array.isArray(item.do_not_zh) && item.do_not_zh.length
      ? item.do_not_zh.slice(0, 3)
      : (item.doNotAnimate || []).slice(0, 3).map((d) => d.replace(/\*\*/g, ''));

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
    a.download = `${item.id}-motion-md-${isZh ? 'zh' : 'en'}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();

    pushToast(isZh ? `已导出 ${displayName} PNG 标本图` : `Exported ${displayName} specimen PNG`);
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = state.lang === 'zh'
      ? 'MOTION.md v2.0 — 通用跨端动效标准 × 8 大分类 × 25 个标杆产品'
      : 'MOTION.md v2.0 — Open Motion Standard × 8 Domains × 25 Iconic Brands';
    $('#langToggle').textContent = state.lang === 'zh' ? 'EN' : '中文';

    const counts = { all: CATALOG.brands.length, apps: 0, websites: 0, commerce: 0, ai: 0 };
    for (const b of CATALOG.brands) counts[b.group] = (counts[b.group] || 0) + 1;

    for (const el of $$('[data-i18n]')) {
      const key = el.getAttribute('data-i18n');
      if (!key) continue;
      let val = t(key);
      if (key === 'filter_all') val = val.replace(/\d+/, String(counts.all));
      else if (key === 'filter_apps') val = val.replace(/\d+/, String(counts.apps));
      else if (key === 'filter_websites') val = val.replace(/\d+/, String(counts.websites));
      else if (key === 'filter_commerce') val = val.replace(/\d+/, String(counts.commerce));
      else if (key === 'filter_ai') val = val.replace(/\d+/, String(counts.ai));
      else if (key === 'mode_category') val = val.replace(/\d+/, String(patterns.length));
      else if (key === 'mode_brand') val = val.replace(/\d+/, String(counts.all));
      if (val.includes('<span>')) el.innerHTML = val;
      else el.textContent = val;
    }
    for (const el of $$('[data-i18n-html]')) {
      const key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    }

    const searchEl = $('#brandSearch');
    if (searchEl) searchEl.placeholder = t('search_placeholder');
    const compSearchEl = $('#compMatrixSearch');
    if (compSearchEl) compSearchEl.placeholder = t('comp_search_placeholder');
    syncModeChrome();
  }

  function syncModeChrome() {
    const isStd = state.viewMode === 'standard' && Boolean(standardSpec);
    const isCat = state.viewMode === 'category';
    for (const tab of $$('#viewModeTabs .mode-tab')) {
      const on = tab.getAttribute('data-view-mode') === state.viewMode;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    }
    const hintEl = $('#modeHint');
    if (hintEl) {
      hintEl.textContent = isStd
        ? t('mode_hint_standard')
        : (isCat ? t('mode_hint_category') : t('mode_hint_brand'));
    }
    const filtersWrap = $('#brandFiltersWrap');
    if (filtersWrap) filtersWrap.hidden = state.viewMode !== 'brand';
    const railLeft = $('#railColLeft');
    if (railLeft) {
      railLeft.textContent = isStd
        ? t('rail_standard')
        : (isCat ? t('rail_category') : t('rail_brand'));
    }
  }

  function syncUrl() {
    const url = new URL(location.href);
    if (state.viewMode === 'standard' && standardSpec) {
      url.searchParams.set('view', 'standard');
      url.searchParams.delete('cat');
      url.searchParams.delete('brand');
    } else if (state.viewMode === 'category') {
      url.searchParams.set('view', 'category');
      url.searchParams.set('cat', state.activeCategoryId);
      url.searchParams.delete('brand');
    } else {
      url.searchParams.set('view', 'brand');
      url.searchParams.set('brand', state.activeBrandId);
      url.searchParams.delete('cat');
    }
    url.searchParams.set('lang', state.lang);
    history.replaceState(null, '', url.toString());
  }

  function applyBrandMotionVars(item) {
    const mult = state.slowMo ? 4 : 1;
    const root = document.documentElement;
    const ms = item.tempo_ms;
    const scale = item.scale || { press: 0.975, popover_enter: 0.96 };
    const exitMs = Math.max(80, Math.round(ms.enter * 0.75));

    root.style.setProperty('--feel-press', `${Math.round(ms.press * mult)}ms`);
    root.style.setProperty('--feel-micro', `${Math.round(ms.micro * mult)}ms`);
    root.style.setProperty('--feel-enter', `${Math.round(ms.enter * mult)}ms`);
    root.style.setProperty('--feel-panel', `${Math.round(ms.panel * mult)}ms`);
    root.style.setProperty('--feel-exit', `${Math.round(exitMs * mult)}ms`);
    root.style.setProperty('--feel-ease-enter', item.easing.enter);
    root.style.setProperty('--feel-ease-move', item.easing.move);
    root.style.setProperty('--feel-ease-exit', item.easing.exit);
    root.style.setProperty('--feel-ease-press', item.easing.press);
    root.style.setProperty('--feel-scale-press', String(scale.press));
    root.style.setProperty('--feel-scale-popover', String(scale.popover_enter));
    root.style.setProperty('--feel-accent', item.accent_hint || '#0a0a0a');
  }

  function renderDirectory() {
    const list = $('#brandList');
    const isZh = state.lang === 'zh';

    if (state.viewMode === 'standard' && standardSpec) {
      const totalRows = standardSpec.componentMatrix?.rows?.length || 72;
      const stdRows = [
        { key: 'forms', nameEn: 'Forms Suite', nameZh: '全套表单交互', subEn: 'Web + Mobile Keyboard, Cascader, Morph Stepper', subZh: 'Web+移动键盘 · 联动 · 步进 · 保存条', badge: '27 contracts', color: '#0a0a0a' },
        { key: 'controls', nameEn: 'Controls & Overlays', nameZh: '基础控件与浮层', subEn: 'Press, Popover, Accordion, Toast', subZh: '按压 · 弹层 · 折叠 · 堆叠通知', badge: '75–280ms', color: '#0f766e' },
        { key: 'data', nameEn: 'Data & Canvas DnD', nameZh: '图表与画布拖拽', subEn: '0ms sort, scaleY bars, 2px drop, HUD', subZh: '0ms 排序 · 底线图 · 拖拽与 HUD', badge: '0ms / 240ms', color: '#2563eb' },
        { key: 'mobile', nameEn: 'Mobile & Native Parity', nameZh: '移动端与原生对照', subEn: '44px touch, Safe Area, iOS/Compose/WXS', subZh: '热区 · 安全区 · iOS/安卓/小程序', badge: '4 targets', color: '#c94718' },
        { key: 'signature', nameEn: '8-Section Blueprint', nameZh: 'v2.0 八段标准全览', subEn: 'Philosophy, Tempo, Rules & Fallbacks', subZh: '设计哲学 · 时长 · 护栏与降级', badge: 'v2.0', color: '#52525b' },
        { key: 'doc:components', nameEn: `${totalRows}-Component Matrix ↓`, nameZh: `${totalRows} 项全组件枚举表 ↓`, subEn: 'Inspect & 0ms-search full table below', subZh: '跳转下方第 4 节全组件矩阵', badge: `${totalRows} rows`, color: '#15803d' },
        { key: 'doc:platforms', nameEn: 'Web / Mobile / Native ↓', nameZh: 'Web/移动/小程序契约 ↓', subEn: 'Inspect platform & native API table', subZh: '跳转下方跨端对比与原生映射', badge: '4 platforms', color: '#7c3aed' },
      ];
      list.innerHTML = stdRows
        .map((row) => {
          const active = row.key === state.stdRailKey;
          const title = isZh ? row.nameZh : row.nameEn;
          const sub = isZh ? row.subZh : row.subEn;
          return `
            <div class="brand-row${active ? ' is-active' : ''}" data-std-row="${escHtml(row.key)}">
              <button
                type="button"
                class="brand-select-btn"
                role="option"
                aria-selected="${active ? 'true' : 'false'}"
                data-std-section="${escHtml(row.key)}"
              >
                <span class="br-left">
                  <span class="br-dot" style="background:${escHtml(row.color)}" aria-hidden="true"></span>
                  <span class="br-text">
                    <span class="br-name truncate">${escHtml(title)}</span>
                    <span class="br-sub truncate">${escHtml(sub)}</span>
                  </span>
                </span>
                <span class="br-tempo">${escHtml(row.badge)}</span>
              </button>
              <button
                type="button"
                class="br-quick-copy"
                data-row-copy-std="1"
                aria-label="Copy Open Standard AI prompt"
              >${escHtml(t('row_copy'))}</button>
            </div>
          `;
        })
        .join('');
      return;
    }

    if (state.viewMode === 'category') {
      list.innerHTML = patterns
        .map((p) => {
          const active = p.id === state.activeCategoryId;
          const title = isZh ? (p.name_zh || p.name) : p.name;
          const sub = isZh
            ? `${p.name}${p.tier === 'showcase' ? ' · Showcase 限用' : ''}`
            : (p.tier === 'showcase' ? 'Showcase only · Hero/Landing' : 'Core pattern');
          return `
            <div class="brand-row${active ? ' is-active' : ''}" data-cat-row="${escHtml(p.id)}">
              <button
                type="button"
                class="brand-select-btn"
                role="option"
                aria-selected="${active ? 'true' : 'false'}"
                data-select-cat="${escHtml(p.id)}"
              >
                <span class="br-left">
                  <span class="br-dot" style="background:${escHtml(p.accent_hint)}" aria-hidden="true"></span>
                  <span class="br-text">
                    <span class="br-name truncate">${escHtml(title)}</span>
                    <span class="br-sub truncate">${escHtml(sub)}</span>
                  </span>
                </span>
                <span class="br-tempo">${escHtml(p.tempo.max)}</span>
              </button>
              <button
                type="button"
                class="br-quick-copy"
                data-row-copy-cat="${escHtml(p.id)}"
                aria-label="Copy ${escHtml(p.name)} AI prompt"
              >${escHtml(t('row_copy'))}</button>
            </div>
          `;
        })
        .join('');
      return;
    }

    const q = state.searchQuery.trim().toLowerCase();

    const filtered = CATALOG.brands.filter((b) => {
      if (state.groupFilter !== 'all' && b.group !== state.groupFilter) return false;
      if (state.scenarioFilter !== 'all' && !(b.scenarios || []).includes(state.scenarioFilter)) return false;
      if (!q) return true;
      const hay = [
        b.id,
        b.name,
        b.category,
        b.group,
        b.tagline,
        b.tagline_zh,
        b.personality,
        ...(b.scenarios || []),
        ...(b.macro ? Object.values(b.macro) : []),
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

  /* ========================================================================
     4-Column Synchronized Side-by-Side Compare Arena
     ======================================================================== */

  function clearCompareTimers() {
    while (state.compareTimers.length) clearTimeout(state.compareTimers.pop());
  }

  function styleVarsForBrand(brand, slowMo) {
    const mult = slowMo ? 4 : 1;
    const ms = brand.tempo_ms;
    const exitMs = Math.max(80, Math.round(ms.enter * 0.75));
    return [
      `--feel-press:${Math.round(ms.press * mult)}ms`,
      `--feel-micro:${Math.round(ms.micro * mult)}ms`,
      `--feel-enter:${Math.round(ms.enter * mult)}ms`,
      `--feel-panel:${Math.round(ms.panel * mult)}ms`,
      `--feel-exit:${Math.round(exitMs * mult)}ms`,
      `--feel-ease-enter:${brand.easing.enter}`,
      `--feel-ease-move:${brand.easing.move}`,
      `--feel-ease-exit:${brand.easing.exit}`,
      `--feel-ease-press:${brand.easing.press}`,
      `--feel-scale-press:${brand.scale.press}`,
      `--feel-scale-popover:${brand.scale.popover_enter}`,
      `--feel-accent:${brand.accent_hint || '#0a0a0a'}`,
    ].join(';');
  }

  function setCompareSlotState(colIdx, nextState, shouldFail = false) {
    const stage = document.querySelector(`.cmp-stage[data-cmp-col="${colIdx}"]`);
    if (!stage) return;
    const btn = stage.querySelector('.cmp-state-btn');
    if (!btn) return;
    const prevState = btn.getAttribute('data-state') || 'idle';
    btn.setAttribute('data-state', nextState);
    btn.setAttribute('aria-busy', nextState === 'loading' ? 'true' : 'false');
    btn.setAttribute('aria-disabled', nextState === 'loading' || nextState === 'success' ? 'true' : 'false');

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

    btn.classList.remove(...ERROR_CLASSES);
    btn.style.animationDuration = '';
    void btn.offsetWidth;
    if (nextState === 'error' && shouldFail) {
      const isSlop = stage.getAttribute('data-slop') === 'true';
      const errMode = stage.getAttribute('data-error') || 'border-flash';
      if (isSlop) {
        btn.classList.add('err-playful-tilt-shake');
      } else if (errMode !== 'hud-alert') {
        btn.classList.add(`err-${errMode}`);
        if (state.compareSlowMo) btn.style.animationDuration = '1200ms';
      }
    } else if (nextState === 'success' && stage.getAttribute('data-state-btn') === '3d-key-pop') {
      btn.classList.add('is-pop-success');
      if (state.compareSlowMo) btn.style.animationDuration = '900ms';
    }
  }

  function triggerComparePopovers(forceOpen) {
    state.comparePopOpen = typeof forceOpen === 'boolean' ? forceOpen : !state.comparePopOpen;
    for (const stage of $$('.cmp-stage')) {
      const btn = stage.querySelector('.cmp-pop-btn');
      const menu = stage.querySelector('.cmp-popover');
      if (!btn || !menu) continue;
      btn.setAttribute('aria-expanded', state.comparePopOpen ? 'true' : 'false');
      menu.classList.toggle('is-open', state.comparePopOpen);
      menu.setAttribute('aria-hidden', state.comparePopOpen ? 'false' : 'true');
    }
  }

  function triggerCompareState({ shouldFail = false } = {}) {
    clearCompareTimers();
    const mult = state.compareSlowMo ? 2 : 1;
    const cols = [0, 1, 2, 3];
    for (const i of cols) setCompareSlotState(i, 'loading', false);

    const t1 = setTimeout(() => {
      for (const i of cols) {
        setCompareSlotState(i, shouldFail ? 'error' : 'success', shouldFail);
      }
      const t2 = setTimeout(() => {
        for (const i of cols) setCompareSlotState(i, 'idle', false);
      }, 1500 * mult);
      state.compareTimers.push(t2);
    }, 460 * mult);
    state.compareTimers.push(t1);
  }

  function runCompareAutoShowcase() {
    clearCompareTimers();
    for (const i of [0, 1, 2, 3]) setCompareSlotState(i, 'idle', false);
    const mult = state.compareSlowMo ? 2 : 1;
    triggerComparePopovers(true);
    state.compareTimers.push(setTimeout(() => {
      triggerComparePopovers(false);
      for (const i of [0, 1, 2, 3]) setCompareSlotState(i, 'loading', false);
    }, 1350 * mult));
    state.compareTimers.push(setTimeout(() => {
      for (const i of [0, 1, 2, 3]) setCompareSlotState(i, 'success', false);
    }, 1850 * mult));
    state.compareTimers.push(setTimeout(() => {
      for (const i of [0, 1, 2, 3]) setCompareSlotState(i, 'loading', false);
    }, 3200 * mult));
    state.compareTimers.push(setTimeout(() => {
      for (const i of [0, 1, 2, 3]) setCompareSlotState(i, 'error', true);
    }, 3700 * mult));
    state.compareTimers.push(setTimeout(() => {
      for (const i of [0, 1, 2, 3]) setCompareSlotState(i, 'idle', false);
    }, 5200 * mult));
  }

  function renderCompareArena() {
    const grid = $('#compareGrid');
    if (!grid) return;
    const isZh = state.lang === 'zh';
    const slots = [null, ...state.compareSlots];

    grid.innerHTML = slots
      .map((brandId, colIdx) => {
        const isRaw = brandId === null;
        const brand = isRaw ? null : getBrand(brandId);
        const mech = brand?.mechanics || {};
        const surface = isRaw ? 'light' : (brand.surface_polarity || 'dark');
        const tempoLabel = isRaw ? '0ms / unguided' : `${brand.tempo.enter} · max ${brand.tempo.max}`;
        const footText = isRaw
          ? t('cmp_raw_meta')
          : (isZh
              ? `${MECH_LABELS_ZH.popover[mech.popover] || mech.popover} · ${MECH_LABELS_ZH.error[mech.error] || mech.error}`
              : `${mech.popover} · ${mech.error}`);

        const headHtml = isRaw
          ? `
            <div class="cmp-brand-left">
              <span class="cmp-raw-title truncate">${escHtml(t('cmp_raw_name'))}</span>
            </div>
          `
          : `
            <div class="cmp-brand-left">
              <span class="br-dot" style="background:${escHtml(brand.accent_hint)}" aria-hidden="true"></span>
              <select id="cmpSlot${colIdx}" name="cmp-slot-${colIdx}" class="cmp-select" data-cmp-slot="${colIdx - 1}" aria-label="${escHtml(isZh ? `对照列 ${colIdx} 品牌` : `Compare slot ${colIdx} brand`)}">
                ${CATALOG.brands.map((b) => `<option value="${escHtml(b.id)}"${b.id === brand.id ? ' selected' : ''}>${escHtml(b.name)}</option>`).join('')}
              </select>
            </div>
            <button type="button" class="cmp-copy-btn" data-cmp-copy="${escHtml(brand.id)}">${escHtml(t('row_copy'))}</button>
          `;

        const stageAttrs = isRaw
          ? 'data-slop="true" data-surface="light" data-error="playful-tilt-shake"'
          : `data-brand="${escHtml(brand.id)}" data-surface="${escHtml(surface)}" data-press="${escHtml(mech.press)}" data-popover="${escHtml(mech.popover)}" data-state-btn="${escHtml(mech.state_button)}" data-error="${escHtml(mech.error)}" data-toast="${escHtml(mech.toast)}" style="${escHtml(styleVarsForBrand(brand, state.compareSlowMo))}"`;

        return `
          <div class="cmp-card${isRaw ? ' is-raw-col' : ''}">
            <div class="cmp-card-head">${headHtml}</div>
            <div class="preview-stage cmp-stage" data-cmp-col="${colIdx}" ${stageAttrs}>
              <div class="cmp-top-row">
                <span class="cmp-tempo-pill">${escHtml(tempoLabel)}</span>
                <div class="popover-wrap">
                  <button type="button" class="stage-btn cmp-pop-btn" aria-expanded="false">${escHtml(t('demo_actions'))}</button>
                  <div class="stage-popover cmp-popover" role="menu" aria-hidden="true">
                    <button type="button" class="popover-item" role="menuitem">${escHtml(t('pop_copy_link'))}</button>
                    <button type="button" class="popover-item" role="menuitem">${escHtml(t('pop_dup_rule'))}</button>
                  </div>
                </div>
              </div>
              <div class="cmp-actions">
                <button type="button" class="state-btn cmp-state-btn" data-state="idle">
                  <span class="sb-slot is-current" data-for="idle">${escHtml(t('sb_idle'))}</span>
                  <span class="sb-slot" data-for="loading" aria-hidden="true"><span class="sb-spinner" aria-hidden="true"></span><span>${escHtml(t('sb_loading'))}</span></span>
                  <span class="sb-slot" data-for="success" aria-hidden="true">${escHtml(t('sb_success'))}</span>
                  <span class="sb-slot" data-for="error" aria-hidden="true">${escHtml(t('sb_error'))}</span>
                </button>
              </div>
            </div>
            <div class="cmp-foot">${escHtml(footText)}</div>
          </div>
        `;
      })
      .join('');
    state.comparePopOpen = false;
  }

  function renderSpecimenHeaderAndTelemetry(item) {
    const mult = state.slowMo ? 4 : 1;
    const isPattern = item.kind === 'pattern';
    const isStandard = item.kind === 'standard';
    const isZh = state.lang === 'zh';
    $('#specDot').style.background = item.accent_hint || '#0a0a0a';
    $('#specName').textContent = (isPattern || isStandard) && isZh ? (item.name_zh || item.name) : item.name;
    $('#specCategory').textContent = isStandard
      ? (isZh ? `通用基准规范 · ${item.componentMatrix?.rows?.length || 66} 项组件与流转契约` : `Universal Open Standard · ${item.componentMatrix?.rows?.length || 66} Components & Flows`)
      : (isPattern
          ? (isZh ? (item.tier === 'showcase' ? 'Showcase 展示级动效分类' : 'Core 核心动效分类') : (item.tier === 'showcase' ? 'Showcase Domain Pattern' : 'Core Domain Pattern'))
          : item.category);
    $('#specTagline').textContent = isZh ? item.tagline_zh : item.tagline;

    const designLink = $('#pairDesignLink');
    if (!isPattern && !isStandard && item.pairs_with_design_md) {
      designLink.href = item.pairs_with_design_md;
      designLink.style.display = 'inline-flex';
    } else {
      designLink.style.display = 'none';
    }

    const curveFormula = getCurveForDisplay(item);
    $('#specCurveCode').textContent = curveFormula;
    $('#specCurveSvg').innerHTML = buildCurveSvgMarkup(curveFormula, item.accent_hint || '#0a0a0a');

    const metrics = [
      `press ${Math.round(item.tempo_ms.press * mult)}ms`,
      `enter ${Math.round(item.tempo_ms.enter * mult)}ms`,
      `max ${item.tempo.max}`,
    ];
    $('#telemetryMetrics').textContent = metrics.join(' · ');

    const effectiveSurface = state.surface || item.surface_polarity || 'dark';
    const brandStage = $('#previewStage');
    const catStage = $('#categoryStage');

    if (isPattern) {
      brandStage.hidden = true;
      catStage.hidden = false;

      const specsCount = item.budget?.specs?.length || 0;
      const tierText = item.tier === 'showcase'
        ? (isZh ? 'Showcase 展示级（Hero/营销限用）' : 'Showcase Tier (Hero Only)')
        : (isZh ? 'Core 核心级' : 'Core Tier');
      const dnaItems = isZh
        ? [
            `适用级别: ${tierText}`,
            `预算: ${specsCount} 个专用原语`,
            `上限: ${item.tempo.max}`,
            `代表产品: ${(item.related_brands || []).join(', ')}`,
          ]
        : [
            `tier: ${tierText}`,
            `budget: ${specsCount} primitives`,
            `ceiling: ${item.tempo.max}`,
            `refs: ${(item.related_brands || []).join(', ')}`,
          ];
      $('#mechanicsReadout').innerHTML = dnaItems.map((x) => `<span>${escHtml(x)}</span>`).join('');

      const catStatus = $('#catStageStatus');
      catStatus.classList.toggle('is-raw', state.rawMode);
      catStatus.textContent = state.rawMode
        ? t('stage_raw')
        : (state.slowMo ? `${t('stage_studio')} · 0.25×` : t('stage_studio'));

      const tierPill = $('#catTierPill');
      tierPill.classList.toggle('is-showcase', item.tier === 'showcase');
      tierPill.textContent = item.tier === 'showcase'
        ? (isZh ? 'Showcase 限用' : 'Showcase Only')
        : (isZh ? 'Core 核心' : 'Core');

      const relWrap = $('#catRelatedBrands');
      const refHtml = (item.related_brands || [])
        .map((bId) => {
          const b = getBrand(bId);
          return `<button type="button" class="cat-brand-chip" data-jump-brand="${escHtml(b.id)}"><span class="br-dot" style="background:${escHtml(b.accent_hint)}" aria-hidden="true"></span><span>${escHtml(b.name)}</span></button>`;
        })
        .join('');
      relWrap.innerHTML = `<span class="cat-related-label">${escHtml(t('cat_related_label'))}</span>${refHtml}`;

      catStage.setAttribute('data-surface', effectiveSurface);
      catStage.setAttribute('data-raw', state.rawMode ? 'true' : 'false');
      catStage.setAttribute('data-cat', item.id);
    } else {
      catStage.hidden = true;
      brandStage.hidden = false;

      const mech = item.mechanics || {};
      const fmtMech = (axis) => {
        const val = mech[axis] || '';
        if (isZh) return MECH_LABELS_ZH[axis]?.[val] || val;
        return val;
      };
      const macro = item.macro || {};
      const forms = item.forms || {};
      const canvas = item.canvas || {};
      const dnaItems = isStandard
        ? (isZh
            ? [
                `表单契约: ${forms.input_focus || 'border-tint'} / ${forms.validation || 'inline-grid-0fr'}`,
                `画布/HUD: ${canvas.dnd || 'drop-line-2px'} · ${canvas.shortcuts || 'top-16vh-hud'}`,
                `跨端覆盖: 4 端 (${item.componentMatrix?.rows?.length || 31} 组件)`,
                `3D 约束: ${item.spatial_3d || 'hero-only'}`,
              ]
            : [
                `forms: ${forms.input_focus || 'border-tint'} / ${forms.validation || 'inline-grid-0fr'}`,
                `canvas: ${canvas.dnd || 'drop-line-2px'} · ${canvas.shortcuts || 'top-16vh-hud'}`,
                `coverage: ${item.componentMatrix?.rows?.length || 31} components × 4 platforms`,
                `3D scope: ${item.spatial_3d || 'hero-only'}`,
              ])
        : (isZh
            ? [
                `弹窗: ${fmtMech('popover')}`,
                `错态: ${fmtMech('error')}`,
                `通知: ${fmtMech('toast')}`,
                `表单校验: ${forms.validation || 'inline-grid-0fr'}`,
                `滚动/手势: ${MECH_LABELS_ZH.macro_scroll?.[macro.scroll] || macro.scroll || '原生'} · ${MECH_LABELS_ZH.macro_gesture?.[macro.gesture] || macro.gesture || '无'}`,
              ]
            : [
                `popover: ${fmtMech('popover')}`,
                `error: ${fmtMech('error')}`,
                `toast: ${fmtMech('toast')}`,
                `forms: ${forms.validation || 'inline-grid-0fr'}`,
                `scroll/gesture: ${macro.scroll || 'none'} · ${macro.gesture || 'none'}`,
              ]);
      $('#mechanicsReadout').innerHTML = dnaItems.map((x) => `<span>${escHtml(x)}</span>`).join('');

      const statusEl = $('#stageStatusLabel');
      statusEl.classList.toggle('is-raw', state.rawMode);
      statusEl.textContent = state.rawMode
        ? t('stage_raw')
        : (state.slowMo ? `${t('stage_active')} · 0.25×` : t('stage_active'));

      brandStage.setAttribute('data-surface', effectiveSurface);
      brandStage.setAttribute('data-raw', state.rawMode ? 'true' : 'false');
      brandStage.setAttribute('data-brand', item.id);
      brandStage.setAttribute('data-press', mech.press || 'flat-detent');
      brandStage.setAttribute('data-popover', mech.popover || 'snap-sharp');
      brandStage.setAttribute('data-state-btn', mech.state_button || 'crisp-swap');
      brandStage.setAttribute('data-error', mech.error || 'border-flash');
      brandStage.setAttribute('data-toast', mech.toast || 'compact-bottom');
      brandStage.setAttribute('data-accordion', mech.accordion || 'crisp-snap');
      syncPlatformUi();
      syncLabTabUi();
      renderStageNativeMini(item);
      renderStdMiniBars();
    }

    const surfaceBtn = $('#surfaceModeBtn');
    const surfaceLabel = $('#surfaceModeLabel');
    surfaceBtn.setAttribute('aria-pressed', effectiveSurface === 'dark' ? 'true' : 'false');
    surfaceLabel.textContent = effectiveSurface === 'dark' ? t('toggle_dark') : t('toggle_light');
  }

  function formatSpecCell(str) {
    return escHtml(str)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  function renderStageNativeMini(item) {
    const wrap = $('#stdStageNativeList');
    if (!wrap) return;
    const nm = item?.native_mapping || {};
    const rows = [
      { label: 'iOS (SwiftUI / UIKit)', val: nm.ios || 'UIViewPropertyAnimator / SwiftUI .snappy(0.24)' },
      { label: 'Android (Jetpack Compose)', val: nm.android || 'tween(200ms, FastOutSlowInEasing) + windowInsets' },
      { label: 'WeChat MiniProgram (WXS / Skyline)', val: nm.miniprogram || 'WXSS transform/opacity + WXS Worklet (0 setData in touchmove)' },
    ];
    wrap.innerHTML = rows
      .map((r) => `<div class="std-native-row"><strong>${escHtml(r.label)}</strong><span>${escHtml(r.val)}</span></div>`)
      .join('');
  }

  function renderStdMiniBars() {
    const host = $('#stdChartBars');
    if (!host) return;
    const baseData = [
      { label: 'Input', val: 48, p: 0.48 },
      { label: 'Switch', val: 72, p: 0.72 },
      { label: 'Sheet', val: 94, p: 0.94 },
      { label: 'Upload', val: 64, p: 0.64 },
      { label: 'Canvas', val: 85, p: 0.85 },
    ];
    const items = state.stdChartSorted ? [...baseData].sort((a, b) => b.val - a.val) : baseData;
    host.innerHTML = items
      .map((d, idx) => `
        <div class="dv-bar-col">
          <div class="dv-bar-val mono-num">${d.val}</div>
          <div class="dv-bar-track">
            <div class="dv-bar-fill" style="--bar-p:${d.p};transition-delay:${state.stdChartSorted ? 0 : idx * 35}ms"></div>
          </div>
          <div class="dv-bar-lbl">${escHtml(d.label)}</div>
        </div>
      `)
      .join('');
    if (!state.stdChartSorted && !state.rawMode) {
      for (const fill of host.querySelectorAll('.dv-bar-fill')) {
        fill.classList.add('is-replaying');
        void fill.offsetWidth;
        fill.classList.remove('is-replaying');
      }
    }
  }

  function closeStdSelectMenu() {
    const menu = $('#stdSelectMenu');
    const btn = $('#stdSelectBtn');
    if (menu) {
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
    }
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function openMobileActionSheet() {
    const scrim = $('#stdActionSheetScrim');
    if (!scrim) return;
    clearTimeout(state.stdSheetHideTimer);
    scrim.hidden = false;
    scrim.removeAttribute('inert');
    if (state.rawMode) {
      scrim.classList.add('is-open');
    } else {
      scrim.classList.remove('is-open');
      requestAnimationFrame(() => {
        if (scrim.isConnected && !scrim.hidden) scrim.classList.add('is-open');
      });
    }
  }

  function closeMobileActionSheet(restoreFocus = false) {
    const scrim = $('#stdActionSheetScrim');
    if (!scrim || scrim.hidden) return;
    scrim.classList.remove('is-open');
    scrim.setAttribute('inert', '');
    clearTimeout(state.stdSheetHideTimer);
    if (state.rawMode) {
      scrim.hidden = true;
    } else {
      state.stdSheetHideTimer = setTimeout(() => {
        if (scrim.isConnected && !scrim.classList.contains('is-open')) scrim.hidden = true;
      }, 240);
    }
    if (restoreFocus) $('#stdSelectBtn')?.focus();
  }

  function syncPlatformUi() {
    const isMob = state.platform === 'mobile';
    const stage = $('#previewStage');
    const frame = $('#stageViewportFrame');
    if (stage) stage.setAttribute('data-platform', state.platform);
    if (frame) frame.setAttribute('data-platform', state.platform);
    for (const btn of $$('#stagePlatformSwitch .plat-btn')) {
      const on = btn.getAttribute('data-platform') === state.platform;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    closeStdSelectMenu();
    closeMobileActionSheet(false);

    const ruleEl = $('#stdPlatformRuleNote');
    if (ruleEl) {
      const isZh = state.lang === 'zh';
      ruleEl.textContent = isMob
        ? (isZh
            ? '当前模拟移动端触控态：禁用了所有粘滞 :hover，热区 >= 44px，Select 下拉自动切为底部安全区 ActionSheet，拖拽强制绑定 pointercancel。'
            : 'Mobile Touch target active: sticky :hover disabled, >=44px hit targets enforced, <select> converts to Bottom ActionSheet with safe-area padding, and pointercancel always snaps back.')
        : (isZh
            ? '当前模拟 Web 桌面端：hover 包裹在 @media (hover: hover)，下拉/Popovers 就近触发角锚定，支持 ⌘K 快捷键与 0ms 表格排序。'
            : 'Web Desktop target active: :hover scoped in @media (hover: hover), dropdowns/popovers anchor to trigger corners, and keyboard triage / table sort remain 0ms.');
    }
  }

  function syncLabTabUi() {
    for (const tab of $$('#stageLabTabs .lab-tab')) {
      const on = tab.getAttribute('data-lab-tab') === state.labTab;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    }
    for (const panel of $$('#stageViewportFrame .lab-panel')) {
      panel.classList.toggle('is-active', panel.getAttribute('data-lab-panel') === state.labTab);
    }
  }

  function renderCompMatrixTable(brand) {
    const filtersWrap = $('#compDomainFilters');
    const tableEl = $('#compMatrixTable');
    if (!filtersWrap || !tableEl) return;

    const matrix = brand.componentMatrix;
    if (!matrix || !Array.isArray(matrix.rows) || !matrix.rows.length) {
      filtersWrap.innerHTML = '';
      tableEl.innerHTML = `<tbody><tr><td>${escHtml(state.lang === 'zh' ? '当前规范暂无组件表。' : 'No component matrix rows compiled.')}</td></tr></tbody>`;
      return;
    }

    const domains = [];
    const seen = new Set();
    for (const row of matrix.rows) {
      const dom = String(row[0] || '').trim();
      if (dom && !seen.has(dom)) {
        seen.add(dom);
        domains.push(dom);
      }
    }
    if (state.compDomainFilter !== 'all' && !seen.has(state.compDomainFilter)) {
      state.compDomainFilter = 'all';
    }

    const isZh = state.lang === 'zh';
    const allLabel = isZh ? `全部 (${matrix.rows.length})` : `All (${matrix.rows.length})`;
    filtersWrap.innerHTML = [
      `<button type="button" class="comp-filter-btn${state.compDomainFilter === 'all' ? ' is-active' : ''}" data-comp-domain="all">${escHtml(allLabel)}</button>`,
      ...domains.map((dom) => `<button type="button" class="comp-filter-btn${state.compDomainFilter === dom ? ' is-active' : ''}" data-comp-domain="${escHtml(dom)}">${escHtml(dom)}</button>`),
    ].join('');

    const q = state.compSearchQuery.trim().toLowerCase();
    const visibleRows = matrix.rows.filter((r) => {
      if (state.compDomainFilter !== 'all' && String(r[0] || '').trim() !== state.compDomainFilter) return false;
      if (!q) return true;
      return r.join(' ').toLowerCase().includes(q);
    });

    const thead = `<thead><tr>${matrix.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>`;
    const tbody = visibleRows.length
      ? `<tbody>${visibleRows
          .map((row) => `<tr>${row.map((cell, i) => (i === 0 ? `<td><span class="spec-domain-badge">${escHtml(cell)}</span></td>` : `<td>${formatSpecCell(cell)}</td>`)).join('')}</tr>`)
          .join('')}</tbody>`
      : `<tbody><tr><td colspan="${matrix.headers.length}">${escHtml(isZh ? '没有匹配的组件契约。' : 'No matching component contracts.')}</td></tr></tbody>`;
    tableEl.innerHTML = thead + tbody;
  }

  function renderPlatMatrixTab(brand) {
    const cardsEl = $('#nativeMapCards');
    const tableEl = $('#platMatrixTable');
    if (cardsEl) {
      const nm = brand.native_mapping || {};
      const cards = [
        { title: 'iOS (SwiftUI / UIKit)', val: nm.ios || 'UIViewPropertyAnimator / SwiftUI spring + haptics' },
        { title: 'Android (Jetpack Compose)', val: nm.android || 'tween / spring AnimationSpec + windowInsetsPadding' },
        { title: 'WeChat MiniProgram (WXS / Skyline)', val: nm.miniprogram || 'WXSS transform/opacity + WXS Worklet (0 setData in touchmove)' },
      ];
      cardsEl.innerHTML = cards
        .map((c) => `<div class="native-map-card"><strong>${escHtml(c.title)}</strong><code>${escHtml(c.val)}</code></div>`)
        .join('');
    }
    if (tableEl) {
      const pm = brand.platformMatrix;
      if (!pm || !Array.isArray(pm.rows) || !pm.rows.length) {
        tableEl.innerHTML = '';
        return;
      }
      const thead = `<thead><tr>${pm.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${pm.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${formatSpecCell(cell)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      tableEl.innerHTML = thead + tbody;
    }
  }

  function renderDocs(brand) {
    $('#inspPromptCode').textContent = state.lang === 'zh' ? brand.instantPromptZh : brand.instantPromptEn;
    $('#rawMetaInfo').textContent = `${brand.relPath} · ${brand.lineCount} lines`;
    $('#rawMdCode').textContent = brand.raw;
    $('#inspCliAdd').textContent = `npx github:Wangjian-damon/awesome-motion-md add ${brand.id}`;
    renderCompMatrixTable(brand);
    renderPlatMatrixTab(brand);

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

    if (brand.id === 'standard') {
      const blocks = isZh
        ? [
            { title: '1. 动效哲学 & 与 DESIGN.md 正交', desc: '绝不覆盖原有色板、字体与圆角；只定义操作确认、空间锚定与异步吸收，其余 0ms 直切。' },
            { title: '2. 速率阶梯 & 纯合成层底线', desc: '按压 75ms · 微交互 140ms · 浮层 200ms · 面板 <=380ms；严禁 transition: all 或 width/height 过渡。' },
            { title: '3. Web / 移动 / 小程序 / 原生 4 端映射', desc: 'Web hover 锁 @media(hover:hover)；移动自动切换 ActionSheet + 安全区；小程序 touchmove 禁调用 setData。' },
            { title: `4. ${brand.componentMatrix?.rows?.length || 66} 项全组件与流转枚举`, desc: '完整涵盖 21 项全链路表单（含异步查重/Tag 芯片/条件联动/错项定位/脏数据条）、控件、图表、Canvas、手势、AI 与 3D。' },
            { title: '5. 全套表单零跳变规范', desc: '输入回显 0ms，grid-template-rows (0fr→1fr) 报错不顶动表单，提交按钮 grid-area: 1/1 零宽跳。' },
            { title: '6. 数据与画布效率约束', desc: '排序/过滤/分页强制 0ms，数字锁定 tabular-nums，Canvas DnD 用 2px 插入线替代半透拖影乱飞。' },
          ]
        : [
            { title: '1. Orthogonal to DESIGN.md', desc: 'Never touches colors, typography, or surfaces; strictly governs immediate feedback, spatial continuity, and restraint.' },
            { title: '2. Tempo Ladder & Compositor Lock', desc: '75ms press · 140ms micro · 200ms overlay · max 380ms; never transition layout properties or use scale(0).' },
            { title: '3. Web / Mobile / Native / MiniProgram', desc: 'Scoped @media (hover: hover) on Web, safe-area Bottom ActionSheets on Mobile, WXS Worklet on MiniProgram touchmove.' },
            { title: `4. ${brand.componentMatrix?.rows?.length || 66}-Component & Flow Matrix`, desc: 'Explicit contracts across 21 Forms/Form Flows, Controls, Overlays, Data Charts, Canvas DnD, ⌘K HUD, Gestures, AI & 3D.' },
            { title: '5. Zero-Reflow Forms Suite', desc: '0ms keystroke echo, 0fr→1fr inline error reveals with inert gating, scaleX upload fills, and zero-width-jump submit.' },
            { title: '6. Data & Canvas Discipline', desc: '0ms table sorts/filters, tabular-nums continuity, 2px DnD drop-lines, and Hero-only <= ±10deg Showcase 3D guardrails.' },
          ];
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'MOTION.md v2.0 通用开放标准 · 八段规范总览' : 'MOTION.md v2.0 Open Standard · Architecture Overview'}</span>
          <span class="sig-hint">${isZh ? '点击下方“全组件枚举”与“Web/移动/原生”查看完整机器可读矩阵' : 'Inspect the full 31-component & 4-platform tables below'}</span>
        </div>
        <div class="std-sig-grid">
          ${blocks.map((b) => `<div class="std-sig-card"><strong>${escHtml(b.title)}</strong><span>${escHtml(b.desc)}</span></div>`).join('')}
        </div>
      `;
      return;
    }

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

    if (brand.id === 'chatgpt') {
      const modes = [
        { id: 'listening', en: 'Listening', zh: '聆听中' },
        { id: 'thinking', en: 'Thinking', zh: '思考中' },
        { id: 'speaking', en: 'Speaking', zh: '朗读中' },
      ];
      const curLabel = modes.find((m) => m.id === state.gptMode) || modes[0];
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'ChatGPT · 合成层呼吸语音球体 (transform / opacity)' : 'ChatGPT · Compositor Voice Orb (transform / opacity)'}</span>
          <span class="sig-hint">${isZh ? '三态无缝平滑切换，减弱动效自动冻结脉冲' : 'Zero-reflow state breath; freezes under No Motion'}</span>
        </div>
        <div class="gpt-orb-stage">
          <div style="display:flex;align-items:center;gap:14px;min-width:0">
            <div id="gptOrbWrap" class="gpt-orb-wrap" data-mode="${escHtml(state.gptMode)}">
              <span class="gpt-orb-ring" aria-hidden="true"></span>
              <span class="gpt-orb" aria-hidden="true"></span>
            </div>
            <div class="min-w-0">
              <strong id="gptModeLabel" style="font-size:13.5px;display:block">${isZh ? curLabel.zh : curLabel.en}</strong>
              <span class="sig-hint">${isZh ? '纯合成层驱动，不触发盒阴影或宽高重绘' : 'Compositor-only scale waves · zero box-shadow churn'}</span>
            </div>
          </div>
          <div class="seg-group" role="group" aria-label="Voice mode state">
            ${modes.map((m) => `<button type="button" class="seg-btn${m.id === state.gptMode ? ' is-active' : ''}" data-gpt-mode="${m.id}">${escHtml(isZh ? m.zh : m.en)}</button>`).join('')}
          </div>
        </div>
      `;
      box.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-gpt-mode]');
        if (!btn) return;
        state.gptMode = btn.getAttribute('data-gpt-mode');
        $('#gptOrbWrap').setAttribute('data-mode', state.gptMode);
        const rec = modes.find((m) => m.id === state.gptMode);
        $('#gptModeLabel').textContent = isZh ? rec.zh : rec.en;
        for (const b of box.querySelectorAll('[data-gpt-mode]')) b.classList.toggle('is-active', b === btn);
      });
      return;
    }

    if (brand.id === 'perplexity') {
      const steps = isZh
        ? ['1. 检索查询', '2. 精读 12 个来源', '3. 综合生成答案']
        : ['1. Searching', '2. Reading 12 sources', '3. Synthesizing'];
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Perplexity · 多阶段溯源管线 + 引用角标弹卡' : 'Perplexity · Stage Pipeline + Grounded Citations'}</span>
          <span class="sig-hint">${isZh ? '点击 [1][2] 在原文零位移的前提下展开来源摘要' : 'Click [1][2] to inspect sources with 0px prose shift'}</span>
        </div>
        <div class="pplx-wrap">
          <div class="pplx-steps">
            ${steps.map((lbl, idx) => `<button type="button" class="pplx-step${idx <= state.pplxStep ? ' is-done' : ''}" data-pplx-step="${idx}">${escHtml(lbl)}</button>`).join('')}
          </div>
          <div class="pplx-answer">
            ${isZh
              ? 'MOTION.md 与 DESIGN.md 严格正交：视觉 Token 保留原貌，仅补齐动效时长与克制规范'
              : 'MOTION.md stays orthogonal to DESIGN.md: preserving palette tokens while enforcing physics'}
            <button type="button" class="pplx-cite-btn" data-pplx-cite="1" aria-expanded="false">[1]</button>
            ${isZh ? '，并且用静态审计守住 0 个 transition: all' : ' with zero transition: all drift'}
            <button type="button" class="pplx-cite-btn" data-pplx-cite="2" aria-expanded="false">[2]</button>.
          </div>
          <div id="pplxCiteCard" class="pplx-cite-card" hidden></div>
        </div>
      `;
      const cites = {
        1: isZh ? '来源 [1] SPEC.md v1.1 · 定义 6 轴微交互与 4 轴宏观契约，严格正交继承 ./DESIGN.md' : 'Source [1] SPEC.md v1.1 · Orthogonal timing & physics contract complementing ./DESIGN.md.',
        2: isZh ? '来源 [2] MotionKit Linter · 18 条零依赖静态规则守住 100/100 工艺基线' : 'Source [2] MotionKit Linter · 18 deterministic static checks keeping Craft Score 100/100.',
      };
      box.addEventListener('click', (e) => {
        const sBtn = e.target.closest('[data-pplx-step]');
        if (sBtn) {
          state.pplxStep = Number(sBtn.getAttribute('data-pplx-step'));
          for (const b of box.querySelectorAll('[data-pplx-step]')) {
            b.classList.toggle('is-done', Number(b.getAttribute('data-pplx-step')) <= state.pplxStep);
          }
          return;
        }
        const cBtn = e.target.closest('[data-pplx-cite]');
        if (cBtn) {
          const cid = cBtn.getAttribute('data-pplx-cite');
          const card = $('#pplxCiteCard');
          const sameOpen = !card.hidden && card.getAttribute('data-open-cite') === cid;
          card.hidden = sameOpen;
          card.setAttribute('data-open-cite', sameOpen ? '' : cid);
          card.textContent = cites[cid];
        }
      });
      return;
    }

    if (brand.id === 'cursor') {
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Cursor · 0ms 行内 Diff 采纳/拒绝微闪（行号纹丝不动）' : 'Cursor · Crisp Inline Diff Accept / Reject Flash'}</span>
          <span class="sig-hint">${isZh ? '采纳闪一瞬克制绿晕，绝不晃动代码行' : 'Semantic flash on accept/reject with 0px line jump'}</span>
        </div>
        <div id="curDiffBox" class="cur-diff-box">
          <span class="cur-line is-del">- transition: all 300ms ease;</span>
          <span class="cur-line is-add">+ transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1), opacity 140ms ease-out;</span>
        </div>
        <div class="apple-pill-row">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button id="curAcceptBtn" type="button" class="stage-btn">${isZh ? '⌘Y 采纳 Diff' : '⌘Y Accept'}</button>
            <button id="curRejectBtn" type="button" class="stage-btn">${isZh ? '⌘N 拒绝' : '⌘N Reject'}</button>
          </div>
          <span id="curStatus" class="sig-hint" style="font-variant-numeric:tabular-nums">${isZh ? '等待审阅 1 处改动' : 'Pending 1 hunk'}</span>
        </div>
      `;
      const flashDiff = (ok) => {
        const diffBox = $('#curDiffBox');
        diffBox.classList.remove('is-flash-ok', 'is-flash-no');
        void diffBox.offsetWidth;
        if (!state.rawMode) diffBox.classList.add(ok ? 'is-flash-ok' : 'is-flash-no');
        $('#curStatus').textContent = ok
          ? (isZh ? '✓ 已采纳（190ms 零行跳）' : '✓ Accepted (0px jump)')
          : (isZh ? '已拒绝还原' : 'Rejected cleanly');
        pushToast(ok ? (isZh ? 'Cursor · ⌘Y 已采纳改动' : 'Cursor · Diff accepted') : (isZh ? 'Cursor · ⌘N 已拒绝改动' : 'Cursor · Diff rejected'));
      };
      $('#curAcceptBtn').addEventListener('click', () => flashDiff(true));
      $('#curRejectBtn').addEventListener('click', () => flashDiff(false));
      return;
    }

    if (brand.id === 'v0') {
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'v0 · 去模糊生成显影 + 0ms Preview/Code 切换' : 'v0 · Blur-to-Sharp Emergence + 0ms View Swap'}</span>
          <span class="sig-hint">${isZh ? '仅重新生成时显影，切换源码坚持 0ms' : 'Materializes on generate; Preview/Code swaps at 0ms'}</span>
        </div>
        <div class="apple-pill-row">
          <div class="seg-group" role="tablist" aria-label="v0 views">
            <button type="button" class="seg-btn${state.v0Mode === 'preview' ? ' is-active' : ''}" data-v0-tab="preview">${isZh ? '预览 Preview' : 'Preview'}</button>
            <button type="button" class="seg-btn${state.v0Mode === 'code' ? ' is-active' : ''}" data-v0-tab="code">${isZh ? '源码 Code' : 'Code'}</button>
          </div>
          <button id="v0RegenBtn" type="button" class="stage-btn">${isZh ? '重新显影生成 ↻' : 'Regenerate ↻'}</button>
        </div>
        <div id="v0Card" class="v0-card">
          ${state.v0Mode === 'preview'
            ? (isZh ? '已生成按钮组件 · 单击上方「预览 / 源码」感受 0ms 瞬切，点「重新显影」体验 blur(8px)→清晰。' : 'Synthesized component ready · toggle Preview/Code at 0ms or click Regenerate for blur-to-sharp emergence.')
            : '<code>transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out;</code>'}
        </div>
      `;
      box.addEventListener('click', (e) => {
        const tab = e.target.closest('[data-v0-tab]');
        if (tab) {
          state.v0Mode = tab.getAttribute('data-v0-tab');
          for (const b of box.querySelectorAll('[data-v0-tab]')) b.classList.toggle('is-active', b === tab);
          $('#v0Card').innerHTML = state.v0Mode === 'preview'
            ? (isZh ? '已生成按钮组件 · 单击上方「预览 / 源码」感受 0ms 瞬切，点「重新显影」体验 blur(8px)→清晰。' : 'Synthesized component ready · toggle Preview/Code at 0ms or click Regenerate for blur-to-sharp emergence.')
            : '<code>transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out;</code>';
          return;
        }
        if (e.target.closest('#v0RegenBtn')) {
          const card = $('#v0Card');
          card.classList.remove('is-materializing');
          void card.offsetWidth;
          if (!state.rawMode) card.classList.add('is-materializing');
        }
      });
      return;
    }

    if (brand.id === 'framer') {
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Framer · 1:1 滚动进度驱动 + <=45ms 交错叙事卡' : 'Framer · 1:1 Scroll Scrub + Capped <=45ms Stagger'}</span>
          <span class="sig-hint">${isZh ? '拖动滑块模拟滚屏进度，观察合成层位移与错峰' : 'Scrub slider to feel compositor-only scroll choreography'}</span>
        </div>
        <div class="framer-scrub-bar">
          <label class="sig-hint" for="framerRange">${isZh ? '滚动进度' : 'Scroll'}</label>
          <input id="framerRange" class="framer-range" type="range" min="0" max="100" value="${state.framerScrub}" />
          <span id="framerPct" class="sig-hint" style="font-variant-numeric:tabular-nums">${state.framerScrub}%</span>
        </div>
        <div id="framerCards" class="framer-cards">
          <div class="framer-card" data-fc-idx="0"><strong>01 · Hero</strong><div class="sig-hint">${isZh ? '首屏 t=0 立现' : 'Visible at t=0'}</div></div>
          <div class="framer-card" data-fc-idx="1"><strong>02 · Scroll</strong><div class="sig-hint">${isZh ? '交错 +45ms' : '+45ms stagger'}</div></div>
          <div class="framer-card" data-fc-idx="2"><strong>03 · Proof</strong><div class="sig-hint">${isZh ? '仅揭示一次' : 'Once-only'}</div></div>
        </div>
      `;
      const applyScrub = (val) => {
        state.framerScrub = val;
        $('#framerPct').textContent = `${val}%`;
        const p = val / 100;
        for (const card of box.querySelectorAll('.framer-card')) {
          const idx = Number(card.getAttribute('data-fc-idx'));
          const local = state.rawMode ? 1 : Math.max(0, Math.min(1, (p - idx * 0.14) / 0.65));
          card.style.setProperty('--fc-p', local.toFixed(2));
        }
      };
      applyScrub(state.framerScrub);
      $('#framerRange').addEventListener('input', (e) => applyScrub(Number(e.target.value)));
      return;
    }

    if (brand.id === 'arc') {
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Arc · Peek 景深预览（父画布缩退至 scale(0.95)）' : 'Arc · Framed Peek Depth (Parent Canvas -> scale 0.95)'}</span>
          <span class="sig-hint">${isZh ? '打开 Peek 时主画布丝滑后退让出前后景深' : 'Foreground Peek smoothly recedes parent canvas to 0.95'}</span>
        </div>
        <div id="arcCanvas" class="arc-canvas">
          <div class="min-w-0">
            <strong class="truncate" style="display:block;font-size:13px">${isZh ? '工作空间 · Space: 设计工程' : 'Space · Design Engineering'}</strong>
            <span class="sig-hint">${isZh ? '点击右侧在当前空间中浮起 Peek 卡片' : 'Click Peek to inspect link with spatial depth'}</span>
          </div>
          <button id="arcPeekBtn" type="button" class="stage-btn">${isZh ? '打开 Peek 预览 ↗' : 'Open Peek ↗'}</button>
        </div>
        <div id="arcPeekOverlay" class="arc-peek-overlay" inert>
          <div class="arc-peek-card" role="dialog" aria-modal="true" aria-label="Arc Peek preview">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">
              <strong style="font-size:13.5px">${isZh ? 'Peek 空间预览卡' : 'Arc Peek Preview'}</strong>
              <button id="arcPeekCloseBtn" type="button" class="toast-close" aria-label="${isZh ? '关闭预览' : 'Close Peek'}">×</button>
            </div>
            <p class="sig-hint" style="margin:0">${isZh ? '注意底层父工作区已平滑后退为 scale(0.95)，按 Esc 一键无条件返回原焦点。' : 'Notice the parent workspace cleanly receded to scale(0.95). Press Esc to restore focus.'}</p>
          </div>
        </div>
      `;
      const canvas = $('#arcCanvas');
      const overlay = $('#arcPeekOverlay');
      const openBtn = $('#arcPeekBtn');
      const setPeek = (open, restore = false) => {
        state.arcPeekOpen = open;
        canvas.classList.toggle('is-peeking', open);
        overlay.classList.toggle('is-open', open);
        if (open) {
          overlay.removeAttribute('inert');
          $('#arcPeekCloseBtn').focus();
        } else {
          overlay.setAttribute('inert', '');
          if (restore) openBtn.focus();
        }
      };
      openBtn.addEventListener('click', () => setPeek(true));
      $('#arcPeekCloseBtn').addEventListener('click', () => setPeek(false, true));
      overlay.addEventListener('click', (e) => { if (e.target === overlay) setPeek(false, true); });
      return;
    }

    if (brand.id === 'things') {
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Things 3 · 待办卡片行内展开 + 清脆复选框微爆' : 'Things 3 · Inline Card Unfold + Tactile Checkbox'}</span>
          <span class="sig-hint">${isZh ? '勾选不立即藏行防误触，点标题行内展开详情' : 'Tap checkbox for spring tick; tap title to unfold inline card'}</span>
        </div>
        <div id="thingsItem" class="things-item${state.thingsOpen ? ' is-open' : ''}">
          <div class="things-head">
            <button id="thingsCheckBtn" type="button" class="things-check${state.thingsDone ? ' is-checked' : ''}" aria-pressed="${state.thingsDone ? 'true' : 'false'}" aria-label="${isZh ? '完成待办' : 'Toggle task done'}">${state.thingsDone ? '✓' : ''}</button>
            <button id="thingsRowBtn" type="button" class="things-row-btn" aria-expanded="${state.thingsOpen ? 'true' : 'false'}" aria-controls="thingsPanel">${isZh ? '整理 MOTION.md v1.1 场景索引并发布' : 'Ship MOTION.md v1.1 scenario contract'}</button>
          </div>
          <div id="thingsPanel" class="acc-grid${state.thingsOpen ? ' is-open' : ''}"${state.thingsOpen ? '' : ' inert'}>
            <div class="acc-inner">
              <div class="acc-body">${isZh ? '通过 grid-template-rows: 0fr→1fr 原地展开备注与截止日，上下列表位置平滑顺延零突变。' : 'Unfolds notes inline via grid-template-rows + subtle card shadow without losing list context.'}</div>
            </div>
          </div>
        </div>
      `;
      $('#thingsCheckBtn').addEventListener('click', (e) => {
        const btn = e.currentTarget;
        state.thingsDone = !state.thingsDone;
        btn.classList.toggle('is-checked', state.thingsDone);
        btn.setAttribute('aria-pressed', state.thingsDone ? 'true' : 'false');
        btn.textContent = state.thingsDone ? '✓' : '';
        btn.classList.remove('is-pop');
        void btn.offsetWidth;
        if (!state.rawMode) btn.classList.add('is-pop');
      });
      $('#thingsRowBtn').addEventListener('click', () => {
        state.thingsOpen = !state.thingsOpen;
        $('#thingsItem').classList.toggle('is-open', state.thingsOpen);
        $('#thingsRowBtn').setAttribute('aria-expanded', state.thingsOpen ? 'true' : 'false');
        const panel = $('#thingsPanel');
        panel.classList.toggle('is-open', state.thingsOpen);
        if (state.thingsOpen) panel.removeAttribute('inert');
        else panel.setAttribute('inert', '');
      });
      return;
    }

    if (brand.id === 'tiktok') {
      const reels = isZh
        ? [
            { tag: '#设计工程', title: '1:1 跟手全屏纵滑吸附翻页', cls: 'r1' },
            { tag: '#微交互', title: '0ms 乐观点赞连发爆裂红心', cls: 'r2' },
            { tag: '#60fps', title: 'c=0.55 首尾橡胶阻尼越界回弹', cls: 'r3' },
          ]
        : [
            { tag: '#design-engineering', title: '1:1 Velocity-Snap Vertical Feed', cls: 'r1' },
            { tag: '#micro-interactions', title: '0ms Optimistic Heart Burst Tap', cls: 'r2' },
            { tag: '#60fps', title: 'Hyperbolic c=0.55 Feed Boundary', cls: 'r3' },
          ];
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? '抖音 / TikTok · 全屏吸附翻页 + 0ms 连击爆裂红心' : 'TikTok · Vertical Snap Paging + 0ms Heart Burst'}</span>
          <span class="sig-hint">${isZh ? '上下切条看 320ms 阻尼落页，狂点右侧红心即时计分' : 'Cycle vertical reels & tap heart for 0ms optimistic pop'}</span>
        </div>
        <div class="tt-shell">
          <div class="tt-viewport">
            <div id="ttTrack" class="tt-track" style="--tt-idx:${state.ttIdx % reels.length}">
              ${reels.map((r) => `<div class="tt-reel ${r.cls}"><span class="sig-hint" style="color:rgba(255,255,255,0.78)">${escHtml(r.tag)}</span><strong>${escHtml(r.title)}</strong></div>`).join('')}
            </div>
          </div>
          <div class="tt-side-col">
            <button id="ttHeartBtn" type="button" class="heart-btn${state.ttLiked ? ' is-liked' : ''}" aria-pressed="${state.ttLiked ? 'true' : 'false'}">
              <span class="heart-icon" aria-hidden="true">♥</span>
              <span id="ttLikesNum">${state.ttLikes}</span>
            </button>
            <div style="display:flex;gap:6px">
              <button id="ttPrevBtn" type="button" class="stage-btn" aria-label="${isZh ? '上一条' : 'Previous reel'}">↑</button>
              <button id="ttNextBtn" type="button" class="stage-btn" aria-label="${isZh ? '下一条' : 'Next reel'}">↓</button>
            </div>
          </div>
        </div>
      `;
      $('#ttPrevBtn').addEventListener('click', () => {
        state.ttIdx = (state.ttIdx - 1 + reels.length) % reels.length;
        $('#ttTrack').style.setProperty('--tt-idx', String(state.ttIdx));
      });
      $('#ttNextBtn').addEventListener('click', () => {
        state.ttIdx = (state.ttIdx + 1) % reels.length;
        $('#ttTrack').style.setProperty('--tt-idx', String(state.ttIdx));
      });
      $('#ttHeartBtn').addEventListener('click', (e) => {
        const btn = e.currentTarget;
        state.ttLiked = true;
        state.ttLikes += 1;
        btn.classList.add('is-liked');
        btn.setAttribute('aria-pressed', 'true');
        $('#ttLikesNum').textContent = String(state.ttLikes);
        btn.classList.remove('is-pop');
        void btn.offsetWidth;
        if (!state.rawMode) btn.classList.add('is-pop');
      });
      return;
    }

    if (brand.id === 'telegram') {
      const seed = isZh ? '120fps 消息上飞弹性落位已就绪 ✓' : '120fps spring bubble trajectory active ✓';
      if (!state.tgMsgs.length) state.tgMsgs = [seed];
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? 'Telegram · 消息气泡弹性发送 + Reaction 微爆' : 'Telegram · Elastic Bubble Launch + Reaction Pop'}</span>
          <span class="sig-hint">${isZh ? '点击发送 0ms 乐观上屏带弹性落位（顶部操作看毛玻璃菜单）' : 'Send launches bubble immediately; open Actions for spring-glass'}</span>
        </div>
        <div id="tgThread" class="tg-thread">
          ${state.tgMsgs.map((m) => `<div class="tg-bubble">${escHtml(m)}</div>`).join('')}
        </div>
        <div class="apple-pill-row">
          <button id="tgSendBtn" type="button" class="stage-btn">${isZh ? '发送新气泡 ↑' : 'Send Bubble ↑'}</button>
          <button id="tgReactBtn" type="button" class="heart-btn${state.tgReacted ? ' is-liked' : ''}" aria-pressed="${state.tgReacted ? 'true' : 'false'}">
            <span class="heart-icon" aria-hidden="true">🔥</span>
            <span id="tgReactNum">${state.tgReact}</span>
          </button>
        </div>
      `;
      const thread = $('#tgThread');
      thread.scrollTop = thread.scrollHeight;
      $('#tgSendBtn').addEventListener('click', () => {
        const msg = isZh ? `第 ${state.tgMsgs.length + 1} 条实时消息 · 220ms 弹簧入列` : `Message #${state.tgMsgs.length + 1} · 220ms spring launch`;
        state.tgMsgs.push(msg);
        if (state.tgMsgs.length > 5) state.tgMsgs.shift();
        const b = document.createElement('div');
        b.className = 'tg-bubble';
        b.textContent = msg;
        thread.appendChild(b);
        while (thread.children.length > 4) thread.firstElementChild.remove();
        thread.scrollTop = thread.scrollHeight;
      });
      $('#tgReactBtn').addEventListener('click', (e) => {
        const btn = e.currentTarget;
        state.tgReacted = !state.tgReacted;
        state.tgReact += state.tgReacted ? 1 : -1;
        btn.classList.toggle('is-liked', state.tgReacted);
        btn.setAttribute('aria-pressed', state.tgReacted ? 'true' : 'false');
        $('#tgReactNum').textContent = String(state.tgReact);
        btn.classList.remove('is-pop');
        void btn.offsetWidth;
        if (!state.rawMode) btn.classList.add('is-pop');
      });
      return;
    }

    if (brand.id === 'lark') {
      const stages = isZh ? ['待处理 · Todo', '协同完成 · Done'] : ['In Progress', 'Completed'];
      const curCol = state.larkStage % 2;
      box.innerHTML = `
        <div class="sig-head">
          <span class="sig-title">${isZh ? '飞书 Lark · 看板跨列流转 + 360ms 协同更新微闪' : 'Lark · Kanban Move + 360ms Live-Sync Cell Flash'}</span>
          <span class="sig-hint">${isZh ? '状态流转后触发淡蓝浅晕提示他人改动，零弹跳' : 'Brief blue tint flash marks remote/status update with zero bounce'}</span>
        </div>
        <div class="lark-cols">
          ${stages.map((colTitle, cIdx) => `
            <div class="lark-col">
              <div class="lark-col-head">${escHtml(colTitle)}</div>
              ${cIdx === curCol
                ? `<div id="larkLiveCard" class="lark-card min-w-0"><div class="truncate">${isZh ? '多维表格 · 动效验收单 #18' : 'Base · Motion Audit #18'}</div></div>`
                : `<div class="sig-hint">${isZh ? '点击下方流转到此列' : 'Click Move to transfer here'}</div>`}
            </div>
          `).join('')}
        </div>
        <div class="apple-pill-row">
          <button id="larkMoveBtn" type="button" class="stage-btn">${isZh ? '跨列流转并触发协同微闪 →' : 'Move Column + Live Flash →'}</button>
        </div>
      `;
      $('#larkMoveBtn').addEventListener('click', () => {
        state.larkStage = (state.larkStage + 1) % 2;
        renderSignatureModule(brand);
        const card = $('#larkLiveCard');
        if (card && !state.rawMode) card.classList.add('is-live-flash');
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

  function applySlotButtonState(btn, prevState, nextState) {
    if (!btn) return;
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

  function setStateButton(nextState) {
    const btn = $('#demoStateBtn');
    const prevState = state.sbState;
    state.sbState = nextState;
    applySlotButtonState(btn, prevState, nextState);
  }

  function setStdFormButton(nextState) {
    const btn = $('#stdFormSubmitBtn');
    const prevState = state.stdFormBtnState;
    state.stdFormBtnState = nextState;
    applySlotButtonState(btn, prevState, nextState);
  }

  function clearStdFormTimers() {
    while (state.stdFormTimers.length) clearTimeout(state.stdFormTimers.pop());
    clearTimeout(state.stdUploadTimer);
    state.stdUploadTimer = null;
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
    const brand = getActiveItem();
    const mech = brand.mechanics || {};
    const mult = state.slowMo ? 2 : 1;
    const minLoading = state.rawMode ? 80 : 420 * mult;
    setStateButton('loading');

    const t1 = setTimeout(() => {
      const btn = $('#demoStateBtn');
      if (!btn || !btn.isConnected) return;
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
      const cfMenu = $('#cfPopMenu');
      const cfBtn = $('#cfPopBtn');
      if (cfMenu && cfMenu.classList.contains('is-open') && !e.target.closest('#cfPopWrap')) {
        cfMenu.classList.remove('is-open');
        cfMenu.setAttribute('aria-hidden', 'true');
        cfBtn?.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (popMenu.classList.contains('is-open')) { e.preventDefault(); setPopOpen(false, true); }
      const arcOv = $('#arcPeekOverlay');
      if (arcOv && arcOv.classList.contains('is-open')) {
        e.preventDefault();
        state.arcPeekOpen = false;
        $('#arcCanvas')?.classList.remove('is-peeking');
        arcOv.classList.remove('is-open');
        arcOv.setAttribute('inert', '');
        $('#arcPeekBtn')?.focus();
      }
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
      const cfMenu = $('#cfPopMenu');
      if (cfMenu && cfMenu.classList.contains('is-open')) {
        e.preventDefault();
        cfMenu.classList.remove('is-open');
        cfMenu.setAttribute('aria-hidden', 'true');
        const cfBtn = $('#cfPopBtn');
        cfBtn?.setAttribute('aria-expanded', 'false');
        cfBtn?.focus();
      }
      const catPeekOv = $('#catPeekOverlay');
      if (catPeekOv && catPeekOv.classList.contains('is-open')) {
        e.preventDefault();
        $('#catPeekCanvas')?.classList.remove('is-peeking');
        catPeekOv.classList.remove('is-open');
        catPeekOv.setAttribute('inert', '');
        $('#catPeekBtn')?.focus();
      }
      const catSheetOv = $('#catSheetOverlay');
      if (catSheetOv && catSheetOv.classList.contains('is-open')) {
        e.preventDefault();
        catSheetOv.classList.remove('is-open');
        catSheetOv.setAttribute('inert', '');
        $('#catSheetBtn')?.focus();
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

    initStandardLabWidgets();
  }

  function setStdErrorOpen(open) {
    state.stdErrOpen = open;
    const grid = $('#stdEmailErrGrid');
    const inp = $('#stdEmailInput');
    if (grid) {
      grid.classList.toggle('is-open', open);
      if (open) grid.removeAttribute('inert');
      else grid.setAttribute('inert', '');
    }
    if (inp) inp.classList.toggle('is-error', open);
  }

  function applySelectedSurface(val) {
    state.stdSelectedSurface = val;
    const lbl = $('#stdSelectVal');
    if (lbl) lbl.textContent = val;
    for (const opt of $$('#stdSelectMenu [data-val]')) {
      const on = opt.getAttribute('data-val') === val;
      opt.classList.toggle('is-selected', on);
      opt.setAttribute('aria-selected', on ? 'true' : 'false');
    }
    for (const opt of $$('#stdActionSheet [data-val]')) {
      opt.classList.toggle('is-selected', opt.getAttribute('data-val') === val);
    }
  }

  function initStandardLabWidgets() {
    setStdFormButton('idle');

    $('#stagePlatformSwitch')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-platform]');
      if (!btn) return;
      state.platform = btn.getAttribute('data-platform') || 'web';
      syncPlatformUi();
    });

    $('#stageLabTabs')?.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-lab-tab]');
      if (!tab) return;
      state.labTab = tab.getAttribute('data-lab-tab') || 'forms';
      if (state.viewMode === 'standard') {
        state.stdRailKey = state.labTab;
        renderDirectory();
      }
      syncLabTabUi();
      if (state.labTab === 'data') renderStdMiniBars();
    });

    $('#stdSwitchBtn')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const checked = btn.getAttribute('aria-checked') === 'true';
      btn.setAttribute('aria-checked', checked ? 'false' : 'true');
    });

    $('#stdSelectBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.platform === 'mobile') {
        closeStdSelectMenu();
        openMobileActionSheet();
      } else {
        const menu = $('#stdSelectMenu');
        const open = !menu?.classList.contains('is-open');
        menu?.classList.toggle('is-open', open);
        menu?.setAttribute('aria-hidden', open ? 'false' : 'true');
        e.currentTarget.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    });

    $('#stdSelectMenu')?.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-val]');
      if (!opt) return;
      applySelectedSurface(opt.getAttribute('data-val'));
      closeStdSelectMenu();
      pushToast(`Selected ${state.stdSelectedSurface}`);
    });

    $('#stdActionSheetScrim')?.addEventListener('click', (e) => {
      const opt = e.target.closest('.std-sheet-opt[data-val]');
      if (opt) {
        applySelectedSurface(opt.getAttribute('data-val'));
        closeMobileActionSheet(true);
        pushToast(`Mobile Sheet → ${state.stdSelectedSurface}`);
        return;
      }
      if (e.target.id === 'stdActionSheetScrim' || e.target.closest('#stdSheetCloseBtn')) {
        closeMobileActionSheet(true);
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.std-select-box')) closeStdSelectMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if ($('#stdSelectMenu')?.classList.contains('is-open')) {
        e.preventDefault();
        closeStdSelectMenu();
        $('#stdSelectBtn')?.focus();
      }
      if ($('#stdActionSheetScrim') && !$('#stdActionSheetScrim').hidden) {
        e.preventDefault();
        closeMobileActionSheet(true);
      }
      if ($('#stdCmdHud') && !$('#stdCmdHud').hidden) {
        e.preventDefault();
        $('#stdCmdHud').hidden = true;
        $('#stdCmdBtn')?.focus();
      }
    });

    $('#stdSlider')?.addEventListener('input', (e) => {
      const out = $('#stdSliderReadout');
      if (out) out.textContent = `${e.target.value}ms`;
    });

    const updateStepper = (delta) => {
      state.stdStepCount = Math.max(1, Math.min(9, state.stdStepCount + delta));
      const valEl = $('#stdStepVal');
      if (valEl) valEl.textContent = String(state.stdStepCount);
    };
    $('#stdStepMinus')?.addEventListener('click', () => updateStepper(-1));
    $('#stdStepPlus')?.addEventListener('click', () => updateStepper(1));

    $('#stdDropzoneBtn')?.addEventListener('click', () => {
      const dz = $('#stdDropzoneBtn');
      const fill = $('#stdUploadFill');
      const pctEl = $('#stdDzPct');
      const titleEl = $('#stdDzTitle');
      if (!dz || !fill) return;
      clearTimeout(state.stdUploadTimer);
      const isZh = state.lang === 'zh';
      const steps = [0.28, 0.64, 1];
      let idx = 0;
      dz.classList.add('is-uploading');
      fill.style.setProperty('--upload-p', '0.08');
      if (pctEl) pctEl.textContent = '8%';
      const tick = () => {
        if (!dz.isConnected) return;
        const p = steps[idx++];
        fill.style.setProperty('--upload-p', String(p));
        if (pctEl) pctEl.textContent = `${Math.round(p * 100)}%`;
        if (idx < steps.length) {
          state.stdUploadTimer = setTimeout(tick, state.rawMode ? 30 : 200);
        } else {
          if (titleEl) titleEl.textContent = isZh ? '✓ MOTION.md 已上传（纯 scaleX 零重排）' : '✓ MOTION.md uploaded (pure scaleX)';
          state.stdUploadTimer = setTimeout(() => {
            if (!dz.isConnected) return;
            dz.classList.remove('is-uploading');
            fill.style.setProperty('--upload-p', '0');
            if (pctEl) pctEl.textContent = '0%';
            if (titleEl) titleEl.textContent = t('std_dz_idle');
          }, 1500);
        }
      };
      state.stdUploadTimer = setTimeout(tick, state.rawMode ? 20 : 120);
    });

    const setStdDirty = (dirty) => {
      state.stdDirty = dirty;
      const bar = $('#stdDirtyBar');
      if (bar) bar.hidden = !dirty;
    };

    $('#stdCondCheck')?.addEventListener('change', (e) => {
      const open = Boolean(e.target.checked);
      const grid = $('#stdCondGrid');
      if (grid) {
        grid.classList.toggle('is-open', open);
        if (open) grid.removeAttribute('inert');
        else grid.setAttribute('inert', '');
      }
      setStdDirty(true);
    });

    $('#stdRatingGroup')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-star]');
      if (!btn) return;
      const val = Number(btn.getAttribute('data-star')) || 4;
      state.stdRating = val;
      for (const s of $$('#stdRatingGroup .std-star-btn')) {
        const n = Number(s.getAttribute('data-star'));
        s.classList.toggle('is-on', n <= val);
        s.classList.remove('is-pop');
      }
      if (!state.rawMode) {
        void btn.offsetWidth;
        btn.classList.add('is-pop');
      }
      setStdDirty(true);
    });

    $('#stdDirtyDiscardBtn')?.addEventListener('click', () => {
      setStdDirty(false);
      pushToast(state.lang === 'zh' ? '已放弃未保存更改' : 'Discarded unsaved changes');
    });

    $('#stdDirtySaveBtn')?.addEventListener('click', () => {
      setStdDirty(false);
      pushToast(state.lang === 'zh' ? '✓ 已保存表单配置（底部挽留条收起）' : '✓ Saved changes (dirty bar dismissed)');
    });

    $('#stdEmailInput')?.addEventListener('input', (e) => {
      if (state.stdErrOpen && e.target.value.includes('@')) setStdErrorOpen(false);
      setStdDirty(true);
    });
    $('#stdSlider')?.addEventListener('change', () => setStdDirty(true));
    $('#stdCheckInput')?.addEventListener('change', () => setStdDirty(true));

    $('#stdFormErrBtn')?.addEventListener('click', () => {
      setStdErrorOpen(!state.stdErrOpen);
      if (state.stdErrOpen && (state.platform === 'mobile' || state.stdKbOpen)) {
        const topErr = $('#stdTopErrBanner');
        if (topErr) topErr.hidden = false;
      } else if (!state.stdErrOpen) {
        const topErr = $('#stdTopErrBanner');
        if (topErr) topErr.hidden = true;
      }
    });

    $('#stdTopErrCloseBtn')?.addEventListener('click', () => {
      const topErr = $('#stdTopErrBanner');
      if (topErr) topErr.hidden = true;
    });

    // Morphing Cart Stepper (+ -> - 1 +)
    const syncStdMorph = (qty) => {
      state.stdMorphQty = Math.max(0, Math.min(9, qty));
      const el = $('#stdMorphStepper');
      const valEl = $('#stdMorphVal');
      if (el) el.setAttribute('data-qty', String(state.stdMorphQty));
      if (valEl) valEl.textContent = String(state.stdMorphQty);
    };
    $('#stdMorphPlus')?.addEventListener('click', () => { syncStdMorph(state.stdMorphQty + 1); setStdDirty(true); });
    $('#stdMorphMinus')?.addEventListener('click', () => { syncStdMorph(state.stdMorphQty - 1); setStdDirty(true); });

    // Simulated Mobile Soft Keyboard + Keyboard-Docked Accessory Bar
    const syncStdKb = (open) => {
      state.stdKbOpen = open;
      const kb = $('#stdVirtualKb');
      const btn = $('#stdKbToggleBtn');
      if (kb) kb.hidden = !open;
      if (btn) btn.setAttribute('aria-pressed', open ? 'true' : 'false');
    };
    $('#stdKbToggleBtn')?.addEventListener('click', () => syncStdKb(!state.stdKbOpen));
    $('#stdKbDoneBtn')?.addEventListener('click', () => syncStdKb(false));
    $('#stdVirtualKb')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-kb-insert]');
      if (!chip) return;
      const inp = $('#stdEmailInput');
      if (inp) {
        inp.value = `${inp.value.replace(/@.*$/, '')}${chip.getAttribute('data-kb-insert')}`;
        inp.focus();
        setStdDirty(true);
      }
    });

    // 3-Level Half-Screen Region Cascader (WeChat / Taobao pattern)
    const REGION_DATA = {
      '浙江': { '杭州': ['西湖区', '余杭区', '滨江区'], '宁波': ['鄞州区', '海曙区'] },
      '北京': { '北京市': ['朝阳区', '海淀区', '东城区'] },
      '广东': { '深圳': ['南山区', '福田区', '宝安区'], '广州': ['天河区', '越秀区'] },
    };
    const renderStdCascader = () => {
      const crumbsEl = $('#stdCascCrumbs');
      const listEl = $('#stdCascList');
      if (!crumbsEl || !listEl) return;
      const [prov, city, dist] = state.stdCascPath;
      const labels = [
        prov || (state.lang === 'zh' ? '请选择省' : 'Province'),
        city || (state.lang === 'zh' ? '请选择市' : 'City'),
        dist || (state.lang === 'zh' ? '请选择区' : 'District'),
      ];
      crumbsEl.innerHTML = labels
        .slice(0, Math.min(3, state.stdCascLevel + 1))
        .map((lbl, idx) => `<button type="button" class="casc-crumb-btn${idx === state.stdCascLevel ? ' is-active' : ''}" data-casc-lvl="${idx}">${escHtml(lbl)}</button>`)
        .join('');
      let opts = [];
      if (state.stdCascLevel === 0) opts = Object.keys(REGION_DATA);
      else if (state.stdCascLevel === 1) opts = Object.keys(REGION_DATA[prov] || REGION_DATA['浙江']);
      else opts = (REGION_DATA[prov]?.[city]) || REGION_DATA['浙江']['杭州'];
      listEl.innerHTML = opts
        .map((opt) => `<button type="button" class="std-sheet-opt${opt === state.stdCascPath[state.stdCascLevel] ? ' is-selected' : ''}" data-casc-val="${escHtml(opt)}">${escHtml(opt)}</button>`)
        .join('');
    };
    const openStdCascader = () => {
      const scrim = $('#stdCascaderScrim');
      if (!scrim) return;
      state.stdCascLevel = 0;
      renderStdCascader();
      clearTimeout(state.stdCascHideTimer);
      scrim.hidden = false;
      scrim.removeAttribute('inert');
      if (state.rawMode) scrim.classList.add('is-open');
      else {
        scrim.classList.remove('is-open');
        requestAnimationFrame(() => { if (scrim.isConnected && !scrim.hidden) scrim.classList.add('is-open'); });
      }
    };
    const closeStdCascader = (restoreFocus = false) => {
      const scrim = $('#stdCascaderScrim');
      if (!scrim || scrim.hidden) return;
      scrim.classList.remove('is-open');
      scrim.setAttribute('inert', '');
      clearTimeout(state.stdCascHideTimer);
      if (state.rawMode) scrim.hidden = true;
      else state.stdCascHideTimer = setTimeout(() => { if (scrim.isConnected && !scrim.classList.contains('is-open')) scrim.hidden = true; }, 240);
      if (restoreFocus) $('#stdCascaderBtn')?.focus();
    };
    $('#stdCascaderBtn')?.addEventListener('click', openStdCascader);
    $('#stdCascaderScrim')?.addEventListener('click', (e) => {
      const crumb = e.target.closest('[data-casc-lvl]');
      if (crumb) {
        state.stdCascLevel = Number(crumb.getAttribute('data-casc-lvl')) || 0;
        renderStdCascader();
        return;
      }
      const opt = e.target.closest('[data-casc-val]');
      if (opt) {
        const val = opt.getAttribute('data-casc-val');
        if (state.stdCascLevel === 0) {
          const firstCity = Object.keys(REGION_DATA[val])[0];
          state.stdCascPath = [val, firstCity, REGION_DATA[val][firstCity][0]];
          state.stdCascLevel = 1;
          renderStdCascader();
        } else if (state.stdCascLevel === 1) {
          const prov = state.stdCascPath[0];
          state.stdCascPath = [prov, val, REGION_DATA[prov][val][0]];
          state.stdCascLevel = 2;
          renderStdCascader();
        } else {
          state.stdCascPath[2] = val;
          const lbl = $('#stdCascaderVal');
          if (lbl) lbl.textContent = state.stdCascPath.join(' · ');
          closeStdCascader(true);
          setStdDirty(true);
          pushToast(`Region → ${state.stdCascPath.join(' / ')}`);
        }
        return;
      }
      if (e.target.id === 'stdCascaderScrim' || e.target.closest('#stdCascCloseBtn')) closeStdCascader(true);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && $('#stdCascaderScrim') && !$('#stdCascaderScrim').hidden) {
        e.preventDefault();
        closeStdCascader(true);
      }
    });

    $('#stdFormSubmitBtn')?.addEventListener('click', () => {
      if (state.stdFormBtnState === 'loading' || state.stdFormBtnState === 'success') return;
      const inp = $('#stdEmailInput');
      const email = String(inp?.value || '').trim();
      const item = getActiveItem();
      const mult = state.slowMo ? 2 : 1;
      clearStdFormTimers();

      if (!email || !email.includes('@')) {
        setStdErrorOpen(true);
        const btn = $('#stdFormSubmitBtn');
        const errMode = item.mechanics?.error || 'border-flash';
        if (btn && !state.rawMode && errMode !== 'hud-alert') {
          btn.classList.remove(...ERROR_CLASSES);
          void btn.offsetWidth;
          btn.classList.add(`err-${errMode}`);
        }
        pushToast(state.lang === 'zh' ? '请先输入有效邮箱（或继续体验行内 0fr→1fr 校验）' : 'Inline 0fr→1fr validation error shown with 0px layout jump');
        return;
      }

      setStdErrorOpen(false);
      setStdFormButton('loading');
      const tDone = setTimeout(() => {
        if (!$('#stdFormSubmitBtn')?.isConnected) return;
        setStdFormButton('success');
        pushToast(state.lang === 'zh' ? `${item.name_zh || item.name} · 表单零跳变提交通过` : `${item.name} · zero-jump form submit verified`);
        state.stdFormTimers.push(setTimeout(() => {
          if ($('#stdFormSubmitBtn')?.isConnected) setStdFormButton('idle');
        }, 1400));
      }, state.rawMode ? 60 : 420 * mult);
      state.stdFormTimers.push(tDone);
    });

    $('#stdChartSortBtn')?.addEventListener('click', () => {
      state.stdChartSorted = !state.stdChartSorted;
      renderStdMiniBars();
      pushToast(state.lang === 'zh' ? '表格/图表已按 0ms 即时重排' : 'Re-sorted at 0ms (no slow staggered list lag)');
    });

    $('#stdChartReplayBtn')?.addEventListener('click', () => renderStdMiniBars());

    $('#stdDndList')?.addEventListener('click', (e) => {
      const mv = e.target.closest('.std-move-btn');
      if (!mv) return;
      const list = $('#stdDndList');
      const row = mv.closest('.std-dnd-row');
      if (!list || !row) return;
      const dir = Number(mv.getAttribute('data-dir'));
      const sibling = dir < 0 ? row.previousElementSibling : row.nextElementSibling;
      if (!sibling) return;
      if (dir < 0) list.insertBefore(row, sibling);
      else list.insertBefore(sibling, row);
      for (const r of list.querySelectorAll('.std-dnd-row')) r.classList.remove('is-dropped');
      row.classList.add('is-dropped');
      clearTimeout(state.stdDropFlashTimer);
      state.stdDropFlashTimer = setTimeout(() => {
        if (row.isConnected) row.classList.remove('is-dropped');
      }, 650);
    });

    $('#stdCmdBtn')?.addEventListener('click', () => {
      const hud = $('#stdCmdHud');
      if (hud) hud.hidden = !hud.hidden;
    });
    $('#stdCmdCloseBtn')?.addEventListener('click', () => {
      const hud = $('#stdCmdHud');
      if (hud) hud.hidden = true;
    });

    const swipeCard = $('#stdSwipeRow');
    const applySwipeX = (px) => {
      if (swipeCard) swipeCard.style.setProperty('--swipe-x', `${px}px`);
    };
    $('#stdSwipeToggleBtn')?.addEventListener('click', () => {
      state.stdSwipeOpen = !state.stdSwipeOpen;
      applySwipeX(state.stdSwipeOpen ? -112 : 0);
    });
    if (swipeCard) {
      let startX = null;
      swipeCard.addEventListener('pointerdown', (e) => {
        startX = e.clientX;
        swipeCard.classList.add('is-dragging');
        if (swipeCard.setPointerCapture) {
          try { swipeCard.setPointerCapture(e.pointerId); } catch { /* ignore */ }
        }
      });
      swipeCard.addEventListener('pointermove', (e) => {
        if (startX === null) return;
        const dx = Math.max(-124, Math.min(12, e.clientX - startX + (state.stdSwipeOpen ? -112 : 0)));
        applySwipeX(dx);
      });
      const finishSwipe = (e, cancelled) => {
        if (startX === null) return;
        const dx = cancelled ? 0 : (e.clientX - startX);
        swipeCard.classList.remove('is-dragging');
        state.stdSwipeOpen = cancelled ? false : (dx < -40 || (state.stdSwipeOpen && dx < 32));
        applySwipeX(state.stdSwipeOpen ? -112 : 0);
        startX = null;
      };
      swipeCard.addEventListener('pointerup', (e) => finishSwipe(e, false));
      swipeCard.addEventListener('pointercancel', (e) => finishSwipe(e, true));
    }
  }

  /* ========================================================================
     8 Dedicated Category Studios (Zero Boilerplate Controls)
     ======================================================================== */

  function clearCategoryTimers() {
    while (state.catTimers.length) {
      const id = state.catTimers.pop();
      clearTimeout(id);
      clearInterval(id);
    }
  }

  function renderCategoryStudio(pattern) {
    clearCategoryTimers();
    const stageEl = $('#categoryStage');
    if (stageEl) {
      stageEl.removeAttribute('data-popover');
      stageEl.removeAttribute('data-toast');
    }
    const host = $('#categoryStudioBody');
    if (!host || !pattern) return;
    host.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'cat-studio-root';
    box.style.display = 'flex';
    box.style.flexDirection = 'column';
    box.style.gap = '12px';
    host.appendChild(box);
    const isZh = state.lang === 'zh';

    // ---------------- 1. DATA VIZ & CHARTS ----------------
    if (pattern.id === 'data-viz') {
      const datasets = [
        {
          label: 'Q1',
          bars: [0.42, 0.58, 0.52, 0.74, 0.68, 0.86],
          vals: [42, 58, 52, 74, 68, 86],
          kpi: 88.4,
          rows: [
            { m: isZh ? '月度经常性收入 (MRR)' : 'Monthly Recurring (MRR)', v: '$142,800', d: '+12.4%', up: true },
            { m: isZh ? 'P99 接口响应耗时' : 'API P99 Latency', v: '38 ms', d: '-14.2%', up: true },
            { m: isZh ? '核心漏斗转化率' : 'Checkout Conversion', v: '4.62%', d: '+0.38%', up: true },
          ],
        },
        {
          label: 'Q2',
          bars: [0.55, 0.48, 0.72, 0.64, 0.90, 0.78],
          vals: [55, 48, 72, 64, 90, 78],
          kpi: 94.2,
          rows: [
            { m: isZh ? '月度经常性收入 (MRR)' : 'Monthly Recurring (MRR)', v: '$168,450', d: '+17.9%', up: true },
            { m: isZh ? 'P99 接口响应耗时' : 'API P99 Latency', v: '41 ms', d: '+7.8%', up: false },
            { m: isZh ? '核心漏斗转化率' : 'Checkout Conversion', v: '5.14%', d: '+0.52%', up: true },
          ],
        },
        {
          label: 'Q3',
          bars: [0.66, 0.79, 0.84, 0.71, 0.95, 0.98],
          vals: [66, 79, 84, 71, 95, 98],
          kpi: 97.6,
          rows: [
            { m: isZh ? '月度经常性收入 (MRR)' : 'Monthly Recurring (MRR)', v: '$204,920', d: '+21.6%', up: true },
            { m: isZh ? 'P99 接口响应耗时' : 'API P99 Latency', v: '31 ms', d: '-24.3%', up: true },
            { m: isZh ? '核心漏斗转化率' : 'Checkout Conversion', v: '5.89%', d: '+0.75%', up: true },
          ],
        },
      ];
      const months = isZh ? ['1月', '2月', '3月', '4月', '5月', '6月'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      const curDs = datasets[state.dvQuarter % datasets.length];
      let liveRows = curDs.rows.map((r) => ({ ...r }));

      const buildLineD = (vals) => {
        const pts = vals.map((v, idx) => {
          const x = 8 + idx * 40.8;
          const y = 72 - (v / 100) * 60;
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        });
        return `M ${pts.join(' L ')}`;
      };
      const ringDashOffset = (pct) => (201.06 * (1 - pct / 100)).toFixed(2);

      box.innerHTML = `
        <div class="cat-toolbar">
          <div class="seg-group" role="group" aria-label="Dataset quarter selector">
            ${datasets.map((d, idx) => `<button type="button" class="seg-btn${idx === state.dvQuarter % datasets.length ? ' is-active' : ''}" data-dv-q="${idx}">${escHtml(d.label)}</button>`).join('')}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button id="dvReplayBtn" type="button" class="stage-btn">${isZh ? '重播图表生长 ↻' : 'Replay Chart Draw ↻'}</button>
            <button id="dvTickBtn" type="button" class="stage-btn">${isZh ? '模拟实时行情 ⚡' : 'Pulse Live Tick ⚡'}</button>
          </div>
        </div>
        <div class="cat-panel-grid">
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '底线生长柱状图 (bar-grow)' : 'Baseline ScaleY Bar Chart (bar-grow)'}</span>
              <span class="cat-card-note">${isZh ? '仅动 scaleY · 交错 <=35ms' : 'scaleY only · <=35ms stagger'}</span>
            </div>
            <div id="dvBarsStage" class="dv-bars-stage">
              ${curDs.bars.map((ratio, idx) => `
                <div class="dv-bar-col">
                  <span class="dv-bar-val">${curDs.vals[idx]}k</span>
                  <div class="dv-bar-track">
                    <div class="dv-bar-fill${state.rawMode ? '' : ' is-replaying'}" style="--bar-v:${ratio};--bar-delay:${idx * 35}ms"></div>
                  </div>
                  <span class="dv-bar-lbl">${escHtml(months[idx])}</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '描边折线 + KPI 进度环' : 'Path Sparkline + KPI Ring'}</span>
              <span class="cat-card-note">${isZh ? 'stroke-dashoffset 零重排' : 'stroke-dashoffset zero-reflow'}</span>
            </div>
            <div class="dv-line-kpi-row">
              <div class="dv-svg-box">
                <svg class="dv-line-svg" viewBox="0 0 220 80" role="img" aria-label="Trend sparkline chart">
                  <line x1="8" y1="72" x2="212" y2="72" stroke="var(--st-border)" stroke-width="1" />
                  <line x1="8" y1="42" x2="212" y2="42" stroke="var(--st-border)" stroke-dasharray="3 3" stroke-width="1" />
                  <path id="dvLinePath" class="dv-line-path${state.rawMode ? '' : ' is-drawing'}" pathLength="280" d="${buildLineD(curDs.vals)}" style="--line-offset:0" />
                </svg>
                <span id="dvLineCaption" class="cat-card-note" style="font-family:var(--font-mono);font-size:10px">${escHtml(curDs.label)} · ${isZh ? '趋势曲线' : 'Trajectory'}</span>
              </div>
              <div class="dv-ring-wrap">
                <svg class="dv-ring-svg" viewBox="0 0 84 84" role="img" aria-label="KPI target ring">
                  <circle class="dv-ring-bg" cx="42" cy="42" r="32" />
                  <circle id="dvRingFg" class="dv-ring-fg" cx="42" cy="42" r="32" style="--ring-offset:${ringDashOffset(curDs.kpi)}" />
                </svg>
                <div class="dv-ring-center">
                  <span id="dvRingVal" class="dv-ring-val">${curDs.kpi}%</span>
                  <span class="dv-ring-cap">SLA</span>
                </div>
              </div>
            </div>
          </div>
          <div class="cat-card cat-card-full">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '实时数据脉冲表 (cell-flash + tabular-nums)' : 'Live Telemetry Pulse Table (cell-flash + tabular-nums)'}</span>
              <span class="cat-card-note">${isZh ? '更新闪烁 340ms 语义底色，列宽与小数点纹丝不动' : '340ms tint pulse with locked column widths'}</span>
            </div>
            <div id="dvTable" class="dv-table">
              ${liveRows.map((r, rIdx) => `
                <div class="dv-trow" data-dv-row="${rIdx}">
                  <span class="dv-tmetric truncate min-w-0">${escHtml(r.m)}</span>
                  <span class="dv-tnum" data-dv-num="${rIdx}">${escHtml(r.v)}</span>
                  <span class="dv-tdelta ${r.up ? 'is-up' : 'is-down'}" data-dv-delta="${rIdx}">${escHtml(r.d)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      const applyQuarter = (qIdx, replayAnim = false) => {
        state.dvQuarter = qIdx;
        const ds = datasets[qIdx];
        liveRows = ds.rows.map((r) => ({ ...r }));
        for (const b of box.querySelectorAll('[data-dv-q]')) {
          b.classList.toggle('is-active', Number(b.getAttribute('data-dv-q')) === qIdx);
        }
        const fills = box.querySelectorAll('.dv-bar-fill');
        const valEls = box.querySelectorAll('.dv-bar-val');
        fills.forEach((f, idx) => {
          f.style.setProperty('--bar-v', String(ds.bars[idx]));
          valEls[idx].textContent = `${ds.vals[idx]}k`;
          if (replayAnim && !state.rawMode) {
            f.classList.remove('is-replaying');
            void f.offsetWidth;
            f.classList.add('is-replaying');
          }
        });
        const lp = $('#dvLinePath');
        const lc = $('#dvLineCaption');
        if (lc) lc.textContent = `${ds.label} · ${isZh ? '趋势曲线' : 'Trajectory'}`;
        lp.setAttribute('d', buildLineD(ds.vals));
        if (!state.rawMode) {
          lp.classList.remove('is-drawing');
          void lp.offsetWidth;
          lp.classList.add('is-drawing');
        }
        const rf = $('#dvRingFg');
        if (replayAnim && !state.rawMode) {
          rf.style.setProperty('--ring-offset', '201.06');
          void rf.getBoundingClientRect();
        }
        rf.style.setProperty('--ring-offset', ringDashOffset(ds.kpi));
        $('#dvRingVal').textContent = `${ds.kpi}%`;

        liveRows.forEach((r, idx) => {
          const nEl = box.querySelector(`[data-dv-num="${idx}"]`);
          const dEl = box.querySelector(`[data-dv-delta="${idx}"]`);
          if (nEl) nEl.textContent = r.v;
          if (dEl) {
            dEl.textContent = r.d;
            dEl.className = `dv-tdelta ${r.up ? 'is-up' : 'is-down'}`;
          }
        });
      };

      const pulseLiveTick = () => {
        const upMove = Math.random() > 0.35;
        const mrrDelta = upMove ? 1420 + Math.floor(Math.random() * 900) : -(640 + Math.floor(Math.random() * 500));
        const baseMrr = Number(liveRows[0].v.replace(/[^0-9]/g, '')) + mrrDelta;
        const lat = 28 + Math.floor(Math.random() * 19);
        const conv = (4.8 + Math.random() * 1.4).toFixed(2);
        const prev0 = liveRows[0].v;
        const prev1 = liveRows[1].v;
        const prev2 = liveRows[2].v;

        liveRows[0] = { ...liveRows[0], v: `$${baseMrr.toLocaleString('en-US')}`, d: upMove ? '+18.4%' : '-2.1%', up: upMove };
        liveRows[1] = { ...liveRows[1], v: `${lat} ms`, d: lat <= 36 ? '-12.0%' : '+9.4%', up: lat <= 36 };
        liveRows[2] = { ...liveRows[2], v: `${conv}%`, d: Number(conv) >= 5.2 ? '+0.64%' : '-0.18%', up: Number(conv) >= 5.2 };

        const prevs = [prev0, prev1, prev2];
        liveRows.forEach((r, idx) => {
          const nEl = box.querySelector(`[data-dv-num="${idx}"]`);
          const dEl = box.querySelector(`[data-dv-delta="${idx}"]`);
          renderNumberFlow(nEl, r.v, state.rawMode ? '' : prevs[idx]);
          dEl.textContent = r.d;
          dEl.className = `dv-tdelta ${r.up ? 'is-up' : 'is-down'}`;
          if (!state.rawMode) {
            dEl.classList.add(r.up ? 'is-flash-up' : 'is-flash-down');
          }
        });
      };

      box.addEventListener('click', (e) => {
        const qBtn = e.target.closest('[data-dv-q]');
        if (qBtn) {
          applyQuarter(Number(qBtn.getAttribute('data-dv-q')), false);
        }
      });
      $('#dvReplayBtn').addEventListener('click', () => applyQuarter(state.dvQuarter, true));
      $('#dvTickBtn').addEventListener('click', pulseLiveTick);
      return;
    }

    // ---------------- 2. FORMS & VALIDATION ----------------
    if (pattern.id === 'forms-validation') {
      const renderFormsTrackBar = () => `
        <div class="fv-studio-bar">
          <div id="fvStudioModeSwitch" class="platform-switch" role="tablist" aria-label="Forms platform track">
            <button type="button" class="plat-btn${state.fvStudioTrack === 'web' ? ' is-active' : ''}" role="tab" aria-selected="${state.fvStudioTrack === 'web' ? 'true' : 'false'}" data-fv-track="web">${isZh ? 'Web & 通用全套 (6 卡片)' : 'Web & Core Forms (6 Cards)'}</button>
            <button type="button" class="plat-btn${state.fvStudioTrack === 'mobile' ? ' is-active' : ''}" role="tab" aria-selected="${state.fvStudioTrack === 'mobile' ? 'true' : 'false'}" data-fv-track="mobile">${isZh ? '移动端原生标杆 (6 大模式 + 取舍)' : 'Mobile Native Benchmarks (6 + Trade-Offs)'}</button>
          </div>
          <span class="cat-card-note">${isZh ? '共 27 项 Web + 移动端双轨契约（下方“全组件枚举”可检索）' : '27 Web + Mobile Form contracts enumerated below'}</span>
        </div>
      `;

      const bindFormsTrackSwitch = () => {
        $('#fvStudioModeSwitch')?.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-fv-track]');
          if (!btn) return;
          const next = btn.getAttribute('data-fv-track');
          if (next && next !== state.fvStudioTrack) {
            state.fvStudioTrack = next;
            renderCategoryStudio(pattern);
          }
        });
      };

      if (state.fvStudioTrack === 'mobile') {
        const REGION_MOBILE = {
          '浙江': { '杭州': ['西湖区', '余杭区', '滨江区'], '宁波': ['鄞州区', '海曙区'] },
          '北京': { '北京市': ['朝阳区', '海淀区', '东城区'] },
          '广东': { '深圳': ['南山区', '福田区'], '广州': ['天河区', '越秀区'] },
        };
        const detectBrand = (num) => {
          const s = String(num || '').replace(/\s+/g, '');
          if (s.startsWith('5')) return 'Mastercard';
          if (s.startsWith('6')) return 'UnionPay';
          return 'VISA';
        };
        const qList = isZh
          ? [
              { q: 'Q1/3 · 当前主要交付端是？', opts: ['微信小程序 / H5', 'iOS / Android 原生', 'Web + 移动双端'] },
              { q: 'Q2/3 · 表单字段密度属于？', opts: ['1–3 字段登录/验证', '电商结账 / 地址录入', '企业级多步审批流'] },
              { q: 'Q3/3 · 已完成！选完自动推进降低流失', opts: ['重新体验一轮 ↺'] },
            ]
          : [
              { q: 'Q1/3 · Primary target runtime?', opts: ['WeChat MiniProgram / H5', 'iOS / Android Native', 'Web + Mobile Dual'] },
              { q: 'Q2/3 · Form field density?', opts: ['1–3 fields Auth / OTP', 'Checkout / Address', 'Multi-Step Enterprise'] },
              { q: 'Q3/3 · Complete! Auto-advance lowers drop-off', opts: ['Replay Flow ↺'] },
            ];

        box.innerHTML = `
          ${renderFormsTrackBar()}
          <div class="fv-tradeoff-strip">
            <div class="fv-tradeoff-box is-do">
              <strong>${isZh ? '✓ 移动端表单 4 项必做' : '✓ Mobile Forms: 4 Must-Do'}</strong>
              <span>${isZh ? '1) 键盘协同（>=16px 防缩放、键盘顶置快捷栏、报错置顶防遮挡）；2) 底部半屏 Sheet / 三级联动 + 安全区；3) 拇指上方读数 + 按压即刻压感与 pointercancel；4) 6 位 OTP 填满自动校验。' : '1) Keyboard choreography (>=16px, accessory bar, top non-occluded errors); 2) Safe-area Bottom Sheets & 3-level cascaders; 3) Above-finger readouts & pointercancel rollback; 4) Auto-submit on 6-digit OTP fill.'}</span>
            </div>
            <div class="fv-tradeoff-box is-cut">
              <strong>${isZh ? '✕ 移动端表单 4 项必砍' : '✕ Mobile Forms: 4 Must-Cut'}</strong>
              <span>${isZh ? '1) 砍掉所有 :hover 与悬浮气泡；2) 375px 密集表单砍浮动标签花活（用顶置静态短标签）；3) >4 选项砍原地多级下拉（进半屏 Sheet）；4) 砍 3D 倾角、重模糊重绘与小程序 touchmove setData。' : '1) Cut all :hover & hover tooltips; 2) Cut crowded floating labels in dense 375px forms; 3) Cut inline multi-level dropdowns (>4 options use Bottom Sheet); 4) Cut 3D tilt, blur churn & touchmove setData.'}</span>
            </div>
          </div>

          <div class="cat-panel-grid">
            <!-- Mobile Benchmark 1: Apple / iOS Stretch Switch & Grouped Row -->
            <div class="cat-card">
              <div class="cat-card-head">
                <span class="cat-card-title">${isZh ? '1. Apple iOS · 按压拉长 Switch & 分组行' : '1. Apple iOS · Stretch Switch & Grouped Rows'}</span>
                <span class="cat-card-note">${isZh ? '按住不放看圆钮横向微拉长' : 'Press & hold thumb to feel stretch'}</span>
              </div>
              <div class="mf-group-list">
                <div class="mf-group-row">
                  <span>${isZh ? '面容 ID / 快捷生物验证' : 'Face ID / Biometric Auto-Fill'}</span>
                  <button id="mfStretchSw1" type="button" class="std-switch" role="switch" aria-checked="true" aria-label="Toggle biometric autofill">
                    <span class="std-switch-thumb" aria-hidden="true"></span>
                  </button>
                </div>
                <div class="mf-group-row">
                  <span>${isZh ? '开启键盘震动微反馈 (Haptics)' : 'Keyboard Haptic Detents'}</span>
                  <button id="mfStretchSw2" type="button" class="std-switch" role="switch" aria-checked="false" aria-label="Toggle haptics">
                    <span class="std-switch-thumb" aria-hidden="true"></span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Mobile Benchmark 2: Stripe Adaptive Payment Accordion -->
            <div class="cat-card">
              <div class="cat-card-head">
                <span class="cat-card-title">${isZh ? '2. Stripe · 自适应支付方式手风琴' : '2. Stripe · Adaptive Payment Accordion'}</span>
                <span class="cat-card-note">${isZh ? '0fr→1fr 展开 + 卡组织识别微弹' : '0fr→1fr unfold + card brand pop'}</span>
              </div>
              <div id="mfStripeAccordion">
                <div class="mf-pay-card${state.mfPayMethod === 'card' ? ' is-active' : ''}">
                  <button type="button" class="mf-pay-head" data-mf-pay="card">
                    <span>${isZh ? '银行卡 / 信用卡' : 'Credit / Debit Card'}</span>
                    <span id="mfCardBrandBadge" class="mf-brand-pill">${detectBrand(state.mfCardNum)}</span>
                  </button>
                  <div class="fv-err-grid${state.mfPayMethod === 'card' ? ' is-open' : ''}"${state.mfPayMethod === 'card' ? '' : ' inert'}>
                    <div class="fv-err-inner">
                      <div class="mf-pay-body">
                        <input id="mfCardInput" name="mf-card-number" class="fv-field-input" type="text" value="${escHtml(state.mfCardNum)}" placeholder="4xxx VISA / 5xxx MC / 6xxx UnionPay" aria-label="Card number prefix" />
                      </div>
                    </div>
                  </div>
                </div>
                <div class="mf-pay-card${state.mfPayMethod === 'applepay' ? ' is-active' : ''}">
                  <button type="button" class="mf-pay-head" data-mf-pay="applepay">
                    <span>Apple Pay / Link</span>
                    <span class="cat-card-note">${isZh ? '一键免输' : '1-Tap'}</span>
                  </button>
                  <div class="fv-err-grid${state.mfPayMethod === 'applepay' ? ' is-open' : ''}"${state.mfPayMethod === 'applepay' ? '' : ' inert'}>
                    <div class="fv-err-inner">
                      <div class="mf-pay-body"><span class="cat-card-note">${isZh ? '已折叠卡号块并挂 inert，点击立即调起生物认证支付。' : 'Card block folded with inert — ready for 1-tap biometric confirm.'}</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Mobile Benchmark 3: WeChat / MiniProgram Keyboard + Top Non-Occluded Error -->
            <div class="cat-card">
              <div class="cat-card-head">
                <span class="cat-card-title">${isZh ? '3. 微信 / 小程序 · 键盘顶置栏 & 顶部避让红条' : '3. WeChat · Keyboard Dock & Top Error Bar'}</span>
                <span class="cat-card-note">${isZh ? '错态置顶不被键盘遮挡' : 'Top error clears soft keyboard'}</span>
              </div>
              <div id="mfTopErrBar" class="std-top-err-banner"${state.mfTopErrOpen ? '' : ' hidden'}>
                <span class="min-w-0 truncate">${isZh ? '手机号格式错误 — 置顶显示绝不被下方软键盘遮住' : 'Invalid phone — pinned at top above virtual keyboard'}</span>
                <button id="mfTopErrClose" type="button" class="std-top-err-x" aria-label="Close mobile error">×</button>
              </div>
              <input id="mfPhoneInput" name="mf-phone" class="fv-field-input" type="tel" value="138 0013" placeholder="138 xxxx xxxx" aria-label="Mobile phone input" />
              <div class="std-mini-btns">
                <button id="mfTriggerTopErrBtn" type="button" class="stage-btn std-btn-xs">${isZh ? '触发顶部避让报错' : 'Trigger Top Error'}</button>
                <button id="mfToggleKbBtn" type="button" class="stage-btn std-btn-xs">${state.mfKbOpen ? (isZh ? '收起键盘' : 'Hide Keyboard') : (isZh ? '弹起键盘' : 'Show Keyboard')}</button>
              </div>
              <div id="mfMiniKb" class="std-virtual-kb"${state.mfKbOpen ? '' : ' hidden'}>
                <div class="std-kb-accessory">
                  <div class="std-kb-tags">
                    <button type="button" class="std-kb-chip" data-mf-chip=" 8000">+8000</button>
                    <button type="button" class="std-kb-chip" data-mf-chip="#收货地址">#收货地址</button>
                  </div>
                  <button id="mfKbDone" type="button" class="std-kb-done">${isZh ? '完成' : 'Done'}</button>
                </div>
                <div class="std-kb-keys" aria-hidden="true">
                  <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>0</span>
                </div>
              </div>
            </div>

            <!-- Mobile Benchmark 4: Meituan Morphing Stepper & 3-Level Region Cascader -->
            <div class="cat-card">
              <div class="cat-card-head">
                <span class="cat-card-title">${isZh ? '4. 美团 / 淘宝 · 展开步进器 & 三级联动' : '4. Meituan / Taobao · Morph Stepper & Cascader'}</span>
                <span class="cat-card-note">${isZh ? '+ 展宽 - 1 + · 面包屑横推' : '+ -> - 1 + · 3-level drill-down'}</span>
              </div>
              <div class="mf-group-row" style="border:1px solid var(--st-border);border-radius:8px;background:var(--st-bg)">
                <span>${isZh ? '点 + 体验原地展开步进' : 'Tap + to morph stepper'}</span>
                <div id="mfMorphWrap" class="morph-stepper" data-qty="${state.mfMorphQty}">
                  <button id="mfMorphMinus" type="button" class="morph-step-btn morph-minus" aria-label="Minus quantity">−</button>
                  <span id="mfMorphVal" class="morph-step-val mono-num">${state.mfMorphQty}</span>
                  <button id="mfMorphPlus" type="button" class="morph-step-btn morph-plus" aria-label="Plus quantity">+</button>
                </div>
              </div>
              <div id="mfCascCrumbs" class="casc-crumbs"></div>
              <div id="mfCascOpts" class="std-mini-btns" style="flex-wrap:wrap"></div>
            </div>

            <!-- Mobile Benchmark 5: Airbnb Collapsible Focus-Card Form (Where -> When -> Who) -->
            <div class="cat-card">
              <div class="cat-card-head">
                <span class="cat-card-title">${isZh ? '5. Airbnb · 折叠式聚焦卡片表单' : '5. Airbnb · Collapsible Focus-Card Form'}</span>
                <span class="cat-card-note">${isZh ? '一次只聚焦 1 段输入，其余收成摘要' : 'Expand 1 section, condense siblings'}</span>
              </div>
              <div id="mfAirbnbGroup">
                ${[
                  { idx: 0, title: isZh ? '去哪儿 (Where)' : 'Where', summary: isZh ? '杭州 · 西湖' : 'Hangzhou', body: isZh ? '输入目的地后点击下一张卡，本卡优雅折成单行摘要。' : 'Choose destination; collapses cleanly when next card opens.' },
                  { idx: 1, title: isZh ? '何时入住 (When)' : 'When', summary: isZh ? '12月18日 – 20日' : 'Dec 18 – 20', body: isZh ? '移动端日期区间用底部半屏日历或惯性滚轮选择。' : 'Mobile date ranges open inside a calm bottom calendar sheet.' },
                  { idx: 2, title: isZh ? '几人同行 (Who)' : 'Who', summary: isZh ? '2 位成人' : '2 Guests', body: isZh ? '使用 >=44px 步进热区与 tabular-nums 等宽计数。' : 'Uses >=44px stepper hit boxes and tabular-nums counters.' },
                ].map((sec) => `
                  <div class="mf-airbnb-card${state.mfAirbnbOpen === sec.idx ? ' is-active' : ''}">
                    <button type="button" class="mf-airbnb-head" data-mf-abnb="${sec.idx}">
                      <span>${escHtml(sec.title)}</span>
                      <span class="cat-card-note">${escHtml(sec.summary)}</span>
                    </button>
                    <div class="fv-err-grid${state.mfAirbnbOpen === sec.idx ? ' is-open' : ''}"${state.mfAirbnbOpen === sec.idx ? '' : ' inert'}>
                      <div class="fv-err-inner"><div class="mf-airbnb-body"><span class="cat-card-note">${escHtml(sec.body)}</span></div></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Mobile Benchmark 6: Typeform / Xiaohongshu 1-Tap Auto-Advance -->
            <div class="cat-card">
              <div class="cat-card-head">
                <span class="cat-card-title">${isZh ? '6. Typeform · 一屏一题自动推进' : '6. Typeform · 1-Tap Auto-Advance'}</span>
                <span class="cat-card-note">${isZh ? '选中轻高亮 200ms 自动切下一题' : '200ms confirm highlight -> next step'}</span>
              </div>
              <div class="fv-meter-track">
                <div id="mfQProgress" class="fv-meter-fill" style="--pwd-s:${(state.mfStepQ + 1) / 3};--pwd-color:var(--feel-accent)"></div>
              </div>
              <div id="mfQTitle" class="std-sub-label" style="color:var(--st-fg)">${escHtml(qList[state.mfStepQ].q)}</div>
              <div id="mfQChoices" class="mf-q-choices">
                ${qList[state.mfStepQ].opts.map((opt, oi) => `<button type="button" class="mf-q-opt" data-mf-qopt="${oi}">${escHtml(opt)}</button>`).join('')}
              </div>
            </div>
          </div>
        `;

        bindFormsTrackSwitch();

        // Bind Benchmark 1: Stretch Switch
        for (const swId of ['#mfStretchSw1', '#mfStretchSw2']) {
          $(swId)?.addEventListener('click', (e) => {
            const on = e.currentTarget.getAttribute('aria-checked') === 'true';
            e.currentTarget.setAttribute('aria-checked', on ? 'false' : 'true');
          });
        }

        // Bind Benchmark 2: Stripe Accordion + Card Brand Pop
        $('#mfStripeAccordion')?.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-mf-pay]');
          if (!btn) return;
          state.mfPayMethod = btn.getAttribute('data-mf-pay');
          renderCategoryStudio(pattern);
        });
        $('#mfCardInput')?.addEventListener('input', (e) => {
          state.mfCardNum = e.target.value;
          const badge = $('#mfCardBrandBadge');
          if (badge) {
            const nextBrand = detectBrand(state.mfCardNum);
            if (badge.textContent !== nextBrand) {
              badge.textContent = nextBrand;
              badge.style.animation = 'none';
              void badge.offsetWidth;
              badge.style.animation = '';
            }
          }
        });

        // Bind Benchmark 3: WeChat Keyboard + Top Error
        $('#mfTriggerTopErrBtn')?.addEventListener('click', () => {
          state.mfTopErrOpen = true;
          const bar = $('#mfTopErrBar');
          if (bar) bar.hidden = false;
        });
        $('#mfTopErrClose')?.addEventListener('click', () => {
          state.mfTopErrOpen = false;
          const bar = $('#mfTopErrBar');
          if (bar) bar.hidden = true;
        });
        const setMfKb = (open) => {
          state.mfKbOpen = open;
          const kb = $('#mfMiniKb');
          const btn = $('#mfToggleKbBtn');
          if (kb) kb.hidden = !open;
          if (btn) btn.textContent = open ? (isZh ? '收起键盘' : 'Hide Keyboard') : (isZh ? '弹起键盘' : 'Show Keyboard');
        };
        $('#mfToggleKbBtn')?.addEventListener('click', () => setMfKb(!state.mfKbOpen));
        $('#mfKbDone')?.addEventListener('click', () => setMfKb(false));
        $('#mfMiniKb')?.addEventListener('click', (e) => {
          const chip = e.target.closest('[data-mf-chip]');
          const inp = $('#mfPhoneInput');
          if (chip && inp) inp.value += chip.getAttribute('data-mf-chip');
        });

        // Bind Benchmark 4: Morphing Stepper & 3-Level Region Cascader
        const syncMfMorph = (q) => {
          state.mfMorphQty = Math.max(0, Math.min(9, q));
          $('#mfMorphWrap')?.setAttribute('data-qty', String(state.mfMorphQty));
          const v = $('#mfMorphVal');
          if (v) v.textContent = String(state.mfMorphQty);
        };
        $('#mfMorphPlus')?.addEventListener('click', () => syncMfMorph(state.mfMorphQty + 1));
        $('#mfMorphMinus')?.addEventListener('click', () => syncMfMorph(state.mfMorphQty - 1));

        const renderMfCasc = () => {
          const crumbs = $('#mfCascCrumbs');
          const optsEl = $('#mfCascOpts');
          if (!crumbs || !optsEl) return;
          const [p, c, d] = state.mfCascPath;
          crumbs.innerHTML = [p, c, d]
            .map((lbl, idx) => `<button type="button" class="casc-crumb-btn${idx === state.mfCascLevel ? ' is-active' : ''}" data-mfc-lvl="${idx}">${escHtml(lbl)}</button>`)
            .join('');
          const list = state.mfCascLevel === 0
            ? Object.keys(REGION_MOBILE)
            : (state.mfCascLevel === 1 ? Object.keys(REGION_MOBILE[p] || REGION_MOBILE['浙江']) : (REGION_MOBILE[p]?.[c] || REGION_MOBILE['浙江']['杭州']));
          optsEl.innerHTML = list
            .map((item) => `<button type="button" class="comp-filter-btn${item === state.mfCascPath[state.mfCascLevel] ? ' is-active' : ''}" data-mfc-val="${escHtml(item)}">${escHtml(item)}</button>`)
            .join('');
        };
        renderMfCasc();
        $('#mfCascCrumbs')?.addEventListener('click', (e) => {
          const b = e.target.closest('[data-mfc-lvl]');
          if (!b) return;
          state.mfCascLevel = Number(b.getAttribute('data-mfc-lvl')) || 0;
          renderMfCasc();
        });
        $('#mfCascOpts')?.addEventListener('click', (e) => {
          const b = e.target.closest('[data-mfc-val]');
          if (!b) return;
          const v = b.getAttribute('data-mfc-val');
          if (state.mfCascLevel === 0) {
            const c0 = Object.keys(REGION_MOBILE[v])[0];
            state.mfCascPath = [v, c0, REGION_MOBILE[v][c0][0]];
            state.mfCascLevel = 1;
          } else if (state.mfCascLevel === 1) {
            const p0 = state.mfCascPath[0];
            state.mfCascPath = [p0, v, REGION_MOBILE[p0][v][0]];
            state.mfCascLevel = 2;
          } else {
            state.mfCascPath[2] = v;
          }
          renderMfCasc();
        });

        // Bind Benchmark 5: Airbnb Focus-Card Accordion
        $('#mfAirbnbGroup')?.addEventListener('click', (e) => {
          const b = e.target.closest('[data-mf-abnb]');
          if (!b) return;
          state.mfAirbnbOpen = Number(b.getAttribute('data-mf-abnb')) || 0;
          renderCategoryStudio(pattern);
        });

        // Bind Benchmark 6: Typeform 1-Tap Auto-Advance
        $('#mfQChoices')?.addEventListener('click', (e) => {
          const optBtn = e.target.closest('[data-mf-qopt]');
          if (!optBtn) return;
          optBtn.classList.add('is-picked');
          const tid = setTimeout(() => {
            if (!box.isConnected) return;
            state.mfStepQ = state.mfStepQ >= 2 ? 0 : state.mfStepQ + 1;
            renderCategoryStudio(pattern);
          }, state.rawMode ? 20 : 210);
          state.catTimers.push(tid);
        });
        return;
      }

      const calcStrength = (pwd) => {
        const s = String(pwd || '');
        let score = 0;
        if (s.length >= 6) score += 0.3;
        if (s.length >= 12) score += 0.3;
        if (/[0-9]/.test(s) && /[a-zA-Z]/.test(s)) score += 0.22;
        if (/[^a-zA-Z0-9]/.test(s)) score += 0.18;
        score = Math.min(1, Math.max(0.12, score));
        if (score >= 0.78) return { score, color: '#16a34a', label: isZh ? '强 (Strong)' : 'Strong' };
        if (score >= 0.48) return { score, color: '#d97706', label: isZh ? '中 (Fair)' : 'Fair' };
        return { score, color: '#dc2626', label: isZh ? '弱 (Weak)' : 'Weak' };
      };
      const st = calcStrength(state.fvPwd);
      const wizTitles = isZh
        ? ['1. 账号信息（校验邮箱格式）', '2. 跨端交付目标（Web / 移动 / 小程序）', '3. 确认发布（零宽跳最终校验）']
        : ['1. Account Identity (email validation)', '2. Target Platforms (Web / Mobile / MiniProgram)', '3. Final Confirm (zero-jump submit)'];

      box.innerHTML = `
        ${renderFormsTrackBar()}
        <div class="cat-panel-grid">
          <!-- Card 1: Async Field Validation w/ Race Abort -->
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '1. 异步查重与竞态中止 (async-validation)' : '1. Async Field Validation (Race-Safe)'}</span>
              <span id="fvAsyncStatus" class="cat-card-note">${isZh ? '输入 taken 或 admin 测试占用' : 'Type "taken" or "admin" to test'}</span>
            </div>
            <div class="fv-async-wrap">
              <input id="catAsyncInput" name="cat-async-handle" class="fv-field-input" type="text" value="motion-team" aria-label="Workspace handle async check" />
              <span id="fvAsyncSlot" class="fv-async-slot is-ok" aria-live="polite">✓</span>
            </div>
            <div id="fvAsyncErr" class="fv-err-grid" inert>
              <div class="fv-err-inner">
                <div class="fv-err-msg">${isZh ? '该域名已被占用 — 继续打字会 0ms 立即中止旧异步请求，绝不回写旧错态' : 'Handle already taken — typing cancels in-flight checks at 0ms'}</div>
              </div>
            </div>
            <div class="std-mini-btns">
              <button id="fvTryTakenBtn" type="button" class="stage-btn std-btn-xs">${isZh ? '试输 taken' : 'Try "taken"'}</button>
              <button id="fvTryFreeBtn" type="button" class="stage-btn std-btn-xs">${isZh ? '试输 acme-ui' : 'Try "acme-ui"'}</button>
            </div>
          </div>

          <!-- Card 2: Multi-Select Tag Chips & Double-Backspace -->
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '2. Tag 芯片多选 & 双步退格防误删' : '2. Tag Chips & Armed Backspace'}</span>
              <span class="cat-card-note">${isZh ? '回车添加 · 空输入首按 Backspace 先高亮' : 'Enter to add · Backspace arms last chip'}</span>
            </div>
            <div id="fvTagsShell" class="fv-tags-shell">
              <div id="fvTagsList" style="display:contents"></div>
              <input id="catTagInput" name="cat-tag-input" class="fv-tag-input" type="text" placeholder="${isZh ? '输入标签回车…' : 'Add tag + Enter…'}" aria-label="Add target tag" />
            </div>
            <div class="std-mini-btns">
              <button type="button" class="stage-btn std-btn-xs" data-add-tag="Android">+ Android</button>
              <button type="button" class="stage-btn std-btn-xs" data-add-tag="HarmonyOS">+ HarmonyOS</button>
              <button type="button" class="stage-btn std-btn-xs" data-add-tag="Desktop">+ Desktop</button>
            </div>
          </div>

          <!-- Card 3: Conditional Fields Block + Dynamic Form Array -->
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '3. 条件联动展开 & 动态增减行' : '3. Conditional Block & Dynamic Array'}</span>
              <span class="cat-card-note">${isZh ? '0fr→1fr + inert · 删除可撤回' : '0fr→1fr + inert · Undo delete'}</span>
            </div>
            <label class="std-check-label" for="catCondCheck">
              <input id="catCondCheck" name="cat-cond-invoice" type="checkbox" class="std-native-check"${state.fvCondOpen ? ' checked' : ''} />
              <span class="std-check-box" aria-hidden="true"></span>
              <span>${isZh ? '需要企业增值税发票（动态展开税号块）' : 'Need company invoice (expand tax block)'}</span>
            </label>
            <div id="catCondGrid" class="fv-err-grid${state.fvCondOpen ? ' is-open' : ''}"${state.fvCondOpen ? '' : ' inert'}>
              <div class="fv-err-inner">
                <div class="std-cond-body">
                  <input id="catInvoiceTax" name="cat-invoice-tax" class="fv-field-input" type="text" placeholder="${isZh ? '统一社会信用代码 / 税号' : 'Company Tax / VAT ID'}" aria-label="Invoice Tax ID" />
                </div>
              </div>
            </div>
            <div id="fvArrayList" class="fv-array-list"></div>
            <div class="std-mini-btns">
              <button id="catAddApproverBtn" type="button" class="stage-btn std-btn-xs">${isZh ? '+ 添加审批人' : '+ Add Approver'}</button>
              <button id="catUndoApproverBtn" type="button" class="stage-btn std-btn-xs" hidden>${isZh ? '撤回删除' : 'Undo Remove'}</button>
            </div>
          </div>

          <!-- Card 4: 6-Digit OTP + iOS Passcode Shake -->
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '4. 6 位 OTP 验证码与阻尼横抖' : '4. 6-Digit OTP + iOS Passcode Shake'}</span>
              <span class="cat-card-note">${isZh ? '±9px 阻尼横抖 380ms，不阻塞修改' : '±9px damped shake · stays editable'}</span>
            </div>
            <div id="fvOtpRow" class="fv-otp-row" role="group" aria-label="Verification code">
              ${[0, 1, 2, 3, 4, 5].map((i) => `<input id="catOtp${i}" name="cat-otp-${i}" class="fv-otp-box" type="text" inputmode="numeric" maxlength="1" aria-label="Digit ${i + 1}" value="${i < 2 ? String(i + 1) : ''}" />`).join('')}
            </div>
            <div id="fvOtpErr" class="fv-err-grid" inert>
              <div class="fv-err-inner">
                <div class="fv-err-msg">${isZh ? '验证码 482910 已过期，请重新输入（行内展开无瞬间跳变）' : 'Code 482910 expired — check your inbox (smooth 0fr→1fr track)'}</div>
              </div>
            </div>
            <div class="std-mini-btns">
              <button id="fvWrongOtpBtn" type="button" class="stage-btn std-btn-xs">${isZh ? '模拟输错验证码' : 'Simulate Wrong Code'}</button>
              <button id="fvValidOtpBtn" type="button" class="stage-btn std-btn-xs">${isZh ? '填入正确码' : 'Fill Valid Code'}</button>
            </div>
          </div>

          <!-- Card 5: Password Strength + Peek/Clear + Zero-Jump Submit -->
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '5. 密码显隐/清空 + scaleX 强度 & 零跳提交' : '5. Password Peek/Clear + scaleX Meter'}</span>
              <span id="fvPwdBadge" class="cat-card-note" style="color:${st.color}">${escHtml(st.label)}</span>
            </div>
            <div class="fv-pwd-wrap">
              <input id="catPwdInput" name="cat-pwd-demo" class="fv-field-input" type="${state.fvPwdHidden ? 'password' : 'text'}" value="${escHtml(state.fvPwd)}" aria-label="Password strength input" />
              <div class="fv-pwd-tools">
                <button id="catPwdClearBtn" type="button" class="fv-icon-mini" aria-label="Clear password">×</button>
                <button id="catPwdPeekBtn" type="button" class="fv-icon-mini" aria-pressed="${state.fvPwdHidden ? 'true' : 'false'}" aria-label="Toggle password visibility">${state.fvPwdHidden ? (isZh ? '显' : 'Show') : (isZh ? '隐' : 'Hide')}</button>
              </div>
            </div>
            <div class="fv-meter-track">
              <div id="fvPwdFill" class="fv-meter-fill" style="--pwd-s:${st.score};--pwd-color:${st.color}"></div>
            </div>
            <div id="fvFieldErr" class="fv-err-grid${state.fvErrOpen ? ' is-open' : ''}"${state.fvErrOpen ? '' : ' inert'}>
              <div class="fv-err-inner">
                <div class="fv-err-msg">${isZh ? '通过 grid-template-rows: 0fr→1fr 平滑顺延，提交按钮 0px 宽跳' : 'Revealed via 0fr→1fr grid — submit button glides with 0px width jump'}</div>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
              <button id="fvToggleErrBtn" type="button" class="stage-btn std-btn-xs">${isZh ? '切换报错' : 'Toggle Error'}</button>
              <button id="fvSubmitBtn" type="button" class="state-btn" data-state="idle">
                <span class="sb-slot is-current" data-for="idle">${isZh ? '确认提交' : 'Verify & Save'}</span>
                <span class="sb-slot" data-for="loading" aria-hidden="true"><span class="sb-spinner" aria-hidden="true"></span><span>${isZh ? '校验中…' : 'Checking…'}</span></span>
                <span class="sb-slot" data-for="success" aria-hidden="true">${isZh ? '✓ 校验通过' : '✓ Verified'}</span>
              </button>
            </div>
          </div>

          <!-- Card 6: Scroll-to-First-Error & Multi-Step Wizard -->
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '6. 长表单滚至错项 & 多步向导' : '6. Scroll-to-First-Error & Step Wizard'}</span>
              <span class="cat-card-note">${isZh ? '避开吸顶头 + 方向感切步' : 'Sticky-safe scroll + directional step'}</span>
            </div>
            <div id="catLongScroll" class="fv-scroll-box">
              <div class="fv-scroll-head">${isZh ? '吸顶导航栏（scroll-margin-top: 40px 避让）' : 'Sticky Header (scroll-margin-top: 40px offset)'}</div>
              <div class="fv-scroll-body">
                <div id="catLongField1" class="fv-scroll-field">
                  <label for="catReqName" class="std-sub-label">${isZh ? '必填项：团队名称 *' : 'Required: Team Name *'}</label>
                  <input id="catReqName" name="cat-req-name" class="fv-field-input" type="text" placeholder="${isZh ? '留空后下滑点击底部提交测试定位' : 'Leave empty & scroll down to test'}" />
                </div>
                <div class="fv-scroll-field">
                  <label for="catOptDesc" class="std-sub-label">${isZh ? '选填说明' : 'Optional Description'}</label>
                  <input id="catOptDesc" name="cat-opt-desc" class="fv-field-input" type="text" value="Motion standard rollout" />
                </div>
                <button id="catLongSubmitBtn" type="button" class="stage-btn std-btn-xs">${isZh ? '提交长表单（自动滚回顶部错项）' : 'Submit Form (Scroll to Top Error)'}</button>
              </div>
            </div>
            <div class="fv-meter-track">
              <div id="fvWizProgress" class="fv-meter-fill" style="--pwd-s:${(state.fvWizStep + 1) / 3};--pwd-color:var(--feel-accent)"></div>
            </div>
            <div id="fvWizBody" class="fv-wiz-step">${escHtml(wizTitles[state.fvWizStep])}</div>
            <div class="std-mini-btns">
              <button id="fvWizPrevBtn" type="button" class="stage-btn std-btn-xs">${isZh ? '← 上一步' : '← Back'}</button>
              <button id="fvWizNextBtn" type="button" class="stage-btn std-btn-xs">${isZh ? '下一步 →' : 'Next →'}</button>
            </div>
          </div>
        </div>

        <!-- Floating Dirty State Bar (Unsaved Changes) -->
        <div id="catDirtyBar" class="fv-dirty-bar"${state.fvDirty ? '' : ' hidden'}>
          <span class="min-w-0 truncate">${isZh ? '检测到表单未保存修改（Unsaved Changes 底部安全区悬浮条）' : 'Unsaved form changes — bottom safe-area dirty bar'}</span>
          <div class="std-mini-btns">
            <button id="catDirtyDiscardBtn" type="button" class="stage-btn std-btn-xs">${isZh ? '放弃' : 'Discard'}</button>
            <button id="catDirtySaveBtn" type="button" class="btn-primary std-btn-xs">${isZh ? '保存更改' : 'Save'}</button>
          </div>
        </div>
      `;

      bindFormsTrackSwitch();

      const markFvDirty = (on = true) => {
        state.fvDirty = on;
        const bar = $('#catDirtyBar');
        if (bar) bar.hidden = !on;
      };
      $('#catDirtyDiscardBtn')?.addEventListener('click', () => markFvDirty(false));
      $('#catDirtySaveBtn')?.addEventListener('click', () => markFvDirty(false));

      // 1. Async validation with sequence-token race abort
      let asyncSeq = 0;
      let asyncTimer = null;
      const runAsyncCheck = (rawVal) => {
        const val = String(rawVal || '').trim().toLowerCase();
        const slot = $('#fvAsyncSlot');
        const status = $('#fvAsyncStatus');
        const errGrid = $('#fvAsyncErr');
        const inp = $('#catAsyncInput');
        if (!slot || !status || !errGrid || !inp) return;
        const mySeq = ++asyncSeq;
        clearTimeout(asyncTimer);
        errGrid.classList.remove('is-open');
        errGrid.setAttribute('inert', '');
        inp.classList.remove('is-error');
        slot.className = 'fv-async-slot';
        slot.innerHTML = '<span class="sb-spinner" aria-hidden="true"></span>';
        status.textContent = isZh ? '防抖校验中…' : 'Checking…';
        asyncTimer = setTimeout(() => {
          if (mySeq !== asyncSeq || !slot.isConnected) return;
          const isTaken = !val || val === 'taken' || val === 'admin';
          if (isTaken) {
            slot.className = 'fv-async-slot is-err';
            slot.textContent = '✗';
            status.textContent = isZh ? '已被占用' : 'Already taken';
            inp.classList.add('is-error');
            errGrid.classList.add('is-open');
            errGrid.removeAttribute('inert');
          } else {
            slot.className = 'fv-async-slot is-ok';
            slot.textContent = '✓';
            status.textContent = isZh ? '域名可用' : 'Available';
          }
        }, state.rawMode ? 40 : 320);
        state.catTimers.push(asyncTimer);
      };
      $('#catAsyncInput')?.addEventListener('input', (e) => {
        markFvDirty(true);
        runAsyncCheck(e.target.value);
      });
      $('#fvTryTakenBtn')?.addEventListener('click', () => {
        const inp = $('#catAsyncInput');
        if (inp) { inp.value = 'taken'; markFvDirty(true); runAsyncCheck('taken'); }
      });
      $('#fvTryFreeBtn')?.addEventListener('click', () => {
        const inp = $('#catAsyncInput');
        if (inp) { inp.value = 'acme-ui'; markFvDirty(true); runAsyncCheck('acme-ui'); }
      });

      // 2. Multi-Select Tag Chips + Double-Backspace Armed Delete
      const renderTagChips = () => {
        const host = $('#fvTagsList');
        if (!host) return;
        host.innerHTML = state.fvTags
          .map((tag, idx) => {
            const armed = state.fvTagArmed && idx === state.fvTags.length - 1;
            return `<span class="fv-tag-chip${armed ? ' is-armed' : ''}"><span>${escHtml(tag)}</span><button type="button" class="fv-tag-x" data-rm-tag="${idx}" aria-label="Remove ${escHtml(tag)}">×</button></span>`;
          })
          .join('');
      };
      renderTagChips();
      $('#fvTagsShell')?.addEventListener('click', (e) => {
        const rm = e.target.closest('[data-rm-tag]');
        if (!rm) return;
        const idx = Number(rm.getAttribute('data-rm-tag'));
        state.fvTags.splice(idx, 1);
        state.fvTagArmed = false;
        renderTagChips();
        markFvDirty(true);
      });
      $('#catTagInput')?.addEventListener('keydown', (e) => {
        const inp = e.currentTarget;
        if (e.key === 'Enter' && inp.value.trim()) {
          e.preventDefault();
          const v = inp.value.trim().slice(0, 18);
          if (!state.fvTags.includes(v)) state.fvTags.push(v);
          inp.value = '';
          state.fvTagArmed = false;
          renderTagChips();
          markFvDirty(true);
        } else if (e.key === 'Backspace' && !inp.value && state.fvTags.length) {
          if (state.fvTagArmed) {
            state.fvTags.pop();
            state.fvTagArmed = false;
          } else {
            state.fvTagArmed = true;
          }
          renderTagChips();
          markFvDirty(true);
        } else if (state.fvTagArmed) {
          state.fvTagArmed = false;
          renderTagChips();
        }
      });
      for (const addBtn of box.querySelectorAll('[data-add-tag]')) {
        addBtn.addEventListener('click', () => {
          const val = addBtn.getAttribute('data-add-tag');
          if (val && !state.fvTags.includes(val)) {
            state.fvTags.push(val);
            state.fvTagArmed = false;
            renderTagChips();
            markFvDirty(true);
          }
        });
      }

      // 3. Conditional Fields + Dynamic Form Array w/ Undo
      $('#catCondCheck')?.addEventListener('change', (e) => {
        state.fvCondOpen = Boolean(e.target.checked);
        const grid = $('#catCondGrid');
        if (grid) {
          grid.classList.toggle('is-open', state.fvCondOpen);
          if (state.fvCondOpen) grid.removeAttribute('inert');
          else grid.setAttribute('inert', '');
        }
        markFvDirty(true);
      });
      const renderApproverRows = () => {
        const listEl = $('#fvArrayList');
        const undoBtn = $('#catUndoApproverBtn');
        if (!listEl) return;
        listEl.innerHTML = state.fvApprovers
          .map((email, idx) => `
            <div class="fv-array-row">
              <input id="catApprover${idx}" name="cat-approver-${idx}" class="fv-field-input" type="email" value="${escHtml(email)}" aria-label="Approver ${idx + 1}" />
              <button type="button" class="std-step-btn" data-del-approver="${idx}" aria-label="Remove approver ${idx + 1}">×</button>
            </div>
          `)
          .join('');
        if (undoBtn) undoBtn.hidden = !state.fvLastRemoved;
      };
      renderApproverRows();
      $('#fvArrayList')?.addEventListener('click', (e) => {
        const del = e.target.closest('[data-del-approver]');
        if (!del || state.fvApprovers.length <= 1) return;
        const idx = Number(del.getAttribute('data-del-approver'));
        state.fvLastRemoved = state.fvApprovers.splice(idx, 1)[0];
        renderApproverRows();
        markFvDirty(true);
      });
      $('#catAddApproverBtn')?.addEventListener('click', () => {
        if (state.fvApprovers.length >= 4) return;
        state.fvApprovers.push(`reviewer-${state.fvApprovers.length + 1}@acme.io`);
        renderApproverRows();
        markFvDirty(true);
        const last = $(`#catApprover${state.fvApprovers.length - 1}`);
        last?.focus();
      });
      $('#catUndoApproverBtn')?.addEventListener('click', () => {
        if (!state.fvLastRemoved) return;
        state.fvApprovers.push(state.fvLastRemoved);
        state.fvLastRemoved = null;
        renderApproverRows();
        markFvDirty(true);
      });

      // 4. OTP Shake
      const otpInputs = [...box.querySelectorAll('.fv-otp-box')];
      const otpRow = $('#fvOtpRow');
      const otpErr = $('#fvOtpErr');
      otpInputs.forEach((inp, idx) => {
        inp.addEventListener('input', () => {
          inp.value = inp.value.replace(/\D/g, '').slice(-1);
          inp.classList.remove('is-invalid', 'is-valid');
          if (inp.value && idx < otpInputs.length - 1) otpInputs[idx + 1].focus();
          markFvDirty(true);
        });
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace' && !inp.value && idx > 0) otpInputs[idx - 1].focus();
        });
      });

      $('#fvWrongOtpBtn').addEventListener('click', () => {
        const wrong = '482910';
        otpInputs.forEach((inp, idx) => {
          inp.value = wrong[idx];
          inp.classList.remove('is-valid');
          inp.classList.add('is-invalid');
        });
        otpErr.classList.add('is-open');
        otpErr.removeAttribute('inert');
        otpRow.classList.remove('err-ios-passcode-shake');
        void otpRow.offsetWidth;
        if (!state.rawMode) otpRow.classList.add('err-ios-passcode-shake');
      });

      $('#fvValidOtpBtn').addEventListener('click', () => {
        const right = '120488';
        otpErr.classList.remove('is-open');
        otpErr.setAttribute('inert', '');
        otpRow.classList.remove('err-ios-passcode-shake');
        otpInputs.forEach((inp, idx) => {
          inp.value = right[idx];
          inp.classList.remove('is-invalid');
          const tid = setTimeout(() => { if (inp.isConnected) inp.classList.add('is-valid'); }, state.rawMode ? 0 : idx * 32);
          state.catTimers.push(tid);
        });
      });

      // 5. Password Peek/Clear + Strength Meter + Zero-Jump Submit
      const syncPwdUi = (val) => {
        state.fvPwd = val;
        const next = calcStrength(state.fvPwd);
        $('#fvPwdFill')?.style.setProperty('--pwd-s', String(next.score));
        $('#fvPwdFill')?.style.setProperty('--pwd-color', next.color);
        const badge = $('#fvPwdBadge');
        if (badge) { badge.textContent = next.label; badge.style.color = next.color; }
      };
      $('#catPwdInput')?.addEventListener('input', (e) => { syncPwdUi(e.target.value); markFvDirty(true); });
      $('#catPwdClearBtn')?.addEventListener('click', () => {
        const inp = $('#catPwdInput');
        if (inp) { inp.value = ''; syncPwdUi(''); inp.focus(); markFvDirty(true); }
      });
      $('#catPwdPeekBtn')?.addEventListener('click', (e) => {
        state.fvPwdHidden = !state.fvPwdHidden;
        const inp = $('#catPwdInput');
        if (inp) inp.type = state.fvPwdHidden ? 'password' : 'text';
        e.currentTarget.setAttribute('aria-pressed', state.fvPwdHidden ? 'true' : 'false');
        e.currentTarget.textContent = state.fvPwdHidden ? (isZh ? '显' : 'Show') : (isZh ? '隐' : 'Hide');
      });

      $('#fvToggleErrBtn').addEventListener('click', () => {
        state.fvErrOpen = !state.fvErrOpen;
        const g = $('#fvFieldErr');
        g.classList.toggle('is-open', state.fvErrOpen);
        $('#catPwdInput').classList.toggle('is-error', state.fvErrOpen);
        if (state.fvErrOpen) g.removeAttribute('inert');
        else g.setAttribute('inert', '');
      });

      const subBtn = $('#fvSubmitBtn');
      const setFvBtnState = (next) => {
        const prev = subBtn.getAttribute('data-state');
        applySlotButtonState(subBtn, prev, next);
      };
      subBtn.addEventListener('click', () => {
        if (subBtn.getAttribute('data-state') !== 'idle') return;
        setFvBtnState('loading');
        state.catTimers.push(setTimeout(() => {
          if (!subBtn.isConnected) return;
          setFvBtnState('success');
          markFvDirty(false);
          state.catTimers.push(setTimeout(() => { if (subBtn.isConnected) setFvBtnState('idle'); }, 1400));
        }, state.rawMode ? 80 : 420));
      });

      // 6. Scroll-to-First-Error & Multi-Step Wizard
      $('#catLongSubmitBtn')?.addEventListener('click', () => {
        const req = $('#catReqName');
        const field = $('#catLongField1');
        if (!req || !field) return;
        if (!req.value.trim()) {
          field.scrollIntoView({ behavior: state.rawMode ? 'instant' : 'smooth', block: 'start' });
          field.classList.remove('is-focus-pulse');
          void field.offsetWidth;
          field.classList.add('is-focus-pulse');
          req.focus({ preventScroll: true });
        } else {
          field.classList.remove('is-focus-pulse');
          markFvDirty(false);
        }
      });

      const moveWiz = (delta) => {
        const next = Math.max(0, Math.min(2, state.fvWizStep + delta));
        if (next === state.fvWizStep) return;
        state.fvWizDir = delta;
        state.fvWizStep = next;
        $('#fvWizProgress')?.style.setProperty('--pwd-s', String((next + 1) / 3));
        const wb = $('#fvWizBody');
        if (wb) {
          wb.className = `fv-wiz-step${delta < 0 ? ' is-back' : ''}`;
          wb.textContent = wizTitles[next];
          void wb.offsetWidth;
        }
      };
      $('#fvWizPrevBtn')?.addEventListener('click', () => moveWiz(-1));
      $('#fvWizNextBtn')?.addEventListener('click', () => moveWiz(1));
      return;
    }

    // ---------------- 3. SPATIAL 3D & LIQUID GLASS (SHOWCASE TIER) ----------------
    if (pattern.id === 'spatial-3d') {
      const swatches = [
        { cls: 't-amber', off: '-32cqw', label: isZh ? '琥珀金折射' : 'Amber Glass' },
        { cls: 't-emerald', off: '-11cqw', label: isZh ? '祖母绿折射' : 'Emerald Glass' },
        { cls: 't-sky', off: '11cqw', label: isZh ? '极光蓝折射' : 'Sky Glass' },
        { cls: 't-rose', off: '32cqw', label: isZh ? '珊瑚红折射' : 'Rose Glass' },
      ];
      box.innerHTML = `
        <div class="cat-showcase-notice">
          <strong>${isZh ? '⚠ Showcase 级限用护栏' : '⚠ Showcase Tier Guardrail'}</strong>
          <span>${isZh ? '仅用于 Hero 主视觉、会员权益卡与展示焦点；严禁放进日常表单或长列表，No Motion 模式下彻底展平为二维静态' : 'Hero/landing artifacts only — never dense forms/tables; freezes flat under reduced motion'}</span>
        </div>
        <div class="s3d-stage-grid">
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '3D 指针倾角 + 金属扫光 (±10deg)' : 'Pointer 3D Tilt + Sheen (±10deg)'}</span>
              <span id="s3dReadout" class="cat-card-note" style="font-family:var(--font-mono)">${state.rawMode ? 'frozen (0°, 0°)' : '0°, 0°'}</span>
            </div>
            <div class="s3d-tilt-wrap">
              <div id="s3dTiltCard" class="s3d-card">
                <div class="s3d-sheen" aria-hidden="true"></div>
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-family:var(--font-mono);font-size:10.5px;letter-spacing:0.06em;color:rgba(248,250,252,0.72)">MOTION.md TITANIUM</span>
                  <span style="font-family:var(--font-mono);font-size:11px;color:#fbbf24">v1.1 SHOWCASE</span>
                </div>
                <div>
                  <strong style="font-size:16px;display:block;letter-spacing:-0.02em">${isZh ? '空间透视会员卡 · 限幅 ±10°' : 'Spatial Spec Card · ±10° Clamp'}</strong>
                  <span style="font-size:11.5px;color:rgba(248,250,252,0.68)">${isZh ? '悬停滑过或点下方倾角预设试光学扫光' : 'Move pointer across card or tap presets below'}</span>
                </div>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="stage-btn" data-s3d-preset="left">${isZh ? '左倾 -9°' : 'Tilt Left'}</button>
              <button type="button" class="stage-btn" data-s3d-preset="center">${isZh ? '归中 0°' : 'Reset 0°'}</button>
              <button type="button" class="stage-btn" data-s3d-preset="right">${isZh ? '右倾 +9°' : 'Tilt Right'}</button>
            </div>
          </div>
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '双面 3D 机械翻转 (backface-visibility)' : 'Mechanical 3D Flip Card'}</span>
              <span class="cat-card-note" style="font-family:var(--font-mono)">flip #<span id="s3dFlipCount">${state.s3dFlips}</span></span>
            </div>
            <button id="s3dFlipBtn" type="button" class="s3d-flip-btn${state.s3dFlipped ? ' is-flipped' : ''}" aria-pressed="${state.s3dFlipped ? 'true' : 'false'}">
              <span class="s3d-flip-inner">
                <span class="s3d-flip-face" ${state.s3dFlipped ? 'inert' : ''}>
                  <span style="font-family:var(--font-mono);font-size:10.5px;color:var(--st-muted)">FRONT FACE · ROTATE-Y 0°</span>
                  <strong style="font-size:15px">${isZh ? '点击卡片执行 420ms 3D 机械翻转 ↻' : 'Click card for 420ms 3D flip ↻'}</strong>
                  <span class="cat-card-note">${isZh ? 'Safari 防扁平：preserve-3d 与 overflow 分层' : 'backface-visibility: hidden · keyboard accessible'}</span>
                </span>
                <span class="s3d-flip-face s3d-flip-back" ${state.s3dFlipped ? '' : 'inert'}>
                  <span style="font-family:var(--font-mono);font-size:10.5px;color:#f59e0b">BACK SPEC · ROTATE-Y 180°</span>
                  <strong style="font-size:15px">${isZh ? 'reduced-motion 下瞬切不眩晕 ✓' : 'Flattens cleanly on reduced motion ✓'}</strong>
                  <span class="cat-card-note">${isZh ? '再次点击翻回正面' : 'Click again to flip front'}</span>
                </span>
              </span>
            </button>
          </div>
          <div class="cat-card cat-card-full">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? 'Apple 级 Liquid Glass 毛玻璃实时光学折射' : 'Liquid Glass Optical Refraction Strip'}</span>
              <span class="cat-card-note">${isZh ? '点任意彩色底块，看毛玻璃胶囊滑过实时折射变色' : 'Click chromatic tiles to slide frosted glass capsule over live color'}</span>
            </div>
            <div class="s3d-glass-strip">
              <div class="s3d-swatch-row">
                ${swatches.map((s, idx) => `<button type="button" class="s3d-swatch ${s.cls}" data-glass-idx="${idx}" aria-label="${escHtml(s.label)}"></button>`).join('')}
              </div>
              <div id="s3dGlassPill" class="s3d-glass-capsule" style="--gx-off:${swatches[state.s3dGlassTile].off}">
                <span>blur(18px) saturate(190%) · ${escHtml(swatches[state.s3dGlassTile].label)}</span>
              </div>
            </div>
          </div>
        </div>
      `;

      const tiltCard = $('#s3dTiltCard');
      const readout = $('#s3dReadout');
      const setTilt = (rx, ry, mx = '50%', my = '50%', isPreset = false) => {
        if (state.rawMode) {
          tiltCard.style.setProperty('--rx', '0deg');
          tiltCard.style.setProperty('--ry', '0deg');
          readout.textContent = isZh ? '已冻结 (2D 静态)' : 'frozen (2D)';
          return;
        }
        tiltCard.style.setProperty('--rx', `${rx.toFixed(1)}deg`);
        tiltCard.style.setProperty('--ry', `${ry.toFixed(1)}deg`);
        tiltCard.style.setProperty('--mx', mx);
        tiltCard.style.setProperty('--my', my);
        tiltCard.classList.toggle('has-preset-tilt', isPreset);
        readout.textContent = `${rx.toFixed(1)}°, ${ry.toFixed(1)}°`;
      };

      tiltCard.addEventListener('pointermove', (e) => {
        if (state.rawMode) return;
        const rect = tiltCard.getBoundingClientRect();
        const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        tiltCard.classList.add('is-tilting');
        setTilt((0.5 - py) * 18, (px - 0.5) * 18, `${(px * 100).toFixed(0)}%`, `${(py * 100).toFixed(0)}%`, false);
      });
      tiltCard.addEventListener('pointerleave', () => {
        tiltCard.classList.remove('is-tilting');
        setTilt(0, 0, '50%', '50%', false);
      });

      box.addEventListener('click', (e) => {
        const pre = e.target.closest('[data-s3d-preset]');
        if (pre) {
          const kind = pre.getAttribute('data-s3d-preset');
          if (kind === 'left') setTilt(5, -9, '22%', '30%', true);
          else if (kind === 'right') setTilt(-5, 9, '78%', '70%', true);
          else setTilt(0, 0, '50%', '50%', false);
          return;
        }
        const gBtn = e.target.closest('[data-glass-idx]');
        if (gBtn) {
          state.s3dGlassTile = Number(gBtn.getAttribute('data-glass-idx'));
          const sw = swatches[state.s3dGlassTile];
          const gp = $('#s3dGlassPill');
          gp.style.setProperty('--gx-off', sw.off);
          gp.firstElementChild.textContent = `blur(18px) saturate(190%) · ${sw.label}`;
        }
      });

      $('#s3dFlipBtn').addEventListener('click', (e) => {
        state.s3dFlipped = !state.s3dFlipped;
        state.s3dFlips += 1;
        const btn = e.currentTarget;
        btn.classList.toggle('is-flipped', state.s3dFlipped);
        btn.setAttribute('aria-pressed', state.s3dFlipped ? 'true' : 'false');
        const faces = btn.querySelectorAll('.s3d-flip-face');
        if (state.s3dFlipped) { faces[0]?.setAttribute('inert', ''); faces[1]?.removeAttribute('inert'); }
        else { faces[1]?.setAttribute('inert', ''); faces[0]?.removeAttribute('inert'); }
        $('#s3dFlipCount').textContent = String(state.s3dFlips);
      });
      return;
    }

    // ---------------- 4. CONTROLS & FEEDBACK ----------------
    if (pattern.id === 'controls-feedback') {
      const catStageEl = $('#categoryStage');
      catStageEl.setAttribute('data-popover', state.cfPopStyle);
      catStageEl.setAttribute('data-toast', 'stacked-sonner');
      const popModes = [
        { id: 'snap-sharp', en: 'Snap Sharp', zh: '极速贴点' },
        { id: 'perspective-fold', en: '3D Fold', zh: '3D 折页' },
        { id: 'spring-glass', en: 'Spring Glass', zh: '毛玻璃弹簧' },
      ];
      const dockTools = [
        { id: 'V', label: isZh ? '选择 (V)' : 'Select (V)' },
        { id: 'R', label: isZh ? '矩形 (R)' : 'Rect (R)' },
        { id: 'P', label: isZh ? '钢笔 (P)' : 'Pen (P)' },
        { id: 'T', label: isZh ? '文字 (T)' : 'Text (T)' },
      ];
      box.innerHTML = `
        <div class="cat-panel-grid">
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '三档触感按压光谱 (press)' : '3-Tier Tactile Press Spectrum'}</span>
              <span id="cfPressVal" class="cat-card-note">${isZh ? '点击对比三种按压重量' : 'Tap to compare press weights'}</span>
            </div>
            <div class="cf-press-row">
              <button type="button" class="cf-press-btn is-flat" data-cf-press="flat">Flat 0.985</button>
              <button type="button" class="cf-press-btn is-key3d" data-cf-press="3d">3D Key 3px</button>
              <button type="button" class="cf-press-btn is-squish" data-cf-press="squish">Squishy 0.93</button>
            </div>
            <div class="cat-card-head" style="margin-top:4px">
              <span class="cat-card-title">${isZh ? '热身提示组 (400ms → 0ms)' : 'Warm-Up Tooltip Group'}</span>
              <span id="cfWarmLabel" class="cat-card-note">${isZh ? '冷启动 400ms' : 'Cold 400ms delay'}</span>
            </div>
            <div class="figma-dock-stage" style="padding:8px 10px">
              <div id="cfTip" class="figma-tip" role="tooltip" aria-hidden="true"></div>
              <div id="cfDock" class="figma-dock" role="toolbar" aria-label="Warm-up tooltip toolbar">
                ${dockTools.map((tl, idx) => `<button type="button" class="figma-tool" data-cf-tool="${idx}" aria-label="${escHtml(tl.label)}">${escHtml(tl.id)}</button>`).join('')}
              </div>
            </div>
          </div>
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '锚定弹出菜单样式对比 & Sonner 堆叠' : 'Anchor Popover Modes & Sonner Stack'}</span>
              <span class="cat-card-note">${isZh ? '严禁 scale(0)' : 'Never scale(0)'}</span>
            </div>
            <div class="seg-group" role="group" aria-label="Popover style switcher">
              ${popModes.map((pm) => `<button type="button" class="seg-btn${state.cfPopStyle === pm.id ? ' is-active' : ''}" data-cf-popstyle="${pm.id}">${escHtml(isZh ? pm.zh : pm.en)}</button>`).join('')}
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <div id="cfPopWrap" class="popover-wrap">
                <button id="cfPopBtn" type="button" class="stage-btn" aria-expanded="false" aria-controls="cfPopMenu">${isZh ? '弹出菜单 ▾' : 'Open Popover ▾'}</button>
                <div id="cfPopMenu" class="stage-popover" role="menu" aria-hidden="true">
                  <button type="button" class="popover-item" role="menuitem">${isZh ? '从触发角弹出 (top right)' : 'Anchored to trigger corner'}</button>
                  <button type="button" class="popover-item" role="menuitem">${isZh ? 'Esc 返回原焦点' : 'Esc restores focus'}</button>
                </div>
              </div>
              <button id="cfToastBtn" type="button" class="stage-btn">${isZh ? '+ 推送三层堆叠 Toast' : '+ Push Stacked Toast'}</button>
            </div>
            <div id="cfToastStack" class="toast-stack" aria-live="polite"></div>
          </div>
        </div>
      `;
      const popBtn = $('#cfPopBtn');
      const popMenu = $('#cfPopMenu');
      const setPop = (open, restore = false) => {
        popBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        popMenu.classList.toggle('is-open', open);
        popMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
        if (!open && restore) popBtn.focus();
      };
      popBtn.addEventListener('click', (e) => { e.stopPropagation(); setPop(!popMenu.classList.contains('is-open')); });
      popMenu.addEventListener('click', () => setPop(false, true));
      box.addEventListener('click', (e) => {
        const psBtn = e.target.closest('[data-cf-popstyle]');
        if (psBtn) {
          e.stopPropagation();
          state.cfPopStyle = psBtn.getAttribute('data-cf-popstyle');
          catStageEl.setAttribute('data-popover', state.cfPopStyle);
          for (const b of box.querySelectorAll('[data-cf-popstyle]')) b.classList.toggle('is-active', b === psBtn);
          setPop(true);
          return;
        }
        const pBtn = e.target.closest('[data-cf-press]');
        if (pBtn) {
          const kind = pBtn.getAttribute('data-cf-press');
          const pv = $('#cfPressVal');
          if (pv) pv.textContent = kind === 'flat' ? '70ms flat detent' : (kind === '3d' ? '3px physical sink' : '240ms spring rebound');
        }
      });

      const dock = $('#cfDock');
      const tip = $('#cfTip');
      const warmLbl = $('#cfWarmLabel');
      let tipWarm = false;
      let tipTimer = null;
      let coolTimer = null;
      const showDockTip = (btn, idx) => {
        clearTimeout(coolTimer);
        clearTimeout(tipTimer);
        const place = () => {
          const stRect = dock.parentElement.getBoundingClientRect();
          const bRect = btn.getBoundingClientRect();
          tip.textContent = dockTools[idx].label;
          tip.style.setProperty('--tip-x', `${Math.max(0, Math.round(bRect.left - stRect.left + bRect.width / 2 - 28))}px`);
          tip.classList.add('is-visible');
          tip.setAttribute('aria-hidden', 'false');
        };
        if (tipWarm || state.rawMode) {
          place();
          warmLbl.textContent = isZh ? '热身生效：0ms 秒切' : 'Warmed: 0ms instant';
          return;
        }
        warmLbl.textContent = isZh ? '冷等 400ms…' : 'Wait 400ms…';
        tipTimer = setTimeout(() => {
          if (!warmLbl.isConnected) return;
          tipWarm = true;
          place();
          warmLbl.textContent = isZh ? '热身生效：0ms 秒切' : 'Warmed: 0ms instant';
        }, state.slowMo ? 800 : 400);
        state.catTimers.push(tipTimer);
      };
      const hideDockTip = () => {
        clearTimeout(tipTimer);
        tip.classList.remove('is-visible');
        tip.setAttribute('aria-hidden', 'true');
        coolTimer = setTimeout(() => {
          if (!warmLbl.isConnected) return;
          tipWarm = false;
          warmLbl.textContent = isZh ? '冷启动 400ms' : 'Cold 400ms delay';
        }, 300);
        state.catTimers.push(coolTimer);
      };
      dock.addEventListener('pointerover', (e) => { const b = e.target.closest('[data-cf-tool]'); if (b) showDockTip(b, Number(b.getAttribute('data-cf-tool'))); });
      dock.addEventListener('focusin', (e) => { const b = e.target.closest('[data-cf-tool]'); if (b) showDockTip(b, Number(b.getAttribute('data-cf-tool'))); });
      dock.addEventListener('pointerleave', hideDockTip);
      dock.addEventListener('focusout', (e) => { if (!dock.contains(e.relatedTarget)) hideDockTip(); });

      $('#cfToastBtn').addEventListener('click', () => {
        const st = $('#cfToastStack');
        while (st.children.length >= 3) st.firstElementChild.remove();
        const item = document.createElement('div');
        item.className = 'toast-item';
        item.innerHTML = `<span class="min-w-0 truncate">${isZh ? `三层堆叠通知 #${Math.floor(Math.random() * 90 + 10)}` : `Sonner card #${Math.floor(Math.random() * 90 + 10)}`}</span>`;
        st.appendChild(item);
      });
      return;
    }

    // ---------------- 5. LAYOUT & TRANSITIONS ----------------
    if (pattern.id === 'layout-transitions') {
      const tabs = isZh ? ['概览', '校验规则', '变更日志'] : ['Overview', 'Rules', 'Changelog'];
      const bodies = isZh
        ? ['顶部药丸 200ms 滑动指示，下方正文 0ms 瞬切零拖影。', '所有折叠容器均走 CSS grid-template-rows: 0fr → 1fr。', '弹窗打开后自动给父画布设 inert，Esc 无条件返还原按钮。']
        : ['Pill glides in 200ms; content body swaps cleanly at 0ms.', 'All expandable trays use grid-template-rows (zero height reflow).', 'Peek overlay isolates background via native inert & restores Esc focus.'];
      const stepHeights = isZh
        ? ['步骤 1 · 紧凑初始态（首帧自然高度呈现）', '步骤 2 · 展开风控明细行，外框通过 CSS Grid Tracks 平滑长高两倍，下方按钮顺滑下移不跳变。\n• 合成层校验通过\n• 焦距隔离就绪', '步骤 3 · ✓ 回缩完成']
        : ['Step 1 · Natural compact height on initial paint.', 'Step 2 · Expanded summary rows morph container smoothly via grid-template-rows.\n• Zero height jank\n• Native inert applied', 'Step 3 · ✓ Settled'];
      box.innerHTML = `
        <div class="cat-panel-grid">
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? 'Peek 景深缩退 (scale 0.95) + Tab 滑块' : 'Peek Scale(0.95) + Sliding Pill Tabs'}</span>
            </div>
            <div id="catPeekCanvas" class="arc-canvas">
              <div class="lt-tabs-shell" style="--lt-idx:${state.ltTab % 3}">
                <div class="lt-pill-bg" aria-hidden="true"></div>
                ${tabs.map((lbl, idx) => `<button type="button" class="lt-tab-btn${idx === state.ltTab % 3 ? ' is-active' : ''}" data-lt-tab="${idx}">${escHtml(lbl)}</button>`).join('')}
              </div>
              <button id="catPeekBtn" type="button" class="stage-btn">${isZh ? 'Peek 景深' : 'Open Peek'}</button>
            </div>
            <div id="catTabBody" class="tray-content" style="border:1px solid var(--st-border);border-radius:8px;background:var(--st-bg)">${escHtml(bodies[state.ltTab % 3])}</div>
          </div>
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '流体高度托盘 (grid-template-rows)' : 'Fluid-Height Step Tray'}</span>
              <span id="catStepNum" class="cat-card-note" style="font-family:var(--font-mono)">${(state.ltStep % 3) + 1} / 3</span>
            </div>
            <div class="tray-shell">
              ${stepHeights.map((txt, idx) => `
                <div class="tray-step-grid${idx === state.ltStep % 3 ? ' is-active' : ''}" data-cat-step="${idx}"${idx === state.ltStep % 3 ? '' : ' inert'}>
                  <div class="tray-step-inner"><div class="tray-content">${escHtml(txt).replace(/\n/g, '<br />')}</div></div>
                </div>
              `).join('')}
            </div>
            <button id="catStepNextBtn" type="button" class="stage-btn">${isZh ? '切换高度阶段 →' : 'Cycle Tray Height →'}</button>
          </div>
        </div>
        <div id="catPeekOverlay" class="arc-peek-overlay" inert>
          <div class="arc-peek-card" role="dialog" aria-modal="true" aria-label="Peek modal preview">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <strong style="font-size:13.5px">${isZh ? 'Peek 空间浮层' : 'Spatial Peek Modal'}</strong>
              <button id="catPeekCloseBtn" type="button" class="toast-close" aria-label="${isZh ? '关闭' : 'Close'}">×</button>
            </div>
            <p class="sig-hint" style="margin:0">${isZh ? '父画布已退至 scale(0.95) 并隔离焦点，按 Esc 返回原按钮。' : 'Parent canvas recessed to scale(0.95). Press Esc to restore focus.'}</p>
          </div>
        </div>
      `;
      const peekCanvas = $('#catPeekCanvas');
      const peekOv = $('#catPeekOverlay');
      const peekBtn = $('#catPeekBtn');
      const setPeek = (open, restore = false) => {
        peekCanvas.classList.toggle('is-peeking', open);
        peekOv.classList.toggle('is-open', open);
        if (open) { peekOv.removeAttribute('inert'); $('#catPeekCloseBtn').focus(); }
        else { peekOv.setAttribute('inert', ''); if (restore) peekBtn.focus(); }
      };
      peekBtn.addEventListener('click', () => setPeek(true));
      $('#catPeekCloseBtn').addEventListener('click', () => setPeek(false, true));
      peekOv.addEventListener('click', (e) => { if (e.target === peekOv) setPeek(false, true); });

      box.addEventListener('click', (e) => {
        const tBtn = e.target.closest('[data-lt-tab]');
        if (tBtn) {
          state.ltTab = Number(tBtn.getAttribute('data-lt-tab'));
          box.querySelector('.lt-tabs-shell').style.setProperty('--lt-idx', String(state.ltTab));
          for (const b of box.querySelectorAll('[data-lt-tab]')) b.classList.toggle('is-active', b === tBtn);
          $('#catTabBody').textContent = bodies[state.ltTab % 3];
        }
      });
      $('#catStepNextBtn').addEventListener('click', () => {
        state.ltStep = (state.ltStep + 1) % 3;
        for (const p of box.querySelectorAll('[data-cat-step]')) {
          const on = Number(p.getAttribute('data-cat-step')) === state.ltStep;
          p.classList.toggle('is-active', on);
          if (on) p.removeAttribute('inert');
          else p.setAttribute('inert', '');
        }
        $('#catStepNum').textContent = `${state.ltStep + 1} / 3`;
      });
      return;
    }

    // ---------------- 6. SCROLL & EDITORIAL ----------------
    if (pattern.id === 'scroll-editorial') {
      box.innerHTML = `
        <div class="cat-toolbar">
          <span id="seTelemetry" class="cat-card-note" style="font-family:var(--font-mono)">scroll 0% · once-only active</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button id="seScrollDownBtn" type="button" class="stage-btn">${isZh ? '平滑滚到底部 ↓' : 'Scroll Chapters ↓'}</button>
            <button id="seResetBtn" type="button" class="stage-btn">${isZh ? '重播章节揭示 ↻' : 'Replay Reveals ↻'}</button>
          </div>
        </div>
        <div id="seViewport" class="se-viewport" tabindex="0" aria-label="Scroll editorial demo">
          <div id="seHeader" class="se-sticky-header">
            <span>${isZh ? 'Editorial · 吸顶发丝描边 + 1:1 阅读条' : 'Editorial · Sticky Header + 1:1 Scrub Bar'}</span>
            <span id="sePct" style="font-family:var(--font-mono);font-size:11px;font-variant-numeric:tabular-nums">0%</span>
          </div>
          <div id="seBar" class="se-progress-bar"></div>
          <div class="se-chapters">
            <div class="se-chapter is-revealed" data-se-ch="0">
              <strong>01 · ${isZh ? '首屏立现，绝不延迟阅读' : 'First Fold Immediate'}</strong>
              <div class="cat-card-note">${isZh ? '往下滚动查看章节依次上浮（once=true，回滚不重复闪烁）' : 'Scroll down to trigger chapters once; scrolling up never re-hides.'}</div>
            </div>
            <div class="se-chapter" data-se-ch="1">
              <strong>02 · ${isZh ? '交错上限 <= 45ms' : 'Capped <= 45ms Stagger'}</strong>
              <div class="cat-card-note">${isZh ? '基于原生滚动进度 1:1 驱动顶部进度条，绝不劫持滚轮物理' : 'Native momentum 100% intact · progress bar uses transform: scaleX'}</div>
            </div>
            <div class="se-chapter" data-se-ch="2">
              <strong>03 · ${isZh ? '底部收敛收尾' : 'Grounded Landing Finale'}</strong>
              <div class="cat-card-note">${isZh ? '现在试试向上滚回顶部：已揭示的章节保持稳态不消失' : 'Scroll back up now — revealed chapters stay steadily visible'}</div>
            </div>
          </div>
        </div>
      `;
      const vp = $('#seViewport');
      const hdr = $('#seHeader');
      const bar = $('#seBar');
      const pctEl = $('#sePct');
      const syncScroll = () => {
        if (!vp.isConnected) return;
        const max = Math.max(1, vp.scrollHeight - vp.clientHeight);
        const p = Math.max(0, Math.min(1, vp.scrollTop / max));
        bar.style.setProperty('--se-p', p.toFixed(3));
        const pct = Math.round(p * 100);
        pctEl.textContent = `${pct}%`;
        hdr.classList.toggle('is-elevated', vp.scrollTop > 8);
        for (const ch of vp.querySelectorAll('.se-chapter')) {
          if (ch.offsetTop - vp.scrollTop < vp.clientHeight - 24) ch.classList.add('is-revealed');
        }
        const tEl = $('#seTelemetry');
        if (tEl) tEl.textContent = `scroll ${pct}% · ${vp.scrollTop > 8 ? 'sticky border on' : 'top flush'}`;
      };
      vp.addEventListener('scroll', syncScroll, { passive: true });
      $('#seScrollDownBtn').addEventListener('click', () => {
        vp.scrollTo({ top: vp.scrollHeight, behavior: state.rawMode ? 'auto' : 'smooth' });
      });
      $('#seResetBtn').addEventListener('click', () => {
        vp.scrollTop = 0;
        const chs = vp.querySelectorAll('.se-chapter');
        chs.forEach((c, idx) => c.classList.toggle('is-revealed', idx === 0));
        syncScroll();
      });
      return;
    }

    // ---------------- 7. GESTURES & MOBILE ----------------
    if (pattern.id === 'gestures-mobile') {
      const RUBBER_C = 0.55;
      const rubberBand = (x, dim) => (dim <= 0 || x === 0 ? 0 : (x < 0 ? -1 : 1) * ((Math.abs(x) * RUBBER_C * dim) / (dim + RUBBER_C * Math.abs(x))));
      box.innerHTML = `
        <div class="cat-panel-grid">
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '双曲橡胶阻尼越界 (c=0.55)' : 'Hyperbolic Rubber-Band (c=0.55)'}</span>
              <span id="gmRubberReadout" class="cat-card-note" style="font-family:var(--font-mono)">raw 0px → damped 0px</span>
            </div>
            <div id="gmRubberVp" class="rubber-viewport" aria-label="Hyperbolic rubber-band rail">
              <div id="gmRubberTrack" class="rubber-track">
                <div class="rubber-tile"><strong>${isZh ? '向右/向左用力拉越界' : 'Drag past edge'}</strong><span>c = 0.55 · pointercancel safe</span></div>
                <div class="rubber-tile"><strong>1:1 Tracking</strong><span>transition: none</span></div>
                <div class="rubber-tile"><strong>Safe Rebound</strong><span>340ms spring</span></div>
              </div>
            </div>
            <button id="gmSimRubberBtn" type="button" class="stage-btn">${isZh ? '一键演示越界橡胶回弹' : 'Simulate Edge Overscroll'}</button>
          </div>
          <div class="cat-card">
            <div class="cat-card-head">
              <span class="cat-card-title">${isZh ? '阻尼下拉刷新 + 安全区 ActionSheet' : 'Pull-to-Refresh + Safe-Area Sheet'}</span>
            </div>
            <div id="gmPtrHead" class="gm-ptr-head">${isZh ? '下拉刷新就绪（>= 400ms 最小驻留防闪烁）' : 'Pull-to-refresh ready (>= 400ms anti-flash)'}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button id="gmPtrBtn" type="button" class="stage-btn">${isZh ? '触发阻尼下拉刷新 ↓' : 'Trigger Refresh ↓'}</button>
              <button id="catSheetBtn" type="button" class="stage-btn">${isZh ? '安全区底部菜单 ↑' : 'Open ActionSheet ↑'}</button>
            </div>
          </div>
        </div>
        <div id="catSheetOverlay" class="wx-stage-overlay" inert>
          <div class="wx-sheet" role="dialog" aria-modal="true" aria-label="Mobile ActionSheet">
            <button type="button" class="wx-sheet-item" data-gm-act="pin">${isZh ? '置顶手势规范（含 safe-area-inset-bottom）' : 'Pin Gesture Contract (safe-area)'}</button>
            <button id="catSheetCancelBtn" type="button" class="wx-sheet-item is-cancel">${isZh ? '取消' : 'Cancel'}</button>
          </div>
        </div>
      `;
      const vp = $('#gmRubberVp');
      const tr = $('#gmRubberTrack');
      const rOut = $('#gmRubberReadout');
      let dragging = false; let startX = 0; let pos = 0; let startPos = 0;
      const getBounds = () => ({ min: Math.min(0, vp.clientWidth - 20 - tr.scrollWidth), max: 0, dim: Math.max(180, vp.clientWidth) });
      vp.addEventListener('pointerdown', (e) => { dragging = true; startX = e.clientX; startPos = pos; tr.classList.add('is-dragging'); if (vp.setPointerCapture) vp.setPointerCapture(e.pointerId); });
      vp.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const { min, max, dim } = getBounds();
        const raw = startPos + (e.clientX - startX);
        let mapped = raw;
        let over = 0;
        if (raw < min) { over = raw - min; mapped = state.rawMode ? min : min - rubberBand(min - raw, dim); }
        else if (raw > max) { over = raw - max; mapped = state.rawMode ? max : max + rubberBand(raw - max, dim); }
        tr.style.setProperty('--rb-x', `${mapped.toFixed(1)}px`);
        rOut.textContent = `raw ${Math.round(over)}px → damped ${Math.round(mapped - Math.max(min, Math.min(max, raw)))}px`;
      });
      const resetDrag = (cancelled) => {
        if (!dragging) return;
        dragging = false; tr.classList.remove('is-dragging');
        const { min, max } = getBounds();
        pos = cancelled ? startPos : Math.max(min, Math.min(max, pos));
        tr.style.setProperty('--rb-x', `${pos}px`);
        rOut.textContent = cancelled ? 'pointercancel → reset' : 'settled cleanly';
      };
      vp.addEventListener('pointerup', (e) => {
        const { min, max } = getBounds();
        pos = Math.max(min, Math.min(max, startPos + (e.clientX - startX)));
        resetDrag(false);
      });
      vp.addEventListener('pointercancel', () => resetDrag(true));

      $('#gmSimRubberBtn').addEventListener('click', () => {
        const damped = rubberBand(140, vp.clientWidth || 260);
        tr.style.setProperty('--rb-x', `${damped.toFixed(1)}px`);
        rOut.textContent = `raw 140px → damped ${damped.toFixed(0)}px`;
        state.catTimers.push(setTimeout(() => {
          tr.style.setProperty('--rb-x', '0px');
          rOut.textContent = 'rebounded (0px)';
        }, state.slowMo ? 680 : 280));
      });

      $('#gmPtrBtn').addEventListener('click', () => {
        const ptr = $('#gmPtrHead');
        ptr.classList.add('is-refreshing');
        ptr.textContent = isZh ? '正在阻尼刷新…（480ms 防闪烁驻留）' : 'Refreshing at detent…';
        state.catTimers.push(setTimeout(() => {
          ptr.classList.remove('is-refreshing');
          ptr.textContent = isZh ? '✓ 刷新完成，平稳收拢回原位' : '✓ Updated cleanly';
        }, state.rawMode ? 120 : 620));
      });

      const sheetOv = $('#catSheetOverlay');
      const sheetBtn = $('#catSheetBtn');
      const setSheet = (open, restore = false) => {
        sheetOv.classList.toggle('is-open', open);
        if (open) { sheetOv.removeAttribute('inert'); $('#catSheetCancelBtn').focus(); }
        else { sheetOv.setAttribute('inert', ''); if (restore) sheetBtn.focus(); }
      };
      sheetBtn.addEventListener('click', () => setSheet(true));
      $('#catSheetCancelBtn').addEventListener('click', () => setSheet(false, true));
      sheetOv.addEventListener('click', (e) => {
        if (e.target === sheetOv || e.target.closest('[data-gm-act]')) setSheet(false, true);
      });
      return;
    }

    // ---------------- 8. AI & MULTIMODAL ----------------
    const orbModes = [
      { id: 'listening', en: 'Listening', zh: '聆听中' },
      { id: 'thinking', en: 'Thinking', zh: '思考中' },
      { id: 'speaking', en: 'Speaking', zh: '朗读中' },
    ];
    box.innerHTML = `
      <div class="cat-panel-grid">
        <div class="cat-card">
          <div class="cat-card-head">
            <span class="cat-card-title">${isZh ? '三态合成层语音球 + Diff 微闪' : '3-State Voice Orb + Code Diff Flash'}</span>
          </div>
          <div class="gpt-orb-stage" style="padding:10px 12px">
            <div style="display:flex;align-items:center;gap:12px">
              <div id="catOrbWrap" class="gpt-orb-wrap" data-mode="${escHtml(state.gptMode)}">
                <span class="gpt-orb-ring" aria-hidden="true"></span>
                <span class="gpt-orb" aria-hidden="true"></span>
              </div>
              <strong id="catOrbLabel" style="font-size:13px">${escHtml(isZh ? (orbModes.find((m) => m.id === state.gptMode)?.zh || '聆听中') : (orbModes.find((m) => m.id === state.gptMode)?.en || 'Listening'))}</strong>
            </div>
            <div class="seg-group" role="group" aria-label="Voice orb state">
              ${orbModes.map((m) => `<button type="button" class="seg-btn${m.id === state.gptMode ? ' is-active' : ''}" data-cat-orb="${m.id}">${escHtml(isZh ? m.zh : m.en)}</button>`).join('')}
            </div>
          </div>
          <div id="catDiffBox" class="cur-diff-box">
            <span class="cur-line is-del">- overflow-anchor: none;</span>
            <span class="cur-line is-add">+ smartScrollLock(tolerancePx = 36)</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button id="catDiffOkBtn" type="button" class="stage-btn">${isZh ? '⌘Y 采纳 Diff' : '⌘Y Accept'}</button>
            <button id="catDiffNoBtn" type="button" class="stage-btn">${isZh ? '⌘N 拒绝' : '⌘N Reject'}</button>
          </div>
        </div>
        <div class="cat-card">
          <div class="cat-card-head">
            <span class="cat-card-title">${isZh ? '220ms 柔显流式 + 36px 不抢滚轮' : '220ms Ink Stream + 36px Scroll Lock'}</span>
            <span id="catLockPill" class="lock-pill">${isZh ? '锁底：跟随中' : 'Following'}</span>
          </div>
          <div id="catStreamBox" class="claude-stream-box" tabindex="0" aria-label="Streaming AI response">${isZh ? '点击下方开始流式输出，中途往上滚立即释放控制权。' : 'Click Stream below; scroll upward mid-stream to unlock auto-follow.'}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button id="catStreamBtn" type="button" class="stage-btn">${isZh ? '开始流式输出' : 'Stream Tokens'}</button>
            <button id="catJumpBtn" type="button" class="stage-btn" hidden>${isZh ? '↓ 回到底部' : '↓ Latest'}</button>
            <button id="catEmergeBtn" type="button" class="stage-btn">${isZh ? '生成显影 ↻' : 'Emerge UI ↻'}</button>
          </div>
          <div id="catEmergeCard" class="v0-card" style="padding:9px 11px;font-size:12px">
            ${isZh ? 'blur(8px) → 0 生成式 UI 显影画布已就绪（点击「生成显影」重播）。' : 'blur(8px) → 0 generative UI canvas ready (click Emerge UI).'}
          </div>
        </div>
      </div>
    `;

    $('#catEmergeBtn').addEventListener('click', () => {
      const card = $('#catEmergeCard');
      card.classList.remove('is-materializing');
      void card.offsetWidth;
      if (!state.rawMode) card.classList.add('is-materializing');
    });

    box.addEventListener('click', (e) => {
      const oBtn = e.target.closest('[data-cat-orb]');
      if (oBtn) {
        state.gptMode = oBtn.getAttribute('data-cat-orb');
        $('#catOrbWrap').setAttribute('data-mode', state.gptMode);
        const rec = orbModes.find((m) => m.id === state.gptMode);
        $('#catOrbLabel').textContent = isZh ? rec.zh : rec.en;
        for (const b of box.querySelectorAll('[data-cat-orb]')) b.classList.toggle('is-active', b === oBtn);
      }
    });
    const flashCatDiff = (ok) => {
      const db = $('#catDiffBox');
      db.classList.remove('is-flash-ok', 'is-flash-no');
      void db.offsetWidth;
      if (!state.rawMode) db.classList.add(ok ? 'is-flash-ok' : 'is-flash-no');
    };
    $('#catDiffOkBtn').addEventListener('click', () => flashCatDiff(true));
    $('#catDiffNoBtn').addEventListener('click', () => flashCatDiff(false));

    const sb = $('#catStreamBox');
    const lp = $('#catLockPill');
    const jb = $('#catJumpBtn');
    let locked = true;
    const syncLock = () => {
      lp.classList.toggle('is-unlocked', !locked);
      lp.textContent = locked ? (isZh ? '锁底：跟随中' : 'Following') : (isZh ? '已脱锁（尊重上翻）' : 'Unlocked');
      jb.hidden = locked;
    };
    sb.addEventListener('scroll', () => {
      if (!sb.isConnected) return;
      locked = sb.scrollHeight <= sb.clientHeight || (sb.scrollHeight - (sb.scrollTop + sb.clientHeight) <= 36);
      syncLock();
    }, { passive: true });
    jb.addEventListener('click', () => { sb.scrollTop = sb.scrollHeight; locked = true; syncLock(); });
    $('#catStreamBtn').addEventListener('click', () => {
      clearCategoryTimers();
      sb.innerHTML = '';
      locked = true;
      syncLock();
      const chunks = isZh
        ? ['流式输出的黄金铁律：', '220ms 柔显抹平网络抖动，', '不可变节点追加保留文本拖选，', '\n\n更重要的是 36px 智能锁底容差：', '只要读者往上翻超过 36px，', '立即放手绝不跟用户抢滚动条。']
        : ['Rule #1 of AI streaming: ', '220ms ink softening smooths jitter ', 'while immutable spans keep selection intact.\n\n', 'Even more critical: 36px scroll-lock tolerance ', 'releases control the instant a reader scrolls upward.'];
      let i = 0;
      const tid = setInterval(() => {
        if (i >= chunks.length) { clearInterval(tid); return; }
        chunks[i++].split('\n').forEach((part, pIdx) => {
          if (pIdx > 0) sb.appendChild(document.createElement('br'));
          if (part) {
            const sp = document.createElement('span');
            sp.className = 'stream-chunk';
            sp.textContent = part;
            sb.appendChild(sp);
          }
        });
        if (state.rawMode || locked) sb.scrollTop = sb.scrollHeight;
      }, state.slowMo ? 480 : 180);
      state.catTimers.push(tid);
    });
  }

  function resetPreviewStageControls(item) {
    clearSbTimers();
    clearSignatureTimers();
    clearCategoryTimers();
    setStateButton('idle');
    setStdFormButton('idle');
    const toastStack = $('#demoToastStack');
    if (toastStack) toastStack.innerHTML = '';
    const popMenu = $('#demoPopoverMenu');
    if (popMenu) {
      popMenu.style.transition = 'none';
      popMenu.classList.remove('is-open');
      popMenu.setAttribute('aria-hidden', 'true');
      $('#demoPopoverBtn')?.setAttribute('aria-expanded', 'false');
    }
    applyBrandMotionVars(item);
    syncModeChrome();
    renderDirectory();
    renderSpecimenHeaderAndTelemetry(item);
    if (popMenu) {
      void popMenu.offsetWidth;
      popMenu.style.transition = '';
    }
    renderDocs(item);
    renderSignatureModule(item);
    syncUrl();
  }

  function activateDocTab(target) {
    state.inspTab = target;
    for (const tBtn of $$('.doc-tab')) {
      const on = tBtn.getAttribute('data-insp') === target;
      tBtn.classList.toggle('is-active', on);
      tBtn.setAttribute('aria-selected', on ? 'true' : 'false');
    }
    for (const panel of $$('.doc-panel')) {
      panel.classList.toggle('is-active', panel.getAttribute('data-insp-panel') === target);
    }
  }

  function selectStandard({ labTab = null, docTab = null, scrollTop = false } = {}) {
    if (!standardSpec) {
      selectBrand(state.activeBrandId, { scrollTop });
      return;
    }
    const prevMode = state.viewMode;
    state.viewMode = 'standard';
    if (labTab) state.labTab = labTab;
    else if (prevMode !== 'standard') state.labTab = 'forms';
    state.stdRailKey = docTab ? `doc:${docTab}` : state.labTab;
    state.surface = null;
    resetPreviewStageControls(standardSpec);
    if (docTab) {
      activateDocTab(docTab);
      $('.doc-tabs-bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (scrollTop) $('#workbench')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function selectCategory(catId, { scrollTop = false } = {}) {
    const pattern = getPattern(catId);
    if (!pattern) return;
    state.viewMode = 'category';
    state.activeCategoryId = pattern.id;
    state.surface = null;
    clearSbTimers();
    clearSignatureTimers();
    clearCategoryTimers();
    applyBrandMotionVars(pattern);
    syncModeChrome();
    renderDirectory();
    renderSpecimenHeaderAndTelemetry(pattern);
    renderDocs(pattern);
    renderCategoryStudio(pattern);
    syncUrl();
    if (scrollTop) $('#workbench')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function selectBrand(brandId, { scrollTop = false } = {}) {
    const brand = getBrand(brandId);
    const prevMode = state.viewMode;
    state.viewMode = 'brand';
    state.activeBrandId = brand.id;
    if (prevMode !== 'brand') state.labTab = 'signature';
    state.surface = null;
    resetPreviewStageControls(brand);
    if (scrollTop) $('#workbench')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function switchViewMode(mode, { brandId = null, catId = null, scrollTop = false } = {}) {
    if (mode === 'standard' && standardSpec) {
      selectStandard({ scrollTop });
    } else if (mode === 'category' && patterns.length) {
      selectCategory(catId || state.activeCategoryId, { scrollTop });
    } else {
      selectBrand(brandId || state.activeBrandId, { scrollTop });
    }
  }

  function bindEvents() {
    $('#langToggle').addEventListener('click', () => {
      state.lang = state.lang === 'zh' ? 'en' : 'zh';
      try { localStorage.setItem('amm_lang', state.lang); } catch { /* ignore */ }
      applyI18n();
      renderCompareArena();
      const item = getActiveItem();
      renderDirectory();
      renderSpecimenHeaderAndTelemetry(item);
      renderDocs(item);
      if (state.viewMode === 'category') renderCategoryStudio(item);
      else renderSignatureModule(item);
      syncUrl();
    });

    $('#viewModeTabs')?.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-view-mode]');
      if (!tab) return;
      switchViewMode(tab.getAttribute('data-view-mode'));
    });

    $('#navStandard')?.addEventListener('click', (e) => {
      e.preventDefault();
      switchViewMode('standard', { scrollTop: true });
    });

    $('#navCategories')?.addEventListener('click', (e) => {
      e.preventDefault();
      switchViewMode('category', { scrollTop: true });
    });

    $('#navBrands')?.addEventListener('click', (e) => {
      e.preventDefault();
      switchViewMode('brand', { scrollTop: true });
    });

    $('#catRelatedBrands')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump-brand]');
      if (!btn) return;
      switchViewMode('brand', { brandId: btn.getAttribute('data-jump-brand') });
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

    $('#scenarioFilters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-scenario]');
      if (!btn) return;
      state.scenarioFilter = btn.getAttribute('data-scenario');
      for (const sBtn of $$('#scenarioFilters .scenario-link')) sBtn.classList.toggle('is-active', sBtn === btn);
      renderDirectory();
    });

    $('#brandList').addEventListener('click', (e) => {
      const copyStdBtn = e.target.closest('[data-row-copy-std]');
      if (copyStdBtn && standardSpec) {
        copyWithFeedback(state.lang === 'zh' ? standardSpec.instantPromptZh : standardSpec.instantPromptEn, copyStdBtn);
        return;
      }
      const selStdBtn = e.target.closest('[data-std-section]');
      if (selStdBtn) {
        const key = selStdBtn.getAttribute('data-std-section') || 'forms';
        state.stdRailKey = key;
        if (key.startsWith('doc:')) {
          renderDirectory();
          activateDocTab(key.slice(4));
          $('.doc-tabs-bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          state.labTab = key;
          renderDirectory();
          syncLabTabUi();
          if (state.labTab === 'data') renderStdMiniBars();
        }
        return;
      }
      const copyCatBtn = e.target.closest('[data-row-copy-cat]');
      if (copyCatBtn) {
        const p = getPattern(copyCatBtn.getAttribute('data-row-copy-cat'));
        copyWithFeedback(state.lang === 'zh' ? p.instantPromptZh : p.instantPromptEn, copyCatBtn);
        return;
      }
      const selCatBtn = e.target.closest('[data-select-cat]');
      if (selCatBtn) {
        selectCategory(selCatBtn.getAttribute('data-select-cat'));
        return;
      }
      const copyBtn = e.target.closest('[data-row-copy]');
      if (copyBtn) {
        const b = getBrand(copyBtn.getAttribute('data-row-copy'));
        copyWithFeedback(state.lang === 'zh' ? b.instantPromptZh : b.instantPromptEn, copyBtn);
        return;
      }
      const selBtn = e.target.closest('[data-select-brand]');
      if (selBtn) selectBrand(selBtn.getAttribute('data-select-brand'));
    });

    $('#cmpPopBtn')?.addEventListener('click', () => triggerComparePopovers());
    $('#cmpSaveBtn')?.addEventListener('click', () => triggerCompareState({ shouldFail: false }));
    $('#cmpErrBtn')?.addEventListener('click', () => triggerCompareState({ shouldFail: true }));
    $('#cmpAutoBtn')?.addEventListener('click', () => runCompareAutoShowcase());
    $('#cmpSlowBtn')?.addEventListener('click', (e) => {
      state.compareSlowMo = !state.compareSlowMo;
      e.currentTarget.setAttribute('aria-pressed', state.compareSlowMo ? 'true' : 'false');
      renderCompareArena();
    });
    $('#compareGrid')?.addEventListener('change', (e) => {
      const sel = e.target.closest('[data-cmp-slot]');
      if (!sel) return;
      const idx = Number(sel.getAttribute('data-cmp-slot'));
      state.compareSlots[idx] = sel.value;
      renderCompareArena();
    });
    $('#compareGrid')?.addEventListener('click', (e) => {
      const copyBtn = e.target.closest('[data-cmp-copy]');
      if (copyBtn) {
        const b = getBrand(copyBtn.getAttribute('data-cmp-copy'));
        copyWithFeedback(state.lang === 'zh' ? b.instantPromptZh : b.instantPromptEn, copyBtn);
        return;
      }
      if (e.target.closest('.cmp-pop-btn')) {
        triggerComparePopovers();
        return;
      }
      if (e.target.closest('.cmp-state-btn')) {
        triggerCompareState({ shouldFail: false });
      }
    });

    $('#primaryCopyBtn').addEventListener('click', (e) => {
      const item = getActiveItem();
      copyWithFeedback(state.lang === 'zh' ? item.instantPromptZh : item.instantPromptEn, e.currentTarget);
    });

    $('#secondaryMdBtn').addEventListener('click', (e) => {
      copyWithFeedback(getActiveItem().raw, e.currentTarget);
    });

    $('#exportPngBtn').addEventListener('click', () => exportBrandCardPng(getActiveItem()));

    $('#slowMoBtn').addEventListener('click', (e) => {
      state.slowMo = !state.slowMo;
      e.currentTarget.setAttribute('aria-pressed', state.slowMo ? 'true' : 'false');
      const item = getActiveItem();
      applyBrandMotionVars(item);
      renderSpecimenHeaderAndTelemetry(item);
    });

    $('#rawModeBtn').addEventListener('click', (e) => {
      state.rawMode = !state.rawMode;
      e.currentTarget.setAttribute('aria-pressed', state.rawMode ? 'true' : 'false');
      const item = getActiveItem();
      renderSpecimenHeaderAndTelemetry(item);
      if (state.viewMode === 'category') renderCategoryStudio(item);
    });

    $('#surfaceModeBtn').addEventListener('click', () => {
      const item = getActiveItem();
      const cur = state.surface || item.surface_polarity || 'dark';
      state.surface = cur === 'dark' ? 'light' : 'dark';
      renderSpecimenHeaderAndTelemetry(item);
    });

    $('#compMatrixSearch')?.addEventListener('input', (e) => {
      state.compSearchQuery = e.target.value;
      renderCompMatrixTable(getActiveItem());
    });

    $('#compDomainFilters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-comp-domain]');
      if (!btn) return;
      state.compDomainFilter = btn.getAttribute('data-comp-domain') || 'all';
      renderCompMatrixTable(getActiveItem());
    });

    for (const tab of $$('.doc-tab')) {
      tab.addEventListener('click', () => {
        activateDocTab(tab.getAttribute('data-insp'));
      });
    }

    $('#copyPromptBtn').addEventListener('click', (e) => {
      const item = getActiveItem();
      copyWithFeedback(state.lang === 'zh' ? item.instantPromptZh : item.instantPromptEn, e.currentTarget);
    });

    $('#copyRawBtn').addEventListener('click', (e) => copyWithFeedback(getActiveItem().raw, e.currentTarget));
    $('#shareLinkBtn').addEventListener('click', (e) => copyWithFeedback(location.href, e.currentTarget));
    $('#copyCliAddBtn').addEventListener('click', (e) => copyWithFeedback(`npx github:Wangjian-damon/awesome-motion-md add ${getActiveItem().id}`, e.currentTarget));
    $('#copyLintBtn').addEventListener('click', (e) => copyWithFeedback('npx github:Wangjian-damon/motion-kit lint ./src', e.currentTarget));

    $('#downloadRawBtn').addEventListener('click', () => {
      const item = getActiveItem();
      const blob = new Blob([item.raw], { type: 'text/markdown;charset=utf-8' });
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
  renderCompareArena();
  initSharedWidgets();
  bindEvents();
  if (state.viewMode === 'standard' && standardSpec) selectStandard();
  else if (state.viewMode === 'category' && patterns.length) selectCategory(state.activeCategoryId);
  else selectBrand(state.activeBrandId);
})();
