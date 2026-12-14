document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const cardContainer = document.getElementById("tilt-card");
  const homeView = document.getElementById("home-view");
  const achievementsView = document.getElementById("achievements-view");

  const tabOverview = document.getElementById("tab-overview");
  const tabAchievements = document.getElementById("tab-achievements");
  const openAchievementsBtn = document.getElementById("open-achievements-btn");
  const backOverviewBtn = document.getElementById("back-overview-btn");
  const brandHomeBtn = document.getElementById("brand-home-btn");
  const themeToggleBtn = document.getElementById("theme-toggle");

  // Lightbox & Local Achievement Photo Preview
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxX = document.getElementById("lightbox-x");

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
    specY: 20,
  };

  // ========================================================================
  // 1. REFINED AMBIENT PARTICLE CANVAS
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
    const count = Math.min(
      55,
      Math.floor((canvas.width * canvas.height) / 21000)
    );
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -Math.random() * 0.25 - 0.06,
      radius: Math.random() * 1.6 + 0.6,
      alpha: Math.random() * 0.4 + 0.15,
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

  function renderBackground() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const isLight = body.classList.contains("light-theme");
    const color = isLight ? "138, 109, 59" : "229, 211, 179";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x > canvas.width) p.x = 0;
      if (p.x < 0) p.x = canvas.width;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color}, ${p.alpha})`;
      ctx.fill();
    }
  }

  // ========================================================================
  // 2. VIEW SWITCHING (Overview <-> Achievements & Connect)
  // ========================================================================
  function showOverview(replay = false) {
    achievementsView.classList.remove("active");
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
      homeView.classList.remove("is-entering");
      void homeView.offsetWidth;
      homeView.classList.add("is-entering");
    }
  }

  function showAchievements() {
    homeView.classList.remove("active");
    homeView.setAttribute("aria-hidden", "true");

    achievementsView.classList.add("active");
    achievementsView.setAttribute("aria-hidden", "false");

    if (tabOverview && tabAchievements) {
      tabAchievements.classList.add("active");
      tabAchievements.setAttribute("aria-selected", "true");
      tabOverview.classList.remove("active");
      tabOverview.setAttribute("aria-selected", "false");
    }
  }

  if (tabOverview) {
    tabOverview.addEventListener("click", () => showOverview(true));
  }

  if (brandHomeBtn) {
    brandHomeBtn.addEventListener("click", () => showOverview(true));
  }

  if (tabAchievements) {
    tabAchievements.addEventListener("click", showAchievements);
  }

  if (openAchievementsBtn) {
    openAchievementsBtn.addEventListener("click", showAchievements);
  }

  if (backOverviewBtn) {
    backOverviewBtn.addEventListener("click", () => showOverview(false));
  }

  // ========================================================================
  // 3. ACHIEVEMENT PHOTO PREVIEW & LIGHTBOX MODAL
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
  // 4. POINTER / TOUCH PARALLAX & ANIMATION LOOP
  // ========================================================================
  function handlePointer(clientX, clientY) {
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.active = true;

    if (cardContainer && window.innerWidth > 640) {
      const rect = cardContainer.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

      cardTilt.targetY = (relX - 0.5) * 4;
      cardTilt.targetX = (0.5 - relY) * 4;
      cardTilt.specX = relX * 100;
      cardTilt.specY = relY * 100;
    }
  }

  window.addEventListener(
    "pointermove",
    (e) => handlePointer(e.clientX, e.clientY),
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
  // 5. DARK / LIGHT THEME PERSISTENCE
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
