# MOTION.md Extractor — Chrome Extension (Manifest V3)

1-click extract real CSS timings, `cubic-bezier` curves, `@keyframes`, and live Web Animations API frames from **any** website (including logged-in apps) into a strictly validated `SPEC.md v2.0` `MOTION.md` — **100% locally offline, zero tracking, zero host-wide permissions**.

## Install Locally in 20 Seconds (Load Unpacked)

1. Clone or download `awesome-motion-md`.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select this `extension/` folder.
5. Pin **MOTION.md Extractor** to your toolbar and click it on any site!

## Two Capture Modes

- **Capture Active Tab**: Instantly reads same-origin stylesheet rules + active Web Animations API frames, compiles a ~130-line `SPEC v2.0` `MOTION.md` offline in the popup, and lets you **Copy `MOTION.md`**, **Download `.md`**, or **Copy Probe JSON** to test live in the [Workbench Sandbox](https://wangjian-damon.github.io/awesome-motion-md/?extract=1).
- **Live Click Recorder**: Injects a compact floating HUD bar (`● MOTION.md Probe`) on the active page so you can click dropdowns, modals, and drawers to record click-triggered JS / WAAPI animations without opening DevTools Console.

## Privacy & Minimal Permissions

- `activeTab` + `scripting`: runs **only** on the single tab you explicitly click on — never reads background tabs or browsing history.
- `clipboardWrite`: copies `MOTION.md` or Probe JSON when you click Copy.
- Zero network requests: `extractor.browser.js` is compiled directly from `../src/extractor-core.mjs` via `npm run build`.
