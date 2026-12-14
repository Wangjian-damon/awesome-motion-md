/**
 * schema.mjs — Zero-dependency MOTION.md parser, validator, and brand-specific prompt builder.
 */

import fs from 'node:fs';
import path from 'node:path';

export const SPEC_VERSION = '2.0';
export const SUPPORTED_VERSIONS = new Set(['1.0', '1.1', '2.0']);

export const ALLOWED_TONES = new Set(['restrained', 'balanced', 'showcase']);
export const ALLOWED_TIERS = new Set(['core', 'showcase']);
export const ALLOWED_PLATFORMS = new Set(['web', 'desktop', 'ios', 'android', 'miniprogram']);
export const ALLOWED_SCENARIOS = new Set([
  'ai-product',
  'landing-scroll',
  'saas-dashboard',
  'mobile-app',
  'ecommerce',
  'media-social',
  'creative-canvas',
]);

export const MACRO_ENUMS = {
  page_transition: new Set(['instant-swap', 'shared-element', 'directional-push', 'modal-scale-down', 'editorial-fade']),
  scroll: new Set(['none', 'sticky-fade', 'narrative-reveal', 'snap-paging', 'smart-lock-36px']),
  data_feedback: new Set(['instant-rows', 'tabular-roll', 'live-flash', 'optimistic-pop', 'blur-to-sharp']),
  gesture: new Set(['none', 'rubber-band', 'swipe-edge', 'drag-reorder', 'snap-sheet']),
};

export const MACRO_COPY = {
  page_transition: {
    'instant-swap': {
      en: 'Instant `0ms` route & sidebar view swap (zero page-level transition latency)',
      zh: '路由与视图 `0ms` 瞬切（工具型产品不做整页切换延迟）',
    },
    'shared-element': {
      en: 'Continuous shared-element / framed Peek continuity (`300–340ms` scale + translate morph)',
      zh: '连续共享元素 / 框架式视窗展开（`300–340ms` 缩放位移动态连续）',
    },
    'directional-push': {
      en: 'Directional horizontal or stacked view push (`translate3d` with velocity-aligned exit)',
      zh: '方向感水平/层叠推入转场（带方向语义与速度连续性）',
    },
    'modal-scale-down': {
      en: 'Background canvas depth-scale regression (`scale(0.94–0.95)`) behind entering overlay/sheet',
      zh: '浮层弹出时底层背景轻微景深缩退（`scale(0.94–0.95)`）突出层级纵深',
    },
    'editorial-fade': {
      en: 'Calm editorial cross-dissolve (`200–260ms opacity`, zero jarring spatial slide)',
      zh: '沉静编辑感纯透明淡融切页（`200–260ms`，不做夸张整屏飞入）',
    },
  },
  scroll: {
    none: {
      en: 'Zero decorative scroll reveals — 100% native instant scrolling across dense UI',
      zh: '不做装饰性滚动入场 — 高密界面坚持 100% 原生无阻尼滚屏',
    },
    'sticky-fade': {
      en: 'Sticky bar hairline border / edge fade (`scroll-fade` mask strictly on scroll offset)',
      zh: '吸顶栏微显描边 + 滚屏边缘渐变遮罩（仅随滚动偏移驱动，零重排）',
    },
    'narrative-reveal': {
      en: 'Once-only scroll narrative reveal (`translateY(16px)` + `opacity`, `<=45ms` stagger cap)',
      zh: '营销叙事滚动逐段揭示（`once-only` 仅触发一次，交错延迟 `<=45ms` 封顶）',
    },
    'snap-paging': {
      en: 'Velocity-locked vertical/horizontal snap paging (`1:1` drag, crisp decelerated lock)',
      zh: '全屏/画廊阻尼吸附翻页（拖拽 `1:1` 跟手，松手按速度干净落页）',
    },
    'smart-lock-36px': {
      en: 'AI/Feed `36px` smart scroll lock — instant auto-unlock when user scrolls upward',
      zh: '流式 `36px` 智能锁底 — 用户上翻超出 `36px` 立即让出滚动控制权',
    },
  },
  data_feedback: {
    'instant-rows': {
      en: '`0ms` instant sorting, search filtering, and dense row focus updates',
      zh: '表格排序、搜索过滤与行焦点 `0ms` 瞬时落定（禁止洗牌闪烁）',
    },
    'tabular-roll': {
      en: '`tabular-nums` single-digit vertical roll (`240–300ms`) with locked decimal/column alignment',
      zh: '等宽单数位垂直滚动（`240–300ms`），小数点与列宽全程纹丝不动',
    },
    'live-flash': {
      en: 'Brief restrained cell/diff highlight flash (`180–360ms` background tint, zero reflow)',
      zh: '实时单元格 / 行内 Diff 轻柔背景闪烁（`180–360ms` 语义提示，零重排）',
    },
    'optimistic-pop': {
      en: '`0ms` optimistic count & toggle micro-pop (`scale 0.85->1.2->1`) without waiting on network',
      zh: '`0ms` 乐观计数与状态微爆（不等接口返回先行反馈）',
    },
    'blur-to-sharp': {
      en: 'Soft blur-to-sharp generative emergence (`blur(4–8px)->0` + `opacity` for AI output/UI)',
      zh: 'AI 生成态渐进清晰揭幕（`blur(4–8px)→0` + 透明淡入平滑网络抖动）',
    },
  },
  gesture: {
    none: {
      en: 'Keyboard/pointer precision first — zero drag-gesture intercept overhead',
      zh: '桌面键盘与指针效率优先 — 不拦截额外拖拽手势',
    },
    'rubber-band': {
      en: 'Hyperbolic boundary resistance (`c=0.55`: `(x*0.55*dim)/(dim+0.55*|x|)`) + `pointercancel` rollback',
      zh: 'iOS 双曲橡胶阻尼越界（`c=0.55`）+ 必绑 `pointercancel` 归位',
    },
    'swipe-edge': {
      en: '`1:1` horizontal row/edge swipe (`touch-action: pan-y`), `>28%` commit or clean spring revert',
      zh: '`1:1` 跟手横滑/边缘返回（`touch-action: pan-y` 锁纵滑，超过 28% 或快速轻弹提交）',
    },
    'drag-reorder': {
      en: 'Lifted card elevation + `0ms` crisp `2px` drop-line slot snapping',
      zh: '拖拽卡片轻微抬起阴影 + `0ms` 瞬贴 `2px` 目标插槽线',
    },
    'snap-sheet': {
      en: 'Velocity-projected multi-detent bottom/peek sheet (`pos + v * 140ms`) with `inert` scrim',
      zh: '带速度投影的多停靠半屏抽屉（`pos + v * 140ms`）配 `inert` 焦点隔离',
    },
  },
};

export const MECHANIC_ENUMS = {
  press: new Set(['flat-detent', '3d-key-sink', 'squishy-spring', 'arrow-nudge', 'tonal-highlight']),
  popover: new Set(['snap-sharp', 'perspective-fold', 'spring-glass', 'bouncy-hop', 'ink-dissolve', 'flat-drop', 'blur-morph']),
  state_button: new Set(['crisp-swap', 'vertical-blur-roll', '3d-key-pop', 'ink-fade', 'flat-replace', 'slide-clean']),
  error: new Set(['border-flash', 'ios-passcode-shake', 'playful-tilt-shake', 'micro-nudge', 'calm-fade', 'hud-alert']),
  toast: new Set(['compact-bottom', 'top-island-drop', 'right-slide', 'center-hud', 'bottom-banner', 'stacked-sonner']),
  accordion: new Set(['crisp-snap', 'smooth-poise', 'spring-unfold', 'blur-reveal', 'mechanical-slide']),
};

