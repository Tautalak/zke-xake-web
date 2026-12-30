// Bi hizkuntzak eta testuak hautatzeko tresna.
//
// Testu guztiak ondoz ondo idazten dira: { eu: "…", es: "…" }.
// hautatu(testuak, "es") bikote bakoitzetik hizkuntza horretakoa hartzen du, edozein sakoneratan
// (objektuak eta zerrendak barne). Gaztelania falta bada, euskara jartzen du eta itzultzeko
// zerrendan apuntatzen du; build-ak amaieran erakusten du zerrenda hori.

import { SITE } from "./kluba.mjs";

export const HIZKUNTZAK = {
  eu: { dir: "", locale: "eu_ES", label: "EU", izena: "euskara" },
  es: { dir: "es/", locale: "es_ES", label: "ES", izena: "castellano" },
};

// Orri baten URLa: euskara erroan, gaztelania /es/ azpian. Hasiera orria karpeta da, ez index.html.
export const bidea = (l, orria) => "/" + HIZKUNTZAK[l].dir + (orria === "index" ? "" : `${orria}.html`);
export const urla = (l, orria) => SITE.replace(/\/$/, "") + bidea(l, orria);

export const itzultzeko = new Set();

const bikotea = (o) => o && typeof o === "object" && !Array.isArray(o) && "eu" in o && Object.keys(o).every((k) => k === "eu" || k === "es");

export function hautatu(o, l, non = "") {
  if (bikotea(o)) {
    if (l === "es" && (o.es === undefined || o.es === "")) {
      itzultzeko.add(non);
      return o.eu;
    }
    return o[l];
  }
  if (Array.isArray(o)) return o.map((x, i) => hautatu(x, l, `${non}.${i}`));
  if (o && typeof o === "object") return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hautatu(v, l, non ? `${non}.${k}` : k)]));
  return o;
}
