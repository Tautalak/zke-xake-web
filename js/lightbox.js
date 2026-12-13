// In-page photo viewer for gallery links (a.lb), with zoom.
// Zoom: mouse wheel, double click/tap, pinch, or the +/− buttons; drag to move when zoomed.
// Without JS the link opens the image file.
const links = [...document.querySelectorAll("a.lb")];
if (links.length) {
  const lang = document.documentElement.lang;
  const L = lang === "eu"
    ? { prev: "Aurrekoa", next: "Hurrengoa", close: "Itxi", zin: "Handitu", zout: "Txikitu", title: "Argazki ikustailea", hint: "Bi aldiz sakatu edo atzamarrekin zabaldu handitzeko" }
    : { prev: "Anterior", next: "Siguiente", close: "Cerrar", zin: "Ampliar", zout: "Reducir", title: "Visor de fotos", hint: "Toca dos veces o separa los dedos para ampliar" };

  const dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.setAttribute("aria-label", L.title);
  dlg.innerHTML = `<button type="button" class="sr-only" data-lb="close">${L.close}</button><div class="lb-stage"><img alt="" draggable="false"></div>
    <p class="lb-hint">${L.hint}</p>
    <div class="lb-bar">
      <button type="button" data-lb="prev" aria-label="${L.prev}">←</button>
      <span class="lb-zoom">
        <button type="button" data-lb="out" aria-label="${L.zout}">−</button>
        <span class="lb-count" aria-live="polite"></span>
        <button type="button" data-lb="in" aria-label="${L.zin}">+</button>
      </span>
      <button type="button" data-lb="next" aria-label="${L.next}">→</button>
    </div>`;
  document.body.appendChild(dlg);
  const stage = dlg.querySelector(".lb-stage");
  const img = stage.querySelector("img");
  const count = dlg.querySelector(".lb-count");
  const MAX = 4;
  // Prev/next stay inside the gallery (Kluba chapter) the photo was opened from.
  const group = (a) => a.closest("details, section") || document.body;
  let set = links, index = 0, s = 1, tx = 0, ty = 0, dragged = false;

  const clamp = () => {
    const mx = Math.max(0, (img.offsetWidth * s - stage.clientWidth) / 2);
    const my = Math.max(0, (img.offsetHeight * s - stage.clientHeight) / 2);
    tx = Math.min(mx, Math.max(-mx, tx));
    ty = Math.min(my, Math.max(-my, ty));
  };
  const apply = () => {
    clamp();
    img.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
    stage.classList.toggle("zoomed", s > 1);
    if (s > 1) dlg.classList.add("used");
  };
  // Zoom to `ns`, keeping the point (cx, cy) (offsets from the stage centre) still.
  const zoomTo = (ns, cx = 0, cy = 0) => {
    ns = Math.min(MAX, Math.max(1, ns));
    tx = cx - (cx - tx) * (ns / s);
    ty = cy - (cy - ty) * (ns / s);
    s = ns;
    if (s === 1) tx = ty = 0;
    apply();
  };
  const onPhoto = (e) => {
    const r = img.getBoundingClientRect();
    return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  };
  const centre = (x, y) => {
    const r = stage.getBoundingClientRect();
    return [x - r.left - r.width / 2, y - r.top - r.height / 2];
  };

  const show = (i) => {
    index = (i + set.length) % set.length;
    const a = set[index];
    s = 1; tx = ty = 0; apply();
    img.src = a.href;
    img.alt = a.querySelector("img")?.alt || "";
    count.textContent = `${index + 1} / ${set.length}`;
  };

  links.forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      set = links.filter((l) => group(l) === group(a));
      dlg.classList.toggle("single", set.length < 2);
      show(set.indexOf(a));
      dlg.showModal();
    }),
  );
  dlg.addEventListener("click", (e) => {
    const action = e.target.closest("[data-lb]")?.dataset.lb;
    if (action === "prev") show(index - 1);
    else if (action === "next") show(index + 1);
    else if (action === "in") zoomTo(s * 1.5);
    else if (action === "out") zoomTo(s / 1.5);
    else if (action === "close") dlg.close();
    // Anywhere outside the photo (and not the end of a drag) closes the viewer.
    // (Pointer capture retargets clicks to the stage, so test the position, not the target.)
    else if (!action && !dragged && !onPhoto(e)) dlg.close();
    dragged = false;
  });
  document.addEventListener("keydown", (e) => {
    if (!dlg.open) return;
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "+" || e.key === "=") zoomTo(s * 1.5);
    if (e.key === "-") zoomTo(s / 1.5);
    if (e.key === "0") zoomTo(1);
  });

  stage.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoomTo(s * Math.exp(-e.deltaY * 0.0025), ...centre(e.clientX, e.clientY));
  }, { passive: false });
  let lastType = "mouse";
  stage.addEventListener("dblclick", (e) => {
    // Touch double taps are handled in pointerdown; the browser's synthetic dblclick would undo them.
    if (lastType !== "mouse") return;
    if (s > 1) zoomTo(1);
    else zoomTo(2.5, ...centre(e.clientX, e.clientY));
  });

  // Drag to pan, pinch to zoom, swipe to change photo when not zoomed.
  const pts = new Map();
  let start = null, lastTap = 0;
  stage.addEventListener("pointerdown", (e) => {
    lastType = e.pointerType;
    stage.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    start = { x: e.clientX, y: e.clientY, tx, ty, s, d: null };
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      start.d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      start.mid = centre((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    }
    if (e.pointerType === "touch" && pts.size === 1) {
      const now = Date.now();
      if (now - lastTap < 300) { s > 1 ? zoomTo(1) : zoomTo(2.5, ...centre(e.clientX, e.clientY)); start = null; }
      lastTap = now;
    }
  });
  stage.addEventListener("pointermove", (e) => {
    if (!pts.has(e.pointerId) || !start) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2 && start.d) {
      const [a, b] = [...pts.values()];
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      zoomTo(start.s * (d / start.d), ...start.mid);
    } else if (pts.size === 1 && s > 1) {
      if (Math.abs(e.clientX - start.x) + Math.abs(e.clientY - start.y) > 4) dragged = true;
      tx = start.tx + (e.clientX - start.x);
      ty = start.ty + (e.clientY - start.y);
      apply();
    }
  });
  const end = (e) => {
    if (pts.size === 1 && start && s === 1 && start.s === 1) {
      const dx = e.clientX - start.x;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.clientY - start.y)) { dragged = true; show(index + (dx < 0 ? 1 : -1)); }
    }
    pts.delete(e.pointerId);
    if (pts.size === 0) start = null;
  };
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", end);
  window.addEventListener("resize", () => dlg.open && apply());

  // Safari on iPhone/iPad sends its own pinch events and would zoom the whole page instead.
  let gs = 1;
  stage.addEventListener("gesturestart", (e) => { e.preventDefault(); gs = s; });
  stage.addEventListener("gesturechange", (e) => {
    e.preventDefault();
    zoomTo(gs * e.scale, ...centre(e.clientX ?? innerWidth / 2, e.clientY ?? innerHeight / 2));
  });
  stage.addEventListener("gestureend", (e) => e.preventDefault());
  // Keep the page behind still while the viewer is open.
  new MutationObserver(() => document.documentElement.classList.toggle("lb-open", dlg.open)).observe(dlg, { attributes: true, attributeFilter: ["open"] });
}

// Kluba year links: open the chapter you jump to.
const openTarget = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  const sec = id ? document.getElementById(id) : null;
  sec?.querySelector("details.chapter")?.setAttribute("open", "");
};
window.addEventListener("hashchange", openTarget);
openTarget();