export const MECHANIC_COPY = {
  press: {
    'flat-detent': {
      en: 'Flat micro-detent (`scale(0.985)` in `65–75ms`, zero overshoot)',
      zh: '极微平面按压棘轮（`scale(0.985)`、`65–75ms`，零回弹）',
    },
    '3d-key-sink': {
      en: '3D physical bottom-lip sink (`translateY(3px)` collapsing 4px solid lip shadow in `75ms`)',
      zh: '3D 实体按键物理下沉（`translateY(3px)` 压扁底部 4px 立体阴影，`75ms`）',
    },
    'squishy-spring': {
      en: 'Weighted tactile squeeze (`scale(0.95)` press with smooth spring rebound)',
      zh: '有重量的触感按压（`scale(0.95)` 压缩配弹簧回弹）',
    },
    'arrow-nudge': {
      en: 'Subtle directional poise (`scale(0.97)` press + `2–3px` trailing chevron nudge on hover)',
      zh: '克制方向微推（`scale(0.97)` 按压 + 悬停时右箭头轻移 `2–3px`）',
    },
    'tonal-highlight': {
      en: 'Flat tonal surface press (gentle contrast darken, minimal/zero scale shift)',
      zh: '平面色调按压高亮（轻度底色加深，几乎不做缩放变形）',
    },
  },
  popover: {
    'snap-sharp': {
      en: 'Razor-sharp trigger snap (`scale(0.98) translateY(-2px)` -> `1` in `140–170ms`, zero blur, zero overshoot)',
      zh: '极速利落贴点弹出（`scale(0.98) translateY(-2px)` -> `1`，`140–170ms`，无模糊、零过冲）',
    },
    'perspective-fold': {
      en: '3D perspective card hinge unfold (`perspective(700px) rotateX(-9deg) translateY(-6px)` -> flat, `220ms`)',
      zh: '3D 透视折页展开（`perspective(700px) rotateX(-9deg) translateY(-6px)` 展平，`220ms`）',
    },
    'spring-glass': {
      en: 'Translucent spring pop (`scale(0.88)` + `backdrop-filter: blur(14px)` with elastic overshoot from trigger corner)',
      zh: '毛玻璃弹簧弹出（从触发角 `scale(0.88)` + 毛玻璃背景带弹性过冲展开）',
    },
    'bouncy-hop': {
      en: 'Playful chunky hop (`scale(0.86) translateY(-10px) rotate(-1.5deg)` -> elastic bounce settle)',
      zh: '俏皮立体弹跳落入（`scale(0.86) translateY(-10px) rotate(-1.5deg)` 带明显 Q 弹过冲）',
    },
    'ink-dissolve': {
      en: 'Editorial ink dissolve (ZERO scale zoom — pure `opacity: 0->1` + `blur(3px->0)` + `translateY(-2px)`)',
      zh: '编辑感墨水溶解（不做缩放——纯 `opacity 0→1` + `blur(3px→0)` 轻柔浮现）',
    },
    'flat-drop': {
      en: 'Clean mechanical vertical drop (ZERO scale — critically damped `translateY(-10px -> 0)` sheet drop)',
      zh: '原生机械垂直下拉（不做缩放——临界阻尼 `translateY(-10px→0)` 干脆滑落）',
    },
    'blur-morph': {
      en: 'Silky blur-morph reveal (`scale(0.92)` + `blur(5px -> 0)` with heavily damped curve)',
      zh: '丝滑模糊形变浮出（`scale(0.92)` + `blur(5px→0)` 配高阻尼曲线）',
    },
  },
  state_button: {
    'crisp-swap': {
      en: 'Crisp in-place opacity crossfade (`120ms`, ZERO vertical label travel, zero width jump)',
      zh: '原地干脆透明切换（`120ms`，不做上下滚字，零宽跳）',
    },
    'vertical-blur-roll': {
      en: 'Vertical blur-roll label swap (`±0.7em` + `blur(2.5px)` inside `grid-area: 1/1`, exit faster than enter)',
      zh: '垂直微糊滚字切换（同格 Grid 内 `±0.7em` + `blur(2.5px)`，退快进稳）',
    },
    '3d-key-pop': {
      en: '3D key-lip compress + energetic spring pop (`scale(1 -> 1.06 -> 1)`) upon success',
      zh: '3D 键帽下沉 + 成功瞬间弹性上跳庆祝（`scale(1→1.06→1)`）',
    },
    'ink-fade': {
      en: 'Quiet ink-blur crossfade (`opacity` + `blur(2px->0)`, zero vertical motion)',
      zh: '安静墨水淡化切换（`opacity` + `blur(2px→0)`，无上下位移）',
    },
    'flat-replace': {
      en: 'Direct flat icon/label replacement (`100ms` crisp swap, no slide or blur)',
      zh: '极简平面图标/文案直换（`100ms` 利落替换，无位移无模糊）',
    },
    'slide-clean': {
      en: 'Clean crisp vertical slide (`±0.45em`, zero blur, deliberate `220ms` poise)',
      zh: '干净垂直错位切换（`±0.45em`，不加模糊，`220ms` 稳健过渡）',
    },
  },
  error: {
    'border-flash': {
      en: 'NO shake — instant red border/ring flash + crisp inline error state (productivity tools never wobble)',
      zh: '不抖动——瞬时红边脉冲 + 行内错误态（效率工具绝不摇晃）',
    },
    'ios-passcode-shake': {
      en: 'Classic iOS 3-cycle rapid damped horizontal passcode shake (`±9px -> ±6px -> ±3px`, `400ms`)',
      zh: '经典 iOS 密码式三段高频阻尼横抖（`±9px → ±6px → ±3px`，`400ms`）',
    },
    'playful-tilt-shake': {
      en: 'Chunky playful tilt-wobble (`±7px` + `rotate(±2deg)`, `360ms`) keeping retry instantly clickable',
      zh: '俏皮带倾角弹性晃动（`±7px` + `rotate(±2deg)`，`360ms`），不阻塞立刻重试',
    },
    'micro-nudge': {
      en: 'Restrained single tight micro-nudge (`±3px`, `220ms`) + calm red focus ring',
      zh: '极克制单次微震（`±3px`，`220ms`）配冷静红框提示',
    },
    'calm-fade': {
      en: 'NO shake — quiet color/opacity transition into calm inline retry state',
      zh: '不抖动——安静渐变切入行内重试态，零晃动干扰',
    },
    'hud-alert': {
      en: 'NO shake — centered dark HUD alert capsule (`scale(0.94)` crisp fade)',
      zh: '不抖动——弹出居中暗色 HUD 轻提示胶囊（`scale(0.94)` 干脆淡入）',
    },
  },
  toast: {
    'compact-bottom': {
      en: 'Compact bottom-aligned pill (`translateY(6px)` crisp fade, `150–180ms`)',
      zh: '底部紧凑轻提示（`translateY(6px)` 利落浮现，`150–180ms`）',
    },
    'top-island-drop': {
      en: 'Top-center Dynamic Island drop (`translateY(-14px) scale(0.90)` spring pill from top)',
      zh: '顶部居中灵动岛式落入（`translateY(-14px) scale(0.90)` 弹簧药丸下坠）',
    },
    'right-slide': {
      en: 'Right-edge horizontal slide-in (`translateX(18px) -> 0`, `220ms` quart-out)',
      zh: '右侧边缘水平滑入（`translateX(18px) → 0`，`220ms` 稳健减速）',
    },
    'center-hud': {
      en: 'Centered dark translucent HUD capsule (`scale(0.94) -> 1`, `160ms`, native mobile pattern)',
      zh: '居中暗色半透 HUD 胶囊（`scale(0.94) → 1`，`160ms`，国民 App 经典模式）',
    },
    'bottom-banner': {
      en: 'Bold full-width bottom feedback banner rising with elastic pop (`translateY(14px)` -> overshoot)',
      zh: '底部通栏强反馈横幅带弹性上弹（`translateY(14px)` 过冲升起）',
    },
    'stacked-sonner': {
      en: '3-layer depth-stacked Sonner cards (`scale 1 / 0.95 / 0.90` expanding cleanly on hover)',
      zh: '三层景深堆叠 Sonner 卡片（`scale 1 / 0.95 / 0.90`，悬停顺滑展开）',
    },
  },
  accordion: {
    'crisp-snap': {
      en: 'Fast zero-overshoot `grid-template-rows` snap (`140–180ms`) + `inert`',
      zh: '利落零过冲 `grid-template-rows` 展开（`140–180ms`）+ `inert`',
    },
    'smooth-poise': {
      en: 'Measured editorial `grid-template-rows` glide (`240ms quart-out`) + `inert`',
      zh: '从容稳健 `grid-template-rows` 展开（`240ms`）+ `inert`',
    },
    'spring-unfold': {
      en: 'Spring-weighted unfold (`320ms` subtle overshoot + lively chevron flip) + `inert`',
      zh: '弹簧阻尼展开（`320ms` 轻微过冲 + 灵动箭头翻转）+ `inert`',
    },
    'blur-reveal': {
      en: 'Soft blur-to-clear inner copy reveal (`blur(3px -> 0)`) inside `grid-template-rows` + `inert`',
      zh: '内文从微糊渐清（`blur(3px→0)`）配 `grid-template-rows` + `inert`',
    },
    'mechanical-slide': {
      en: 'Critically damped mechanical slide (`260ms cubic-bezier(0.32, 0.72, 0, 1)`) + `inert`',
      zh: '临界阻尼机械滑展（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）+ `inert`',
    },
  },
};

export const FORM_ENUMS = {
  input_focus: new Set(['instant-ring', 'border-tint', 'float-label', 'tonal-fill']),
  toggle: new Set(['crisp-snap', 'spring-thumb', 'squish-pop', 'flat-slide']),
  select: new Set(['snap-list', 'fold-menu', 'spring-glass', 'native-sheet']),
  slider_stepper: new Set(['tabular-detent', 'spring-thumb', 'crisp-step']),
  upload: new Set(['scaleX-progress', 'dropzone-glow', 'optimistic-card']),
  validation: new Set(['inline-grid-0fr', 'border-flash-only', 'otp-passcode-shake', 'playful-nudge', 'hud-toast']),
};

