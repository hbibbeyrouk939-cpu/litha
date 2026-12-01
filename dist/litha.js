const styles = `
:host {
  display: block;
  --surface: var(--litha-paper, #FAF8F2);
  --surface-elevated: #F1EDE2;
  --ink: #132219;
  --ink-muted: #3B5244;
  --accent: var(--litha-accent, #0B663A);
  --accent-ink: #FFFFFF;
  --accent-hover: #084E2C;
  --track-bg: #CBD7CF;
  --track-border: #738A7C;
  --btn-border: #5B7566;
  --btn-hover-bg: rgba(11, 102, 58, 0.08);
  --divider: #D6DFD8;
  --scene-bg-top: #22382D;
  --scene-bg-bottom: #15251D;
  --backdrop-bg: rgba(16, 28, 22, 0.72);
  --shadow-color: rgba(16, 28, 22, 0.28);
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}

:host([data-theme="dark"]) {
  --surface: var(--litha-paper, #101C16);
  --surface-elevated: #172820;
  --ink: #EEF4F0;
  --ink-muted: #B5C8BC;
  --accent: var(--litha-accent, #4ADE80);
  --accent-ink: #0D1A14;
  --accent-hover: #6EE7A0;
  --track-bg: #24382E;
  --track-border: #557564;
  --btn-border: #688A77;
  --btn-hover-bg: rgba(74, 222, 128, 0.12);
  --divider: #263B30;
  --scene-bg-top: #182A21;
  --scene-bg-bottom: #0E1913;
  --backdrop-bg: rgba(7, 13, 10, 0.8);
  --shadow-color: rgba(0, 0, 0, 0.56);
}

:host([data-litha-preview]) {
  container-type: inline-size;
}

*, *::before, *::after {
  box-sizing: border-box;
}

/* Modal dialog */
.panel {
  width: min(448px, calc(100vw - 24px));
  max-height: calc(100dvh - 24px);
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0;
  border: 1px solid var(--btn-border);
  border-radius: 20px;
  color: var(--ink);
  background: var(--surface);
  box-shadow: 0 24px 64px var(--shadow-color);
  font: 15px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}

.panel::backdrop {
  background: var(--backdrop-bg);
  backdrop-filter: blur(4px);
}

.panel[open] {
  display: block;
  animation: litha-panel-in 0.26s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes litha-panel-in {
  from {
    opacity: 0;
    transform: translate3d(0, 10px, 0) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 10px 14px 10px 18px;
  border-bottom: 1px solid var(--divider);
}

.brand-lockup {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}

.brand-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent);
  flex: none;
}

.top-brand {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.top-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

button {
  font: inherit;
  cursor: pointer;
  color: var(--ink);
  background: transparent;
  border: 1px solid var(--btn-border);
  border-radius: 10px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: background-color 0.18s ease, border-color 0.18s ease, transform 0.14s ease, color 0.18s ease;
}

button:hover {
  background: var(--btn-hover-bg);
  border-color: var(--accent);
}

button:active {
  transform: translate3d(0, 1px, 0) scale(0.98);
}

button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.icon-btn {
  width: 44px;
  padding: 0;
}

.icon-btn[aria-pressed="true"] {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--btn-hover-bg);
}

.dismiss-btn {
  font-size: 13px;
  font-weight: 600;
}

.dismiss-btn.is-icon {
  width: 44px;
  padding: 0;
  font-size: 20px;
  line-height: 1;
}

/* Scene & Unified Inline SVG */
.scene {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 320 / 248;
  max-height: 276px;
  overflow: hidden;
  isolation: isolate;
  background: radial-gradient(ellipse at 50% 42%, var(--scene-bg-top) 0%, var(--scene-bg-bottom) 82%);
  --p: 0;
  --fill-travel: 54px;
}

:host([data-litha-preview]) .scene {
  border-radius: 16px;
  max-height: 300px;
}

.litha-svg {
  width: 100%;
  height: 100%;
  max-width: 320px;
  display: block;
}

/* LED Glow on machine panel */
.led-glow {
  opacity: 0.42;
  transition: opacity 0.4s ease;
  will-change: opacity;
}

.scene[data-state="running"] .led-glow {
  animation: litha-led-pulse 1.8s ease-in-out infinite;
}

.scene[data-state="ready"] .led-glow,
.scene[data-state="preview"] .led-glow {
  opacity: 0.92;
  animation: none;
}

@keyframes litha-led-pulse {
  0%, 100% { opacity: 0.35; }
  50% { opacity: 0.92; }
}

/* Grinding beans subtle vibration (0% - 15%) */
.hopper-beans {
  transform-box: fill-box;
  transform-origin: center;
}

.scene[data-state="running"][data-phase="grind"] .hopper-beans {
  animation: litha-grind 0.22s ease-in-out infinite;
}

@keyframes litha-grind {
  0%, 100% { transform: translate3d(0, 0, 0); }
  35% { transform: translate3d(-0.6px, 0.5px, 0); }
  70% { transform: translate3d(0.6px, -0.4px, 0); }
}

/* Touchscreen beverage highlight */
.screen-dot {
  fill: #3E4D45;
  transition: fill 0.25s ease;
}

.scene[data-beverage="espresso"] .screen-dot[data-drink="espresso"],
.scene[data-beverage="lungo"] .screen-dot[data-drink="lungo"],
.scene[data-beverage="cappuccino"] .screen-dot[data-drink="cappuccino"] {
  fill: #4ADE80;
}

/* Dual Espresso Streams — GPU-only, zero air gap */
.dual-stream-wrap {
  transform-box: fill-box;
  transform-origin: center bottom;
  opacity: 0;
  transform: scaleY(0);
  transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.22s ease;
  will-change: transform, opacity;
}

.scene[data-state="running"] .dual-stream-wrap {
  opacity: 1;
  transform: scaleY(1);
  transform-origin: center top;
}

.scene[data-state="ready"] .dual-stream-wrap {
  opacity: 0;
  transform: scaleY(0);
  transform-origin: center bottom;
}

.stream-flow-ticks {
  will-change: transform;
}

.scene[data-state="running"][data-unknown="false"] .stream-flow-ticks {
  animation: litha-stream-run 0.42s linear infinite;
}

@keyframes litha-stream-run {
  from { transform: translate3d(0, -16px, 0); }
  to   { transform: translate3d(0, 0, 0); }
}

/* Indeterminate dripping reaches coffee surface cleanly (0px air gap) */
.scene[data-state="running"][data-unknown="true"] .dual-stream-solid {
  opacity: 0;
}

.stream-drops {
  opacity: 0;
}

.scene[data-state="running"][data-unknown="true"] .stream-drops {
  opacity: 1;
}

.drop-a {
  will-change: transform, opacity;
}

.drop-b {
  will-change: transform, opacity;
}

.scene[data-state="running"][data-unknown="true"] .drop-a {
  animation: litha-drop 1.08s cubic-bezier(0.55, 0.08, 0.85, 0.68) infinite;
}

.scene[data-state="running"][data-unknown="true"] .drop-b {
  animation: litha-drop 1.08s cubic-bezier(0.55, 0.08, 0.85, 0.68) 0.54s infinite;
}

@keyframes litha-drop {
  0% {
    opacity: 0;
    transform: translate3d(0, 0, 0) scaleY(0.75);
  }
  12% {
    opacity: 1;
    transform: translate3d(0, 5px, 0) scaleY(1);
  }
  92% {
    opacity: 0.95;
    transform: translate3d(0, 77px, 0) scaleY(1.22);
  }
  100% {
    opacity: 0;
    transform: translate3d(0, 82px, 0) scaleY(0.8);
  }
}

/* Liquid rise inside double-walled inner glass clipPath (zero scaleY distortion) */
.liquid-rise {
  transform: translate3d(0, calc((1 - var(--p, 0)) * var(--fill-travel)), 0);
  transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.scene[data-state="running"][data-unknown="true"] .liquid-rise {
  animation: litha-indeterminate-swirl 2.1s ease-in-out infinite;
}

@keyframes litha-indeterminate-swirl {
  0%, 100% { transform: translate3d(0, 42px, 0); }
  50% { transform: translate3d(0, 38px, 0); }
}

/* Dual-phase surface waves (GPU translate3d only) */
.wave-front {
  will-change: transform;
  animation: litha-wave-a 2.6s linear infinite;
}

.wave-back {
  will-change: transform;
  animation: litha-wave-b 3.8s linear infinite;
}

.scene[data-state="ready"] .wave-front,
.scene[data-state="ready"] .wave-back,
.scene[data-state="preview"] .wave-front,
.scene[data-state="preview"] .wave-back {
  animation-duration: 7.5s;
}

@keyframes litha-wave-a {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(-48px, 0, 0); }
}

@keyframes litha-wave-b {
  from { transform: translate3d(-48px, 0, 0); }
  to   { transform: translate3d(0, 0, 0); }
}

/* Beverage crema / foam thicknesses */
.crema-layer {
  transform-box: fill-box;
  transform-origin: center top;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.scene[data-beverage="lungo"] .crema-layer {
  transform: scaleY(0.72);
}

.scene[data-beverage="cappuccino"] .crema-layer {
  transform: scaleY(1.42);
}

/* White brand mark on double-walled glass — gains natural contrast as dark espresso rises */
.glass-brand-mark {
  opacity: clamp(0.24, calc(0.24 + var(--p, 0) * 0.76), 1);
  transition: opacity 0.35s ease;
}

/* Subtle wispy steam — strictly above glass rim & below spouts */
.steam-group {
  opacity: clamp(0, calc((var(--p, 0) - 0.42) * 1.75), 1);
  transition: opacity 0.85s ease;
}

.scene[data-state="ready"] .steam-group,
.scene[data-state="preview"] .steam-group {
  opacity: 1;
}

.scene[data-unknown="true"] .steam-group {
  opacity: 0;
}

.wisp {
  transform-box: fill-box;
  transform-origin: center bottom;
  will-change: transform, opacity;
  opacity: 0;
}

.scene[data-state="running"] .wisp-1,
.scene[data-state="ready"] .wisp-1,
.scene[data-state="preview"] .wisp-1 {
  animation: litha-steam-rise 3.6s ease-in-out infinite;
}

.scene[data-state="running"] .wisp-2,
.scene[data-state="ready"] .wisp-2,
.scene[data-state="preview"] .wisp-2 {
  animation: litha-steam-rise 4.5s ease-in-out 0.9s infinite;
}

.scene[data-state="running"] .wisp-3,
.scene[data-state="ready"] .wisp-3,
.scene[data-state="preview"] .wisp-3 {
  animation: litha-steam-rise 5.2s ease-in-out 1.7s infinite;
}

@keyframes litha-steam-rise {
  0% {
    opacity: 0;
    transform: translate3d(0, 4px, 0) scaleY(0.84);
  }
  28% {
    opacity: 0.92;
  }
  72% {
    opacity: 0.46;
    transform: translate3d(2.5px, -5px, 0) scaleX(1.06) scaleY(1.05);
  }
  100% {
    opacity: 0;
    transform: translate3d(-1.5px, -11px, 0) scaleX(1.12) scaleY(1.1);
  }
}

/* Status area with CLS = 0 reserved footer */
.status {
  padding: 16px 20px 18px;
}

.line {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
}

h2 {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
  margin: 0;
  color: var(--ink);
}

.value {
  color: var(--accent);
  font-size: 15px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  min-width: 4.5ch;
  text-align: right;
  flex: none;
}

/* Accessible Progress Bar with custom indeterminate GPU sweep */
.progress-wrap {
  position: relative;
  height: 10px;
  margin: 12px 0 8px;
  border-radius: 999px;
  background: var(--track-bg);
  border: 1px solid var(--track-border);
  overflow: hidden;
}

.progress-native {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  pointer-events: none;
}

.progress-fill {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: var(--accent);
  transform-origin: left center;
  transform: scaleX(var(--p, 0));
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.progress-wrap[data-unknown="true"] .progress-fill {
  width: 38%;
  transform: translate3d(-100%, 0, 0);
  transition: none;
  animation: litha-indeterminate-bar 1.45s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

@keyframes litha-indeterminate-bar {
  0% { transform: translate3d(-105%, 0, 0); }
  100% { transform: translate3d(275%, 0, 0); }
}

.label {
  margin: 0;
  font-size: 13.5px;
  color: var(--ink-muted);
  min-height: 21px;
}

/* CLS = 0 Reserved Footer Slot (Eco-Tip during running <-> Action button when ready) */
.footer-slot {
  display: grid;
  align-items: center;
  margin-top: 12px;
  min-height: 50px;
}

.footer-slot > * {
  grid-area: 1 / 1;
}

.eco-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  min-height: 46px;
  border-radius: 12px;
  background: var(--surface-elevated);
  border: 1px solid var(--divider);
  color: var(--ink-muted);
  font-size: 12.5px;
  line-height: 1.35;
  opacity: 1;
  visibility: visible;
  transition: opacity 0.28s ease, visibility 0.28s ease;
}

.eco-bar.is-hidden {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.eco-icon {
  width: 22px;
  height: 22px;
  flex: none;
  color: var(--accent);
}

.eco-text {
  margin: 0;
  transition: opacity 0.24s ease;
}

.action-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.28s ease, visibility 0.28s ease;
}

.action-wrap.is-visible {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.ready-note {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--accent);
  margin: 0;
}

.action {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--accent);
  font-weight: 700;
  padding: 0 18px;
  flex: none;
}

.action:hover {
  background: var(--accent-hover);
  border-color: var(--accent-hover);
  color: var(--accent-ink);
}

/* Adaptive Dock with SVG mini double-walled glass & smooth transitions */
.dock {
  position: fixed;
  z-index: 10000;
  inset: auto max(12px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) auto;
  display: flex;
  align-items: center;
  gap: 12px;
  width: max-content;
  max-width: calc(100vw - 24px);
  padding: 10px 12px;
  border: 1px solid var(--btn-border);
  border-radius: 16px;
  background: var(--surface);
  color: var(--ink);
  box-shadow: 0 12px 32px var(--shadow-color);
  font: 14px/1.4 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --p: 0;
  opacity: 1;
  transform: translate3d(0, 0, 0);
  transition: opacity 0.24s ease, transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.dock[hidden] {
  display: none;
}

.dock-copy {
  min-width: 0;
}

.dock-title {
  display: block;
  font-weight: 700;
  font-size: 13.5px;
  color: var(--ink);
}

.dock .dock-label {
  display: block;
  font-size: 12.5px;
  color: var(--ink-muted);
  font-variant-numeric: tabular-nums;
}

.mini-glass-svg {
  width: 28px;
  height: 34px;
  flex: none;
  display: block;
}

.mini-liquid {
  transform: translate3d(0, calc((1 - var(--p, 0)) * 22px), 0);
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.dock[data-unknown="true"][data-state="running"] .mini-liquid {
  animation: litha-mini-pulse 1.8s ease-in-out infinite;
}

@keyframes litha-mini-pulse {
  0%, 100% { transform: translate3d(0, 17px, 0); }
  50% { transform: translate3d(0, 13px, 0); }
}

.announcement {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Short viewport & small phone responsiveness (375px+) */
@media (max-height: 560px) {
  .scene {
    max-height: 186px;
  }
  .status {
    padding: 12px 16px 14px;
  }
  .footer-slot {
    margin-top: 8px;
  }
}

@media (max-width: 400px) {
  .top {
    padding: 8px 12px 8px 14px;
  }
  .status {
    padding: 14px 16px 16px;
  }
  h2 {
    font-size: 16.5px;
  }
}

/* Reduced motion: clean stop, zero floating mid-air stream, gentle static steam on ready */
:host([data-reduced-motion="true"]) *,
:host([data-reduced-motion="true"]) *::before,
:host([data-reduced-motion="true"]) *::after {
  animation: none !important;
  transition-duration: 0.01ms !important;
}

:host([data-reduced-motion="true"]) .scene[data-state="running"] .dual-stream-wrap {
  opacity: 0 !important;
}

:host([data-reduced-motion="true"]) .scene[data-state="ready"] .steam-group,
:host([data-reduced-motion="true"]) .scene[data-state="preview"] .steam-group {
  opacity: 1 !important;
}

:host([data-reduced-motion="true"]) .scene[data-state="ready"] .wisp,
:host([data-reduced-motion="true"]) .scene[data-state="preview"] .wisp {
  opacity: 0.25 !important;
  transform: none !important;
}

:host([data-reduced-motion="true"]) .progress-wrap[data-unknown="true"] .progress-fill {
  width: 45%;
  transform: translate3d(60%, 0, 0) !important;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
  }
  .scene[data-state="running"] .dual-stream-wrap {
    opacity: 0 !important;
  }
  .scene[data-state="ready"] .steam-group,
  .scene[data-state="preview"] .steam-group {
    opacity: 1 !important;
  }
  .scene[data-state="ready"] .wisp,
  .scene[data-state="preview"] .wisp {
    opacity: 0.25 !important;
    transform: none !important;
  }
  .progress-wrap[data-unknown="true"] .progress-fill {
    width: 45%;
    transform: translate3d(60%, 0, 0) !important;
  }
}
`;

