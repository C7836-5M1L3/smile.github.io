document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const heroStage = document.querySelector(".hero-stage");
  const homeView = document.querySelector(".home-view");
  const aboutView = document.querySelector(".about");
  const openAboutBtn = document.querySelector(".button:not(.remove)");
  const closeAboutBtn = document.querySelector(".button.remove");
  const themeToggleBtn = document.querySelector(".theme-toggle");
  const brandReplayBtn = document.querySelector(".nav-brand");

  // Page 2 Live Walking & Playing Fox Elements
  const aboutArena = document.querySelector(".about-play-arena");
  const aboutFoxActor = document.querySelector(".about-fox-actor");
  const aboutFoxFlip = aboutFoxActor
    ? aboutFoxActor.querySelector(".fox-flip")
    : null;
  const arenaOrb = document.querySelector(".arena-toy-orb");

  // Global Pointer State
  const pointer = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.5,
    active: false,
    inAbout: false,
  };

  let homeFoxReady = false;
  let introTimer = null;

  // Live Autonomous + Interactive State for Second Page Fox
  const liveFox = {
    x: 180,
    targetX: 240,
    direction: 1, // 1 = right, -1 = left
    mode: "walk", // "walk" | "play-screen"
    modeTimer: 0,
    speed: 1.45,
  };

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

  // 1. Trigger Aggressive Fox Dash + "EMIL BENZ MATHEW" Impact Transition
  function playFoxIntro() {
    if (!heroStage || !homeView) return;

    homeFoxReady = false;
    clearTimeout(introTimer);

    heroStage.classList.remove("is-playing");
    homeView.classList.remove("is-revealed");

    void heroStage.offsetWidth;

    heroStage.classList.add("is-playing");
    homeView.classList.add("is-revealed");

    introTimer = setTimeout(() => {
      homeFoxReady = true;
    }, 1050);
  }

  playFoxIntro();

  // 2. Pointer Tracking & Arena Interaction
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      if (aboutView.classList.contains("active") && aboutArena) {
        const rect = aboutArena.getBoundingClientRect();
        const isNearArena =
          e.clientX >= rect.left - 40 &&
          e.clientX <= rect.right + 40 &&
          e.clientY >= rect.top - 60 &&
          e.clientY <= rect.bottom + 140;

        pointer.inAbout = isNearArena;

        if (isNearArena && arenaOrb) {
          const clampedOrbX = Math.max(
            24,
            Math.min(rect.width - 24, e.clientX - rect.left)
          );
          arenaOrb.style.left = `${clampedOrbX}px`;
          aboutArena.classList.add("has-orb");
        } else if (aboutArena) {
          aboutArena.classList.remove("has-orb");
        }
      }
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    pointer.active = false;
    pointer.inAbout = false;
    if (aboutArena) aboutArena.classList.remove("has-orb");
  });

  window.addEventListener("blur", () => {
    pointer.active = false;
    pointer.inAbout = false;
  });

  // 3. Second Page Live Fox Behavior Loop (Walking & Playing to the Screen)
  function pickNewArenaWaypoint(maxWalkX) {
    const minX = 16;
    const span = Math.max(40, maxWalkX - minX);
    let nextX = minX + Math.random() * span;
    if (Math.abs(nextX - liveFox.x) < 65) {
      nextX = liveFox.x > maxWalkX * 0.5 ? minX + 20 : maxWalkX - 20;
    }
    liveFox.targetX = Math.max(minX, Math.min(maxWalkX, nextX));
    liveFox.mode = "walk";
  }

  function stepAboutLiveFox(now) {
    if (!aboutView.classList.contains("active") || !aboutArena || !aboutFoxActor) {
      return;
    }

    const arenaWidth = aboutArena.clientWidth || 440;
    const foxWidth = aboutFoxActor.offsetWidth || 82;
    const maxWalkX = Math.max(24, arenaWidth - foxWidth - 16);

    // If user moves cursor near the About arena, fox playfully chases it!
    if (pointer.active && pointer.inAbout) {
      const rect = aboutArena.getBoundingClientRect();
      const desiredX = Math.max(
        16,
        Math.min(maxWalkX, pointer.x - rect.left - foxWidth * 0.5)
      );
      liveFox.targetX = desiredX;

      if (Math.abs(liveFox.targetX - liveFox.x) > 14) {
        liveFox.mode = "walk";
      } else {
        liveFox.mode = "play-screen";
      }
    } else if (liveFox.mode === "play-screen" && now > liveFox.modeTimer) {
      pickNewArenaWaypoint(maxWalkX);
    }

    if (liveFox.mode === "walk") {
      const diff = liveFox.targetX - liveFox.x;
      if (Math.abs(diff) > 3) {
        liveFox.direction = diff > 0 ? 1 : -1;
        liveFox.x += Math.sign(diff) * Math.min(Math.abs(diff), liveFox.speed);

        aboutFoxActor.classList.add("is-walking");
        aboutFoxActor.classList.remove("is-playing-screen");
      } else {
        // Reached destination: step toward the screen and play!
        liveFox.x = liveFox.targetX;
        liveFox.mode = "play-screen";
        liveFox.modeTimer = now + 2400 + Math.random() * 1400;

        aboutFoxActor.classList.remove("is-walking");
        aboutFoxActor.classList.add("is-playing-screen");
      }
    } else {
      aboutFoxActor.classList.remove("is-walking");
      aboutFoxActor.classList.add("is-playing-screen");
    }

    aboutFoxActor.style.transform = `translateX(${liveFox.x.toFixed(1)}px)`;
    if (aboutFoxFlip) {
      aboutFoxFlip.style.transform = `scaleX(${liveFox.direction})`;
    }
  }

  // 4. Unified Animation Frame Loop (Live Movement + Head/Eye Cursor Gaze)
  function animateFrame(now) {
    stepAboutLiveFox(now);

    foxTrackers.forEach((tracker) => {
      const isVisible =
        (tracker.id === "home" &&
          homeView.classList.contains("active") &&
          homeFoxReady) ||
        (tracker.id === "about" && aboutView.classList.contains("active"));

      let targetHeadX = 0;
      let targetHeadY = 0;
      let targetHeadRot = 0;
      let targetEyeX = 0;
      let targetEyeY = 0;

      if (pointer.active && isVisible) {
        const rect = tracker.svg.getBoundingClientRect();
        const facing = tracker.id === "about" ? liveFox.direction : 1;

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

        // Mirror horizontal vector when the Page 2 fox walks left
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

  // 5. Playful Pounce when Clicking Either Fox
  document
    .querySelectorAll(".fox-runner, .about-fox-actor")
    .forEach((foxEl) => {
      foxEl.addEventListener("click", () => {
        foxEl.classList.remove("is-excited");
        void foxEl.offsetWidth;
        foxEl.classList.add("is-excited");

        if (foxEl === aboutFoxActor) {
          liveFox.mode = "play-screen";
          liveFox.modeTimer = performance.now() + 2600;
        }
      });
    });

  // Replay aggressive entrance when clicking `root@emil:~#`
  if (brandReplayBtn) {
    brandReplayBtn.addEventListener("click", () => {
      if (!homeView.classList.contains("active")) {
        showHomeView(true);
      } else {
        playFoxIntro();
      }
    });
  }

  // 6. View Switching (Page 1 <-> Page 2)
  function showAboutView() {
    homeView.classList.remove("active");
    homeView.setAttribute("aria-hidden", "true");

    aboutView.classList.add("active");
    aboutView.setAttribute("aria-hidden", "false");

    // Start the second-page fox walking in from the left edge
    if (aboutArena && aboutFoxActor) {
      const arenaWidth = aboutArena.clientWidth || 440;
      const foxWidth = aboutFoxActor.offsetWidth || 82;
      liveFox.x = 12;
      liveFox.direction = 1;
      liveFox.targetX = Math.max(40, (arenaWidth - foxWidth) * 0.52);
      liveFox.mode = "walk";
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

  // 7. Dark / Light Theme Persistence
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
