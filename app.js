document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const glassStage = document.querySelector(".glass-stage");
  const themeToggleBtn = document.querySelector(".theme-toggle");
  const restartTopBtn = document.getElementById("restart-agent-top");
  const replayJourneyBtn = document.getElementById("replay-journey-btn");

  // Pet-Agent Elements
  const avatarWrap = document.querySelector(".agent-avatar-wrap");
  const foxActor = document.getElementById("fox-actor");
  const foxSvg = document.querySelector(".fox-companion[data-fox-tracker]");
  const speechEl = document.getElementById("agent-speech");
  const controlsEl = document.getElementById("agent-controls");
  const showcaseEl = document.getElementById("profile-showcase");
  const neonRoles = document.querySelectorAll(".neon-role[data-emote]");

  // Conversation State
  let visitorName = "Friend";
  let speechRunId = 0;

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
    glareX: 50,
    glareY: 18,
  };

  const foxGaze = {
    headX: 0,
    headY: 0,
    headRot: 0,
    eyeX: 0,
    eyeY: 0,
  };

  // ========================================================================
  // 1. LIVE INTERACTIVE CANVAS BACKGROUND (Particles + Constellation Web)
  // ========================================================================
  const canvas = document.getElementById("live-bg");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let particles = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initParticles() {
    if (!canvas) return;
    const count = Math.min(68, Math.floor((canvas.width * canvas.height) / 17000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42 - 0.12,
      radius: Math.random() * 1.9 + 0.7,
      alpha: Math.random() * 0.55 + 0.25,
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

  function renderLiveBackground() {
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isLight = body.classList.contains("light-theme");
    const dotColor = isLight ? "2, 132, 199" : "255, 255, 255";
    const lineColor = isLight ? "14, 165, 233" : "186, 230, 253";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      // Subtle pointer repulsion/attraction shimmer
      if (pointer.active) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 150 && dist > 1) {
          p.x -= (dx / dist) * 0.22;
          p.y -= (dy / dist) * 0.22;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${dotColor}, ${p.alpha})`;
      ctx.fill();

      // Connect nearby particles for a sleek constellation network
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 115) {
          const lineAlpha = (1 - dist / 115) * 0.16;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${lineColor}, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  // ========================================================================
  // 2. FOX TYPEWRITER SPEECH & MOOD CONTROLLER
  // ========================================================================
  function setFoxMood(mood) {
    if (!foxActor) return;
    foxActor.classList.remove("is-greeting", "is-thinking", "is-celebrating");
    void foxActor.offsetWidth;
    if (mood) {
      foxActor.classList.add(`is-${mood}`);
    }
  }

  function speakText(text, onComplete) {
    if (!speechEl) return;
    const currentRun = ++speechRunId;
    speechEl.textContent = "";
    if (avatarWrap) avatarWrap.classList.add("is-speaking");

    let index = 0;
    function typeNext() {
      if (currentRun !== speechRunId) return;
      if (index < text.length) {
        speechEl.textContent += text.charAt(index);
        index++;
        setTimeout(typeNext, 20);
      } else {
        if (avatarWrap) avatarWrap.classList.remove("is-speaking");
        if (typeof onComplete === "function") onComplete();
      }
    }
    typeNext();
  }

  // ========================================================================
  // 3. INTERACTIVE 3-STEP CONCIERGE FLOW
  // ========================================================================
  function startStepOne() {
    if (showcaseEl) {
      showcaseEl.hidden = true;
      showcaseEl.classList.remove("is-unlocked");
    }
    setFoxMood("greeting");

    speakText(
      "Hey there! I'm Emil's digital companion. Before I unlock his world for you—what should I call you?",
      () => {
        setFoxMood("thinking");
      }
    );

    controlsEl.innerHTML = `
      <form class="name-prompt-form" id="visitor-name-form" autocomplete="off">
        <input
          type="text"
          id="visitor-name-input"
          class="name-input"
          maxlength="24"
          placeholder="Type your name..."
          aria-label="Your name"
        />
        <button type="submit" class="primary-action-btn">Continue &rarr;</button>
      </form>
      <div class="chip-grid">
        <button type="button" class="choice-chip" data-preset="Explorer">Just Exploring</button>
        <button type="button" class="choice-chip" data-preset="Builder">A Fellow Builder</button>
        <button type="button" class="choice-chip" data-preset="Innovator">Tech Enthusiast</button>
      </div>
      <button type="button" class="skip-link" id="skip-to-profile">Skip straight to Emil's profile &rarr;</button>
    `;

    const form = document.getElementById("visitor-name-form");
    const input = document.getElementById("visitor-name-input");

    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const cleaned = input.value.trim();
        visitorName = cleaned || "Friend";
        startStepTwo();
      });
    }

    controlsEl.querySelectorAll(".choice-chip[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        visitorName = btn.dataset.preset;
        startStepTwo();
      });
    });

    const skipBtn = document.getElementById("skip-to-profile");
    if (skipBtn) {
      skipBtn.addEventListener("click", () => {
        visitorName = "Friend";
        unlockProfile("direct");
      });
    }
  }

  function startStepTwo() {
    setFoxMood("thinking");
    speakText(
      `Nice to meet you, ${visitorName}. What brings you into Emil's space today?`
    );

    controlsEl.innerHTML = `
      <div class="chip-grid">
        <button type="button" class="choice-chip" data-intent="business">Business &amp; Ventures</button>
        <button type="button" class="choice-chip" data-intent="security">Cyber Security &amp; Tech</button>
        <button type="button" class="choice-chip" data-intent="author">Books &amp; Mindset</button>
        <button type="button" class="choice-chip" data-intent="direct">Connect Directly</button>
      </div>
      <button type="button" class="skip-link" id="skip-step-two">Unlock full profile now &rarr;</button>
    `;

    controlsEl.querySelectorAll(".choice-chip[data-intent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        unlockProfile(btn.dataset.intent);
      });
    });

    const skipTwo = document.getElementById("skip-step-two");
    if (skipTwo) {
      skipTwo.addEventListener("click", () => unlockProfile("direct"));
    }
  }

  function unlockProfile(intent) {
    setFoxMood("celebrating");
    controlsEl.innerHTML = "";

    const tailoredMessages = {
      business: `Got it, ${visitorName}! Connecting you with Emil—an Entrepreneur building modern ventures and high-growth digital ecosystems. Reach out anytime below:`,
      security: `Awesome, ${visitorName}! Connecting you with Emil—a Cyber Security Enthusiast, Technophile & IT Nerd passionate about resilient systems. Explore his work below:`,
      author: `Love that, ${visitorName}! Connecting you with Emil—an Author & Entrepreneur sharing sharp insights on strategy, technology, and growth. Connect below:`,
      direct: `All set, ${visitorName}! Here is Emil Benz Mathew's official hub—pick your favorite platform below to connect directly:`,
    };

    speakText(tailoredMessages[intent] || tailoredMessages.direct);

    if (showcaseEl) {
      showcaseEl.hidden = false;
      showcaseEl.classList.remove("is-unlocked");
      void showcaseEl.offsetWidth;
      showcaseEl.classList.add("is-unlocked");
    }
  }

  // Launch Step 1 automatically when the link is opened
  startStepOne();

  if (restartTopBtn) {
    restartTopBtn.addEventListener("click", startStepOne);
  }

  if (replayJourneyBtn) {
    replayJourneyBtn.addEventListener("click", startStepOne);
  }

  // ========================================================================
  // 4. ROLE-REACTIVE FOX EMOTES & INTERACTIVE PETTING
  // ========================================================================
  neonRoles.forEach((role) => {
    const showEmote = () => {
      if (!foxActor) return;
      foxActor.dataset.activeEmote = role.dataset.emote;
      foxActor.classList.add("has-emote");
    };
    const hideEmote = () => {
      if (!foxActor) return;
      foxActor.classList.remove("has-emote");
    };

    role.addEventListener("mouseenter", showEmote);
    role.addEventListener("mouseleave", hideEmote);
    role.addEventListener("focus", showEmote);
    role.addEventListener("blur", hideEmote);
  });

  if (foxActor) {
    foxActor.addEventListener("click", () => {
      foxActor.classList.remove("is-excited");
      void foxActor.offsetWidth;
      foxActor.classList.add("is-excited");
    });
  }

  // ========================================================================
  // 5. POINTER / TOUCH TRACKING + 3D GLASS STAGE + ANIMATION LOOP
  // ========================================================================
  function updatePointer(clientX, clientY) {
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.active = true;

    if (glassStage && window.innerWidth > 640) {
      const rect = glassStage.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

      cardTilt.targetY = (relX - 0.5) * 5;
      cardTilt.targetX = (0.5 - relY) * 5;
      cardTilt.glareX = relX * 100;
      cardTilt.glareY = relY * 100;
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
    cardTilt.targetX = 0;
    cardTilt.targetY = 0;
  });

  function animateLoop() {
    renderLiveBackground();

    if (glassStage) {
      cardTilt.currentX += (cardTilt.targetX - cardTilt.currentX) * 0.08;
      cardTilt.currentY += (cardTilt.targetY - cardTilt.currentY) * 0.08;
      glassStage.style.setProperty("--tilt-x", `${cardTilt.currentX.toFixed(2)}deg`);
      glassStage.style.setProperty("--tilt-y", `${cardTilt.currentY.toFixed(2)}deg`);
      glassStage.style.setProperty("--glare-x", `${cardTilt.glareX.toFixed(1)}%`);
      glassStage.style.setProperty("--glare-y", `${cardTilt.glareY.toFixed(1)}%`);
    }

    if (foxSvg) {
      let targetHeadX = 0;
      let targetHeadY = 0;
      let targetHeadRot = 0;
      let targetEyeX = 0;
      let targetEyeY = 0;

      if (pointer.active) {
        const rect = foxSvg.getBoundingClientRect();
        const anchorX = rect.left + rect.width * 0.66;
        const anchorY = rect.top + rect.height * 0.42;

        const dx = pointer.x - anchorX;
        const dy = pointer.y - anchorY;
        const distance = Math.hypot(dx, dy);
        const reach = Math.min(distance / 280, 1);
        const angle = Math.atan2(dy, dx);

        const normX = Math.cos(angle) * reach;
        const normY = Math.sin(angle) * reach;

        targetHeadX = normX * 2.5;
        targetHeadY = normY * 2;
        targetHeadRot = normY * 10 + normX * 3.5;

        targetEyeX = normX * 2.4;
        targetEyeY = normY * 1.9;
      }

      foxGaze.headX += (targetHeadX - foxGaze.headX) * 0.11;
      foxGaze.headY += (targetHeadY - foxGaze.headY) * 0.11;
      foxGaze.headRot += (targetHeadRot - foxGaze.headRot) * 0.11;
      foxGaze.eyeX += (targetEyeX - foxGaze.eyeX) * 0.15;
      foxGaze.eyeY += (targetEyeY - foxGaze.eyeY) * 0.15;

      foxSvg.style.setProperty("--head-x", `${foxGaze.headX.toFixed(2)}px`);
      foxSvg.style.setProperty("--head-y", `${foxGaze.headY.toFixed(2)}px`);
      foxSvg.style.setProperty("--head-rot", `${foxGaze.headRot.toFixed(2)}deg`);
      foxSvg.style.setProperty("--eye-x", `${foxGaze.eyeX.toFixed(2)}px`);
      foxSvg.style.setProperty("--eye-y", `${foxGaze.eyeY.toFixed(2)}px`);
    }

    requestAnimationFrame(animateLoop);
  }

  requestAnimationFrame(animateLoop);

  // ========================================================================
  // 6. THEME TOGGLE & PERSISTENCE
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
