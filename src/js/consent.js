// Cookie consent for Google Analytics. GA loads only after the visitor accepts.
// The choice is kept in localStorage for 12 months; the footer link reopens the banner.
(() => {
  const id = document.documentElement.dataset.ga;
  const box = document.getElementById("consent");
  if (!id || !box) return;

  const KEY = "zke-consent";
  const MAX_AGE = 365 * 24 * 60 * 60 * 1000;

  const read = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      return s && Date.now() - s.t < MAX_AGE ? s.v : null;
    } catch { return null; }
  };
  const save = (v) => {
    try { localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() })); } catch {}
  };

  let loaded = false;
  const loadGA = () => {
    if (loaded) return;
    loaded = true;
    window[`ga-disable-${id}`] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", id);
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.append(s);
  };

  // Withdrawing consent: stop GA on this page and delete its cookies.
  const stopGA = () => {
    window[`ga-disable-${id}`] = true;
    const host = location.hostname;
    document.cookie.split(";").map((c) => c.split("=")[0].trim())
      .filter((n) => n === "_ga" || n.startsWith("_ga_"))
      .forEach((n) => {
        for (const d of ["", `; domain=${host}`, `; domain=.${host.replace(/^www\./, "")}`]) {
          document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
        }
      });
  };

  const show = () => { box.hidden = false; box.querySelector("button").focus({ preventScroll: true }); };
  const hide = () => { box.hidden = true; };

  box.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-choice]");
    if (!b) return;
    const v = b.dataset.choice;
    save(v);
    hide();
    if (v === "granted") loadGA(); else stopGA();
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-consent-open]")) { e.preventDefault(); show(); }
  });

  const state = read();
  if (state === "granted") loadGA();
  else if (state === null) box.hidden = false;
})();
