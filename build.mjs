// Generates the static site in two languages:
//   Basque (default) -> /            e.g. /kluba.html
//   Spanish          -> /es/         e.g. /es/kluba.html
// plus sitemap.xml and 404.html.
//
// Usage: node build.mjs   (no dependencies, Node >= 18)
// Edit content here, run the script, commit the generated HTML.

import { writeFileSync, mkdirSync, readFileSync, existsSync } from "node:fs";

const SITE = "https://tautalak.github.io/zke-xake-web/";
const BASE_PATH = "/zke-xake-web/"; // used by 404.html, which GitHub Pages serves from any path
const V = "20261213a"; // cache-busting suffix for CSS/JS: bump when styles.css or js/ change
const SHOW_CLUB_TEXT = false; // Kluba page: club text + history timeline (removed on request)

const PHONE = { href: "tel:+34634414278", text: "634 41 42 78" };
const EMAIL = "xakezarautz@gmail.com";
const INSTAGRAM = { href: "https://www.instagram.com/xakezarautz/", text: "@xakezarautz" };
const MAP = "https://www.openstreetmap.org/search?query=Kale%20Nagusia%207%2C%20Zarautz";

const LANGS = {
  eu: { dir: "", htmlLang: "eu", locale: "eu_ES", label: "EU", name: "Euskara" },
  es: { dir: "es/", htmlLang: "es", locale: "es_ES", label: "ES", name: "Castellano" },
};

// Placeholder for data still missing (highlighted in yellow by .todo).
// Current sponsors (Babesleak page). Add a logo later by replacing the name with an <img>.
// Optional per sponsor: url (website), logo (file in babesleak/) with w and h (pixel size).
// Chess piece glyphs (Noto Sans Symbols 2, SIL Open Font License), outlines as inline SVG so they never render as emoji.
const PIECES = {
  "king": "<svg class=\"piece\" viewBox=\"0 0 594 787\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M297 787Q251 787 214 782Q177 778 150 771Q96 756 96 729L110 526Q0 410 0 317Q0 254 32 217Q65 180 122 180Q188 180 236 228L232 162Q229 125 280 117V61H239V37H280V0H314V37H355V61H314V117Q365 125 362 162L358 228Q406 180 472 180Q529 180 562 217Q594 254 594 317Q594 410 484 526L498 729Q498 756 444 771Q417 778 380 782Q344 787 297 787ZM297 331Q312 291 325 270V175Q325 142 297 142Q269 142 269 175V270Q282 291 297 331ZM297 305Q295 296 292 284Q288 272 284 262V191Q284 183 286 176Q288 168 297 168Q306 168 308 176Q310 183 310 191V262Q306 272 302 284Q299 296 297 305ZM144 506Q219 491 276 491V459Q276 415 264 373Q253 331 232 297Q211 263 184 242Q156 222 124 222Q87 222 66 248Q45 275 45 322Q45 360 73 411Q101 462 144 506ZM450 506Q493 462 521 411Q549 360 549 322Q549 275 528 248Q508 222 470 222Q438 222 410 242Q383 263 362 297Q341 331 330 373Q318 415 318 459V491Q375 491 450 506ZM148 474Q76 390 76 331Q76 296 90 275Q105 254 134 254Q167 254 194 284Q220 315 236 362Q251 408 251 458V463Q233 463 208 466Q182 469 148 474ZM446 474Q412 469 386 466Q361 463 343 463V458Q343 408 358 362Q374 315 401 284Q428 254 460 254Q489 254 504 275Q518 296 518 331Q518 390 446 474ZM150 604Q160 600 184 596Q207 592 238 590Q268 587 297 587Q327 587 357 590Q387 592 410 596Q434 600 444 604L442 576Q410 568 374 564Q338 559 297 559Q257 559 220 564Q184 568 152 576ZM143 681Q196 663 297 663Q399 663 451 681L449 655Q421 647 379 641Q337 635 297 635Q257 635 215 641Q173 647 145 655Z\"/></svg>",
  "queen": "<svg class=\"piece\" viewBox=\"0 0 750 801\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M375 801Q329 801 292 796Q255 792 228 785Q174 770 174 743L177 528L85 249Q82 250 78 250Q73 251 67 251Q39 251 20 232Q0 212 0 181Q0 153 20 134Q40 115 68 115Q97 115 116 134Q136 154 136 183Q136 199 128 216Q120 232 106 240L237 461L208 169H206Q180 169 160 149Q139 129 139 101Q139 73 158 52Q178 32 206 32Q234 32 254 52Q275 71 275 100Q275 122 264 139Q252 156 231 164L325 449L363 135Q340 131 324 112Q307 94 307 68Q307 39 327 20Q347 0 375 0Q403 0 423 20Q443 39 443 68Q443 94 426 112Q410 131 387 135L425 449L519 164Q498 156 486 139Q475 122 475 100Q475 71 496 52Q516 32 544 32Q573 32 592 52Q611 73 611 101Q611 129 590 149Q570 169 544 169H542L513 461L644 240Q631 232 622 216Q614 199 614 183Q614 154 634 134Q653 115 682 115Q711 115 730 134Q750 153 750 181Q750 212 730 232Q711 251 683 251Q677 251 672 250Q668 250 665 249L573 528L576 743Q576 771 522 786Q468 801 375 801ZM357 86Q368 86 375 78Q382 71 382 61Q382 50 375 43Q368 36 357 36Q347 36 340 43Q332 50 332 61Q332 71 340 78Q347 86 357 86ZM525 118Q536 118 543 110Q550 103 550 93Q550 82 543 75Q536 68 525 68Q515 68 508 75Q500 82 500 93Q500 103 508 110Q515 118 525 118ZM190 118Q201 118 208 110Q215 103 215 93Q215 82 208 75Q201 68 190 68Q180 68 172 75Q165 82 165 93Q165 103 172 110Q180 118 190 118ZM664 199Q675 199 682 192Q689 184 689 174Q689 163 682 156Q675 149 664 149Q654 149 646 156Q639 163 639 174Q639 184 646 192Q654 199 664 199ZM50 199Q61 199 68 192Q75 184 75 174Q75 163 68 156Q61 149 50 149Q40 149 32 156Q25 163 25 174Q25 184 32 192Q40 199 50 199ZM209 593Q272 573 375 573Q419 573 465 578Q511 582 542 593V575Q530 570 500 566Q471 561 436 558Q402 555 375 555Q347 555 312 558Q278 561 250 566Q221 570 209 575ZM208 653Q271 633 375 633Q417 633 464 638Q511 643 543 653V635Q532 630 502 626Q473 621 438 618Q403 615 375 615Q348 615 314 618Q279 621 250 626Q220 630 208 635ZM207 711Q234 702 280 698Q326 693 375 693Q423 693 470 698Q518 702 544 711V695Q532 690 503 686Q474 681 439 678Q404 675 375 675Q347 675 312 678Q278 681 248 686Q219 690 207 695Z\"/></svg>",
  "knight": "<svg class=\"piece\" viewBox=\"0 0 680 767\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M176 767Q176 718 188 677Q200 636 215 615Q223 604 240 586Q256 567 283 540Q315 508 328 488Q342 467 342 446Q342 436 340 428H336Q335 436 322 451Q308 466 288 472Q278 475 262 478Q245 480 222 482Q210 490 196 504Q183 518 168 538Q138 577 114 577Q88 577 72 571Q55 565 45 549L0 478Q7 465 14 445Q22 425 31 400Q40 374 50 356Q59 337 67 327Q84 305 96 262Q104 233 112 214Q119 196 133 182Q147 168 175 153Q184 124 184 92Q184 76 182 60Q180 45 176 29H200Q253 49 264 99H270Q274 90 276 69Q278 48 278 34Q278 25 278 16Q277 7 276 0H311Q341 16 359 49Q377 82 377 120Q439 137 494 183Q550 229 592 300Q633 371 652 463Q666 532 673 606Q680 679 680 758V767ZM546 700H612Q612 622 604 548Q595 474 577 412Q559 350 529 308Q507 276 484 252Q461 228 437 213L428 219Q470 254 498 296Q525 339 539 403Q553 467 553 569Q553 606 552 639Q550 672 546 700ZM198 273Q211 273 223 263Q235 253 248 253L256 254V245L228 237Q222 235 216 234Q209 233 203 233Q187 233 176 239Q166 245 166 256V263L167 267Q175 273 198 273ZM98 488Q101 474 112 456Q123 437 143 423L139 418Q111 419 94 432Q76 446 71 466Q75 474 84 480Q92 487 98 488Z\"/></svg>",
  "pawn": "<svg class=\"piece\" viewBox=\"0 0 628 755\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M0 755V718Q0 640 24 574Q49 509 94 462Q139 415 200 395Q132 351 132 282Q132 229 165 190Q198 151 259 132Q238 124 226 107Q213 90 213 67Q213 36 240 18Q268 0 314 0Q360 0 388 18Q415 36 415 67Q415 90 402 108Q389 125 369 132Q429 151 462 190Q496 229 496 282Q496 351 428 395Q490 415 535 462Q580 509 604 574Q628 640 628 718V755ZM259 111Q246 101 246 71Q246 40 275 22Q264 22 249 36Q234 51 234 72Q234 86 242 98Q250 109 259 111ZM220 359Q207 340 200 322Q194 304 194 276Q194 207 253 170Q236 171 216 186Q196 200 182 224Q169 248 169 277Q169 305 185 328Q201 352 220 359ZM52 693H86V679Q89 594 114 542Q140 489 184 457Q123 477 88 535Q52 593 52 669Z\"/></svg>"
};

