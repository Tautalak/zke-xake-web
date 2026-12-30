// Goiburua: jauzi-esteka, armarria eta izena (hasierara), eta hizkuntza-aldatzailea.
// Menurik ez oraingoz: orri bakarra dago.

import { hautatu, bidea } from "../datuak/hizkuntzak.mjs";
import { IZENA } from "../datuak/kluba.mjs";

const T = {
  jauzi: { eu: "Edukira joan", es: "Saltar al contenido" },
  hizkuntza: { eu: "Hizkuntza", es: "Idioma" },
  besteaTitle: { eu: "Gaztelaniaz", es: "Euskaraz" },
};

export function goiburua(l, orria) {
  const t = hautatu(T, l, "goiburua");
  const bestea = l === "eu" ? "es" : "eu";
  return `<a class="skip" href="#main">${t.jauzi}</a>

<header class="masthead">
  <div class="wrap">
    <a class="brand" href="${bidea(l, "index")}"><img class="mark" src="/irudiak/zke-armarria-md.png" srcset="/irudiak/zke-armarria-sm.png 77w, /irudiak/zke-armarria-md.png 193w" sizes="(max-width: 899px) 58px, 87px" width="193" height="240" alt="">${IZENA}</a>
    <nav class="lang" aria-label="${t.hizkuntza}">
      <span aria-current="true">${l.toUpperCase()}</span>
      <a href="${bidea(bestea, orria)}" hreflang="${bestea}" lang="${bestea}" title="${t.besteaTitle}">${bestea.toUpperCase()}<span class="sr-only"> (${bestea === "es" ? "castellano" : "euskara"})</span></a>
    </nav>
  </div>
</header>`;
}