export const FORM_COPY = {
  input_focus: {
    'instant-ring': { en: '0ms keystroke echo + instant 2px focus ring', zh: '0ms 打字直出 + 瞬亮 2px 焦点描边' },
    'border-tint': { en: '0ms keystroke echo + 140ms smooth focus ring tint', zh: '0ms 打字直出 + 140ms 焦点边色平顺过渡' },
    'float-label': { en: '0ms typing + compact floating/lifting label transform (translateY + scale)', zh: '0ms 输入 + 合成层浮动标签平滑上移微缩' },
    'tonal-fill': { en: '0ms typing + soft surface fill tint & crisp hairline focus', zh: '0ms 输入 + 柔和底色高亮与底部细线聚焦' },
  },
  toggle: {
    'crisp-snap': { en: 'Switch/Checkbox/Radio: crisp <=140ms thumb/tick snap', zh: '开关/复选/单选：<=140ms 极速零过冲贴位' },
    'spring-thumb': { en: 'Switch/Checkbox/Radio: tactile spring thumb glide + stroke tick', zh: '开关/复选/单选：弹簧阻尼滑块 + 勾号描边弹入' },
    'squish-pop': { en: 'Switch/Checkbox/Radio: chunky 3D detent + elastic pop feedback', zh: '开关/复选/单选：实体按压下沉 + Q 弹过冲确认' },
    'flat-slide': { en: 'Switch/Checkbox/Radio: critically damped mechanical slide, zero wobble', zh: '开关/复选/单选：临界阻尼平滑滑切，零过冲晃动' },
  },
  select: {
    'snap-list': { en: 'Select/Datepicker: trigger-anchored razor list on Desktop; Bottom Sheet on Mobile', zh: '下拉/日期选择：桌面端触发角极速弹出，移动端转底部安全区抽屉' },
    'fold-menu': { en: 'Select/Datepicker: subtle 3D fold list on Desktop; ActionSheet on Mobile', zh: '下拉/日期选择：桌面端轻折页展开，移动端转底部 ActionSheet' },
    'spring-glass': { en: 'Select/Datepicker: frosted spring-glass menu on Desktop; detent sheet on Mobile', zh: '下拉/日期选择：桌面端毛玻璃弹簧菜单，移动端转多停靠抽屉' },
    'native-sheet': { en: 'Select/Datepicker: flat vertical dropdown on Desktop; native Bottom Sheet on Mobile', zh: '下拉/日期选择：桌面端零缩放垂直展开，移动端原生底部菜单' },
  },
  slider_stepper: {
    'tabular-detent': { en: 'Slider/Stepper: 1:1 scrubbed thumb (0ms), tabular-nums stepped readout', zh: '滑块/步进器：1:1 跟手零延迟拖柄 + 等宽数字即时刷新' },
    'spring-thumb': { en: 'Slider/Stepper: 1:1 drag + weighted thumb detent & release settle', zh: '滑块/步进器：1:1 跟手拖拽 + 刻度磁吸微回弹落位' },
    'crisp-step': { en: 'Slider/Stepper: 0ms track scrub + crisp button press detent', zh: '滑块/步进器：0ms 轨道跟手 + 干脆步进按键棘轮反馈' },
  },
  upload: {
    'scaleX-progress': { en: 'File Upload: compositor scaleX progress bar (no width reflow)', zh: '文件上传：纯合成层 scaleX 进度推进（严禁 width 过渡重排）' },
    'dropzone-glow': { en: 'File Upload: subtle dragover border highlight + scaleX progress fill', zh: '文件上传：拖入描边微亮 + 合成层 scaleX 平滑推进' },
    'optimistic-card': { en: 'File Upload: 0ms optimistic attachment preview + scaleX transfer indicator', zh: '文件上传：0ms 乐观预展示附件卡片 + 合成层传输进度条' },
  },
  validation: {
    'inline-grid-0fr': { en: 'Validation: smooth grid-template-rows (0fr -> 1fr) inline error (zero button jump)', zh: '表单校验：grid-template-rows (0fr→1fr) 零跳变行内报错，下方按钮零抖动' },
    'border-flash-only': { en: 'Validation: instant semantic red ring flash + zero-jump inline message (never wobble)', zh: '表单校验：瞬时红框脉冲 + 行内提示，表单与按钮绝不左右摇晃' },
    'otp-passcode-shake': { en: 'Validation: smooth inline Grid errors on text fields; 3-cycle damped shake only on wrong OTP/PIN', zh: '表单校验：普通字段平滑展开报错，仅 OTP/密码错码触发三段高频横抖' },
    'playful-nudge': { en: 'Validation: localized gentle nudge (±3–7px) that never blocks immediate re-edit', zh: '表单校验：轻量局部提示微震且不锁输入框，允许立刻修改重试' },
    'hud-toast': { en: 'Validation: centered dark HUD alert + inline focus scroll (zero widget shake)', zh: '表单校验：居中暗色 HUD 轻提示 + 焦点直达出错项，控件本身不抖' },
  },
};

export const CANVAS_ENUMS = {
  dnd: new Set(['none', 'drop-line-2px', 'lifted-card-spring']),
  selection: new Set(['none', 'instant-marquee', 'stealth-handles']),
  shortcuts: new Set(['none', 'top-16vh-hud', 'inline-kbd-hint']),
};

export const CANVAS_COPY = {
  dnd: {
    none: { en: 'No drag-reorder canvas layer', zh: '无自由画布拖拽排序交互' },
    'drop-line-2px': { en: 'DnD Reorder: slight lifted shadow + 0ms crisp 2px insertion drop-line', zh: '拖拽排序：卡片轻抬阴 + 0ms 精准 2px 目标插槽线（禁止逐帧重排相邻行）' },
    'lifted-card-spring': { en: 'DnD Reorder: tactile scale(1.03) lift + soft elevation + damped slot settle', zh: '拖拽排序：物理拎起微放大 (1.03) + 软着陆回落归槽' },
  },
  selection: {
    none: { en: 'Standard native text/pointer selection', zh: '保留原生文本与标准点击选择，不额外拦截' },
    'instant-marquee': { en: 'Canvas Selection: 0ms marquee box & crisp selection bounds', zh: '画布框选：0ms 零延迟框选线框与即选即中锚点' },
    'stealth-handles': { en: 'Block Selection: quiet 150ms stealth handles revealed strictly on row hover/focus', zh: '块级编辑：静默写作优先，仅聚焦/悬停当前块时 150ms 柔显拖柄' },
  },
  shortcuts: {
    none: { en: 'Inline keyboard hints only', zh: '仅常规焦点与键盘支持，不设全局热键悬浮层' },
    'top-16vh-hud': { en: 'Shortcut HUD: Cmd+K anchored at top ~16vh so filtering never hops', zh: '快捷键 HUD：Cmd+K 顶部 16vh 锚定不上下跳动，结果列表 0ms 瞬筛' },
    'inline-kbd-hint': { en: 'Shortcut HUD: lightweight kbd badges with 0ms mode switching', zh: '快捷键提示：轻量化键帽标识配 0ms 模式瞬切' },
  },
};

export const SPATIAL_3D_ENUMS = new Set(['off', 'hero-only', 'liquid-glass', 'showcase-3d']);

export const SPATIAL_3D_COPY = {
  off: { en: 'OFF in core workflow views (strictly 2D flat performance)', zh: '工作流界面禁用 3D 与炫光效果，坚持轻量高效二维交互' },
  'hero-only': { en: 'Hero/Showcase artifacts ONLY (±10deg clamped); strictly OFF inside forms/tables', zh: '仅限官网 Hero / 纪念卡片微倾角（±10° 封顶）；严禁进入表格与表单' },
  'liquid-glass': { en: 'Frozen frosted translucent surfaces + specular hairlines over rich backdrops', zh: '透底彩色图层上的静态磨砂玻璃与顶部高光发丝描边（减弱动效自动冻结）' },
  'showcase-3d': { en: 'Scoped showcase 3D tilt/flip for landing hero cards; freezes flat under reduced motion', zh: '限定落地页视觉焦点使用 3D 倾角/翻转，prefers-reduced-motion 下彻底展平' },
};

export const REQUIRED_SECTIONS = [
  '1. Motion Philosophy',
  '2. Tempo, Easing & Scale Contract',
  '3. Interaction State Matrix',
  '4. Signature Motion Primitives',
  '5. Do NOT Animate',
  '6. Reduced Motion & Platform Pitfalls',
  '7. Known Gaps & Verification Gate',
];

export const REQUIRED_SECTIONS_V2 = [
  '1. Motion Philosophy',
  '2. Tempo, Easing & Scale Contract',
  '3. Web, Mobile & Native Platform Contract',
  '4. Full Component Motion Matrix',
  '5. Signature Motion Primitives',
  '6. Do NOT Animate',
  '7. Reduced Motion & Platform Pitfalls',
  '8. Known Gaps & Verification Gate',
];

const PRIVATE_LEAK_RE = /(?:\.mk-[a-z0-9_-]+|\bv-mk-[a-z0-9_-]+|--mk-[a-z0-9_-]+)/gi;
const KEBAB_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const FEATURED_ORDER = [
  'linear',
  'duolingo',
  'apple',
  'chatgpt',
  'claude',
  'framer',
  'stripe',
  'cursor',
  'perplexity',
  'v0',
  'arc',
  'family',
  'wechat',
  'xiaohongshu',
  'tiktok',
  'telegram',
  'lark',
  'things',
  'vercel',
  'raycast',
  'airbnb',
  'spotify',
  'notion',
  'figma',
  'shopify',
];

