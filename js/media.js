// Photos live in /fotos: "<name>-sm.jpg" (800px) for the grid, "<name>.jpg" (1600px) for the lightbox.
// Developed from the CR2 originals, EXIF/GPS stripped.
const PHOTOS = [
  {
    "f": "zke-2026-3176",
    "alt": "Dos jugadoras se dan la mano antes de empezar la partida",
    "w": 800,
    "h": 533
  },
  {
    "f": "zke-2026-3165",
    "alt": "Un niño piensa su jugada con la mano en la barbilla",
    "w": 533,
    "h": 800
  },
  {
    "f": "zke-2026-3161",
    "alt": "Jugador moviendo una pieza junto al reloj",
    "w": 533,
    "h": 800
  },
  {
    "f": "zke-2026-3183",
    "alt": "Varias mesas de partidas en la plaza",
    "w": 800,
    "h": 533
  },
  {
    "f": "zke-2026-3155",
    "alt": "Jugadora concentrada frente al tablero",
    "w": 533,
    "h": 800
  },
  {
    "f": "zke-2026-3169",
    "alt": "Joven jugador pensando la siguiente jugada",
    "w": 533,
    "h": 800
  },
  {
    "f": "zke-2026-3180",
    "alt": "Dos jugadoras analizando la posición",
    "w": 800,
    "h": 533
  },
  {
    "f": "zke-2026-3153",
    "alt": "Niño concentrado con la mano en la frente",
    "w": 533,
    "h": 800
  },
  {
    "f": "zke-2026-3184",
    "alt": "Partidas simultáneas de niños y adultos",
    "w": 800,
    "h": 533
  },
  {
    "f": "zke-2026-3171",
    "alt": "Jugador mirando el tablero",
    "w": 533,
    "h": 800
  },
  {
    "f": "zke-2026-3181",
    "alt": "Mesas del torneo al aire libre",
    "w": 800,
    "h": 533
  },
  {
    "f": "zke-2026-3157",
    "alt": "Jugador en plena partida con otras mesas detrás",
    "w": 533,
    "h": 800
  },
  {
    "f": "zke-2026-3190",
    "alt": "Jugador estudiando la posición",
    "w": 533,
    "h": 800
  }
];

// Videos are still embedded from the club's shared Google Drive folder.
const VIDEO_IDS = [
  { id: "1JefqI3km-fV_OO8Vzk2C5wSvzsycizRT" },             // drone
  { id: "1ApGYviutPGl_Hrr6l4-K0AmfV6TqUGtd" },             // Osmo Pocket
];

function renderPhotos(list, el) {
  list.forEach((p, i) => {
    const fig = document.createElement("figure");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.addEventListener("click", () => openLightbox(i));
    const img = document.createElement("img");
    img.src = `fotos/${p.f}-sm.jpg`;
    img.alt = p.alt;
    img.width = p.w;
    img.height = p.h;
    img.loading = "lazy";
    img.decoding = "async";
    btn.appendChild(img);
    fig.appendChild(btn);
    el.appendChild(fig);
  });
}

const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCount = document.getElementById("lb-count");
let lbIndex = 0;

function showPhoto(i) {
  lbIndex = (i + PHOTOS.length) % PHOTOS.length;
  const p = PHOTOS[lbIndex];
  lbImg.src = `fotos/${p.f}.jpg`;
  lbImg.alt = p.alt;
  lbCount.textContent = `${lbIndex + 1} / ${PHOTOS.length}`;
}
function openLightbox(i) { showPhoto(i); lb.showModal(); }

lb.addEventListener("click", (e) => {
  const action = e.target.dataset.lb;
  if (action === "prev") showPhoto(lbIndex - 1);
  else if (action === "next") showPhoto(lbIndex + 1);
  else if (action === "close" || e.target === lb) lb.close();
});
document.addEventListener("keydown", (e) => {
  if (!lb.open) return;
  if (e.key === "ArrowLeft") showPhoto(lbIndex - 1);
  if (e.key === "ArrowRight") showPhoto(lbIndex + 1);
});

// Show only the first `visible` photos; a button reveals the rest. The lightbox still cycles through all.
function collapseGallery(el, visible) {
  const hidden = [...el.children].slice(visible);
  if (!hidden.length) return;
  hidden.forEach((fig) => (fig.hidden = true));
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn show-more";
  btn.textContent = `Argazki guztiak ikusi (${el.children.length}) · Ver todas`;
  btn.addEventListener("click", () => {
    hidden.forEach((fig) => (fig.hidden = false));
    btn.remove();
  });
  el.after(btn);
}

function renderVideos(list, el) {
  list.forEach(({ id, wide }) => {
    const f = document.createElement("iframe");
    f.src = `https://drive.google.com/file/d/${id}/preview`;
    f.loading = "lazy";
    f.allow = "autoplay; fullscreen";
    f.allowFullscreen = true;
    f.title = "Bideoa · Vídeo del torneo";
    if (wide) f.className = "wide";
    el.appendChild(f);
  });
}

renderPhotos(PHOTOS, document.getElementById("photos"));
collapseGallery(document.getElementById("photos"), 6);
renderVideos(VIDEO_IDS, document.getElementById("videos"));
