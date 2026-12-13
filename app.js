document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const cardContainer = document.querySelector(".main__container");
  const heroStage = document.querySelector(".hero-stage");
  const homeFoxRunner = document.querySelector(".fox-runner");
  const homeFoxSentinel = document.querySelector(".fox-sentinel");
  const homeView = document.querySelector(".home-view");
  const aboutView = document.querySelector(".about");
  const openAboutBtn = document.querySelector(".button:not(.remove)");
  const closeAboutBtn = document.querySelector(".button.remove");
  const themeToggleBtn = document.querySelector(".theme-toggle");
  const brandReplayBtn = document.querySelector(".nav-brand");

  // Role-Reactive Emote Elements
  const neonRoles = document.querySelectorAll(".neon-role[data-emote]");

  // Page 2 Dual Live Foxes Elements
  const aboutArena = document.querySelector(".about-play-arena");
  const arenaOrb = document.querySelector(".arena-toy-orb");
  const aboutFoxOneEl = document.querySelector(".about-fox--one");
  const aboutFoxTwoEl = document.querySelector(".about-fox--two");

  // Global Pointer & 3D Tilt State
  const pointer = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.5,
    active: false,
    inAbout: false,
  };

  const cardTilt = {
    currentX: 0,
    currentY: 0,
    targetX: 0,
    targetY: 0,
    glareX: 50,
    glareY: 20,
  };

  let homeFoxReady = false;
  let introTimer = null;
  let surgeTimer = null;

  // Two Live Autonomous + Interactive Foxes on Page 2
  const liveFoxes = [
    {
      id: "about-one",
      el: aboutFoxOneEl,
      flipEl: aboutFoxOneEl ? aboutFoxOneEl.querySelector(".fox-flip") : null,
      x: 40,
      targetX: 160,
      direction: 1,
      mode: "walk",
      modeTimer: 0,
      speed: 1.45,
      offsetBias: -36,
    },
    {
      id: "about-two",
      el: aboutFoxTwoEl,
      flipEl: aboutFoxTwoEl ? aboutFoxTwoEl.querySelector(".fox-flip") : null,
      x: 240,
      targetX: 110,
      direction: -1,
      mode: "walk",
      modeTimer: 600,
      speed: 1.25,
      offsetBias: 38,
    },
  ];

  const foxTrackers = Array.from(
    document.querySelectorAll(".fox-companion[data-fox-tracker]")
  ).map((svg) => ({
    svg,
    id: svg.dataset.foxTracker,
    headX: 0,
    headY: 0,
    headRot: 0,
    eyeX: 0,
    eyeY: 0,
  }));

  function triggerGridSurge(duration = 1350) {
    clearTimeout(surgeTimer);
    body.classList.add("is-surging");
    surgeTimer = setTimeout(() => {
      body.classList.remove("is-surging");
    }, duration);
  }

  // 1. Trigger Aggressive Fox Dash + "EMIL BENZ MATHEW" Impact Transition
  function playFoxIntro() {
    if (!heroStage || !homeView) return;

    homeFoxReady = false;
    clearTimeout(introTimer);

    if (homeFoxRunner) {
      homeFoxRunner.classList.remove("is-perched");
      const runnerSvg = homeFoxRunner.querySelector(".fox-companion");
      if (runnerSvg) runnerSvg.dataset.facing = "1";
    }

    heroStage.classList.remove("is-playing");
    homeView.classList.remove("is-revealed");

    void heroStage.offsetWidth;

    heroStage.classList.add("is-playing");
    homeView.classList.add("is-revealed");
    triggerGridSurge(1350);

    introTimer = setTimeout(() => {
      homeFoxReady = true;
      if (homeFoxRunner) {
        homeFoxRunner.classList.add("is-perched");
        const runnerSvg = homeFoxRunner.querySelector(".fox-companion");
        if (runnerSvg) runnerSvg.dataset.facing = "-1";
      }
    }, 1060);
  }

  playFoxIntro();

  // 2. Role-Reactive Fox Emotes on Page 1
  neonRoles.forEach((role) => {
    const activateEmote = () => {
      if (!homeFoxRunner || !homeFoxReady) return;
      homeFoxRunner.dataset.activeEmote = role.dataset.emote;
      homeFoxRunner.classList.add("has-emote");
    };

    const clearEmote = () => {
      if (!homeFoxRunner) return;
      homeFoxRunner.classList.remove("has-emote");
    };

    role.addEventListener("mouseenter", activateEmote);
    role.addEventListener("mouseleave", clearEmote);
    role.addEventListener("focus", activateEmote);
    role.addEventListener("blur", clearEmote);
  });

  // 3. Desktop Mouse + Mobile Touch Pointer Tracking
  function handlePointerCoords(clientX, clientY) {
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.active = true;

    if (cardContainer && window.innerWidth > 640) {
      const rect = cardContainer.getBoundingClientRect();
      const relX = (clientX - rect.left) / rect.width;
      const relY = (clientY - rect.top) / rect.height;

      const clampedX = Math.max(0, Math.min(1, relX));
      const clampedY = Math.max(0, Math.min(1, relY));

      cardTilt.targetY = (clampedX - 0.5) * 5.2;
      cardTilt.targetX = (0.5 - clampedY) * 5.2;
      cardTilt.glareX = clampedX * 100;
      cardTilt.glareY = clampedY * 100;
    }

    if (aboutView.classList.contains("active") && aboutArena) {
      const rect = aboutArena.getBoundingClientRect();
      const isNearArena =
        clientX >= rect.left - 40 &&
        clientX <= rect.right + 40 &&
        clientY >= rect.top - 60 &&
        clientY <= rect.bottom + 140;

      pointer.inAbout = isNearArena;

      if (isNearArena && arenaOrb) {
        const clampedOrbX = Math.max(
          24,
          Math.min(rect.width - 24, clientX - rect.left)
        );
        arenaOrb.style.left = `${clampedOrbX}px`;
        aboutArena.classList.add("has-orb");
      } else if (aboutArena) {
        aboutArena.classList.remove("has-orb");
      }
    }
  }

  window.addEventListener(
    "pointermove",
    (e) => handlePointerCoords(e.clientX, e.clientY),
    { passive: true }
  );

  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches && e.touches[0]) {
        handlePointerCoords(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches && e.touches[0]) {
        handlePointerCoords(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    pointer.active = false;
    pointer.inAbout = false;
    cardTilt.targetX = 0;
    cardTilt.targetY = 0;
    if (aboutArena) aboutArena.classList.remove("has-orb");
  });

  window.addEventListener("blur", () => {
    pointer.active = false;
    pointer.inAbout = false;
    cardTilt.targetX = 0;
    cardTilt.targetY = 0;
  });

  // 4. Second Page Dual Live Foxes Behavior Loop
  function pickNewArenaWaypoint(foxObj, maxWalkX) {
    const minX = 12;
    const span = Math.max(40, maxWalkX - minX);
    let nextX = minX + Math.random() * span;
    if (Math.abs(nextX - foxObj.x) < 60) {
      nextX = foxObj.x > maxWalkX * 0.5 ? minX + 18 : maxWalkX - 18;
    }
    foxObj.targetX = Math.max(minX, Math.min(maxWalkX, nextX));
    foxObj.mode = "walk";
  }

  function stepAboutLiveFoxes(now) {
    if (!aboutView.classList.contains("active") || !aboutArena) {
      return;
    }

    const arenaWidth = aboutArena.clientWidth || 320;

    liveFoxes.forEach((foxObj) => {
      if (!foxObj.el) return;
      const foxWidth = foxObj.el.offsetWidth || 68;
      const maxWalkX = Math.max(20, arenaWidth - foxWidth - 12);

      if (pointer.active && pointer.inAbout) {
        const rect = aboutArena.getBoundingClientRect();
        const desiredX = Math.max(
          12,
          Math.min(
            maxWalkX,
            pointer.x - rect.left - foxWidth * 0.5 + foxObj.offsetBias
          )
        );
        foxObj.targetX = desiredX;

        if (Math.abs(foxObj.targetX - foxObj.x) > 14) {
          foxObj.mode = "walk";
        } else {
          foxObj.mode = "play-screen";
        }
      } else if (foxObj.mode === "play-screen" && now > foxObj.modeTimer) {
        pickNewArenaWaypoint(foxObj, maxWalkX);
      }

      if (foxObj.mode === "walk") {
        const diff = foxObj.targetX - foxObj.x;
        if (Math.abs(diff) > 3) {
          foxObj.direction = diff > 0 ? 1 : -1;
          foxObj.x += Math.sign(diff) * Math.min(Math.abs(diff), foxObj.speed);

          foxObj.el.classList.add("is-walking");
          foxObj.el.classList.remove("is-playing-screen");
        } else {
          foxObj.x = foxObj.targetX;
          foxObj.mode = "play-screen";
          foxObj.modeTimer = now + 2200 + Math.random() * 1500;

          foxObj.el.classList.remove("is-walking");
          foxObj.el.classList.add("is-playing-screen");
        }
      } else {
        foxObj.el.classList.remove("is-walking");
        foxObj.el.classList.add("is-playing-screen");
      }

      foxObj.el.style.transform = `translateX(${foxObj.x.toFixed(1)}px)`;
      if (foxObj.flipEl) {
        foxObj.flipEl.style.transform = `scaleX(${foxObj.direction})`;
      }
      const svgEl = foxObj.el.querySelector(".fox-companion");
      if (svgEl) {
        svgEl.dataset.facing = String(foxObj.direction);
      }
    });
  }

  // 5. Unified Animation Frame Loop
  function animateFrame(now) {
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

    stepAboutLiveFoxes(now);

    foxTrackers.forEach((tracker) => {
      const isHomeTracker = tracker.id.startsWith("home");
      const isVisible =
        (isHomeTracker &&
          homeView.classList.contains("active") &&
          homeFoxReady) ||
        (!isHomeTracker && aboutView.classList.contains("active"));

      let targetHeadX = 0;
      let targetHeadY = 0;
      let targetHeadRot = 0;
      let targetEyeX = 0;
      let targetEyeY = 0;

      if (pointer.active && isVisible) {
        const rect = tracker.svg.getBoundingClientRect();
        const facing = Number(tracker.svg.dataset.facing || "1");

        const headAnchorX =
          facing === 1
            ? rect.left + rect.width * 0.66
            : rect.left + rect.width * 0.34;
        const headAnchorY = rect.top + rect.height * 0.42;

        const dx = pointer.x - headAnchorX;
        const dy = pointer.y - headAnchorY;
        const distance = Math.hypot(dx, dy);
        const reach = Math.min(distance / 280, 1);
        const angle = Math.atan2(dy, dx);

        const normX = Math.cos(angle) * reach * facing;
        const normY = Math.sin(angle) * reach;

        targetHeadX = normX * 2.5;
        targetHeadY = normY * 1.95;
        targetHeadRot = normY * 11 + normX * 3.5;

        targetEyeX = normX * 2.4;
        targetEyeY = normY * 1.9;
      }

      const ease = 0.11;
      tracker.headX += (targetHeadX - tracker.headX) * ease;
      tracker.headY += (targetHeadY - tracker.headY) * ease;
      tracker.headRot += (targetHeadRot - tracker.headRot) * ease;
      tracker.eyeX += (targetEyeX - tracker.eyeX) * 0.15;
      tracker.eyeY += (targetEyeY - tracker.eyeY) * 0.15;

      tracker.svg.style.setProperty("--head-x", `${tracker.headX.toFixed(2)}px`);
      tracker.svg.style.setProperty("--head-y", `${tracker.headY.toFixed(2)}px`);
      tracker.svg.style.setProperty(
        "--head-rot",
        `${tracker.headRot.toFixed(2)}deg`
      );
      tracker.svg.style.setProperty("--eye-x", `${tracker.eyeX.toFixed(2)}px`);
      tracker.svg.style.setProperty("--eye-y", `${tracker.eyeY.toFixed(2)}px`);
    });

    requestAnimationFrame(animateFrame);
  }

  requestAnimationFrame(animateFrame);

  // 6. Playful Pounce when Clicking/Tapping Any Stylish Fox
  document
    .querySelectorAll(".fox-runner, .fox-sentinel, .about-fox-actor")
    .forEach((foxEl) => {
      foxEl.addEventListener("click", () => {
        foxEl.classList.remove("is-excited");
        void foxEl.offsetWidth;
        foxEl.classList.add("is-excited");

        const matchedLive = liveFoxes.find((f) => f.el === foxEl);
        if (matchedLive) {
          matchedLive.mode = "play-screen";
          matchedLive.modeTimer = performance.now() + 2600;
        }
      });
    });

  // Replay entrance when clicking `root@emil:~#`
  if (brandReplayBtn) {
    brandReplayBtn.addEventListener("click", () => {
      if (!homeView.classList.contains("active")) {
        showHomeView(true);
      } else {
        playFoxIntro();
      }
    });
  }

  // 7. View Switching (Page 1 <-> Page 2)
  function showAboutView() {
    homeView.classList.remove("active");
    homeView.setAttribute("aria-hidden", "true");

    aboutView.classList.add("active");
    aboutView.setAttribute("aria-hidden", "false");

    if (aboutArena) {
      const arenaWidth = aboutArena.clientWidth || 320;
      if (liveFoxes[0] && liveFoxes[0].el) {
        const w1 = liveFoxes[0].el.offsetWidth || 68;
        liveFoxes[0].x = 12;
        liveFoxes[0].direction = 1;
        liveFoxes[0].targetX = Math.max(24, (arenaWidth - w1) * 0.34);
        liveFoxes[0].mode = "walk";
      }
      if (liveFoxes[1] && liveFoxes[1].el) {
        const w2 = liveFoxes[1].el.offsetWidth || 68;
        liveFoxes[1].x = Math.max(24, arenaWidth - w2 - 12);
        liveFoxes[1].direction = -1;
        liveFoxes[1].targetX = Math.max(24, (arenaWidth - w2) * 0.66);
        liveFoxes[1].mode = "walk";
      }
    }
  }

  function showHomeView(replay = false) {
    aboutView.classList.remove("active");
    aboutView.setAttribute("aria-hidden", "true");
    if (aboutArena) aboutArena.classList.remove("has-orb");

    homeView.classList.add("active");
    homeView.setAttribute("aria-hidden", "false");

    if (replay) {
      playFoxIntro();
    }
  }

  if (openAboutBtn) {
    openAboutBtn.addEventListener("click", showAboutView);
  }

  if (closeAboutBtn) {
    closeAboutBtn.addEventListener("click", () => showHomeView(true));
  }

  // 8. Dark / Light Theme Persistence
  function toggleTheme() {
    body.classList.toggle("light-theme");
    const currentTheme = body.classList.contains("light-theme")
      ? "light"
      : "dark";
    localStorage.setItem("smile-theme", currentTheme);
  }

  const savedTheme = localStorage.getItem("smile-theme");
  if (savedTheme === "light") {
    body.classList.add("light-theme");
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", toggleTheme);
  }
});
