/**
 * schema.mjs — Zero-dependency MOTION.md parser, validator, and brand-specific prompt builder.
 */

import fs from 'node:fs';
import path from 'node:path';

export const SPEC_VERSION = '1.1';
export const SUPPORTED_VERSIONS = new Set(['1.0', '1.1']);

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

export const REQUIRED_SECTIONS = [
  '1. Motion Philosophy',
  '2. Tempo, Easing & Scale Contract',
  '3. Interaction State Matrix',
  '4. Signature Motion Primitives',
  '5. Do NOT Animate',
  '6. Reduced Motion & Platform Pitfalls',
  '7. Known Gaps & Verification Gate',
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
  const philosophy = secByPrefix('1.');
  const primitives = extractPrimitives(secByPrefix('4.'));
  const doNotAnimate = extractBullets(secByPrefix('5.'));
  const knownGapsSection = secByPrefix('7.');
  const gapsMatch = knownGapsSection.match(/###\s+Known Gaps([\s\S]*?)(?:###|$)/i);
  const knownGaps = gapsMatch ? extractBullets(gapsMatch[1]) : [];

  return {
    hasFrontmatter: Boolean(fmMatch),
    meta,
    body,
    sections,
    philosophy,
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
    errors.push(`version must be "1.0" or "1.1", got "${meta.version ?? ''}"`);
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

  const actualHeadings = (parsed?.sections || []).map((s) => s.heading);
  for (let i = 0; i < REQUIRED_SECTIONS.length; i++) {
    const req = REQUIRED_SECTIONS[i];
    if (actualHeadings[i] !== req) {
      errors.push(`Section #${i + 1} must be "## ${req}", got "${actualHeadings[i] ? `## ${actualHeadings[i]}` : '(missing)'}"`);
    }
  }

  if ((parsed?.doNotAnimate || []).length < 3) {
    errors.push('Section 5 (Do NOT Animate) must list at least 3 explicit exclusions');
  }

  const sourceToScan = raw || parsed?.body || '';
  const leaks = [...new Set(sourceToScan.match(PRIVATE_LEAK_RE) || [])];
  if (leaks.length > 0) errors.push(`Detected private library leak identifiers: ${leaks.join(', ')}`);

  return errors;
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

  // v1.1 Macro motion matrix & scenario tags
  if (verStr === '1.1' || meta.macro || meta.scenarios) {
    const macro = meta.macro || {};
    for (const [axis, allowed] of Object.entries(MACRO_ENUMS)) {
      if (!macro[axis] || !allowed.has(macro[axis])) {
        errors.push(`Invalid or missing macro.${axis}: "${macro[axis] ?? ''}" (allowed: ${[...allowed].join(', ')})`);
      }
    }
    if (!Array.isArray(meta.scenarios) || meta.scenarios.length === 0) {
      errors.push('scenarios must be a non-empty array for SPEC v1.1');
    } else {
      for (const sc of meta.scenarios) {
        if (!ALLOWED_SCENARIOS.has(sc)) {
          errors.push(`Unsupported scenario "${sc}" (allowed: ${[...ALLOWED_SCENARIOS].join(', ')})`);
        }
      }
    }
  }

  return { ok: errors.length === 0, errors };
}

export function validatePatternMd(parsed, { expectedId = null, raw = '', knownBrandIds = null } = {}) {
  const meta = parsed?.meta || {};
  const errors = validateCoreMetaAndSections(parsed, {
    expectedId,
    raw,
    requiredStrings: ['id', 'name', 'name_zh', 'tagline', 'tagline_zh', 'tier', 'tone', 'inherits', 'analysis_basis'],
  });

  if (String(meta.version || '') !== '1.1') {
    errors.push(`Pattern category version must be "1.1", got "${meta.version ?? ''}"`);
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

export function buildInstantPrompt(parsedOrBrand, { lang = 'en' } = {}) {
  const meta = parsedOrBrand?.meta || parsedOrBrand || {};
  const primitives = (parsedOrBrand?.primitives || []).slice(0, 3);
  const donts = (parsedOrBrand?.doNotAnimate || []).slice(0, 3).map(cleanMdInline);
  const name = meta.name || meta.id;
  const tempo = meta.tempo || {};
  const easing = meta.easing || {};
  const mech = meta.mechanics || {};
  const macro = meta.macro || null;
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
    return [
      `请按「${name}」专属的物理动效机制来升级当前界面（严格保留现有配色、字体与 DESIGN.md，绝不套用千篇一律的通用动画）：`,
      '',
      `- 品牌动态气质：${meta.tagline_zh || meta.tagline}`,
      `- 时长阶梯：按压 ${tempo.press} ｜ 微交互 ${tempo.micro} ｜ 浮层入场 ${tempo.enter} ｜ 面板 ${tempo.panel} ｜ 硬上限 ${tempo.max}`,
      `- 缓动曲线：入场 ${easing.enter} ｜ 形变位移 ${easing.move} ｜ 退场 ${easing.exit}${springLine}`,
      '- 专属物理行为机制（区别于其他品牌的核心特征）：',
      `  · 按压反馈：${describeMechanic('press', mech.press, 'zh')}`,
      `  · 浮层/菜单弹出：${describeMechanic('popover', mech.popover, 'zh')}`,
      `  · 按钮态变：${describeMechanic('state_button', mech.state_button, 'zh')}`,
      `  · 错误/拒绝反馈：${describeMechanic('error', mech.error, 'zh')}`,
      `  · 通知/Toast：${describeMechanic('toast', mech.toast, 'zh')}`,
      `  · 折叠展开：${describeMechanic('accordion', mech.accordion, 'zh')}`,
      ...macroLines,
      ...(sigLines.length ? ['- 重点招牌原语：', ...sigLines] : []),
      ...(dontLines.length ? ['- 明确不要加动效（Do NOT Animate）：', ...dontLines] : []),
      '- 工程底线：仅动 transform / opacity（禁止 transition: all 与 width/height 过渡）；:hover 包在 @media (hover: hover)；补齐 :focus-visible 与 prefers-reduced-motion: reduce 降级；flex/grid 长文本加 min-w-0 + truncate；数字用 tabular-nums。',
      '',
      `来源：awesome-motion-md · ${name} MOTION.md（零安装，直接粘贴至 Cursor / Claude / v0 / Lovable / ChatGPT）`,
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
  return [
    `Upgrade this UI's motion physics and interaction mechanics to match ${name} specifically (preserve my existing colors, fonts, and DESIGN.md — do NOT apply generic one-size-fits-all animations):`,
    '',
    `- Brand kinetic feel: ${meta.tagline}`,
    `- Tempo ladder: press ${tempo.press} | micro ${tempo.micro} | enter ${tempo.enter} | panel ${tempo.panel} | hard max ${tempo.max}`,
    `- Curves: enter ${easing.enter} | move ${easing.move} | exit ${easing.exit}${springLine}`,
    '- Brand-specific interaction mechanics (what makes this product feel unmistakably different):',
    `  * Press: ${describeMechanic('press', mech.press, 'en')}`,
    `  * Popover / menu: ${describeMechanic('popover', mech.popover, 'en')}`,
    `  * State button: ${describeMechanic('state_button', mech.state_button, 'en')}`,
    `  * Error / rejection: ${describeMechanic('error', mech.error, 'en')}`,
    `  * Toast / alert: ${describeMechanic('toast', mech.toast, 'en')}`,
    `  * Accordion: ${describeMechanic('accordion', mech.accordion, 'en')}`,
    ...macroLines,
    ...(sigLines.length ? ['- Signature primitives:', ...sigLines] : []),
    ...(dontLines.length ? ['- Do NOT animate:', ...dontLines] : []),
    '- Engineering floor: compositor-only (transform & opacity, NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; min-w-0 + truncate on flex/grid text; tabular-nums on numbers.',
    '',
    `Source: awesome-motion-md · ${name} MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)`,
  ].join('\n');
}

export function buildRepoSetupPrompt(brand, { lang = 'en' } = {}) {
  const id = brand.id;
  const name = brand.name || id;
  const rawUrl = `https://raw.githubusercontent.com/Wangjian-damon/awesome-motion-md/main/motion-md/${id}/MOTION.md`;
  const tempoMax = brand.tempo?.max || '360ms';

  if (String(lang).toLowerCase() === 'zh') {
    return [
      `请为当前仓库持久化接入 ${name} 风格的 MOTION.md 规范（与 DESIGN.md 互补）：`,
      '',
      `1. 运行 \`npx github:Wangjian-damon/awesome-motion-md add ${id}\`（或下载 ${rawUrl}）保存为项目根目录 \`./MOTION.md\`。`,
      `2. 在 \`AGENTS.md\` / \`CLAUDE.md\`（或 Cursor 规则）追加两行：「构建或修改 UI 前，先读 \`./DESIGN.md\` 继承视觉 Token，再读 \`./MOTION.md\` 严格遵守动态节奏、交互状态与 Do NOT Animate 克制清单。」`,
      `3. 严禁覆盖 \`./DESIGN.md\` 配色与字体；常规过渡 <= ${tempoMax}，所有 :hover 包在 \`@media (hover: hover)\`，完整实现 \`prefers-reduced-motion: reduce\`。`,
      `4. 交付前运行 \`npx github:Wangjian-damon/motion-kit lint ./src\` 做静态体检。`,
    ].join('\n');
  }

  return [
    `Persist the ${name} MOTION.md specification into this repository (the dynamic companion to DESIGN.md):`,
    '',
    `1. Run \`npx github:Wangjian-damon/awesome-motion-md add ${id}\` (or fetch ${rawUrl}) to save \`./MOTION.md\` at project root.`,
    `2. Add two lines to \`AGENTS.md\` / \`CLAUDE.md\` (or Cursor rules): "Before building or editing UI, read \`./DESIGN.md\` for visual tokens and \`./MOTION.md\` for motion tempo, interaction states, and Do-NOT-Animate rules."`,
    `3. Preserve all brand tokens from \`./DESIGN.md\`; keep routine transitions <= ${tempoMax}, scope :hover inside \`@media (hover: hover)\`, and honor \`prefers-reduced-motion: reduce\`.`,
    `4. Before shipping UI changes, run \`npx github:Wangjian-damon/motion-kit lint ./src\`.`,
  ].join('\n');
}

export const buildAgentPrompt = buildRepoSetupPrompt;

export function buildPatternInstantPrompt(parsedOrPattern, { lang = 'en' } = {}) {
  const meta = parsedOrPattern?.meta || parsedOrPattern || {};
  const primitives = parsedOrPattern?.primitives || [];
  const donts = (parsedOrPattern?.doNotAnimate || []).map(cleanMdInline);
  const nameEn = meta.name || meta.id;
  const nameZh = meta.name_zh || nameEn;
  const tempo = meta.tempo || {};
  const easing = meta.easing || {};
  const related = Array.isArray(meta.related_brands) ? meta.related_brands : [];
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

    return [
      `请按「${nameZh}（${nameEn}）」专业场景动效规范升级当前模块（严格保留原有 DESIGN.md 配色与字体，绝不套用无关控件的通用模板动画）：`,
      '',
      `- 适用级别：${tierNote}`,
      `- 场景动态原则：${meta.tagline_zh || meta.tagline}`,
      `- 时长阶梯：按压 ${tempo.press} ｜ 微交互 ${tempo.micro} ｜ 入场 ${tempo.enter} ｜ 面板 ${tempo.panel} ｜ 硬上限 ${tempo.max}`,
      `- 缓动曲线：入场 ${easing.enter} ｜ 形变位移 ${easing.move} ｜ 退场 ${easing.exit}`,
      ...(related.length ? [`- 代表参考产品：${related.join(', ')}`] : []),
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

  return [
    `Upgrade this component's motion architecture using the "${nameEn}" domain specification (preserve my existing DESIGN.md colors and typography — do NOT copy generic unrelated control defaults):`,
    '',
    `- Usage tier: ${tierNote}`,
    `- Domain feel: ${meta.tagline}`,
    `- Tempo ladder: press ${tempo.press} | micro ${tempo.micro} | enter ${tempo.enter} | panel ${tempo.panel} | hard max ${tempo.max}`,
    `- Curves: enter ${easing.enter} | move ${easing.move} | exit ${easing.exit}`,
    ...(related.length ? [`- Reference products: ${related.join(', ')}`] : []),
    ...(sigLines.length ? ['- Domain primitives:', ...sigLines] : []),
    ...(dontLines.length ? ['- Do NOT animate:', ...dontLines] : []),
    '- Engineering floor: compositor-only (transform / opacity / stroke-dashoffset / grid-template-rows; NO transition: all, NO width/height transitions); wrap all :hover in @media (hover: hover); visible :focus-visible; honor prefers-reduced-motion: reduce; tabular-nums on numbers; min-w-0 + truncate on flex/grid text.',
    '',
    `Source: awesome-motion-md · ${nameEn} Pattern MOTION.md (zero deps — paste into Cursor, Claude, ChatGPT, v0, or Lovable)`,
  ].join('\n');
}

export function buildPatternRepoSetupPrompt(pattern, { lang = 'en' } = {}) {
  const id = pattern.id;
  const name = pattern.name || id;
  const nameZh = pattern.name_zh || name;
  const rawUrl = `https://raw.githubusercontent.com/Wangjian-damon/awesome-motion-md/main/patterns/${id}/MOTION.md`;
  const tempoMax = pattern.tempo?.max || '420ms';

  if (String(lang).toLowerCase() === 'zh') {
    return [
      `请为当前仓库持久化接入「${nameZh} (${name})」场景动效规范（与 DESIGN.md 互补）：`,
      '',
      `1. 运行 \`npx github:Wangjian-damon/awesome-motion-md add ${id}\`（或下载 ${rawUrl}）保存规范文档。`,
      `2. 在 \`AGENTS.md\` / \`CLAUDE.md\` 声明该模块的动效必须遵守此场景的节奏阶梯、核心原语与 Do NOT Animate 克制边界。`,
      `3. 严禁覆盖 \`./DESIGN.md\` 视觉 Token；常规过渡 <= ${tempoMax}，所有 :hover 包在 \`@media (hover: hover)\`，完整实现 \`prefers-reduced-motion: reduce\`。`,
      `4. 交付前运行 \`npx github:Wangjian-damon/motion-kit lint ./src\` 做静态体检。`,
    ].join('\n');
  }

  return [
    `Persist the ${name} domain MOTION.md specification into this repository (complementary to DESIGN.md):`,
    '',
    `1. Run \`npx github:Wangjian-damon/awesome-motion-md add ${id}\` (or fetch ${rawUrl}) to save \`./MOTION.md\`.`,
    `2. Reference it in \`AGENTS.md\` / \`CLAUDE.md\` so components in this domain honor its tempo ladder, primitives, and Do-NOT-Animate rules.`,
    `3. Preserve all brand tokens from \`./DESIGN.md\`; keep routine transitions <= ${tempoMax}, scope :hover inside \`@media (hover: hover)\`, and honor \`prefers-reduced-motion: reduce\`.`,
    `4. Before shipping UI changes, run \`npx github:Wangjian-damon/motion-kit lint ./src\`.`,
  ].join('\n');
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