export const PATTERN_ORDER = [
  'data-viz',
  'forms-validation',
  'controls-feedback',
  'layout-transitions',
  'scroll-editorial',
  'gestures-mobile',
  'ai-multimodal',
  'spatial-3d',
];

export function getBrandGroup(meta = {}) {
  const id = String(meta.id || '').toLowerCase();
  const cat = String(meta.category || '').toLowerCase();
  if (['claude', 'chatgpt', 'perplexity', 'cursor', 'v0'].includes(id) || /\bai\b|llm|answer engine/.test(cat)) return 'ai';
  if (['stripe', 'shopify'].includes(id) || /fintech|commerce|payment|retail/.test(cat)) return 'commerce';
  if (
    ['apple', 'duolingo', 'family', 'wechat', 'xiaohongshu', 'tiktok', 'telegram', 'things', 'airbnb', 'spotify'].includes(id) ||
    /app|mobile|audio|social|travel|consumer|video|messaging/.test(cat)
  ) {
    return 'apps';
  }
  return 'websites';
}

export function parseDurationMs(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  const s = String(value ?? '').trim();
  if (!s) return null;
  const msMatch = s.match(/^(\d+(?:\.\d+)?)ms$/i);
  if (msMatch) return Number(msMatch[1]);
  const sMatch = s.match(/^(\d+(?:\.\d+)?)s$/i);
  if (sMatch) return Math.round(Number(sMatch[1]) * 1000);
  if (/^\d+(?:\.\d+)?$/.test(s)) return Number(s);
  return null;
}

function parseScalar(rawVal) {
  const s = rawVal.trim();
  if (!s) return '';
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (s === 'null') return null;
  if (/^-?\d+(?:\.\d+)?$/.test(s)) return Number(s);
  return s;
}

function stripInlineComment(line) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble && (i === 0 || /\s/.test(line[i - 1]))) {
      return line.slice(0, i).trimEnd();
    }
  }
  return line;
}

export function parseFrontmatterYaml(yamlText) {
  const root = {};
  const lines = String(yamlText || '').replace(/\r\n/g, '\n').split('\n');
  let currentSection = null;
  let currentSubKey = null;

  for (const rawLine of lines) {
    const line = stripInlineComment(rawLine);
    if (!line.trim()) continue;

    const indent = line.match(/^(\s*)/)[1].length;
    const trimmed = line.trim();

    if (trimmed.startsWith('- ')) {
      const itemVal = parseScalar(trimmed.slice(2));
      if (indent >= 4 && currentSection && currentSubKey) {
        if (!Array.isArray(root[currentSection][currentSubKey])) {
          root[currentSection][currentSubKey] = [];
        }
        root[currentSection][currentSubKey].push(itemVal);
      } else if (currentSection) {
        if (!Array.isArray(root[currentSection])) {
          root[currentSection] = [];
        }
        root[currentSection].push(itemVal);
      }
      continue;
    }

    const kvMatch = trimmed.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)$/);
    if (!kvMatch) continue;
    const [, key, rest] = kvMatch;

    if (indent === 0) {
      currentSection = key;
      currentSubKey = null;
      if (rest === '') root[key] = {};
      else root[key] = parseScalar(rest);
    } else if (indent >= 2 && currentSection) {
      if (typeof root[currentSection] !== 'object' || root[currentSection] === null || Array.isArray(root[currentSection])) {
        root[currentSection] = {};
      }
      currentSubKey = key;
      if (rest === '') root[currentSection][key] = [];
      else root[currentSection][key] = parseScalar(rest);
    }
  }

  return root;
}

function extractBullets(sectionBody) {
  const bullets = [];
  for (const line of String(sectionBody || '').split('\n')) {
    const m = line.match(/^\s*-\s+(.+)$/);
    if (m) bullets.push(m[1].trim());
  }
  return bullets;
}

export function parseMarkdownTable(sectionBody) {
  const lines = String(sectionBody || '').split('\n');
  let headers = [];
  const rows = [];
  let inTable = false;

  const splitRow = (line) =>
    line
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => cell.trim());

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!inTable) {
      if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|\s*:?-{2,}/.test(lines[i + 1].trim())) {
        headers = splitRow(trimmed);
        inTable = true;
        i++; // skip separator line
      }
      continue;
    }
    if (!trimmed.startsWith('|')) break;
    const cells = splitRow(trimmed);
    if (cells.length > 0) rows.push(cells);
  }

  return { headers, rows };
}

