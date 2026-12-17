document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const mainEl = document.getElementById("main");
  const cardContainer = document.getElementById("tilt-card");
  const portalSweep = document.getElementById("portal-sweep");
  const cardBackVeil = document.getElementById("card-back-veil");
  const themeMorphWave = document.getElementById("theme-morph-wave");

  // Transition Overlays
  const shutterStage = document.getElementById("shutter-transition-stage");
  const whoamiUnveilStage = document.getElementById("whoami-unveil-stage");
  const flightStage = document.getElementById("flight-transition-stage");
  const flightDestTag = document.getElementById("flight-dest-tag");
  const spotlightCelebStage = document.getElementById("spotlight-celeb-stage");

  // Flat View Registry
  const VIEWS = {
    home: document.getElementById("home-view"),
    explore: document.getElementById("explore-view"),
    whoami: document.getElementById("whoami-view"),
    achievements: document.getElementById("achievements-view"),
    spotlight: document.getElementById("spotlight-view"),
    countries: document.getElementById("countries-view"),
    thailand: document.getElementById("thailand-view"),
    malaysia: document.getElementById("malaysia-view"),
    connect: document.getElementById("connect-view"),
  };

  const VIEW_TITLES = {
    home: "Home",
    explore: "Explore",
    whoami: "Who am I?",
    achievements: "Achievements",
    spotlight: "Media Spotlight",
    countries: "Countries Visit",
    thailand: "Thailand",
    malaysia: "Malaysia",
    connect: "Connect Me",
  };

  // Top Header Active Pill Icons (Matching Menu Drawer)
  const VIEW_ICONS = {
    home: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" /></svg>',
    explore: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>',
    whoami: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6" /></svg>',
    achievements: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8" /><path d="M12 17v4" /><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 6H4v2a3 3 0 0 0 3 3" /><path d="M17 6h3v2a3 0 0 1-3 3" /></svg>',
    spotlight: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>',
    countries: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3.6 9h16.8" /><path d="M3.6 15h16.8" /><path d="M12 3a14 14 0 0 0 0 18" /><path d="M12 3a14 14 0 0 1 0 18" /></svg>',
    thailand: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3.6 9h16.8" /><path d="M3.6 15h16.8" /><path d="M12 3a14 14 0 0 0 0 18" /><path d="M12 3a14 14 0 0 1 0 18" /></svg>',
    malaysia: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3.6 9h16.8" /><path d="M3.6 15h16.8" /><path d="M12 3a14 14 0 0 0 0 18" /><path d="M12 3a14 14 0 0 1 0 18" /></svg>',
    connect: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4Z" /></svg>',
  };

  // Header & Drawer Controls
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const smartBackBtn = document.getElementById("smart-back-btn");
  const smartBackLabel = document.getElementById("smart-back-label");
  const navDrawer = document.getElementById("nav-drawer");
  const navDrawerBackdrop = document.getElementById("nav-drawer-backdrop");
  const navDrawerClose = document.getElementById("nav-drawer-close");
  const activePageIcon = document.getElementById("active-page-icon");
  const activePageLabel = document.getElementById("active-page-label");
  const navDrawerItems = Array.from(document.querySelectorAll(".nav-drawer-item"));
  const navTriggers = Array.from(document.querySelectorAll("[data-nav-target]"));

  // Page Action Triggers
  const toKnowMoreBtn = document.getElementById("to-know-more-btn");
  const countryTriggers = Array.from(document.querySelectorAll("[data-open-country]"));
  const spotlightTriggers = Array.from(document.querySelectorAll("[data-open-spotlight]"));
  const spotlightFeaturePhoto = document.getElementById("spotlight-feature-photo");

  // Profile Upload Preview
  const profileInput = document.getElementById("profile-file-input");
  const profileImg = document.getElementById("profile-photo-img");
  const avatarFallback = document.getElementById("avatar-fallback");

  // Achievements Add-New Controls & Synced Explore Container
  const achievementsCardsContainer = document.getElementById("achievements-cards-container");
  const exploreAchievementsContainer = document.getElementById("explore-achievements-container");
  const toggleAddAchBtn = document.getElementById("toggle-add-ach-btn");
  const addAchForm = document.getElementById("add-ach-form");
  const cancelAddAchBtn = document.getElementById("cancel-add-ach-btn");
  const newAchPhotoInput = document.getElementById("new-ach-photo");
  const newAchPreview = document.getElementById("new-ach-preview");
  const newAchDropText = document.getElementById("new-ach-drop-text");
  const newAchBadgeInput = document.getElementById("new-ach-badge");
  const newAchTitleInput = document.getElementById("new-ach-title");
  const newAchDescInput = document.getElementById("new-ach-desc");
  let pendingNewAchImage = "";

  // Local Canvases
  const whoamiCanvas = document.getElementById("whoami-galaxy-canvas");
  const whoamiCtx = whoamiCanvas ? whoamiCanvas.getContext("2d") : null;
  let whoamiAnimId = null;

  const spotCanvas = document.getElementById("spotlight-fx-canvas");
  const spotCtx = spotCanvas ? spotCanvas.getContext("2d") : null;
  let spotDots = [];
  let spotAnimId = null;

  // Theme & Lightbox
  const themeToggleBtn = document.getElementById("theme-toggle");
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxX = document.getElementById("lightbox-x");

  // State
  let currentView = "home";
  let navStack = [];
  let transitionTimers = [];
  let exploreRevealUnlockTimer = null;
  let typewriterInterval = null;
  let warpBoost = 1;
  let lastMainTimestamp = 0;

  let isActivelyScrolling = false;
  let scrollIdleTimer = null;

  function markActivelyScrolling() {
    isActivelyScrolling = true;
    if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => {
      isActivelyScrolling = false;
    }, 180);
  }

  let exploreScrollCards = [];
  let exploreLastScrollY = window.scrollY || 0;
  let exploreScrollDir = "down";
  let exploreScrollTicking = false;
  let explorePulseReady = false;
  let activeBeamSet = new Set();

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
  // 0. WHO AM I? AUDIO + BEAT ANALYSER (Whoami_audio.mp3)
  // ========================================================================
  const whoamiPiano = (() => {
    const audioEl = document.getElementById("whoami-piano-audio");
    const targetVolume = 0.78;
    const fadeDurationMs = 1800;
    let shouldPlay = false;
    let isFadingOut = false;
    let fadeRafId = null;
    let watchdogTimer = null;

    let audioCtx = null;
    let analyser = null;
    let freqData = null;
    let analyserConnected = false;
    let smoothedBeat = 0;
    let smoothedBass = 0;
    let smoothedTreble = 0;

    if (audioEl) {
      audioEl.volume = 0;
      audioEl.loop = true;
      audioEl.muted = false;
    }

    function initBeatAnalyser() {
      if (!audioEl || analyserConnected) return;
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = audioCtx || new AudioContextClass();
        if (audioCtx.state === "suspended") {
          audioCtx.resume().catch(() => {});
        }
        const source = audioCtx.createMediaElementSource(audioEl);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        freqData = new Uint8Array(analyser.frequencyBinCount);
        source.connect(analyser);
        analyser.connect(audioCtx.destination);
        analyserConnected = true;
      } catch (e) {
        analyserConnected = false;
      }
    }

    function cancelFade() {
      if (fadeRafId) {
        cancelAnimationFrame(fadeRafId);
        fadeRafId = null;
      }
    }

    function stopWatchdog() {
      if (watchdogTimer) {
        clearInterval(watchdogTimer);
        watchdogTimer = null;
      }
    }

    function animateFade(fromVol, toVol, durationMs, onComplete) {
      cancelFade();
      if (!audioEl) return;
      const startTime = performance.now();
      audioEl.volume = Math.max(0, Math.min(1, fromVol));

      function step(now) {
        if (!audioEl) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        const nextVol = fromVol + (toVol - fromVol) * eased;
        audioEl.volume = Math.max(0, Math.min(1, nextVol));

        if (progress < 1) {
          fadeRafId = requestAnimationFrame(step);
        } else {
          fadeRafId = null;
          if (typeof onComplete === "function") onComplete();
        }
      }

      fadeRafId = requestAnimationFrame(step);
    }

    function ensurePlaying() {
      if (!audioEl || !shouldPlay || isFadingOut) return;
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      audioEl.loop = true;
      audioEl.muted = false;
      if (audioEl.volume < 0.08) {
        audioEl.volume = targetVolume;
      }
      if (audioEl.paused || audioEl.ended) {
        if (audioEl.ended) {
          try {
            audioEl.currentTime = 0;
          } catch (e) {}
        }
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }
    }

    function startWatchdog() {
      stopWatchdog();
      watchdogTimer = setInterval(() => {
        if (shouldPlay && !isFadingOut && currentView === "whoami" && audioEl) {
          ensurePlaying();
        }
      }, 900);
    }

    function runFadeInFromZero() {
      if (!audioEl || !shouldPlay || isFadingOut) return;
      initBeatAnalyser();
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      audioEl.loop = true;
      audioEl.muted = false;
      audioEl.volume = 0;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            if (shouldPlay && !isFadingOut) {
              animateFade(0, targetVolume, fadeDurationMs);
            }
          })
          .catch(() => {});
      } else {
        animateFade(0, targetVolume, fadeDurationMs);
      }
    }

    function start() {
      shouldPlay = true;
      isFadingOut = false;
      if (!audioEl) return;
      try {
        audioEl.currentTime = 0;
      } catch (e) {}
      runFadeInFromZero();
      startWatchdog();
    }

    function stop() {
      shouldPlay = false;
      isFadingOut = true;
      stopWatchdog();
      cancelFade();
      if (!audioEl) return;
      const currentVol = audioEl.volume;
      if (audioEl.paused || currentVol <= 0.01) {
        audioEl.pause();
        audioEl.volume = 0;
        try {
          audioEl.currentTime = 0;
        } catch (e) {}
        isFadingOut = false;
        return;
      }
      animateFade(currentVol, 0, 500, () => {
        if (!shouldPlay && audioEl) {
          audioEl.pause();
          audioEl.volume = 0;
          try {
            audioEl.currentTime = 0;
          } catch (e) {}
        }
        isFadingOut = false;
      });
    }

    function unlockIfPending() {
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      if (shouldPlay && !isFadingOut && audioEl) {
        initBeatAnalyser();
        ensurePlaying();
      }
    }

    if (audioEl) {
      audioEl.addEventListener("ended", () => {
        if (shouldPlay && !isFadingOut) {
          try {
            audioEl.currentTime = 0;
          } catch (e) {}
          ensurePlaying();
        }
      });

      audioEl.addEventListener("pause", () => {
        if (shouldPlay && !isFadingOut && currentView === "whoami") {
          setTimeout(() => {
            if (shouldPlay && !isFadingOut && currentView === "whoami") {
              ensurePlaying();
            }
          }, 120);
        }
      });

      audioEl.addEventListener("stalled", () => {
        if (shouldPlay && !isFadingOut && currentView === "whoami") {
          ensurePlaying();
        }
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && shouldPlay && !isFadingOut && currentView === "whoami") {
        ensurePlaying();
      }
    });

    function getBeatMetrics() {
      const playing = Boolean(audioEl && !audioEl.paused && !audioEl.ended);
      const t = audioEl ? audioEl.currentTime || 0 : 0;
      const volFactor = audioEl
        ? Math.max(0.2, Math.min(1, audioEl.volume / targetVolume))
        : 0.35;

      let rawBeat = 0.22;
      let rawBass = 0.18;
      let rawTreble = 0.18;
      let usedRealFreq = false;

      if (playing && analyserConnected && analyser && freqData) {
        try {
          analyser.getByteFrequencyData(freqData);
          let bassSum = 0;
          let midSum = 0;
          let trebleSum = 0;
          const bassEnd = Math.min(12, freqData.length);
          const midEnd = Math.min(48, freqData.length);
          const trebleEnd = Math.min(96, freqData.length);

          for (let i = 0; i < bassEnd; i++) bassSum += freqData[i];
          for (let i = bassEnd; i < midEnd; i++) midSum += freqData[i];
          for (let i = midEnd; i < trebleEnd; i++) trebleSum += freqData[i];

          rawBass = Math.min(1.35, (bassSum / Math.max(1, bassEnd * 255)) * 1.85);
          const midAvg = midSum / Math.max(1, (midEnd - bassEnd) * 255);
          rawTreble = Math.min(1.35, (trebleSum / Math.max(1, (trebleEnd - midEnd) * 255)) * 1.9);
          rawBeat = Math.min(1.5, (rawBass * 0.65 + midAvg * 1.45) * 1.25);
          if (rawBeat > 0.04 || rawBass > 0.04) {
            usedRealFreq = true;
          }
        } catch (e) {
          usedRealFreq = false;
        }
      }

      if (!playing) {
        rawBeat = 0.2 + 0.06 * Math.sin(performance.now() * 0.002);
        rawBass = 0.18;
        rawTreble = 0.16;
      } else if (!usedRealFreq) {
        // Dynamic beat peaks & calm intervals synced to playback time
        const barPhase = (t * 2.4) % 1;
        const beatAccent = Math.pow(Math.max(0, 1 - barPhase * 2.1), 2.0);
        const phraseWave = 0.55 + 0.45 * Math.sin(t * 1.65);
        rawBeat = Math.min(1.4, (phraseWave * 0.65 + beatAccent * 0.85) * volFactor);
        rawBass = Math.min(1.25, (0.25 + beatAccent * 0.95) * volFactor);
        rawTreble = Math.min(1.2, (0.3 + 0.5 * Math.abs(Math.sin(t * 3.2))) * volFactor);
      }

      // Responsive smoothing so speed visibly increases on beats and eases down on soft parts
      const rate = rawBeat > smoothedBeat ? 0.34 : 0.18;
      smoothedBeat += (rawBeat - smoothedBeat) * rate;
      smoothedBass += (rawBass - smoothedBass) * (rawBass > smoothedBass ? 0.38 : 0.2);
      smoothedTreble += (rawTreble - smoothedTreble) * 0.26;

      // Speed multiplier scales up smoothly with music beat energy
      const beatSpeed = playing
        ? Math.max(0.65, Math.min(3.2, 0.65 + smoothedBeat * 1.85))
        : 0.45;

      return {
        energy: Math.max(0.2, Math.min(1.5, smoothedBeat)),
        bass: Math.max(0.15, Math.min(1.35, smoothedBass)),
        treble: Math.max(0.15, Math.min(1.35, smoothedTreble)),
        speed: beatSpeed,
        isPlaying: playing,
        time: t,
      };
    }

    function getEnergy() {
      return getBeatMetrics().energy;
    }

    return { start, stop, unlockIfPending, getEnergy, getBeatMetrics };
  })();

  ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
    window.addEventListener(evt, () => whoamiPiano.unlockIfPending(), { passive: true });
  });

  // ========================================================================
  // 1. MAIN COSMIC SPACE, AQUATIC OCEAN FISH & CONSTELLATION (#live-bg)
  // ========================================================================
  const canvas = document.getElementById("live-bg");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let deepStars = [];
  let constellationNodes = [];
  let comets = [];
  let aquaticFish = [];
  let acousticWaves = [];
  let tapRipples = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createComet(randomStart) {
    const w = canvas ? canvas.width : window.innerWidth;
    const h = canvas ? canvas.height : window.innerHeight;
    const angle = (Math.PI / 180) * (24 + Math.random() * 14);
    const speed = 4.0 + Math.random() * 4.2;
    return {
      x: randomStart ? Math.random() * w : -120 - Math.random() * 240,
      y: randomStart ? Math.random() * h * 0.85 : Math.random() * h * 0.65 - 80,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      tailLen: 95 + Math.random() * 115,
      size: 1.8 + Math.random() * 1.4,
      alpha: 0.72 + Math.random() * 0.28,
      isSecondary: Math.random() > 0.65,
    };
  }

  function createAquaticFish(randomX) {
    const w = canvas ? canvas.width : window.innerWidth;
    const h = canvas ? canvas.height : window.innerHeight;
    const dir = Math.random() > 0.35 ? 1 : -1;
    const variant = Math.floor(Math.random() * 3);
    const scale = 0.72 + Math.random() * 0.78;
    const baseSpeed = (0.75 + Math.random() * 1.15) * (variant === 0 ? 1.2 : 0.92);

    return {
      x: randomX
        ? Math.random() * w
        : dir === 1
        ? -75 - Math.random() * 140
        : w + 75 + Math.random() * 140,
      y: h * (0.1 + Math.random() * 0.82),
      vx: dir * baseSpeed,
      dir: dir,
      variant: variant,
      scale: scale,
      tailPhase: Math.random() * Math.PI * 2,
      tailSpeed: 0.085 + Math.random() * 0.055,
      wavePhase: Math.random() * Math.PI * 2,
      alpha: 0.36 + Math.random() * 0.34,
      tone: Math.floor(Math.random() * 3),
    };
  }

  function initCosmicScene() {
    if (!canvas) return;
    const area = canvas.width * canvas.height;
    const starCount = Math.min(80, Math.floor(area / 14500));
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

    const nodeCount = Math.min(28, Math.floor(area / 36000));
    constellationNodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34 - 0.06,
      radius: Math.random() * 1.7 + 0.7,
      alpha: Math.random() * 0.45 + 0.22,
    }));

    comets = Array.from({ length: 5 }, (_, idx) => createComet(idx < 2));

    const fishCount = Math.min(11, Math.max(6, Math.floor(area / 115000)));
    aquaticFish = Array.from({ length: fishCount }, () => createAquaticFish(true));
    acousticWaves = [];
  }

  function drawSingleAquaticFish(f, dt) {
    if (!ctx) return;
    f.tailPhase += f.tailSpeed * dt;
    f.wavePhase += 0.024 * dt;
    const swimOffsetY = Math.sin(f.wavePhase) * 8.5;
    const wag = Math.sin(f.tailPhase) * 0.34;
    const s = f.scale;

    const fillRgb =
      f.tone === 0
        ? "45, 212, 191"
        : f.tone === 1
        ? "56, 189, 248"
        : "125, 211, 252";

    ctx.save();
    ctx.translate(f.x, f.y + swimOffsetY);
    if (f.dir === -1) ctx.scale(-1, 1);
    ctx.scale(s, s);

    ctx.strokeStyle = `rgba(${fillRgb}, ${(f.alpha * 0.32).toFixed(3)})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(22, 0, 14 + ((f.tailPhase * 2.5) % 8), -0.45, 0.45);
    ctx.stroke();

    ctx.save();
    ctx.translate(-16, 0);
    ctx.rotate(wag);
    ctx.fillStyle = `rgba(${fillRgb}, ${(f.alpha * 0.85).toFixed(3)})`;
    ctx.beginPath();
    if (f.variant === 0) {
      ctx.moveTo(0, 0);
      ctx.lineTo(-14, -9);
      ctx.lineTo(-8, 0);
      ctx.lineTo(-14, 9);
    } else if (f.variant === 1) {
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-12, -11, -15, -7);
      ctx.quadraticCurveTo(-11, 0, -15, 7);
      ctx.quadraticCurveTo(-12, 11, 0, 0);
    } else {
      ctx.moveTo(0, 0);
      ctx.lineTo(-16, -6);
      ctx.lineTo(-12, 1);
      ctx.lineTo(-16, 7);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = `rgba(${fillRgb}, ${f.alpha.toFixed(3)})`;
    ctx.beginPath();
    if (f.variant === 0) {
      ctx.moveTo(20, 0);
      ctx.quadraticCurveTo(4, -7.5, -16, 0);
      ctx.quadraticCurveTo(4, 7.5, 20, 0);
    } else if (f.variant === 1) {
      ctx.moveTo(18, 0);
      ctx.bezierCurveTo(10, -10.5, -6, -9.5, -16, 0);
      ctx.bezierCurveTo(-6, 9.5, 10, 10.5, 18, 0);
    } else {
      ctx.moveTo(16, 0);
      ctx.quadraticCurveTo(2, -12, -15, 0);
      ctx.quadraticCurveTo(2, 12, 16, 0);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = `rgba(${fillRgb}, ${(f.alpha * 0.65).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(2, -6);
    ctx.lineTo(-5, -13);
    ctx.lineTo(-9, -5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = `rgba(240, 253, 250, ${(Math.min(1, f.alpha + 0.25)).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(11.5, -2.2, 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  if (canvas && ctx) {
    resizeCanvas();
    initCosmicScene();
    window.addEventListener("resize", () => {
      resizeCanvas();
      initCosmicScene();
      if (currentView === "whoami") startWhoamiMusicSyncedThemeFx();
      if (currentView === "spotlight") startSpotlightDotsFx();
      if (currentView === "explore") updateExploreHorizonScroll(false);
    });
  }

  window.addEventListener(
    "pointerdown",
    (e) => {
      if (
        body.classList.contains("no-cosmic-comets") ||
        body.classList.contains("whoami-clean-outer")
      ) {
        return;
      }

      if (body.classList.contains("solaris-theme")) {
        acousticWaves.push({
          x: e.clientX,
          y: e.clientY,
          radius: 8,
          alpha: 0.7,
        });
        const f = createAquaticFish(false);
        f.y = Math.max(40, Math.min((canvas ? canvas.height : 700) - 40, e.clientY));
        aquaticFish.push(f);
        if (aquaticFish.length > 14) aquaticFish.shift();
        return;
      }

      tapRipples.push({ x: e.clientX, y: e.clientY, radius: 6, alpha: 0.72 });
      const c = createComet(false);
      c.y = Math.max(-40, e.clientY - 160);
      comets.push(c);
      if (comets.length > 7) comets.shift();
    },
    { passive: true }
  );

  function renderCosmicBackground(dtScale) {
    if (!canvas || !ctx) return;
    if (isActivelyScrolling) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (
      body.classList.contains("no-cosmic-comets") ||
      body.classList.contains("whoami-clean-outer")
    ) {
      return;
    }

    const isAquatic = body.classList.contains("solaris-theme");

    if (isAquatic) {
      for (let i = 0; i < deepStars.length; i++) {
        const s = deepStars[i];
        s.x += s.driftX * 0.7 * dtScale;
        s.y -= (0.14 + s.radius * 0.06) * dtScale;
        s.twinklePhase += s.twinkleSpeed * dtScale;
        if (s.y < -8) {
          s.y = canvas.height + 8;
          s.x = Math.random() * canvas.width;
        }
        if (s.x < 0) s.x = canvas.width;
        if (s.x > canvas.width) s.x = 0;
        const alpha = s.baseAlpha * 0.65 * (0.55 + 0.45 * Math.sin(s.twinklePhase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * 1.15, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(153, 246, 228, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      for (let i = 0; i < aquaticFish.length; i++) {
        const f = aquaticFish[i];
        f.x += f.vx * dtScale;
        drawSingleAquaticFish(f, dtScale);

        if (f.dir === 1 && f.x > canvas.width + 110) {
          aquaticFish[i] = createAquaticFish(false);
        } else if (f.dir === -1 && f.x < -110) {
          aquaticFish[i] = createAquaticFish(false);
        }
      }

      for (let i = acousticWaves.length - 1; i >= 0; i--) {
        const wv = acousticWaves[i];
        wv.radius += 2.6 * dtScale;
        wv.alpha *= Math.pow(0.94, dtScale);
        if (wv.alpha < 0.02) {
          acousticWaves.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(wv.x, wv.y, wv.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(45, 212, 191, ${wv.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
      return;
    }

    const starRgb = "255, 255, 255";
    const primaryRgb = "56, 189, 248";
    const secondaryRgb = "129, 140, 248";

    warpBoost += (1 - warpBoost) * Math.min(1, 0.045 * dtScale);
    const step = warpBoost * dtScale;

    for (let i = 0; i < deepStars.length; i++) {
      const s = deepStars[i];
      s.x += s.driftX * step;
      s.y += s.driftY * step;
      s.twinklePhase += s.twinkleSpeed * dtScale;
      if (s.y < 0) s.y = canvas.height;
      if (s.x < 0) s.x = canvas.width;
      if (s.x > canvas.width) s.x = 0;
      const alpha = s.baseAlpha * (0.55 + 0.45 * Math.sin(s.twinklePhase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${starRgb}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    for (let i = 0; i < constellationNodes.length; i++) {
      const p = constellationNodes[i];
      p.x += p.vx * step;
      p.y += p.vy * step;
      if (p.x > canvas.width) p.x = 0;
      if (p.x < 0) p.x = canvas.width;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${primaryRgb}, ${p.alpha})`;
      ctx.fill();
    }

    for (let i = 0; i < comets.length; i++) {
      const c = comets[i];
      c.x += c.vx * step;
      c.y += c.vy * step;
      const speedMag = Math.hypot(c.vx, c.vy) || 1;
      const tailX = c.x - (c.vx / speedMag) * c.tailLen * (0.85 + warpBoost * 0.22);
      const tailY = c.y - (c.vy / speedMag) * c.tailLen * (0.85 + warpBoost * 0.22);
      const coreRgb = c.isSecondary ? secondaryRgb : primaryRgb;

      const tailGrad = ctx.createLinearGradient(c.x, c.y, tailX, tailY);
      tailGrad.addColorStop(0, `rgba(${starRgb}, ${c.alpha})`);
      tailGrad.addColorStop(0.28, `rgba(${coreRgb}, ${(c.alpha * 0.72).toFixed(3)})`);
      tailGrad.addColorStop(1, `rgba(${coreRgb}, 0)`);

      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = tailGrad;
      ctx.lineWidth = c.size * 1.35;
      ctx.lineCap = "round";
      ctx.stroke();

      const headHalo = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.size * 5.2);
      headHalo.addColorStop(0, `rgba(${starRgb}, ${c.alpha})`);
      headHalo.addColorStop(0.45, `rgba(${coreRgb}, ${(c.alpha * 0.45).toFixed(3)})`);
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
      r.radius += 4 * dtScale;
      r.alpha *= Math.pow(0.93, dtScale);
      if (r.alpha < 0.02) {
        tapRipples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${primaryRgb}, ${r.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
  }

  // ========================================================================
  // 2. WHO AM I? ONLY — BEAT-SPEED-SYNCED ANIMATED THEME
  // ========================================================================
  function stopWhoamiMusicSyncedThemeFx() {
    if (whoamiAnimId) {
      cancelAnimationFrame(whoamiAnimId);
      whoamiAnimId = null;
    }
  }

  function startWhoamiMusicSyncedThemeFx() {
    stopWhoamiMusicSyncedThemeFx();
    const whoamiPanel = VIEWS.whoami;
    if (!whoamiCanvas || !whoamiCtx || !whoamiPanel) return;

    const rect = whoamiPanel.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(420, Math.floor(rect.height));
    whoamiCanvas.width = w;
    whoamiCanvas.height = h;

    const motes = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      baseR: 1.5 + Math.random() * 2.2,
      vy: -(0.22 + Math.random() * 0.28),
      vx: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      beatWeight: 0.45 + (i % 5) * 0.22,
      baseAlpha: 0.2 + Math.random() * 0.26,
    }));

    const beatRings = [];
    let ringCooldown = 0;
    let lastBeatPeak = 0;
    let wavePhase = 0;

    function drawBeatSpeedSyncedTheme() {
      if (currentView !== "whoami") return;
      whoamiCtx.clearRect(0, 0, whoamiCanvas.width, whoamiCanvas.height);

      const cw = whoamiCanvas.width;
      const ch = whoamiCanvas.height;
      const beat = whoamiPiano.getBeatMetrics();
      const spd = beat.speed;
      const isAquatic = body.classList.contains("solaris-theme");

      const primaryRgb = isAquatic ? "45, 212, 191" : "56, 189, 248";
      const secondaryRgb = isAquatic ? "56, 189, 248" : "129, 140, 248";

      // Speed increases directly with beat.speed
      wavePhase += 0.018 * spd;

      // Spawn beat-driven expanding pulse rings
      if (ringCooldown > 0) ringCooldown -= 1;
      if (
        beat.isPlaying &&
        ringCooldown <= 0 &&
        beat.bass > 0.42 &&
        beat.bass > lastBeatPeak + 0.05
      ) {
        beatRings.push({
          cx: cw * 0.5,
          cy: ch * 0.34,
          radius: 24 + beat.bass * 26,
          maxRadius: Math.min(cw, ch) * (0.62 + beat.bass * 0.2),
          alpha: Math.min(0.5, 0.24 + beat.bass * 0.26),
        });
        if (beatRings.length > 5) beatRings.shift();
        ringCooldown = Math.max(8, Math.round(22 / spd));
      }
      lastBeatPeak = beat.bass * 0.84;

      // Ambient beat glow behind the B&W portrait
      const auraR = Math.max(cw, ch) * (0.34 + beat.bass * 0.22);
      const auraGrad = whoamiCtx.createRadialGradient(
        cw * 0.5,
        ch * 0.34,
        8,
        cw * 0.5,
        ch * 0.34,
        auraR
      );
      auraGrad.addColorStop(
        0,
        `rgba(${primaryRgb}, ${(0.06 + beat.bass * 0.14).toFixed(3)})`
      );
      auraGrad.addColorStop(
        0.6,
        `rgba(${secondaryRgb}, ${(0.03 + beat.energy * 0.07).toFixed(3)})`
      );
      auraGrad.addColorStop(1, `rgba(${primaryRgb}, 0)`);

      whoamiCtx.fillStyle = auraGrad;
      whoamiCtx.fillRect(0, 0, cw, ch);

      // Rings expand faster when beat speed rises
      for (let rIdx = beatRings.length - 1; rIdx >= 0; rIdx--) {
        const rg = beatRings[rIdx];
        rg.radius += 2.0 * spd;
        rg.alpha *= Math.pow(0.96, Math.max(0.7, spd * 0.75));
        if (rg.alpha < 0.015 || rg.radius > rg.maxRadius) {
          beatRings.splice(rIdx, 1);
          continue;
        }
        whoamiCtx.beginPath();
        whoamiCtx.arc(rg.cx, rg.cy, rg.radius, 0, Math.PI * 2);
        whoamiCtx.strokeStyle = `rgba(${primaryRgb}, ${rg.alpha.toFixed(3)})`;
        whoamiCtx.lineWidth = 1.35 + beat.bass * 0.6;
        whoamiCtx.stroke();
      }

      // Beat-speed-reactive wave bands
      const bands = [
        {
          yBase: ch * 0.23,
          amp: 8 + beat.energy * 24 + beat.bass * 12,
          freq: 0.0085 + beat.treble * 0.003,
          phase: wavePhase,
          rgb: primaryRgb,
          alpha: 0.16 + beat.energy * 0.22,
          width: 1.3 + beat.bass * 1.1,
        },
        {
          yBase: ch * 0.66,
          amp: 7 + beat.energy * 19 + beat.treble * 10,
          freq: 0.0072,
          phase: -wavePhase * 0.92,
          rgb: secondaryRgb,
          alpha: 0.13 + beat.energy * 0.17,
          width: 1.2 + beat.energy * 0.8,
        },
      ];

      for (let b = 0; b < bands.length; b++) {
        const wb = bands[b];
        whoamiCtx.beginPath();
        for (let x = 0; x <= cw; x += 12) {
          const envelope = Math.sin((x / cw) * Math.PI);
          const harmonic =
            Math.sin(x * wb.freq + wb.phase) * 0.72 +
            Math.cos(x * wb.freq * 2.1 - wb.phase * 1.3) * 0.28 * beat.treble;
          const y = wb.yBase + harmonic * wb.amp * envelope;
          if (x === 0) whoamiCtx.moveTo(x, y);
          else whoamiCtx.lineTo(x, y);
        }
        whoamiCtx.strokeStyle = `rgba(${wb.rgb}, ${wb.alpha.toFixed(3)})`;
        whoamiCtx.lineWidth = wb.width;
        whoamiCtx.lineCap = "round";
        whoamiCtx.stroke();
      }

      // Motes move faster with beat.speed and react to beat weight
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.phase += 0.022 * spd;
        m.x += (m.vx * spd + Math.sin(m.phase) * beat.treble * 0.65);
        m.y += m.vy * spd - beat.bass * m.beatWeight * 0.35;

        if (m.y < -18) {
          m.y = ch + 14;
          m.x = Math.random() * cw;
        }
        if (m.x < -18) m.x = cw + 18;
        if (m.x > cw + 18) m.x = -18;

        const beatScale = 0.8 + beat.energy * m.beatWeight * 0.65;
        const alpha = Math.min(
          0.88,
          m.baseAlpha * (0.6 + beat.energy * m.beatWeight * 0.75)
        );
        const radius = m.baseR * beatScale;

        const moteGrad = whoamiCtx.createRadialGradient(m.x, m.y, 0, m.x, m.y, radius * 3.5);
        moteGrad.addColorStop(0, `rgba(224, 242, 254, ${Math.min(0.85, alpha * 1.15).toFixed(3)})`);
        moteGrad.addColorStop(0.5, `rgba(${primaryRgb}, ${alpha.toFixed(3)})`);
        moteGrad.addColorStop(1, `rgba(${primaryRgb}, 0)`);

        whoamiCtx.beginPath();
        whoamiCtx.arc(m.x, m.y, radius * 3.5, 0, Math.PI * 2);
        whoamiCtx.fillStyle = moteGrad;
        whoamiCtx.fill();
      }

      whoamiAnimId = requestAnimationFrame(drawBeatSpeedSyncedTheme);
    }

    whoamiAnimId = requestAnimationFrame(drawBeatSpeedSyncedTheme);
  }

  // ========================================================================
  // 3. SPOTLIGHT-ONLY LOCAL DOTS CANVAS
  // ========================================================================
  function stopSpotlightDotsFx() {
    if (spotAnimId) {
      cancelAnimationFrame(spotAnimId);
      spotAnimId = null;
    }
  }

  function startSpotlightDotsFx() {
    stopSpotlightDotsFx();
    const spotlightPanel = VIEWS.spotlight;
    if (!spotCanvas || !spotCtx || !spotlightPanel) return;

    const rect = spotlightPanel.getBoundingClientRect();
    spotCanvas.width = Math.max(260, Math.floor(rect.width));
    spotCanvas.height = Math.max(420, Math.floor(rect.height));

    const isAquatic = body.classList.contains("solaris-theme");
    const dotRgb = isAquatic ? "45, 212, 191" : "56, 189, 248";

    spotDots = Array.from({ length: 28 }, () => ({
      x: Math.random() * spotCanvas.width,
      y: Math.random() * spotCanvas.height,
      r: 1.5 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -0.18 - Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.025,
    }));

    function drawDots() {
      if (currentView !== "spotlight") return;
      spotCtx.clearRect(0, 0, spotCanvas.width, spotCanvas.height);
      for (let i = 0; i < spotDots.length; i++) {
        const d = spotDots[i];
        d.x += d.vx;
        d.y += d.vy;
        d.phase += d.speed;
        if (d.y < -10) d.y = spotCanvas.height + 10;
        if (d.x < -10) d.x = spotCanvas.width + 10;
        if (d.x > spotCanvas.width + 10) d.x = -10;
        const glowAlpha = 0.24 + 0.52 * (0.5 + 0.5 * Math.sin(d.phase));
        spotCtx.beginPath();
        spotCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        spotCtx.fillStyle = `rgba(${dotRgb}, ${glowAlpha.toFixed(3)})`;
        spotCtx.fill();
      }
      spotAnimId = requestAnimationFrame(drawDots);
    }

    spotAnimId = requestAnimationFrame(drawDots);
  }

  // ========================================================================
  // 4. EXPLORE-ONLY HORIZON-BEAM & ELASTIC DEPTH SCROLL TRANSITION
  // ========================================================================
  function teardownExploreHorizonScroll() {
    if (exploreRevealUnlockTimer) {
      clearTimeout(exploreRevealUnlockTimer);
      exploreRevealUnlockTimer = null;
    }
    explorePulseReady = false;
    activeBeamSet.clear();
    exploreScrollCards.forEach((el) => {
      el.classList.remove(
        "is-beam-focused",
        "beam-dir-down",
        "beam-dir-up",
        "beam-sweep-down",
        "beam-sweep-up"
      );
    });
    exploreScrollCards = [];
  }

  function triggerHorizonSweep(el, direction) {
    if (!el.classList.contains("explore-beam-card")) return;
    const sweepClass = direction === "down" ? "beam-sweep-down" : "beam-sweep-up";
    el.classList.remove("beam-sweep-down", "beam-sweep-up");
    void el.offsetWidth;
    el.classList.add(sweepClass);

    clearTimeout(el._horizonSweepTimer);
    el._horizonSweepTimer = setTimeout(() => {
      el.classList.remove("beam-sweep-down", "beam-sweep-up");
    }, 640);
  }

  function updateExploreHorizonScroll(allowPulse) {
    if (currentView !== "explore" || !VIEWS.explore) return;

    const vh = window.innerHeight || 800;
    const bandTop = vh * 0.16;
    const bandBottom = vh * 0.84;
    const dirClass = exploreScrollDir === "down" ? "beam-dir-down" : "beam-dir-up";

    for (let i = 0; i < exploreScrollCards.length; i++) {
      const el = exploreScrollCards[i];
      const rect = el.getBoundingClientRect();
      if (rect.height === 0) continue;

      const elemCenter = rect.top + rect.height * 0.5;
      const inBand = elemCenter >= bandTop && elemCenter <= bandBottom;

      el.classList.remove("beam-dir-down", "beam-dir-up");
      el.classList.add(dirClass);

      if (inBand) {
        if (!activeBeamSet.has(el)) {
          activeBeamSet.add(el);
          el.classList.add("is-beam-focused");
          if (allowPulse && explorePulseReady) {
            triggerHorizonSweep(el, exploreScrollDir);
          }
        }
      } else if (activeBeamSet.has(el)) {
        activeBeamSet.delete(el);
        el.classList.remove("is-beam-focused");
      }
    }
  }

  function initExploreHorizonScroll() {
    teardownExploreHorizonScroll();
    if (currentView !== "explore" || !VIEWS.explore) return;

    exploreScrollCards = Array.from(
      VIEWS.explore.querySelectorAll("[data-explore-scroll]")
    );
    exploreLastScrollY = window.scrollY || 0;
    exploreScrollDir = "down";
    explorePulseReady = false;

    updateExploreHorizonScroll(false);

    exploreRevealUnlockTimer = setTimeout(() => {
      if (currentView !== "explore") return;
      exploreScrollCards.forEach((el) => {
        if (el.classList.contains("reveal-item")) {
          el.dataset.wasReveal = "1";
          el.classList.remove("reveal-item");
        }
      });
      explorePulseReady = true;
    }, 1050);
  }

  function handleWindowScroll() {
    markActivelyScrolling();
    if (currentView !== "explore") return;

    const currentY = window.scrollY || window.pageYOffset || 0;
    if (Math.abs(currentY - exploreLastScrollY) > 1) {
      exploreScrollDir = currentY > exploreLastScrollY ? "down" : "up";
      exploreLastScrollY = currentY;
    }

    if (!exploreScrollTicking) {
      exploreScrollTicking = true;
      requestAnimationFrame(() => {
        updateExploreHorizonScroll(true);
        exploreScrollTicking = false;
      });
    }
  }

  window.addEventListener("scroll", handleWindowScroll, { passive: true });
  window.addEventListener("touchmove", handleWindowScroll, { passive: true });

  // ========================================================================
  // 5. MENU DRAWER + BACK TRANSITION INTO 3-LINE TRIGGER ONLY
  // ========================================================================
  let drawerCloseTimer = null;

  function openNavDrawer() {
    if (!navDrawer || !navDrawerBackdrop || !hamburgerBtn) return;
    if (drawerCloseTimer) {
      clearTimeout(drawerCloseTimer);
      drawerCloseTimer = null;
    }
    navDrawer.classList.remove("is-menu-backing");
    hamburgerBtn.classList.remove("is-menu-back-focus");

    navDrawerBackdrop.hidden = false;
    void navDrawerBackdrop.offsetWidth;
    navDrawerBackdrop.classList.add("is-open");

    navDrawer.classList.add("is-open");
    navDrawer.setAttribute("aria-hidden", "false");
    hamburgerBtn.setAttribute("aria-expanded", "true");
  }

  function backFromMenuToTrigger() {
    if (!navDrawer || !navDrawerBackdrop || !hamburgerBtn) return;
    if (!navDrawer.classList.contains("is-open") && navDrawerBackdrop.hidden) return;

    navDrawer.classList.add("is-menu-backing");
    navDrawer.classList.remove("is-open");
    navDrawerBackdrop.classList.remove("is-open");
    navDrawer.setAttribute("aria-hidden", "true");
    hamburgerBtn.setAttribute("aria-expanded", "false");

    hamburgerBtn.classList.remove("is-menu-back-focus");
    void hamburgerBtn.offsetWidth;
    hamburgerBtn.classList.add("is-menu-back-focus");

    if (drawerCloseTimer) clearTimeout(drawerCloseTimer);
    drawerCloseTimer = setTimeout(() => {
      navDrawer.classList.remove("is-menu-backing");
      hamburgerBtn.classList.remove("is-menu-back-focus");
      if (navDrawerBackdrop) {
        navDrawerBackdrop.hidden = true;
      }
      drawerCloseTimer = null;
    }, 450);
  }

  function hideMenuForNavigation() {
    if (!navDrawer || !navDrawerBackdrop || !hamburgerBtn) return;
    if (drawerCloseTimer) {
      clearTimeout(drawerCloseTimer);
      drawerCloseTimer = null;
    }
    navDrawer.classList.remove("is-open", "is-menu-backing");
    hamburgerBtn.classList.remove("is-menu-back-focus");
    navDrawerBackdrop.classList.remove("is-open");
    navDrawerBackdrop.hidden = true;
    navDrawer.setAttribute("aria-hidden", "true");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener("click", openNavDrawer);
  if (navDrawerClose) navDrawerClose.addEventListener("click", backFromMenuToTrigger);
  if (navDrawerBackdrop) navDrawerBackdrop.addEventListener("click", backFromMenuToTrigger);

  function clearTransitionTimers() {
    transitionTimers.forEach((id) => clearTimeout(id));
    transitionTimers = [];
  }

  function resetAllOverlays() {
    if (shutterStage) shutterStage.classList.remove("is-shuttering");
    if (whoamiUnveilStage) whoamiUnveilStage.classList.remove("is-unveiling");
    if (flightStage) flightStage.classList.remove("is-flying");
    if (spotlightCelebStage) spotlightCelebStage.classList.remove("is-celebrating");
    if (cardBackVeil) cardBackVeil.classList.remove("is-back-rewinding");
    if (cardContainer) cardContainer.classList.remove("is-card-rewinding");
    if (mainEl) mainEl.classList.remove("is-card-shuttering");
  }

  function triggerPortalSweep(direction) {
    warpBoost = 3.8;
    if (!portalSweep) return;
    portalSweep.classList.remove("is-sweeping-forward", "is-sweeping-backward");
    void portalSweep.offsetWidth;
    portalSweep.classList.add(
      direction === "forward" ? "is-sweeping-forward" : "is-sweeping-backward"
    );
  }

  function updateHeaderUI() {
    if (activePageLabel) {
      activePageLabel.textContent = VIEW_TITLES[currentView] || "Home";
    }
    if (activePageIcon) {
      activePageIcon.innerHTML = VIEW_ICONS[currentView] || VIEW_ICONS.home;
    }

    const drawerHighlight =
      currentView === "spotlight"
        ? "achievements"
        : currentView === "thailand" || currentView === "malaysia"
        ? "countries"
        : currentView;

    navDrawerItems.forEach((item) => {
      item.classList.toggle(
        "active",
        item.getAttribute("data-nav-target") === drawerHighlight
      );
    });

    if (smartBackBtn && smartBackLabel) {
      if (currentView === "home") {
        smartBackBtn.hidden = true;
      } else {
        smartBackBtn.hidden = false;
        const prevId = navStack.length ? navStack[navStack.length - 1] : "home";
        smartBackLabel.textContent = "Back";
        smartBackBtn.title = "Back to " + (VIEW_TITLES[prevId] || "Home");
      }
    }
  }

  function runFastTypewriterForPanel(panelEl) {
    if (typewriterInterval) {
      clearInterval(typewriterInterval);
      typewriterInterval = null;
    }
    if (!panelEl) return;
    const copyEl = panelEl.querySelector(".typewriter-copy");
    if (!copyEl) return;

    const fullText = copyEl.getAttribute("data-full-text") || "";
    copyEl.textContent = "";
    const textSpan = document.createElement("span");
    const cursorSpan = document.createElement("span");
    cursorSpan.className = "typewriter-cursor";
    copyEl.appendChild(textSpan);
    copyEl.appendChild(cursorSpan);

    let index = 0;
    typewriterInterval = setInterval(() => {
      textSpan.textContent += fullText.charAt(index);
      index += 1;
      if (index >= fullText.length) {
        clearInterval(typewriterInterval);
        typewriterInterval = null;
        cursorSpan.style.display = "none";
      }
    }, 13);
  }

  function activateView(targetId, enterClass) {
    if (!VIEWS[targetId]) return;
    stopSpotlightDotsFx();
    stopWhoamiMusicSyncedThemeFx();
    teardownExploreHorizonScroll();

    if (targetId === "whoami") {
      whoamiPiano.start();
    } else {
      whoamiPiano.stop();
    }

    if (typewriterInterval) {
      clearInterval(typewriterInterval);
      typewriterInterval = null;
    }

    body.classList.toggle("no-cosmic-comets", targetId === "spotlight" || targetId === "whoami");
    body.classList.toggle("whoami-clean-outer", targetId === "whoami");

    Object.entries(VIEWS).forEach(([key, panel]) => {
      if (!panel) return;
      const isTarget = key === targetId;
      panel.classList.remove(
        "active",
        "enter-from-shutter",
        "enter-from-whoami",
        "enter-from-back"
      );
      panel.setAttribute("aria-hidden", String(!isTarget));

      if (isTarget) {
        panel.querySelectorAll("[data-was-reveal='1']").forEach((el) => {
          el.classList.add("reveal-item");
        });
        void panel.offsetWidth;
        panel.classList.add("active");
        if (enterClass) panel.classList.add(enterClass);
      }
    });

    currentView = targetId;
    updateHeaderUI();
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (targetId === "explore") {
      requestAnimationFrame(() => {
        initExploreHorizonScroll();
      });
    } else if (targetId === "whoami") {
      setTimeout(startWhoamiMusicSyncedThemeFx, 70);
    } else if (targetId === "spotlight") {
      const cardOneImg = document.querySelector('.photo-card[data-slot="0"] .achievement-img');
      if (cardOneImg && spotlightFeaturePhoto && cardOneImg.src) {
        spotlightFeaturePhoto.src = cardOneImg.src;
        spotlightFeaturePhoto.style.display = "block";
      }
      setTimeout(startSpotlightDotsFx, 70);
    } else if (targetId === "thailand" || targetId === "malaysia") {
      runFastTypewriterForPanel(VIEWS[targetId]);
    }
  }

  function navigateTo(targetId, options) {
    const opts = options || {};
    const transition = opts.transition || "standard";
    const pushHistory = opts.pushHistory !== false;
    const flightDest = opts.flightDest || "";

    hideMenuForNavigation();
    if (targetId === currentView) return;

    if (targetId === "whoami") {
      whoamiPiano.unlockIfPending();
    }

    clearTransitionTimers();
    resetAllOverlays();

    if (pushHistory) {
      if (targetId === "home") {
        navStack = [];
      } else if (navStack[navStack.length - 1] !== currentView) {
        navStack.push(currentView);
      }
    }

    if (transition === "back") {
      if (cardBackVeil) {
        void cardBackVeil.offsetWidth;
        cardBackVeil.classList.add("is-back-rewinding");
      }
      if (cardContainer) {
        void cardContainer.offsetWidth;
        cardContainer.classList.add("is-card-rewinding");
      }

      transitionTimers.push(
        setTimeout(() => activateView(targetId, "enter-from-back"), 210)
      );
      transitionTimers.push(setTimeout(resetAllOverlays, 760));
      return;
    }

    if (transition === "shutter") {
      warpBoost = 5.2;
      if (mainEl) {
        void mainEl.offsetWidth;
        mainEl.classList.add("is-card-shuttering");
      }
      if (shutterStage) {
        void shutterStage.offsetWidth;
        shutterStage.classList.add("is-shuttering");
      }
      transitionTimers.push(
        setTimeout(() => activateView(targetId, "enter-from-shutter"), 580)
      );
      transitionTimers.push(setTimeout(resetAllOverlays, 1270));
      return;
    }

    if (transition === "whoami") {
      warpBoost = 4.4;
      if (whoamiUnveilStage) {
        void whoamiUnveilStage.offsetWidth;
        whoamiUnveilStage.classList.add("is-unveiling");
      }
      transitionTimers.push(
        setTimeout(() => activateView(targetId, "enter-from-whoami"), 560)
      );
      transitionTimers.push(setTimeout(resetAllOverlays, 1270));
      return;
    }

    if (transition === "flight") {
      warpBoost = 4.8;
      if (flightDestTag && flightDest) {
        flightDestTag.textContent = "FLYING → " + flightDest;
      }
      if (flightStage) {
        void flightStage.offsetWidth;
        flightStage.classList.add("is-flying");
      }
      transitionTimers.push(setTimeout(() => activateView(targetId, ""), 560));
      transitionTimers.push(setTimeout(resetAllOverlays, 1220));
      return;
    }

    if (transition === "spotlight") {
      if (spotlightCelebStage) {
        void spotlightCelebStage.offsetWidth;
        spotlightCelebStage.classList.add("is-celebrating");
      }
      transitionTimers.push(setTimeout(() => activateView(targetId, ""), 520));
      transitionTimers.push(setTimeout(resetAllOverlays, 1120));
      return;
    }

    triggerPortalSweep(targetId === "home" ? "backward" : "forward");
    activateView(targetId, "");
  }

  function goBack() {
    if (currentView === "home") return;
    const previousView = navStack.length ? navStack.pop() : "home";
    navigateTo(previousView, { transition: "back", pushHistory: false });
  }

  navTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-nav-target");
      if (!target) return;
      navigateTo(target, {
        transition: target === "whoami" ? "whoami" : "standard",
        pushHistory: true,
      });
    });
  });

  if (smartBackBtn) smartBackBtn.addEventListener("click", goBack);

  if (toKnowMoreBtn) {
    toKnowMoreBtn.addEventListener("click", () =>
      navigateTo("explore", { transition: "shutter", pushHistory: true })
    );
  }

  countryTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const country = btn.getAttribute("data-open-country");
      if (!country) return;
      navigateTo(country, {
        transition: "flight",
        pushHistory: true,
        flightDest: country.toUpperCase(),
      });
    });
  });

  spotlightTriggers.forEach((el) => {
    el.addEventListener("click", () =>
      navigateTo("spotlight", { transition: "spotlight", pushHistory: true })
    );
  });

  updateHeaderUI();

  // ========================================================================
  // 6. ADD NEW ACHIEVEMENT SECTION (SYNCED WITH BOTH ACHIEVEMENTS & EXPLORE)
  // ========================================================================
  const CUSTOM_ACH_KEY = "ebm-custom-achievements-v1";

  function loadCustomAchievements() {
    try {
      const raw = localStorage.getItem(CUSTOM_ACH_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomAchievements(list) {
    try {
      localStorage.setItem(CUSTOM_ACH_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function bindLightboxToFrame(frameEl, imgEl, titleText) {
    if (!frameEl || !imgEl || !lightbox || !lightboxImg) return;
    frameEl.addEventListener("click", () => {
      if (imgEl.style.display === "none" || !imgEl.src) return;
      lightboxImg.src = imgEl.src;
      if (lightboxCaption) lightboxCaption.textContent = titleText || "";
      lightbox.hidden = false;
    });
  }

  function buildCustomAchievementCard(item, allowDelete, forExplore) {
    const fig = document.createElement("figure");
    fig.className =
      "photo-card photo-card--featured photo-card--live-shine photo-card--custom" +
      (forExplore ? " explore-beam-card" : "");
    if (forExplore) {
      fig.setAttribute("data-explore-scroll", "");
    }

    const frame = document.createElement("div");
    frame.className = "photo-frame";

    if (item.photo) {
      const img = document.createElement("img");
      img.src = item.photo;
      img.alt = item.title;
      img.className = "achievement-img";
      frame.appendChild(img);
      bindLightboxToFrame(frame, img, item.title);
    } else {
      const ph = document.createElement("div");
      ph.className = "photo-placeholder";
      ph.style.display = "flex";
      const phTitle = document.createElement("span");
      phTitle.className = "placeholder-title";
      phTitle.textContent = item.badge || "MILESTONE";
      ph.appendChild(phTitle);
      frame.appendChild(ph);
    }

    const badge = document.createElement("span");
    badge.className = "photo-badge";
    badge.textContent = item.badge || "Milestone";
    frame.appendChild(badge);

    const cap = document.createElement("figcaption");
    cap.className = "photo-caption";

    const h3 = document.createElement("h3");
    h3.textContent = item.title;
    cap.appendChild(h3);

    if (item.desc) {
      const p = document.createElement("p");
      p.textContent = item.desc;
      cap.appendChild(p);
    }

    if (allowDelete) {
      const row = document.createElement("div");
      row.className = "card-action-row";
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "custom-ach-delete";
      delBtn.textContent = "Remove";
      delBtn.addEventListener("click", () => {
        saveCustomAchievements(loadCustomAchievements().filter((x) => x.id !== item.id));
        renderCustomAchievements();
      });
      row.appendChild(delBtn);
      cap.appendChild(row);
    }

    fig.appendChild(frame);
    fig.appendChild(cap);
    return fig;
  }

  function renderCustomAchievements() {
    const items = loadCustomAchievements();

    if (achievementsCardsContainer) {
      achievementsCardsContainer
        .querySelectorAll(".photo-card--custom")
        .forEach((el) => el.remove());
      items.forEach((item) => {
        achievementsCardsContainer.appendChild(buildCustomAchievementCard(item, true, false));
      });
    }

    if (exploreAchievementsContainer) {
      exploreAchievementsContainer
        .querySelectorAll(".photo-card--custom")
        .forEach((el) => el.remove());
      items.forEach((item) => {
        exploreAchievementsContainer.appendChild(buildCustomAchievementCard(item, false, true));
      });
    }

    if (currentView === "explore") {
      initExploreHorizonScroll();
    }
  }

  renderCustomAchievements();

  if (toggleAddAchBtn && addAchForm) {
    toggleAddAchBtn.addEventListener("click", () => {
      const isHidden = addAchForm.hidden;
      addAchForm.hidden = !isHidden;
      toggleAddAchBtn.setAttribute("aria-expanded", String(isHidden));
      toggleAddAchBtn.textContent = isHidden ? "Close" : "+ Add Photo";
    });
  }

  if (cancelAddAchBtn && addAchForm && toggleAddAchBtn) {
    cancelAddAchBtn.addEventListener("click", () => {
      addAchForm.hidden = true;
      addAchForm.reset();
      pendingNewAchImage = "";
      if (newAchPreview) newAchPreview.hidden = true;
      if (newAchDropText) newAchDropText.hidden = false;
      toggleAddAchBtn.setAttribute("aria-expanded", "false");
      toggleAddAchBtn.textContent = "+ Add Photo";
    });
  }

  if (newAchPhotoInput) {
    newAchPhotoInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        pendingNewAchImage = ev.target.result;
        if (newAchPreview) {
          newAchPreview.src = pendingNewAchImage;
          newAchPreview.hidden = false;
        }
        if (newAchDropText) newAchDropText.hidden = true;
      };
      reader.readAsDataURL(file);
    });
  }

  if (addAchForm) {
    addAchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = newAchTitleInput ? newAchTitleInput.value.trim() : "";
      if (!title) return;
      const badge =
        newAchBadgeInput && newAchBadgeInput.value.trim()
          ? newAchBadgeInput.value.trim()
          : "Milestone";
      const desc = newAchDescInput ? newAchDescInput.value.trim() : "";
      const list = loadCustomAchievements();
      list.push({ id: Date.now(), title, badge, desc, photo: pendingNewAchImage });
      saveCustomAchievements(list);
      renderCustomAchievements();
      addAchForm.reset();
      addAchForm.hidden = true;
      pendingNewAchImage = "";
      if (newAchPreview) newAchPreview.hidden = true;
      if (newAchDropText) newAchDropText.hidden = false;
      if (toggleAddAchBtn) {
        toggleAddAchBtn.setAttribute("aria-expanded", "false");
        toggleAddAchBtn.textContent = "+ Add Photo";
      }
    });
  }

  // ========================================================================
  // 7. PROFILE PREVIEW, LIGHTBOX, DESKTOP TILT, THEME TOGGLE & MAIN LOOP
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

  document.querySelectorAll(".country-media-item").forEach((card) => {
    const imgEl = card.querySelector(".achievement-img");
    const frameEl = card.querySelector(".country-media-frame");
    const capEl = card.querySelector("figcaption");
    bindLightboxToFrame(frameEl, imgEl, capEl ? capEl.textContent : "");
  });

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxX) lightboxX.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) closeLightbox();
      else if (navDrawer && navDrawer.classList.contains("is-open")) backFromMenuToTrigger();
      else if (currentView !== "home") goBack();
    }
  });

  function handlePointer(clientX, clientY) {
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.active = true;
    if (cardContainer && window.innerWidth > 680) {
      const rect = cardContainer.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      cardTilt.targetY = (relX - 0.5) * 4.2;
      cardTilt.targetX = (0.5 - relY) * 4.2;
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

  function animateLoop(timestamp) {
    const dtScale = lastMainTimestamp
      ? Math.min(2.2, (timestamp - lastMainTimestamp) / 16.67)
      : 1;
    lastMainTimestamp = timestamp;

    renderCosmicBackground(dtScale);

    if (!isActivelyScrolling && cardContainer && window.innerWidth > 680) {
      const ease = Math.min(1, 0.08 * dtScale);
      cardTilt.currentX += (cardTilt.targetX - cardTilt.currentX) * ease;
      cardTilt.currentY += (cardTilt.targetY - cardTilt.currentY) * ease;
      cardContainer.style.setProperty("--tilt-x", `${cardTilt.currentX.toFixed(2)}deg`);
      cardContainer.style.setProperty("--tilt-y", `${cardTilt.currentY.toFixed(2)}deg`);
      cardContainer.style.setProperty("--spec-x", `${cardTilt.specX.toFixed(1)}%`);
      cardContainer.style.setProperty("--spec-y", `${cardTilt.specY.toFixed(1)}%`);
    }

    requestAnimationFrame(animateLoop);
  }

  requestAnimationFrame(animateLoop);

  try {
    localStorage.removeItem("ebm-theme");
    if (sessionStorage.getItem("ebm-solaris-mode") === "1") {
      body.classList.add("solaris-theme");
    }
  } catch (e) {}

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const switchingToSolaris = !body.classList.contains("solaris-theme");
      body.classList.toggle("solaris-theme", switchingToSolaris);

      if (themeMorphWave) {
        themeMorphWave.classList.toggle("to-cosmic", !switchingToSolaris);
        themeMorphWave.classList.remove("is-morphing");
        void themeMorphWave.offsetWidth;
        themeMorphWave.classList.add("is-morphing");
        setTimeout(() => {
          themeMorphWave.classList.remove("is-morphing");
        }, 800);
      }

      if (switchingToSolaris && (!aquaticFish || !aquaticFish.length)) {
        initCosmicScene();
      }

      warpBoost = 3.2;

      try {
        sessionStorage.setItem("ebm-solaris-mode", switchingToSolaris ? "1" : "0");
      } catch (e) {}

      if (currentView === "whoami") {
        startWhoamiMusicSyncedThemeFx();
      } else if (currentView === "spotlight") {
        startSpotlightDotsFx();
      }
    });
  }
});