const ECO_ICONS = {
  wood: `<svg class="eco-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c3.5 3.6 5.5 6.7 5.5 10a5.5 5.5 0 1 1-11 0C6.5 9.7 8.5 6.6 12 3z"/><path d="M12 12v6"/><path d="M9.5 15.5 12 13l2.5 2.5"/></svg>`,
  sail: `<svg class="eco-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v13"/><path d="M12 4l7 10h-7"/><path d="M12 7 6 14h6"/><path d="M4 18c2.2 1.8 4.4 1.8 6.6 0 2.2 1.8 4.4 1.8 6.6 0 1 .8 1.9 1.2 2.8 1.2"/></svg>`,
  leaf: `<svg class="eco-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 20c0-8 5-14 14-15-1 9-6 15-14 15z"/><path d="M6 20l7-7"/></svg>`,
  handshake: `<svg class="eco-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M7.5 12.5 10 10l2 1.8 2.5-2.3 2 2"/><path d="M9.5 14.5 12 16l4-3.5"/></svg>`,
};

const DEFAULT_ECO_TIPS = [
  { icon: 'wood', text: 'Torréfaction aux granulés de bois (−75 % de CO₂).' },
  { icon: 'sail', text: 'Transport de nos cafés par voilier-cargo.' },
  { icon: 'leaf', text: 'Emballages biosourcés & démarche écoresponsable.' },
  { icon: 'handshake', text: 'Rémunération équitable des producteurs.' },
];

