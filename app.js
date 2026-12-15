document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const mainEl = document.getElementById("main");
  const cardContainer = document.getElementById("tilt-card");
  const portalSweep = document.getElementById("portal-sweep");

  // Transition Overlays
  const jumpApertureStage = document.getElementById("jump-aperture-stage");
  const whoamiUnveilStage = document.getElementById("whoami-unveil-stage");
  const flightStage = document.getElementById("flight-transition-stage");
  const flightDestTag = document.getElementById("flight-dest-tag");
  const spotlightCelebStage = document.getElementById("spotlight-celeb-stage");

  // Flat View Panels (Zero Blank-Screen Architecture)
  const VIEWS = {
    home: document.getElementById("home-view"),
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
    whoami: "Who am I?",
    achievements: "Achievements",
    spotlight: "Media Spotlight",
    countries: "Countries Visit",
    thailand: "Thailand",
    malaysia: "Malaysia",
    connect: "Connect Me",
  };

  // Top Header & Stylish 3-Line Menu Drawer
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const smartBackBtn = document.getElementById("smart-back-btn");
  const smartBackLabel = document.getElementById("smart-back-label");
  const navDrawer = document.getElementById("nav-drawer");
  const navDrawerBackdrop = document.getElementById("nav-drawer-backdrop");
  const navDrawerClose = document.getElementById("nav-drawer-close");
  const activePageLabel = document.getElementById("active-page-label");
  const navDrawerItems = Array.from(document.querySelectorAll(".nav-drawer-item"));
  const navTriggers = Array.from(document.querySelectorAll("[data-nav-target]"));

  // Home Intro & CTA
  const preludePhrase = document.getElementById("prelude-phrase");
  const heroHeading = document.getElementById("hero-heading");
  const toKnowMoreBtn = document.getElementById("to-know-more-btn");

  // Profile Avatar Upload Preview
  const profileInput = document.getElementById("profile-file-input");
  const profileImg = document.getElementById("profile-photo-img");
  const avatarFallback = document.getElementById("avatar-fallback");

  // Sub-page Triggers
  const mediaImageTrigger = document.getElementById("media-image-trigger");
  const openMediaSpotlightBtn = document.getElementById("open-media-spotlight-btn");
  const openThailandBtn = document.getElementById("open-thailand-story-btn");
  const openMalaysiaBtn = document.getElementById("open-malaysia-story-btn");
  const spotlightFeaturePhoto = document.getElementById("spotlight-feature-photo");

  // Extensible Add New Achievement Elements
  const achievementsCardsContainer = document.getElementById("achievements-cards-container");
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

  // Local Canvases (Spotlight Dots & Who Am I Executive Background)
  const spotCanvas = document.getElementById("spotlight-fx-canvas");
  const spotCtx = spotCanvas ? spotCanvas.getContext("2d") : null;
  let spotDots = [];
  let spotAnimId = null;

  const whoamiCanvas = document.getElementById("whoami-fx-canvas");
  const whoamiCtx = whoamiCanvas ? whoamiCanvas.getContext("2d") : null;
  let whoamiStreaks = [];
  let whoamiNodes = [];
  let whoamiAnimId = null;

  // Theme & Lightbox
  const themeToggleBtn = document.getElementById("theme-toggle");
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxX = document.getElementById("lightbox-x");

  // Navigation Stack State
  let currentView = "home";
  let navStack = []; // Stores previous view IDs for exact step-by-step Back
  let transitionTimers = [];
  let sequenceTimers = [];
  let typewriterInterval = null;
  let warpBoost = 1;

  // Pointer & 3D Tilt State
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
  // 1. COSMIC SPACE, COMETS & CONSTELLATION CANVAS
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

  function createComet(randomStart = false) {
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
      if (currentView === "whoami") startWhoamiBgFx();
      if (currentView === "spotlight") startSpotlightDotsFx();
    });
  }

  window.addEventListener(
    "pointerdown",
    (e) => {
      if (body.classList.contains("no-cosmic-comets")) return;
      tapRipples.push({ x: e.clientX, y: e.clientY, radius: 6, alpha: 0.72 });
      const c = createComet(false);
      c.y = Math.max(-40, e.clientY - 160);
      comets.push(c);
      if (comets.length > 9) comets.shift();
    },
    { passive: true }
  );

  function renderCosmicBackground() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (body.classList.contains("no-cosmic-comets")) {
      return;
    }

    const isLight = body.classList.contains("light-theme");
    const starRgb = isLight ? "37, 99, 235" : "255, 255, 255";
    const sapphireRgb = isLight ? "37, 99, 235" : "56, 189, 248";
    const indigoRgb = isLight ? "79, 70, 229" : "129, 140, 248";

    warpBoost += (1 - warpBoost) * 0.045;

    for (let i = 0; i < deepStars.length; i++) {
      const s = deepStars[i];
      s.x += s.driftX * warpBoost;
      s.y += s.driftY * warpBoost;
      s.twinklePhase += s.twinkleSpeed;

      if (s.y < 0) s.y = canvas.height;
      if (s.x < 0) s.x = canvas.width;
      if (s.x > canvas.width) s.x = 0;

      const twinkle = 0.55 + 0.45 * Math.sin(s.twinklePhase);
      const alpha = s.baseAlpha * twinkle;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${starRgb}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    for (let i = 0; i < constellationNodes.length; i++) {
      const p = constellationNodes[i];
      p.x += p.vx * warpBoost;
      p.y += p.vy * warpBoost;

      if (p.x > canvas.width) p.x = 0;
      if (p.x < 0) p.x = canvas.width;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      if (pointer.active) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145 && dist > 1) {
          p.x -= (dx / dist) * 0.22;
          p.y -= (dy / dist) * 0.22;
        }
      }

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
      c.x += c.vx * warpBoost;
      c.y += c.vy * warpBoost;

      const speedMag = Math.hypot(c.vx, c.vy) || 1;
      const dirX = c.vx / speedMag;
      const dirY = c.vy / speedMag;
      const tailX = c.x - dirX * c.tailLen * (0.85 + warpBoost * 0.22);
      const tailY = c.y - dirY * c.tailLen * (0.85 + warpBoost * 0.22);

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
      r.radius += 4;
      r.alpha *= 0.93;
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
  // 2. WHO AM I? ANIMATED YOUNG BUSINESSMAN BACKGROUND CANVAS
  // ========================================================================
  function stopWhoamiBgFx() {
    if (whoamiAnimId) {
      cancelAnimationFrame(whoamiAnimId);
      whoamiAnimId = null;
    }
  }

  function startWhoamiBgFx() {
    stopWhoamiBgFx();
    const whoamiPanel = VIEWS.whoami;
    if (!whoamiCanvas || !whoamiCtx || !whoamiPanel) return;

    const rect = whoamiPanel.getBoundingClientRect();
    whoamiCanvas.width = Math.max(280, Math.floor(rect.width));
    whoamiCanvas.height = Math.max(460, Math.floor(rect.height));

    // Upward rising executive ambition streaks (gold & sapphire)
    whoamiStreaks = Array.from({ length: 16 }, () => ({
      x: Math.random() * whoamiCanvas.width,
      y: Math.random() * whoamiCanvas.height,
      len: 42 + Math.random() * 75,
      speed: 0.45 + Math.random() * 0.75,
      gold: Math.random() > 0.42,
      alpha: 0.14 + Math.random() * 0.24,
    }));

    // Subtle ascending data/growth nodes
    whoamiNodes = Array.from({ length: 22 }, () => ({
      x: Math.random() * whoamiCanvas.width,
      y: Math.random() * whoamiCanvas.height,
      r: 1.4 + Math.random() * 2.1,
      vy: -0.22 - Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.2,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.5,
    }));

    function drawWhoamiFrame() {
      if (currentView !== "whoami") return;
      const w = whoamiCanvas.width;
      const h = whoamiCanvas.height;
      whoamiCtx.clearRect(0, 0, w, h);

      const isLight = body.classList.contains("light-theme");
      const goldRgb = isLight ? "180, 83, 9" : "245, 196, 81";
      const blueRgb = isLight ? "37, 99, 235" : "56, 189, 248";

      // Rising vertical ambition light beams
      for (let i = 0; i < whoamiStreaks.length; i++) {
        const s = whoamiStreaks[i];
        s.y -= s.speed;
        if (s.y + s.len < 0) {
          s.y = h + 20;
          s.x = Math.random() * w;
        }
        const rgb = s.gold ? goldRgb : blueRgb;
        const grad = whoamiCtx.createLinearGradient(s.x, s.y, s.x, s.y + s.len);
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.5, `rgba(${rgb}, ${s.alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        whoamiCtx.beginPath();
        whoamiCtx.moveTo(s.x, s.y);
        whoamiCtx.lineTo(s.x, s.y + s.len);
        whoamiCtx.strokeStyle = grad;
        whoamiCtx.lineWidth = 1.4;
        whoamiCtx.stroke();
      }

      // Floating glowing nodes & subtle growth connectors
      for (let i = 0; i < whoamiNodes.length; i++) {
        const n = whoamiNodes[i];
        n.x += n.vx;
        n.y += n.vy;
        n.phase += 0.022;

        if (n.y < -10) {
          n.y = h + 10;
          n.x = Math.random() * w;
        }
        if (n.x < 0) n.x = w;
        if (n.x > w) n.x = 0;

        const rgb = n.gold ? goldRgb : blueRgb;
        const a = 0.22 + 0.4 * (0.5 + 0.5 * Math.sin(n.phase));

        whoamiCtx.beginPath();
        whoamiCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        whoamiCtx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
        whoamiCtx.fill();

        for (let j = i + 1; j < whoamiNodes.length; j++) {
          const n2 = whoamiNodes[j];
          const dist = Math.hypot(n.x - n2.x, n.y - n2.y);
          if (dist < 105) {
            const lineA = (1 - dist / 105) * 0.11;
            whoamiCtx.beginPath();
            whoamiCtx.moveTo(n.x, n.y);
            whoamiCtx.lineTo(n2.x, n2.y);
            whoamiCtx.strokeStyle = `rgba(${goldRgb}, ${lineA.toFixed(3)})`;
            whoamiCtx.lineWidth = 0.7;
            whoamiCtx.stroke();
          }
        }
      }

      whoamiAnimId = requestAnimationFrame(drawWhoamiFrame);
    }

    whoamiAnimId = requestAnimationFrame(drawWhoamiFrame);
  }

  // ========================================================================
  // 3. SPOTLIGHT-ONLY LIVE PARTICLE DOTS FX (NO COMETS)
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
        spotCtx.shadowColor = "rgba(56, 189, 248, 0.85)";
        spotCtx.shadowBlur = 8;
        spotCtx.fill();
      }
      spotCtx.shadowBlur = 0;

      spotAnimId = requestAnimationFrame(drawDots);
    }

    spotAnimId = requestAnimationFrame(drawDots);
  }

  // ========================================================================
  // 4. STYLISH 3-LINE MENU DRAWER CONTROLS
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

  // ========================================================================
  // 5. SMART STACK-BASED NAVIGATION & FEELABLE TRANSITION ENGINE
  // ========================================================================
  function clearTransitionTimers() {
    transitionTimers.forEach((id) => clearTimeout(id));
    transitionTimers = [];
  }

  function resetAllOverlays() {
    if (jumpApertureStage) jumpApertureStage.classList.remove("is-jumping");
    if (whoamiUnveilStage) whoamiUnveilStage.classList.remove("is-unveiling");
    if (flightStage) flightStage.classList.remove("is-flying");
    if (spotlightCelebStage) spotlightCelebStage.classList.remove("is-celebrating");
    if (mainEl) mainEl.classList.remove("is-card-jumping");
  }

  function triggerPortalSweep(direction = "forward") {
    warpBoost = 4.2;
    if (!portalSweep) return;
    portalSweep.classList.remove("is-sweeping-forward", "is-sweeping-backward");
    void portalSweep.offsetWidth;
    portalSweep.classList.add(
      direction === "forward" ? "is-sweeping-forward" : "is-sweeping-backward"
    );
  }

  function updateHeaderUI() {
    if (activePageLabel) {
      activePageLabel.textContent = VIEW_TITLES[currentView] || "Home";
    }

    // Highlight active top-level drawer item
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

    // Smart Back Button visibility & dynamic classy label
    if (smartBackBtn && smartBackLabel) {
      if (currentView === "home") {
        smartBackBtn.hidden = true;
      } else {
        smartBackBtn.hidden = false;
        const prevId = navStack.length ? navStack[navStack.length - 1] : "home";
        smartBackLabel.textContent = "Back";
        smartBackBtn.title = `Back to ${VIEW_TITLES[prevId] || "Home"}`;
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

  function activateView(targetId, enterClass = "") {
    if (!VIEWS[targetId]) return;

    // Clean up local FX from previous view
    stopSpotlightDotsFx();
    stopWhoamiBgFx();
    if (typewriterInterval) {
      clearInterval(typewriterInterval);
      typewriterInterval = null;
    }

    // Hide cosmic comets strictly when inside Media Spotlight
    if (targetId === "spotlight") {
      body.classList.add("no-cosmic-comets");
    } else {
      body.classList.remove("no-cosmic-comets");
    }

    Object.entries(VIEWS).forEach(([key, panel]) => {
      if (!panel) return;
      const isTarget = key === targetId;
      panel.classList.remove("active", "enter-from-jump", "enter-from-back");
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

    // Start view-specific effects
    if (targetId === "home") {
      playIdentitySequence();
    } else if (targetId === "whoami") {
      setTimeout(startWhoamiBgFx, 60);
    } else if (targetId === "spotlight") {
      const cardOneImg = document.querySelector('.photo-card[data-slot="0"] .achievement-img');
      if (cardOneImg && spotlightFeaturePhoto && cardOneImg.src) {
        spotlightFeaturePhoto.src = cardOneImg.src;
        spotlightFeaturePhoto.style.display = "block";
      }
      setTimeout(startSpotlightDotsFx, 60);
    } else if (targetId === "thailand" || targetId === "malaysia") {
      runFastTypewriterForPanel(VIEWS[targetId]);
    }
  }

  function navigateTo(targetId, options = {}) {
    const {
      transition = "standard",
      pushHistory = true,
      flightDest = "",
    } = options;

    closeNavDrawer();
    if (targetId === currentView) return;

    clearTransitionTimers();
    resetAllOverlays();

    if (pushHistory) {
      if (targetId === "home") {
        navStack = [];
      } else {
        if (navStack[navStack.length - 1] !== currentView) {
          navStack.push(currentView);
        }
      }
    }

    // 1. Mind-Blowing "To know more?" Prism-Aperture Jump
    if (transition === "jump") {
      warpBoost = 6.2;
      if (mainEl) {
        void mainEl.offsetWidth;
        mainEl.classList.add("is-card-jumping");
      }
      if (jumpApertureStage) {
        void jumpApertureStage.offsetWidth;
        jumpApertureStage.classList.add("is-jumping");
      }

      transitionTimers.push(
        setTimeout(() => {
          activateView(targetId, "enter-from-jump");
        }, 560)
      );

      transitionTimers.push(
        setTimeout(() => {
          resetAllOverlays();
        }, 1220)
      );
      return;
    }

    // 2. Classy "Who am I?" Executive Horizon Unveil
    if (transition === "whoami") {
      warpBoost = 4.6;
      if (whoamiUnveilStage) {
        void whoamiUnveilStage.offsetWidth;
        whoamiUnveilStage.classList.add("is-unveiling");
      }

      transitionTimers.push(
        setTimeout(() => {
          activateView(targetId);
        }, 460)
      );

      transitionTimers.push(
        setTimeout(() => {
          resetAllOverlays();
        }, 1020)
      );
      return;
    }

    // 3. Flight Travel Transition (Thailand / Malaysia)
    if (transition === "flight") {
      warpBoost = 5.4;
      if (flightDestTag && flightDest) {
        flightDestTag.textContent = `FLYING → ${flightDest}`;
      }
      if (flightStage) {
        void flightStage.offsetWidth;
        flightStage.classList.add("is-flying");
      }

      transitionTimers.push(
        setTimeout(() => {
          activateView(targetId);
        }, 560)
      );

      transitionTimers.push(
        setTimeout(() => {
          resetAllOverlays();
        }, 1220)
      );
      return;
    }

    // 4. Spotlight Celebration Transition
    if (transition === "spotlight") {
      if (spotlightCelebStage) {
        void spotlightCelebStage.offsetWidth;
        spotlightCelebStage.classList.add("is-celebrating");
      }

      transitionTimers.push(
        setTimeout(() => {
          activateView(targetId);
        }, 520)
      );

      transitionTimers.push(
        setTimeout(() => {
          resetAllOverlays();
        }, 1120)
      );
      return;
    }

    // 5. Feelable Back Transition
    if (transition === "back") {
      triggerPortalSweep("backward");
      activateView(targetId, "enter-from-back");
      return;
    }

    // 6. Standard Feelable Portal Sweep Transition
    triggerPortalSweep(targetId === "home" ? "backward" : "forward");
    activateView(targetId);
  }

  function goBack() {
    if (currentView === "home") return;
    const previousView = navStack.length ? navStack.pop() : "home";
    navigateTo(previousView, { transition: "back", pushHistory: false });
  }

  // Bind Navigation Triggers
  navTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-nav-target");
      if (!target) return;
      const transType = target === "whoami" ? "whoami" : "standard";
      navigateTo(target, { transition: transType, pushHistory: true });
    });
  });

  if (smartBackBtn) {
    smartBackBtn.addEventListener("click", goBack);
  }

  if (toKnowMoreBtn) {
    toKnowMoreBtn.addEventListener("click", () => {
      navigateTo("achievements", { transition: "jump", pushHistory: true });
    });
  }

  if (mediaImageTrigger) {
    mediaImageTrigger.addEventListener("click", () => {
      navigateTo("spotlight", { transition: "spotlight", pushHistory: true });
    });
  }

  if (openMediaSpotlightBtn) {
    openMediaSpotlightBtn.addEventListener("click", () => {
      navigateTo("spotlight", { transition: "spotlight", pushHistory: true });
    });
  }

  if (openThailandBtn) {
    openThailandBtn.addEventListener("click", () => {
      navigateTo("thailand", {
        transition: "flight",
        pushHistory: true,
        flightDest: "THAILAND",
      });
    });
  }

  if (openMalaysiaBtn) {
    openMalaysiaBtn.addEventListener("click", () => {
      navigateTo("malaysia", {
        transition: "flight",
        pushHistory: true,
        flightDest: "MALAYSIA",
      });
    });
  }

  // ========================================================================
  // 6. HOME CINEMATIC IDENTITY SEQUENCE
  // ========================================================================
  function clearSequenceTimers() {
    sequenceTimers.forEach((id) => clearTimeout(id));
    sequenceTimers = [];
  }

  function playIdentitySequence() {
    const homeView = VIEWS.home;
    if (!preludePhrase || !heroHeading || !homeView) return;

    clearSequenceTimers();
    preludePhrase.classList.remove("is-visible");
    heroHeading.classList.remove("is-revealed");
    homeView.classList.remove("is-sequence-running");

    void homeView.offsetWidth;
    homeView.classList.add("is-sequence-running");

    preludePhrase.textContent = "It's me, your";
    sequenceTimers.push(
      setTimeout(() => {
        preludePhrase.classList.add("is-visible");
      }, 260)
    );

    sequenceTimers.push(
      setTimeout(() => {
        heroHeading.classList.add("is-revealed");
      }, 980)
    );
  }

  playIdentitySequence();
  updateHeaderUI();

  // ========================================================================
  // 7. EXTENSIBLE "ADD NEW ACHIEVEMENT" SECTION (LOCAL PERSISTENCE)
  // ========================================================================
  const CUSTOM_ACH_KEY = "ebm-custom-achievements-v1";

  function loadCustomAchievements() {
    try {
      const raw = localStorage.getItem(CUSTOM_ACH_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCustomAchievements(list) {
    try {
      localStorage.setItem(CUSTOM_ACH_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota errors
    }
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

  function renderCustomAchievements() {
    if (!achievementsCardsContainer) return;
    achievementsCardsContainer
      .querySelectorAll(".photo-card--custom")
      .forEach((el) => el.remove());

    const items = loadCustomAchievements();
    items.forEach((item) => {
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
        ph.innerHTML = `<span class="placeholder-title">${item.badge || "MILESTONE"}</span>`;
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

      const row = document.createElement("div");
      row.className = "card-action-row";

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "custom-ach-delete";
      delBtn.textContent = "Remove";
      delBtn.addEventListener("click", () => {
        const updated = loadCustomAchievements().filter((x) => x.id !== item.id);
        saveCustomAchievements(updated);
        renderCustomAchievements();
      });
      row.appendChild(delBtn);
      cap.appendChild(row);

      fig.appendChild(frame);
      fig.appendChild(cap);
      achievementsCardsContainer.appendChild(fig);
    });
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

      const badge = newAchBadgeInput && newAchBadgeInput.value.trim()
        ? newAchBadgeInput.value.trim()
        : "Milestone";
      const desc = newAchDescInput ? newAchDescInput.value.trim() : "";

      const list = loadCustomAchievements();
      list.push({
        id: Date.now(),
        title,
        badge,
        desc,
        photo: pendingNewAchImage,
      });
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
  // 8. PROFILE PHOTO PREVIEW & COUNTRY PHOTO LIGHTBOX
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
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      } else if (navDrawer && navDrawer.classList.contains("is-open")) {
        closeNavDrawer();
      } else if (currentView !== "home") {
        goBack();
      }
    }
  });

  // ========================================================================
  // 9. POINTER PARALLAX & MAIN ANIMATION LOOP
  // ========================================================================
  function handlePointer(clientX, clientY) {
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.active = true;

    if (cardContainer && window.innerWidth > 640) {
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

  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches && e.touches[0]) {
        handlePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    pointer.active = false;
    cardTilt.targetX = 0;
    cardTilt.targetY = 0;
  });

  function animateLoop() {
    renderCosmicBackground();

    if (cardContainer) {
      cardTilt.currentX += (cardTilt.targetX - cardTilt.currentX) * 0.08;
      cardTilt.currentY += (cardTilt.targetY - cardTilt.currentY) * 0.08;
      cardContainer.style.setProperty("--tilt-x", `${cardTilt.currentX.toFixed(2)}deg`);
      cardContainer.style.setProperty("--tilt-y", `${cardTilt.currentY.toFixed(2)}deg`);
      cardContainer.style.setProperty("--spec-x", `${cardTilt.specX.toFixed(1)}%`);
      cardContainer.style.setProperty("--spec-y", `${cardTilt.specY.toFixed(1)}%`);
    }

    requestAnimationFrame(animateLoop);
  }

  requestAnimationFrame(animateLoop);

  // ========================================================================
  // 10. DARK / LIGHT THEME PERSISTENCE
  // ========================================================================
  const savedTheme = localStorage.getItem("ebm-theme");
  if (savedTheme === "light") {
    body.classList.add("light-theme");
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      body.classList.toggle("light-theme");
      const currentTheme = body.classList.contains("light-theme") ? "light" : "dark";
      localStorage.setItem("ebm-theme", currentTheme);
    });
  }
});
