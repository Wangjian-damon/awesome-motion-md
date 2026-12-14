---
version: "2.0"
kind: pattern
id: spatial-3d
name: 3D Spatial & Glass
name_zh: 3D 空间与光影材质
tagline: Showcase-only 3D perspective tilt, pointer-coupled metallic sheen, backface-hidden flips, and Liquid Glass refraction.
tagline_zh: Showcase 展示级规范：阻尼 3D 指针倾角卡片、高光扫光层、双面 3D 机械翻转与毛玻璃光学折射（严禁用于日常表单列表）。
tier: showcase
tone: showcase
platforms:
  - web
  - desktop
  - ios
inherits: ./DESIGN.md
surface_polarity: dark
accent_hint: "#f59e0b"
related_brands:
  - apple
  - framer
  - arc
  - stripe
tempo:
  press: 90ms
  micro: 180ms
  enter: 280ms
  panel: 380ms
  max: 440ms
easing:
  enter: cubic-bezier(0.22, 1, 0.36, 1)
  move: cubic-bezier(0.16, 1, 0.3, 1)
  exit: cubic-bezier(0.4, 0, 1, 1)
  press: cubic-bezier(0.2, 0, 0, 1)
native_mapping:
  ios: "SwiftUI .rotation3DEffect (<=10deg) + .glassEffect() Material (Hero Showcase only)"
  android: "Compose graphicsLayer(cameraDistance, rotationX/Y <=10f) + RenderEffect blur"
  miniprogram: "Low-overhead frosted glass card; auto-disable 3D tilt on low-tier WebViews"
budget:
  max_specs: 4
  specs:
    - pointer-3d-tilt-card
    - holo-sheen-layer
    - mechanical-flip-card
    - liquid-glass-refraction
primitives_zh:
  - "阻尼 3D 指针倾角卡（pointer-3d-tilt-card）：使用 perspective(900px) rotateX/rotateY 严格限幅在 ±10deg 内随指针微倾，移出后平滑归零；手机端提供离散倾角按钮不强制陀螺仪"
  - "指针跟随高光扫光（holo-sheen-layer）：高光层仅跟 --mx / --my 更新 radial-gradient 位置且保持低透明度（<=0.22），克制金属钛金/暖琥珀调，绝不用俗套紫蓝霓虹"
  - "双面 3D 机械翻转（mechanical-flip-card）：preserve-3d + backface-visibility: hidden 实现干脆翻转（rotateY 180deg 或翻页钟式 rotateX，<=420ms），正反面均保持文字可聚焦可读"
  - "液态毛玻璃光学折射（liquid-glass-refraction）：backdrop-filter: blur(18px) saturate(180%) 叠加顶部发丝高光边框与内阴影，必须在色彩丰富的底景上方才显通透材质感"
do_not_zh:
  - "在高频 CRUD 表单、数据表格行、侧边栏菜单或长列表每张卡片上滥用 3D 旋转与毛玻璃（Showcase 级仅限 Hero 主视觉、会员卡与营销焦点）"
  - "无封顶超过 ±15deg 的夸张 3D 翻转导致文字锯齿模糊与用户眩晕"
  - "在 prefers-reduced-motion: reduce 环境下仍保留透视旋转与高光晃动 — 必须彻底展平冻结为二维静态材质（transform: none）"
  - "套用高饱和紫蓝（#6366f1→#3b82f6）渐变成块或巨型 blur-3xl 光晕充当材质质感"
reduced_motion:
  core: instant
  decorative: off
  material: freeze
analysis_basis: Showcase artifact craft observed in Apple OS Liquid Glass surfaces, Stripe hardware/billing cards, Arc spatial UI, and Framer hero showcases.
---

# 3D Spatial & Glass — MOTION.md

> **SHOWCASE TIER GUARDRAIL**: Restrict 3D perspective, metallic sheen, card flips, and Liquid Glass surfaces strictly to Hero sections, membership/checkout showcase artifacts, or product landing focal points. **NEVER** apply to dense tables, CRUD forms, or mobile battery-critical scroll lists. Preserve palette and typography from `./DESIGN.md`.

## 1. Motion Philosophy

Physical 3D depth and optical glass earn their frame cost only when **material behavior feels grounded and scarce**. A card responds lightly within clamped bounds (`±10deg`), specular light tracks pointer coordinates cleanly at restrained opacity, double-sided cards expose hidden telemetry on a deliberate click (`rotateY` with `backface-visibility: hidden`), and translucent Liquid Glass capsules sit over chromatic tiles so refraction depth is immediately legible—then everything freezes cleanly flat under `prefers-reduced-motion`.

All surface base tokens, brand accents, and typography come strictly from `./DESIGN.md`.

## 2. Tempo, Easing & Scale Contract

