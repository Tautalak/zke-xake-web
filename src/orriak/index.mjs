// Hasiera orria: hero (eskuinean lauki beltza, 3D taula zegoen lekuan), Zertara zatoz?, minijokoa, historia, klaseak eta itxiera banda.
// Oraindik existitzen ez diren orrietarako estekak testu nabarmendu gisa geratzen dira (.nabarmen).

import { hautatu } from "../datuak/hizkuntzak.mjs";
import { PIEZAK } from "../osagaiak/piezak.mjs";
import { WHATSAPP, INSTAGRAM, MAPA, SITE, IZENA, SORTZE_URTEA, EMAILA, TELEFONOA, HELBIDEA } from "../datuak/kluba.mjs";

const T = {
  title: { eu: "ZKE Xake Taldea · Zarautz", es: "ZKE Xake Taldea · Ajedrez en Zarautz" },
  description: {
    eu: "Zarauzko Kirol Elkartearen xake saila, 1945etik. Klaseak asteartero.",
    es: "Sección de ajedrez de Zarautz Kirol Elkartea desde 1945. Clases los martes.",
  },

  // Hero
  h1: { eu: "Zarautzen xakean, 1945etik.", es: "Ajedrez en Zarautz desde 1945." },
  lead: {
    eu: "Jokatzen irakasten dugu, txapelketak antolatzen ditugu eta ligan lehiatzen gara.",
    es: "Enseñamos a jugar, organizamos torneos y competimos en la liga.",
  },
  cta1: { eu: "Klaseen ordua eta prezioa", es: "Horario y precio de las clases" },
  cta2: { eu: "Matea aurkitu", es: "Encuentra el mate" },

  // Zertara zatoz?
  zertaraH: { eu: "Zertara zatoz?", es: "¿A qué vienes?" },
  aukerak: [
    {
      h: { eu: "Ikasi", es: "A aprender" },
      p: [{ eu: "Zerotik irakatsiko dizugu.", es: "Te enseñamos desde cero." }],
      nabarmen: { eu: "Klaseen kartela ikusi", es: "Ver el cartel de las clases" },
    },
    {
      h: { eu: "Txapelketan jokatu", es: "A jugar torneos" },
      p: [
        { eu: "Tautalak Series: hilean behin, otsailetik uda arte.", es: "Tautalak Series: una vez al mes, de febrero a verano." },
        { eu: "Lehen edizioa Urola Kostakoentzat bakarrik da.", es: "La primera edición es solo para gente de Urola Kosta." },
      ],
      hurrengoa: { eu: "Lehenengoa: igandea, otsailak 21, 17:00.", es: "El primero: domingo 21 de febrero, 17:00." },
      nabarmen: { eu: "Nola eman izena", es: "Cómo inscribirse" },
    },
    {
      h: { eu: "Ligan lehiatu", es: "A competir en la liga" },
      p: [{
        eu: "Bi talde ditugu 2027ko Gipuzkoako Ligan: A Lehen mailan eta B Bigarren mailan.",
        es: "Tenemos dos equipos en la Liga Guipuzcoana 2027: el A en Primera y el B en Segunda.",
      }],
      esteka: { testua: { eu: "Taldean sartzeko, idatzi WhatsAppez", es: "Para entrar en el equipo, escribe por WhatsApp" }, href: WHATSAPP },
    },
  ],
  // Kontagailuaren hiru esaldiak: egun asko | gaur | bihar
  kontagailua: {
    eu: "Hurrengoa: {d}, 17:00. {n} egun falta dira.|Hurrengoa: gaur, 17:00etan.|Hurrengoa: bihar, 17:00etan.",
    es: "Próximo: {d}, 17:00. Faltan {n} días.|Próximo: hoy a las 17:00.|Próximo: mañana a las 17:00.",
  },

  // Minijokoa (js/jokoa.js irakurtzen ditu `jokoa` testuak)
  jokoaH: { eu: "Zure txanda da", es: "Te toca mover" },
  taula: { eu: "Xake-taula", es: "Tablero de ajedrez" },
  pista: { eu: "Pista eman", es: "Dame una pista" },
  hurrengoMatea: { eu: "Hurrengo matea", es: "Siguiente mate" },
  jokoa: {
    start: { eu: "Zuriak zara. Sakatu pieza bat, eta gero laukia.", es: "Llevas las blancas. Toca una pieza y después la casilla." },
    wrong: { eu: "Hori ez da matea. Saiatu berriro.", es: "Eso no es mate. Prueba otra vez." },
    half: { eu: "Dama eman duzu! Beltzek hartu beste aukerarik ez dute.", es: "¡Has entregado la dama! Las negras solo pueden capturarla." },
    end: { eu: "Hiru mate! Hurrengoa benetako taula batean, asteartean.", es: "¡Tres mates! El siguiente, en un tablero de verdad, el martes." },
    white: { eu: "zuria", es: "blanco" },
    black: { eu: "beltza", es: "negro" },
    pieces: {
      k: { eu: "erregea", es: "rey" },
      q: { eu: "dama", es: "dama" },
      r: { eu: "gaztelua", es: "torre" },
      n: { eu: "zaldia", es: "caballo" },
      p: { eu: "peoia", es: "peón" },
    },
    puzzles: [
      {
        what: { eu: "Mate jokaldi batean", es: "Mate en una jugada" },
        won: { eu: "Xake mate! Peoiek itxi diote bidea beren erregeari.", es: "¡Jaque mate! Sus propios peones encierran al rey." },
        hints: [{ eu: "Errege beltzak ezin du aurrera egin. Eraso azken lerrotik.", es: "El rey negro no puede avanzar. Atácalo por la última fila." }],
      },
      {
        what: { eu: "Mate zaldiarekin", es: "Mate con el caballo" },
        won: { eu: "Xake mate! Zaldiak bakarrik egiten du salto besteen gainetik.", es: "¡Jaque mate! Solo el caballo salta por encima de las demás piezas." },
        hints: [{ eu: "Zaldiak L forman egiten du salto. Bilatu xakea ematen duen laukia.", es: "El caballo salta en L. Busca la casilla que da jaque." }],
      },
      {
        what: { eu: "Mate bi jokalditan", es: "Mate en dos jugadas" },
        won: "",
        hints: [
          { eu: "Eman dama erregearen ondoan. Zaldiak babesten du.", es: "Entrega la dama junto al rey. El caballo la protege." },
          { eu: "Aurreko matea bera da.", es: "Es el mismo mate de antes." },
        ],
      },
    ],
  },

  // Historia: lau argazki, zaharrena lehenik. Egilea eta iturria argazkiaren ondoan (lege oharrak hala agintzen du).
  historiaH: { eu: "Klubaren historia", es: "Historia del club" },
  historiaGehiago: { eu: "Argazki guztiak ikusi", es: "Ver todas las fotos" },
  historia: [
    {
      urtea: "1973", argazkia: "fotos/1973/artxiboa-004777", w: 480, h: 324, wSm: 480,
      testua: { eu: "Maisu bat, aurkari asko: simultanea klubean.", es: "Un maestro contra muchos: simultánea en el club." },
      egilea: { eu: "Argazkia: egile ezezaguna (Zarauzko Artxiboa)", es: "Foto: autor anónimo (Archivo de Zarautz)" },
    },
    {
      urtea: "1975", argazkia: "fotos/1975/gipuzkoa-1975", w: 480, h: 341, wSm: 480,
      testua: { eu: "Leontxo García garaile, gurean jokatutako Gipuzkoako txapelketan.", es: "Leontxo García gana el Campeonato de Gipuzkoa, jugado en nuestra casa." },
      egilea: { eu: "Argazkia: FotoGAR", es: "Foto: FotoGAR" },
    },
    {
      urtea: "1990", argazkia: "fotos/1990/artxiboa-002357", w: 480, h: 323, wSm: 480,
      testua: { eu: "Euskadiko emakumeen txapelketa.", es: "Campeonato femenino de Euskadi." },
      egilea: { eu: "Argazkia: Antxon Etxeberria (Zarauzko Artxiboa)", es: "Foto: Antxon Etxeberria (Archivo de Zarautz)" },
    },
    {
      urtea: "2026", argazkia: "fotos/2026/zke-2026-3180", w: 800, h: 533, wSm: 800,
      testua: { eu: "Ekaineko txapelketa, plazan.", es: "Torneo de junio, en la plaza." },
    },
  ],

  // Klaseak
  klaseakH: { eu: "Klaseak, asteartero", es: "Clases, todos los martes" },
  erlojua: {
    eu: "Xake-erloju bat: ezkerreko orratzek 18:00ak markatzen dituzte, eta eskuinekoek 20:00ak",
    es: "Un reloj de ajedrez: la esfera izquierda marca las 18:00 y la derecha, las 20:00",
  },
  datuak: [
    [{ eu: "Ordua", es: "Hora" }, "<b>18:00–20:00</b>"],
    [{ eu: "Hasiera", es: "Empiezan" }, { eu: "2027ko urtarrilaren 12an", es: "El 12 de enero de 2027" }],
    [{ eu: "Lekua", es: "Lugar" }, `<a href="${MAPA}" rel="noopener">${"{kalea}"}</a>`],
    [{ eu: "Prezioa", es: "Precio" }, "<b>5 €</b>"],
  ],

  // Itxiera banda
  manifesto: { eu: "Etorri, eta jokatu.", es: "Ven y juega." },
  manifestoSub: {
    eu: "Lehen aldiz ez duzu abisatu beharrik: aurkari bat bilatuko dizugu.",
    es: "La primera vez no hace falta avisar: te buscamos rival.",
  },
  wa: { eu: "Galdetu WhatsAppez", es: "Pregunta por WhatsApp" },
  ig: { eu: "Instagram ikusi", es: "Ver Instagram" },
};