const SOUND_ICON_OFF = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>`;
const SOUND_ICON_ON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.8a9 9 0 0 1 0 12.4"/></svg>`;

function buildIllustration(uid) {
  return `
<div class="scene" data-state="idle" data-unknown="false" data-beverage="espresso" data-phase="pour" aria-hidden="true">
  <svg class="litha-svg" viewBox="0 0 320 264" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- Walnut hospitality backdrop -->
      <linearGradient id="${uid}-walnut" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#8C5636"/>
        <stop offset="50%" stop-color="#7C4A2D"/>
        <stop offset="100%" stop-color="#60361F"/>
      </linearGradient>

      <!-- Machine metallic floating panel -->
      <linearGradient id="${uid}-metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#9CA6A0"/>
        <stop offset="52%" stop-color="#7B8580"/>
        <stop offset="100%" stop-color="#656F6A"/>
      </linearGradient>

      <!-- Soft LED mint glow -->
      <filter id="${uid}-led-blur" x="-60%" y="-20%" width="220%" height="140%">
        <feGaussianBlur stdDeviation="4.2"/>
      </filter>

      <!-- Subtle wispy steam micro-blur -->
      <filter id="${uid}-steam-soft" x="-40%" y="-30%" width="180%" height="160%">
        <feGaussianBlur stdDeviation="1.5"/>
      </filter>

      <!-- Stream clip inside extraction bay -->
      <clipPath id="${uid}-stream-clip">
        <rect x="155" y="139" width="22" height="90"/>
      </clipPath>

      <!-- Inner double-walled glass cavity clipPath (zero scaleY distortion) -->
      <clipPath id="${uid}-inner-glass">
        <path d="M 140.5 176 L 191.5 176 L 183.5 224 Q 182.3 230 175.5 230 L 156.5 230 Q 149.7 230 148.5 224 Z"/>
      </clipPath>

      <!-- Deep realistic espresso gradient -->
      <linearGradient id="${uid}-espresso" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3B1D0E"/>
        <stop offset="32%" stop-color="#1E0D06"/>
        <stop offset="72%" stop-color="#1A0B05"/>
        <stop offset="100%" stop-color="#0E0603"/>
      </linearGradient>

      <!-- Golden velvet crema gradient -->
      <linearGradient id="${uid}-crema" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E6B882"/>
        <stop offset="58%" stop-color="#C88A4B"/>
        <stop offset="100%" stop-color="#75411D"/>
      </linearGradient>

      <!-- Cappuccino plush milk foam gradient -->
      <linearGradient id="${uid}-foam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFF9F0"/>
        <stop offset="65%" stop-color="#EDD8BE"/>
        <stop offset="100%" stop-color="#C88A4B"/>
      </linearGradient>

      <!-- Steam vertical fade (0% -> 24% peak -> 0%) -->
      <linearGradient id="${uid}-steam-fade" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
        <stop offset="35%" stop-color="#F5F0E6" stop-opacity="0.24"/>
        <stop offset="72%" stop-color="#FFFFFF" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </linearGradient>

      <!-- Glass sheen -->
      <linearGradient id="${uid}-glass-body" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.24"/>
        <stop offset="22%" stop-color="#FFFFFF" stop-opacity="0.06"/>
        <stop offset="78%" stop-color="#FFFFFF" stop-opacity="0.04"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      </linearGradient>
    </defs>

    <!-- 1. Backdrop: Calm Sage Circle + Walnut Wood Panel + Countertop -->
    <g class="layer-backdrop">
      <circle cx="160" cy="138" r="108" fill="#93A89A" fill-opacity="0.88"/>
      <g>
        <rect x="74" y="34" width="128" height="208" rx="4" fill="url(#${uid}-walnut)"/>
        <path d="M 88 34 V 242 M 104 34 V 242 M 122 34 V 242 M 146 34 V 242" stroke="#5A321C" stroke-opacity="0.28" stroke-width="1.2"/>
      </g>
      <!-- Subtle counter base -->
      <rect x="52" y="242" width="216" height="10" rx="5" fill="#E6EAE4" fill-opacity="0.92"/>
      <ellipse cx="166" cy="242" rx="64" ry="5" fill="#0B1410" fill-opacity="0.32"/>
    </g>

    <!-- 2. Top Transparent Coffee Bean Hopper -->
    <g class="layer-hopper">
      <rect x="132" y="16" width="68" height="24" rx="4" fill="#231914" fill-opacity="0.82" stroke="#D2DAD5" stroke-opacity="0.65" stroke-width="1.2"/>
      <g class="hopper-beans">
        <ellipse cx="144" cy="30" rx="5.2" ry="3.4" transform="rotate(-18 144 30)" fill="#6B3E22"/>
        <ellipse cx="155" cy="32" rx="5.4" ry="3.5" transform="rotate(14 155 32)" fill="#522D17"/>
        <ellipse cx="166" cy="29" rx="5.2" ry="3.4" transform="rotate(-10 166 29)" fill="#7A482A"/>
        <ellipse cx="177" cy="32" rx="5.4" ry="3.5" transform="rotate(20 177 32)" fill="#5B331B"/>
        <ellipse cx="188" cy="30" rx="5" ry="3.3" transform="rotate(-15 188 30)" fill="#6F4124"/>
        <ellipse cx="150" cy="24" rx="4.6" ry="3" transform="rotate(12 150 24)" fill="#754528"/>
        <ellipse cx="162" cy="23" rx="4.8" ry="3" transform="rotate(-22 162 23)" fill="#5B331B"/>
        <ellipse cx="174" cy="24" rx="4.6" ry="3" transform="rotate(8 174 24)" fill="#6D4024"/>
        <ellipse cx="184" cy="24" rx="4.4" ry="2.8" transform="rotate(-12 184 24)" fill="#4F2B16"/>
      </g>
      <rect x="130" y="14" width="72" height="4" rx="2" fill="#222625"/>
      <path d="M 136 19 H 196" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1"/>
    </g>

    <!-- 3. Vertical Litha Professional Two-Tone Machine (Centered on cx = 166) -->
    <g class="layer-machine-body">
      <!-- Matte black left side depth -->
      <path d="M 96 42 Q 96 39 99 39 L 118 39 L 118 242 L 99 242 Q 96 242 96 239 Z" fill="#181C1A"/>
      <rect x="97" y="42" width="4" height="198" fill="#2A302D" fill-opacity="0.5"/>

      <!-- Crisp white architectural front face -->
      <rect x="118" y="39" width="96" height="203" rx="3" fill="#F6F7F4"/>
      <rect x="208" y="39" width="6" height="203" rx="2" fill="#E3E7E2"/>

      <!-- Dark recessed extraction alcove centered on cx = 166 -->
      <rect x="128" y="130" width="76" height="106" rx="4" fill="#151D19"/>
      <rect x="130" y="132" width="72" height="104" rx="3" fill="#1B2520"/>

      <!-- Left chrome height-adjustment slide bar -->
      <rect x="133" y="142" width="2.4" height="90" rx="1.2" fill="#A6B0AA" fill-opacity="0.65"/>
      <rect x="131.5" y="146" width="5.4" height="8" rx="1.5" fill="#C6CEC9"/>

      <!-- Floating Mint LED Backlight Halo -->
      <g class="led-glow" filter="url(#${uid}-led-blur)">
        <rect x="134" y="53" width="6" height="68" rx="3" fill="#4ADE80"/>
        <rect x="192" y="53" width="6" height="68" rx="3" fill="#4ADE80"/>
      </g>

      <!-- Metallic floating central panel (cx = 166) -->
      <rect x="138" y="49" width="56" height="75" rx="4" fill="url(#${uid}-metal)" stroke="#C6CEC9" stroke-opacity="0.45" stroke-width="0.9"/>

      <!-- Compact vertical touchscreen (2 columns of beverage icons) -->
      <rect x="151" y="58" width="30" height="40" rx="3" fill="#151C18" stroke="#36423C" stroke-width="0.9"/>
      <rect class="screen-dot" data-drink="espresso" x="155" y="63" width="9" height="8" rx="1.5"/>
      <rect class="screen-dot" data-drink="lungo" x="168" y="63" width="9" height="8" rx="1.5"/>
      <rect class="screen-dot" data-drink="cappuccino" x="155" y="74" width="9" height="8" rx="1.5"/>
      <rect class="screen-dot" x="168" y="74" width="9" height="8" rx="1.5"/>
      <rect class="screen-dot" x="155" y="85" width="9" height="8" rx="1.5"/>
      <rect class="screen-dot" x="168" y="85" width="9" height="8" rx="1.5"/>

      <!-- Dual Chrome Spout Block (perfectly centered on cx = 166) -->
      <rect x="152" y="114" width="28" height="20" rx="3" fill="#232826"/>
      <path d="M 164 119 L 166 116 L 168 119 Z" fill="#8C9791"/>
      <!-- Left & Right chrome nozzles ending at y = 140 -->
      <rect x="159.2" y="132" width="3.6" height="8" rx="1.4" fill="#D4DBD7"/>
      <rect x="169.2" y="132" width="3.6" height="8" rx="1.4" fill="#D4DBD7"/>

      <!-- Slim Drip Tray perfectly centered on cx = 166 (0px offset) -->
      <rect x="116" y="236" width="100" height="7" rx="3" fill="#1B211E"/>
      <rect x="128" y="236" width="76" height="2.4" rx="1.2" fill="#8A968F" fill-opacity="0.72"/>
    </g>

    <!-- 4. Dual Espresso Streams (y = 139.5 -> 229 inside glass; 0px air gap; GPU-only) -->
    <g class="dual-stream-wrap" clip-path="url(#${uid}-stream-clip)">
      <g class="dual-stream-solid">
        <rect x="160" y="139.5" width="2" height="90" rx="1" fill="#4A2411"/>
        <rect x="170" y="139.5" width="2" height="90" rx="1" fill="#4A2411"/>
        <g class="stream-flow-ticks">
          <rect x="160.3" y="140" width="1.2" height="7" rx="0.6" fill="#C88A4B" fill-opacity="0.75"/>
          <rect x="160.3" y="156" width="1.2" height="7" rx="0.6" fill="#C88A4B" fill-opacity="0.75"/>
          <rect x="160.3" y="172" width="1.2" height="7" rx="0.6" fill="#C88A4B" fill-opacity="0.75"/>
          <rect x="160.3" y="188" width="1.2" height="7" rx="0.6" fill="#C88A4B" fill-opacity="0.75"/>
          <rect x="160.3" y="204" width="1.2" height="7" rx="0.6" fill="#C88A4B" fill-opacity="0.75"/>
          <rect x="160.3" y="220" width="1.2" height="7" rx="0.6" fill="#C88A4B" fill-opacity="0.75"/>
          <rect x="170.3" y="148" width="1.2" height="7" rx="0.6" fill="#C88A4B" fill-opacity="0.75"/>
          <rect x="170.3" y="164" width="1.2" height="7" rx="0.6" fill="#C88A4B" fill-opacity="0.75"/>
          <rect x="170.3" y="180" width="1.2" height="7" rx="0.6" fill="#C88A4B" fill-opacity="0.75"/>
          <rect x="170.3" y="196" width="1.2" height="7" rx="0.6" fill="#C88A4B" fill-opacity="0.75"/>
          <rect x="170.3" y="212" width="1.2" height="7" rx="0.6" fill="#C88A4B" fill-opacity="0.75"/>
          <rect x="170.3" y="228" width="1.2" height="7" rx="0.6" fill="#C88A4B" fill-opacity="0.75"/>
        </g>
      </g>
      <!-- Indeterminate droplets reaching into coffee surface cleanly -->
      <g class="stream-drops">
        <ellipse class="drop-a" cx="161" cy="143" rx="1.7" ry="4.2" fill="#8C4F24"/>
        <ellipse class="drop-b" cx="171" cy="143" rx="1.7" ry="4.2" fill="#8C4F24"/>
      </g>
    </g>

    <!-- 5. Double-Walled Glass Back + Clipped Liquid & Crema -->
    <g class="layer-glass-back">
      <!-- Outer glass fill -->
      <path d="M 135.5 172 L 196.5 172 L 187.5 231 Q 186.2 236 179.5 236 L 152.5 236 Q 145.8 236 144.5 231 Z"
            fill="url(#${uid}-glass-body)"/>
      <!-- Inner glass subtle cavity outline -->
      <path d="M 140.5 176 L 191.5 176 L 183.5 224 Q 182.3 230 175.5 230 L 156.5 230 Q 149.7 230 148.5 224 Z"
            fill="#0D1410" fill-opacity="0.28" stroke="#FFFFFF" stroke-opacity="0.24" stroke-width="0.9"/>
    </g>

    <!-- Clipped Espresso + Dual Surface Wave + Crema -->
    <g clip-path="url(#${uid}-inner-glass)">
      <g class="liquid-rise">
        <!-- Deep espresso body (extends well past base for clean curve) -->
        <rect x="132" y="188" width="68" height="104" fill="url(#${uid}-espresso)"/>

        <!-- Back surface wave -->
        <g class="wave-back">
          <path d="M 120 189 Q 132 186 144 189 T 168 189 T 192 189 T 216 189 T 240 189 L 240 202 L 120 202 Z"
                fill="#A86A35" fill-opacity="0.55"/>
        </g>

        <!-- Front velvet crema / milk foam layer -->
        <g class="crema-layer">
          <g class="wave-front">
            <path class="crema-fill"
                  d="M 120 183 Q 132 186 144 183 T 168 183 T 192 183 T 216 183 T 240 183 L 240 198 L 120 198 Z"
                  fill="url(#${uid}-crema)"/>
          </g>
        </g>
      </g>
    </g>

    <!-- 6. Front Double-Walled Glass Rim, Reflections & White Litha Brand Mark -->
    <g class="layer-glass-front">
      <!-- Outer double-walled glass contour -->
      <path d="M 135.5 172 L 196.5 172 L 187.5 231 Q 186.2 236 179.5 236 L 152.5 236 Q 145.8 236 144.5 231 Z"
            fill="none" stroke="#FFFFFF" stroke-opacity="0.62" stroke-width="1.35"/>
      <!-- Thick glass base highlight -->
      <path d="M 149 233.2 H 183" stroke="#FFFFFF" stroke-opacity="0.48" stroke-width="2" stroke-linecap="round"/>
      <!-- Vertical specular reflections -->
      <path d="M 141.5 178 L 147.8 225" stroke="#FFFFFF" stroke-opacity="0.42" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M 190.5 178 L 184.8 224" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="1.2" stroke-linecap="round"/>
      <!-- Crisp upper glass rim -->
      <ellipse cx="166" cy="172" rx="30.5" ry="2.2" fill="#FFFFFF" fill-opacity="0.16" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="1"/>

      <!-- White Litha ESPRESSO – MADE WITH RESPECT mark (bottom sits over dark #1A0B05 -> 19.20:1) -->
      <g class="glass-brand-mark" fill="#FFFFFF" stroke="#FFFFFF">
        <!-- Organic handwritten "Litha" -->
        <path d="M 155 186 C 152 193, 151.2 199, 153.5 201 C 155.8 202.4, 158.6 199.5, 160 196.8" fill="none" stroke-width="1.85" stroke-linecap="round"/>
        <circle cx="161.2" cy="191.2" r="0.95" stroke="none"/>
        <path d="M 161.2 194.2 C 160.8 197.4, 160.8 199.8, 161.5 201" fill="none" stroke-width="1.55" stroke-linecap="round"/>
        <path d="M 165.4 189.2 L 164.2 201" fill="none" stroke-width="1.55" stroke-linecap="round"/>
        <path d="M 160.5 193.6 Q 165.8 194.8 170.8 191.8" fill="none" stroke-width="1.35" stroke-linecap="round"/>
        <path d="M 170.2 188.6 L 168.4 202.8 M 169 197.2 C 170.5 195, 172.6 195.2, 172.4 198 L 172.1 201" fill="none" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M 178.4 196.4 C 176.2 195.2, 174.4 197, 174.6 199.4 C 174.8 201.3, 177.2 201, 178.4 198.8 L 179.4 200.8" fill="none" stroke-width="1.45" stroke-linecap="round"/>
        <!-- Open frame around ESPRESSO -->
        <path d="M 150.5 203.2 H 153 M 157.5 203.2 H 166.8 M 170.5 203.2 H 181.5 V 214.2 H 150.5 Z" fill="none" stroke-width="1.05" stroke-linejoin="round"/>
        <text x="166" y="211.6" text-anchor="middle" stroke="none" font-family="system-ui, sans-serif" font-size="6.8" font-weight="800" letter-spacing="0.9">ESPRESSO</text>
        <text x="166" y="220.4" text-anchor="middle" stroke="none" font-family="system-ui, sans-serif" font-size="3.9" font-weight="700" letter-spacing="0.45" opacity="0.94">MADE WITH RESPECT</text>
      </g>
    </g>

    <!-- 7. Subtle Wispy Steam — strictly above glass rim (y=170) & below spouts (y=140) -->
    <g class="steam-group" filter="url(#${uid}-steam-soft)">
      <path class="wisp wisp-1" d="M 155 168 C 151.5 161, 158 155, 154.5 147"
            fill="none" stroke="url(#${uid}-steam-fade)" stroke-width="1.8" stroke-linecap="round"/>
      <path class="wisp wisp-2" d="M 166 167 C 169.5 159.5, 163 153, 166.5 144.5"
            fill="none" stroke="url(#${uid}-steam-fade)" stroke-width="2.1" stroke-linecap="round"/>
      <path class="wisp wisp-3" d="M 177 168 C 174 161.5, 179.5 155.5, 176.2 147.5"
            fill="none" stroke="url(#${uid}-steam-fade)" stroke-width="1.6" stroke-linecap="round"/>
    </g>
  </svg>
</div>`;
}

