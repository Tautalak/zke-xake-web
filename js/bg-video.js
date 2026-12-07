// Background videos (hero, ambience band). Each <video class="bg-video" data-src>
// is followed by its own .bg-toggle button. The source is only attached when the
// visitor has not asked for reduced motion or data saving, and every video gets a
// pause control (WCAG 2.2.2: moving content longer than 5s).
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const saveData = navigator.connection?.saveData === true;

document.querySelectorAll(".bg-video").forEach((video) => {
  const toggle = video.parentElement.querySelector(".bg-toggle");
  if (reducedMotion || saveData) return;

  // Only start downloading when the video is about to be on screen.
  const start = () => {
    video.src = video.dataset.src;
    video.play().catch(() => {}); // autoplay can be blocked; the poster stays visible
    if (toggle) toggle.hidden = false;
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        start();
      }
    }, { rootMargin: "200px" });
    io.observe(video);
  } else {
    start();
  }

  // The ambience band has no visible control (design choice): a click or tap on the
  // video pauses/resumes it, and its button appears only for keyboard users.
  if (toggle?.classList.contains("band-toggle")) {
    video.parentElement.addEventListener("click", (e) => { if (e.target !== toggle) toggle.click(); });
  }
  toggle?.addEventListener("click", () => {
    const pausing = !video.paused;
    if (pausing) video.pause();
    else video.play().catch(() => {});
    toggle.setAttribute("aria-pressed", String(pausing));
    toggle.textContent = pausing ? toggle.dataset.play : toggle.dataset.pause;
  });
});
