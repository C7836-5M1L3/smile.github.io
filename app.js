/* ==========================================================================
   COSMIC EXECUTIVE FOUNDER THEME — EMIL BENZ MATHEW (v75)
   Theme 1: Cosmic Cyan (Default — Untouched)
   Theme 2: Royal Solaris Gold & Deep Velvet (Moon Toggle)
   ========================================================================== */
@property --orbit-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

:root {
  --bg-page: #03050c;
  --bg-surface: rgba(11, 17, 32, 0.58);
  --bg-elevated: rgba(255, 255, 255, 0.055);
  --bg-elevated-hover: rgba(56, 189, 248, 0.14);

  --border-subtle: rgba(255, 255, 255, 0.14);
  --border-strong: rgba(56, 189, 248, 0.62);

  --text-primary: #ffffff;
  --text-secondary: #cbd5e1;
  --accent-primary: #38bdf8;
  --accent-ice: #e0f2fe;
  --accent-secondary: #818cf8;
  --verified-blue: #1d9bf0;

  --theme-beam: linear-gradient(
    90deg,
    transparent 0%,
    #38bdf8 22%,
    #ffffff 50%,
    #818cf8 78%,
    transparent 100%
  );

  --shadow-card: 0 34px 95px -18px rgba(0, 0, 0, 0.9),
    0 0 55px rgba(56, 189, 248, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    0 0 0 1px var(--border-subtle);

  --font-display: "Outfit", "Space Grotesk", system-ui, -apple-system, sans-serif;
  --font-grotesk: "Space Grotesk", system-ui, -apple-system, sans-serif;
  --font-creative: "Syne", "Outfit", system-ui, sans-serif;
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
}

/* ==========================================================================
   THEME 2: ROYAL SOLARIS GOLD & DEEP VELVET (MOON ICON TOGGLE)
   ========================================================================== */
body.solaris-theme {
  --bg-page: #0b0704;
  --bg-surface: rgba(24, 16, 10, 0.68);
  --bg-elevated: rgba(251, 191, 36, 0.065);
  --bg-elevated-hover: rgba(245, 158, 11, 0.16);

  --border-subtle: rgba(251, 191, 36, 0.2);
  --border-strong: rgba(251, 191, 36, 0.72);

  --text-primary: #fffbeb;
  --text-secondary: #e7d7c1;
  --accent-primary: #fbbf24;
  --accent-ice: #fef3c7;
  --accent-secondary: #fb7185;
  --verified-blue: #f59e0b;

  --theme-beam: linear-gradient(
    90deg,
    transparent 0%,
    #f59e0b 22%,
    #fef3c7 50%,
    #fb7185 78%,
    transparent 100%
  );

  --shadow-card: 0 36px 96px -18px rgba(0, 0, 0, 0.92),
    0 0 60px rgba(245, 158, 11, 0.16),
    inset 0 1px 0 rgba(254, 243, 199, 0.22),
    0 0 0 1px var(--border-subtle);
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html,
body {
  min-height: 100%;
  min-height: 100dvh;
}

body {
  position: relative;
  font-family: var(--font-sans);
  background-color: var(--bg-page);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.35rem;
  transition: background-color 0.6s ease, color 0.5s ease;
  overflow-x: hidden;
}

/* Theme Switch Smooth Morph Wave */
.theme-morph-wave {
  position: fixed;
  top: 24px;
  right: 24px;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9998;
  opacity: 0;
  transform: scale(0.2);
  background: radial-gradient(
    circle,
    rgba(251, 191, 36, 0.55) 0%,
    rgba(251, 113, 133, 0.32) 45%,
    transparent 74%
  );
}

.theme-morph-wave.to-cosmic {
  background: radial-gradient(
    circle,
    rgba(56, 189, 248, 0.55) 0%,
    rgba(129, 140, 248, 0.32) 45%,
    transparent 74%
  );
}

.theme-morph-wave.is-morphing {
  animation: themeMorphRipple 0.78s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

#live-bg {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  transition: opacity 0.5s ease;
}

body.no-cosmic-comets #live-bg,
body.whoami-clean-outer #live-bg {
  opacity: 0;
}

.space-nebula {
  position: fixed;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
  opacity: 0.6;
  transition: opacity 0.5s ease, background 0.6s ease;
}

/* Remove Outer Orbital/Nebula Background Strictly on Who am I? (Inner Galaxy Only) */
body.whoami-clean-outer .space-nebula {
  opacity: 0;
}

.space-nebula--one {
  width: 460px;
  height: 460px;
  top: -14%;
  left: -12%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.4), transparent 70%);
  animation: orbFloatOne 14s ease-in-out infinite alternate;
}

.space-nebula--two {
  width: 500px;
  height: 500px;
  bottom: -16%;
  right: -12%;
  background: radial-gradient(circle, rgba(129, 140, 248, 0.38), transparent 70%);
  animation: orbFloatTwo 17s ease-in-out infinite alternate;
}

.space-nebula--three {
  width: 360px;
  height: 360px;
  top: 38%;
  left: 50%;
  margin-left: -180px;
  background: radial-gradient(circle, rgba(14, 165, 233, 0.22), transparent 70%);
  animation: orbPulseCenter 11s ease-in-out infinite alternate;
}

body.solaris-theme .space-nebula--one {
  background: radial-gradient(circle, rgba(245, 158, 11, 0.42), transparent 70%);
}

body.solaris-theme .space-nebula--two {
  background: radial-gradient(circle, rgba(251, 113, 133, 0.34), transparent 70%);
}

body.solaris-theme .space-nebula--three {
  background: radial-gradient(circle, rgba(251, 191, 36, 0.24), transparent 70%);
}

/* ==========================================================================
   OVERLAY 1: UNIQUE 3D GLASS-SHUTTER & KINETIC DEPTH ("To know more?")
   ========================================================================== */
.shutter-transition-stage {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  pointer-events: none;
  z-index: 9999;
  opacity: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  perspective: 1200px;
}

.shutter-blade {
  position: absolute;
  top: -10%;
  bottom: -10%;
  width: 26%;
  background: linear-gradient(
    180deg,
    rgba(6, 11, 24, 0.94) 0%,
    rgba(13, 24, 46, 0.92) 50%,
    rgba(6, 11, 24, 0.95) 100%
  );
  backdrop-filter: blur(18px) saturate(150%);
  -webkit-backdrop-filter: blur(18px) saturate(150%);
  border-left: 1px solid rgba(56, 189, 248, 0.36);
  border-right: 1px solid rgba(129, 140, 248, 0.32);
  box-shadow: inset 0 0 36px rgba(56, 189, 248, 0.14);
  transform-origin: center center;
  transform: rotateY(92deg) translateZ(-120px);
  opacity: 0;
}

body.solaris-theme .shutter-blade {
  background: linear-gradient(
    180deg,
    rgba(16, 10, 5, 0.95) 0%,
    rgba(32, 20, 10, 0.93) 50%,
    rgba(16, 10, 5, 0.96) 100%
  );
  border-left-color: rgba(251, 191, 36, 0.42);
  border-right-color: rgba(251, 113, 133, 0.34);
  box-shadow: inset 0 0 36px rgba(245, 158, 11, 0.16);
}

.shutter-blade--1 { left: -1%; }
.shutter-blade--2 { left: 24.5%; }
.shutter-blade--3 { left: 50%; }
.shutter-blade--4 { left: 75.5%; }

.shutter-prism-line {
  position: absolute;
  width: 165%;
  height: 2px;
  background: var(--theme-beam);
  box-shadow: 0 0 24px rgba(56, 189, 248, 0.85);
  opacity: 0;
}

body.solaris-theme .shutter-prism-line {
  box-shadow: 0 0 24px rgba(251, 191, 36, 0.85);
}

.shutter-prism-line--a { transform: rotate(-14deg) scaleX(0); }
.shutter-prism-line--b { transform: rotate(14deg) scaleX(0); }

.shutter-depth-badge {
  position: relative;
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: #ffffff;
  background: rgba(6, 11, 24, 0.92);
  border: 1px solid var(--border-strong);
  box-shadow: 0 0 38px rgba(56, 189, 248, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.24);
  padding: 0.52rem 1.25rem;
  border-radius: 999px;
  opacity: 0;
  transform: scale(0.76) translateZ(40px);
}

body.solaris-theme .shutter-depth-badge {
  background: rgba(20, 12, 6, 0.94);
  box-shadow: 0 0 38px rgba(245, 158, 11, 0.5);
}

.shutter-badge-spark {
  color: var(--accent-ice);
  text-shadow: 0 0 12px var(--accent-primary);
}