// Taula txiki bana aukera bakoitzeko: kolorea, pieza, hasierako laukia (x, y), helburua (x, y), klase gehigarria
const MINI = [["y", "pawn", 1, 3, 1, 1, ""], ["w", "knight", 1, 3, 2, 1, "zaldi"], ["b", "queen", 0, 3, 3, 0, ""]];

// Xake-erlojuaren esfera bat: x = kokapena, h = orratz txikiaren ordua
const esfera = (x, h) => `<g transform="translate(${x} 150)"><circle r="92" fill="#fff" stroke="#161616" stroke-width="8"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0-78V-${i % 3 ? 70 : 60}" stroke="#161616" stroke-width="${i % 3 ? 4 : 8}" transform="rotate(${i * 30})"/>`).join("")}<path d="M0 10V-40" stroke="#161616" stroke-width="12" stroke-linecap="round" transform="rotate(${h * 30})"/><path d="M0 12V-62" stroke="#161616" stroke-width="7" stroke-linecap="round"/><circle r="9" fill="#f2d715" stroke="#161616" stroke-width="4"/></g>`;

// Minijokoak <use href="#p-…"> bidez marrazten ditu piezak: hemen definitzen dira behin
const sinboloak = ["king", "queen", "rook", "knight", "pawn"].map((k) => {
  const h = +PIEZAK[k].match(/viewBox="0 0 112 (\d+)"/)[1];
  return `<g id="p-${k}" transform="translate(0 ${228 - h})">${PIEZAK[k].replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>`;
}).join("");

const jsonLd = (l, url) => `<script type="application/ld+json">
${JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SportsOrganization",
  name: IZENA,
  alternateName: l === "eu" ? "Zarauzko Kirol Elkartea — xake saila" : "Zarautz Kirol Elkartea — sección de ajedrez",
  sport: "Chess",
  foundingDate: SORTZE_URTEA,
  url,
  logo: SITE + "irudiak/favicon.png",
  email: EMAILA,
  telephone: TELEFONOA.nazioartekoa,
  sameAs: [INSTAGRAM.href],
  address: {
    "@type": "PostalAddress",
    streetAddress: HELBIDEA.kalea.eu,
    postalCode: HELBIDEA.pk,
    addressLocality: HELBIDEA.herria,
    addressRegion: HELBIDEA.probintzia,
    addressCountry: "ES",
  },
  parentOrganization: { "@type": "SportsOrganization", name: "Zarautz Kirol Elkartea" },
}, null, 2)}
</script>
`;

export default function hasiera(l, { url }) {
  const c = hautatu(T, l, "orriak/index");
  const kalea = hautatu(HELBIDEA.kalea, l);
  const srcset = (a) => `/${a.argazkia}-xs.jpg 320w, /${a.argazkia}-sm.jpg ${a.wSm}w`;

  return {
    title: c.title,
    description: c.description,
    scripts: ["/js/jokoa.js", "/js/kontagailua.js"],
    ld: jsonLd(l, url),
    body: `  <div class="hero">
    <div class="wrap">
      <h1>${c.h1}</h1>
      <p class="lead">${c.lead}</p>
      <div class="actions">
        <a class="btn primary" href="#noiz">${c.cta1}</a>
        <a class="btn" href="#jokoa">${c.cta2}</a>
      </div>
    </div>
    <div class="eszena" aria-hidden="true"></div>
  </div>

  <section id="zertara">
    <div class="wrap"><div class="row-head"><h2>${c.zertaraH}</h2></div></div>
    <div class="aukerak">
