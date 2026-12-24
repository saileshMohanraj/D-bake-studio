const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const navList = document.querySelector("#primary-menu");
const hero = document.querySelector(".hero");
const video = document.querySelector(".hero__video");
const motionToggle = document.querySelector(".hero__motion-toggle");
const motionLabel = motionToggle ? motionToggle.querySelector(".hero__motion-label") : null;
const year = document.querySelector("#year");

function setNavigation(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navList.classList.toggle("is-open", open);
}

toggle.addEventListener("click", () => {
  setNavigation(toggle.getAttribute("aria-expanded") !== "true");
});

navList.addEventListener("click", (event) => {
  if (event.target.closest("a")) setNavigation(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setNavigation(false);
    toggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (toggle.getAttribute("aria-expanded") === "true" && !header.contains(event.target)) {
    setNavigation(false);
  }
});

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
let userPaused = false;

function showPosterFallback() {
  if (!hero || !video) return;
  hero.classList.add("video-failed");
  video.pause();
  syncMotionToggle();
}

function syncMotionToggle() {
  if (!hero || !video || !motionToggle) return;

  const available = !motionQuery.matches && !hero.classList.contains("video-failed");
  motionToggle.hidden = !available;
  if (!available) return;

  const paused = video.paused;
  motionToggle.classList.toggle("is-paused", paused);
  // Accessible name comes from the visible label so it matches exactly (WCAG 2.5.3).
  if (motionLabel) motionLabel.textContent = paused ? "Play motion" : "Pause motion";
}

function attemptPlayback() {
  if (!video || !hero) return;
  if (motionQuery.matches || userPaused || hero.classList.contains("video-failed")) return;

  const playback = video.play();
  if (playback && typeof playback.catch === "function") {
    playback.catch((error) => {
      // A pause/play race aborts the pending play promise; that is not a load failure.
      if (error && error.name === "AbortError") return;
      showPosterFallback();
    });
  }
}

function applyMotionPreference() {
  if (!hero || !video) return;

  hero.classList.toggle("reduced-motion", motionQuery.matches);

  if (motionQuery.matches) {
    video.pause();
    video.removeAttribute("autoplay");
    userPaused = false;
  } else {
    hero.classList.remove("video-failed");
    video.setAttribute("autoplay", "");
    attemptPlayback();
  }

  syncMotionToggle();
}

if (video) {
  // The file contains an audio track; keep playback silent and inline at all times.
  video.muted = true;
  video.addEventListener("play", syncMotionToggle);
  video.addEventListener("pause", syncMotionToggle);
  video.addEventListener("loadeddata", syncMotionToggle);
  video.addEventListener("error", showPosterFallback);
  video.querySelectorAll("source").forEach((source) => {
    source.addEventListener("error", showPosterFallback);
  });
  // If no playable source is available, keep the still image visible.
  window.addEventListener("load", () => {
    if (motionQuery.matches) return;
    const hasSource = Array.from(video.querySelectorAll("source")).some((s) => s.getAttribute("src"));
    const ready = video.readyState >= 2;
    if (!hasSource || (!ready && video.networkState === 3)) showPosterFallback();
  });
}

if (motionToggle && video) {
  motionToggle.addEventListener("click", () => {
    if (video.paused) {
      userPaused = false;
      attemptPlayback();
    } else {
      userPaused = true;
      video.pause();
    }
    syncMotionToggle();
  });
}

applyMotionPreference();

if (typeof motionQuery.addEventListener === "function") {
  motionQuery.addEventListener("change", applyMotionPreference);
} else if (typeof motionQuery.addListener === "function") {
  motionQuery.addListener(applyMotionPreference);
}

if (year) year.textContent = String(new Date().getFullYear());