const SPONSORS = [{ name: "Osanai Cloud", url: "https://osanai.cloud/", logo: "babesleak/osanai-cloud-zuria.png", w: 900, h: 138 }, { name: "Kooperatiba Laguntasuna", logo: "babesleak/laguntasuna.png", w: 600, h: 291 }];
const todo = (text) => `<span class="todo">[${text}]</span>`;

// ---------------------------------------------------------------------------
// Shared strings
// ---------------------------------------------------------------------------
const T = {
  eu: {
    skip: "Edukira joan",
    navLabel: "Nagusia",
    menu: "Menua",
    langLabel: "Hizkuntza",
    switchTitle: "Gaztelaniaz",
    nav: { index: "Hasiera", txapelketak: "Txapelketak", kluba: "Kluba", eskola: "Eskola", babesleak: "Babesleak", harremana: "Harremana" },
    footer: {
      contact: "Harremana",
      office: "ZKE bulegoa",
      links: "Estekak",
      blog: "Klubaren bloga",
      fed: "Gipuzkoako Xake Federakuntza",
      sponsors: "Babesleak",
      colophon: "Zarauzko Kirol Elkartea · Xake saila",
    },
    pause: "Gelditu",
    play: "Jarraitu",
  },
  es: {
    skip: "Saltar al contenido",
    navLabel: "Principal",
    menu: "Menú",
    langLabel: "Idioma",
    switchTitle: "Euskaraz",
    nav: { index: "Inicio", txapelketak: "Torneos", kluba: "Club", eskola: "Escuela", babesleak: "Patrocinadores", harremana: "Contacto" },
    footer: {
      contact: "Contacto",
      office: "Oficina del ZKE",
      links: "Enlaces",
      blog: "Blog del club",
      fed: "Federación Guipuzcoana de Ajedrez",
      sponsors: "Patrocinan",
      colophon: "Zarautz Kirol Elkartea · Sección de ajedrez",
    },
    pause: "Pausa",
    play: "Reanudar",
  },
};

