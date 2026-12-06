// In-page photo viewer for gallery links (a.lb). Without JS the link opens the image file.
const links = [...document.querySelectorAll("a.lb")];
if (links.length) {
  const lang = document.documentElement.lang;
  const L = lang === "eu"
    ? { prev: "Aurrekoa", next: "Hurrengoa", close: "Itxi" }
    : { prev: "Anterior", next: "Siguiente", close: "Cerrar" };

  const dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.innerHTML = `<img alt="">
    <div class="lb-bar">
      <button type="button" data-lb="prev" aria-label="${L.prev}">←</button>
      <span class="lb-count"></span>
      <button type="button" data-lb="close">${L.close}</button>
      <button type="button" data-lb="next" aria-label="${L.next}">→</button>
    </div>`;
  document.body.appendChild(dlg);
  const img = dlg.querySelector("img");
  const count = dlg.querySelector(".lb-count");
  let index = 0;

  const show = (i) => {
    index = (i + links.length) % links.length;
    const a = links[index];
    img.src = a.href;
    img.alt = a.querySelector("img")?.alt || "";
    count.textContent = `${index + 1} / ${links.length}`;
  };

  links.forEach((a, i) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      show(i);
      dlg.showModal();
    }),
  );
  dlg.addEventListener("click", (e) => {
    const action = e.target.dataset.lb;
    if (action === "prev") show(index - 1);
    else if (action === "next") show(index + 1);
    else if (action === "close" || e.target === dlg) dlg.close();
  });
  document.addEventListener("keydown", (e) => {
    if (!dlg.open) return;
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
}

// Kluba year links: open the chapter you jump to.
const openTarget = () => {
  const sec = location.hash && document.getElementById(location.hash.slice(1));
  sec?.querySelector("details.chapter")?.setAttribute("open", "");
};
window.addEventListener("hashchange", openTarget);
openTarget();