function buildMiniGlass(uid) {
  return `
<svg class="mini-glass-svg" viewBox="0 0 28 34" fill="none" aria-hidden="true">
  <defs>
    <clipPath id="${uid}-mini-clip">
      <path d="M 5.5 6 L 22.5 6 L 20.2 26 Q 19.7 28.5 17 28.5 L 11 28.5 Q 8.3 28.5 7.8 26 Z"/>
    </clipPath>
  </defs>
  <path d="M 3 4 L 25 4 L 22 29 Q 21.4 31.5 18.5 31.5 L 9.5 31.5 Q 6.6 31.5 6 29 Z"
        fill="rgba(147, 168, 154, 0.16)" stroke="var(--btn-border)" stroke-width="1.3"/>
  <g clip-path="url(#${uid}-mini-clip)">
    <g class="mini-liquid">
      <rect x="4" y="10" width="20" height="24" fill="#1A0B05"/>
      <rect x="4" y="7" width="20" height="4.5" fill="#C88A4B"/>
    </g>
  </g>
  <path d="M 6.2 7 L 8.2 26" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1.1" stroke-linecap="round"/>
</svg>`;
}

const defaultLabels = {
  brand: 'Litha Espresso',
  title: 'Votre espresso se prépare',
  ready: 'Votre café est prêt à être dégusté !',
  waiting: 'Parce que derrière chaque ligne de code se cache parfois une bonne tasse de café !',
  pouring: 'Extraction en cours…',
  finalizing: 'Formation de la crema…',
  served: 'Chargement terminé.',
  readyNote: 'Prêt à déguster',
  dismiss: 'Masquer l’animation',
  continue: 'Déguster',
  progress: 'Progression du chargement',
  minimize: 'En arrière-plan',
  restore: 'Afficher',
  dismissReceipt: 'Fermer',
  soundOn: 'Désactiver le son d’extraction',
  soundOff: 'Activer le son d’extraction',
};