// ---------------------------------------------------------------------------
// Pages: each returns { title, description, scripts, body, jsonLd? } for a language.
// `a` is the asset prefix ("" for Basque, "../" for Spanish).
// ---------------------------------------------------------------------------
const PAGES = {
  index: (l, a) => {
    const c = {
      eu: {
        title: "ZKE Xake Taldea · Zarautz",
        description: "Zarauzko Kirol Elkartearen xake saila, 1945etik. Klasea asteartero, 7 urtetik 99ra.",
        credit: "2026ko ekainaren 20ko txapelketa, airetik",
        kicker: "Zarauzko Kirol Elkartearen xake saila",
        h1: "Xakean jokatzen dugu Zarautzen.",
        h1sub: "1945etik hona.",
        lead: "Zarauzko Kirol Elkartearen xake saila gara. Gipuzkoako ligan lehiatzen gara, txapelketak antolatzen ditugu eta ikasi nahi duen edonori irakasten diogu jokatzen. Ez da beharrezkoa piezak mugitzen jakitea etortzeko.",
        cta1: "Etorri jokatzera",
        cta2: "Eskola",
        crestAlt: "Zarauzko Kirol Elkartearen armarria",
        nextH: "Hurrengoa",
        nextTag: "Hilabeteko lehen igandea",
        nextText: "Lehen edizioa: igandea, otsailak 7, 17:00, Txikipolit. Hileroko txapelketa, ezusteko sariekin eta formatu aldakorrarekin.",
        nextMore: "Informazio gehiago",
        nextAll: "Txapelketak",
        countdown: "Hurrengo edizioa: {d}. {n} egun falta dira.|Hurrengo edizioa: {d}. Gaur da!|Hurrengo edizioa: {d}. Bihar da!",
        whenH: "Noiz eta non",
        photoAlt: "Bi jokalari posizioa aztertzen 2026ko ekaineko txapelketan",
        dt: ["Lekua", "Klasea", "Liga", "Kuota"],
        place: `<a href="${MAP}" rel="noopener">Kale Nagusia 7, 1.</a>`,
        klass: `Asteartea, 18:00–20:00, 7 urtetik 99ra. <a href="eskola.html">Eskola</a>`,
        league: `Bi talde 2027ko Gipuzkoako Ligan: ZKE Zarautz A Lehen mailan eta B Bigarren mailan. Etxeko partidak lokal berean jokatzen dira.`,
        fee: "5 € hilean",
        note: "Lehen aldiz etortzeko ez duzu abisatu beharrik: etorri gogoz eta aurkari bat bilatuko dizugu.",
        ambience: "Txapelketaren giroa",
        schoolH: "Eskola",
        school: [["Xake klaseak", "7 urtetik 99ra", "Asteartero · 18:00–20:00"]],
        schoolMore: "Kartela ikusi",
        mosaicH: "Klubaren bizitza",
        mosaicMore: "Argazki guztiak",
        mosaic: [["fotos/2026/haurrak-2026-01", "2026"], ["fotos/2017-xake-festa/xake-festa-2017-02", "2017"], ["fotos/1981/artxiboa-011266", "1981"], ["fotos/2018/zke-2018-09", "2018"]],
        manifesto: "Ez da beharrezkoa piezak mugitzen jakitea.",
        manifestoSub: "Etorri asteartean, 18:00etatik 20:00etara, Kale Nagusia 7an. Aurkaria guk jarriko dugu.",
        wa: "Idatzi WhatsAppez",
      },
      es: {
        title: "ZKE Xake Taldea · Ajedrez en Zarautz",
        description: "Sección de ajedrez del Zarautz Kirol Elkartea desde 1945. Clase los martes, de 7 a 99 años.",
        credit: "Torneo del 20 de junio de 2026, desde el aire",
        kicker: "Sección de ajedrez del Zarautz Kirol Elkartea",
        h1: "Jugamos al ajedrez en Zarautz.",
        h1sub: "Desde 1945.",
        lead: "Somos la sección de ajedrez del Zarautz Kirol Elkartea. Competimos en la liga guipuzcoana, organizamos torneos y enseñamos a jugar a quien quiera aprender. No hace falta saber mover las piezas para venir.",
        cta1: "Ven a jugar",
        cta2: "Escuela",
        crestAlt: "Escudo del Zarautz Kirol Elkartea",
        nextH: "Próxima cita",
        nextTag: "Primer domingo de cada mes",
        nextText: "Primera edición: domingo 7 de febrero, 17:00, Txikipolit. Torneo mensual con premios sorpresa y formato cambiante.",
        nextMore: "Más información",
        nextAll: "Torneos",
        countdown: "Próxima edición: {d}. Faltan {n} días.|Próxima edición: {d}. ¡Es hoy!|Próxima edición: {d}. ¡Es mañana!",
        whenH: "Cuándo y dónde",
        photoAlt: "Dos jugadoras analizan la posición en el torneo de junio de 2026",
        dt: ["Lugar", "Clase", "Liga", "Cuota"],
        place: `<a href="${MAP}" rel="noopener">Kale Nagusia 7, 1.</a>`,
        klass: `Martes, 18:00–20:00, de 7 a 99 años. <a href="eskola.html">Escuela</a>`,
        league: `Dos equipos en la Liga Guipuzcoana 2027: ZKE Zarautz A en Primera y B en Segunda. Las partidas en casa se juegan en el mismo local.`,
        fee: "5 € al mes",
        note: "La primera vez no hace falta avisar: pásate, trae ganas y te buscamos rival.",
        ambience: "El ambiente del torneo",
        schoolH: "Escuela",
        school: [["Clases de ajedrez", "De 7 a 99 años", "Todos los martes · 18:00–20:00"]],
        schoolMore: "Ver el cartel",
        mosaicH: "La vida del club",
        mosaicMore: "Todas las fotos",
        mosaic: [["fotos/2026/haurrak-2026-01", "2026"], ["fotos/2017-xake-festa/xake-festa-2017-02", "2017"], ["fotos/1981/artxiboa-011266", "1981"], ["fotos/2018/zke-2018-09", "2018"]],
        manifesto: "No hace falta saber mover las piezas.",
        manifestoSub: "Ven un martes, de 18:00 a 20:00, a Kale Nagusia 7. El rival lo ponemos nosotros.",
        wa: "Escríbenos por WhatsApp",
      },
    }[l];
    return {
      title: c.title,
      description: c.description,
      scripts: ["js/bg-video.js", "js/countdown.js"],
      jsonLd: true,
      body: `  <div class="hero">
    <!-- Source is attached by js/bg-video.js, so visitors with reduced motion or data saver only get the poster. -->
    <video class="hero-bg bg-video" muted loop playsinline preload="none" poster="${a}media/plaza-dron.jpg" aria-hidden="true" tabindex="-1" data-src="${a}media/plaza-dron.mp4"></video>
    <button type="button" class="hero-toggle bg-toggle" hidden aria-pressed="false" data-pause="${T[l].pause}" data-play="${T[l].play}">${T[l].pause}</button>
    <p class="hero-credit">${c.credit}</p>
    <div class="wrap">
      <div>
        <p class="kicker">${c.kicker}</p>
        <h1>${c.h1}<span>${c.h1sub}</span></h1>
        <p class="lead">${c.lead}</p>
        <div class="actions">
          <a class="btn primary" href="#noiz">${c.cta1}</a>
          <a class="btn" href="eskola.html">${c.cta2}</a>
        </div>
      </div>

      <figure class="crest">
        <img src="${a}media/zke-armarria.png" width="281" height="349" alt="${c.crestAlt}" fetchpriority="high" decoding="async">
      </figure>
    </div>
  </div>

  <section id="hurrengoa">
    <div class="wrap">
      <div class="row-head"><h2>${c.nextH}</h2><a class="more" href="txapelketak.html">${c.nextAll}</a></div>
      <a class="teaser" href="txapelketak.html#tautalak-series">
        <div>
          <span class="tag open">${c.nextTag}</span><br>
          <b>Tautalak Series</b>
          <p>${c.nextText}</p>
          <p class="countdown" data-countdown="2027-02-07" data-fmt="${c.countdown}" hidden></p>
        </div>
        <i>${c.nextMore}</i>
      </a>
    </div>
  </section>

  <section id="eskola-teaser">
    <div class="wrap">
      <div class="row-head"><h2>${c.schoolH}</h2><a class="more" href="eskola.html">${c.schoolMore}</a></div>
      <ul class="school-cards">
${c.school.map(([n, who, when]) => `        <li><b>${n}</b><span class="who">${who}</span><span>${when}</span></li>`).join("\n")}
      </ul>
    </div>
  </section>

  <section id="noiz">
    <div class="wrap">
      <div class="row-head"><h2>${c.whenH}</h2></div>
      <div class="when-grid">
        <div>
          <dl class="facts">
            <div><dt>${c.dt[0]}</dt><dd>${c.place}, Zarautz</dd></div>
            <div><dt>${c.dt[2]}</dt><dd>${c.league}</dd></div>
          </dl>
          <p class="note" style="margin-top:16px">${c.note}</p>
        </div>
        <img class="when-photo" src="${a}fotos/2026/zke-2026-3180-sm.jpg" width="800" height="533" alt="${c.photoAlt}" loading="lazy" decoding="async">
      </div>
    </div>
  </section>

  <section id="argazkiak">
    <div class="wrap">
      <div class="row-head"><h2>${c.mosaicH}</h2><a class="more" href="kluba.html">${c.mosaicMore}</a></div>
      <div class="mosaic">
${c.mosaic.map(([f, y], i) => `        <a href="kluba.html#zke-${y}" class="m${i + 1}"><img src="${a}${f}${i === 0 ? "" : "-sm"}.jpg" alt="" loading="lazy" decoding="async"><span>${y}</span></a>`).join("\n")}
      </div>
    </div>
  </section>

  <section class="manifesto">
    <div class="wrap">
      <p class="big">${c.manifesto}</p>
      <p>${c.manifestoSub}</p>
      <p class="manifesto-actions"><a class="btn primary" href="https://wa.me/34634414278" rel="noopener">${c.wa}</a> <a class="btn" href="${INSTAGRAM.href}" rel="noopener">Instagram</a></p>
    </div>
  </section>

  <section id="giroa" class="band" aria-label="${c.ambience}">
    <video class="bg-video" muted loop playsinline preload="none" poster="${a}media/mesas-osmo.jpg" aria-hidden="true" tabindex="-1" data-src="${a}media/mesas-fondo.mp4"></video>
    <button type="button" class="bg-toggle band-toggle" hidden aria-pressed="false" data-pause="${T[l].pause}" data-play="${T[l].play}">${T[l].pause}</button>
  </section>`,
    };
  },

  txapelketak: (l, a) => {
    const c = {
      eu: {
        title: "Txapelketak · ZKE Xake Taldea",
        description: "Tautalak Series: hileroko xake txapelketa Zarautzen, hilabeteko lehen igandean.",
        h1: "Txapelketak",
        posterAlt: "Tautalak Series lehen edizioaren kartela: igandea, otsailak 7, 17:00, Txikipolit, Zarautz. Izen-ematea 16:45ean, 5 €. Sari sorpresak.",
        posterLink: "Kartela deskargatu (PDF, A3)",
      },
      es: {
        title: "Torneos · ZKE Xake Taldea",
        description: "Tautalak Series: torneo mensual de ajedrez en Zarautz, el primer domingo de cada mes.",
        h1: "Torneos",
        posterAlt: "Cartel de la primera edición de Tautalak Series: domingo 7 de febrero, 17:00, Txikipolit, Zarautz. Inscripción a las 16:45, 5 €. Premios sorpresa.",
        posterLink: "Descargar el cartel (PDF, A3)",
      },
    }[l];
    return {
      title: c.title,
      description: c.description,
      body: `  <section class="page-head photo-head" style="--bg:url('fotos/2026/zke-2026-3221.jpg')">
    <div class="wrap">
      <h1 class="page-title">${c.h1}</h1>
    </div>
  </section>

  <section id="txapelketak" class="page-body">
    <div class="wrap">
      <script type="application/ld+json">${JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Event",
          name: "Tautalak Series #1",
          startDate: "2027-02-07T17:00:00+01:00",
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: { "@type": "Place", name: "Txikipolit", address: { "@type": "PostalAddress", addressLocality: "Zarautz", addressRegion: "Gipuzkoa", addressCountry: "ES" } },
          offers: { "@type": "Offer", price: "5", priceCurrency: "EUR" },
          organizer: { "@type": "SportsOrganization", name: "ZKE Xake Taldea", url: SITE },
          image: SITE + "kartelak/tautalak-series-1.jpg",
        })}</script>
      <figure class="poster" id="tautalak-series">
        <a href="${a}kartelak/tautalak-series-1.pdf"><img src="${a}kartelak/tautalak-series-1.jpg" srcset="${a}kartelak/tautalak-series-1-sm.jpg 800w, ${a}kartelak/tautalak-series-1.jpg 1600w" sizes="(min-width: 940px) 860px, 100vw" width="1600" height="2263" alt="${c.posterAlt}" fetchpriority="high" decoding="async"></a>
        <figcaption><a class="dl" href="${a}kartelak/tautalak-series-1.pdf" download>${c.posterLink}</a></figcaption>
      </figure>
    </div>
  </section>`,
    };
  },

  kluba: (l, a) => {
    const c = {
      eu: {
        title: "Kluba · ZKE Xake Taldea",
        headLead: "1973tik gaur arte: klubaren argazkiak eta bideoak, urtez urte.",
        description: "Zarauzko Kirol Elkartearen xake saila: kluba eta haren historia.",
        h1: "Kluba",
        p: [
          "Club Deportivo Zarauz, gaur egungo Zarauzko Kirol Elkartea, 1944an sortu zen futbolarekin, pilotarekin eta atletismoarekin. Urtebete geroago jaio zen xake saila, eta harrezkero ez da taularik falta izan klubean.",
          "Gaur egun Gipuzkoako taldekako ligan jokatzen dugu, Gipuzkoa osoko txapelketetan parte hartzen dugu eta adin guztietarako eskola dugu. Lekua dago aurkari gogorra bilatzen duenarentzat eta lasai partida bat jokatu nahi duenarentzat.",
        ],
        teams: "2026ko Gipuzkoako Ligan hiru talderekin jokatu genuen: Zarautz A Preferente mailan eta Zarautz B eta C Hirugarren mailan. 2027rako B taldea Bigarren mailara igo da eta A taldeak Lehen mailan jokatuko du.",
        histH: "Historia",
        hist: [
          ["1944", "Club Deportivo Zarauz sortzen da, gaur egungo Zarauzko Kirol Elkartea."],
          ["1945", "Xake saila jaiotzen da."],
          ["2014", "Ángel Suárez Txapelketaren lehen edizioa (13 jokalari, 7 txanda) eta Teófilo Gil Memorialaren VIII. edizioa. Klubak beteranoen txapelketa bat eta emakumeen lagunarteko txapelketa bat ere antolatzen ditu."],
          ["2015", "Xake eta matematika tailerra Zarautz On elkartearekin, eskolako ikasturtearen amaiera gisa."],
          ["2016", "Klubak Euskadiko Kopa jokatzen du."],
          ["2018", "III. Zarautz Xake Festa Orokieta ikastetxeko patioan, 150 haur eta gazterekin: suitzar sistema, 7 txanda, 15 minutu jokalari bakoitzeko."],
          ["2018", "Zarautzek Eibarko Hiria XXXIV. taldekako txapelketa irabazten du, 43 punturekin, Errenteriako Fomento Culturalari puntu erdi aterata."],
          ["2026", "Aire zabaleko txapelketa plazan, ekainaren 20an."],
        ],
        todoYear: "urtea",
        yearsLabel: "Urteak",
        sendH: "Argazkirik baduzu?",
        sendP: "Klubaren argazkiak badituzu, zaharrak edo berriak, eta hemen ez badaude, bidali iezazkiguzu. Gehitu egingo ditugu.",
        sendWa: "Bidali WhatsAppez",
        sendMail: "Bidali posta elektronikoz",
        todoMore: "Beste mugarri batzuk gehitu",
      },
      es: {
        title: "Club · ZKE Xake Taldea",
        headLead: "De 1973 a hoy: fotos y vídeos del club, año a año.",
        description: "La sección de ajedrez del Zarautz Kirol Elkartea: el club y su historia.",
        h1: "El club",
        p: [
          "El Club Deportivo Zarauz, hoy Zarautz Kirol Elkartea, se fundó en 1944 con fútbol, pelota y atletismo. Un año después nació la sección de ajedrez, y desde entonces no han faltado tableros en el club.",
          "Hoy jugamos en la liga guipuzcoana por equipos, participamos en torneos de toda Gipuzkoa y tenemos escuela para todas las edades. Hay sitio para quien busca rival fuerte y para quien solo quiere echar una partida tranquila.",
        ],
        teams: "En la Liga Guipuzcoana 2026 jugamos con tres equipos: Zarautz A en Preferente y Zarautz B y C en Tercera. Para 2027 el B sube a Segunda y el A jugará en Primera.",
        histH: "Historia",
        hist: [
          ["1944", "Se funda el Club Deportivo Zarauz, hoy Zarautz Kirol Elkartea."],
          ["1945", "Nace la sección de ajedrez."],
          ["2014", "Primera edición del Torneo Ángel Suárez (13 jugadores, 7 rondas) y VIII Memorial Teófilo Gil. El club organiza también un torneo de veteranos y un torneo femenino amistoso."],
          ["2015", "Taller de ajedrez y matemáticas con la asociación Zarautz On, como cierre del curso de la escuela."],
          ["2016", "El club disputa la Copa de Euskadi."],
          ["2018", "III Zarautz Xake Festa en el patio del colegio Orokieta, con 150 niños y jóvenes: sistema suizo a 7 rondas, 15 minutos por jugador."],
          ["2018", "Zarautz gana el XXXIV Torneo Eibarko Hiria por equipos, con 43 puntos y medio punto por delante de Fomento Cultural de Errenteria."],
          ["2026", "Torneo al aire libre en la plaza el 20 de junio."],
        ],
        todoYear: "año",
        yearsLabel: "Años",
        sendH: "¿Tienes fotos?",
        sendP: "Si tienes fotos del club, antiguas o recientes, que no estén aquí, mándanoslas y las añadiremos.",
        sendWa: "Mándalas por WhatsApp",
        sendMail: "Mándalas por correo",
        todoMore: "Añadir otros hitos",
      },
    }[l];
    return {
      title: c.title,
      description: c.description,
      scripts: GALLERIES.length ? ["js/lightbox.js"] : [],
      // SHOW_CLUB_TEXT: the "club" text and "history" timeline were removed from the page
      // on request; set to true to bring them back (their content is above in `c`).
      body: `${SHOW_CLUB_TEXT ? `  <section id="kluba">
    <div class="wrap sec-grid">
      <div class="sec-head">
        <span class="move">1.</span>
        <h1 class="page-title">${c.h1}</h1>
      </div>
      <div>
${c.p.map((p) => `        <p>${p}</p>`).join("\n")}
        <p class="note">${c.teams}</p>
      </div>
    </div>
  </section>

  <section id="historia">
    <div class="wrap sec-grid">
      <div class="sec-head">
        <span class="move">2.</span>
        <h2>${c.histH}</h2>
      </div>
      <ol class="timeline">
${c.hist.map(([y, t]) => `        <li><span class="yr">${y}</span><span>${t}</span></li>`).join("\n")}
        <li><span class="yr todo">[${c.todoYear}]</span>${todo(c.todoMore)}</li>
      </ol>
    </div>
  </section>` : `  <section class="page-head photo-head" style="--bg:url('fotos/2017-xake-festa/xake-festa-2017-03.jpg')">
    <div class="wrap">
      <h1 class="page-title">${c.h1}</h1>
      <p class="head-lead">${c.headLead}</p>
    </div>
  </section>
  <nav class="years" aria-label="${c.yearsLabel}">
    <div class="wrap">
${GALLERIES.map((g) => `      <a href="#${g.slug}">${esc(g[l].title)}</a>`).join("\n")}
    </div>
  </nav>`}${GALLERIES.map((g, i) => "\n\n" + gallerySection(g, l, i + (SHOW_CLUB_TEXT ? 3 : 1), a)).join("")}${ARCHIVES.map((g, i) => "\n\n" + archiveSection(g, l, GALLERIES.length + i + (SHOW_CLUB_TEXT ? 3 : 1))).join("")}

  <section id="bidali" class="chapter-sec send-photos">
    <div class="wrap sec-grid">
      <div class="sec-head"><h2>${c.sendH}</h2></div>
      <div>
        <p>${c.sendP}</p>
        <p class="cta-end-actions"><a class="btn primary" href="https://wa.me/34634414278" rel="noopener">${c.sendWa}</a> <a class="btn" href="mailto:${EMAIL}">${c.sendMail}</a></p>
      </div>
    </div>
  </section>`,
    };
  },

  eskola: (l, a) => {
    const c = {
      eu: {
        title: "Eskola · ZKE Xake Taldea",
        description: "Zarauzko Kirol Elkartearen xake klaseak: asteartero 18:00etatik 20:00etara, Kale Nagusia 7an.",
        h1: "Eskola",
        posterAlt: "Xake klaseen kartela, belaunaldi ezberdinetako jokalariak plazan xakean jokatzen agertzen diren argazkiarekin: ZKE Xake Taldea, Zarautz. Asteartero, 18:00–20:00. Non: Kale Nagusia 7, 1., Zarautz. Informazio gehiago: 634 414 278, xakezarautz@gmail.com.",
        posterLink: "Kartela deskargatu (PDF, A4)",
      },
      es: {
        title: "Escuela · ZKE Xake Taldea",
        description: "Clases de ajedrez del Zarautz Kirol Elkartea: los martes de 18:00 a 20:00, en Kale Nagusia 7.",
        h1: "Escuela",
        posterAlt: "Cartel de las clases de ajedrez, con una foto de jugadores de distintas generaciones jugando en la plaza: ZKE Xake Taldea, Zarautz. Los martes, de 18:00 a 20:00. Dónde: Kale Nagusia 7, 1.º, Zarautz. Más información: 634 414 278, xakezarautz@gmail.com.",
        posterLink: "Descargar el cartel (PDF, A4)",
      },
    }[l];
    return {
      title: c.title,
      description: c.description,
      body: `  <section class="page-head photo-head" style="--bg:url('fotos/2026/zke-2026-3246.jpg')">
    <div class="wrap">
      <h1 class="page-title">${c.h1}</h1>
    </div>
  </section>

  <section id="eskola" class="page-body">
    <div class="wrap">
      <figure class="poster">
        <a href="${a}kartelak/eskola-klaseak.pdf?v=2"><img src="${a}kartelak/eskola-klaseak.jpg?v=2" srcset="${a}kartelak/eskola-klaseak-sm.jpg?v=2 800w, ${a}kartelak/eskola-klaseak.jpg?v=2 1588w" sizes="(min-width: 940px) 860px, 100vw" width="1588" height="2246" alt="${c.posterAlt}" fetchpriority="high" decoding="async"></a>
        <figcaption><a class="dl" href="${a}kartelak/eskola-klaseak.pdf?v=2" download>${c.posterLink}</a></figcaption>
      </figure>
    </div>
  </section>`,
    };
  },

  babesleak: (l, a) => {
    const WA = "https://wa.me/34634414278";
    const c = {
      eu: {
        title: "Babesleak · ZKE Xake Taldea",
        description: "Babestu Zarautzen xakea: babesle mailak, txapelketak, eskola eta Xake Festa.",
        h1: "Babesleak",
        h2: "Enpresa bakoitzarentzat bere neurria",
        intro: [
          "Zarauzko Kirol Elkartearen xake saila kirol elkarte bat da, eta babesle bakoitzaren ekarpena zuzenean doa txapelketetara, materialera eta eskolara.",
          "Diruzko hiru maila daude, eta bakoitzak beheko mailen abantailak ere baditu. Produktu edo opariekin ere lagun dezakezu.",
        ],
        season: "denboraldiko",
        tiers: [
          { name: "Errege maila", piece: "king", price: "1.000 €", main: true, items: [
            "Zure logoa Tautalak Series kartelean",
            "Antolatzen ditugun txapelketa guztietan zure enpresa aipatuko dugu",
            "Zarautzko taldeak zure enpresaren izena hartuko du",
            "Publizitatea sare sozialetan, bideo eta argazkietan",
            "Zure enpresaren logoa klubaren merchandisingean",
          ], note: "Plaza bakarra" },
          { name: "Dama maila", piece: "queen", price: "600 €", items: [
            "Zure logoa Tautalak Series kartelean",
            "Antolatzen ditugun txapelketa guztietan zure enpresa aipatuko dugu",
            "Publizitatea sare sozialetan, bideo eta argazkietan",
            "Zure logoa webgune honetan",
            "Zure enpresaren logoa klubaren merchandisingean",
          ], note: "Gehienez hiru plaza" },
          { name: "Zaldi maila", piece: "knight", price: "250 €", items: [
            "Zure logoa Tautalak Series kartelean",
            "Antolatzen ditugun txapelketa guztietan zure enpresa aipatuko dugu",
          ], note: "Plaza kopuru mugagabea" },
          { name: "Peoi maila", piece: "pawn", price: "Opariak", per: "diruaren ordez", items: [
            "Zure logoa Tautalak Series kartelean",
            "Zure produktuak edo opariak, gure zozketa eta txapelketetako sari gisa",
            "Saria ematean, zure enpresak ematen duela esango dugu",
          ], note: "Denda, taberna eta edozein enpresarentzat" },
        ],
        cta: "Idatzi WhatsAppez",
        ctaNote: `Edo idatzi <a href="mailto:${EMAIL}">${EMAIL}</a> helbidera. Babes bakoitza hitzarmen batekin ixten da, eta zuregana egokitu dezakegu.`,
        whyH: "Zergatik babestu",
        why: [
          ["1945etik Zarautzen", "Zarauzko Kirol Elkartearen xake saila 1945ean sortu zen. 500 jokalari federatu baino gehiago pasa dira klub honetatik."],
          ["Haurrekin lanean", "Txapelketa eta klaseetan gaztetxoak izaten dira gehiengoa."],
          ["Hilero txapelketa", "Tautalak Series txapelketa hilabete bakoitzeko lehen igandean jokatzen da: babesleak hilero agertzen dira kartel eta sarietan."],
          ["Plazan ikusgai", "Urtero txapelketa jendetsu bat antolatzen dugu herriko plazan."],
        ],
        listH: "Gure babesleak",
        franchise: "Frankizia:",
        thanks: "Eskerrik asko gurekin zaudetenoi: zuei esker jokatzen dugu.",
        slot: "Babeslea",
        headLead: "Zure enpresaren laguntzak txapelketak, materiala eta haurren klaseak egiten ditu posible Zarautzen.",
        stats: [["1945", "xake saila sortu zen urtea"], ["12", "Tautalak Series txapelketa urtean"], ["3", "leku klaseak emateko"], ["200+", "haur 2019ko Xake Festan"]],
        whyImgs: [["fotos/1975/gipuzkoa-1975", "Gipuzkoako txapelketako irabazleak, 1975"], ["fotos/2026/zke-2026-3170", "Haur bat partida batean"], ["fotos/2026/zke-2026-3216", "Partidak 2026ko txapelketan"], ["media/plaza-dron", "Zarautzko plaza airetik, txapelketa egunean"]],
      },
      es: {
        title: "Patrocinadores · ZKE Xake Taldea",
        description: "Patrocina el ajedrez en Zarautz: niveles de patrocinio, torneos, escuela y Xake Festa.",
        h1: "Patrocinadores",
        h2: "Un nivel para cada tamaño de empresa",
        intro: [
          "La sección de ajedrez del Zarautz Kirol Elkartea es una asociación deportiva, y lo que aporta cada patrocinador va directo a los torneos, el material y la escuela.",
          "Hay tres niveles económicos, y cada uno incluye también las ventajas de los inferiores. También puedes colaborar con productos o regalos.",
        ],
        season: "por temporada",
        tiers: [
          { name: "Nivel Rey", piece: "king", price: "1.000 €", main: true, items: [
            "Tu logo en el cartel de Tautalak Series",
            "Mencionaremos tu empresa en todos los torneos que organicemos",
            "El equipo de Zarautz pasará a llevar el nombre de tu empresa",
            "Publicidad en redes sociales, en vídeos y fotos",
            "El logo de tu empresa en el merchandising del club",
          ], note: "Plaza única" },
          { name: "Nivel Dama", piece: "queen", price: "600 €", items: [
            "Tu logo en el cartel de Tautalak Series",
            "Mencionaremos tu empresa en todos los torneos que organicemos",
            "Publicidad en redes sociales, en vídeos y fotos",
            "Tu logo en esta web",
            "El logo de tu empresa en el merchandising del club",
          ], note: "Máximo tres plazas" },
          { name: "Nivel Caballo", piece: "knight", price: "250 €", items: [
            "Tu logo en el cartel de Tautalak Series",
            "Mencionaremos tu empresa en todos los torneos que organicemos",
          ], note: "Sin límite de plazas" },
          { name: "Nivel Peón", piece: "pawn", price: "Regalos", per: "en lugar de dinero", items: [
            "Tu logo en el cartel de Tautalak Series",
            "Tus productos o regalos, como premio en nuestros sorteos y torneos",
            "Al entregar el premio, diremos que lo regala tu empresa",
          ], note: "Para tiendas, bares y cualquier empresa" },
        ],
        cta: "Escríbenos por WhatsApp",
        ctaNote: `O escribe a <a href="mailto:${EMAIL}">${EMAIL}</a>. Cada patrocinio se cierra con un convenio y podemos adaptarlo a tu empresa.`,
        whyH: "Por qué patrocinar",
        why: [
          ["En Zarautz desde 1945", "La sección de ajedrez del Zarautz Kirol Elkartea nació en 1945. Más de 500 jugadores federados han pasado por este club."],
          ["Trabajo con niños y niñas", "En los torneos y en las clases, la mayoría son chavales."],
          ["Un torneo cada mes", "El torneo Tautalak Series se juega el primer domingo de cada mes: los patrocinadores aparecen cada mes en carteles y premios."],
          ["Visibles en la plaza", "Cada año organizamos un torneo multitudinario en la plaza del pueblo."],
        ],
        listH: "Nuestros patrocinadores",
        franchise: "Franquicia:",
        thanks: "Gracias a quienes estáis con nosotros: gracias a vosotros jugamos.",
        slot: "Patrocinador",
        headLead: "La ayuda de tu empresa hace posibles los torneos, el material y las clases para niños y niñas en Zarautz.",
        stats: [["1945", "año en que nació la sección"], ["12", "torneos Tautalak Series al año"], ["3", "sitios donde damos clase"], ["200+", "niños y niñas en la Xake Festa 2019"]],
        whyImgs: [["fotos/1975/gipuzkoa-1975", "Ganadores del campeonato de Gipuzkoa, 1975"], ["fotos/2026/zke-2026-3170", "Un niño durante una partida"], ["fotos/2026/zke-2026-3216", "Partidas en el torneo de 2026"], ["media/plaza-dron", "La plaza de Zarautz desde el aire, el día del torneo"]],
      },
    }[l];
    const tier = (t) => `        <article class="tier${t.main ? " main" : ""}">${t.main ? `
          <img class="tier-crest" src="${a}media/zke-armarria.png" alt="" width="281" height="349">` : ""}
          <h3>${PIECES[t.piece] ?? ""}${t.name}</h3>
          <p class="tier-price"><b>${t.price}</b><span>${t.per ?? c.season}</span></p>
          <ul>
${t.items.map((i) => `            <li>${i}</li>`).join("\n")}
          </ul>
          <p class="tier-note">${t.note}</p>
        </article>`;
    return {
      title: c.title,
      description: c.description,
      body: `  <section class="page-head photo-head" style="--bg:url('fotos/2017-xake-festa/xake-festa-2017-08.jpg')">
    <div class="wrap">
      <h1 class="page-title">${c.h1}</h1>
      <p class="head-lead">${c.headLead}</p>
    </div>
  </section>

  <section class="stats-band" aria-label="${c.whyH}">
    <div class="wrap">
      <dl class="stats">
${c.stats.map(([n, t]) => `        <div><dt>${n}</dt><dd>${t}</dd></div>`).join("\n")}
      </dl>
    </div>
  </section>

  <section id="gure-babesleak" class="page-body">
    <div class="wrap">
      <h2>${c.listH}</h2>
      <p class="places-lead">${c.thanks}</p>
      <ul class="sponsors">
        <!-- One <li> per sponsor. Logo: put the file in /babesleak and use
             <li><a href="https://..." rel="noopener"><img src="babesleak/logo.svg" alt="Sponsor name"></a></li> -->
${SPONSORS.map((sp) => {
  // A sponsor that runs a franchise: the brand's logo on top, the sponsor's own name underneath.
  const inner = sp.brand
    ? `<img src="${a}${sp.brand.logo}" width="${sp.brand.w}" height="${sp.brand.h}" alt="${sp.brand.name}" loading="lazy" decoding="async"><span>${sp.name}</span>`
    : sp.logo ? `<img src="${a}${sp.logo}" width="${sp.w}" height="${sp.h}" alt="${sp.name}" loading="lazy" decoding="async">` : `<b>${sp.name}</b>`;
  return `        <li class="sponsor-card">${sp.url ? `<a href="${sp.url}" rel="noopener">${inner}</a>` : `<div>${inner}</div>`}</li>`;
}).join("\n")}
      </ul>
    </div>
  </section>

  <section id="zergatik" class="page-body why-sec">
    <div class="wrap">
      <h2>${c.whyH}</h2>
      <div class="why">
${c.why.map(([h, p], i) => `        <div><img src="${a}${c.whyImgs[i][0]}${c.whyImgs[i][0].startsWith("media/") ? "" : "-sm"}.jpg" alt="${c.whyImgs[i][1]}" loading="lazy" decoding="async"><h3>${h}</h3><p>${p}</p></div>`).join("\n")}
      </div>
    </div>
  </section>

  <section id="babesleak" class="page-body">
    <div class="wrap">
      <div>
        <h2>${c.h2}</h2>
${c.intro.map((p) => `        <p class="places-lead">${p}</p>`).join("\n")}
      </div>
      <div class="tiers">
${c.tiers.map(tier).join("\n")}
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="wrap">
      <a class="btn primary" href="${WA}" rel="noopener">${c.cta}</a>
      <p>${c.ctaNote}</p>
    </div>
  </section>`,
    };
  },

  harremana: (l) => {
    const c = {
      eu: {
        title: "Harremana · ZKE Xake Taldea",
        headLead: "Idatzi WhatsAppez, emailez edo Instagramen. Edo etorri asteartean, zuzenean.",
        description: "Zarauzko Kirol Elkartearen xake sailarekin harremanetan jartzeko.",
        h1: "Harremana",
        dt: ["Emaila", "WhatsAppa", "Kluba", "Klaseak", "Sareak"],
        waNote: "Azkarrena. Xake sailak erantzuten du.",
        mailNote: "Zarauzko Kirol Elkartearen bulegoa.",
        igNote: "Argazkiak eta hurrengo txapelketak.",
        map: "Mapan ikusi",
        klass: "Asteartea, 18:00–20:00 · Kale Nagusia 7, 1.",
        note: "WhatsApp zenbakia xake sailarena da. Emaila Zarauzko Kirol Elkartearen bulegokoa da, eta handik bideratzen dira kontsultak sailera.",
      },
      es: {
        title: "Contacto · ZKE Xake Taldea",
        headLead: "Escríbenos por WhatsApp, email o Instagram. O pásate un martes, sin más.",
        description: "Contacto de la sección de ajedrez del Zarautz Kirol Elkartea.",
        h1: "Contacto",
        dt: ["Email", "WhatsApp", "Club", "Clases", "Redes"],
        waNote: "Lo más rápido. Contesta la sección de ajedrez.",
        mailNote: "Oficina del Zarautz Kirol Elkartea.",
        igNote: "Fotos y próximos torneos.",
        map: "Ver en el mapa",
        klass: "Martes, 18:00–20:00 · Kale Nagusia 7, 1.",
        note: "El número de WhatsApp es el de la sección de ajedrez. El correo es el de la oficina del Zarautz Kirol Elkartea, que deriva las consultas a la sección.",
      },
    }[l];
    return {
      title: c.title,
      description: c.description,
      body: `  <section class="page-head photo-head" style="--bg:url('media/plaza-dron.jpg')">
    <div class="wrap">
      <h1 class="page-title">${c.h1}</h1>
      <p class="head-lead">${c.headLead}</p>
    </div>
  </section>

  <section id="harremana" class="page-body">
    <div class="wrap">
      <div>
        <ul class="contact-tiles">
          <li><a href="https://wa.me/34634414278" rel="noopener"><small>${c.dt[1]}</small><b>${PHONE.text}</b><span>${c.waNote}</span></a></li>
          <li><a href="mailto:${EMAIL}"><small>${c.dt[0]}</small><b>${EMAIL}</b><span>${c.mailNote}</span></a></li>
          <li><a href="${INSTAGRAM.href}" rel="noopener"><small>Instagram</small><b>${INSTAGRAM.text}</b><span>${c.igNote}</span></a></li>
        </ul>
        <div class="office">
          <div>
            <h2>${c.dt[2]}</h2>
            <p>Zarauzko Kirol Elkartea<br>Kale Nagusia 7, 1.<br>20800 Zarautz, Gipuzkoa</p>
            <p><a class="btn" href="${MAP}" rel="noopener">${c.map}</a></p>
          </div>
          <div>
            <h2>${c.dt[3]}</h2>
            <p>${c.klass}</p>
          </div>
        </div>
        <p class="note" style="margin-top:16px">${c.note}</p>
      </div>
    </div>
  </section>`,
    };
  },
};


