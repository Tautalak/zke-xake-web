// Hero background video: only load it when motion and data use are fine,
// and give a pause control (WCAG 2.2.2: moving content longer than 5s).
const video = document.querySelector(".hero-bg");
const toggle = document.querySelector(".hero-toggle");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const saveData = navigator.connection?.saveData === true;

if (video && !reducedMotion && !saveData) {
  video.src = video.dataset.src;
  video.play().catch(() => {}); // autoplay can be blocked; the poster stays visible
  toggle.hidden = false;

  toggle.addEventListener("click", () => {
    const paused = !video.paused;
    if (paused) video.pause();
    else video.play().catch(() => {});
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.textContent = paused ? "Jarraitu · Reanudar" : "Gelditu · Pausa";
  });
}