/**
 * Procedural soft espresso extraction audio via Web Audio API (zero external audio files).
 */
function createAudioEngine() {
  let ctx = null;
  let gainNode = null;
  let noiseSource = null;
  let pumpOsc = null;
  let active = false;

  function start() {
    if (active) return;
    const AudioCtx = typeof globalThis !== 'undefined' && (globalThis.AudioContext || globalThis.webkitAudioContext);
    if (!AudioCtx) return;
    try {
      ctx = ctx || new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume();

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.032, ctx.currentTime + 0.35);
      master.connect(ctx.destination);
      gainNode = master;

      // Soft filtered white noise simulating warm espresso pour
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.value = 1150;
      bandpass.Q.value = 0.85;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 2200;

      noise.connect(bandpass);
      bandpass.connect(lowpass);
      lowpass.connect(master);
      noise.start();
      noiseSource = noise;

      // Subtle warm low hum of the espresso pump
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 98;
      oscGain.gain.value = 0.14;
      osc.connect(oscGain);
      oscGain.connect(master);
      osc.start();
      pumpOsc = osc;

      active = true;
    } catch {
      stop();
    }
  }

  function stop() {
    if (!active) return;
    active = false;
    try {
      if (ctx && gainNode) {
        const now = ctx.currentTime;
        gainNode.gain.cancelScheduledValues(now);
        gainNode.gain.setValueAtTime(Math.max(0.0001, gainNode.gain.value), now);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      }
      const n = noiseSource;
      const o = pumpOsc;
      noiseSource = null;
      pumpOsc = null;
      setTimeout(() => {
        try { n?.stop(); n?.disconnect(); } catch {}
        try { o?.stop(); o?.disconnect(); } catch {}
      }, 210);
    } catch {}
  }

  function destroy() {
    stop();
    if (ctx) {
      try { ctx.close(); } catch {}
      ctx = null;
    }
  }

  return { start, stop, destroy };
}