// ---------------------------------------------------------------------------
// Photo galleries shown as extra sections on the Kluba page, from data/*.json.
// Edit the JSON and rebuild; "published": false hides a gallery.
// WordPress.com images are hotlinked; `?w=` asks its CDN for a resized copy,
// falling back to the original file if that fails.
// ---------------------------------------------------------------------------
const GALLERIES = ["data/zke-2026.json", "data/zke-2025.json", "data/zke-2024.json", "data/zke-2021.json", "data/xake-festa-2019.json", "data/zke-2018.json", "data/xake-festa-2017.json", "data/zke-2017.json", "data/zke-2016.json", "data/zke-2015.json", "data/sari-banaketa-2013.json", "data/liga-2013.json", "data/zke-1990.json", "data/zke-1981.json", "data/zke-1975.json", "data/zke-1973.json"] // order = order on the page (newest first)
  .filter((f) => existsSync(f))
  .map((f) => JSON.parse(readFileSync(f, "utf8")))
  .filter((g) => g.published);

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const sized = (src, w) => (/wordpress\.com\//.test(src) ? `${src}?w=${w}` : src);

function gallerySection(g, l, num, a = "") {
  const c = g[l];
  const fig = (p, i) => {
    const cap = p[`caption_${l}`];
    const alt = cap || `${c.title} (${i + 1})`;
    // Local photo: "file": "fotos/2013/dsc_0202" -> <file>-sm.jpg (grid) and <file>.jpg (viewer).
    const local = Boolean(p.file);
    const full = local ? `${a}${p.file}.jpg` : p.src;
    const thumb = local ? `${a}${p.file}-sm.jpg` : sized(p.src, 800);
    return `          <figure>
            <a href="${esc(full)}" class="lb"><img src="${esc(thumb)}" alt="${esc(alt)}" loading="lazy" decoding="async"${local ? "" : ` onerror="if(this.src!==this.parentNode.href)this.src=this.parentNode.href"`}></a>${cap ? `\n            <figcaption>${esc(cap)}</figcaption>` : ""}
          </figure>`;
  };
  const all = g.photos.map(fig).join("\n");
  return `  <section id="${g.slug}" class="chapter-sec">
    <div class="wrap sec-grid">
      <div class="sec-head">
        <h2 class="year${c.title.length > 6 ? " long" : ""}">${esc(c.title)}</h2>
      </div>
      <details class="chapter">
        <summary><span>${esc(c.intro)}</span><b>${esc(c.more)} <small><span class="sr-only">(</span>${g.photos.length}<span class="sr-only"> ${l === "eu" ? "argazki" : "fotos"})</span></small></b>
          <span class="peek" aria-hidden="true">${g.photos.slice(0, 5).map((p) => `<img src="${esc(p.file ? `${a}${p.file}-xs.jpg` : sized(p.src, 320))}" alt="" width="160" height="160" loading="lazy" decoding="async">`).join("")}</span></summary>
        <div class="photos">
${all}
        </div>${g.videos?.length ? `
        <h3 class="sub-h">${esc(c.videosTitle)}</h3>
        <ul class="video-links">
${videoItems(g.videos, l, a)}
        </ul>` : ""}${g.source ? `
        <p class="note" style="margin-top:12px"><a href="${esc(g.source)}" rel="noopener">${esc(c.sourceLabel)}</a></p>` : ""}
      </details>
    </div>
  </section>`;
}

// Archive section (timeline + linked videos) on Kluba, from data/facebook-artxiboa.json.
const ARCHIVES = ["data/facebook-artxiboa.json"]
  .filter((f) => existsSync(f))
  .map((f) => JSON.parse(readFileSync(f, "utf8")))
  .filter((g) => g.published);

const MONTHS = {
  eu: ["urt.", "ots.", "mar.", "api.", "mai.", "eka.", "uzt.", "abu.", "ira.", "urr.", "aza.", "abe."],
  es: ["ene.", "feb.", "mar.", "abr.", "may.", "jun.", "jul.", "ago.", "sep.", "oct.", "nov.", "dic."],
};
const ym = (d, l) => {
  const [y, m] = d.split("-");
  return m ? `${y} ${MONTHS[l][Number(m) - 1]}` : y;
};

// YouTube link ({id}) or a local clip ({file}: <file>.mp4 + <file>.jpg poster) played in place.
function videoItems(videos, l, a = "") {
  return videos
    .map((v) =>
      v.file
        ? `          <li class="clip"><figure>
            <video controls playsinline preload="none" poster="${esc(a + v.file)}.jpg" src="${esc(a + v.file)}.mp4" aria-label="${esc(v[l])}"></video>
            <figcaption><b>${esc(v[l])}</b><i>${ym(v.date, l)}</i></figcaption>
          </figure></li>`
        : `          <li><a href="https://www.youtube.com/watch?v=${esc(v.id)}" rel="noopener">
            <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy" decoding="async">
            <span><b>${esc(v[l])}</b><i>${ym(v.date, l)} · YouTube</i></span>
          </a></li>`,
    )
    .join("\n");
}

function archiveSection(g, l, num) {
  const c = g[l];
  const items = g.items.map((it) => `        <li><span class="yr">${ym(it.date, l)}</span><span>${esc(it[l])}</span></li>`).join("\n");
  const vids = videoItems(g.videos || [], l);
  return `  <section id="${g.slug}" class="chapter-sec">
    <div class="wrap sec-grid">
      <div class="sec-head">
        <span class="move">${num}.</span>
        <h2>${esc(c.title)}</h2>
      </div>
      <details class="chapter">
        <summary><span>${esc(c.intro)}</span><b>${esc(c.open)}</b></summary>
${items ? `        <ol class="timeline">
${items}
        </ol>` : ""}${vids ? `
        <h3 class="sub-h"${items ? "" : ' style="margin-top:0"'}>${esc(c.videosTitle)}</h3>
        <ul class="video-links">
${vids}
        </ul>` : ""}
        <p class="note" style="margin-top:12px"><a href="${esc(g.source)}" rel="noopener">${esc(c.sourceLabel)}</a></p>
      </details>
    </div>
  </section>`;
}

const ORDER = ["index", "txapelketak", "kluba", "eskola", "babesleak", "harremana"];
const file = (page) => `${page}.html`;
const urlOf = (lang, page) => SITE + LANGS[lang].dir + (page === "index" ? "" : file(page));

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------
const jsonLd = (lang) => `<script type="application/ld+json">
${JSON.stringify(
  {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: "ZKE Xake Taldea",
    alternateName: lang === "eu" ? "Zarauzko Kirol Elkartea — xake saila" : "Zarautz Kirol Elkartea — sección de ajedrez",
    sport: "Chess",
    foundingDate: "1945",
    url: urlOf(lang, "index"),
    email: EMAIL,
    telephone: "+34 634 41 42 78",
    sameAs: [INSTAGRAM.href],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kale Nagusia 7, 1.",
      postalCode: "20800",
      addressLocality: "Zarautz",
      addressRegion: "Gipuzkoa",
      addressCountry: "ES",
    },
    parentOrganization: { "@type": "SportsOrganization", name: "Zarautz Kirol Elkartea" },
  },
  null,
  2,
)}
</script>
`;

function header(lang, page, a, { other, otherHref }) {
  const t = T[lang];
  const nav = ORDER.map((p) => `      <a href="${file(p)}"${p === page ? ' aria-current="page"' : ""}>${t.nav[p]}</a>`).join("\n");
  const o = LANGS[other];
  return `<header class="masthead">
  <div class="wrap">
    <a class="brand" href="index.html"><img class="mark" src="${a}media/zke-armarria-sm.png" width="77" height="96" alt="">ZKE Xake Taldea <small>Zarautz</small></a>
    <nav class="lang" aria-label="${t.langLabel}">
      <span aria-current="true">${LANGS[lang].label}</span>
      <a href="${otherHref}" hreflang="${o.htmlLang}" lang="${o.htmlLang}" title="${t.switchTitle}">${o.label}<span class="sr-only"> (${o.htmlLang === "es" ? "castellano" : "euskara"})</span></a>
    </nav>
    <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="${t.menu}"><span aria-hidden="true"></span></button>
    <nav class="main-nav" id="main-nav" aria-label="${t.navLabel}">
${nav}
    </nav>
  </div>
</header>`;
}

function ctaBand(lang) {
  const t = { eu: ["Etorri jokatzera", "Asteartero, 18:00etatik 20:00etara, Kale Nagusia 7an. Ez duzu abisatu beharrik.", "Idatzi WhatsAppez"],
              es: ["Ven a jugar", "Todos los martes, de 18:00 a 20:00, en Kale Nagusia 7. No hace falta avisar.", "Escríbenos por WhatsApp"] }[lang];
  return `<section class="cta-end">
  <div class="wrap">
    <h2>${t[0]}</h2>
    <p>${t[1]}</p>
    <p class="cta-end-actions"><a class="btn primary" href="https://wa.me/34634414278" rel="noopener">${t[2]}</a> <a class="btn" href="${INSTAGRAM.href}" rel="noopener">Instagram</a></p>
  </div>
</section>
`;
}

function footer(lang, a = "") {
  const f = T[lang].footer;
  return `<footer>
  <div class="wrap">
    <div>
      <h2 class="foot-h">${f.contact}</h2>
      <p><a href="mailto:${EMAIL}">${EMAIL}</a></p>
      <p><a href="${PHONE.href}">${PHONE.text}</a></p>
      <p><a href="${INSTAGRAM.href}" rel="noopener">Instagram: ${INSTAGRAM.text}</a></p>
    </div>
    <div>
      <h2 class="foot-h">${f.office}</h2>
      <p>Kale Nagusia 7, 1.</p>
      <p>20800 Zarautz, Gipuzkoa</p>
    </div>
    <div>
      <h2 class="foot-h">${f.links}</h2>
      <p><a href="https://zkexake.wordpress.com/" rel="noopener">${f.blog}</a></p>
      <p><a href="https://www.fgajedrez.org/" rel="noopener">${f.fed}</a></p>
    </div>
  </div>
  <div class="wrap foot-sponsors">
    <p>${f.sponsors}</p>
${SPONSORS.map((sp) => {
  const inner = sp.brand
    ? `<span class="logo-cap"><img src="${a}${sp.brand.logo}" width="${sp.brand.w}" height="${sp.brand.h}" alt="${sp.brand.name}" loading="lazy" decoding="async"><small>${sp.name}</small></span>`
    : sp.logo ? `<img src="${a}${sp.logo}" width="${sp.w}" height="${sp.h}" alt="${sp.name}" loading="lazy" decoding="async">` : `<b>${sp.name}</b>`;
  return `    ${sp.url ? `<a href="${sp.url}" rel="noopener">${inner}</a>` : `<span>${inner}</span>`}`;
}).join("\n")}
  </div>
  <div class="wrap">
    <p class="colophon">${f.colophon}</p>
  </div>
</footer>`;
}

function head({ lang, title, description, canonical, alternates, a, scripts = [], ld = false, noindex = false, ogImage = "media/plaza-dron.jpg" }) {
  const alt = alternates
    .map(([hl, href]) => `<link rel="alternate" hreflang="${hl}" href="${href}">`)
    .join("\n");
  return `<!doctype html>
<html lang="${LANGS[lang].htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="icon" href="${a}favicon.png" type="image/png">
<link rel="apple-touch-icon" href="${a}apple-touch-icon.png">
<link rel="manifest" href="${a}manifest.webmanifest">
${canonical ? `<link rel="canonical" href="${canonical}">\n` : ""}${alt ? alt + "\n" : ""}<meta property="og:type" content="website">
<meta property="og:site_name" content="ZKE Xake Taldea">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
${canonical ? `<meta property="og:url" content="${canonical}">\n` : ""}<meta property="og:image" content="${SITE}${ogImage}">
<meta property="og:locale" content="${LANGS[lang].locale}">
<meta name="twitter:card" content="summary_large_image">
${noindex ? '<meta name="robots" content="noindex">\n' : ""}<meta name="theme-color" content="#0f2e33">
<link rel="preload" href="${a}fonts/big-shoulders-display-latin-900-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${a}fonts/figtree-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${a}styles.css?v=${V}">
${["js/site.js", ...scripts].map((s) => `<script src="${a}${s}?v=${V}" defer></script>\n`).join("")}${ld ? jsonLd(lang) : ""}</head>`;
}

function render(lang, page) {
  const other = lang === "eu" ? "es" : "eu";
  const a = lang === "eu" ? "" : "../";
  const p = PAGES[page](lang, a);
  const otherHref = (lang === "eu" ? "es/" : "../") + file(page);
  return `${head({
    lang,
    title: p.title,
    description: p.description,
    canonical: urlOf(lang, page),
    alternates: [
      ["eu", urlOf("eu", page)],
      ["es", urlOf("es", page)],
      ["x-default", urlOf("eu", page)],
    ],
    a,
    scripts: p.scripts,
    ld: p.jsonLd,
    // Share image: the page's photo header if it has one.
    ogImage: (p.body.match(/--bg:url\('([^']+)'\)/) || [])[1],
    noindex: p.noindex,
  })}
<body>
<a class="skip" href="#main">${T[lang].skip}</a>

${header(lang, page, a, { other, otherHref })}

<main id="main">
${p.body}
${page === "babesleak" || page === "index" ? "" : ctaBand(lang)}</main>

${footer(lang, a)}
</body>
</html>
`;
}

// 404: one bilingual page at the root; GitHub Pages serves it for any path,
// so every URL is absolute to the site root.
function render404() {
  const abs = (html) => html.replace(/(href|src)="(?!https?:|#|\/|mailto:|tel:)([^"]+)"/g, `$1="${BASE_PATH}$2"`);
  const body = `  <section class="page-head photo-head" style="--bg:url('media/plaza-dron.jpg')">
    <div class="wrap">
      <h1 class="page-title">Xake!</h1>
      <p class="head-lead">Orri hau ez dago taulan. <span lang="es">Esta página no está en el tablero.</span></p>
    </div>
  </section>
  <section class="page-body">
    <div class="wrap">
      <div>
        <p>Bilatzen duzun orria ez dago hemen. Agian lekuz aldatu da edo esteka gaizki idatzita dago.</p>
        <p lang="es">La página que buscas no está aquí. Puede que se haya movido o que el enlace esté mal escrito.</p>
        <p class="actions"><a class="btn primary" href="index.html">Hasierara itzuli</a> <a class="btn" href="es/index.html" lang="es">Volver al inicio</a></p>
      </div>
    </div>
  </section>`;
  const html = `${head({ lang: "eu", title: "404 · ZKE Xake Taldea", description: "Orria ez da aurkitu.", alternates: [], a: "", noindex: true })}
<body>
<a class="skip" href="#main">${T.eu.skip}</a>

${header("eu", null, "", { other: "es", otherHref: "es/index.html" })}

<main id="main">
${body}
</main>

${footer("eu")}
</body>
</html>
`;
  return abs(html);
}

function sitemap() {
  const urls = ORDER.flatMap((page) =>
    ["eu", "es"].map(
      (lang) => `  <url>
    <loc>${urlOf(lang, page)}</loc>
    <xhtml:link rel="alternate" hreflang="eu" href="${urlOf("eu", page)}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${urlOf("es", page)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${urlOf("eu", page)}"/>
  </url>`,
    ),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}

// ---------------------------------------------------------------------------
mkdirSync("es", { recursive: true });
for (const lang of ["eu", "es"]) {
  for (const page of ORDER) {
    writeFileSync(LANGS[lang].dir + file(page), render(lang, page));
  }
}
writeFileSync("404.html", render404());
writeFileSync("sitemap.xml", sitemap());
console.log(`Built ${ORDER.length * 2} pages (${GALLERIES.length} gallery section(s) on Kluba) + 404.html + sitemap.xml`);