.shutter-transition-stage.is-shuttering {
  animation: shutterStageFade 1.25s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.shutter-transition-stage.is-shuttering .shutter-blade--1 {
  animation: shutterBladeSweep 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0s forwards;
}
.shutter-transition-stage.is-shuttering .shutter-blade--2 {
  animation: shutterBladeSweep 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.05s forwards;
}
.shutter-transition-stage.is-shuttering .shutter-blade--3 {
  animation: shutterBladeSweep 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards;
}
.shutter-transition-stage.is-shuttering .shutter-blade--4 {
  animation: shutterBladeSweep 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards;
}
.shutter-transition-stage.is-shuttering .shutter-prism-line--a {
  animation: shutterPrismA 1.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.shutter-transition-stage.is-shuttering .shutter-prism-line--b {
  animation: shutterPrismB 1.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.shutter-transition-stage.is-shuttering .shutter-depth-badge {
  animation: shutterBadgePop 1.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

#main.is-card-shuttering {
  animation: kineticCardDepth 1.25s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

/* ==========================================================================
   OVERLAY 2: INSPIRING HORIZON BLOOM ("Who am I?")
   ========================================================================== */
.whoami-unveil-stage {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  pointer-events: none;
  z-index: 9999;
  opacity: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.whoami-veil-backdrop {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(14, 28, 56, 0.94) 0%,
    rgba(4, 7, 16, 0.97) 74%
  );
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

body.solaris-theme .whoami-veil-backdrop {
  background: radial-gradient(
    circle at 50% 50%,
    rgba(36, 22, 10, 0.94) 0%,
    rgba(10, 6, 3, 0.97) 74%
  );
}

.whoami-bloom-glow {
  position: absolute;
  width: 440px;
  height: 210px;
  border-radius: 50%;
  background: radial-gradient(
    ellipse at center,
    rgba(255, 255, 255, 0.34) 0%,
    rgba(56, 189, 248, 0.28) 36%,
    rgba(129, 140, 248, 0.2) 64%,
    transparent 82%
  );
  filter: blur(28px);
  transform: scale(0.35);
  opacity: 0;
}

body.solaris-theme .whoami-bloom-glow {
  background: radial-gradient(
    ellipse at center,
    rgba(254, 243, 199, 0.38) 0%,
    rgba(245, 158, 11, 0.32) 38%,
    rgba(251, 113, 133, 0.22) 66%,
    transparent 82%
  );
}

.whoami-horizon-beam {
  position: absolute;
  width: 100%;
  height: 3px;
  background: var(--theme-beam);
  box-shadow: 0 0 28px var(--accent-primary),
    0 0 54px rgba(129, 140, 248, 0.55);
  transform: scaleX(0);
  opacity: 0;
}

.whoami-dust-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.whoami-dust-star {
  position: absolute;
  left: var(--x, 50%);
  top: 52%;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 14px var(--accent-primary), 0 0 24px var(--accent-secondary);
  opacity: 0;
}

.whoami-unveil-label {
  position: relative;
  z-index: 3;
  font-family: var(--font-mono);
  font-size: 0.77rem;
  font-weight: 700;
  letter-spacing: 0.24em;
  color: #ffffff;
  background: rgba(7, 13, 27, 0.92);
  border: 1px solid var(--border-strong);
  box-shadow: 0 0 34px rgba(56, 189, 248, 0.38),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  padding: 0.5rem 1.25rem;
  border-radius: 999px;
  opacity: 0;
  transform: translateY(10px) scale(0.88);
}

body.solaris-theme .whoami-unveil-label {
  background: rgba(22, 14, 7, 0.94);
  box-shadow: 0 0 34px rgba(245, 158, 11, 0.45);
}

.whoami-unveil-stage.is-unveiling {
  animation: whoamiBloomStage 1.25s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.whoami-unveil-stage.is-unveiling .whoami-bloom-glow {
  animation: whoamiBloomExpand 1.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.whoami-unveil-stage.is-unveiling .whoami-horizon-beam {
  animation: whoamiBeamSpread 1.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.whoami-unveil-stage.is-unveiling .whoami-dust-star {
  animation: whoamiDustRise 1.15s cubic-bezier(0.16, 1, 0.3, 1) var(--d, 0s) forwards;
}
.whoami-unveil-stage.is-unveiling .whoami-unveil-label {
  animation: whoamiLabelBloom 1.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* ==========================================================================
   OVERLAY 3 & 4: FLIGHT & SPOTLIGHT CELEBRATION OVERLAYS
   ========================================================================== */
.flight-transition-stage {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  pointer-events: none;
  z-index: 9999;
  opacity: 0;
  overflow: hidden;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(56, 189, 248, 0.22),
    rgba(3, 5, 12, 0.92) 75%
  );
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

body.solaris-theme .flight-transition-stage {
  background: radial-gradient(
    circle at 50% 50%,
    rgba(245, 158, 11, 0.24),
    rgba(10, 6, 3, 0.93) 75%
  );
}

.flight-route-arc {
  position: absolute;
  top: 52%;
  left: 6%;
  right: 6%;
  height: 2px;
  border-top: 2px dashed var(--accent-primary);
  transform: translateY(-50%) rotate(-14deg) scaleX(0);
  transform-origin: left center;
  opacity: 0;
}

.mini-flight-craft {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  transform: translate(-170%, 60%) scale(0.35) rotate(-18deg);
  opacity: 0;
}

.flight-plane-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mini-flight-craft svg {
  filter: drop-shadow(0 0 24px var(--accent-primary))
    drop-shadow(0 0 42px var(--accent-secondary));
}

.flight-smoke-trail {
  position: absolute;
  right: 92%;
  top: 58%;
  width: 130px;
  height: 4px;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--accent-secondary),
    var(--accent-primary),
    #ffffff
  );
  transform: rotate(22deg);
}

.flight-dest-tag {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #ffffff;
  background: rgba(11, 17, 32, 0.92);
  border: 1px solid var(--border-strong);
  box-shadow: 0 0 26px rgba(56, 189, 248, 0.5);
  padding: 0.32rem 0.88rem;
  border-radius: 999px;
  white-space: nowrap;
}

body.solaris-theme .flight-dest-tag {
  background: rgba(24, 15, 7, 0.94);
  box-shadow: 0 0 26px rgba(245, 158, 11, 0.5);
}

.flight-transition-stage.is-flying {
  animation: genzFlightBackdrop 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.flight-transition-stage.is-flying .flight-route-arc {
  animation: genzFlightArcDraw 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.flight-transition-stage.is-flying .mini-flight-craft {
  animation: genzFlightTakeoffGlide 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.spotlight-celeb-stage {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  pointer-events: none;
  z-index: 9999;
  opacity: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(
    circle at 50% 35%,
    rgba(56, 189, 248, 0.28),
    rgba(3, 5, 12, 0.9) 76%
  );
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

body.solaris-theme .spotlight-celeb-stage {
  background: radial-gradient(
    circle at 50% 35%,
    rgba(245, 158, 11, 0.3),
    rgba(10, 6, 3, 0.92) 76%
  );
}

.spotlight-cone {
  position: absolute;
  top: -15%;
  width: 260px;
  height: 115%;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.42) 0%,
    rgba(56, 189, 248, 0.24) 48%,
    rgba(129, 140, 248, 0.04) 100%
  );
  clip-path: polygon(36% 0%, 64% 0%, 96% 100%, 4% 100%);
  transform: scaleY(0.2);
  transform-origin: top center;
}

body.solaris-theme .spotlight-cone {
  background: linear-gradient(
    180deg,
    rgba(254, 243, 199, 0.48) 0%,
    rgba(245, 158, 11, 0.26) 48%,
    rgba(251, 113, 133, 0.05) 100%
  );
}

.spotlight-ring {
  position: absolute;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  border: 2px solid var(--accent-primary);
  box-shadow: 0 0 38px var(--accent-primary),
    inset 0 0 28px var(--accent-secondary);
  transform: scale(0.35);
  opacity: 0;
}

.spotlight-burst-label {
  position: relative;
  z-index: 2;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: #ffffff;
  background: rgba(11, 17, 32, 0.9);
  border: 1px solid var(--border-strong);
  box-shadow: 0 0 30px rgba(56, 189, 248, 0.65);
  padding: 0.45rem 1.05rem;
  border-radius: 999px;
  transform: scale(0.7);
}

body.solaris-theme .spotlight-burst-label {
  background: rgba(24, 15, 7, 0.94);
  box-shadow: 0 0 30px rgba(245, 158, 11, 0.65);
}

.spotlight-celeb-stage.is-celebrating {
  animation: spotlightStageFade 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.spotlight-celeb-stage.is-celebrating .spotlight-cone {
  animation: spotlightConeDrop 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.spotlight-celeb-stage.is-celebrating .spotlight-ring {
  animation: spotlightRingExpand 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.spotlight-celeb-stage.is-celebrating .spotlight-burst-label {
  animation: spotlightLabelPop 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* ==========================================================================
   STYLISH 3-LINE MENU THEME (AURORA GLASS EXECUTIVE DRAWER)
   ========================================================================== */
.nav-drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 900;
  background: rgba(3, 5, 14, 0.72);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition: opacity 0.35s ease;
}

.nav-drawer-backdrop[hidden] { display: none; }

.nav-drawer {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  bottom: 0.75rem;
  width: 286px;
  max-width: calc(100vw - 1.5rem);
  z-index: 950;
  border-radius: 24px;
  background: linear-gradient(
    160deg,
    rgba(12, 18, 36, 0.94) 0%,
    rgba(8, 12, 26, 0.96) 60%,
    rgba(16, 22, 44, 0.95) 100%
  );
  backdrop-filter: blur(30px) saturate(160%);
  -webkit-backdrop-filter: blur(30px) saturate(160%);
  border: 1px solid rgba(56, 189, 248, 0.34);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.8),
    inset 0 1px 0 rgba(255, 255, 255, 0.16);
  padding: 1.35rem 1.1rem 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  overflow: hidden;
  transform: translateX(-115%);
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

body.solaris-theme .nav-drawer {
  background: linear-gradient(
    160deg,
    rgba(26, 17, 10, 0.96) 0%,
    rgba(16, 10, 5, 0.97) 60%,
    rgba(30, 18, 12, 0.96) 100%
  );
  border-color: rgba(251, 191, 36, 0.38);
}

.nav-drawer.is-open { transform: translateX(0); }

.nav-drawer-aurora {
  position: absolute;
  top: -70px;
  right: -70px;
  width: 210px;
  height: 210px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(56, 189, 248, 0.26) 0%,
    rgba(129, 140, 248, 0.18) 48%,
    transparent 72%
  );
  filter: blur(22px);
  pointer-events: none;
}

body.solaris-theme .nav-drawer-aurora {
  background: radial-gradient(
    circle,
    rgba(245, 158, 11, 0.32) 0%,
    rgba(251, 113, 133, 0.2) 48%,
    transparent 72%
  );
}

.nav-drawer-header {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.95rem;
  border-bottom: 1px solid var(--border-subtle);
}

.nav-drawer-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.menu-brand-orb {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ffffff, var(--accent-primary));
  box-shadow: 0 0 14px var(--accent-primary);
}

.nav-drawer-close {
  width: 34px;
  height: 34px;
  border-radius: 11px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
  transition: all 0.25s ease;
}

.nav-drawer-close:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  transform: rotate(90deg);
}

.nav-drawer-links {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

.nav-drawer-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.82rem 0.92rem;
  border-radius: 15px;
  border: 1px solid transparent;
  background: rgba(255, 255, 255, 0.02);
  color: var(--text-secondary);
  font-family: var(--font-sans);
  font-size: 0.92rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  opacity: 0;
  transform: translateX(-14px);
  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease,
    box-shadow 0.25s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.35s ease;
}

.nav-drawer.is-open .nav-drawer-item {
  opacity: 1;
  transform: translateX(0);
  transition-delay: calc(0.06s + var(--m, 0) * 0.055s);
}

.nav-icon {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  flex-shrink: 0;
  transition: all 0.25s ease;
}

.nav-label { flex: 1; }

.nav-chevron {
  font-size: 1.1rem;
  opacity: 0.45;
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.nav-drawer-item:hover {
  background: var(--bg-elevated-hover);
  color: var(--text-primary);
  border-color: var(--border-subtle);
}

.nav-drawer-item:hover .nav-icon {
  color: var(--accent-primary);
  border-color: var(--border-strong);
}

.nav-drawer-item:hover .nav-chevron {
  transform: translateX(3px);
  opacity: 0.9;
}

.nav-drawer-item.active {
  background: linear-gradient(
    135deg,
    rgba(56, 189, 248, 0.2),
    rgba(129, 140, 248, 0.14)
  );
  color: var(--text-primary);
  border-color: var(--border-strong);
  box-shadow: 0 10px 24px -10px rgba(56, 189, 248, 0.48);
}

body.solaris-theme .nav-drawer-item.active {
  background: linear-gradient(
    135deg,
    rgba(245, 158, 11, 0.24),
    rgba(251, 113, 133, 0.16)
  );
  box-shadow: 0 10px 24px -10px rgba(245, 158, 11, 0.48);
}

.nav-drawer-item.active .nav-icon {
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-color: transparent;
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(56, 189, 248, 0.45);
}

body.solaris-theme .nav-drawer-item.active .nav-icon {
  color: #160c04;
  box-shadow: 0 4px 14px rgba(245, 158, 11, 0.5);
}

.nav-drawer-item.active .nav-chevron {
  opacity: 1;
  color: var(--accent-primary);
}

.nav-drawer-footer {
  position: relative;
  z-index: 2;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border-subtle);
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-secondary);
  opacity: 0.85;
}

/* ==========================================================================
   FROSTED GLASS CARD SHELL, INSIDE-CARD BACK TRANSITION & TOP BAR
   ========================================================================== */
#main {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 760px;
}

.glass-card {
  --tilt-x: 0deg;
  --tilt-y: 0deg;
  --spec-x: 50%;
  --spec-y: 18%;
  position: relative;
  background: var(--bg-surface);
  backdrop-filter: blur(26px) saturate(145%);
  -webkit-backdrop-filter: blur(26px) saturate(145%);
  border-radius: 26px;
  box-shadow: var(--shadow-card);
  overflow: hidden;
  transition: background 0.55s ease, box-shadow 0.55s ease;
}

@media (min-width: 681px) {
  .glass-card {
    transform: perspective(1400px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y));
  }
}

.glass-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  z-index: 4;
  background: var(--theme-beam);
}

.card-specular {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 2;
  background: radial-gradient(
    520px circle at var(--spec-x) var(--spec-y),
    rgba(56, 189, 248, 0.11),
    transparent 65%
  );
}

body.solaris-theme .card-specular {
  background: radial-gradient(
    520px circle at var(--spec-x) var(--spec-y),
    rgba(251, 191, 36, 0.13),
    transparent 65%
  );
}

.portal-sweep {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 6;
  background: linear-gradient(
    115deg,
    transparent 18%,
    rgba(56, 189, 248, 0.16) 44%,
    rgba(255, 255, 255, 0.34) 50%,
    rgba(129, 140, 248, 0.16) 56%,
    transparent 82%
  );
  transform: translateX(-130%);
  opacity: 0;
}

body.solaris-theme .portal-sweep {
  background: linear-gradient(
    115deg,
    transparent 18%,
    rgba(245, 158, 11, 0.2) 44%,
    rgba(254, 243, 199, 0.38) 50%,
    rgba(251, 113, 133, 0.18) 56%,
    transparent 82%
  );
}

.portal-sweep.is-sweeping-forward {
  animation: portalCurtainForward 0.82s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.portal-sweep.is-sweeping-backward {
  animation: portalCurtainBackward 0.82s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

/* Inside-Card-Only Classic Back Transition (Zero Dark Screen / Zero Outer FX) */
.card-back-veil {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 8;
  overflow: hidden;
  opacity: 0;
}

.card-back-ribbon {
  position: absolute;
  inset: -12% 0;
  width: 68%;
  left: 112%;
  background: linear-gradient(
    260deg,
    transparent 0%,
    rgba(129, 140, 248, 0.14) 24%,
    rgba(56, 189, 248, 0.32) 56%,
    rgba(224, 242, 254, 0.44) 84%,
    transparent 100%
  );
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  transform: skewX(-12deg);
}

body.solaris-theme .card-back-ribbon {
  background: linear-gradient(
    260deg,
    transparent 0%,
    rgba(251, 113, 133, 0.16) 24%,
    rgba(245, 158, 11, 0.32) 56%,
    rgba(254, 243, 199, 0.44) 84%,
    transparent 100%
  );
}

.card-back-edge {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 3px;
  left: 108%;
  background: linear-gradient(
    180deg,
    transparent 0%,
    var(--accent-primary) 22%,
    #ffffff 50%,
    var(--accent-secondary) 78%,
    transparent 100%
  );
  box-shadow: 0 0 22px var(--accent-primary),
    0 0 42px var(--accent-secondary);
}

.card-back-veil.is-back-rewinding {
  animation: cardBackVeilLife 0.68s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.card-back-veil.is-back-rewinding .card-back-ribbon {
  animation: cardBackRibbonSweep 0.68s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.card-back-veil.is-back-rewinding .card-back-edge {
  animation: cardBackEdgeSweep 0.68s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.glass-card.is-card-rewinding {
  animation: cardSoftRewindSettle 0.68s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

/* Top Bar */
.top-header {
  position: relative;
  z-index: 5;
  padding: 0.92rem 1.35rem;
  border-bottom: 1px solid var(--border-subtle);
}

.top-header nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
}

.header-left-group {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.hamburger-btn {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 4px;
  padding: 0 9px;
  cursor: pointer;
  transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.ham-line {
  display: block;
  height: 2px;
  border-radius: 999px;
  background: var(--text-primary);
  transition: width 0.28s ease, background 0.28s ease;
}

.ham-line--1 { width: 18px; }
.ham-line--2 { width: 13px; background: var(--accent-primary); }
.ham-line--3 { width: 16px; }

.hamburger-btn:hover {
  border-color: var(--accent-primary);
  box-shadow: 0 0 18px rgba(56, 189, 248, 0.28);
  transform: translateY(-1px);
}

body.solaris-theme .hamburger-btn:hover {
  box-shadow: 0 0 18px rgba(245, 158, 11, 0.35);
}

.hamburger-btn:hover .ham-line {
  width: 18px;
  background: var(--accent-primary);
}

.smart-back-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.78rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.smart-back-btn[hidden] { display: none; }
.smart-back-btn svg { transition: transform 0.25s ease; }

.smart-back-btn:hover {
  border-color: var(--accent-primary);
  background: var(--bg-elevated-hover);
}

.smart-back-btn:hover svg { transform: translateX(-2.5px); }

.active-page-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.36rem 0.92rem;
  border-radius: 999px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  color: var(--text-primary);
}

.active-page-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-primary);
  filter: drop-shadow(0 0 6px var(--accent-primary));
}

.active-page-icon svg { display: block; }

.theme-toggle {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.25s ease,
    color 0.25s ease,
    box-shadow 0.25s ease;
}

.theme-toggle:hover {
  border-color: var(--border-strong);
  color: var(--accent-primary);
  transform: rotate(22deg) scale(1.06);
  box-shadow: 0 0 18px rgba(56, 189, 248, 0.28);
}

body.solaris-theme .theme-toggle {
  color: #fbbf24;
  border-color: rgba(251, 191, 36, 0.45);
  box-shadow: 0 0 16px rgba(245, 158, 11, 0.26);
}

/* ==========================================================================
   LIGHT COPYRIGHT FOOTER ACROSS ALL PAGES
   ========================================================================== */
.site-copyright-footer {
  position: relative;
  z-index: 4;
  width: 100%;
  padding: 0.85rem 1.25rem 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.67rem;
  font-weight: 400;
  letter-spacing: 0.1em;
  color: var(--text-secondary);
  opacity: 0.46;
  user-select: none;
}

/* ==========================================================================
   UNIFORM CLASSIC CONTENT REVEAL (NO SCROLL FX ON OTHER PAGES)
   ========================================================================== */
#tabs {
  position: relative;
  z-index: 3;
}

.view-panel {
  display: none;
  padding: 2.35rem 1.8rem 2.15rem;
  text-align: center;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.view-panel.active {
  display: flex;
  animation: feelablePageEnter 0.62s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.view-panel.active.enter-from-shutter {
  animation: shutterArrivalEnter 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.view-panel.active.enter-from-whoami {
  animation: whoamiArrivalEnter 0.85s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.view-panel.active.enter-from-back {
  animation: backReturnClassicEnter 0.62s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.view-panel.active .reveal-item {
  animation: classicContentReveal 0.72s cubic-bezier(0.16, 1, 0.3, 1)
    calc(0.05s + var(--ri, 0) * 0.075s) both;
}

/* ==========================================================================
   GPU-SAFE ORBITING BORDER LIGHT BUTTONS (ZERO MOBILE TEXT-HIDING BUG)
   Used identically on "Who am I?" & "Explore"
   ========================================================================== */
.orbit-light-btn {
  --orbit-angle: 0deg;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.52rem;
  padding: 0.74rem 1.38rem;
  border-radius: 14px;
  border: 1.8px solid transparent;
  background:
    linear-gradient(135deg, #0b1428 0%, #111f3d 100%) padding-box,
    conic-gradient(
      from var(--orbit-angle),
      rgba(56, 189, 248, 0.16) 0deg,
      rgba(56, 189, 248, 0.18) 215deg,
      rgba(129, 140, 248, 0.78) 270deg,
      #38bdf8 318deg,
      #ffffff 344deg,
      rgba(56, 189, 248, 0.45) 356deg,
      rgba(56, 189, 248, 0.16) 360deg
    ) border-box;
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.84rem;
  font-weight: 700;
  letter-spacing: 0.025em;
  white-space: nowrap;
  cursor: pointer;
  flex-shrink: 0;
  box-shadow: 0 10px 26px -10px rgba(56, 189, 248, 0.45),
    0 0 16px -6px rgba(129, 140, 248, 0.32),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
  animation: orbitBorderRotate 3.6s linear infinite;
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.26s ease;
}

.orbit-light-btn--alt {
  background:
    linear-gradient(135deg, #0b1428 0%, #111f3d 100%) padding-box,
    conic-gradient(
      from var(--orbit-angle),
      rgba(129, 140, 248, 0.16) 0deg,
      rgba(129, 140, 248, 0.18) 215deg,
      rgba(56, 189, 248, 0.82) 270deg,
      #818cf8 318deg,
      #ffffff 344deg,
      rgba(129, 140, 248, 0.45) 356deg,
      rgba(129, 140, 248, 0.16) 360deg
    ) border-box;
  animation-delay: -1.8s;
}

body.solaris-theme .orbit-light-btn {
  background:
    linear-gradient(135deg, #1b1108 0%, #2a1a0c 100%) padding-box,
    conic-gradient(
      from var(--orbit-angle),
      rgba(251, 191, 36, 0.18) 0deg,
      rgba(251, 191, 36, 0.2) 215deg,
      rgba(251, 113, 133, 0.82) 270deg,
      #f59e0b 318deg,
      #fef3c7 344deg,
      rgba(251, 191, 36, 0.48) 356deg,
      rgba(251, 191, 36, 0.18) 360deg
    ) border-box;
  box-shadow: 0 10px 26px -10px rgba(245, 158, 11, 0.48),
    0 0 16px -6px rgba(251, 113, 133, 0.34),
    inset 0 1px 0 rgba(254, 243, 199, 0.16);
}

.orbit-btn-label { color: var(--text-primary); }

.orbit-btn-arrow {
  color: var(--accent-primary);
  transition: transform 0.25s ease, color 0.25s ease;
}

.orbit-light-btn:hover {
  transform: translateY(-2.5px);
  box-shadow: 0 14px 34px -8px rgba(56, 189, 248, 0.65),
    0 0 24px -4px rgba(129, 140, 248, 0.45);
}

body.solaris-theme .orbit-light-btn:hover {
  box-shadow: 0 14px 34px -8px rgba(245, 158, 11, 0.68),
    0 0 24px -4px rgba(251, 113, 133, 0.45);
}

.orbit-light-btn:hover .orbit-btn-arrow {
  transform: translateX(4px);
  color: #ffffff;
}

/* ==========================================================================
   VIEW 1: HOME — REDESIGNED CREATIVE "To know more?" BUTTON (SYNE FONT)
   ========================================================================== */
.profile-avatar-stage {
  position: relative;
  width: 112px;
  height: 112px;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-halo {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    var(--accent-primary),
    #ffffff,
    var(--accent-secondary),
    var(--accent-primary)
  );
  animation: spinHalo 8s linear infinite;
  opacity: 0.9;
}

.avatar-halo::after {
  content: "";
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: var(--bg-page);
}

.avatar-circle {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  background: linear-gradient(135deg, #0f172a, #1e293b);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 12px 30px -8px rgba(0, 0, 0, 0.7);
}

.avatar-circle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.avatar-circle:hover img { transform: scale(1.06); }

.avatar-fallback {
  display: none;
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #ffffff;
}

.verified-badge {
  position: absolute;
  bottom: 2px;
  right: 2px;
  z-index: 3;
  width: 31px;
  height: 31px;
  border-radius: 50%;
  background: var(--bg-page);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: visible;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
  animation: verifiedPopIn 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.4s both,
    verifiedSlowFloat 4.6s ease-in-out 1.2s infinite alternate;
}

.verified-ripple {
  position: absolute;
  inset: 1px;
  border-radius: 50%;
  border: 1.5px solid var(--verified-blue);
  opacity: 0;
  pointer-events: none;
  animation: verifiedSlowRipple 3.8s cubic-bezier(0.16, 1, 0.3, 1) 1.2s infinite;
}

.verified-badge svg {
  width: 24px;
  height: 24px;
  fill: var(--verified-blue);
  animation: verifiedSlowGlow 4.2s ease-in-out infinite alternate;
}

.identity-sequence {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 1.35rem;
}

.prelude-stage {
  min-height: 28px;
  margin-bottom: 0.35rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.prelude-phrase {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  color: var(--accent-primary);
}

.home-view.active .prelude-phrase {
  animation: preludeFadeIn 0.72s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both;
}

.hero-heading {
  position: relative;
  padding: 0.25rem 0 0.75rem;
}

.hero-heading h1 {
  font-family: var(--font-grotesk);
  font-size: clamp(1.38rem, 5.3vw, 2.8rem);
  font-weight: 700;
  letter-spacing: 0.07em;
  line-height: 1.18;
  white-space: nowrap;
}

.hero-heading .word-space {
  display: inline-block;
  width: 0.32em;
}

.hero-heading .char {
  display: inline-block;
  background: linear-gradient(
    110deg,
    var(--text-primary) 15%,
    var(--accent-primary) 42%,
    #ffffff 50%,
    var(--accent-secondary) 58%,
    var(--text-primary) 85%
  );
  background-size: 260% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.home-view.active .hero-heading .char {
  animation: slowNameUnfold 0.9s cubic-bezier(0.16, 1, 0.3, 1) calc(0.32s + var(--i) * 0.048s) both,
    nameLiveShimmerLoop 8s ease-in-out calc(1.6s + var(--i) * 0.08s) infinite;
}

.heading-beam {
  position: absolute;
  bottom: 0;
  left: 10%;
  right: 10%;
  height: 2px;
  border-radius: 999px;
  background: var(--theme-beam);
}

.home-view.active .heading-beam {
  animation: beamSlowSweep 1.05s cubic-bezier(0.22, 1, 0.36, 1) 0.85s both,
    beamLivePulse 5s ease-in-out 2s infinite alternate;
}

.roles-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-bottom: 1.45rem;
}

.role-capsule--duo {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.74rem 1.75rem;
  border-radius: 16px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 0 24px rgba(56, 189, 248, 0.06);
  animation: roleCapsuleSyncBreathe 7s ease-in-out infinite alternate;
}

.role-strip--duo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.72rem;
  font-family: var(--font-mono);
  font-size: clamp(0.92rem, 2.7vw, 1.04rem);
  font-weight: 500;
  letter-spacing: 0.04em;
}

.role-item--duo {
  display: inline-block;
  background: linear-gradient(
    110deg,
    var(--accent-ice) 0%,
    var(--accent-primary) 28%,
    #ffffff 50%,
    var(--accent-secondary) 72%,
    var(--accent-ice) 100%
  );
  background-size: 280% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.34));
  animation: roleThemeWave 10s ease-in-out infinite,
    roleThemeFloat 6.5s ease-in-out infinite;
  animation-delay: calc(var(--r, 0) * 1.1s);
}

body.solaris-theme .role-item--duo {
  filter: drop-shadow(0 0 8px rgba(245, 158, 11, 0.38));
}

.role-sep {
  color: var(--accent-primary);
  opacity: 0.75;
  font-weight: 400;
}

.ambitious-bio {
  max-width: 540px;
  font-size: 0.95rem;
  font-weight: 400;
  line-height: 1.75;
  color: var(--text-secondary);
  margin-bottom: 2.1rem;
}

/* Creative Classy "To know more?" Button (Syne Font + Tasteful Prism Aura) */
.knowmore-stage {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.knowmore-creative-btn {
  --orbit-angle: 0deg;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.78rem;
  padding: 0.94rem 1.85rem 0.94rem 1.55rem;
  border-radius: 18px;
  border: 1.6px solid transparent;
  background:
    linear-gradient(135deg, rgba(11, 20, 42, 0.95) 0%, rgba(16, 28, 56, 0.92) 100%) padding-box,
    conic-gradient(
      from var(--orbit-angle),
      rgba(56, 189, 248, 0.25) 0deg,
      rgba(56, 189, 248, 0.28) 200deg,
      rgba(129, 140, 248, 0.85) 265deg,
      #38bdf8 318deg,
      #ffffff 345deg,
      rgba(56, 189, 248, 0.25) 360deg
    ) border-box;
  color: var(--text-primary);
  font-family: var(--font-creative);
  font-size: 1.02rem;
  font-weight: 700;
  letter-spacing: 0.045em;
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 14px 36px -10px rgba(56, 189, 248, 0.45),
    0 0 22px -8px rgba(129, 140, 248, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  animation: orbitBorderRotate 4.6s linear infinite,
    kmGentleLift 4.2s ease-in-out infinite alternate;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease;
}

body.solaris-theme .knowmore-creative-btn {
  background:
    linear-gradient(135deg, rgba(28, 18, 9, 0.96) 0%, rgba(44, 26, 12, 0.94) 100%) padding-box,
    conic-gradient(
      from var(--orbit-angle),
      rgba(251, 191, 36, 0.25) 0deg,
      rgba(251, 191, 36, 0.28) 200deg,
      rgba(251, 113, 133, 0.85) 265deg,
      #f59e0b 318deg,
      #fef3c7 345deg,
      rgba(251, 191, 36, 0.25) 360deg
    ) border-box;
  box-shadow: 0 14px 36px -10px rgba(245, 158, 11, 0.48),
    0 0 22px -8px rgba(251, 113, 133, 0.35),
    inset 0 1px 0 rgba(254, 243, 199, 0.22);
}

.km-aura {
  position: absolute;
  inset: -40%;
  pointer-events: none;
  background: radial-gradient(
    circle at 28% 50%,
    rgba(56, 189, 248, 0.2) 0%,
    rgba(129, 140, 248, 0.12) 44%,
    transparent 70%
  );
  animation: kmAuraDrift 5.5s ease-in-out infinite alternate;
}

body.solaris-theme .km-aura {
  background: radial-gradient(
    circle at 28% 50%,
    rgba(251, 191, 36, 0.24) 0%,
    rgba(251, 113, 133, 0.14) 44%,
    transparent 70%
  );
}

.km-dot {
  position: relative;
  z-index: 2;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent-primary);
  box-shadow: 0 0 10px var(--accent-primary);
  animation: pulseDot 2.4s ease-in-out infinite;
}

.km-label {
  position: relative;
  z-index: 2;
  background: linear-gradient(95deg, #ffffff 10%, var(--accent-ice) 60%, var(--accent-primary) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.km-arrow-wrap {
  position: relative;
  z-index: 2;
  width: 28px;
  height: 28px;
  border-radius: 9px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-primary);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    background 0.25s ease,
    color 0.25s ease;
}

.knowmore-creative-btn:hover {
  transform: translateY(-3px) scale(1.025);
  box-shadow: 0 20px 44px -10px rgba(56, 189, 248, 0.65),
    0 0 28px -6px rgba(129, 140, 248, 0.45);
}

body.solaris-theme .knowmore-creative-btn:hover {
  box-shadow: 0 20px 44px -10px rgba(245, 158, 11, 0.68),
    0 0 28px -6px rgba(251, 113, 133, 0.45);
}

.knowmore-creative-btn:hover .km-arrow-wrap {
  transform: translateX(4px);
  background: var(--accent-primary);
  color: #050a16;
  border-color: transparent;
}

/* ==========================================================================
   VIEW 2: EXPLORE PAGE — NEW HORIZON-BEAM & ELASTIC DEPTH SCROLL TRANSITION
   (Exclusive to Explore Page — Zero Side-Rail, Zero GPU Bugs)
   ========================================================================== */
.explore-view { gap: 1.55rem; }
.explore-view .section-header { margin-bottom: 0; }

.explore-beam-card {
  position: relative;
  transition: border-color 0.42s ease, box-shadow 0.45s ease;
}

/* Luminous Horizontal Prism Beam that Glides Across Card Edge on Scroll */
.explore-beam-card::before {
  content: "";
  position: absolute;
  left: 8%;
  right: 8%;
  height: 2px;
  border-radius: 999px;
  pointer-events: none;
  z-index: 4;
  background: var(--theme-beam);
  box-shadow: 0 0 18px var(--accent-primary);
  opacity: 0;
  transform: scaleX(0.15);
  transition: opacity 0.45s ease, transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
}

.explore-beam-card.beam-dir-down::before {
  top: 0;
  bottom: auto;
}

.explore-beam-card.beam-dir-up::before {
  bottom: 0;
  top: auto;
}

.explore-beam-card.is-beam-focused::before {
  opacity: 0.95;
  transform: scaleX(1);
}

.explore-beam-card.is-beam-focused {
  border-color: var(--border-strong);
  box-shadow: 0 18px 40px -16px rgba(56, 189, 248, 0.32),
    inset 0 1px 0 rgba(255, 255, 255, 0.16);
}

body.solaris-theme .explore-beam-card.is-beam-focused {
  box-shadow: 0 18px 40px -16px rgba(245, 158, 11, 0.36),
    inset 0 1px 0 rgba(254, 243, 199, 0.2);
}

.explore-beam-card.beam-sweep-down {
  animation: horizonElasticDown 0.62s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.explore-beam-card.beam-sweep-up {
  animation: horizonElasticUp 0.62s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.explore-stats-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.72rem;
  border-radius: 18px;
}

.explore-stat-card {
  padding: 0.95rem 0.65rem;
  border-radius: 16px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.22rem;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.explore-stats-grid.is-beam-focused .explore-stat-card {
  border-color: var(--border-strong);
}

.explore-stat-num {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  background: linear-gradient(110deg, var(--text-primary), var(--accent-primary));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.explore-stat-lbl {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
}

.explore-teaser-card {
  width: 100%;
  text-align: left;
  padding: 1.25rem 1.35rem;
  border-radius: 20px;
  background: linear-gradient(
    135deg,
    rgba(56, 189, 248, 0.13),
    rgba(129, 140, 248, 0.11)
  );
  border: 1px solid var(--border-subtle);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12),
    0 14px 32px -14px rgba(56, 189, 248, 0.22);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

body.solaris-theme .explore-teaser-card {
  background: linear-gradient(
    135deg,
    rgba(245, 158, 11, 0.14),
    rgba(251, 113, 133, 0.1)
  );
}

.explore-teaser-text h3 {
  font-family: var(--font-display);
  font-size: 1.06rem;
  font-weight: 700;
  line-height: 1.35;
  margin-bottom: 0.35rem;
  color: var(--text-primary);
}

.explore-teaser-text p {
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.explore-section-block {
  width: 100%;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.explore-block-head {
  display: flex;
  flex-direction: column;
  gap: 0.16rem;
}

.explore-block-kicker {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--accent-primary);
}

.explore-block-head h3 {
  font-family: var(--font-display);
  font-size: 1.16rem;
  font-weight: 700;
  color: var(--text-primary);
}

.explore-achievements-wrap {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.explore-pillars-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.85rem;
}

.explore-pillar-card {
  padding: 1.15rem 1.2rem;
  border-radius: 18px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 0.42rem;
}

.explore-pillar-card:hover { border-color: var(--border-strong); }

.pillar-num {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--accent-primary);
}

.explore-pillar-card h4 {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--text-primary);
}

.explore-pillar-card p {
  font-size: 0.8rem;
  line-height: 1.62;
  color: var(--text-secondary);
}

.explore-connect-strip {
  width: 100%;
  text-align: left;
  padding: 1.15rem 1.3rem;
  border-radius: 18px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.explore-connect-strip h4 {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 700;
  margin-bottom: 0.2rem;
}

.explore-connect-strip p {
  font-size: 0.78rem;
  color: var(--text-secondary);
}

/* ==========================================================================
   VIEW 3: WHO AM I? — CRISP ZERO-BLUR B&W PORTRAIT + BALANCED RISING GALAXY
   ========================================================================== */
.whoami-view {
  text-align: left;
  padding: 2.25rem 1.75rem 2.35rem;
  background: #040812;
}

body.solaris-theme .whoami-view {
  background: #0c0704;
}

.whoami-portrait-backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.whoami-portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 72%;
  filter: grayscale(100%) contrast(1.15) brightness(0.98);
  opacity: 0.64;
  transform-origin: center bottom;
  animation: portraitCinematicBreathe 22s ease-in-out infinite alternate;
}

/* Gentle Edge Vignette Only — Keeps Face & Pinstripe Suit Crisp & Clearly Visible */
.whoami-portrait-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse 80% 62% at 50% 60%,
      rgba(4, 8, 18, 0.06) 0%,
      rgba(4, 8, 18, 0.44) 70%,
      rgba(3, 6, 15, 0.84) 100%
    ),
    linear-gradient(
      180deg,
      rgba(4, 8, 18, 0.78) 0%,
      rgba(4, 8, 18, 0.22) 30%,
      rgba(4, 8, 18, 0.24) 70%,
      rgba(4, 8, 18, 0.82) 100%
    );
}

body.solaris-theme .whoami-portrait-vignette {
  background:
    radial-gradient(
      ellipse 80% 62% at 50% 60%,
      rgba(16, 10, 4, 0.1) 0%,
      rgba(14, 8, 4, 0.48) 70%,
      rgba(10, 6, 3, 0.86) 100%
    ),
    linear-gradient(
      180deg,
      rgba(12, 7, 3, 0.8) 0%,
      rgba(12, 7, 3, 0.24) 30%,
      rgba(12, 7, 3, 0.26) 70%,
      rgba(12, 7, 3, 0.84) 100%
    );
}

.whoami-fx-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.whoami-nebula-veil {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  background: radial-gradient(
      ellipse 68% 36% at 16% 10%,
      rgba(56, 189, 248, 0.14),
      transparent 70%
    ),
    radial-gradient(
      ellipse 62% 40% at 86% 24%,
      rgba(129, 140, 248, 0.12),
      transparent 72%
    );
  animation: galaxyVeilShift 14s ease-in-out infinite alternate;
}

body.solaris-theme .whoami-nebula-veil {
  background: radial-gradient(
      ellipse 68% 36% at 16% 10%,
      rgba(245, 158, 11, 0.16),
      transparent 70%
    ),
    radial-gradient(
      ellipse 62% 40% at 86% 24%,
      rgba(251, 113, 133, 0.12),
      transparent 72%
    );
}

.whoami-content {
  position: relative;
  z-index: 2;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.whoami-head {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.whoami-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.24em;
  color: var(--accent-primary);
  background: rgba(6, 12, 24, 0.65);
  border: 1px solid var(--border-strong);
  padding: 0.32rem 0.88rem;
  border-radius: 999px;
  margin-bottom: 0.75rem;
}

.whoami-theme-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 10px var(--accent-primary);
  animation: pulseDot 2.2s ease-in-out infinite;
}

.whoami-main-title {
  font-family: var(--font-display);
  font-size: clamp(1.65rem, 4.6vw, 2.32rem);
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.2;
  background: linear-gradient(115deg, var(--accent-primary) 0%, #ffffff 48%, var(--accent-secondary) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.7rem;
}

.whoami-title-accent {
  width: 112px;
  height: 2px;
  border-radius: 999px;
  background: var(--theme-beam);
  box-shadow: 0 0 14px var(--accent-primary);
}

.whoami-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

/* Zero Blur on Metric & Story Cards so Portrait Behind Stays Sharp & Classic */
.whoami-metric-card {
  padding: 0.85rem 0.7rem;
  border-radius: 16px;
  background: rgba(6, 11, 22, 0.42);
  border: 1px solid var(--border-subtle);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.22rem;
}

body.solaris-theme .whoami-metric-card {
  background: rgba(20, 12, 6, 0.48);
}

.whoami-metric-card--accent {
  background: linear-gradient(
    135deg,
    rgba(56, 189, 248, 0.18),
    rgba(129, 140, 248, 0.14)
  );
  border-color: var(--border-strong);
}

body.solaris-theme .whoami-metric-card--accent {
  background: linear-gradient(
    135deg,
    rgba(245, 158, 11, 0.22),
    rgba(251, 113, 133, 0.14)
  );
}

.metric-val {
  font-family: var(--font-display);
  font-size: 1.06rem;
  font-weight: 700;
  color: var(--text-primary);
}

.whoami-metric-card--accent .metric-val {
  background: linear-gradient(110deg, #ffffff 10%, var(--accent-primary) 65%, var(--accent-secondary) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.metric-lbl {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.06em;
  color: var(--text-secondary);
}

/* Crisp Zero-Blur Translucent Editorial Card — Portrait Visible + Text Effortlessly Readable */
.whoami-story-card {
  padding: 1.4rem 1.45rem;
  border-radius: 20px;
  background: rgba(5, 9, 18, 0.42);
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 18px 40px -16px rgba(0, 0, 0, 0.45);
  display: flex;
  flex-direction: column;
  gap: 0.94rem;
}

body.solaris-theme .whoami-story-card {
  background: rgba(16, 10, 5, 0.46);
  border-color: rgba(251, 191, 36, 0.22);
}

.whoami-story-card p {
  font-size: 0.92rem;
  line-height: 1.82;
  color: #f8fafc;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.88), 0 1px 3px rgba(0, 0, 0, 0.95);
}

.whoami-lead {
  font-family: var(--font-display);
  font-size: 1.12rem !important;
  font-weight: 700;
  color: #ffffff !important;
}

.whoami-highlight-block {
  padding: 0.92rem 1.08rem;
  border-left: 3px solid var(--accent-primary);
  border-radius: 0 12px 12px 0;
  background: linear-gradient(
    90deg,
    rgba(6, 12, 26, 0.65),
    rgba(6, 12, 26, 0.28) 72%,
    transparent
  );
  color: #ffffff !important;
}

body.solaris-theme .whoami-highlight-block {
  background: linear-gradient(
    90deg,
    rgba(28, 17, 7, 0.72),
    rgba(28, 17, 7, 0.3) 72%,
    transparent
  );
}

.whoami-highlight-block strong { color: var(--accent-primary); }

.whoami-closing {
  font-weight: 600;
  color: #ffffff !important;
}

.whoami-mantra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.88rem 1.2rem;
  border-radius: 16px;
  background: rgba(6, 11, 24, 0.56);
  border: 1px solid var(--border-strong);
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--text-primary);
}

body.solaris-theme .whoami-mantra {
  background: rgba(24, 14, 6, 0.64);
}

.mantra-dot { color: var(--accent-primary); }

.whoami-quick-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.85rem;
}

/* ==========================================================================
   SHARED HEADERS & ACHIEVEMENTS (SAME REALISTIC SLOW LIVE SHINE ON BOTH PAGES)
   ========================================================================== */
.section-header {
  max-width: 540px;
  margin-bottom: 1.5rem;
}

.section-kicker {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  color: var(--accent-primary);
  margin-bottom: 0.45rem;
}

.section-header h2 {
  font-family: var(--font-display);
  font-size: clamp(1.7rem, 4.5vw, 2.2rem);
  font-weight: 700;
  letter-spacing: -0.01em;
  margin-bottom: 0.45rem;
}

.section-subtitle {
  font-size: 0.88rem;
  line-height: 1.65;
  color: var(--text-secondary);
}

.achievements-single-stage {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
  margin-bottom: 1.5rem;
  text-align: left;
}

.photo-card {
  position: relative;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  opacity: 1;
}

.photo-card--featured {
  max-width: 520px;
  width: 100%;
  margin: 0 auto;
  border-color: var(--border-subtle);
  box-shadow: 0 18px 42px -18px rgba(56, 189, 248, 0.28);
}

.explore-view .photo-card--featured { max-width: 100%; }

.photo-card:hover {
  border-color: var(--border-strong);
  box-shadow: 0 20px 42px -14px rgba(56, 189, 248, 0.34);
}

body.solaris-theme .photo-card:hover {
  box-shadow: 0 20px 42px -14px rgba(245, 158, 11, 0.38);
}

/* Shared Realistic Very-Slow Full-Card Live Shine (Achievements & Explore Pages) */
.photo-card--live-shine {
  border-color: rgba(56, 189, 248, 0.36);
  animation: cardRealisticBreathe 7.5s ease-in-out infinite alternate;
}

body.solaris-theme .photo-card--live-shine {
  border-color: rgba(251, 191, 36, 0.4);
  animation: cardRealisticBreatheSolaris 7.5s ease-in-out infinite alternate;
}

.photo-card--live-shine::after {
  content: "";
  position: absolute;
  top: -25%;
  left: -135%;
  width: 85%;
  height: 150%;
  pointer-events: none;
  z-index: 4;
  background: linear-gradient(
    112deg,
    transparent 15%,
    rgba(56, 189, 248, 0.05) 36%,
    rgba(255, 255, 255, 0.16) 50%,
    rgba(129, 140, 248, 0.06) 64%,
    transparent 85%
  );
  transform: skewX(-18deg);
  animation: cardRealisticSlowShine 9.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

body.solaris-theme .photo-card--live-shine::after {
  background: linear-gradient(
    112deg,
    transparent 15%,
    rgba(245, 158, 11, 0.08) 36%,
    rgba(254, 243, 199, 0.2) 50%,
    rgba(251, 113, 133, 0.07) 64%,
    transparent 85%
  );
}

.photo-card--live-shine .achievement-img {
  animation: achImgLiveDrift 15s ease-in-out infinite alternate;
}

.photo-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  background: linear-gradient(
    135deg,
    rgba(56, 189, 248, 0.14),
    rgba(129, 140, 248, 0.1)
  );
  overflow: hidden;
  cursor: zoom-in;
}

.spotlight-image-trigger { cursor: pointer; }

.achievement-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.photo-card:hover .achievement-img { transform: scale(1.04); }

.photo-placeholder {
  display: none;
  width: 100%;
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 1rem;
  text-align: center;
}

.placeholder-code {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--accent-primary);
  background: rgba(0, 0, 0, 0.28);
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
}

.placeholder-title {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.photo-badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 2;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: #ffffff;
  background: rgba(6, 9, 19, 0.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.24);
  padding: 0.26rem 0.68rem;
  border-radius: 999px;
}

.photo-caption {
  padding: 1.1rem 1.15rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.photo-caption h3 {
  font-family: var(--font-display);
  font-size: 1.06rem;
  font-weight: 700;
  margin-bottom: 0.38rem;
  color: var(--text-primary);
  line-height: 1.35;
}

.photo-caption p {
  font-size: 0.84rem;
  line-height: 1.62;
  color: var(--text-secondary);
  margin-bottom: 0.9rem;
  flex: 1;
}

.card-action-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.story-trigger-chip {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: #060913;
  background: linear-gradient(135deg, #ffffff, var(--accent-ice));
  border: none;
  padding: 0.44rem 0.9rem;
  border-radius: 10px;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.story-trigger-chip:hover {
  transform: translateY(-1.5px);
  box-shadow: 0 8px 18px rgba(56, 189, 248, 0.35);
}

.custom-ach-delete {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: #f87171;
  background: rgba(248, 113, 113, 0.1);
  border: 1px solid rgba(248, 113, 113, 0.28);
  padding: 0.32rem 0.65rem;
  border-radius: 8px;
  cursor: pointer;
}

.add-ach-section {
  width: 100%;
  max-width: 520px;
  border-radius: 20px;
  border: 1px dashed var(--border-strong);
  background: var(--bg-elevated);
  padding: 1.1rem 1.2rem;
  text-align: left;
}

.add-ach-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.add-ach-kicker {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  letter-spacing: 0.18em;
  color: var(--accent-primary);
  margin-bottom: 0.18rem;
}

.add-ach-header h3 {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 700;
}

.add-ach-toggle-btn {
  padding: 0.46rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated-hover);
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.22s ease;
}

.add-ach-toggle-btn:hover { transform: translateY(-1px); }

.add-ach-form {
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.add-ach-form[hidden] { display: none; }

.add-ach-dropzone {
  width: 100%;
  min-height: 112px;
  border-radius: 14px;
  border: 1px dashed var(--border-strong);
  background: rgba(0, 0, 0, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  cursor: pointer;
  padding: 0.6rem;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--accent-primary);
}

.add-ach-dropzone img {
  width: 100%;
  max-height: 180px;
  object-fit: cover;
  border-radius: 10px;
}

.add-ach-inputs {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.add-ach-input {
  width: 100%;
  padding: 0.65rem 0.85rem;
  border-radius: 11px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.84rem;
  outline: none;
}

.add-ach-input:focus { border-color: var(--accent-primary); }
.add-ach-textarea { resize: vertical; }

.add-ach-actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.add-ach-cancel-btn {
  padding: 0.44rem 0.85rem;
  border-radius: 10px;
  border: 1px solid var(--border-subtle);
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  cursor: pointer;
}

/* ==========================================================================
   VIEW 5: MEDIA SPOTLIGHT (UNIFORM FONT HEADING + NO COMETS)
   ========================================================================== */
.spotlight-view {
  text-align: left;
  padding: 1.8rem 1.75rem 2.1rem;
}

.spotlight-fx-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.spotlight-inner {
  position: relative;
  z-index: 3;
  width: 100%;
}

.spotlight-live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent-primary);
  box-shadow: 0 0 12px var(--accent-primary);
  animation: pulseDot 2s ease-in-out infinite;
}

.spotlight-hero-stage {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
}

.spotlight-orbit-halo {
  position: absolute;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  border: 1px dashed var(--border-strong);
  box-shadow: 0 0 40px rgba(56, 189, 248, 0.16);
  pointer-events: none;
  animation: spotlightOrbitSpin 16s linear infinite;
}

.spotlight-hero-photo-box {
  position: relative;
  z-index: 2;
  width: 100%;
  max-height: 360px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--border-strong);
  box-shadow: 0 18px 42px -14px rgba(56, 189, 248, 0.36);
  background: rgba(15, 23, 42, 0.55);
}

.spotlight-hero-photo-box img {
  width: 100%;
  max-height: 360px;
  object-fit: cover;
  display: block;
}

.spotlight-photo-tag {
  position: absolute;
  bottom: 0.7rem;
  left: 0.7rem;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #ffffff;
  background: rgba(6, 9, 19, 0.82);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border-strong);
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
}

.spotlight-uniform-title {
  font-family: "Outfit", system-ui, -apple-system, sans-serif;
  font-size: clamp(1.38rem, 4.4vw, 1.82rem);
  font-weight: 700;
  font-style: normal;
  font-variant: normal;
  font-feature-settings: "liga" 0;
  letter-spacing: 0.01em;
  line-height: 1.28;
  margin-bottom: 1rem;
  background: linear-gradient(115deg, var(--text-primary) 15%, var(--accent-primary) 75%, var(--accent-ice) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.spotlight-story-paper {
  padding: 1.25rem 1.3rem;
  border-radius: 18px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.spotlight-story-paper p {
  font-size: 0.91rem;
  line-height: 1.78;
  color: var(--text-secondary);
  margin-bottom: 0.92rem;
}

.spotlight-story-paper p:first-child {
  color: var(--text-primary);
  font-weight: 600;
}

.spotlight-story-paper p:last-child { margin-bottom: 0; }

.spotlight-signature {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--accent-primary) !important;
  font-weight: 600;
}

/* ==========================================================================
   VIEWS 6, 7, 8: COUNTRIES VISIT & DETAIL VIEWS (GLITCH-FREE 2D FLAGS)
   ========================================================================== */
.flag-stage {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding-left: 2px;
  flex-shrink: 0;
}

.flag-stage--sm { padding-left: 0; }

.flag-pole {
  width: 2.5px;
  height: 30px;
  border-radius: 999px;
  background: linear-gradient(180deg, #f8fafc, #64748b);
  margin-right: 2px;
}

.flag-pole--sm { height: 22px; }

.flag-svg {
  display: block;
  border-radius: 2px 5px 5px 2px;
  box-shadow: 0 5px 14px rgba(0, 0, 0, 0.42);
  transform-origin: left center;
}

.flag-waving {
  animation: flagCleanFlutter 2.2s ease-in-out infinite;
}

.country-stack-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
  text-align: left;
}

.country-trigger-card {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.9rem;
  padding: 1.08rem 1.25rem;
  border-radius: 18px;
  border: 1px solid var(--border-subtle);
  background: linear-gradient(
    135deg,
    rgba(56, 189, 248, 0.14),
    rgba(129, 140, 248, 0.11)
  );
  color: var(--text-primary);
  cursor: pointer;
  box-shadow: 0 12px 28px -10px rgba(56, 189, 248, 0.22);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

body.solaris-theme .country-trigger-card {
  background: linear-gradient(
    135deg,
    rgba(245, 158, 11, 0.15),
    rgba(251, 113, 133, 0.1)
  );
  box-shadow: 0 12px 28px -10px rgba(245, 158, 11, 0.24);
}

.country-trigger-card:hover {
  transform: translateY(-2px);
  border-color: var(--accent-primary);
}

.country-card-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.24rem;
  flex: 1;
}

.country-card-title {
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 700;
}

.country-hook-line {
  font-family: var(--font-sans);
  font-size: 0.81rem;
  font-weight: 600;
  color: var(--accent-primary);
}

.country-open-pill {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: #060913;
  background: linear-gradient(135deg, #ffffff, var(--accent-ice));
  padding: 0.42rem 0.82rem;
  border-radius: 999px;
  white-space: nowrap;
}

.country-detail-view {
  text-align: left;
  padding: 1.85rem 1.75rem 2.1rem;
}

.country-solo-inner { width: 100%; }

.country-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
}

.country-drawer-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.34rem 0.78rem;
  border-radius: 999px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--accent-primary);
}

.country-uniform-title {
  font-family: var(--font-display);
  font-size: clamp(1.22rem, 4vw, 1.5rem);
  font-weight: 700;
  margin-bottom: 0.9rem;
  color: var(--text-primary);
  line-height: 1.32;
}

.country-story-copy {
  min-height: 135px;
  padding: 1rem 1.15rem;
  border-radius: 16px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  font-size: 0.89rem;
  line-height: 1.78;
  color: var(--text-secondary);
  margin-bottom: 1.35rem;
}

.typewriter-cursor {
  display: inline-block;
  width: 2px;
  height: 1em;
  margin-left: 2px;
  vertical-align: -2px;
  background: var(--accent-primary);
  animation: cursorBlink 0.75s steps(2, start) infinite;
}

.country-media-grid {
  display: grid;
  gap: 0.85rem;
}

.country-media-grid--three,
.country-media-grid--five {
  grid-template-columns: repeat(3, 1fr);
}

.country-media-item {
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  overflow: hidden;
  text-align: center;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.country-media-item:hover {
  transform: translateY(-3px);
  border-color: var(--border-strong);
}

.country-media-frame {
  width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: rgba(15, 23, 42, 0.45);
  cursor: zoom-in;
}

.country-media-item figcaption {
  padding: 0.58rem 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--text-secondary);
}

/* ==========================================================================
   VIEW 9: CONNECT ME (CLEAN 3-CARD LAYOUT — GITHUB REMOVED) & LIGHTBOX
   ========================================================================== */
.social-grid {
  width: 100%;
  max-width: 580px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.85rem;
}

.social-card {
  padding: 1.25rem 0.85rem;
  border-radius: 16px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 700;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.social-card small {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 500;
  color: var(--accent-primary);
}

.social-card svg {
  width: 24px;
  height: 24px;
  fill: currentColor;
  transition: transform 0.25s ease, color 0.25s ease;
}

.social-card:hover {
  transform: translateY(-3px);
  border-color: var(--border-strong);
  background: var(--bg-elevated-hover);
  box-shadow: 0 14px 30px -10px rgba(56, 189, 248, 0.35);
}

body.solaris-theme .social-card:hover {
  box-shadow: 0 14px 30px -10px rgba(245, 158, 11, 0.38);
}

.social-card:hover svg {
  transform: scale(1.14);
  color: var(--accent-primary);
}

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.lightbox[hidden] { display: none; }

.lightbox-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(6, 9, 19, 0.86);
  backdrop-filter: blur(12px);
}

.lightbox-content {
  position: relative;
  z-index: 2;
  max-width: 680px;
  width: 100%;
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: 18px;
  padding: 1rem;
  text-align: center;
}

.lightbox-content img {
  width: 100%;
  max-height: 70vh;
  object-fit: contain;
  border-radius: 12px;
  margin-bottom: 0.75rem;
}

.lightbox-content p {
  font-size: 0.88rem;
  color: var(--text-secondary);
}

.lightbox-x {
  position: absolute;
  top: -14px;
  right: -14px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--border-strong);
  background: var(--bg-page);
  color: var(--text-primary);
  font-size: 1.25rem;
  cursor: pointer;
}

/* ==========================================================================
   KEYFRAME ANIMATIONS
   ========================================================================== */
@keyframes themeMorphRipple {
  0% { opacity: 0.9; transform: scale(0.4); }
  55% { opacity: 0.45; transform: scale(45); }
  100% { opacity: 0; transform: scale(72); }
}

@keyframes orbitBorderRotate {
  0% { --orbit-angle: 0deg; }
  100% { --orbit-angle: 360deg; }
}

@keyframes kmGentleLift {
  0% { transform: translateY(0); }
  100% { transform: translateY(-2.5px); }
}

@keyframes kmAuraDrift {
  0% { transform: translateX(-14%) scale(0.95); opacity: 0.55; }
  100% { transform: translateX(18%) scale(1.08); opacity: 0.95; }
}

@keyframes horizonElasticDown {
  0% { transform: translateY(15px) scale(0.988); }
  62% { transform: translateY(-2px) scale(1.004); }
  100% { transform: translateY(0) scale(1); }
}

@keyframes horizonElasticUp {
  0% { transform: translateY(-15px) scale(0.988); }
  62% { transform: translateY(2px) scale(1.004); }
  100% { transform: translateY(0) scale(1); }
}

@keyframes flagCleanFlutter {
  0%, 100% { transform: skewY(-3deg) scaleX(1); }
  25% { transform: skewY(4deg) scaleX(0.95); }
  55% { transform: skewY(-3.5deg) scaleX(1.02); }
  80% { transform: skewY(3deg) scaleX(0.96); }
}

@keyframes feelablePageEnter {
  0% { opacity: 0; transform: translateY(16px) scale(0.985); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes shutterArrivalEnter {
  0% { opacity: 0; transform: scale(0.92) translateY(18px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}

@keyframes whoamiArrivalEnter {
  0% { opacity: 0; transform: translateY(20px) scale(0.975); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes backReturnClassicEnter {
  0% { opacity: 0; transform: translateX(-20px) scale(0.988); }
  100% { opacity: 1; transform: translateX(0) scale(1); }
}

@keyframes classicContentReveal {
  0% { opacity: 0; transform: translateY(18px) scale(0.982); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes cardBackVeilLife {
  0% { opacity: 0; }
  18%, 74% { opacity: 1; }
  100% { opacity: 0; }
}

@keyframes cardBackRibbonSweep {
  0% { left: 112%; opacity: 0.25; }
  45% { opacity: 0.95; }
  100% { left: -78%; opacity: 0; }
}

@keyframes cardBackEdgeSweep {
  0% { left: 108%; opacity: 0; }
  20%, 75% { opacity: 1; }
  100% { left: -12%; opacity: 0; }
}

@keyframes cardSoftRewindSettle {
  0% { box-shadow: var(--shadow-card); }
  45% {
    box-shadow: 0 30px 84px -16px rgba(0, 0, 0, 0.85),
      0 0 42px rgba(56, 189, 248, 0.28),
      inset 0 1px 0 rgba(255, 255, 255, 0.28),
      0 0 0 1px var(--border-strong);
  }
  100% { box-shadow: var(--shadow-card); }
}

@keyframes cardRealisticSlowShine {
  0%, 30% { left: -135%; opacity: 0; }
  40%, 78% { opacity: 1; }
  88%, 100% { left: 165%; opacity: 0; }
}

@keyframes cardRealisticBreathe {
  0% {
    border-color: rgba(56, 189, 248, 0.28);
    box-shadow: 0 16px 38px -18px rgba(56, 189, 248, 0.22);
  }
  100% {
    border-color: rgba(129, 140, 248, 0.52);
    box-shadow: 0 22px 48px -14px rgba(56, 189, 248, 0.38);
  }
}

@keyframes cardRealisticBreatheSolaris {
  0% {
    border-color: rgba(251, 191, 36, 0.3);
    box-shadow: 0 16px 38px -18px rgba(245, 158, 11, 0.24);
  }
  100% {
    border-color: rgba(251, 113, 133, 0.52);
    box-shadow: 0 22px 48px -14px rgba(245, 158, 11, 0.42);
  }
}

@keyframes achImgLiveDrift {
  0% { transform: scale(1); }
  100% { transform: scale(1.045); }
}

@keyframes shutterStageFade {
  0% { opacity: 0; }
  14%, 78% { opacity: 1; }
  100% { opacity: 0; }
}

@keyframes shutterBladeSweep {
  0% { opacity: 0; transform: rotateY(88deg) translateZ(-140px); }
  36%, 58% { opacity: 0.98; transform: rotateY(0deg) translateZ(0px); }
  100% { opacity: 0; transform: rotateY(-88deg) translateZ(140px); }
}

@keyframes shutterPrismA {
  0% { opacity: 0; transform: rotate(-14deg) scaleX(0); }
  38% { opacity: 0.95; transform: rotate(-14deg) scaleX(1); }
  100% { opacity: 0; transform: rotate(-14deg) scaleX(1.15); }
}

@keyframes shutterPrismB {
  0% { opacity: 0; transform: rotate(14deg) scaleX(0); }
  38% { opacity: 0.85; transform: rotate(14deg) scaleX(1); }
  100% { opacity: 0; transform: rotate(14deg) scaleX(1.15); }
}

@keyframes shutterBadgePop {
  0% { opacity: 0; transform: scale(0.74) translateY(10px); }
  34%, 70% { opacity: 1; transform: scale(1) translateY(0); }
  100% { opacity: 0; transform: scale(1.12) translateY(-8px); }
}

@keyframes kineticCardDepth {
  0% { transform: scale(1); }
  42% { transform: scale(0.92); }
  100% { transform: scale(1); }
}

@keyframes whoamiBloomStage {
  0% { opacity: 0; }
  15%, 78% { opacity: 1; }
  100% { opacity: 0; }
}

@keyframes whoamiBloomExpand {
  0% { opacity: 0; transform: scale(0.3); }
  45% { opacity: 1; transform: scale(1.25); }
  100% { opacity: 0; transform: scale(1.85); }
}

@keyframes whoamiBeamSpread {
  0% { opacity: 0; transform: scaleX(0); }
  38%, 68% { opacity: 1; transform: scaleX(1); }
  100% { opacity: 0; transform: scaleX(0.35); }
}

@keyframes whoamiDustRise {
  0% { opacity: 0; transform: translateY(36px) scale(0.5); }
  45% { opacity: 1; transform: translateY(-28px) scale(1.15); }
  100% { opacity: 0; transform: translateY(-110px) scale(0.4); }
}

@keyframes whoamiLabelBloom {
  0% { opacity: 0; transform: translateY(12px) scale(0.86); }
  36%, 72% { opacity: 1; transform: translateY(0) scale(1); }
  100% { opacity: 0; transform: translateY(-10px) scale(1.06); }
}

@keyframes portraitCinematicBreathe {
  0% { transform: scale(1) translateY(0); }
  100% { transform: scale(1.04) translateY(-4px); }
}

@keyframes galaxyVeilShift {
  0% { opacity: 0.72; transform: scale(1); }
  100% { opacity: 1; transform: scale(1.06); }
}

@keyframes preludeFadeIn {
  0% { opacity: 0; transform: translateY(10px) scale(0.96); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes slowNameUnfold {
  0% { opacity: 0; transform: translateY(20px) scale(0.88); }
  65% { opacity: 1; transform: translateY(-2px) scale(1.02); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes spotlightOrbitSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes genzFlightBackdrop {
  0% { opacity: 0; }
  16%, 82% { opacity: 1; }
  100% { opacity: 0; }
}

@keyframes genzFlightArcDraw {
  0% { opacity: 0; transform: translateY(20px) rotate(-14deg) scaleX(0.05); }
  25% { opacity: 0.95; transform: translateY(0) rotate(-14deg) scaleX(1); }
  85% { opacity: 0.55; transform: translateY(-10px) rotate(-14deg) scaleX(1); }
  100% { opacity: 0; transform: translateY(-16px) rotate(-14deg) scaleX(1); }
}

@keyframes genzFlightTakeoffGlide {
  0% { opacity: 0; transform: translate(-155%, 55%) scale(0.42) rotate(-18deg); }
  18% { opacity: 1; }
  55% { opacity: 1; transform: translate(-50%, -50%) scale(1.15) rotate(0deg); }
  100% { opacity: 0; transform: translate(75%, -145%) scale(2.15) rotate(14deg); }
}

@keyframes spotlightStageFade {
  0% { opacity: 0; }
  18%, 80% { opacity: 1; }
  100% { opacity: 0; }
}

@keyframes spotlightConeDrop {
  0% { opacity: 0; transform: scaleY(0.15); }
  30% { opacity: 1; transform: scaleY(1); }
  85% { opacity: 0.7; transform: scaleY(1.05); }
  100% { opacity: 0; transform: scaleY(1.1); }
}

@keyframes spotlightRingExpand {
  0% { opacity: 0; transform: scale(0.3); }
  35% { opacity: 1; transform: scale(1.05); }
  100% { opacity: 0; transform: scale(2.35); }
}

@keyframes spotlightLabelPop {
  0% { opacity: 0; transform: scale(0.65) translateY(10px); }
  35% { opacity: 1; transform: scale(1.06) translateY(0); }
  85% { opacity: 1; transform: scale(1) translateY(-4px); }
  100% { opacity: 0; transform: scale(1.12) translateY(-10px); }
}

@keyframes cursorBlink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

@keyframes orbFloatOne {
  0% { transform: translate(0, 0) scale(1); }
  100% { transform: translate(50px, 38px) scale(1.14); }
}

@keyframes orbFloatTwo {
  0% { transform: translate(0, 0) scale(1); }
  100% { transform: translate(-50px, -34px) scale(1.12); }
}

@keyframes orbPulseCenter {
  0% { transform: scale(0.9) translateY(-12px); opacity: 0.35; }
  100% { transform: scale(1.25) translateY(12px); opacity: 0.75; }
}

@keyframes portalCurtainForward {
  0% { opacity: 0; transform: translateX(-130%); }
  30% { opacity: 1; }
  100% { opacity: 0; transform: translateX(130%); }
}

@keyframes portalCurtainBackward {
  0% { opacity: 0; transform: translateX(130%); }
  30% { opacity: 1; }
  100% { opacity: 0; transform: translateX(-130%); }
}

@keyframes pulseDot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
}

@keyframes spinHalo {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes verifiedPopIn {
  0% { opacity: 0; transform: scale(0.3) rotate(-25deg); }
  70% { opacity: 1; transform: scale(1.15) rotate(4deg); }
  100% { opacity: 1; transform: scale(1) rotate(0deg); }
}

@keyframes verifiedSlowFloat {
  0% { transform: translateY(0) scale(1); }
  100% { transform: translateY(-2.5px) scale(1.06); }
}

@keyframes verifiedSlowRipple {
  0% { opacity: 0.75; transform: scale(0.95); }
  75%, 100% { opacity: 0; transform: scale(1.65); }
}

@keyframes verifiedSlowGlow {
  0% { filter: drop-shadow(0 0 4px rgba(29, 155, 240, 0.45)); }
  100% { filter: drop-shadow(0 0 13px var(--accent-primary)); }
}

@keyframes nameLiveShimmerLoop {
  0%, 100% { background-position: 220% 0; transform: translateY(0); }
  50% { background-position: -220% 0; transform: translateY(-2px); }
}

@keyframes beamSlowSweep {
  0% { transform: scaleX(0); opacity: 0; }
  100% { transform: scaleX(1); opacity: 0.9; }
}

@keyframes beamLivePulse {
  0% { opacity: 0.55; box-shadow: 0 0 10px rgba(56, 189, 248, 0.25); }
  100% { opacity: 1; box-shadow: 0 0 22px var(--accent-primary); }
}

@keyframes roleCapsuleSyncBreathe {
  0% { border-color: var(--border-subtle); }
  100% { border-color: var(--border-strong); }
}

@keyframes roleThemeWave {
  0%, 100% { background-position: 220% 0; }
  50% { background-position: -220% 0; }
}

@keyframes roleThemeFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-2px); }
}

/* ==========================================================================
   RESPONSIVE ADJUSTMENTS
   ========================================================================== */
@media (max-width: 680px) {
  .explore-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .explore-teaser-card,
  .explore-connect-strip {
    flex-direction: column;
    align-items: flex-start;
  }

  .explore-pillars-grid,
  .country-media-grid--three,
  .country-media-grid--five,
  .whoami-metrics,
  .social-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 540px) {
  body { padding: 0.85rem; }
  .top-header { padding: 0.85rem 1rem; }
  .view-panel { padding: 1.9rem 1.15rem 1.85rem; }
  .profile-avatar-stage { width: 98px; height: 98px; }

  .hero-heading h1 {
    font-size: clamp(1.24rem, 5.4vw, 1.85rem);
    letter-spacing: 0.06em;
  }

  .role-capsule--duo { padding: 0.68rem 1.35rem; }
  .role-strip--duo { font-size: 0.86rem; gap: 0.58rem; }
  .ambitious-bio { font-size: 0.89rem; }
  .whoami-story-card { padding: 1.15rem 1.08rem; }
}