let instanceCounter = 0;

function resolveTheme(themeOption) {
  if (themeOption === 'dark' || themeOption === 'light') return themeOption;
  if (typeof globalThis !== 'undefined' && typeof globalThis.matchMedia === 'function') {
    return globalThis.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export function createLithaLoader(options = {}) {
  const uid = `litha-${++instanceCounter}`;
  const labels = { ...defaultLabels, ...options.labels };
  const ecoTips = Array.isArray(options.ecoTips) && options.ecoTips.length > 0
    ? options.ecoTips
    : DEFAULT_ECO_TIPS;
  const showEcoTips = options.showEcoTips !== false;
  const adaptive = options.presentation === 'adaptive';
  const closeDelay = Number.isFinite(options.closeDelay) ? Math.max(0, options.closeDelay) : 1250;
  const showDelay = Number.isFinite(options.showDelay) ? Math.max(0, options.showDelay) : 120;

  let themeSetting = options.theme ?? 'light';
  let beverage = ['espresso', 'lungo', 'cappuccino'].includes(options.beverage) ? options.beverage : 'espresso';
  let soundEnabled = options.sound === true;
  let reducedMotionOverride = options.reducedMotion === true;

  const host = document.createElement('div');
  const mount = options.mount ?? document.body;
  const root = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  if (options.nonce) style.nonce = options.nonce;
  style.textContent = styles;

  const dialog = document.createElement('dialog');
  dialog.className = 'panel';
  dialog.setAttribute('aria-labelledby', `${uid}-title`);
  dialog.innerHTML = `
    <div class="top">
      <div class="brand-lockup">
        <span class="brand-dot" aria-hidden="true"></span>
        <b class="top-brand"></b>
      </div>
      <div class="top-actions">
        <button class="icon-btn sound-btn" type="button" aria-pressed="false"></button>
        <button class="dismiss-btn" type="button"></button>
      </div>
    </div>
    ${buildIllustration(uid)}
    <div class="status">
      <div class="line">
        <h2 id="${uid}-title"></h2>
        <span class="value" aria-hidden="true"></span>
      </div>
      <div class="progress-wrap" data-unknown="false">
        <progress class="progress-native" max="100"></progress>
        <div class="progress-fill"></div>
      </div>
      <p class="label" role="status" aria-live="polite"></p>
      <div class="footer-slot">
        <div class="eco-bar" aria-live="off">
          <span class="eco-icon-slot"></span>
          <p class="eco-text"></p>
        </div>
        <div class="action-wrap">
          <p class="ready-note"></p>
          <button class="action" type="button"></button>
        </div>
      </div>
    </div>`;

  const dock = document.createElement('div');
  dock.className = 'dock';
  dock.hidden = true;
  dock.innerHTML = `
    ${buildMiniGlass(uid)}
    <div class="dock-copy">
      <span class="dock-title"></span>
      <span class="dock-label"></span>
    </div>
    <button type="button"></button>`;

  const announcement = document.createElement('span');
  announcement.className = 'announcement';
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-live', 'polite');

  root.append(style, dialog);
  if (adaptive) root.append(dock, announcement);

  if (options.accent) host.style.setProperty('--litha-accent', options.accent);
  if (options.paper) host.style.setProperty('--litha-paper', options.paper);

  const scene = root.querySelector('.scene');
  const cremaFill = root.querySelector('.crema-fill');
  const title = root.querySelector('h2');
  const progressWrap = root.querySelector('.progress-wrap');
  const progress = root.querySelector('.progress-native');
  const valueLabel = root.querySelector('.value');
  const status = root.querySelector('.label');
  const soundBtn = root.querySelector('.sound-btn');
  const dismiss = root.querySelector('.dismiss-btn');
  const ecoBar = root.querySelector('.eco-bar');
  const ecoIconSlot = root.querySelector('.eco-icon-slot');
  const ecoText = root.querySelector('.eco-text');
  const actionWrap = root.querySelector('.action-wrap');
  const readyNote = root.querySelector('.ready-note');
  const action = root.querySelector('.action');
  const dockTitle = dock.querySelector('.dock-title');
  const dockLabel = dock.querySelector('.dock-label');
  const dockButton = dock.querySelector('button');

  const audio = createAudioEngine();

  let state = 'idle';
  let percent = null;
  let opener;
  let openTimer;
  let closeTimer;
  let ecoTimer;
  let ecoIndex = 0;
  let generation = 0;
  let mediaQuery;
  let mediaListener;

  root.querySelector('.top-brand').textContent = labels.brand;
  action.textContent = labels.continue;
  readyNote.textContent = labels.readyNote;
  progress.setAttribute('aria-label', labels.progress);

  if (adaptive) {
    dismiss.textContent = labels.minimize;
  } else {
    dismiss.classList.add('is-icon');
    dismiss.textContent = '×';
    dismiss.setAttribute('aria-label', labels.dismiss);
  }

  function applyTheme() {
    const resolved = resolveTheme(themeSetting);
    host.setAttribute('data-theme', resolved);
  }

  function applyBeverage() {
    scene.dataset.beverage = beverage;
    if (cremaFill) {
      cremaFill.setAttribute('fill', beverage === 'cappuccino' ? `url(#${uid}-foam)` : `url(#${uid}-crema)`);
    }
  }

  function applyReducedMotion() {
    if (reducedMotionOverride) host.setAttribute('data-reduced-motion', 'true');
    else host.removeAttribute('data-reduced-motion');
  }

  function renderSoundButton() {
    soundBtn.setAttribute('aria-pressed', String(soundEnabled));
    soundBtn.setAttribute('aria-label', soundEnabled ? labels.soundOn : labels.soundOff);
    soundBtn.innerHTML = soundEnabled ? SOUND_ICON_ON : SOUND_ICON_OFF;
  }

  function renderEcoTip() {
    if (!showEcoTips || ecoTips.length === 0) return;
    const tip = ecoTips[ecoIndex % ecoTips.length];
    const iconKey = tip.icon && ECO_ICONS[tip.icon] ? tip.icon : 'leaf';
    ecoIconSlot.innerHTML = ECO_ICONS[iconKey];
    ecoText.textContent = tip.text;
  }

  function startEcoRotation() {
    clearInterval(ecoTimer);
    if (!showEcoTips || ecoTips.length <= 1) return;
    ecoTimer = setInterval(() => {
      ecoIndex = (ecoIndex + 1) % ecoTips.length;
      renderEcoTip();
    }, 3200);
  }

  function stopEcoRotation() {
    clearInterval(ecoTimer);
  }

  applyTheme();
  applyBeverage();
  applyReducedMotion();
  renderSoundButton();
  renderEcoTip();

  if (themeSetting === 'auto' && typeof globalThis !== 'undefined' && typeof globalThis.matchMedia === 'function') {
    mediaQuery = globalThis.matchMedia('(prefers-color-scheme: dark)');
    mediaListener = () => applyTheme();
    mediaQuery.addEventListener?.('change', mediaListener);
  }

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    renderSoundButton();
    if (soundEnabled && state === 'running') audio.start();
    else audio.stop();
  });

  dismiss.addEventListener('click', dismissDialog);
  action.addEventListener('click', hide);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dismissDialog();
  });

  dockButton.addEventListener('click', () => {
    if (state === 'ready') hide();
    else if (state === 'running') {
      dock.hidden = true;
      dialog.showModal();
      render();
    }
  });

  mount.append(host);

  function render() {
    const ready = state === 'ready';
    const unknown = percent === null;
    const heading = ready ? labels.ready : labels.title;
    const displayPercent = unknown ? '···' : `${Math.round(percent)} %`;
    const ratio = unknown ? 0.18 : percent / 100;

    if (!dock.hidden) {
      dock.dataset.state = state;
      dock.dataset.unknown = String(unknown);
      dock.style.setProperty('--p', String(ratio));
      if (dockTitle.textContent !== heading) dockTitle.textContent = heading;
      const detail = ready ? labels.served : unknown ? labels.pouring : displayPercent;
      if (dockLabel.textContent !== detail) dockLabel.textContent = detail;
      const buttonText = ready ? labels.dismissReceipt : labels.restore;
      if (dockButton.textContent !== buttonText) dockButton.textContent = buttonText;
      return;
    }

    scene.dataset.state = state;
    scene.dataset.unknown = String(unknown);
    scene.dataset.phase = !unknown && percent <= 15 ? 'grind' : 'pour';
    scene.style.setProperty('--p', String(unknown ? 0.18 : percent / 100));

    progressWrap.dataset.unknown = String(unknown);
    progressWrap.style.setProperty('--p', String(unknown ? 0 : percent / 100));

    if (title.textContent !== heading) title.textContent = heading;
    if (valueLabel.textContent !== displayPercent) valueLabel.textContent = displayPercent;

    if (unknown) progress.removeAttribute('value');
    else progress.value = percent;

    const message = ready
      ? labels.served
      : unknown || percent < 20
        ? labels.waiting
        : percent < 78
          ? labels.pouring
          : labels.finalizing;

    if (status.textContent !== message) status.textContent = message;

    // CLS = 0 toggle between Eco-Tip bar and Ready Action bar inside reserved slot
    const showAction = ready;
    actionWrap.classList.toggle('is-visible', showAction);
    action.tabIndex = showAction ? 0 : -1;
    ecoBar.classList.toggle('is-hidden', showAction || !showEcoTips);
  }

  function show(initialPercent = null) {
    if (state === 'destroyed') throw new Error('This Litha loader has been destroyed.');
    hide();
    state = 'running';
    setProgress(initialPercent);
    startEcoRotation();
    const open = () => {
      if (state !== 'running') return;
      opener = document.activeElement;
      dialog.showModal();
      render();
      if (soundEnabled) audio.start();
    };
    if (showDelay === 0) open();
    else openTimer = setTimeout(open, showDelay);
  }

  function setProgress(next) {
    if (state !== 'running') return;
    if (next !== null && !Number.isFinite(next)) {
      throw new TypeError('Progress must be a finite number or null.');
    }
    percent = next === null ? null : Math.min(adaptive ? 99 : 100, Math.max(0, next));
    render();
  }

  function complete() {
    if (state !== 'running') return;
    audio.stop();
    stopEcoRotation();
    if (!dialog.open && dock.hidden) {
      hide();
      return;
    }
    percent = 100;
    state = 'ready';
    if (adaptive) {
      closeDialog();
      dock.hidden = false;
      announcement.textContent = labels.ready;
    }
    render();
    if (options.autoClose !== false) {
      closeTimer = setTimeout(hide, closeDelay);
    }
  }

  function hide() {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    stopEcoRotation();
    audio.stop();
    generation++;
    if (state !== 'destroyed') state = 'idle';
    closeDialog();
    if (root.activeElement === dockButton && opener?.isConnected) {
      opener.focus({ preventScroll: true });
    }
    dock.hidden = true;
    announcement.textContent = '';
    opener = undefined;
  }

  function closeDialog() {
    if (!dialog.open) return;
    dialog.close();
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  }

  function dismissDialog() {
    if (!adaptive || state !== 'running') {
      hide();
      return;
    }
    closeDialog();
    dock.hidden = false;
    render();
  }

  async function track(operation, initialPercent = null) {
    show(initialPercent);
    const ticket = generation;
    try {
      const result = await (typeof operation === 'function'
        ? operation(next => {
            if (ticket === generation) setProgress(next);
          })
        : operation);
      if (ticket === generation) complete();
      return result;
    } catch (error) {
      if (ticket === generation) hide();
      throw error;
    }
  }

  function setTheme(nextTheme) {
    themeSetting = nextTheme;
    applyTheme();
  }

  function setBeverage(nextBeverage) {
    if (['espresso', 'lungo', 'cappuccino'].includes(nextBeverage)) {
      beverage = nextBeverage;
      applyBeverage();
    }
  }

  function setReducedMotion(flag) {
    reducedMotionOverride = Boolean(flag);
    applyReducedMotion();
  }

  function destroy() {
    hide();
    audio.destroy();
    if (mediaQuery && mediaListener) {
      mediaQuery.removeEventListener?.('change', mediaListener);
    }
    state = 'destroyed';
    host.remove();
  }

  return {
    show,
    setProgress,
    complete,
    hide,
    track,
    destroy,
    setTheme,
    setBeverage,
    setReducedMotion,
  };
}

