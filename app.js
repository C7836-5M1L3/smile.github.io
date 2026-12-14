document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const cardContainer = document.getElementById("tilt-card");
  const heroStage = document.getElementById("hero-stage");
  const homeEagle = document.getElementById("home-eagle");
  const homeView = document.getElementById("home-view");
  const connectView = document.getElementById("connect-view");
  const openConnectBtn = document.getElementById("open-connect-btn");
  const closeConnectBtn = document.getElementById("close-connect-btn");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const replayIntroBtn = document.getElementById("replay-intro-btn");
  const neonRoles = document.querySelectorAll(".neon-role");

  // Page 2 Live Multi-Action Eagle Elements
  const skyArena = document.getElementById("eagle-sky-arena");
  const liveEagleActor = document.getElementById("live-eagle-actor");
  const liveEagleFlip = document.getElementById("live-eagle-flip");
  const targetReticle = document.getElementById("target-reticle");
  const impactWave = document.getElementById("arena-impact-wave");
  const actionPills = document.querySelectorAll(
    ".action-pill[data-eagle-action]"
  );

  // Pointer & 3D Tilt State
  const pointer = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.5,
    active: false,
    inArena: false,
  };

  const cardTilt = {
    currentX: 0,
    currentY: 0,
    targetX: 0,
    targetY: 0,
    glareX: 50,
    glareY: 18,
  };

  let homeEagleReady = false;
  let introTimer = null;
  let warpSpeed = 1;

  // Live Multi-Action Eagle State Machine (Page 2)
  const liveEagle = {
    x: 40,
    targetX: 220,
    direction: 1,
    action: "patrol",
    nextActionAt: 0,
    speed: 2.35,
  };

  const eagleTrackers = Array.from(
    document.querySelectorAll(".eagle-svg[data-eagle-tracker]")
  ).map((svg) => ({
    svg,
    id: svg.dataset.eagleTracker,
    headX: 0,
    headY: 0,
    headRot: 0,
    eyeX: 0,
    eyeY: 0,
  }));

  // ========================================================================
  // 1. MULTI-LAYER CANVAS: RADIAL WIND STREAKS + CONSTELLATION + RIPPLES
  // ========================================================================
  const canvas = document.getElementById("live-bg");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let particles = [];
  let warpStreaks = [];
  let clickRipples = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initParticles() {
    if (!canvas) return;
    const count = Math.min(
      72,
      Math.floor((canvas.width * canvas.height) / 16500)
    );
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45 - 0.08,
      radius: Math.random() * 1.9 + 0.7,
      alpha: Math.random() * 0.55 + 0.25,
    }));

    warpStreaks = Array.from({ length: 28 }, () => ({
      angle: Math.random() * Math.PI * 2,
      dist: Math.random() * 240 + 40,
      speed: Math.random() * 9 + 7,
      len: Math.random() * 36 + 18,
    }));
  }

  if (canvas && ctx) {
    resizeCanvas();
    initParticles();
    window.addEventListener("resize", () => {
      resizeCanvas();
      initParticles();
    });
  }

  function spawnClickRipple(x, y) {
    clickRipples.push({ x, y, radius: 8, alpha: 0.75 });
  }

  window.addEventListener(
    "pointerdown",
    (e) => {
      spawnClickRipple(e.clientX, e.clientY);
    },
    { passive: true }
  );

  function renderLiveBackground() {
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isLight = body.classList.contains("light-theme");
    const dotColor = isLight ? "5, 150, 105" : "255, 255, 255";
    const lineColor = isLight ? "16, 185, 129" : "110, 231, 183";

    warpSpeed += (1 - warpSpeed) * 0.045;

    // Radial wind-tunnel streaks during close-up eagle dive
    if (warpSpeed > 1.25) {
      const cx = canvas.width * 0.5;
      const cy = canvas.height * 0.42;
      const streakAlpha = Math.min(0.45, (warpSpeed - 1.25) * 0.11);

      for (let i = 0; i < warpStreaks.length; i++) {
        const s = warpStreaks[i];
        s.dist += s.speed * (warpSpeed * 0.65);
        if (s.dist > Math.max(canvas.width, canvas.height) * 0.75) {
          s.dist = Math.random() * 60 + 20;
        }
        const x1 = cx + Math.cos(s.angle) * s.dist;
        const y1 = cy + Math.sin(s.angle) * s.dist;
        const x2 = cx + Math.cos(s.angle) * (s.dist + s.len * warpSpeed * 0.4);
        const y2 = cy + Math.sin(s.angle) * (s.dist + s.len * warpSpeed * 0.4);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = `rgba(${lineColor}, ${streakAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    // Floating Constellation Particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx * warpSpeed;
      p.y += p.vy * warpSpeed;

      if (p.x > canvas.width) p.x = 0;
      if (p.x < 0) p.x = canvas.width;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      if (pointer.active) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 150 && dist > 1) {
          p.x -= (dx / dist) * 0.24;
          p.y -= (dy / dist) * 0.24;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${dotColor}, ${p.alpha})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 118) {
          const lineAlpha = (1 - dist / 118) * 0.16;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${lineColor}, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Click/Tap Shockwave Ripples
    for (let i = clickRipples.length - 1; i >= 0; i--) {
      const r = clickRipples[i];
      r.radius += 4.2;
      r.alpha *= 0.93;
      if (r.alpha < 0.02) {
        clickRipples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${lineColor}, ${r.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
  }

  // ========================================================================
  // 2. PAGE 1: CLOSE-UP SCREEN EAGLE DIVE + EDITORIAL NAME TRANSITION
  // ========================================================================
  function triggerHomeEagleFlare() {
    if (!homeEagle) return;
    homeEagle.classList.remove("is-flaring");
    void homeEagle.offsetWidth;
    homeEagle.classList.add("is-flaring");
    warpSpeed = 3.1;
  }

  function playCloseUpEagleIntro() {
    if (!heroStage || !homeView) return;

    homeEagleReady = false;
    clearTimeout(introTimer);
    warpSpeed = 5.4;

    if (homeEagle) {
      homeEagle.classList.remove("is-perched");
      const svg = homeEagle.querySelector(".eagle-svg");
      if (svg) svg.dataset.facing = "1";
    }

    if (cardContainer) {
      cardContainer.classList.remove("has-flash");
      void cardContainer.offsetWidth;
      cardContainer.classList.add("has-flash");
    }

    heroStage.classList.remove("is-closeup-striking");
    homeView.classList.remove("is-animating");

    void heroStage.offsetWidth;

    heroStage.classList.add("is-closeup-striking");
    homeView.classList.add("is-animating");

    introTimer = setTimeout(() => {
      homeEagleReady = true;
      if (homeEagle) {
        homeEagle.classList.add("is-perched");
        const svg = homeEagle.querySelector(".eagle-svg");
        if (svg) svg.dataset.facing = "-1";
      }
    }, 1150);
  }

  playCloseUpEagleIntro();

  if (homeEagle) {
    homeEagle.addEventListener("click", triggerHomeEagleFlare);
  }

  // Subtle wing flare when hovering over any of your roles
  neonRoles.forEach((role) => {
    role.addEventListener("mouseenter", () => {
      if (homeEagleReady) triggerHomeEagleFlare();
    });
  });

  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", () => {
      if (!homeView.classList.contains("active")) {
        showHomeView(true);
      } else {
        playCloseUpEagleIntro();
      }
    });
  }

  // ========================================================================
  // 3. PAGE 2: LIVE MULTI-ACTION AGGRESSIVE EAGLE ENGINE
  // ========================================================================
  function triggerArenaImpact(xCenter) {
    if (!skyArena || !impactWave) return;
    impactWave.style.left = `${xCenter}px`;
    skyArena.classList.remove("is-impact");
    void impactWave.offsetWidth;
    skyArena.classList.add("is-impact");
    warpSpeed = 3.8;
  }

  function triggerLiveEagleAction(actionType) {
    if (!liveEagleActor || !skyArena) return;

    const arenaW = skyArena.clientWidth || 340;
    const eagleW = liveEagleActor.offsetWidth || 96;
    const maxX = Math.max(20, arenaW - eagleW - 12);

    liveEagleActor.classList.remove(
      "is-patrolling",
      "is-diving",
      "is-flaring",
      "is-slashing"
    );
    void liveEagleActor.offsetWidth;

    liveEagle.action = actionType;

    if (actionType === "dive") {
      const strikeX =
        pointer.active && pointer.inArena
          ? liveEagle.targetX
          : 20 + Math.random() * (maxX - 20);
      liveEagle.direction = strikeX >= liveEagle.x ? 1 : -1;
      liveEagle.x = strikeX;
      liveEagleActor.classList.add("is-diving");
      liveEagle.nextActionAt = performance.now() + 950;

      if (targetReticle) {
        targetReticle.style.left = `${strikeX + eagleW * 0.5}px`;
        skyArena.classList.add("has-target");
      }

      setTimeout(() => {
        triggerArenaImpact(strikeX + eagleW * 0.5);
      }, 320);
    } else if (actionType === "flare") {
      liveEagleActor.classList.add("is-flaring");
      liveEagle.nextActionAt = performance.now() + 900;
      warpSpeed = 3.2;
    } else if (actionType === "slash") {
      const lungeDelta = liveEagle.direction * 38;
      liveEagle.x = Math.max(10, Math.min(maxX, liveEagle.x + lungeDelta));
      liveEagleActor.classList.add("is-slashing");
      liveEagle.nextActionAt = performance.now() + 750;
      triggerArenaImpact(liveEagle.x + eagleW * 0.5);
    } else {
      let nextX = 14 + Math.random() * (maxX - 14);
      if (Math.abs(nextX - liveEagle.x) < 75) {
        nextX = liveEagle.x > maxX * 0.5 ? 18 : maxX - 18;
      }
      liveEagle.targetX = nextX;
      liveEagleActor.classList.add("is-patrolling");
    }
  }

  actionPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      triggerLiveEagleAction(pill.dataset.eagleAction);
    });
  });

  if (liveEagleActor) {
    liveEagleActor.addEventListener("click", () => {
      const combos = ["dive", "flare", "slash"];
      const pick = combos[Math.floor(Math.random() * combos.length)];
      triggerLiveEagleAction(pick);
    });
  }

  function stepAboutLiveEagle(now) {
    if (
      !connectView.classList.contains("active") ||
      !skyArena ||
      !liveEagleActor
    ) {
      return;
    }

    const arenaW = skyArena.clientWidth || 340;
    const eagleW = liveEagleActor.offsetWidth || 96;
    const maxX = Math.max(20, arenaW - eagleW - 12);

    if (pointer.active && pointer.inArena) {
      const rect = skyArena.getBoundingClientRect();
      const desiredX = Math.max(
        10,
        Math.min(maxX, pointer.x - rect.left - eagleW * 0.5)
      );
      liveEagle.targetX = desiredX;

      if (targetReticle) {
        targetReticle.style.left = `${desiredX + eagleW * 0.5}px`;
        skyArena.classList.add("has-target");
      }

      if (Math.abs(liveEagle.targetX - liveEagle.x) > 16) {
        liveEagle.action = "patrol";
        liveEagleActor.classList.add("is-patrolling");
        liveEagleActor.classList.remove("is-diving", "is-flaring", "is-slashing");
      } else if (now > liveEagle.nextActionAt) {
        triggerLiveEagleAction(Math.random() > 0.45 ? "slash" : "flare");
      }
    } else if (
      liveEagle.action !== "patrol" &&
      now > liveEagle.nextActionAt
    ) {
      const roll = Math.random();
      if (roll < 0.45) {
        triggerLiveEagleAction("patrol");
      } else if (roll < 0.72) {
        triggerLiveEagleAction("dive");
      } else if (roll < 0.88) {
        triggerLiveEagleAction("slash");
      } else {
        triggerLiveEagleAction("flare");
      }
    }

    if (liveEagle.action === "patrol") {
      const diff = liveEagle.targetX - liveEagle.x;
      if (Math.abs(diff) > 4) {
        liveEagle.direction = diff > 0 ? 1 : -1;
        liveEagle.x += Math.sign(diff) * Math.min(Math.abs(diff), liveEagle.speed);
        liveEagleActor.classList.add("is-patrolling");
      } else {
        liveEagle.x = liveEagle.targetX;
        const burstActions = ["dive", "flare", "slash"];
        const chosen =
          burstActions[Math.floor(Math.random() * burstActions.length)];
        triggerLiveEagleAction(chosen);
      }
    }

    liveEagleActor.style.transform = `translateX(${liveEagle.x.toFixed(1)}px)`;
    if (liveEagleFlip) {
      liveEagleFlip.style.transform = `scaleX(${liveEagle.direction})`;
    }
    const liveSvg = liveEagleActor.querySelector(".eagle-svg");
    if (liveSvg) {
      liveSvg.dataset.facing = String(liveEagle.direction);
    }
  }

  // ========================================================================
  // 4. VIEW SWITCHING (Page 1 <-> Page 2)
  // ========================================================================
  function showConnectView() {
    homeView.classList.remove("active");
    homeView.setAttribute("aria-hidden", "true");

    connectView.classList.add("active");
    connectView.setAttribute("aria-hidden", "false");

    if (skyArena && liveEagleActor) {
      const arenaW = skyArena.clientWidth || 340;
      const eagleW = liveEagleActor.offsetWidth || 96;
      liveEagle.x = 12;
      liveEagle.direction = 1;
      liveEagle.targetX = Math.max(24, (arenaW - eagleW) * 0.5);
      triggerLiveEagleAction("dive");
    }
  }

  function showHomeView(replay = false) {
    connectView.classList.remove("active");
    connectView.setAttribute("aria-hidden", "true");
    if (skyArena) skyArena.classList.remove("has-target");

    homeView.classList.add("active");
    homeView.setAttribute("aria-hidden", "false");

    if (replay) {
      playCloseUpEagleIntro();
    }
  }

  if (openConnectBtn) {
    openConnectBtn.addEventListener("click", showConnectView);
  }

  if (closeConnectBtn) {
    closeConnectBtn.addEventListener("click", () => showHomeView(true));
  }

  // ========================================================================
  // 5. POINTER / TOUCH TRACKING + 3D CARD TILT + PREDATOR GAZE LOOP
  // ========================================================================
  function handlePointer(clientX, clientY) {
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.active = true;

    if (cardContainer && window.innerWidth > 640) {
      const rect = cardContainer.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

      cardTilt.targetY = (relX - 0.5) * 4.8;
      cardTilt.targetX = (0.5 - relY) * 4.8;
      cardTilt.glareX = relX * 100;
      cardTilt.glareY = relY * 100;
    }

    if (connectView.classList.contains("active") && skyArena) {
      const rect = skyArena.getBoundingClientRect();
      const inside =
        clientX >= rect.left - 30 &&
        clientX <= rect.right + 30 &&
        clientY >= rect.top - 50 &&
        clientY <= rect.bottom + 90;

      pointer.inArena = inside;
      if (!inside) {
        skyArena.classList.remove("has-target");
      }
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
    pointer.inArena = false;
    cardTilt.targetX = 0;
    cardTilt.targetY = 0;
    if (skyArena) skyArena.classList.remove("has-target");
  });

  function animateLoop(now) {
    renderLiveBackground();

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
        "--glare-x",
        `${cardTilt.glareX.toFixed(1)}%`
      );
      cardContainer.style.setProperty(
        "--glare-y",
        `${cardTilt.glareY.toFixed(1)}%`
      );
    }

    stepAboutLiveEagle(now);

    eagleTrackers.forEach((tracker) => {
      const isVisible =
        (tracker.id === "home" &&
          homeView.classList.contains("active") &&
          homeEagleReady) ||
        (tracker.id === "about" && connectView.classList.contains("active"));

      let targetHeadX = 0;
      let targetHeadY = 0;
      let targetHeadRot = 0;
      let targetEyeX = 0;
      let targetEyeY = 0;

      if (pointer.active && isVisible) {
        const rect = tracker.svg.getBoundingClientRect();
        const facing = Number(tracker.svg.dataset.facing || "1");
        const anchorX =
          facing === 1
            ? rect.left + rect.width * 0.68
            : rect.left + rect.width * 0.32;
        const anchorY = rect.top + rect.height * 0.4;

        const dx = pointer.x - anchorX;
        const dy = pointer.y - anchorY;
        const distance = Math.hypot(dx, dy);
        const reach = Math.min(distance / 280, 1);
        const angle = Math.atan2(dy, dx);

        const normX = Math.cos(angle) * reach * facing;
        const normY = Math.sin(angle) * reach;

        targetHeadX = normX * 2.5;
        targetHeadY = normY * 1.9;
        targetHeadRot = normY * 10 + normX * 3.5;

        targetEyeX = normX * 2.3;
        targetEyeY = normY * 1.8;
      }

      tracker.headX += (targetHeadX - tracker.headX) * 0.12;
      tracker.headY += (targetHeadY - tracker.headY) * 0.12;
      tracker.headRot += (targetHeadRot - tracker.headRot) * 0.12;
      tracker.eyeX += (targetEyeX - tracker.eyeX) * 0.16;
      tracker.eyeY += (targetEyeY - tracker.eyeY) * 0.16;

      tracker.svg.style.setProperty("--head-x", `${tracker.headX.toFixed(2)}px`);
      tracker.svg.style.setProperty("--head-y", `${tracker.headY.toFixed(2)}px`);
      tracker.svg.style.setProperty(
        "--head-rot",
        `${tracker.headRot.toFixed(2)}deg`
      );
      tracker.svg.style.setProperty("--eye-x", `${tracker.eyeX.toFixed(2)}px`);
      tracker.svg.style.setProperty("--eye-y", `${tracker.eyeY.toFixed(2)}px`);
    });

    requestAnimationFrame(animateLoop);
  }

  requestAnimationFrame(animateLoop);

  // ========================================================================
  // 6. DARK / LIGHT THEME PERSISTENCE
  // ========================================================================
  const savedTheme = localStorage.getItem("smile-theme");
  if (savedTheme === "light") {
    body.classList.add("light-theme");
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      body.classList.toggle("light-theme");
      const currentTheme = body.classList.contains("light-theme")
        ? "light"
        : "dark";
      localStorage.setItem("smile-theme", currentTheme);
    });
  }
});
