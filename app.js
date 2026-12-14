document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const cardContainer = document.getElementById("tilt-card");
  const portalSweep = document.getElementById("portal-sweep");
  const homeView = document.getElementById("home-view");
  const achievementsView = document.getElementById("achievements-view");

  // Intro Sequence Elements ("It's me, your" -> "EMIL BENZ MATHEW")
  const preludePhrase = document.getElementById("prelude-phrase");
  const heroHeading = document.getElementById("hero-heading");

  // Profile Avatar Upload Preview
  const profileInput = document.getElementById("profile-file-input");
  const profileImg = document.getElementById("profile-photo-img");
  const avatarFallback = document.getElementById("avatar-fallback");

  // Navigation Controls
  const tabOverview = document.getElementById("tab-overview");
  const tabAchievements = document.getElementById("tab-achievements");
  const openAchievementsBtn = document.getElementById("open-achievements-btn");
  const backOverviewBtn = document.getElementById("back-overview-btn");
  const brandHomeBtn = document.getElementById("brand-home-btn");
  const themeToggleBtn = document.getElementById("theme-toggle");

  // Lightbox Modal
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxX = document.getElementById("lightbox-x");

  let sequenceTimers = [];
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
  // 1. SYNCED MULTI-LAYER LIVE CANVAS (Aurora Waves + Constellation + Bokeh)
  // ========================================================================
  const canvas = document.getElementById("live-bg");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let particles = [];
  let bokehOrbs = [];
  let tapRipples = [];
  let wavePhase = 0;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initLiveScene() {
    if (!canvas) return;
    const count = Math.min(
      64,
      Math.floor((canvas.width * canvas.height) / 17500)
    );
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38 - 0.08,
      radius: Math.random() * 1.8 + 0.6,
      alpha: Math.random() * 0.48 + 0.2,
    }));

    bokehOrbs = Array.from({ length: 16 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -Math.random() * 0.28 - 0.08,
      radius: Math.random() * 14 + 6,
      alpha: Math.random() * 0.07 + 0.025,
      isIndigo: Math.random() > 0.5,
    }));
  }

  if (canvas && ctx) {
    resizeCanvas();
    initLiveScene();
    window.addEventListener("resize", () => {
      resizeCanvas();
      initLiveScene();
    });
  }

  window.addEventListener(
    "pointerdown",
    (e) => {
      tapRipples.push({ x: e.clientX, y: e.clientY, radius: 6, alpha: 0.65 });
    },
    { passive: true }
  );

  function drawAuroraRibbon(isLight) {
    if (!canvas || !ctx) return;
    wavePhase += 0.008 * warpBoost;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    if (isLight) {
      grad.addColorStop(0, "rgba(37, 99, 235, 0.05)");
      grad.addColorStop(0.5, "rgba(79, 70, 229, 0.06)");
      grad.addColorStop(1, "rgba(14, 165, 233, 0.04)");
    } else {
      grad.addColorStop(0, "rgba(56, 189, 248, 0.08)");
      grad.addColorStop(0.5, "rgba(129, 140, 248, 0.09)");
      grad.addColorStop(1, "rgba(56, 189, 248, 0.05)");
    }

    ctx.beginPath();
    const baseY = canvas.height * 0.52;
    ctx.moveTo(0, canvas.height);
    for (let x = 0; x <= canvas.width; x += 28) {
      const y =
        baseY +
        Math.sin(x * 0.0035 + wavePhase) * 48 +
        Math.cos(x * 0.002 - wavePhase * 0.7) * 32;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(canvas.width, canvas.height);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
  }

  function renderBackground() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const isLight = body.classList.contains("light-theme");
    const dotRgb = isLight ? "37, 99, 235" : "186, 230, 253";
    const lineRgb = isLight ? "59, 130, 246" : "56, 189, 248";
    const indigoRgb = isLight ? "79, 70, 229" : "129, 140, 248";

    warpBoost += (1 - warpBoost) * 0.045;

    // 1. Flowing Aurora Wave
    drawAuroraRibbon(isLight);

    // 2. Soft Luminous Bokeh Orbs
    for (let i = 0; i < bokehOrbs.length; i++) {
      const b = bokehOrbs[i];
      b.x += b.vx * warpBoost;
      b.y += b.vy * warpBoost;

      if (b.y < -30) b.y = canvas.height + 30;
      if (b.x < -30) b.x = canvas.width + 30;
      if (b.x > canvas.width + 30) b.x = -30;

      const rgb = b.isIndigo ? indigoRgb : lineRgb;
      const radial = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
      radial.addColorStop(0, `rgba(${rgb}, ${b.alpha})`);
      radial.addColorStop(1, `rgba(${rgb}, 0)`);

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
      ctx.fillStyle = radial;
      ctx.fill();
    }

    // 3. Interactive Constellation Network
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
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
      ctx.fillStyle = `rgba(${dotRgb}, ${p.alpha})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 118) {
          const alpha = (1 - dist / 118) * 0.15;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // 4. Touch / Click Ripples
    for (let i = tapRipples.length - 1; i >= 0; i--) {
      const r = tapRipples[i];
      r.radius += 3.8;
      r.alpha *= 0.93;
      if (r.alpha < 0.02) {
        tapRipples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${lineRgb}, ${r.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  // ========================================================================
  // 2. CINEMATIC SEQUENCE: "It's me, your" -> "EMIL BENZ MATHEW" -> STAGGERED BOXES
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
  // 3. PROFILE PHOTO LOCAL PREVIEW (profile.jpg)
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
  // 4. UNIQUE 3D DIMENSIONAL PORTAL & LIGHT-SWEEP PAGE SWITCHING
  // ========================================================================
  function triggerPortalSweep(direction) {
    warpBoost = 4.2;
    if (!portalSweep) return;
    portalSweep.classList.remove("is-sweeping-forward", "is-sweeping-backward");
    void portalSweep.offsetWidth;
    portalSweep.classList.add(
      direction === "forward" ? "is-sweeping-forward" : "is-sweeping-backward"
    );
  }

  function showOverview(replay = false) {
    if (!homeView.classList.contains("active")) {
      triggerPortalSweep("backward");
    }

    achievementsView.classList.remove("active", "is-ach-entering");
    achievementsView.setAttribute("aria-hidden", "true");

    homeView.classList.add("active");
    homeView.setAttribute("aria-hidden", "false");

    if (tabOverview && tabAchievements) {
      tabOverview.classList.add("active");
      tabOverview.setAttribute("aria-selected", "true");
      tabAchievements.classList.remove("active");
      tabAchievements.setAttribute("aria-selected", "false");
    }

    if (replay) {
      playIdentitySequence();
    }
  }

  function showAchievements() {
    if (!achievementsView.classList.contains("active")) {
      triggerPortalSweep("forward");
    }

    homeView.classList.remove("active");
    homeView.setAttribute("aria-hidden", "true");

    achievementsView.classList.remove("is-ach-entering");
    achievementsView.classList.add("active");
    achievementsView.setAttribute("aria-hidden", "false");
    void achievementsView.offsetWidth;
    achievementsView.classList.add("is-ach-entering");

    if (tabOverview && tabAchievements) {
      tabAchievements.classList.add("active");
      tabAchievements.setAttribute("aria-selected", "true");
      tabOverview.classList.remove("active");
      tabOverview.setAttribute("aria-selected", "false");
    }
  }

  if (tabOverview) tabOverview.addEventListener("click", () => showOverview(true));
  if (brandHomeBtn) brandHomeBtn.addEventListener("click", () => showOverview(true));
  if (tabAchievements) tabAchievements.addEventListener("click", showAchievements);
  if (openAchievementsBtn) openAchievementsBtn.addEventListener("click", showAchievements);
  if (backOverviewBtn) backOverviewBtn.addEventListener("click", () => showOverview(false));

  // ========================================================================
  // 5. ACHIEVEMENT PHOTO PREVIEW & LIGHTBOX
  // ========================================================================
  document.querySelectorAll(".photo-card").forEach((card) => {
    const fileInput = card.querySelector(".photo-file-input");
    const imgEl = card.querySelector(".achievement-img");
    const placeholderEl = card.querySelector(".photo-placeholder");
    const frameEl = card.querySelector(".photo-frame");
    const titleEl = card.querySelector("h3");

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
    if (e.key === "Escape") closeLightbox();
  });

  // ========================================================================
  // 6. POINTER / TOUCH PARALLAX & ANIMATION LOOP
  // ========================================================================
  function handlePointer(clientX, clientY) {
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.active = true;

    if (cardContainer && window.innerWidth > 640) {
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
    renderBackground();

    if (cardContainer) {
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
  // 7. DARK / LIGHT THEME PERSISTENCE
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
