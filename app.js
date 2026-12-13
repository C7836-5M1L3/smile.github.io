document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const heroStage = document.querySelector(".hero-stage");
  const homeView = document.querySelector(".home-view");
  const aboutView = document.querySelector(".about");
  const openAboutBtn = document.querySelector(".button:not(.remove)");
  const closeAboutBtn = document.querySelector(".button.remove");
  const themeToggleBtn = document.querySelector(".theme-toggle");
  const brandReplayBtn = document.querySelector(".nav-brand");
  const foxes = document.querySelectorAll(".fox-runner, .about-fox-pet");

  // Cursor & Fox Gaze Tracking State
  const pointer = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.5,
    active: false,
  };
  let homeFoxReady = false;
  let introTimer = null;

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

  // 1. Trigger synchronized White Fox + "EMIL BENZ MATHEW" transition
  function playFoxIntro() {
    if (!heroStage || !homeView) return;

    homeFoxReady = false;
    clearTimeout(introTimer);

    heroStage.classList.remove("is-playing");
    homeView.classList.remove("is-revealed");

    void heroStage.offsetWidth;

    heroStage.classList.add("is-playing");
    homeView.classList.add("is-revealed");

    // Engage cursor tracking right as the fox perches at the end of the sprint
    introTimer = setTimeout(() => {
      homeFoxReady = true;
    }, 1220);
  }

  playFoxIntro();

  // 2. Smooth Head & Eye Cursor Tracking on Both Pages
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    pointer.active = false;
  });

  window.addEventListener("blur", () => {
    pointer.active = false;
  });

  function updateFoxTracking() {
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
        // Anchor near the fox's head/eye inside the SVG viewport
        const headAnchorX = rect.left + rect.width * 0.66;
        const headAnchorY = rect.top + rect.height * 0.42;

        const dx = pointer.x - headAnchorX;
        const dy = pointer.y - headAnchorY;
        const distance = Math.hypot(dx, dy);
        const reach = Math.min(distance / 280, 1);
        const angle = Math.atan2(dy, dx);

        const normX = Math.cos(angle) * reach;
        const normY = Math.sin(angle) * reach;

        // Subtle head translation & neck tilt
        targetHeadX = normX * 2.4;
        targetHeadY = normY * 1.9;
        targetHeadRot = normY * 11 + normX * 3.5;

        // Slightly faster, sharper pupil/eye gaze shift
        targetEyeX = normX * 2.3;
        targetEyeY = normY * 1.85;
      }

      const ease = 0.1;
      tracker.headX += (targetHeadX - tracker.headX) * ease;
      tracker.headY += (targetHeadY - tracker.headY) * ease;
      tracker.headRot += (targetHeadRot - tracker.headRot) * ease;
      tracker.eyeX += (targetEyeX - tracker.eyeX) * 0.14;
      tracker.eyeY += (targetEyeY - tracker.eyeY) * 0.14;

      tracker.svg.style.setProperty("--head-x", `${tracker.headX.toFixed(2)}px`);
      tracker.svg.style.setProperty("--head-y", `${tracker.headY.toFixed(2)}px`);
      tracker.svg.style.setProperty(
        "--head-rot",
        `${tracker.headRot.toFixed(2)}deg`
      );
      tracker.svg.style.setProperty("--eye-x", `${tracker.eyeX.toFixed(2)}px`);
      tracker.svg.style.setProperty("--eye-y", `${tracker.eyeY.toFixed(2)}px`);
    });

    requestAnimationFrame(updateFoxTracking);
  }

  requestAnimationFrame(updateFoxTracking);

  // 3. Make the tamed fox playful when clicked or tapped on either page
  foxes.forEach((fox) => {
    fox.addEventListener("click", () => {
      fox.classList.remove("is-excited");
      void fox.offsetWidth;
      fox.classList.add("is-excited");
    });
  });

  // Replay animation when clicking `root@emil:~#`
  if (brandReplayBtn) {
    brandReplayBtn.addEventListener("click", () => {
      if (!homeView.classList.contains("active")) {
        showHomeView(true);
      } else {
        playFoxIntro();
      }
    });
  }

  // 4. View Switching (Page 1 <-> Page 2)
  function showAboutView() {
    homeView.classList.remove("active");
    homeView.setAttribute("aria-hidden", "true");

    aboutView.classList.add("active");
    aboutView.setAttribute("aria-hidden", "false");
  }

  function showHomeView(replay = false) {
    aboutView.classList.remove("active");
    aboutView.setAttribute("aria-hidden", "true");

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

  // 5. Dark / Light Theme Persistence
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