/**
 * Reusable live/static artwork preview for showcases, product cards, and /defis proof hubs.
 */
export function createCoffeePreview(options = {}) {
  const uid = `litha-prev-${++instanceCounter}`;
  const preview = document.createElement('div');
  preview.setAttribute('data-litha-preview', '');
  preview.setAttribute('data-theme', resolveTheme(options.theme ?? 'light'));
  if (options.reducedMotion) preview.setAttribute('data-reduced-motion', 'true');

  const root = preview.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = styles;
  const template = document.createElement('template');
  template.innerHTML = buildIllustration(uid);
  root.append(style, template.content);

  const scene = root.querySelector('.scene');
  const cremaFill = root.querySelector('.crema-fill');

  function update({ level = 0.78, state = 'preview', beverage = 'espresso', unknown = false, theme, reducedMotion } = {}) {
    if (theme) preview.setAttribute('data-theme', resolveTheme(theme));
    if (typeof reducedMotion === 'boolean') {
      if (reducedMotion) preview.setAttribute('data-reduced-motion', 'true');
      else preview.removeAttribute('data-reduced-motion');
    }
    const clamped = Math.min(1, Math.max(0, Number.isFinite(level) ? level : 0.78));
    scene.dataset.state = state;
    scene.dataset.unknown = String(Boolean(unknown));
    scene.dataset.beverage = ['espresso', 'lungo', 'cappuccino'].includes(beverage) ? beverage : 'espresso';
    scene.dataset.phase = !unknown && clamped <= 0.15 ? 'grind' : 'pour';
    scene.style.setProperty('--p', String(clamped));
    if (cremaFill) {
      cremaFill.setAttribute('fill', scene.dataset.beverage === 'cappuccino' ? `url(#${uid}-foam)` : `url(#${uid}-crema)`);
    }
  }

  update(options);
  preview.update = update;
  return preview;
}