| Role | Duration | Easing | Allowed Properties |
|---|---:|---|---|
| Active pointer 3D tracking | `60–80ms` / direct | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform` (`perspective(900px) rotateX/Y`), CSS `--mx/--my` |
| Tilt reset on `pointerleave` | `320ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity` |
| Double-sided card flip (`rotateY`) | `420ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform` |
| Liquid Glass pill glide | `280ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity` |

- **Tilt angle clamp (`<= ±10deg`)**: Never allow steep perspective angles that distort typography or trigger aliasing.
- **No purple-blue AI slop**: Use restrained brushed titanium, amber (`#f59e0b`), emerald (`#10b981`), or sky highlights synced with `./DESIGN.md` rather than generic neon gradients.

## 3. Web, Mobile & Native Platform Contract

| Platform Target | Hover & Pointer Rules | Overlay / Container Strategy | Touch & Safe Area Guardrails | Runtime & Native Equivalence |
|---|---|---|---|---|
| **Web Desktop** | Strict `@media (hover: hover)`; keyboard focus parity | Corner-anchored overlays / instant tables | Precision mouse & keyboard shortcut flow | Passive scroll + compositor transforms `<=440ms` |
| **Mobile Web / H5** | Zero sticky `:hover`; clean `:active` tap highlight | Bottom ActionSheet for multi-select drawers | `>=44×44px` hit targets + `env(safe-area-inset-bottom)` | Bind BOTH `pointerup` & `pointercancel` cleanly |
| **Native (`ios` / `android`)** | Spring velocity handoff & hardware haptics | Platform native sheets & shared transitions | Velocity-projected detents & edge-back swipe | SwiftUI .rotation3DEffect (<=10deg) + .glassEffect() Material (Hero Showcase only); Compose graphicsLayer(cameraDistance, rotationX/Y <=10f) + RenderEffect blur |
| **Mini Program** | `.hover-class` active tap only | Fixed bottom drawer + mask `catchtouchmove` | Mandatory `env(safe-area-inset-bottom)` clearance | **Low-overhead frosted glass card; auto-disable 3D tilt on low-tier WebViews** |

- **Hover / Pointer Move**: Guard metallic sheen reveals inside `@media (hover: hover)` so touch taps never freeze an awkward glare corner on screen. Provide accessible preset/toggle controls for keyboard and mobile testing.
- **Active / Flip Trigger**: Use a real `<button type="button">` for card flip interactions; toggle `aria-pressed` and hide/mark back faces with `inert` when inactive so screen readers and Tab focus stay on the visible side.
- **Focus (`:focus-visible`)**: Keep crisp outer `2px` outlines visible cleanly outside `overflow: hidden` card bounds (`outline-offset: 3px`).
- **Backdrop Contrast**: Whenever rendering `backdrop-filter: blur(18px) saturate(180%)` Liquid Glass capsules, guarantee readable contrast (`>= 4.5:1`) with layered translucent fill and a subtle `1px` specular top border.
- **Break-UI Resilience**: 3D card typography and specular badges use `min-w-0` + `truncate`; fixed `perspective` parents never collapse vertical siblings during flip.

## 4. Full Component Motion Matrix

| Domain | Component | Trigger / State | Motion Physics & Spec | Tempo / Easing | Guardrails & A11y |
|---|---|---|---|---|---|
| Showcase 3D | Pointer 3D Tilt Card | Pointer Move / Leave | `perspective(900px) rotateX/Y` clamped strictly `[-10deg, +10deg]` | `70ms` track / `280ms` | Hero/promo ONLY; add preset buttons for touch; freezes flat in reduced motion |
| Showcase 3D | Perspective Layered Hero Stack | Pointer Hover Inside Hero | 2–3 `translateZ` strata shifting `<=12px` within clamped `±8deg` card tilt | `90ms` track / `300ms` | Keep text layer crisp (no subpixel blur); flatten all strata under reduced motion |
| Showcase 3D | Metallic Specular Sheen | Pointer Track Inside Hero | Warm titanium radial gradient tracking `--mx/--my` at `<=0.22` opacity | `200ms` fade | Guard inside `@media (hover: hover)`; zero purple-blue neon gradients |
| Showcase 3D | Mechanical 3D Card Flip | Click Flip Button | `preserve-3d` + `backface-visibility: hidden` `rotateY(180deg)` flip | `380–420ms` | Toggle `inert` on hidden face; WebKit clip inside each face child |
| Showcase 3D | Liquid Glass Refraction | Overlay on Rich Tiles | `backdrop-filter: blur(18px) saturate(190%)` + `1px` specular top border | `280ms` glide | Freeze glass overlays to crisp static layers under `prefers-reduced-motion` |
| Showcase 3D | Bounded Magnetic Hero CTA | Pointer Near Hero Button | Pull button gently `<=6px` toward pointer inside `@media (hover: hover)`; snaps back cleanly | `90ms` / `240ms` | Strictly Hero CTA ONLY — never apply magnetic drift to forms, navs, or toolbars |
| Showcase 3D | Scroll-Coupled 3D Product Stage | Hero Scroll Scrub | Passive `rotateY` scrub bounded `<= ±18deg` synced `1:1` to scroll progress | `0ms` scrubbed | Zero scroll hijacking; flattens to static angle in `prefers-reduced-motion` |
| Showcase 3D | Interactive Glass Lens / Spotlight | Pointer Over Showcase Canvas | Translucent `backdrop-filter` spotlight highlighting surface detail with `>=4.5:1` contrast floor | `160ms` fade | Pause updates outside viewport; never attach blur layers inside `preserve-3d` |
| Showcase 3D | Ambient Specular Border Trace | Hero / Featured Pricing Card | Restrained low-contrast perimeter highlight on single focal card; pauses when off-screen | `<=440ms` react | Strictly 1 focal card per page; freezes static under `prefers-reduced-motion` |

