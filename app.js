document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const mainEl = document.getElementById("main");
  const cardContainer = document.getElementById("tilt-card");
  const portalSweep = document.getElementById("portal-sweep");

  // Transition Overlays
  const shutterStage = document.getElementById("shutter-transition-stage");
  const whoamiUnveilStage = document.getElementById("whoami-unveil-stage");
  const flightStage = document.getElementById("flight-transition-stage");
  const flightDestTag = document.getElementById("flight-dest-tag");
  const spotlightCelebStage = document.getElementById("spotlight-celeb-stage");

  // Dedicated Blue Shining Back-Transition Overlay (Auto-created if not in HTML yet)
  let backBlueShineStage = document.getElementById("back-blue-shine-stage");
  if (!backBlueShineStage) {
    backBlueShineStage = document.createElement("div");
    backBlueShineStage.id = "back-blue-shine-stage";
    backBlueShineStage.className = "back-blue-shine-stage";
    backBlueShineStage.setAttribute("aria-hidden", "true");
    backBlueShineStage.innerHTML =
      '<div class="back-blue-veil"></div>' +
      '<div class="back-blue-beam"></div>' +
      '<div class="back-blue-glint"></div>';
    body.appendChild(backBlueShineStage);
  }

  // Flat View Registry
  const VIEWS = {
    home: document.getElementById("home-view"),
    explore: document.getElementById("explore-view"),
    whoami: document.getElementById("whoami-view"),
    achievements: document.getElementById("achievements-view"),
    spotlight: document.getElementById("spotlight-view"),
    countries: document.getElementById("countries-view"),
    thailand: document.getElementById("thailand-view"),
    malaysia: document.getElementById("malaysia-view"),
    connect: document.getElementById("connect-view"),
  };

  const VIEW_TITLES = {
    home: "Home",
    explore: "Explore",
    whoami: "Who am I?",
    achievements: "Achievements",
    spotlight: "Media Spotlight",
    countries: "Countries Visit",
    thailand: "Thailand",
    malaysia: "Malaysia",
    connect: "Connect Me",
  };

  // Top Header Active Pill Icons (Matching 3-Line Menu Drawer)
  const VIEW_ICONS = {
    home: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" /></svg>',
    explore: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>',
    whoami: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6" /></svg>',
    achievements: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8" /><path d="M12 17v4" /><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 6H4v2a3 3 0 0 0 3 3" /><path d="M17 6h3v2a3 3 0 0 1-3 3" /></svg>',
    spotlight: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>',
    countries: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3.6 9h16.8" /><path d="M3.6 15h16.8" /><path d="M12 3a14 14 0 0 0 0 18" /><path d="M12 3a14 14 0 0 1 0 18" /></svg>',
    thailand: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3.6 9h16.8" /><path d="M3.6 15h16.8" /><path d="M12 3a14 14 0 0 0 0 18" /><path d="M12 3a14 14 0 0 1 0 18" /></svg>',
    malaysia: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3.6 9h16.8" /><path d="M3.6 15h16.8" /><path d="M12 3a14 14 0 0 0 0 18" /><path d="M12 3a14 14 0 0 1 0 18" /></svg>',
    connect: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4Z" /></svg>',
  };

  // Header & Drawer Controls
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const smartBackBtn = document.getElementById("smart-back-btn");
  const smartBackLabel = document.getElementById("smart-back-label");
  const navDrawer = document.getElementById("nav-drawer");
  const navDrawerBackdrop = document.getElementById("nav-drawer-backdrop");
  const navDrawerClose = document.getElementById("nav-drawer-close");
  const activePageIcon = document.getElementById("active-page-icon");
  const activePageLabel = document.getElementById("active-page-label");
  const navDrawerItems = Array.from(document.querySelectorAll(".nav-drawer-item"));
  const navTriggers = Array.from(document.querySelectorAll("[data-nav-target]"));

  // Page Action Triggers
  const toKnowMoreBtn = document.getElementById("to-know-more-btn");
  const countryTriggers = Array.from(document.querySelectorAll("[data-open-country]"));
  const spotlightTriggers = Array.from(document.querySelectorAll("[data-open-spotlight]"));
  const spotlightFeaturePhoto = document.getElementById("spotlight-feature-photo");

  // Profile Upload Preview
  const profileInput = document.getElementById("profile-file-input");
  const profileImg = document.getElementById("profile-photo-img");
  const avatarFallback = document.getElementById("avatar-fallback");

  // Achievements Add-New Controls & Synced Explore Container
  const achievementsCardsContainer = document.getElementById("achievements-cards-container");
  const exploreAchievementsContainer = document.getElementById("explore-achievements-container");
  const toggleAddAchBtn = document.getElementById("toggle-add-ach-btn");
  const addAchForm = document.getElementById("add-ach-form");
  const cancelAddAchBtn = document.getElementById("cancel-add-ach-btn");
  const newAchPhotoInput = document.getElementById("new-ach-photo");
  const newAchPreview = document.getElementById("new-ach-preview");
  const newAchDropText = document.getElementById("new-ach-drop-text");
  const newAchBadgeInput = document.getElementById("new-ach-badge");
  const newAchTitleInput = document.getElementById("new-ach-title");
  const newAchDescInput = document.getElementById("new-ach-desc");
  let pendingNewAchImage = "";

  // Local Canvases
  const whoamiGalaxyCanvas = document.getElementById("whoami-galaxy-canvas");
  const whoamiGalaxyCtx = whoamiGalaxyCanvas ? whoamiGalaxyCanvas.getContext("2d") : null;
  let galaxyStars = [];
  let galaxyDust = [];
  let galaxyShootingStars = [];
  let whoamiAnimId = null;

  const spotCanvas = document.getElementById("spotlight-fx-canvas");
  const spotCtx = spotCanvas ? spotCanvas.getContext("2d") : null;
  let spotDots = [];
  let spotAnimId = null;

  // Theme & Lightbox
  const themeToggleBtn = document.getElementById("theme-toggle");
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxX = document.getElementById("lightbox-x");

  // State
  let currentView = "home";
  let navStack = [];
  let transitionTimers = [];
  let typewriterInterval = null;
  let warpBoost = 1;
  let lastMainTimestamp = 0;

  // Bi-Directional Live Scroll Reveal State
  let lastScrollY = window.scrollY || 0;
  let scrollDirection = "down";
  let scrollObserver = null;
  let scrollTicking = false;
  let trackedScrollCards = [];

  const SCROLL_CARD_SELECTOR = [
    ".country-trigger-card",
    ".photo-card",
    ".explore-stat-card",
    ".explore-teaser-card",
    ".explore-pillar-card",
    ".explore-connect-strip",
    ".whoami-metric-card",
    ".whoami-story-card",
    ".whoami-mantra",
    ".whoami-quick-links",
    ".country-media-item",
    ".social-card",
    ".add-ach-section",
    ".spotlight-story-paper",
    ".spotlight-hero-stage",
  ].join(", ");

  const pointer = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.5,
    active: false,
  };

  const cardTilt = {
    currentX: 0,
    currentY: 0,
    targetX: 0,
    targetY: 0,
    specX: 50,
    specY: 18,
  };

  // ========================================================================
  // 1. MAIN COSMIC SPACE, COMETS & CONSTELLATION BACKGROUND (#live-bg)
  // ========================================================================
  const canvas = document.getElementById("live-bg");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let deepStars = [];
  let constellationNodes = [];
  let comets = [];
  let tapRipples = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createComet(randomStart) {
    const w = canvas ? canvas.width : window.innerWidth;
    const h = canvas ? canvas.height : window.innerHeight;
    const angle = (Math.PI / 180) * (24 + Math.random() * 14);
    const speed = 4.0 + Math.random() * 4.2;
    return {
      x: randomStart ? Math.random() * w : -120 - Math.random() * 240,
      y: randomStart ? Math.random() * h * 0.85 : Math.random() * h * 0.65 - 80,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      tailLen: 95 + Math.random() * 115,
      size: 1.8 + Math.random() * 1.4,
      alpha: 0.72 + Math.random() * 0.28,
      isIndigo: Math.random() > 0.65,
    };
  }

  function initCosmicScene() {
    if (!canvas) return;
    const area = canvas.width * canvas.height;
    const starCount = Math.min(110, Math.floor(area / 10800));
    deepStars = Array.from({ length: starCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.45 + 0.35,
      baseAlpha: Math.random() * 0.65 + 0.2,
      twinkleSpeed: 0.015 + Math.random() * 0.03,
      twinklePhase: Math.random() * Math.PI * 2,
      driftX: (Math.random() - 0.5) * 0.08,
      driftY: -0.05 - Math.random() * 0.08,
    }));

    const nodeCount = Math.min(44, Math.floor(area / 25000));
    constellationNodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34 - 0.06,
      radius: Math.random() * 1.7 + 0.7,
      alpha: Math.random() * 0.45 + 0.22,
    }));

    comets = Array.from({ length: 6 }, (_, idx) => createComet(idx < 3));
  }

  if (canvas && ctx) {
    resizeCanvas();
    initCosmicScene();
    window.addEventListener("resize", () => {
      resizeCanvas();
      initCosmicScene();
      if (currentView === "whoami") startWhoamiGalaxyFx();
      if (currentView === "spotlight") startSpotlightDotsFx();
      updateScrollCardDepths();
    });
  }

  window.addEventListener(
    "pointerdown",
    (e) => {
      if (
        body.classList.contains("no-cosmic-comets") ||
        body.classList.contains("whoami-clean-outer")
      ) {
        return;
      }
      tapRipples.push({ x: e.clientX, y: e.clientY, radius: 6, alpha: 0.72 });
      const c = createComet(false);
      c.y = Math.max(-40, e.clientY - 160);
      comets.push(c);
      if (comets.length > 9) comets.shift();
    },
    { passive: true }
  );

  function renderCosmicBackground(dtScale) {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Pause outer cosmic canvas on Media Spotlight & Who am I? (inner galaxy only on Who am I?)
    if (
      body.classList.contains("no-cosmic-comets") ||
      body.classList.contains("whoami-clean-outer")
    ) {
      return;
    }

    const isLight = body.classList.contains("light-theme");
    const starRgb = isLight ? "37, 99, 235" : "255, 255, 255";
    const sapphireRgb = isLight ? "37, 99, 235" : "56, 189, 248";
    const indigoRgb = isLight ? "79, 70, 229" : "129, 140, 248";

    warpBoost += (1 - warpBoost) * Math.min(1, 0.045 * dtScale);
    const step = warpBoost * dtScale;

    for (let i = 0; i < deepStars.length; i++) {
      const s = deepStars[i];
      s.x += s.driftX * step;
      s.y += s.driftY * step;
      s.twinklePhase += s.twinkleSpeed * dtScale;
      if (s.y < 0) s.y = canvas.height;
      if (s.x < 0) s.x = canvas.width;
      if (s.x > canvas.width) s.x = 0;
      const alpha = s.baseAlpha * (0.55 + 0.45 * Math.sin(s.twinklePhase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${starRgb}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    for (let i = 0; i < constellationNodes.length; i++) {
      const p = constellationNodes[i];
      p.x += p.vx * step;
      p.y += p.vy * step;
      if (p.x > canvas.width) p.x = 0;
      if (p.x < 0) p.x = canvas.width;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${sapphireRgb}, ${p.alpha})`;
      ctx.fill();

      for (let j = i + 1; j < constellationNodes.length; j++) {
        const p2 = constellationNodes[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.14;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${sapphireRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    for (let i = 0; i < comets.length; i++) {
      const c = comets[i];
      c.x += c.vx * step;
      c.y += c.vy * step;
      const speedMag = Math.hypot(c.vx, c.vy) || 1;
      const tailX = c.x - (c.vx / speedMag) * c.tailLen * (0.85 + warpBoost * 0.22);
      const tailY = c.y - (c.vy / speedMag) * c.tailLen * (0.85 + warpBoost * 0.22);
      const coreRgb = c.isIndigo ? indigoRgb : sapphireRgb;

      const tailGrad = ctx.createLinearGradient(c.x, c.y, tailX, tailY);
      tailGrad.addColorStop(0, `rgba(${starRgb}, ${c.alpha})`);
      tailGrad.addColorStop(0.28, `rgba(${coreRgb}, ${(c.alpha * 0.72).toFixed(3)})`);
      tailGrad.addColorStop(1, `rgba(${coreRgb}, 0)`);

      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = tailGrad;
      ctx.lineWidth = c.size * 1.35;
      ctx.lineCap = "round";
      ctx.stroke();

      const headHalo = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.size * 5.2);
      headHalo.addColorStop(0, `rgba(${starRgb}, ${c.alpha})`);
      headHalo.addColorStop(0.45, `rgba(${coreRgb}, ${(c.alpha * 0.45).toFixed(3)})`);
      headHalo.addColorStop(1, `rgba(${coreRgb}, 0)`);

      ctx.beginPath();
      ctx.arc(c.x, c.y, c.size * 5.2, 0, Math.PI * 2);
      ctx.fillStyle = headHalo;
      ctx.fill();

      if (c.x - c.tailLen > canvas.width || c.y - c.tailLen > canvas.height) {
        comets[i] = createComet(false);
      }
    }

    for (let i = tapRipples.length - 1; i >= 0; i--) {
      const r = tapRipples[i];
      r.radius += 4 * dtScale;
      r.alpha *= Math.pow(0.93, dtScale);
      if (r.alpha < 0.02) {
        tapRipples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${sapphireRgb}, ${r.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
  }

  // ========================================================================
  // 2. WHO AM I? LIVE INNER GALAXY CANVAS (CYAN-WHITE-INDIGO, NO ORBITALS)
  // ========================================================================
  function stopWhoamiGalaxyFx() {
    if (whoamiAnimId) {
      cancelAnimationFrame(whoamiAnimId);
      whoamiAnimId = null;
    }
  }

  function createGalaxyMeteor(w, h) {
    const angle = (Math.PI / 180) * (22 + Math.random() * 18);
    const speed = 3.2 + Math.random() * 2.8;
    return {
      x: -80 - Math.random() * 220,
      y: Math.random() * h * 0.55,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 65 + Math.random() * 85,
      alpha: 0.45 + Math.random() * 0.4,
      indigo: Math.random() > 0.5,
      waitFrames: Math.floor(Math.random() * 140),
    };
  }

  function startWhoamiGalaxyFx() {
    stopWhoamiGalaxyFx();
    const whoamiPanel = VIEWS.whoami;
    if (!whoamiGalaxyCanvas || !whoamiGalaxyCtx || !whoamiPanel) return;

    const rect = whoamiPanel.getBoundingClientRect();
    const w = Math.max(280, Math.floor(rect.width));
    const h = Math.max(520, Math.floor(rect.height));
    whoamiGalaxyCanvas.width = w;
    whoamiGalaxyCanvas.height = h;

    galaxyStars = Array.from({ length: 82 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.55 + Math.random() * 1.55,
      vx: (Math.random() - 0.5) * 0.1,
      vy: -0.06 - Math.random() * 0.14,
      phase: Math.random() * Math.PI * 2,
      speed: 0.018 + Math.random() * 0.03,
      tone: Math.floor(Math.random() * 3),
      sparkle: Math.random() > 0.84,
    }));

    galaxyDust = Array.from({ length: 14 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 22 + Math.random() * 44,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.08 - Math.random() * 0.12,
      alpha: 0.03 + Math.random() * 0.045,
      indigo: Math.random() > 0.5,
    }));

    galaxyShootingStars = Array.from({ length: 3 }, () => createGalaxyMeteor(w, h));
    let lastGalaxyTs = 0;

    function drawGalaxyFrame(ts) {
      if (currentView !== "whoami") return;
      const dt = lastGalaxyTs ? Math.min(2.2, (ts - lastGalaxyTs) / 16.67) : 1;
      lastGalaxyTs = ts;

      const cw = whoamiGalaxyCanvas.width;
      const ch = whoamiGalaxyCanvas.height;
      whoamiGalaxyCtx.clearRect(0, 0, cw, ch);

      const isLight = body.classList.contains("light-theme");
      const whiteRgb = isLight ? "37, 99, 235" : "255, 255, 255";
      const cyanRgb = isLight ? "37, 99, 235" : "56, 189, 248";
      const indigoRgb = isLight ? "79, 70, 229" : "129, 140, 248";

      for (let i = 0; i < galaxyDust.length; i++) {
        const d = galaxyDust[i];
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.y + d.r < 0) d.y = ch + d.r;
        if (d.x < -d.r) d.x = cw + d.r;
        if (d.x > cw + d.r) d.x = -d.r;

        const rgb = d.indigo ? indigoRgb : cyanRgb;
        const dustGrad = whoamiGalaxyCtx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r);
        dustGrad.addColorStop(0, `rgba(${rgb}, ${d.alpha.toFixed(3)})`);
        dustGrad.addColorStop(1, `rgba(${rgb}, 0)`);

        whoamiGalaxyCtx.beginPath();
        whoamiGalaxyCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        whoamiGalaxyCtx.fillStyle = dustGrad;
        whoamiGalaxyCtx.fill();
      }

      for (let i = 0; i < galaxyStars.length; i++) {
        const s = galaxyStars[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.phase += s.speed * dt;
        if (s.y < -6) s.y = ch + 6;
        if (s.x < -6) s.x = cw + 6;
        if (s.x > cw + 6) s.x = -6;

        const rgb = s.tone === 0 ? whiteRgb : s.tone === 1 ? cyanRgb : indigoRgb;
        const alpha = 0.22 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));

        whoamiGalaxyCtx.beginPath();
        whoamiGalaxyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        whoamiGalaxyCtx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        whoamiGalaxyCtx.fill();

        if (s.sparkle && alpha > 0.65) {
          const flare = s.r * 3.4;
          whoamiGalaxyCtx.strokeStyle = `rgba(${rgb}, ${(alpha * 0.55).toFixed(3)})`;
          whoamiGalaxyCtx.lineWidth = 0.7;
          whoamiGalaxyCtx.beginPath();
          whoamiGalaxyCtx.moveTo(s.x - flare, s.y);
          whoamiGalaxyCtx.lineTo(s.x + flare, s.y);
          whoamiGalaxyCtx.moveTo(s.x, s.y - flare);
          whoamiGalaxyCtx.lineTo(s.x, s.y + flare);
          whoamiGalaxyCtx.stroke();
        }
      }

      for (let i = 0; i < galaxyShootingStars.length; i++) {
        const m = galaxyShootingStars[i];
        if (m.waitFrames > 0) {
          m.waitFrames -= dt;
          continue;
        }

        m.x += m.vx * dt;
        m.y += m.vy * dt;

        const mag = Math.hypot(m.vx, m.vy) || 1;
        const tx = m.x - (m.vx / mag) * m.len;
        const ty = m.y - (m.vy / mag) * m.len;
        const coreRgb = m.indigo ? indigoRgb : cyanRgb;

        const grad = whoamiGalaxyCtx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, `rgba(${whiteRgb}, ${m.alpha.toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(${coreRgb}, ${(m.alpha * 0.65).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${coreRgb}, 0)`);

        whoamiGalaxyCtx.beginPath();
        whoamiGalaxyCtx.moveTo(m.x, m.y);
        whoamiGalaxyCtx.lineTo(tx, ty);
        whoamiGalaxyCtx.strokeStyle = grad;
        whoamiGalaxyCtx.lineWidth = 1.6;
        whoamiGalaxyCtx.lineCap = "round";
        whoamiGalaxyCtx.stroke();

        if (m.x - m.len > cw || m.y - m.len > ch) {
          galaxyShootingStars[i] = createGalaxyMeteor(cw, ch);
          galaxyShootingStars[i].waitFrames = 90 + Math.floor(Math.random() * 180);
        }
      }

      whoamiAnimId = requestAnimationFrame(drawGalaxyFrame);
    }

    whoamiAnimId = requestAnimationFrame(drawGalaxyFrame);
  }

  // ========================================================================
  // 3. SPOTLIGHT-ONLY LOCAL DOTS CANVAS
  // ========================================================================
  function stopSpotlightDotsFx() {
    if (spotAnimId) {
      cancelAnimationFrame(spotAnimId);
      spotAnimId = null;
    }
  }

  function startSpotlightDotsFx() {
    stopSpotlightDotsFx();
    const spotlightPanel = VIEWS.spotlight;
    if (!spotCanvas || !spotCtx || !spotlightPanel) return;

    const rect = spotlightPanel.getBoundingClientRect();
    spotCanvas.width = Math.max(260, Math.floor(rect.width));
    spotCanvas.height = Math.max(420, Math.floor(rect.height));

    spotDots = Array.from({ length: 28 }, () => ({
      x: Math.random() * spotCanvas.width,
      y: Math.random() * spotCanvas.height,
      r: 1.5 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -0.18 - Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.025,
    }));

    function drawDots() {
      if (currentView !== "spotlight") return;
      spotCtx.clearRect(0, 0, spotCanvas.width, spotCanvas.height);
      for (let i = 0; i < spotDots.length; i++) {
        const d = spotDots[i];
        d.x += d.vx;
        d.y += d.vy;
        d.phase += d.speed;
        if (d.y < -10) d.y = spotCanvas.height + 10;
        if (d.x < -10) d.x = spotCanvas.width + 10;
        if (d.x > spotCanvas.width + 10) d.x = -10;
        const glowAlpha = 0.24 + 0.52 * (0.5 + 0.5 * Math.sin(d.phase));
        spotCtx.beginPath();
        spotCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        spotCtx.fillStyle = `rgba(56, 189, 248, ${glowAlpha.toFixed(3)})`;
        spotCtx.fill();
      }
      spotAnimId = requestAnimationFrame(drawDots);
    }

    spotAnimId = requestAnimationFrame(drawDots);
  }

  // ========================================================================
  // 4. REALISTIC BI-DIRECTIONAL LIVE SCROLL CARD TRANSITION (UP & DOWN)
  // ========================================================================
  function updateScrollCardDepths() {
    if (!trackedScrollCards.length) return;
    const vh = window.innerHeight || 800;
    const centerY = vh * 0.5;

    for (let i = 0; i < trackedScrollCards.length; i++) {
      const el = trackedScrollCards[i];
      const rect = el.getBoundingClientRect();
      if (rect.height === 0) continue;

      const elemCenter = rect.top + rect.height * 0.5;
      // Normalized position from -1 (top edge) to 0 (viewport center) to +1 (bottom edge)
      const norm = Math.max(-1, Math.min(1, (elemCenter - centerY) / (vh * 0.62)));
      const focus = Math.max(0, 1 - Math.abs(norm));
      const tilt = (-norm * 3.2).toFixed(2);
      const shiftY = (norm * 10).toFixed(1);
      const lightPos = Math.round(50 - norm * 42);

      el.style.setProperty("--scroll-tilt", `${tilt}deg`);
      el.style.setProperty("--scroll-shift", `${shiftY}px`);
      el.style.setProperty("--scroll-focus", focus.toFixed(3));
      el.style.setProperty("--scroll-light-y", `${lightPos}%`);
    }
  }

  function handleWindowScroll() {
    const currentY = window.scrollY || window.pageYOffset || 0;
    if (Math.abs(currentY - lastScrollY) > 1) {
      scrollDirection = currentY > lastScrollY ? "down" : "up";
      lastScrollY = currentY;
    }

    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(() => {
        updateScrollCardDepths();
        scrollTicking = false;
      });
    }
  }

  window.addEventListener("scroll", handleWindowScroll, { passive: true });

  function initScrollTransitionsForActiveView() {
    if (scrollObserver) {
      scrollObserver.disconnect();
      scrollObserver = null;
    }

    const activePanel = VIEWS[currentView];
    if (!activePanel) {
      trackedScrollCards = [];
      return;
    }

    const cards = Array.from(activePanel.querySelectorAll(SCROLL_CARD_SELECTOR));
    trackedScrollCards = cards;
    if (!cards.length) return;

    const vh = window.innerHeight || 800;

    cards.forEach((card, idx) => {
      card.classList.add("scroll-live-card");
      card.style.setProperty("--scroll-stagger", `${Math.min(idx * 45, 220)}ms`);

      const rect = card.getBoundingClientRect();
      const isInitiallyVisible = rect.top < vh * 0.96 && rect.bottom > 0;

      card.classList.remove("is-scroll-above", "is-scroll-below", "is-scroll-visible");
      if (isInitiallyVisible) {
        card.classList.add("is-scroll-visible");
      } else if (rect.top >= vh * 0.96) {
        card.classList.add("is-scroll-below");
      } else {
        card.classList.add("is-scroll-above");
      }
    });

    if ("IntersectionObserver" in window) {
      scrollObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target;
            if (entry.isIntersecting) {
              el.classList.remove("is-scroll-below", "is-scroll-above");
              el.classList.add("is-scroll-visible");
              el.setAttribute("data-scroll-dir", scrollDirection);
            } else {
              el.classList.remove("is-scroll-visible");
              if (entry.boundingClientRect.top > 0) {
                // Exited off the bottom -> will glide up when scrolling down
                el.classList.remove("is-scroll-above");
                el.classList.add("is-scroll-below");
              } else {
                // Exited off the top -> will glide down realistically when scrolling back up
                el.classList.remove("is-scroll-below");
                el.classList.add("is-scroll-above");
              }
            }
          });
        },
        {
          threshold: [0.06, 0.2],
          rootMargin: "0px 0px -3% 0px",
        }
      );

      cards.forEach((card) => scrollObserver.observe(card));
    } else {
      cards.forEach((card) => card.classList.add("is-scroll-visible"));
    }

    body.classList.add("scroll-fx-ready");
    updateScrollCardDepths();
  }

  // ========================================================================
  // 5. MENU DRAWER & SMART STACK-BASED NAVIGATION
  // ========================================================================
  function openNavDrawer() {
    if (!navDrawer || !navDrawerBackdrop || !hamburgerBtn) return;
    navDrawerBackdrop.hidden = false;
    navDrawer.classList.add("is-open");
    navDrawer.setAttribute("aria-hidden", "false");
    hamburgerBtn.setAttribute("aria-expanded", "true");
  }

  function closeNavDrawer() {
    if (!navDrawer || !navDrawerBackdrop || !hamburgerBtn) return;
    navDrawer.classList.remove("is-open");
    navDrawer.setAttribute("aria-hidden", "true");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    navDrawerBackdrop.hidden = true;
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener("click", openNavDrawer);
  if (navDrawerClose) navDrawerClose.addEventListener("click", closeNavDrawer);
  if (navDrawerBackdrop) navDrawerBackdrop.addEventListener("click", closeNavDrawer);

  function clearTransitionTimers() {
    transitionTimers.forEach((id) => clearTimeout(id));
    transitionTimers = [];
  }

  function resetAllOverlays() {
    if (shutterStage) shutterStage.classList.remove("is-shuttering");
    if (whoamiUnveilStage) whoamiUnveilStage.classList.remove("is-unveiling");
    if (flightStage) flightStage.classList.remove("is-flying");
    if (spotlightCelebStage) spotlightCelebStage.classList.remove("is-celebrating");
    if (backBlueShineStage) backBlueShineStage.classList.remove("is-back-shining");
    if (mainEl) mainEl.classList.remove("is-card-shuttering", "is-card-back-shining");
  }

  function triggerPortalSweep(direction) {
    warpBoost = 4.2;
    if (!portalSweep) return;
    portalSweep.classList.remove(
      "is-sweeping-forward",
      "is-sweeping-backward",
      "is-sweeping-back-blue"
    );
    void portalSweep.offsetWidth;
    if (direction === "back-blue") {
      portalSweep.classList.add("is-sweeping-back-blue");
    } else {
      portalSweep.classList.add(
        direction === "forward" ? "is-sweeping-forward" : "is-sweeping-backward"
      );
    }
  }

  function updateHeaderUI() {
    if (activePageLabel) {
      activePageLabel.textContent = VIEW_TITLES[currentView] || "Home";
    }
    if (activePageIcon) {
      activePageIcon.innerHTML = VIEW_ICONS[currentView] || VIEW_ICONS.home;
    }

    const drawerHighlight =
      currentView === "spotlight"
        ? "achievements"
        : currentView === "thailand" || currentView === "malaysia"
        ? "countries"
        : currentView;

    navDrawerItems.forEach((item) => {
      item.classList.toggle(
        "active",
        item.getAttribute("data-nav-target") === drawerHighlight
      );
    });

    if (smartBackBtn && smartBackLabel) {
      if (currentView === "home") {
        smartBackBtn.hidden = true;
      } else {
        smartBackBtn.hidden = false;
        const prevId = navStack.length ? navStack[navStack.length - 1] : "home";
        smartBackLabel.textContent = "Back";
        smartBackBtn.title = "Back to " + (VIEW_TITLES[prevId] || "Home");
      }
    }
  }

  function runFastTypewriterForPanel(panelEl) {
    if (typewriterInterval) {
      clearInterval(typewriterInterval);
      typewriterInterval = null;
    }
    if (!panelEl) return;
    const copyEl = panelEl.querySelector(".typewriter-copy");
    if (!copyEl) return;

    const fullText = copyEl.getAttribute("data-full-text") || "";
    copyEl.textContent = "";
    const textSpan = document.createElement("span");
    const cursorSpan = document.createElement("span");
    cursorSpan.className = "typewriter-cursor";
    copyEl.appendChild(textSpan);
    copyEl.appendChild(cursorSpan);

    let index = 0;
    typewriterInterval = setInterval(() => {
      textSpan.textContent += fullText.charAt(index);
      index += 1;
      if (index >= fullText.length) {
        clearInterval(typewriterInterval);
        typewriterInterval = null;
        cursorSpan.style.display = "none";
      }
    }, 13);
  }

  function activateView(targetId, enterClass) {
    if (!VIEWS[targetId]) return;
    stopSpotlightDotsFx();
    stopWhoamiGalaxyFx();
    if (typewriterInterval) {
      clearInterval(typewriterInterval);
      typewriterInterval = null;
    }

    // Hide outer orbital/nebula/comet background on Who am I? (inner live galaxy only)
    // and hide outer comets on Media Spotlight
    body.classList.toggle("no-cosmic-comets", targetId === "spotlight" || targetId === "whoami");
    body.classList.toggle("whoami-clean-outer", targetId === "whoami");

    Object.entries(VIEWS).forEach(([key, panel]) => {
      if (!panel) return;
      const isTarget = key === targetId;
      panel.classList.remove(
        "active",
        "enter-from-shutter",
        "enter-from-whoami",
        "enter-from-back"
      );
      panel.setAttribute("aria-hidden", String(!isTarget));
      if (isTarget) {
        void panel.offsetWidth;
        panel.classList.add("active");
        if (enterClass) panel.classList.add(enterClass);
      }
    });

    currentView = targetId;
    updateHeaderUI();
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Initialize realistic bi-directional scroll transitions on the active view
    requestAnimationFrame(() => {
      initScrollTransitionsForActiveView();
    });

    if (targetId === "whoami") {
      setTimeout(startWhoamiGalaxyFx, 70);
    } else if (targetId === "spotlight") {
      const cardOneImg = document.querySelector('.photo-card[data-slot="0"] .achievement-img');
      if (cardOneImg && spotlightFeaturePhoto && cardOneImg.src) {
        spotlightFeaturePhoto.src = cardOneImg.src;
        spotlightFeaturePhoto.style.display = "block";
      }
      setTimeout(startSpotlightDotsFx, 70);
    } else if (targetId === "thailand" || targetId === "malaysia") {
      runFastTypewriterForPanel(VIEWS[targetId]);
    }
  }

  function navigateTo(targetId, options) {
    const opts = options || {};
    const transition = opts.transition || "standard";
    const pushHistory = opts.pushHistory !== false;
    const flightDest = opts.flightDest || "";

    closeNavDrawer();
    if (targetId === currentView) return;

    clearTransitionTimers();
    resetAllOverlays();

    if (pushHistory) {
      if (targetId === "home") {
        navStack = [];
      } else if (navStack[navStack.length - 1] !== currentView) {
        navStack.push(currentView);
      }
    }

    // 1. Dedicated Blue Shining Transition — EXCLUSIVELY for Back Navigation Across All Pages
    if (transition === "back") {
      warpBoost = 3.8;
      triggerPortalSweep("back-blue");

      if (mainEl) {
        void mainEl.offsetWidth;
        mainEl.classList.add("is-card-back-shining");
      }
      if (backBlueShineStage) {
        void backBlueShineStage.offsetWidth;
        backBlueShineStage.classList.add("is-back-shining");
      }

      transitionTimers.push(
        setTimeout(() => activateView(targetId, "enter-from-back"), 260)
      );
      transitionTimers.push(setTimeout(resetAllOverlays, 780));
      return;
    }

    // 2. Unique 3D Glass-Shutter & Kinetic Depth ("To know more?" -> Explore)
    if (transition === "shutter") {
      warpBoost = 6.0;
      if (mainEl) {
        void mainEl.offsetWidth;
        mainEl.classList.add("is-card-shuttering");
      }
      if (shutterStage) {
        void shutterStage.offsetWidth;
        shutterStage.classList.add("is-shuttering");
      }
      transitionTimers.push(
        setTimeout(() => activateView(targetId, "enter-from-shutter"), 580)
      );
      transitionTimers.push(setTimeout(resetAllOverlays, 1270));
      return;
    }

    // 3. Inspiring Cyan-White-Indigo Horizon Bloom ("Who am I?")
    if (transition === "whoami") {
      warpBoost = 4.8;
      if (whoamiUnveilStage) {
        void whoamiUnveilStage.offsetWidth;
        whoamiUnveilStage.classList.add("is-unveiling");
      }
      transitionTimers.push(
        setTimeout(() => activateView(targetId, "enter-from-whoami"), 560)
      );
      transitionTimers.push(setTimeout(resetAllOverlays, 1270));
      return;
    }

    // 4. Flight Transition (Thailand / Malaysia)
    if (transition === "flight") {
      warpBoost = 5.4;
      if (flightDestTag && flightDest) {
        flightDestTag.textContent = "FLYING → " + flightDest;
      }
      if (flightStage) {
        void flightStage.offsetWidth;
        flightStage.classList.add("is-flying");
      }
      transitionTimers.push(setTimeout(() => activateView(targetId, ""), 560));
      transitionTimers.push(setTimeout(resetAllOverlays, 1220));
      return;
    }

    // 5. Spotlight Celebration Transition
    if (transition === "spotlight") {
      if (spotlightCelebStage) {
        void spotlightCelebStage.offsetWidth;
        spotlightCelebStage.classList.add("is-celebrating");
      }
      transitionTimers.push(setTimeout(() => activateView(targetId, ""), 520));
      transitionTimers.push(setTimeout(resetAllOverlays, 1120));
      return;
    }

    // 6. Standard Forward Portal Sweep Transition
    triggerPortalSweep(targetId === "home" ? "backward" : "forward");
    activateView(targetId, "");
  }

  function goBack() {
    if (currentView === "home") return;
    const previousView = navStack.length ? navStack.pop() : "home";
    navigateTo(previousView, { transition: "back", pushHistory: false });
  }

  // Bind Navigation Events
  navTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-nav-target");
      if (!target) return;
      navigateTo(target, {
        transition: target === "whoami" ? "whoami" : "standard",
        pushHistory: true,
      });
    });
  });

  if (smartBackBtn) smartBackBtn.addEventListener("click", goBack);

  if (toKnowMoreBtn) {
    toKnowMoreBtn.addEventListener("click", () =>
      navigateTo("explore", { transition: "shutter", pushHistory: true })
    );
  }

  countryTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const country = btn.getAttribute("data-open-country");
      if (!country) return;
      navigateTo(country, {
        transition: "flight",
        pushHistory: true,
        flightDest: country.toUpperCase(),
      });
    });
  });

  spotlightTriggers.forEach((el) => {
    el.addEventListener("click", () =>
      navigateTo("spotlight", { transition: "spotlight", pushHistory: true })
    );
  });

  updateHeaderUI();

  // ========================================================================
  // 6. ADD NEW ACHIEVEMENT SECTION (SYNCED WITH BOTH ACHIEVEMENTS & EXPLORE)
  // ========================================================================
  const CUSTOM_ACH_KEY = "ebm-custom-achievements-v1";

  function loadCustomAchievements() {
    try {
      const raw = localStorage.getItem(CUSTOM_ACH_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomAchievements(list) {
    try {
      localStorage.setItem(CUSTOM_ACH_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function bindLightboxToFrame(frameEl, imgEl, titleText) {
    if (!frameEl || !imgEl || !lightbox || !lightboxImg) return;
    frameEl.addEventListener("click", () => {
      if (imgEl.style.display === "none" || !imgEl.src) return;
      lightboxImg.src = imgEl.src;
      if (lightboxCaption) lightboxCaption.textContent = titleText || "";
      lightbox.hidden = false;
    });
  }

  function buildCustomAchievementCard(item, allowDelete) {
    const fig = document.createElement("figure");
    fig.className = "photo-card photo-card--featured photo-card--custom";

    const frame = document.createElement("div");
    frame.className = "photo-frame";

    if (item.photo) {
      const img = document.createElement("img");
      img.src = item.photo;
      img.alt = item.title;
      img.className = "achievement-img";
      frame.appendChild(img);
      bindLightboxToFrame(frame, img, item.title);
    } else {
      const ph = document.createElement("div");
      ph.className = "photo-placeholder";
      ph.style.display = "flex";
      const phTitle = document.createElement("span");
      phTitle.className = "placeholder-title";
      phTitle.textContent = item.badge || "MILESTONE";
      ph.appendChild(phTitle);
      frame.appendChild(ph);
    }

    const badge = document.createElement("span");
    badge.className = "photo-badge";
    badge.textContent = item.badge || "Milestone";
    frame.appendChild(badge);

    const cap = document.createElement("figcaption");
    cap.className = "photo-caption";

    const h3 = document.createElement("h3");
    h3.textContent = item.title;
    cap.appendChild(h3);

    if (item.desc) {
      const p = document.createElement("p");
      p.textContent = item.desc;
      cap.appendChild(p);
    }

    if (allowDelete) {
      const row = document.createElement("div");
      row.className = "card-action-row";
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "custom-ach-delete";
      delBtn.textContent = "Remove";
      delBtn.addEventListener("click", () => {
        saveCustomAchievements(loadCustomAchievements().filter((x) => x.id !== item.id));
        renderCustomAchievements();
      });
      row.appendChild(delBtn);
      cap.appendChild(row);
    }

    fig.appendChild(frame);
    fig.appendChild(cap);
    return fig;
  }

  function renderCustomAchievements() {
    const items = loadCustomAchievements();

    if (achievementsCardsContainer) {
      achievementsCardsContainer
        .querySelectorAll(".photo-card--custom")
        .forEach((el) => el.remove());
      items.forEach((item) => {
        achievementsCardsContainer.appendChild(buildCustomAchievementCard(item, true));
      });
    }

    if (exploreAchievementsContainer) {
      exploreAchievementsContainer
        .querySelectorAll(".photo-card--custom")
        .forEach((el) => el.remove());
      items.forEach((item) => {
        exploreAchievementsContainer.appendChild(buildCustomAchievementCard(item, false));
      });
    }

    initScrollTransitionsForActiveView();
  }

  renderCustomAchievements();

  if (toggleAddAchBtn && addAchForm) {
    toggleAddAchBtn.addEventListener("click", () => {
      const isHidden = addAchForm.hidden;
      addAchForm.hidden = !isHidden;
      toggleAddAchBtn.setAttribute("aria-expanded", String(isHidden));
      toggleAddAchBtn.textContent = isHidden ? "Close" : "+ Add Photo";
    });
  }

  if (cancelAddAchBtn && addAchForm && toggleAddAchBtn) {
    cancelAddAchBtn.addEventListener("click", () => {
      addAchForm.hidden = true;
      addAchForm.reset();
      pendingNewAchImage = "";
      if (newAchPreview) newAchPreview.hidden = true;
      if (newAchDropText) newAchDropText.hidden = false;
      toggleAddAchBtn.setAttribute("aria-expanded", "false");
      toggleAddAchBtn.textContent = "+ Add Photo";
    });
  }

  if (newAchPhotoInput) {
    newAchPhotoInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        pendingNewAchImage = ev.target.result;
        if (newAchPreview) {
          newAchPreview.src = pendingNewAchImage;
          newAchPreview.hidden = false;
        }
        if (newAchDropText) newAchDropText.hidden = true;
      };
      reader.readAsDataURL(file);
    });
  }

  if (addAchForm) {
    addAchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = newAchTitleInput ? newAchTitleInput.value.trim() : "";
      if (!title) return;
      const badge =
        newAchBadgeInput && newAchBadgeInput.value.trim()
          ? newAchBadgeInput.value.trim()
          : "Milestone";
      const desc = newAchDescInput ? newAchDescInput.value.trim() : "";
      const list = loadCustomAchievements();
      list.push({ id: Date.now(), title, badge, desc, photo: pendingNewAchImage });
      saveCustomAchievements(list);
      renderCustomAchievements();
      addAchForm.reset();
      addAchForm.hidden = true;
      pendingNewAchImage = "";
      if (newAchPreview) newAchPreview.hidden = true;
      if (newAchDropText) newAchDropText.hidden = false;
      if (toggleAddAchBtn) {
        toggleAddAchBtn.setAttribute("aria-expanded", "false");
        toggleAddAchBtn.textContent = "+ Add Photo";
      }
    });
  }

  // ========================================================================
  // 7. PROFILE PREVIEW, LIGHTBOX, DESKTOP TILT, THEME & MAIN LOOP
  // ========================================================================
  if (profileInput && profileImg) {
    profileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        profileImg.src = ev.target.result;
        profileImg.style.display = "block";
        if (avatarFallback) avatarFallback.style.display = "none";
      };
      reader.readAsDataURL(file);
    });
  }

  document.querySelectorAll(".country-media-item").forEach((card) => {
    const imgEl = card.querySelector(".achievement-img");
    const frameEl = card.querySelector(".country-media-frame");
    const capEl = card.querySelector("figcaption");
    bindLightboxToFrame(frameEl, imgEl, capEl ? capEl.textContent : "");
  });

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxX) lightboxX.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) closeLightbox();
      else if (navDrawer && navDrawer.classList.contains("is-open")) closeNavDrawer();
      else if (currentView !== "home") goBack();
    }
  });

  function handlePointer(clientX, clientY) {
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.active = true;
    if (cardContainer && window.innerWidth > 680) {
      const rect = cardContainer.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      cardTilt.targetY = (relX - 0.5) * 4.2;
      cardTilt.targetX = (0.5 - relY) * 4.2;
      cardTilt.specX = relX * 100;
      cardTilt.specY = relY * 100;
    }
  }

  window.addEventListener(
    "pointermove",
    (e) => handlePointer(e.clientX, e.clientY),
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    pointer.active = false;
    cardTilt.targetX = 0;
    cardTilt.targetY = 0;
  });

  function animateLoop(timestamp) {
    const dtScale = lastMainTimestamp
      ? Math.min(2.2, (timestamp - lastMainTimestamp) / 16.67)
      : 1;
    lastMainTimestamp = timestamp;

    renderCosmicBackground(dtScale);

    if (cardContainer && window.innerWidth > 680) {
      const ease = Math.min(1, 0.08 * dtScale);
      cardTilt.currentX += (cardTilt.targetX - cardTilt.currentX) * ease;
      cardTilt.currentY += (cardTilt.targetY - cardTilt.currentY) * ease;
      cardContainer.style.setProperty("--tilt-x", `${cardTilt.currentX.toFixed(2)}deg`);
      cardContainer.style.setProperty("--tilt-y", `${cardTilt.currentY.toFixed(2)}deg`);
      cardContainer.style.setProperty("--spec-x", `${cardTilt.specX.toFixed(1)}%`);
      cardContainer.style.setProperty("--spec-y", `${cardTilt.specY.toFixed(1)}%`);
    }

    requestAnimationFrame(animateLoop);
  }

  requestAnimationFrame(animateLoop);

  try {
    if (localStorage.getItem("ebm-theme") === "light") {
      body.classList.add("light-theme");
    }
  } catch (e) {}

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      body.classList.toggle("light-theme");
      try {
        localStorage.setItem(
          "ebm-theme",
          body.classList.contains("light-theme") ? "light" : "dark"
        );
      } catch (e) {}
    });
  }
});