/**
 * Framework-agnostic Web Component: <litha-coffee-loader>
 */
const BaseHTMLElement = typeof HTMLElement !== 'undefined' ? HTMLElement : class {};

export class LithaCoffeeLoaderElement extends BaseHTMLElement {
  static get observedAttributes() {
    return ['open', 'progress', 'theme', 'beverage', 'presentation', 'show-eco-tips', 'sound', 'auto-close', 'show-delay', 'close-delay'];
  }

  constructor() {
    super();
    this._loader = null;
  }

  connectedCallback() {
    this._init();
    this._sync();
  }

  disconnectedCallback() {
    this._loader?.destroy();
    this._loader = null;
  }

  attributeChangedCallback(name) {
    if (!this._loader) return;
    if (['presentation', 'show-eco-tips', 'auto-close', 'show-delay', 'close-delay'].includes(name)) {
      this._loader.destroy();
      this._init();
    }
    this._sync();
  }

  _init() {
    const showDelayAttr = Number(this.getAttribute('show-delay'));
    const closeDelayAttr = Number(this.getAttribute('close-delay'));
    this._loader = createLithaLoader({
      theme: this.getAttribute('theme') || 'light',
      beverage: this.getAttribute('beverage') || 'espresso',
      presentation: this.getAttribute('presentation') === 'adaptive' ? 'adaptive' : 'modal',
      showEcoTips: this.getAttribute('show-eco-tips') !== 'false',
      sound: this.hasAttribute('sound') && this.getAttribute('sound') !== 'false',
      autoClose: this.getAttribute('auto-close') !== 'false',
      showDelay: Number.isFinite(showDelayAttr) && this.hasAttribute('show-delay') ? showDelayAttr : 0,
      closeDelay: Number.isFinite(closeDelayAttr) && this.hasAttribute('close-delay') ? closeDelayAttr : 1250,
    });
  }

  _sync() {
    if (!this._loader) return;
    this._loader.setTheme(this.getAttribute('theme') || 'light');
    this._loader.setBeverage(this.getAttribute('beverage') || 'espresso');

    const isOpen = this.hasAttribute('open');
    const rawProgress = this.getAttribute('progress');
    const numericProgress = rawProgress === null || rawProgress === '' ? null : Number(rawProgress);

    if (isOpen) {
      if (numericProgress !== null && numericProgress >= 100) {
        this._loader.show(100);
        this._loader.complete();
        this.dispatchEvent(new CustomEvent('litha-ready', { bubbles: true }));
      } else {
        this._loader.show(Number.isFinite(numericProgress) ? numericProgress : null);
        this.dispatchEvent(new CustomEvent('litha-open', { bubbles: true }));
        this.dispatchEvent(new CustomEvent('litha-progress', { detail: { progress: numericProgress }, bubbles: true }));
      }
    } else {
      this._loader.hide();
      this.dispatchEvent(new CustomEvent('litha-close', { bubbles: true }));
    }
  }

  track(operation, initialPercent = null) {
    if (!this._loader) this._init();
    return this._loader.track(operation, initialPercent);
  }
}

export function defineLithaLoader(tagName = 'litha-coffee-loader') {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, LithaCoffeeLoaderElement);
  }
}

defineLithaLoader();