function extractPrimitives(sectionBody) {
  const primitives = [];
  const blocks = String(sectionBody || '').split(/^###\s+/m).slice(1);
  for (const block of blocks) {
    const lines = block.split('\n');
    const heading = lines[0].trim();
    const idMatch = heading.match(/\(`([a-z0-9-]+)`\)/i);
    const title = heading.replace(/^\d+\.\d+\s+/, '').replace(/\s*\(`[a-z0-9-]+`\)/i, '').trim();
    const bullets = extractBullets(lines.slice(1).join('\n'));
    primitives.push({
      id: idMatch ? idMatch[1] : title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title,
      heading,
      details: bullets,
    });
  }
  return primitives;
}

export function parseMotionMd(rawText) {
  const raw = String(rawText || '').replace(/\r\n/g, '\n');
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const yamlText = fmMatch ? fmMatch[1] : '';
  const body = fmMatch ? fmMatch[2].trim() : raw.trim();
  const meta = fmMatch ? parseFrontmatterYaml(yamlText) : {};

  const sections = [];
  const headingRe = /^##\s+(.+)$/gm;
  const matches = [...body.matchAll(headingRe)];
  for (let i = 0; i < matches.length; i++) {
    const heading = matches[i][1].trim();
    const start = matches[i].index + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : body.length;
    sections.push({ heading, content: body.slice(start, end).trim() });
  }

  const secByPrefix = (prefix) => sections.find((s) => s.heading.startsWith(prefix))?.content || '';
  const isV2 = String(meta.version || '') === '2.0';
  const philosophy = secByPrefix('1.');
  const platformMatrix = isV2 ? parseMarkdownTable(secByPrefix('3.')) : { headers: [], rows: [] };
  const componentMatrix = isV2 ? parseMarkdownTable(secByPrefix('4.')) : { headers: [], rows: [] };
  const primitives = extractPrimitives(secByPrefix(isV2 ? '5.' : '4.'));
  const doNotAnimate = extractBullets(secByPrefix(isV2 ? '6.' : '5.'));
  const knownGapsSection = secByPrefix(isV2 ? '8.' : '7.');
  const gapsMatch = knownGapsSection.match(/###\s+Known Gaps([\s\S]*?)(?:###|$)/i);
  const knownGaps = gapsMatch ? extractBullets(gapsMatch[1]) : [];

  return {
    hasFrontmatter: Boolean(fmMatch),
    meta,
    body,
    sections,
    philosophy,
    platformMatrix,
    componentMatrix,
    primitives,
    doNotAnimate,
    knownGaps,
    lineCount: raw.split('\n').length,
    charCount: raw.length,
  };
}

function validateCoreMetaAndSections(parsed, { expectedId = null, raw = '', requiredStrings = [] } = {}) {
  const errors = [];
  const meta = parsed?.meta || {};

  if (!parsed?.hasFrontmatter) errors.push('Missing YAML frontmatter delimited by ---');
  const verStr = String(meta.version || '');
  if (!SUPPORTED_VERSIONS.has(verStr)) {
    errors.push(`version must be "1.0", "1.1", or "2.0", got "${meta.version ?? ''}"`);
  }

  for (const key of requiredStrings) {
    if (!meta[key] || typeof meta[key] !== 'string' || !meta[key].trim()) {
      errors.push(`Missing required frontmatter string: ${key}`);
    }
  }

  if (meta.id && !KEBAB_RE.test(meta.id)) errors.push(`id "${meta.id}" must be kebab-case`);
  if (expectedId && meta.id !== expectedId) {
    errors.push(`frontmatter id "${meta.id}" does not match folder id "${expectedId}"`);
  }
  if (meta.tone && !ALLOWED_TONES.has(meta.tone)) {
    errors.push(`tone "${meta.tone}" must be one of: ${[...ALLOWED_TONES].join(', ')}`);
  }

  if (!Array.isArray(meta.platforms) || meta.platforms.length === 0) {
    errors.push('platforms must be a non-empty array');
  } else {
    for (const p of meta.platforms) {
      if (!ALLOWED_PLATFORMS.has(p)) errors.push(`Unsupported platform "${p}"`);
    }
  }

  const tempo = meta.tempo || {};
  const tempoMs = {};
  for (const k of ['press', 'micro', 'enter', 'panel', 'max']) {
    const val = parseDurationMs(tempo[k]);
    if (val === null || val <= 0) errors.push(`Invalid tempo.${k}: "${tempo[k] ?? ''}"`);
    else tempoMs[k] = val;
  }
  if (tempoMs.max != null && tempoMs.max > 450) {
    errors.push(`tempo.max (${tempoMs.max}ms) exceeds 450ms routine UI ceiling`);
  }
  if (
    tempoMs.press != null &&
    tempoMs.micro != null &&
    tempoMs.enter != null &&
    tempoMs.panel != null &&
    tempoMs.max != null &&
    !(tempoMs.press <= tempoMs.micro && tempoMs.micro <= tempoMs.enter && tempoMs.enter <= tempoMs.panel && tempoMs.panel <= tempoMs.max)
  ) {
    errors.push(`tempo ladder must be non-decreasing, got ${JSON.stringify(tempoMs)}`);
  }

  const easing = meta.easing || {};
  for (const k of ['enter', 'move', 'exit', 'press']) {
    if (!easing[k] || typeof easing[k] !== 'string') errors.push(`Missing easing.${k}`);
  }
  if (typeof easing.enter === 'string' && /^\s*ease-in\b/i.test(easing.enter)) {
    errors.push('easing.enter must not use ease-in (entrances must decelerate with ease-out)');
  }

  const budget = meta.budget || {};
  if (typeof budget.max_specs !== 'number' || budget.max_specs < 3 || budget.max_specs > 6) {
    errors.push(`budget.max_specs must be between 3 and 6, got ${budget.max_specs}`);
  }
  if (!Array.isArray(budget.specs) || budget.specs.length === 0) {
    errors.push('budget.specs must be a non-empty list');
  } else if (typeof budget.max_specs === 'number' && budget.specs.length > budget.max_specs) {
    errors.push(`budget.specs (${budget.specs.length}) exceeds budget.max_specs (${budget.max_specs})`);
  }

  const rm = meta.reduced_motion || {};
  for (const k of ['core', 'decorative', 'material']) {
    if (!rm[k]) errors.push(`Missing reduced_motion.${k}`);
  }

  const isV2 = verStr === '2.0';
  const reqSections = isV2 ? REQUIRED_SECTIONS_V2 : REQUIRED_SECTIONS;
  const actualHeadings = (parsed?.sections || []).map((s) => s.heading);
  for (let i = 0; i < reqSections.length; i++) {
    const req = reqSections[i];
    if (actualHeadings[i] !== req) {
      errors.push(`Section #${i + 1} must be "## ${req}", got "${actualHeadings[i] ? `## ${actualHeadings[i]}` : '(missing)'}"`);
    }
  }

  if ((parsed?.doNotAnimate || []).length < 3) {
    errors.push(`Section ${isV2 ? '6' : '5'} (Do NOT Animate) must list at least 3 explicit exclusions`);
  }

  const sourceToScan = raw || parsed?.body || '';
  const leaks = [...new Set(sourceToScan.match(PRIVATE_LEAK_RE) || [])];
  if (leaks.length > 0) errors.push(`Detected private library leak identifiers: ${leaks.join(', ')}`);

  return errors;
}

function validateV2SurfaceContracts(meta, parsed, errors, { requireFormsCanvas = true, minComponentRows = 20 } = {}) {
  if (requireFormsCanvas) {
    const forms = meta.forms || {};
    for (const [axis, allowed] of Object.entries(FORM_ENUMS)) {
      if (!forms[axis] || !allowed.has(forms[axis])) {
        errors.push(`Invalid or missing forms.${axis}: "${forms[axis] ?? ''}" (allowed: ${[...allowed].join(', ')})`);
      }
    }
    const canvas = meta.canvas || {};
    for (const [axis, allowed] of Object.entries(CANVAS_ENUMS)) {
      if (!canvas[axis] || !allowed.has(canvas[axis])) {
        errors.push(`Invalid or missing canvas.${axis}: "${canvas[axis] ?? ''}" (allowed: ${[...allowed].join(', ')})`);
      }
    }
    if (!meta.spatial_3d || !SPATIAL_3D_ENUMS.has(meta.spatial_3d)) {
      errors.push(`Invalid or missing spatial_3d: "${meta.spatial_3d ?? ''}" (allowed: ${[...SPATIAL_3D_ENUMS].join(', ')})`);
    }
  }

  const nm = meta.native_mapping || {};
  for (const plat of ['ios', 'android', 'miniprogram']) {
    if (!nm[plat] || typeof nm[plat] !== 'string' || !nm[plat].trim()) {
      errors.push(`Missing native_mapping.${plat}`);
    }
  }

  if ((parsed?.platformMatrix?.rows || []).length < 4) {
    errors.push('Section 3 (Web, Mobile & Native Platform Contract) must include at least 4 platform rows (Web, Mobile H5, iOS/Android, MiniProgram)');
  }
  if ((parsed?.componentMatrix?.rows || []).length < minComponentRows) {
    errors.push(`Section 4 (Full Component Motion Matrix) must enumerate at least ${minComponentRows} components, got ${(parsed?.componentMatrix?.rows || []).length}`);
  }
}

export function validateMotionMd(parsed, { expectedId = null, raw = '' } = {}) {
  const meta = parsed?.meta || {};
  const verStr = String(meta.version || '');
  const errors = validateCoreMetaAndSections(parsed, {
    expectedId,
    raw,
    requiredStrings: ['id', 'name', 'category', 'tagline', 'tagline_zh', 'personality', 'tone', 'inherits', 'analysis_basis'],
  });

  const scale = meta.scale || {};
  if (typeof scale.press !== 'number' || scale.press < 0.9 || scale.press > 1) {
    errors.push(`scale.press must be between 0.90 and 1.0, got ${scale.press}`);
  }
  if (typeof scale.popover_enter !== 'number' || scale.popover_enter < 0.84 || scale.popover_enter > 1) {
    errors.push(`scale.popover_enter must be in [0.84, 1.0] (never scale(0)), got ${scale.popover_enter}`);
  }
  if (typeof scale.modal_enter !== 'number' || scale.modal_enter < 0.84 || scale.modal_enter > 1) {
    errors.push(`scale.modal_enter must be in [0.84, 1.0] (never scale(0)), got ${scale.modal_enter}`);
  }

  // Mechanics matrix (required so brands cannot collapse into identical boilerplate)
  const mechanics = meta.mechanics || {};
  for (const [axis, allowed] of Object.entries(MECHANIC_ENUMS)) {
    if (!mechanics[axis] || !allowed.has(mechanics[axis])) {
      errors.push(`Invalid or missing mechanics.${axis}: "${mechanics[axis] ?? ''}" (allowed: ${[...allowed].join(', ')})`);
    }
  }

  // v1.1+ Macro motion matrix & scenario tags
  if (verStr === '1.1' || verStr === '2.0' || meta.macro || meta.scenarios) {
    const macro = meta.macro || {};
    for (const [axis, allowed] of Object.entries(MACRO_ENUMS)) {
      if (!macro[axis] || !allowed.has(macro[axis])) {
        errors.push(`Invalid or missing macro.${axis}: "${macro[axis] ?? ''}" (allowed: ${[...allowed].join(', ')})`);
      }
    }
    if (!Array.isArray(meta.scenarios) || meta.scenarios.length === 0) {
      errors.push(`scenarios must be a non-empty array for SPEC v${verStr || '1.1'}`);
    } else {
      for (const sc of meta.scenarios) {
        if (!ALLOWED_SCENARIOS.has(sc)) {
          errors.push(`Unsupported scenario "${sc}" (allowed: ${[...ALLOWED_SCENARIOS].join(', ')})`);
        }
      }
    }
  }

  if (verStr === '2.0') {
    validateV2SurfaceContracts(meta, parsed, errors, { requireFormsCanvas: true, minComponentRows: 20 });
  }

  return { ok: errors.length === 0, errors };
}

export function validateStandardMd(parsed, { raw = '' } = {}) {
  const meta = parsed?.meta || {};
  const errors = validateMotionMd(parsed, { expectedId: 'standard', raw }).errors;

  if (String(meta.version || '') !== '2.0') {
    errors.push(`Universal base standard version must be "2.0", got "${meta.version ?? ''}"`);
  }
  if (meta.kind !== 'standard') {
    errors.push(`Universal base standard kind must be "standard", got "${meta.kind ?? ''}"`);
  }
  if (!meta.name_zh || typeof meta.name_zh !== 'string') {
    errors.push('Missing required frontmatter string: name_zh');
  }
  if ((parsed?.componentMatrix?.rows || []).length < 70) {
    errors.push(`standard/MOTION.md Section 4 must enumerate at least 70 components & flows, got ${(parsed?.componentMatrix?.rows || []).length}`);
  }
  if (!Array.isArray(meta.primitives_zh) || meta.primitives_zh.length < 3) {
    errors.push('standard/MOTION.md primitives_zh must contain at least 3 localized Chinese primitives');
  }
  if (!Array.isArray(meta.do_not_zh) || meta.do_not_zh.length < 3) {
    errors.push('standard/MOTION.md do_not_zh must contain at least 3 localized Chinese exclusions');
  }

  return { ok: errors.length === 0, errors };
}

export function validatePatternMd(parsed, { expectedId = null, raw = '', knownBrandIds = null } = {}) {
  const meta = parsed?.meta || {};
  const verStr = String(meta.version || '');
  const errors = validateCoreMetaAndSections(parsed, {
    expectedId,
    raw,
    requiredStrings: ['id', 'name', 'name_zh', 'tagline', 'tagline_zh', 'tier', 'tone', 'inherits', 'analysis_basis'],
  });

  if (verStr !== '1.1' && verStr !== '2.0') {
    errors.push(`Pattern category version must be "1.1" or "2.0", got "${meta.version ?? ''}"`);
  }
  if (meta.kind !== 'pattern') {
    errors.push(`Pattern category kind must be "pattern", got "${meta.kind ?? ''}"`);
  }
  if (meta.tier && !ALLOWED_TIERS.has(meta.tier)) {
    errors.push(`tier "${meta.tier}" must be one of: ${[...ALLOWED_TIERS].join(', ')}`);
  }

  if (!Array.isArray(meta.related_brands) || meta.related_brands.length === 0) {
    errors.push('related_brands must be a non-empty array');
  } else if (knownBrandIds instanceof Set) {
    for (const bId of meta.related_brands) {
      if (!knownBrandIds.has(bId)) {
        errors.push(`Unknown brand "${bId}" in related_brands`);
      }
    }
  }

  if (!Array.isArray(meta.primitives_zh) || meta.primitives_zh.length < 3) {
    errors.push('primitives_zh must contain at least 3 localized Chinese primitives');
  }
  if (!Array.isArray(meta.do_not_zh) || meta.do_not_zh.length < 3) {
    errors.push('do_not_zh must contain at least 3 localized Chinese exclusions');
  }

  if (verStr === '2.0') {
    validateV2SurfaceContracts(meta, parsed, errors, { requireFormsCanvas: false, minComponentRows: 8 });
  }

  return { ok: errors.length === 0, errors };
}

function cleanMdInline(s) {
  return String(s || '').replace(/\*\*/g, '').trim();
}

function describeMechanic(axis, value, lang) {
  const rec = MECHANIC_COPY[axis]?.[value];
  if (!rec) return value || '';
  return lang === 'zh' ? rec.zh : rec.en;
}

function describeMacro(axis, value, lang) {
  const rec = MACRO_COPY[axis]?.[value];
  if (!rec) return value || '';
  return lang === 'zh' ? rec.zh : rec.en;
}

function describeForm(axis, value, lang) {
  const rec = FORM_COPY[axis]?.[value];
  if (!rec) return value || '';
  return lang === 'zh' ? rec.zh : rec.en;
}

function describeCanvas(axis, value, lang) {
  const rec = CANVAS_COPY[axis]?.[value];
  if (!rec) return value || '';
  return lang === 'zh' ? rec.zh : rec.en;
}

function describeSpatial3d(value, lang) {
  const rec = SPATIAL_3D_COPY[value];
  if (!rec) return value || '';
  return lang === 'zh' ? rec.zh : rec.en;
}

export function buildInstantPrompt(parsedOrBrand, { lang = 'en' } = {}) {
  const meta = parsedOrBrand?.meta || parsedOrBrand || {};
  const primitives = (parsedOrBrand?.primitives || []).slice(0, 3);
  const donts = (parsedOrBrand?.doNotAnimate || []).slice(0, 3).map(cleanMdInline);
  const name = meta.name || meta.id;
  const isStandard = meta.kind === 'standard' || meta.id === 'standard';
  const tempo = meta.tempo || {};
  const easing = meta.easing || {};
  const mech = meta.mechanics || {};
  const macro = meta.macro || null;
  const forms = meta.forms || null;
  const canvas = meta.canvas || null;
  const nm = meta.native_mapping || null;
  const useZh = String(lang).toLowerCase() === 'zh';

  const springLine = meta.spring
    ? (useZh
        ? `（弹簧 response ${meta.spring.response}s、阻尼 ${meta.spring.damping_ratio}${meta.spring.rubber_c ? `、橡胶阻尼 c=${meta.spring.rubber_c}` : ''}）`
        : ` (spring response ${meta.spring.response}s, damping ${meta.spring.damping_ratio}${meta.spring.rubber_c ? `, rubber-band c=${meta.spring.rubber_c}` : ''})`)
    : '';

  if (useZh) {
    const zhPrimitives = Array.isArray(meta.primitives_zh) ? meta.primitives_zh.filter(Boolean) : [];
    const zhDonts = Array.isArray(meta.do_not_zh) ? meta.do_not_zh.filter(Boolean) : [];
    const sigLines = zhPrimitives.length
      ? zhPrimitives.map((item, idx) => `  ${idx + 1}. ${cleanMdInline(item)}`)
      : primitives.map((p, idx) => `  ${idx + 1}. ${p.title}（${p.id}）：${cleanMdInline(p.details?.[0] || '')}`);
    const dontLines = zhDonts.length
      ? zhDonts.map((item) => `  - ${cleanMdInline(item)}`)
      : donts.map((d) => `  - ${d}`);
    const macroLines = macro
      ? [
          '- 整页与场景级动态契约（路由 / 滚动 / 数据 / 手势）：',
          `  · 页面与浮层转场：${describeMacro('page_transition', macro.page_transition, 'zh')}`,
          `  · 滚动与视窗编排：${describeMacro('scroll', macro.scroll, 'zh')}`,
          `  · 实时数据与列表反馈：${describeMacro('data_feedback', macro.data_feedback, 'zh')}`,
          `  · 手势与物理拖拽：${describeMacro('gesture', macro.gesture, 'zh')}`,
        ]
      : [];
    const formLines = forms
      ? [
          '- 表单全组件动效契约（覆盖输入、开关、选择器、滑块、上传与校验）：',
          `  · 输入框聚焦与浮动标签：${describeForm('input_focus', forms.input_focus, 'zh')}`,
          `  · 开关 / 复选 / 单选：${describeForm('toggle', forms.toggle, 'zh')}`,
          `  · 下拉 / 日期选择：${describeForm('select', forms.select, 'zh')}`,
          `  · 滑块 / 步进器：${describeForm('slider_stepper', forms.slider_stepper, 'zh')}`,
          `  · 文件上传 / 拖拽区：${describeForm('upload', forms.upload, 'zh')}`,
          `  · 校验错误与提交反馈：${describeForm('validation', forms.validation, 'zh')}`,
        ]
      : [];
    const canvasLines = canvas
      ? [
          '- 画布拖拽、框选、快捷键与 Showcase 3D 边界：',
          `  · 列表/看板拖拽排序：${describeCanvas('dnd', canvas.dnd, 'zh')}`,
          `  · 框选与块级手柄：${describeCanvas('selection', canvas.selection, 'zh')}`,
          `  · 快捷键 HUD：${describeCanvas('shortcuts', canvas.shortcuts, 'zh')}`,
          ...(meta.spatial_3d ? [`  · 3D 与材质边界：${describeSpatial3d(meta.spatial_3d, 'zh')}`] : []),
        ]
      : [];
    const platformLines = nm
      ? [
          '- Web 桌面端、移动端与原生实现对照契约：',
          '  · Web 桌面端：所有 :hover 必须包在 @media (hover: hover)；下拉/Popovers 锚定触发角弹出；表格排序/过滤 0ms；支持清晰 :focus-visible 键盘焦点与热键',
          '  · 移动端 Web / H5：零粘滞 hover 与悬浮气泡；全部热区 >= 44×44px；>4 选项切底部安全区 ActionSheet / 三级半屏联动；键盘弹起配顶置快捷栏与顶部报错条（防被键盘遮挡）；必绑 pointercancel 回滚',
          `  · iOS (SwiftUI / UIKit)：${nm.ios}`,
          `  · Android (Jetpack Compose)：${nm.android}`,
          `  · 小程序 (WXS / Skyline)：${nm.miniprogram}`,
        ]
      : [];
    const matrixRows = Array.isArray(parsedOrBrand?.componentMatrix?.rows) ? parsedOrBrand.componentMatrix.rows : [];
    const matrixSummaryLine = matrixRows.length
      ? [`- 全组件与业务流覆盖（共 ${matrixRows.length} 项契约）：${matrixRows.slice(0, 12).map((r) => cleanMdInline(r[1])).join('、')}${matrixRows.length > 12 ? ` 等 ${matrixRows.length} 项（完整表格见对应 MOTION.md 第 4 节）` : ''}`]
      : [];
    const intro = isStandard
      ? `请严格遵循《${meta.name_zh || name}（MOTION.md v2.0 开放标准）》来设计或升级当前全套交互动效（与 DESIGN.md 正交，绝不改动原有视觉色板与字体）：`
      : `请按「${name}」MOTION.md v2.0 物理动效标准升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：`;
    return [
      intro,
      '',
      `- 动态定位：${meta.tagline_zh || meta.tagline}`,
      `- 时长阶梯：按压 ${tempo.press} ｜ 微交互 ${tempo.micro} ｜ 浮层入场 ${tempo.enter} ｜ 面板 ${tempo.panel} ｜ 硬上限 ${tempo.max}`,
      `- 缓动曲线：入场 ${easing.enter} ｜ 形变位移 ${easing.move} ｜ 退场 ${easing.exit}${springLine}`,
      '- 基础控件与浮层机制：',
      `  · 按压反馈：${describeMechanic('press', mech.press, 'zh')}`,
      `  · 浮层/菜单弹出：${describeMechanic('popover', mech.popover, 'zh')}`,
      `  · 按钮态变：${describeMechanic('state_button', mech.state_button, 'zh')}`,
      `  · 错误/拒绝反馈：${describeMechanic('error', mech.error, 'zh')}`,
      `  · 通知/Toast：${describeMechanic('toast', mech.toast, 'zh')}`,
      `  · 折叠展开：${describeMechanic('accordion', mech.accordion, 'zh')}`,
      ...macroLines,
      ...formLines,
      ...canvasLines,
      ...platformLines,
      ...matrixSummaryLine,
      ...(sigLines.length ? ['- 重点招牌原语：', ...sigLines] : []),
      ...(dontLines.length ? ['- 明确不要加动效（Do NOT Animate）：', ...dontLines] : []),
      '- 工程底线：仅动 transform / opacity / grid-template-rows / stroke-dashoffset（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。',
      '',
      `来源：awesome-motion-md · ${isStandard ? 'Open Standard v2.0' : `${name} MOTION.md`}（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）`,
    ].join('\n');
  }

  const sigLines = primitives.map((p, idx) => `  ${idx + 1}. ${p.title} (${p.id}): ${cleanMdInline(p.details?.[0] || '')}`);
  const dontLines = donts.map((d) => `  - ${d}`);
  const macroLines = macro
    ? [
        '- Macro & full-page motion contract (routes / scroll / data / gestures):',
        `  * Page & route transition: ${describeMacro('page_transition', macro.page_transition, 'en')}`,
        `  * Scroll choreography: ${describeMacro('scroll', macro.scroll, 'en')}`,
        `  * Data & feed updates: ${describeMacro('data_feedback', macro.data_feedback, 'en')}`,
        `  * Gesture physics: ${describeMacro('gesture', macro.gesture, 'en')}`,
      ]
    : [];
  const formLines = forms
    ? [
        '- Full form component contract (inputs, toggles, selects, sliders, uploads, validation):',
        `  * Input & Label: ${describeForm('input_focus', forms.input_focus, 'en')}`,
        `  * Toggles: ${describeForm('toggle', forms.toggle, 'en')}`,
        `  * Select / Datepicker: ${describeForm('select', forms.select, 'en')}`,
        `  * Slider / Stepper: ${describeForm('slider_stepper', forms.slider_stepper, 'en')}`,
        `  * Upload / Dropzone: ${describeForm('upload', forms.upload, 'en')}`,
        `  * Validation / Inline Error: ${describeForm('validation', forms.validation, 'en')}`,
      ]
    : [];
  const canvasLines = canvas
    ? [
        '- Canvas DnD, selection, shortcuts & Showcase 3D scope:',
        `  * DnD reorder: ${describeCanvas('dnd', canvas.dnd, 'en')}`,
        `  * Selection: ${describeCanvas('selection', canvas.selection, 'en')}`,
        `  * Shortcut HUD: ${describeCanvas('shortcuts', canvas.shortcuts, 'en')}`,
        ...(meta.spatial_3d ? [`  * 3D & material boundary: ${describeSpatial3d(meta.spatial_3d, 'en')}`] : []),
      ]
    : [];
  const platformLines = nm
    ? [
        '- Web Desktop vs. Mobile & Native implementation contract:',
        '  * Web Desktop: scope :hover inside @media (hover: hover); corner-anchored popovers; 0ms table sorting; clear :focus-visible rings & keyboard navigation',
        '  * Mobile Web / H5: zero sticky hover or hover tooltips; >= 44x44px hit boxes; >4-option selects & region cascaders use safe-area Bottom Sheets; dock keyboard accessory & top error bars above soft keyboards; bind pointercancel',
        `  * iOS (SwiftUI / UIKit): ${nm.ios}`,
        `  * Android (Jetpack Compose): ${nm.android}`,
        `  * MiniProgram (WXS / Skyline): ${nm.miniprogram}`,
      ]
    : [];
  const matrixRowsEn = Array.isArray(parsedOrBrand?.componentMatrix?.rows) ? parsedOrBrand.componentMatrix.rows : [];
  const matrixSummaryEn = matrixRowsEn.length
    ? [`- Enumerated component & flow coverage (${matrixRowsEn.length} contracts): ${matrixRowsEn.slice(0, 12).map((r) => cleanMdInline(r[1])).join(' · ')}${matrixRowsEn.length > 12 ? ` (+${matrixRowsEn.length - 12} more in Section 4 of MOTION.md)` : ''}`]
    : [];
  const introEn = isStandard
    ? `Adopt the ${name} v2.0 specification to govern full-surface UI motion across Web, Mobile, and Native (preserve my existing colors, fonts, and DESIGN.md untouched):`
    : `Upgrade this UI's motion physics and full component contract to match ${name} (${meta.version === '2.0' ? 'SPEC v2.0' : 'SPEC v1.1'} — preserve my existing DESIGN.md colors and fonts):`;
  return [
    introEn,
    '',
    `- Kinetic character: ${meta.tagline}`,
    `- Tempo ladder: press ${tempo.press} | micro ${tempo.micro} | enter ${tempo.enter} | panel ${tempo.panel} | hard max ${tempo.max}`,
    `- Curves: enter ${easing.enter} | move ${easing.move} | exit ${easing.exit}${springLine}`,
    '- Core controls & overlay mechanics:',
    `  * Press: ${describeMechanic('press', mech.press, 'en')}`,
    `  * Popover / menu: ${describeMechanic('popover', mech.popover, 'en')}`,
    `  * State button: ${describeMechanic('state_button', mech.state_button, 'en')}`,
    `  * Error / rejection: ${describeMechanic('error', mech.error, 'en')}`,
    `  * Toast / alert: ${describeMechanic('toast', mech.toast, 'en')}`,
    `  * Accordion: ${describeMechanic('accordion', mech.accordion, 'en')}`,
    ...macroLines,
    ...formLines,
    ...canvasLines,
    ...platformLines,
    ...matrixSummaryEn,
    ...(sigLines.length ? ['- Signature primitives:', ...sigLines] : []),
    ...(dontLines.length ? ['- Do NOT animate:', ...dontLines] : []),
    '- Engineering floor: compositor-only (transform / opacity / grid-template-rows / stroke-dashoffset; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.',
    '',
    `Source: awesome-motion-md · ${isStandard ? 'Universal Base Standard v2.0' : `${name} MOTION.md`} (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)`,
  ].join('\n');
}

function rawPathForMeta(meta) {
  if (meta.kind === 'standard' || meta.id === 'standard') return 'standard/MOTION.md';
  if (meta.kind === 'pattern') return `patterns/${meta.id}/MOTION.md`;
  return `motion-md/${meta.id}/MOTION.md`;
}

export function buildRepoSetupPrompt(item, { lang = 'en' } = {}) {
  const id = item.id;
  const name = item.kind === 'pattern' && String(lang).toLowerCase() === 'zh'
    ? `${item.name_zh || item.name} (${item.name})`
    : (item.name || id);
  const rawUrl = `https://raw.githubusercontent.com/Wangjian-damon/awesome-motion-md/main/${rawPathForMeta(item)}`;
  const tempoMax = item.tempo?.max || '380ms';

  if (String(lang).toLowerCase() === 'zh') {
    return [
      `请为当前仓库持久化接入「${name}」MOTION.md v2.0 规范（与 DESIGN.md 互补）：`,
      '',
      `1. 运行 \`npx github:Wangjian-damon/awesome-motion-md add ${id}\`（或下载 ${rawUrl}）保存规范文档至 \`./MOTION.md\`。`,
      `2. 在 \`AGENTS.md\` / \`CLAUDE.md\`（或 Cursor 规则）追加两行：「构建或修改 UI 前，先读 \`./DESIGN.md\` 继承视觉 Token，再读 \`./MOTION.md\` 严格遵守 Web/移动端契约、全组件动作矩阵与 Do NOT Animate 克制清单。」`,
      `3. 严禁覆盖 \`./DESIGN.md\` 配色与字体；常规过渡 <= ${tempoMax}，所有 :hover 包在 \`@media (hover: hover)\`，完整实现 \`prefers-reduced-motion: reduce\`。`,
      `4. 交付前运行 \`npx github:Wangjian-damon/motion-kit lint ./src\` 做静态体检。`,
    ].join('\n');
  }

  return [
    `Persist the ${name} MOTION.md v2.0 specification into this repository (the dynamic companion to DESIGN.md):`,
    '',
    `1. Run \`npx github:Wangjian-damon/awesome-motion-md add ${id}\` (or fetch ${rawUrl}) to save \`./MOTION.md\` at project root.`,
    `2. Add two lines to \`AGENTS.md\` / \`CLAUDE.md\` (or Cursor rules): "Before building or editing UI, read \`./DESIGN.md\` for visual tokens and \`./MOTION.md\` for the Web/Mobile contract, component motion matrix, and Do-NOT-Animate rules."`,
    `3. Preserve all brand tokens from \`./DESIGN.md\`; keep routine transitions <= ${tempoMax}, scope :hover inside \`@media (hover: hover)\`, and honor \`prefers-reduced-motion: reduce\`.`,
    `4. Before shipping UI changes, run \`npx github:Wangjian-damon/motion-kit lint ./src\`.`,
  ].join('\n');
}

export const buildAgentPrompt = buildRepoSetupPrompt;
export const buildPatternRepoSetupPrompt = buildRepoSetupPrompt;

export function buildPatternInstantPrompt(parsedOrPattern, { lang = 'en' } = {}) {
  const meta = parsedOrPattern?.meta || parsedOrPattern || {};
  const primitives = parsedOrPattern?.primitives || [];
  const donts = (parsedOrPattern?.doNotAnimate || []).map(cleanMdInline);
  const nameEn = meta.name || meta.id;
  const nameZh = meta.name_zh || nameEn;
  const tempo = meta.tempo || {};
  const easing = meta.easing || {};
  const related = Array.isArray(meta.related_brands) ? meta.related_brands : [];
  const nm = meta.native_mapping || null;
  const isShowcase = meta.tier === 'showcase';
  const useZh = String(lang).toLowerCase() === 'zh';

  if (useZh) {
    const zhPrimitives = Array.isArray(meta.primitives_zh) ? meta.primitives_zh.filter(Boolean) : [];
    const zhDonts = Array.isArray(meta.do_not_zh) ? meta.do_not_zh.filter(Boolean) : [];
    const sigLines = zhPrimitives.length
      ? zhPrimitives.map((item, idx) => `  ${idx + 1}. ${cleanMdInline(item)}`)
      : primitives.map((p, idx) => `  ${idx + 1}. ${p.title}（${p.id}）：${cleanMdInline(p.details?.[0] || '')}`);
    const dontLines = zhDonts.length
      ? zhDonts.map((item) => `  - ${cleanMdInline(item)}`)
      : donts.map((d) => `  - ${d}`);
    const tierNote = isShowcase
      ? 'Showcase 展示级（仅限 Hero 主视觉 / 会员卡片 / 落地页焦点，严禁用于高频表单、表格或日常工作流）'
      : 'Core 核心级（适用于高频业务与日常交互主界面）';
    const platLines = nm
      ? [
          '- 跨平台对照（Web / 移动端 / 原生）：',
          '  · Web 与移动端取舍：桌面端严格使用 @media (hover: hover) 与触发角锚定；移动端砍掉 hover 气泡与原地多级下拉，改用安全区 Bottom Sheet、键盘顶置快捷栏/顶部报错条、>=44px 热区与 pointercancel 必回滚',
          `  · iOS 原生实现：${nm.ios}`,
          `  · Android Compose：${nm.android}`,
          `  · 小程序 WXS / Skyline：${nm.miniprogram}`,
        ]
      : [];

    const patRows = Array.isArray(parsedOrPattern?.componentMatrix?.rows) ? parsedOrPattern.componentMatrix.rows : [];
    const patMatrixLine = patRows.length
      ? [`- 本域覆盖全组件与交互流（共 ${patRows.length} 项）：${patRows.map((r) => cleanMdInline(r[1])).join(' · ')}`]
      : [];

    return [
      `请按「${nameZh}（${nameEn}）」专业场景动效规范升级当前模块（严格保留原有 DESIGN.md 配色与字体，绝不套用无关控件的通用模板动画）：`,
      '',
      `- 适用级别：${tierNote}`,
      `- 场景动态原则：${meta.tagline_zh || meta.tagline}`,
      `- 时长阶梯：按压 ${tempo.press} ｜ 微交互 ${tempo.micro} ｜ 入场 ${tempo.enter} ｜ 面板 ${tempo.panel} ｜ 硬上限 ${tempo.max}`,
      `- 缓动曲线：入场 ${easing.enter} ｜ 形变位移 ${easing.move} ｜ 退场 ${easing.exit}`,
      ...(related.length ? [`- 代表参考产品：${related.join(', ')}`] : []),
      ...platLines,
      ...patMatrixLine,
      ...(sigLines.length ? ['- 核心原语规范：', ...sigLines] : []),
      ...(dontLines.length ? ['- 明确不要加动效（Do NOT Animate）：', ...dontLines] : []),
      '- 工程底线：仅动合成层属性（transform / opacity / stroke-dashoffset / grid-template-rows；禁止 transition: all 与 width/height 过渡）；所有 :hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；数字用 tabular-nums；flex/grid 长文本加 min-w-0 + truncate。',
      '',
      `来源：awesome-motion-md · ${nameZh} Pattern MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）`,
    ].join('\n');
  }

  const sigLines = primitives.map((p, idx) => `  ${idx + 1}. ${p.title} (${p.id}): ${cleanMdInline(p.details?.[0] || '')}`);
  const dontLines = donts.map((d) => `  - ${d}`);
  const tierNote = isShowcase
    ? 'Showcase tier (strictly for Hero cards, promo artifacts & landing focal moments — NEVER apply to dense tables, forms, or daily CRUD flows)'
    : 'Core tier (safe for daily production workflows and high-frequency UI)';
  const platLines = nm
    ? [
        '- Web vs. Mobile & Native parity:',
        '  * Web vs. Mobile trade-offs: scope :hover in @media (hover: hover) on desktop; cut hover tooltips & inline multi-level dropdowns on mobile in favor of safe-area Bottom Sheets, keyboard-docked accessory/top error bars, >=44px hit boxes & pointercancel rollback',
        `  * iOS: ${nm.ios}`,
        `  * Android: ${nm.android}`,
        `  * MiniProgram: ${nm.miniprogram}`,
      ]
    : [];

  const patRowsEn = Array.isArray(parsedOrPattern?.componentMatrix?.rows) ? parsedOrPattern.componentMatrix.rows : [];
  const patMatrixLineEn = patRowsEn.length
    ? [`- Enumerated component & flow coverage (${patRowsEn.length} contracts): ${patRowsEn.map((r) => cleanMdInline(r[1])).join(' · ')}`]
    : [];

  return [
    `Upgrade this component's motion architecture using the "${nameEn}" domain specification (preserve my existing DESIGN.md colors and typography — do NOT copy generic unrelated control defaults):`,
    '',
    `- Usage tier: ${tierNote}`,
    `- Domain feel: ${meta.tagline}`,
    `- Tempo ladder: press ${tempo.press} | micro ${tempo.micro} | enter ${tempo.enter} | panel ${tempo.panel} | hard max ${tempo.max}`,
    `- Curves: enter ${easing.enter} | move ${easing.move} | exit ${easing.exit}`,
    ...(related.length ? [`- Reference products: ${related.join(', ')}`] : []),
    ...platLines,
    ...patMatrixLineEn,
    ...(sigLines.length ? ['- Domain primitives:', ...sigLines] : []),
    ...(dontLines.length ? ['- Do NOT animate:', ...dontLines] : []),
    '- Engineering floor: compositor-only (transform / opacity / stroke-dashoffset / grid-template-rows; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; tabular-nums on numbers; min-w-0 + truncate on flex/grid text.',
    '',
    `Source: awesome-motion-md · ${nameEn} Pattern MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)`,
  ].join('\n');
}

export function loadStandard(rootDir) {
  const filePath = path.join(rootDir, 'standard', 'MOTION.md');
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = parseMotionMd(raw);
  const validation = validateStandardMd(parsed, { raw });
  return { dirId: 'standard', kind: 'standard', relPath: 'standard/MOTION.md', raw, parsed, validation };
}

export function loadAllBrands(rootDir) {
  const baseDir = path.join(rootDir, 'motion-md');
  if (!fs.existsSync(baseDir)) return [];

  const dirs = fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('_'))
    .map((d) => d.name)
    .sort((a, b) => {
      const ia = FEATURED_ORDER.indexOf(a);
      const ib = FEATURED_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });

  const brands = [];
  for (const dirId of dirs) {
    const filePath = path.join(baseDir, dirId, 'MOTION.md');
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = parseMotionMd(raw);
    const validation = validateMotionMd(parsed, { expectedId: dirId, raw });
    brands.push({ dirId, kind: 'brand', relPath: `motion-md/${dirId}/MOTION.md`, raw, parsed, validation });
  }
  return brands;
}

export function loadAllPatterns(rootDir, { knownBrandIds = null } = {}) {
  const baseDir = path.join(rootDir, 'patterns');
  if (!fs.existsSync(baseDir)) return [];

  const dirs = fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('_'))
    .map((d) => d.name)
    .sort((a, b) => {
      const ia = PATTERN_ORDER.indexOf(a);
      const ib = PATTERN_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });

  const patterns = [];
  for (const dirId of dirs) {
    const filePath = path.join(baseDir, dirId, 'MOTION.md');
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = parseMotionMd(raw);
    const validation = validatePatternMd(parsed, { expectedId: dirId, raw, knownBrandIds });
    patterns.push({ dirId, kind: 'pattern', relPath: `patterns/${dirId}/MOTION.md`, raw, parsed, validation });
  }
  return patterns;
}
