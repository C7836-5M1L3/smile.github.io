document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const cardContainer = document.querySelector(".main__container");
  const heroStage = document.querySelector(".hero-stage");
  const foxStage = document.querySelector(".fox-stage");
  const homeFoxRunner = document.querySelector(".fox-runner");
  const homeView = document.querySelector(".home-view");
  const aboutView = document.querySelector(".about");
  const openAboutBtn = document.querySelector(".button:not(.remove)");
  const closeAboutBtn = document.querySelector(".button.remove");
  const themeToggleBtn = document.querySelector(".theme-toggle");
  const brandReplayBtn = document.querySelector(".nav-brand");

  // Interactive Mini-Terminal Elements
  const termBadgeBtn = document.querySelector(".terminal-badge");
  const miniTerminal = document.getElementById("mini-terminal");
  const termOutput = document.querySelector(".terminal-output");
  const termForm = document.querySelector(".terminal-form");
  const termInput = document.getElementById("terminal-input");

  // Role-Reactive Emote Elements
  const neonRoles = document.querySelectorAll(".neon-role[data-emote]");

  // Page 2 Live Walking & Playing Fox Elements
  const aboutArena = document.querySelector(".about-play-arena");
  const aboutFoxActor = document.querySelector(".about-fox-actor");
  const aboutFoxFlip = aboutFoxActor
    ? aboutFoxActor.querySelector(".fox-flip")
    : null;
  const arenaOrb = document.querySelector(".arena-toy-orb");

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

  // Live Autonomous + Interactive State for Second Page Fox
  const liveFox = {
    x: 160,
    targetX: 220,
    direction: 1,
    mode: "walk",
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

    heroStage.classList.remove("is-playing");
    homeView.classList.remove("is-revealed");

    void heroStage.offsetWidth;

    heroStage.classList.add("is-playing");
    homeView.classList.add("is-revealed");
    triggerGridSurge(1350);

    introTimer = setTimeout(() => {
      homeFoxReady = true;
    }, 1050);
  }

  playFoxIntro();

  // Trigger Fox Backflip Trick (from terminal command `fox --trick`)
  function triggerFoxBackflip() {
    if (!homeFoxRunner) return;
    homeFoxRunner.classList.remove("is-tricking");
    if (foxStage) foxStage.classList.remove("is-trick-wave");

    void homeFoxRunner.offsetWidth;

    homeFoxRunner.classList.add("is-tricking");
    if (foxStage) foxStage.classList.add("is-trick-wave");
    triggerGridSurge(950);

    setTimeout(() => {
      homeFoxRunner.classList.remove("is-tricking");
      if (foxStage) foxStage.classList.remove("is-trick-wave");
    }, 900);
  }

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

  // 3. Interactive `root@emil` Mini-Terminal
  const cmdHistory = [];
  let historyIndex = -1;

  function appendTerminalLine(html, className = "") {
    if (!termOutput) return;
    const div = document.createElement("div");
    div.className = `term-line ${className}`.trim();
    div.innerHTML = html;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function toggleTerminal(forceOpen) {
    if (!miniTerminal || !termBadgeBtn) return;
    const willOpen =
      typeof forceOpen === "boolean" ? forceOpen : miniTerminal.hidden;

    miniTerminal.hidden = !willOpen;
    termBadgeBtn.setAttribute("aria-expanded", String(willOpen));

    if (willOpen && termInput) {
      setTimeout(() => termInput.focus(), 40);
    }
  }

  if (termBadgeBtn) {
    termBadgeBtn.addEventListener("click", () => toggleTerminal());
  }

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      homeView.classList.contains("active") &&
      document.activeElement !== termInput
    ) {
      e.preventDefault();
      toggleTerminal(true);
    }
  });

  function runTerminalCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    cmdHistory.push(trimmed);
    historyIndex = cmdHistory.length;

    const safeInput = trimmed
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    appendTerminalLine(`root@emil:~$ ${safeInput}`, "term-line--user");

    const cmd = trimmed.toLowerCase();

    switch (cmd) {
      case "help":
        appendTerminalLine(
          `Commands: <span class="term-cmd">whoami</span>, <span class="term-cmd">ventures</span>, <span class="term-cmd">author</span>, <span class="term-cmd">security</span>, <span class="term-cmd">fox --trick</span>, <span class="term-cmd">about</span>, <span class="term-cmd">theme</span>, <span class="term-cmd">clear</span>`
        );
        break;
      case "whoami":
        appendTerminalLine(
          "Emil Benz Mathew — Entrepreneur, Author, Cyber Security Enthusiast & IT Nerd."
        );
        break;
      case "ventures":
        appendTerminalLine(
          "Entrepreneurship: Leading digital growth communities & scalable modern business initiatives."
        );
        break;
      case "author":
        appendTerminalLine(
          "Author: Writing concise, high-impact frameworks on mindset, strategy & tech."
        );
        break;
      case "security":
        appendTerminalLine(
          "Cyber Security: Focused on system hardening, digital defense & clean architecture."
        );
        break;
      case "fox --trick":
      case "fox":
        appendTerminalLine("Executing acrobatic fox protocol...");
        triggerFoxBackflip();
        break;
      case "about":
        appendTerminalLine("Switching to About view...");
        setTimeout(() => showAboutView(), 280);
        break;
      case "theme":
        toggleTheme();
        appendTerminalLine(
          `Theme switched to ${
            body.classList.contains("light-theme") ? "light" : "dark"
          } mode.`
        );
        break;
      case "clear":
        if (termOutput) termOutput.innerHTML = "";
        break;
      default:
        appendTerminalLine(
          `Command not found: ${safeInput}. Type <span class="term-cmd">help</span>.`
        );
    }
  }

  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runTerminalCommand(termInput.value);
      termInput.value = "";
    });

    termInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (historyIndex > 0) {
          historyIndex--;
          termInput.value = cmdHistory[historyIndex];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIndex < cmdHistory.length - 1) {
          historyIndex++;
          termInput.value = cmdHistory[historyIndex];
        } else {
          historyIndex = cmdHistory.length;
          termInput.value = "";
        }
      }
    });
  }

  // 4. Desktop Mouse + Mobile Touch Pointer Tracking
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

  // 5. Second Page Live Fox Behavior Loop (Walking & Playing to the Screen)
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

    const arenaWidth = aboutArena.clientWidth || 320;
    const foxWidth = aboutFoxActor.offsetWidth || 68;
    const maxWalkX = Math.max(24, arenaWidth - foxWidth - 16);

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

  // 6. Unified Animation Frame Loop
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

  // 7. Playful Pounce when Clicking/Tapping Either Fox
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

  // 8. View Switching (Page 1 <-> Page 2)
  function showAboutView() {
    homeView.classList.remove("active");
    homeView.setAttribute("aria-hidden", "true");

    aboutView.classList.add("active");
    aboutView.setAttribute("aria-hidden", "false");

    if (aboutArena && aboutFoxActor) {
      const arenaWidth = aboutArena.clientWidth || 320;
      const foxWidth = aboutFoxActor.offsetWidth || 68;
      liveFox.x = 12;
      liveFox.direction = 1;
      liveFox.targetX = Math.max(30, (arenaWidth - foxWidth) * 0.5);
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

  // 9. Dark / Light Theme Persistence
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
