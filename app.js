document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const mainEl = document.getElementById("main");
  const cardContainer = document.getElementById("tilt-card");
  const portalSweep = document.getElementById("portal-sweep");
  const spaceWarpStage = document.getElementById("space-warp-stage");
  const flightStage = document.getElementById("flight-transition-stage");
  const flightDestTag = document.getElementById("flight-dest-tag");
  const spotlightCelebStage = document.getElementById("spotlight-celeb-stage");

  // Views
  const homeView = document.getElementById("home-view");
  const achievementsView = document.getElementById("achievements-view");
  const countriesView = document.getElementById("countries-view");
  const connectView = document.getElementById("connect-view");

  // Top-Left 3-Line Navigation Drawer, Compact Home Chip & Active Page Indicator
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const topHomeBackBtn = document.getElementById("top-home-back-btn");
  const navDrawer = document.getElementById("nav-drawer");
  const navDrawerBackdrop = document.getElementById("nav-drawer-backdrop");
  const navDrawerClose = document.getElementById("nav-drawer-close");
  const activePageLabel = document.getElementById("active-page-label");
  const navDrawerItems = Array.from(document.querySelectorAll(".nav-drawer-item"));
  const navTriggers = Array.from(document.querySelectorAll("[data-nav-target]"));

  // Intro Sequence Elements ("It's me, your" -> "EMIL BENZ MATHEW")
  const preludePhrase = document.getElementById("prelude-phrase");
  const heroHeading = document.getElementById("hero-heading");
  const toKnowMoreBtn = document.getElementById("to-know-more-btn");

  // Profile Avatar Upload Preview
  const profileInput = document.getElementById("profile-file-input");
  const profileImg = document.getElementById("profile-photo-img");
  const avatarFallback = document.getElementById("avatar-fallback");

  // Solo Country & Spotlight Views
  const openThailandBtn = document.getElementById("open-thailand-story-btn");
  const openThailandFromAchBtn = document.getElementById("open-thailand-from-ach-btn");
  const closeThailandBtn = document.getElementById("close-thailand-story-btn");
  const thailandDrawer = document.getElementById("thailand-story-drawer");

  const openMalaysiaBtn = document.getElementById("open-malaysia-story-btn");
  const openMalaysiaFromAchBtn = document.getElementById("open-malaysia-from-ach-btn");
  const closeMalaysiaBtn = document.getElementById("close-malaysia-story-btn");
  const malaysiaDrawer = document.getElementById("malaysia-story-drawer");

  const mediaImageTrigger = document.getElementById("media-image-trigger");
  const openMediaSpotlightBtn = document.getElementById("open-media-spotlight-btn");
  const closeMediaSpotlightBtn = document.getElementById("close-media-spotlight-btn");
  const returnFromSpotlightBtn = document.getElementById("return-from-spotlight-btn");
  const mediaSpotlightDrawer = document.getElementById("media-spotlight-drawer");
  const spotlightFeaturePhoto = document.getElementById("spotlight-feature-photo");

  // Spotlight-Only Live Canvas FX
  const spotCanvas = document.getElementById("spotlight-fx-canvas");
  const spotCtx = spotCanvas ? spotCanvas.getContext("2d") : null;
  let spotDots = [];
  let spotAnimId = null;

  const returnCountriesBtns = Array.from(
    document.querySelectorAll("[data-return-countries]")
  );

  // Theme Toggle
  const themeToggleBtn = document.getElementById("theme-toggle");

  // Lightbox Modal
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxX = document.getElementById("lightbox-x");

  const PAGE_TITLES = {
    home: "Home",
    achievements: "Achievements",
    countries: "Countries Visit",
    connect: "Connect Me",
  };

  let currentPage = "home";
  let isWarping35s = false;
  let sequenceTimers = [];
  let warp35sTimers = [];
  let typewriterInterval = null;
  let countryPhotoTimers = [];
  let overlayRevealTimer = null;
  let warpBoost = 1;
  let lastScrollY = window.scrollY || 0;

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
  // 1. COSMIC SPACE, COMETS, SHOOTING STARS & CONSTELLATION CANVAS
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
    const speed = 4.2 + Math.random() * 4.5;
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

    const starCount = Math.min(115, Math.floor(area / 10500));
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

    const nodeCount = Math.min(46, Math.floor(area / 24000));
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

    warpBoost += (1 - warpBoost) * 0.035;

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
      tailGrad.addColorStop(
        0.28,
        `rgba(${coreRgb}, ${(c.alpha * 0.72).toFixed(3)})`
      );
      tailGrad.addColorStop(1, `rgba(${coreRgb}, 0)`);

      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = tailGrad;
      ctx.lineWidth = c.size * 1.35;
      ctx.lineCap = "round";
      ctx.stroke();

      const headHalo = ctx.createRadialGradient(
        c.x,
        c.y,
        0,
        c.x,
        c.y,
        c.size * 5.2
      );
      headHalo.addColorStop(0, `rgba(${starRgb}, ${c.alpha})`);
      headHalo.addColorStop(
        0.45,
        `rgba(${coreRgb}, ${(c.alpha * 0.45).toFixed(3)})`
      );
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
  // 2. TOP-LEFT 3-LINE MENU DRAWER, COMPACT HOME CHIP & PAGE NAVIGATION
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

  function setHeaderPageLabel(label) {
    if (activePageLabel) {
      activePageLabel.textContent = label;
    }
  }

  function updateTopHomeButtonVisibility(pageKey, hasSoloDrawerOpen = false) {
    if (!topHomeBackBtn) return;
    const showChip = pageKey !== "home" || hasSoloDrawerOpen;
    topHomeBackBtn.hidden = !showChip;
  }

  function triggerPortalSweep(direction = "forward") {
    warpBoost = 4.4;
    if (!portalSweep) return;
    portalSweep.classList.remove("is-sweeping-forward", "is-sweeping-backward");
    void portalSweep.offsetWidth;
    portalSweep.classList.add(
      direction === "forward" ? "is-sweeping-forward" : "is-sweeping-backward"
    );
  }

  function navigateToPage(targetPage, options = {}) {
    const {
      skipSweep = false,
      replayIntro = false,
      distantArrive = false,
    } = options;

    closeNavDrawer();
    closeSoloViews();

    const panels = {
      home: homeView,
      achievements: achievementsView,
      countries: countriesView,
      connect: connectView,
    };

    if (!skipSweep && targetPage !== currentPage) {
      triggerPortalSweep(targetPage === "home" ? "backward" : "forward");
    }

    Object.entries(panels).forEach(([key, panel]) => {
      if (!panel) return;
      const isTarget = key === targetPage;
      panel.classList.toggle("active", isTarget);
      panel.classList.remove("is-view-entering", "is-distant-arrive");
      panel.setAttribute("aria-hidden", String(!isTarget));
      if (isTarget) {
        void panel.offsetWidth;
        panel.classList.add("is-view-entering");
        if (distantArrive) {
          panel.classList.add("is-distant-arrive");
        }
      }
    });

    navDrawerItems.forEach((item) => {
      item.classList.toggle(
        "active",
        item.getAttribute("data-nav-target") === targetPage
      );
    });

    currentPage = targetPage;
    setHeaderPageLabel(PAGE_TITLES[targetPage] || "Home");
    updateTopHomeButtonVisibility(targetPage, false);
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (targetPage === "home" && replayIntro) {
      playIdentitySequence();
    }
    if (targetPage === "achievements") {
      setTimeout(updatePhotoScrollTransitions, 100);
    }
  }

  navTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-nav-target");
      if (target) {
        navigateToPage(target, { replayIntro: target === "home" });
      }
    });
  });

  if (topHomeBackBtn) {
    topHomeBackBtn.addEventListener("click", () =>
      navigateToPage("home", { replayIntro: true })
    );
  }

  // 3.5-Second Blur + Slow Space-Speed Pull + Screen Shake -> Distant Arrival of Trips & Achievements
  if (toKnowMoreBtn) {
    toKnowMoreBtn.addEventListener("click", () => {
      if (isWarping35s) return;
      isWarping35s = true;
      warpBoost = 6.2;

      warp35sTimers.forEach((id) => clearTimeout(id));
      warp35sTimers = [];

      if (mainEl) {
        mainEl.classList.remove("is-space-shaking");
        void mainEl.offsetWidth;
        mainEl.classList.add("is-space-shaking");
      }

      if (spaceWarpStage) {
        spaceWarpStage.classList.remove("is-warping-35s");
        void spaceWarpStage.offsetWidth;
        spaceWarpStage.classList.add("is-warping-35s");
      }

      // Switch to Achievements (Trips & Achievements) as the 3.5s warp completes
      warp35sTimers.push(
        setTimeout(() => {
          navigateToPage("achievements", {
            skipSweep: true,
            distantArrive: true,
          });
        }, 3150)
      );

      warp35sTimers.push(
        setTimeout(() => {
          if (mainEl) mainEl.classList.remove("is-space-shaking");
          if (spaceWarpStage) spaceWarpStage.classList.remove("is-warping-35s");
          isWarping35s = false;
        }, 3550)
      );
    });
  }

  // ========================================================================
  // 3. CINEMATIC SEQUENCE: "It's me, your" -> "EMIL BENZ MATHEW" -> STAGGERED BOXES
  // ========================================================================
  function clearSequenceTimers() {
    sequenceTimers.forEach((id) => clearTimeout(id));
    sequenceTimers = [];
  }

  function playIdentitySequence() {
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
      }, 280)
    );

    sequenceTimers.push(
      setTimeout(() => {
        heroHeading.classList.add("is-revealed");
      }, 1050)
    );
  }

  playIdentitySequence();

  // ========================================================================
  // 4. SPOTLIGHT-ONLY LIVE PARTICLE DOTS FX (Comets Hidden on Spotlight Page)
  // ========================================================================
  function stopSpotlightDotsFx() {
    if (spotAnimId) {
      cancelAnimationFrame(spotAnimId);
      spotAnimId = null;
    }
  }

  function startSpotlightDotsFx() {
    stopSpotlightDotsFx();
    if (!spotCanvas || !spotCtx || !mediaSpotlightDrawer) return;

    const rect = mediaSpotlightDrawer.getBoundingClientRect();
    spotCanvas.width = Math.max(260, Math.floor(rect.width));
    spotCanvas.height = Math.max(420, Math.floor(rect.height));

    spotDots = Array.from({ length: 28 }, () => ({
      x: Math.random() * spotCanvas.width,
      y: Math.random() * spotCanvas.height,
      r: 1.6 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.18 - Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.025,
    }));

    function drawDots() {
      if (!spotCanvas || !spotCtx || mediaSpotlightDrawer.hidden) return;
      spotCtx.clearRect(0, 0, spotCanvas.width, spotCanvas.height);

      for (let i = 0; i < spotDots.length; i++) {
        const d = spotDots[i];
        d.x += d.vx;
        d.y += d.vy;
        d.phase += d.speed;

        if (d.y < -10) d.y = spotCanvas.height + 10;
        if (d.x < -10) d.x = spotCanvas.width + 10;
        if (d.x > spotCanvas.width + 10) d.x = -10;

        const glowAlpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(d.phase));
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
  // 5. SOLO COUNTRY & SPOTLIGHT VIEWS + TRANSITIONS
  // ========================================================================
  function stopSoloTimers() {
    if (typewriterInterval) {
      clearInterval(typewriterInterval);
      typewriterInterval = null;
    }
    if (overlayRevealTimer) {
      clearTimeout(overlayRevealTimer);
      overlayRevealTimer = null;
    }
    countryPhotoTimers.forEach((id) => clearTimeout(id));
    countryPhotoTimers = [];
  }

  function triggerGenzFlight(destinationName) {
    warpBoost = 5.2;
    if (!flightStage) return;
    if (flightDestTag) {
      flightDestTag.textContent = `FLYING → ${destinationName}`;
    }
    flightStage.classList.remove("is-flying");
    void flightStage.offsetWidth;
    flightStage.classList.add("is-flying");
  }

  function triggerSpotlightCelebration() {
    if (!spotlightCelebStage) return;
    spotlightCelebStage.classList.remove("is-celebrating");
    void spotlightCelebStage.offsetWidth;
    spotlightCelebStage.classList.add("is-celebrating");
  }

  function runFastTypewriterForDrawer(drawerEl) {
    document
      .querySelectorAll(".country-photo-reveal")
      .forEach((el) => el.classList.remove("is-shown"));

    if (!drawerEl) return;
    const copyEl = drawerEl.querySelector(".typewriter-copy");
    const photoEls = Array.from(drawerEl.querySelectorAll(".country-photo-reveal"));

    if (copyEl) {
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
      }, 14);
    }

    photoEls.forEach((item, idx) => {
      countryPhotoTimers.push(
        setTimeout(() => {
          item.classList.add("is-shown");
        }, 180 + idx * 95)
      );
    });
  }

  function hideAllSoloDrawers() {
    stopSpotlightDotsFx();
    body.classList.remove("no-cosmic-comets");
    if (thailandDrawer) thailandDrawer.hidden = true;
    if (malaysiaDrawer) malaysiaDrawer.hidden = true;
    if (mediaSpotlightDrawer) mediaSpotlightDrawer.hidden = true;
    if (openThailandBtn) openThailandBtn.setAttribute("aria-expanded", "false");
    if (openMalaysiaBtn) openMalaysiaBtn.setAttribute("aria-expanded", "false");
  }

  function openSoloCountry(countryKey) {
    stopSoloTimers();
    hideAllSoloDrawers();

    // Ensure countriesView is active
    [homeView, achievementsView, countriesView, connectView].forEach((p) => {
      if (!p) return;
      const isC = p === countriesView;
      p.classList.toggle("active", isC);
      p.setAttribute("aria-hidden", String(!isC));
    });
    currentPage = "countries";

    const isMalaysia = countryKey === "malaysia";
    triggerGenzFlight(isMalaysia ? "MALAYSIA" : "THAILAND");

    overlayRevealTimer = setTimeout(() => {
      if (countriesView) countriesView.classList.add("is-country-solo");
      const targetDrawer = isMalaysia ? malaysiaDrawer : thailandDrawer;
      if (targetDrawer) {
        targetDrawer.hidden = false;
        setHeaderPageLabel(isMalaysia ? "Malaysia" : "Thailand");
        updateTopHomeButtonVisibility("countries", true);
        if (isMalaysia && openMalaysiaBtn) {
          openMalaysiaBtn.setAttribute("aria-expanded", "true");
        } else if (!isMalaysia && openThailandBtn) {
          openThailandBtn.setAttribute("aria-expanded", "true");
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
        runFastTypewriterForDrawer(targetDrawer);
      }
    }, 580);
  }

  function openMediaSpotlight() {
    stopSoloTimers();
    hideAllSoloDrawers();

    [homeView, achievementsView, countriesView, connectView].forEach((p) => {
      if (!p) return;
      const isA = p === achievementsView;
      p.classList.toggle("active", isA);
      p.setAttribute("aria-hidden", String(!isA));
    });
    currentPage = "achievements";

    const cardOneImg = document.querySelector('.photo-card[data-slot="0"] .achievement-img');
    if (cardOneImg && spotlightFeaturePhoto && cardOneImg.src) {
      spotlightFeaturePhoto.src = cardOneImg.src;
      spotlightFeaturePhoto.style.display = "block";
    }

    triggerSpotlightCelebration();

    overlayRevealTimer = setTimeout(() => {
      body.classList.add("no-cosmic-comets");
      if (achievementsView) achievementsView.classList.add("is-country-solo");
      if (mediaSpotlightDrawer) {
        mediaSpotlightDrawer.hidden = false;
        setHeaderPageLabel("Media Spotlight");
        updateTopHomeButtonVisibility("achievements", true);
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(startSpotlightDotsFx, 60);
      }
    }, 540);
  }

  function closeSoloViews() {
    stopSoloTimers();
    stopSpotlightDotsFx();
    body.classList.remove("no-cosmic-comets");
    if (flightStage) flightStage.classList.remove("is-flying");
    if (spotlightCelebStage) spotlightCelebStage.classList.remove("is-celebrating");
    hideAllSoloDrawers();
    if (achievementsView) achievementsView.classList.remove("is-country-solo");
    if (countriesView) countriesView.classList.remove("is-country-solo");
    setHeaderPageLabel(PAGE_TITLES[currentPage] || "Home");
    updateTopHomeButtonVisibility(currentPage, false);
    setTimeout(updatePhotoScrollTransitions, 80);
  }

  if (openThailandBtn) {
    openThailandBtn.addEventListener("click", () => openSoloCountry("thailand"));
  }
  if (openThailandFromAchBtn) {
    openThailandFromAchBtn.addEventListener("click", () => openSoloCountry("thailand"));
  }
  if (openMalaysiaBtn) {
    openMalaysiaBtn.addEventListener("click", () => openSoloCountry("malaysia"));
  }
  if (openMalaysiaFromAchBtn) {
    openMalaysiaFromAchBtn.addEventListener("click", () => openSoloCountry("malaysia"));
  }
  if (mediaImageTrigger) {
    mediaImageTrigger.addEventListener("click", openMediaSpotlight);
  }
  if (openMediaSpotlightBtn) {
    openMediaSpotlightBtn.addEventListener("click", openMediaSpotlight);
  }
  if (closeThailandBtn) {
    closeThailandBtn.addEventListener("click", closeSoloViews);
  }
  if (closeMalaysiaBtn) {
    closeMalaysiaBtn.addEventListener("click", closeSoloViews);
  }
  if (closeMediaSpotlightBtn) {
    closeMediaSpotlightBtn.addEventListener("click", closeSoloViews);
  }
  if (returnFromSpotlightBtn) {
    returnFromSpotlightBtn.addEventListener("click", closeSoloViews);
  }
  returnCountriesBtns.forEach((btn) => {
    btn.addEventListener("click", closeSoloViews);
  });

  // ========================================================================
  // 6. NORMAL-SPEED UP/DOWN SWIPE TRANSITION FOR PHOTO BOXES
  // ========================================================================
  const scrollPhotoBoxes = Array.from(document.querySelectorAll(".scroll-photo-box"));
  let scrollFrameId = null;

  function updatePhotoScrollTransitions() {
    if (
      !achievementsView ||
      !achievementsView.classList.contains("active") ||
      achievementsView.classList.contains("is-country-solo")
    ) {
      return;
    }

    const currentY = window.scrollY || 0;
    const scrollingDown = currentY >= lastScrollY;
    lastScrollY = currentY;

    const vh = window.innerHeight || document.documentElement.clientHeight;

    scrollPhotoBoxes.forEach((box, idx) => {
      const rect = box.getBoundingClientRect();
      const isInView = rect.top < vh * 0.9 && rect.bottom > vh * 0.1;

      box.style.setProperty("--swipe-y", scrollingDown ? "26px" : "-26px");
      box.style.transitionDelay = isInView ? `${idx * 0.05}s` : "0s";

      if (isInView) {
        box.classList.add("is-scroll-visible");
      } else {
        box.classList.remove("is-scroll-visible");
      }
    });
  }

  function scheduleScrollUpdate() {
    if (scrollFrameId) return;
    scrollFrameId = requestAnimationFrame(() => {
      scrollFrameId = null;
      updatePhotoScrollTransitions();
    });
  }

  if ("IntersectionObserver" in window && scrollPhotoBoxes.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (achievementsView && achievementsView.classList.contains("is-country-solo")) {
          return;
        }
        const currentY = window.scrollY || 0;
        const scrollingDown = currentY >= lastScrollY;
        lastScrollY = currentY;

        entries.forEach((entry) => {
          const idx = scrollPhotoBoxes.indexOf(entry.target);
          entry.target.style.setProperty(
            "--swipe-y",
            scrollingDown ? "26px" : "-26px"
          );
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${Math.max(0, idx) * 0.05}s`;
            entry.target.classList.add("is-scroll-visible");
          } else {
            entry.target.style.transitionDelay = "0s";
            entry.target.classList.remove("is-scroll-visible");
          }
        });
      },
      {
        root: null,
        threshold: 0.16,
        rootMargin: "-4% 0px -4% 0px",
      }
    );

    scrollPhotoBoxes.forEach((box) => observer.observe(box));
  }

  window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
  window.addEventListener("resize", scheduleScrollUpdate, { passive: true });

  // ========================================================================
  // 7. PROFILE PHOTO LOCAL PREVIEW (profile.jpg)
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

  // ========================================================================
  // 8. ACHIEVEMENT PHOTO PREVIEW & LIGHTBOX
  // ========================================================================
  document
    .querySelectorAll('.photo-card:not([data-slot="0"]), .country-media-item')
    .forEach((card) => {
      const fileInput = card.querySelector(".photo-file-input");
      const imgEl = card.querySelector(".achievement-img");
      const placeholderEl = card.querySelector(".photo-placeholder");
      const frameEl = card.querySelector(".photo-frame, .country-media-frame");
      const titleEl = card.querySelector("h3, figcaption");

      if (fileInput && imgEl) {
        fileInput.addEventListener("change", (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            imgEl.src = ev.target.result;
            imgEl.style.display = "block";
            if (placeholderEl) placeholderEl.style.display = "none";
          };
          reader.readAsDataURL(file);
        });
      }

      if (frameEl && imgEl && lightbox && lightboxImg) {
        frameEl.addEventListener("click", () => {
          if (imgEl.style.display === "none" || !imgEl.complete) return;
          lightboxImg.src = imgEl.src;
          if (lightboxCaption && titleEl) {
            lightboxCaption.textContent = titleEl.textContent;
          }
          lightbox.hidden = false;
        });
      }
    });

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxX) lightboxX.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeNavDrawer();
      closeSoloViews();
    }
  });

  // ========================================================================
  // 9. POINTER / TOUCH PARALLAX & ANIMATION LOOP
  // ========================================================================
  function handlePointer(clientX, clientY) {
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.active = true;

    if (cardContainer && window.innerWidth > 640 && !isWarping35s) {
      const rect = cardContainer.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

      cardTilt.targetY = (relX - 0.5) * 4.4;
      cardTilt.targetX = (0.5 - relY) * 4.4;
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

    if (cardContainer && !isWarping35s) {
      cardTilt.currentX += (cardTilt.targetX - cardTilt.currentX) * 0.08;
      cardTilt.currentY += (cardTilt.targetY - cardTilt.currentY) * 0.08;
      cardContainer.style.setProperty(
        "--tilt-x",
        `${cardTilt.currentX.toFixed(2)}deg`
      );
      cardContainer.style.setProperty(
        "--tilt-y",
        `${cardTilt.currentY.toFixed(2)}deg`
      );
      cardContainer.style.setProperty(
        "--spec-x",
        `${cardTilt.specX.toFixed(1)}%`
      );
      cardContainer.style.setProperty(
        "--spec-y",
        `${cardTilt.specY.toFixed(1)}%`
      );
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
      const currentTheme = body.classList.contains("light-theme")
        ? "light"
        : "dark";
      localStorage.setItem("ebm-theme", currentTheme);
    });
  }
});
