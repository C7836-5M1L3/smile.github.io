document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const frameEl = document.querySelector(".editorial-frame");
  const themeToggleBtn = document.querySelector(".theme-toggle");
  const restartTopBtn = document.getElementById("restart-agent-top");
  const replayJourneyBtn = document.getElementById("replay-journey-btn");

  // Astral Owl Companion Elements
  const pedestalEl = document.querySelector(".companion-pedestal");
  const owlActor = document.getElementById("companion-actor");
  const owlSvg = document.querySelector(".astral-owl[data-gaze-tracker]");
  const speechEl = document.getElementById("agent-speech");
  const controlsEl = document.getElementById("agent-controls");
  const showcaseEl = document.getElementById("profile-showcase");
  const roleItems = document.querySelectorAll(".role-item[data-emote]");

  let guestName = "Guest";
  let speechRunId = 0;

  const pointer = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.5,
    active: false,
  };

  const frameTilt = {
    currentX: 0,
    currentY: 0,
    targetX: 0,
    targetY: 0,
    sheenX: 50,
    sheenY: 15,
  };

  const owlGaze = {
    headX: 0,
    headY: 0,
    headRot: 0,
    eyeX: 0,
    eyeY: 0,
  };

  // ========================================================================
  // 1. LIVE CELESTIAL ASTROLABE & SILK-DUST CANVAS BACKGROUND
  // ========================================================================
  const canvas = document.getElementById("live-bg");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let dustParticles = [];
  let astrolabeAngle = 0;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initSilkDust() {
    if (!canvas) return;
    const count = Math.min(64, Math.floor((canvas.width * canvas.height) / 18000));
    dustParticles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: -Math.random() * 0.32 - 0.08,
      radius: Math.random() * 2 + 0.7,
      alpha: Math.random() * 0.55 + 0.2,
      isGold: Math.random() > 0.42,
    }));
  }

  if (canvas && ctx) {
    resizeCanvas();
    initSilkDust();
    window.addEventListener("resize", () => {
      resizeCanvas();
      initSilkDust();
    });
  }

  function drawCelestialAstrolabe(isLight) {
    if (!canvas || !ctx) return;
    const cx = canvas.width * 0.5;
    const cy = canvas.height * 0.48;
    const baseRadius = Math.min(canvas.width, canvas.height) * 0.38;

    astrolabeAngle += 0.0012;
    const strokeMain = isLight
      ? "rgba(158, 115, 36, 0.1)"
      : "rgba(232, 200, 126, 0.11)";
    const strokeSub = isLight
      ? "rgba(158, 115, 36, 0.06)"
      : "rgba(255, 250, 240, 0.07)";

    ctx.save();
    ctx.translate(cx, cy);

    // Outer rotating meridian circle
    ctx.save();
    ctx.rotate(astrolabeAngle);
    ctx.beginPath();
    ctx.arc(0, 0, baseRadius, 0, Math.PI * 2);
    ctx.strokeStyle = strokeMain;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Cardinal tick marks on meridian ring
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (baseRadius - 6), Math.sin(a) * (baseRadius - 6));
      ctx.lineTo(Math.cos(a) * (baseRadius + 6), Math.sin(a) * (baseRadius + 6));
      ctx.strokeStyle = strokeMain;
      ctx.stroke();
    }
    ctx.restore();

    // Counter-rotating inner geometric ring
    ctx.save();
    ctx.rotate(-astrolabeAngle * 1.4);
    ctx.beginPath();
    ctx.arc(0, 0, baseRadius * 0.72, 0, Math.PI * 2);
    ctx.setLineDash([4, 8]);
    ctx.strokeStyle = strokeSub;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  function renderLiveBackground() {
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isLight = body.classList.contains("light-theme");

    drawCelestialAstrolabe(isLight);

    const goldRgb = isLight ? "158, 115, 36" : "232, 200, 126";
    const pearlRgb = isLight ? "120, 83, 18" : "255, 250, 240";

    for (let i = 0; i < dustParticles.length; i++) {
      const p = dustParticles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      if (pointer.active) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 1) {
          p.x -= (dx / dist) * 0.2;
          p.y -= (dy / dist) * 0.2;
        }
      }

      const rgb = p.isGold ? goldRgb : pearlRgb;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
      ctx.fill();
    }
  }

  // ========================================================================
  // 2. CONCIERGE SPEECH & COMPANION MOOD CONTROLLER
  // ========================================================================
  function setCompanionMood(mood) {
    if (!owlActor) return;
    owlActor.classList.remove("is-greeting", "is-thinking", "is-celebrating");
    void owlActor.offsetWidth;
    if (mood) {
      owlActor.classList.add(`is-${mood}`);
    }
  }

  function speakDialogue(message, onComplete) {
    if (!speechEl) return;
    const run = ++speechRunId;
    speechEl.textContent = "";
    if (pedestalEl) pedestalEl.classList.add("is-speaking");

    let idx = 0;
    function stepChar() {
      if (run !== speechRunId) return;
      if (idx < message.length) {
        speechEl.textContent += message.charAt(idx);
        idx++;
        setTimeout(stepChar, 19);
      } else {
        if (pedestalEl) pedestalEl.classList.remove("is-speaking");
        if (typeof onComplete === "function") onComplete();
      }
    }
    stepChar();
  }

  // ========================================================================
  // 3. INTERACTIVE CONCIERGE FLOW
  // ========================================================================
  function beginConciergeStepOne() {
    if (showcaseEl) {
      showcaseEl.hidden = true;
      showcaseEl.classList.remove("is-unlocked");
    }
    setCompanionMood("greeting");

    speakDialogue(
      "Welcome. I am Emil's private digital concierge. How may I address you before I present his portfolio?",
      () => {
        setCompanionMood("thinking");
      }
    );

    controlsEl.innerHTML = `
      <form class="guest-form" id="guest-name-form" autocomplete="off">
        <input
          type="text"
          id="guest-name-input"
          class="guest-input"
          maxlength="24"
          placeholder="Enter your name..."
          aria-label="Enter your name"
        />
        <button type="submit" class="gold-submit-btn">Proceed &rarr;</button>
      </form>
      <div class="pill-row">
        <button type="button" class="editorial-pill" data-guest="Distinguished Guest">Distinguished Guest</button>
        <button type="button" class="editorial-pill" data-guest="Fellow Founder">Fellow Founder</button>
        <button type="button" class="editorial-pill" data-guest="Tech Explorer">Tech Explorer</button>
      </div>
      <button type="button" class="skip-prompt" id="skip-concierge">Enter directly to Emil's profile &rarr;</button>
    `;

    const form = document.getElementById("guest-name-form");
    const input = document.getElementById("guest-name-input");

    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        guestName = input.value.trim() || "Guest";
        beginConciergeStepTwo();
      });
    }

    controlsEl.querySelectorAll(".editorial-pill[data-guest]").forEach((btn) => {
      btn.addEventListener("click", () => {
        guestName = btn.dataset.guest;
        beginConciergeStepTwo();
      });
    });

    const skipBtn = document.getElementById("skip-concierge");
    if (skipBtn) {
      skipBtn.addEventListener("click", () => {
        guestName = "Guest";
        revealIdentity("direct");
      });
    }
  }

  function beginConciergeStepTwo() {
    setCompanionMood("thinking");
    speakDialogue(
      `A pleasure to welcome you, ${guestName}. Which facet of Emil's work brings you here today?`
    );

    controlsEl.innerHTML = `
      <div class="pill-row">
        <button type="button" class="editorial-pill" data-focus="ventures">Entrepreneurship &amp; Ventures</button>
        <button type="button" class="editorial-pill" data-focus="security">Cyber Security &amp; IT</button>
        <button type="button" class="editorial-pill" data-focus="author">Writing &amp; Publications</button>
        <button type="button" class="editorial-pill" data-focus="direct">Direct Connection</button>
      </div>
      <button type="button" class="skip-prompt" id="skip-step-two">Unlock full dossier now &rarr;</button>
    `;

    controlsEl.querySelectorAll(".editorial-pill[data-focus]").forEach((btn) => {
      btn.addEventListener("click", () => {
        revealIdentity(btn.dataset.focus);
      });
    });

    const skipTwo = document.getElementById("skip-step-two");
    if (skipTwo) {
      skipTwo.addEventListener("click", () => revealIdentity("direct"));
    }
  }

  function revealIdentity(focus) {
    setCompanionMood("celebrating");
    controlsEl.innerHTML = "";

    const intros = {
      ventures: `Splendid, ${guestName}. Allow me to introduce Emil Benz Mathew—an Entrepreneur crafting modern ventures and strategic digital initiatives. Direct channels are unlocked below:`,
      security: `Excellent, ${guestName}. Presenting Emil Benz Mathew—a Cyber Security Enthusiast, Technophile, and IT Nerd dedicated to resilient systems. Connect with him below:`,
      author: `Wonderful, ${guestName}. Introducing Emil Benz Mathew—an Author and Entrepreneur distilling clear insights on technology and growth. Explore his channels below:`,
      direct: `Allow me to present Emil Benz Mathew, ${guestName}. All official communication and social channels are now unlocked for you below:`,
    };

    speakDialogue(intros[focus] || intros.direct);

    if (showcaseEl) {
      showcaseEl.hidden = false;
      showcaseEl.classList.remove("is-unlocked");
      void showcaseEl.offsetWidth;
      showcaseEl.classList.add("is-unlocked");
    }
  }

  beginConciergeStepOne();

  if (restartTopBtn) {
    restartTopBtn.addEventListener("click", beginConciergeStepOne);
  }

  if (replayJourneyBtn) {
    replayJourneyBtn.addEventListener("click", beginConciergeStepOne);
  }

  // ========================================================================
  // 4. ROLE-REACTIVE EMBLEMS & COMPANION INTERACTION
  // ========================================================================
  roleItems.forEach((item) => {
    const showEmblem = () => {
      if (!owlActor) return;
      owlActor.dataset.activeEmblem = item.dataset.emote;
      owlActor.classList.add("has-emblem");
    };
    const hideEmblem = () => {
      if (!owlActor) return;
      owlActor.classList.remove("has-emblem");
    };

    item.addEventListener("mouseenter", showEmblem);
    item.addEventListener("mouseleave", hideEmblem);
    item.addEventListener("focus", showEmblem);
    item.addEventListener("blur", hideEmblem);
  });

  if (owlActor) {
    owlActor.addEventListener("click", () => {
      owlActor.classList.remove("is-excited");
      void owlActor.offsetWidth;
      owlActor.classList.add("is-excited");
    });
  }

  // ========================================================================
  // 5. POINTER / TOUCH GAZE TRACKING & 3D EDITORIAL FRAME TILT
  // ========================================================================
  function updatePointer(clientX, clientY) {
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.active = true;

    if (frameEl && window.innerWidth > 640) {
      const rect = frameEl.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

      frameTilt.targetY = (relX - 0.5) * 4.6;
      frameTilt.targetX = (0.5 - relY) * 4.6;
      frameTilt.sheenX = relX * 100;
      frameTilt.sheenY = relY * 100;
    }
  }

  window.addEventListener(
    "pointermove",
    (e) => updatePointer(e.clientX, e.clientY),
    { passive: true }
  );

  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    pointer.active = false;
    frameTilt.targetX = 0;
    frameTilt.targetY = 0;
  });

  function animateLoop() {
    renderLiveBackground();

    if (frameEl) {
      frameTilt.currentX += (frameTilt.targetX - frameTilt.currentX) * 0.08;
      frameTilt.currentY += (frameTilt.targetY - frameTilt.currentY) * 0.08;
      frameEl.style.setProperty("--tilt-x", `${frameTilt.currentX.toFixed(2)}deg`);
      frameEl.style.setProperty("--tilt-y", `${frameTilt.currentY.toFixed(2)}deg`);
      frameEl.style.setProperty("--sheen-x", `${frameTilt.sheenX.toFixed(1)}%`);
      frameEl.style.setProperty("--sheen-y", `${frameTilt.sheenY.toFixed(1)}%`);
    }

    if (owlSvg) {
      let targetHeadX = 0;
      let targetHeadY = 0;
      let targetHeadRot = 0;
      let targetEyeX = 0;
      let targetEyeY = 0;

      if (pointer.active) {
        const rect = owlSvg.getBoundingClientRect();
        const anchorX = rect.left + rect.width * 0.5;
        const anchorY = rect.top + rect.height * 0.4;

        const dx = pointer.x - anchorX;
        const dy = pointer.y - anchorY;
        const distance = Math.hypot(dx, dy);
        const reach = Math.min(distance / 280, 1);
        const angle = Math.atan2(dy, dx);

        const normX = Math.cos(angle) * reach;
        const normY = Math.sin(angle) * reach;

        targetHeadX = normX * 2.3;
        targetHeadY = normY * 1.8;
        targetHeadRot = normX * 7 + normY * 3;

        targetEyeX = normX * 2.2;
        targetEyeY = normY * 1.8;
      }

      owlGaze.headX += (targetHeadX - owlGaze.headX) * 0.11;
      owlGaze.headY += (targetHeadY - owlGaze.headY) * 0.11;
      owlGaze.headRot += (targetHeadRot - owlGaze.headRot) * 0.11;
      owlGaze.eyeX += (targetEyeX - owlGaze.eyeX) * 0.15;
      owlGaze.eyeY += (targetEyeY - owlGaze.eyeY) * 0.15;

      owlSvg.style.setProperty("--head-x", `${owlGaze.headX.toFixed(2)}px`);
      owlSvg.style.setProperty("--head-y", `${owlGaze.headY.toFixed(2)}px`);
      owlSvg.style.setProperty("--head-rot", `${owlGaze.headRot.toFixed(2)}deg`);
      owlSvg.style.setProperty("--eye-x", `${owlGaze.eyeX.toFixed(2)}px`);
      owlSvg.style.setProperty("--eye-y", `${owlGaze.eyeY.toFixed(2)}px`);
    }

    requestAnimationFrame(animateLoop);
  }

  requestAnimationFrame(animateLoop);

  // ========================================================================
  // 6. THEME PERSISTENCE (Obsidian Noir <-> Warm Ivory)
  // ========================================================================
  const savedTheme = localStorage.getItem("smile-editorial-theme");
  if (savedTheme === "light") {
    body.classList.add("light-theme");
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      body.classList.toggle("light-theme");
      const activeTheme = body.classList.contains("light-theme")
        ? "light"
        : "dark";
      localStorage.setItem("smile-editorial-theme", activeTheme);
    });
  }
});