${c.aukerak.map((w, i) => {
  const [tonua, pieza, x, y, tx, ty, cls] = MINI[i];
  return `      <article class="aukera ${tonua} ${cls}">
        <div class="mini" aria-hidden="true"><i class="to" style="--x:${tx};--y:${ty}"></i><span class="pz" style="--x:${x};--y:${y};--tx:${tx};--ty:${ty}">${PIEZAK[pieza]}</span></div>
        <div>
          <h3>${w.h}</h3>
${w.p.map((t) => `          <p>${t}</p>`).join("\n")}
${w.hurrengoa ? `          <p data-countdown="2027-02-21" data-until="2027-06-30" data-fmt="${c.kontagailua}">${w.hurrengoa}</p>\n` : ""}${w.esteka ? `          <a href="${w.esteka.href}" rel="noopener">${w.esteka.testua}</a>` : `          <strong class="nabarmen">${w.nabarmen}</strong>`}
        </div>
      </article>`;
}).join("\n")}
    </div>
  </section>

  <!-- js/jokoa.js-ek erakusten du; JavaScript gabe atala ez da agertzen -->
  <section id="jokoa" hidden>
    <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${sinboloak}</defs></svg>
    <script type="application/json" data-testuak>${JSON.stringify(c.jokoa)}</script>
    <div class="wrap joko-grid">
      <div>
        <h2>${c.jokoaH}</h2>
        <p class="joko-zer"></p>
        <p class="joko-esan" aria-live="polite"></p>
        <div class="actions">
          <button type="button" class="btn" data-pista>${c.pista}</button>
          <button type="button" class="btn primary" data-hurrengoa hidden>${c.hurrengoMatea}</button>
          <a class="btn primary" href="#noiz" data-amaiera hidden>${c.cta1}</a>
        </div>
      </div>
      <div class="taula" role="group" aria-label="${c.taula}"></div>
    </div>
  </section>

  <section id="historia">
    <div class="wrap">
      <div class="row-head"><h2>${c.historiaH}</h2><strong class="nabarmen">${c.historiaGehiago}</strong></div>
      <ul class="urteak">
