document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const cardContainer = document.getElementById("tilt-card");
  const portalSweep = document.getElementById("portal-sweep");
  const homeView = document.getElementById("home-view");
  const achievementsView = document.getElementById("achievements-view");
  const toastBanner = document.getElementById("toast-banner");

  // Intro Sequence Elements ("It's me, your" -> "EMIL BENZ MATHEW")
  const preludePhrase = document.getElementById("prelude-phrase");
  const heroHeading = document.getElementById("hero-heading");

  // Profile Avatar Upload Preview
  const profileInput = document.getElementById("profile-file-input");
  const profileImg = document.getElementById("profile-photo-img");
  const avatarFallback = document.getElementById("avatar-fallback");

  // Navigation & Utility Controls
  const tabOverview = document.getElementById("tab-overview");
  const tabAchievements = document.getElementById("tab-achievements");
  const openAchievementsBtn = document.getElementById("open-achievements-btn");
  const backOverviewBtn = document.getElementById("back-overview-btn");
  const brandHomeBtn = document.getElementById("brand-home-btn");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const saveContactBtn = document.getElementById("save-contact-btn");
  const copyLinkBtn = document.getElementById("copy-link-btn");

  // Lightbox Modal
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxX = document.getElementById("lightbox-x");

  let sequenceTimers = [];
  let toastTimer = null;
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

  function showToast(message) {
    if (!toastBanner) return;
    toastBanner.textContent = message;
    toastBanner.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBanner.hidden = true;
    }, 2400);
  }

  // ========================================================================
  // 1. COSMIC SPACE, COMETS, SHOOTING STARS & CONSTELLATION CANVAS
  //    (Sharp & Crisp Outside Card, Soft Frosted Blur Behind Card)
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
    profileInput.add
