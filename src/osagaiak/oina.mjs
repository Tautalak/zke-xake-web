// Oina: harremana, egoitza, estekak, eta lege-estekak + "Cookie hobespenak".
// Babeslerik ez oraingoz.

import { hautatu, bidea } from "../datuak/hizkuntzak.mjs";
import { EMAILA, TELEFONOA, INSTAGRAM, HELBIDEA } from "../datuak/kluba.mjs";

const T = {
  harremana: { eu: "Harremana", es: "Contacto" },
  egoitza: { eu: "Klubaren egoitza", es: "Sede del club" },
  estekak: { eu: "Estekak", es: "Enlaces" },
  bloga: { eu: "2014ko klubaren bloga", es: "Blog del club de 2014" },
  federazioa: { eu: "Gipuzkoako Xake Federakuntza", es: "Federación Guipuzcoana de Ajedrez" },
  kolofoia: { eu: "Zarauzko Kirol Elkartea · Xake saila", es: "Zarautz Kirol Elkartea · Sección de ajedrez" },
  legea: [
    ["lege-oharra", { eu: "Lege oharra", es: "Aviso legal" }],
    ["pribatutasuna", { eu: "Pribatutasuna", es: "Privacidad" }],
    ["cookieak", { eu: "Cookieak", es: "Cookies" }],
  ],
  hobespenak: { eu: "Cookie hobespenak", es: "Preferencias de cookies" },
};

export function oina(l) {
  const t = hautatu(T, l, "oina");
  const h = hautatu(HELBIDEA, l);
  return `<footer>
  <div class="wrap">
    <div>
      <h2 class="foot-h">${t.harremana}</h2>
      <p><a href="mailto:${EMAILA}">${EMAILA}</a></p>
      <p><a href="${TELEFONOA.href}">${TELEFONOA.testua}</a></p>
      <p><a href="${INSTAGRAM.href}" rel="noopener">Instagram: ${INSTAGRAM.testua}</a></p>
    </div>
    <div>
      <h2 class="foot-h">${t.egoitza}</h2>
      <p>${h.kalea}</p>
      <p>${h.pk} ${h.herria}, ${h.probintzia}</p>
    </div>
    <div>
      <h2 class="foot-h">${t.estekak}</h2>
      <p><a href="https://zkexake.wordpress.com/" rel="noopener">${t.bloga}</a></p>
      <p><a href="https://www.fgajedrez.org/" rel="noopener">${t.federazioa}</a></p>
    </div>
  </div>
  <div class="wrap">
    <p class="colophon">${t.kolofoia}<span class="foot-legal">${t.legea.map(([id, izena]) => `<a href="${bidea(l, "lege-oharra")}#${id}">${izena}</a>`).join("")}<button type="button" class="link-btn" data-consent-open>${t.hobespenak}</button></span></p>
  </div>
</footer>`;
}