## 5. Signature Motion Primitives

### 5.1 Damped 3D Pointer Tilt Card (`pointer-3d-tilt-card`)
- Apply `transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry))` clamped strictly to `[-10deg, +10deg]` on desktop pointer hover; smoothly ease back to `0deg` over `320ms` on `pointerleave`.

### 5.2 Pointer-Coupled Metallic Sheen (`holo-sheen-layer`)
- Update CSS variables `--mx` and `--my` (`0%–100%`) to position a crisp low-opacity (`<= 0.22`) specular sheen overlay inside `@media (hover: hover)`, using warm neutral/titanium/gold highlights rather than neon rainbow clutter.

### 5.3 Mechanical Double-Sided Card Flip (`mechanical-flip-card`)
- Pair `transform-style: preserve-3d` with `backface-visibility: hidden` on front and back planes rotating `0deg -> 180deg` over `420ms cubic-bezier(0.22, 1, 0.36, 1)`, managing interactive accessibility via `inert` on the hidden face.

### 5.4 Liquid Glass Optical Refraction (`liquid-glass-refraction`)
- Combine translucent fill, `backdrop-filter: blur(18px) saturate(180%)`, subtle inset specular top edge (`rgba(255,255,255,0.45)`), and saturated background swatch tiles underneath so refraction depth reads cleanly across both light and dark polarity.

## 6. Do NOT Animate

- **Applying 3D tilt or frosted blur across repetitive table rows, form fields, or scrollable news feeds** — strictly Showcase artifacts only.
- **Unclamped perspective angles (`> ±12deg`)** or continuous idle 3D spinning when user pointer is idle.
- **Leaving 3D transforms active under `prefers-reduced-motion: reduce`** — all 3D perspective MUST flatten immediately (`transform: none`) for motion-sensitive users.
- **Cliché `#6366f1 -> #3b82f6` gradients or `blur-3xl` glow blobs** masquerading as optical depth.

## 7. Reduced Motion & Platform Pitfalls

- **`prefers-reduced-motion: reduce`**:
  - `core`: Flatten 3D tilt immediately (`transform: none !important`), cross-fade or swap card back faces cleanly (`1ms`) without 3D rotation, and remove pointer sheen drift.
  - `decorative`: Disable specular sheen overlays completely.
  - `material`: Freeze animated glass sweeps to static translucent or high-contrast solid surfaces.
- **Safari `overflow: hidden` + `preserve-3d` Pitfall**: Do not set `overflow: hidden` on the same element carrying `transform-style: preserve-3d`, which flattens 3D children in WebKit; clip inside each `.face` child with `backface-visibility: hidden` instead.
- **Mobile Touch Battery & Missing Hover**: Never attach `DeviceOrientation` prompts or `gyro` clutter unexpectedly; expose clean tap presets or click-to-flip triggers on touch screens.

## 8. Known Gaps & Verification Gate

### Known Gaps
- Firefox/Chromium compositing of nested `backdrop-filter` elements inside `transform-style: preserve-3d` can disable blur selectively; keep Liquid Glass capsules outside transformed `preserve-3d` parents.

### Verification Gate
- [ ] Usage stays isolated to Showcase surfaces (zero 3D tilts inside data tables or dense forms).
- [ ] Under `prefers-reduced-motion: reduce`, 3D tilt locks flat (`transform: none`) and flip transitions become instant.
- [ ] Zero WebKit `preserve-3d` + `overflow: hidden` conflicts and zero cliché purple-blue gradients.
- [ ] Static audit passes cleanly:

```bash
npx github:Wangjian-damon/motion-kit lint ./src
```
