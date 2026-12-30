// Cookie oharra. HTML-an ezkutatuta dago (hidden); js/consent.js-ek erakusten du, erabakirik ez badago.
// Ez da modala: orria erabilgarri dago oharra ireki bitartean.
// "Onartu" eta "Ukatu" botoi berdinak dira, maila berean.

import { hautatu, bidea } from "../datuak/hizkuntzak.mjs";

const T = {
  etiketa: { eu: "Cookieak", es: "Cookies" },
  testua: {
    eu: "Google Analytics erabili nahi dugu bisitak neurtzeko eta webgunea hobetzeko. Ez dugu publizitaterik egiten. Zuk erabakitzen duzu.",
    es: "Queremos usar Google Analytics para medir las visitas y mejorar la web. No hacemos publicidad. Tú decides.",
  },
  politika: { eu: "Cookie politika", es: "Política de cookies" },
  onartu: { eu: "Onartu", es: "Aceptar" },
  ukatu: { eu: "Ukatu", es: "Rechazar" },
};

export function cookieOharra(l) {
  const t = hautatu(T, l, "cookie-oharra");
  return `<section id="consent" class="consent" aria-label="${t.etiketa}" hidden>
  <p>${t.testua} <a href="${bidea(l, "lege-oharra")}#cookieak">${t.politika}</a></p>
  <div class="consent-actions">
    <button type="button" class="btn" data-choice="granted">${t.onartu}</button>
    <button type="button" class="btn" data-choice="denied">${t.ukatu}</button>
  </div>
</section>`;
}