${c.historia.map((a) => `        <li><img src="/${a.argazkia}-sm.jpg" srcset="${srcset(a)}" sizes="(min-width: 1160px) 260px, (min-width: 900px) 22vw, 46vw" width="${a.w}" height="${a.h}" alt="" loading="lazy" decoding="async"><b>${a.urtea}</b><span>${a.testua}</span>${a.egilea ? `<small>${a.egilea}</small>` : ""}</li>`).join("\n")}
      </ul>
    </div>
  </section>

  <section id="noiz">
    <div class="wrap noiz-grid">
      <svg class="erlojua" viewBox="0 0 560 330" role="img" aria-label="${c.erlojua}"><path d="M120 36V14M440 36V14" stroke="#161616" stroke-width="16"/><path d="M84 12H156M404 22H476" stroke="#161616" stroke-width="20" stroke-linecap="round"/><path d="M40 36H520Q540 36 542 56L556 290Q556 310 536 310H24Q4 310 4 290L18 56Q20 36 40 36Z" fill="#f2d715" stroke="#161616" stroke-width="8"/><path d="M60 310v16M500 310v16" stroke="#161616" stroke-width="28"/>${esfera(150, 18)}${esfera(410, 20)}<path d="M4 272H556" stroke="#161616" stroke-width="8"/></svg>
      <div>
        <h2>${c.klaseakH}</h2>
        <dl class="facts">
${c.datuak.map(([k, v]) => `          <div><dt>${k}</dt><dd>${v.replace("{kalea}", kalea)}</dd></div>`).join("\n")}
        </dl>
      </div>
    </div>
  </section>

  <section class="manifesto">
    <div class="wrap">
      <p class="big">${c.manifesto}</p>
      <p>${c.manifestoSub}</p>
      <p class="manifesto-actions"><a class="btn primary" href="${WHATSAPP}" rel="noopener">${c.wa}</a> <a class="btn" href="${INSTAGRAM.href}" rel="noopener">${c.ig}</a></p>
    </div>
  </section>`,
  };
}
