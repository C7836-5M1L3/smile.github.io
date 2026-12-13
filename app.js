document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const heroStage = document.querySelector(".hero-stage");
  const homeView = document.querySelector(".home-view");
  const aboutView = document.querySelector(".about");
  const openAboutBtn = document.querySelector(".button:not(.remove)");
  const closeAboutBtn = document.querySelector(".button.remove");
  const themeToggleBtn = document.querySelector(".theme-toggle");
  const brandReplayBtn = document.querySelector(".nav-brand");

  // 1. Trigger synchronized Fox + "EMIL BENZ MATHEW" transition
  function playFoxIntro() {
    if (!heroStage || !homeView) return;

    heroStage.classList.remove("is-playing");
    homeView.classList.remove("is-revealed");

    // Force reflow so animations restart cleanly
    void heroStage.offsetWidth;

    heroStage.classList.add("is-playing");
    homeView.classList.add("is-revealed");
  }

  playFoxIntro();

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

  // 2. View Switching (Home <-> About)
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

  // 3. Dark / Light Theme Persistence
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
