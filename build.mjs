// Generates the static site in two languages:
//   Basque (default) -> /            e.g. /kluba.html
//   Spanish          -> /es/         e.g. /es/kluba.html
// plus sitemap.xml and 404.html.
//
// Usage: node build.mjs   (no dependencies, Node >= 18)
// Edit content here, run the script, commit the generated HTML.

import { writeFileSync, mkdirSync, readFileSync, existsSync } from "node:fs";

const SITE = "https://xakezarautz.eus/";
const GA_ID = "G-HR67HDLNH2"; // Google Analytics 4 measurement ID; loaded only after cookie consent (js/consent.js)
const BASE_PATH = "/"; // used by 404.html, which the host serves from any path
const V = "20261217f"; // cache-busting suffix for CSS/JS: bump when styles.css or js/ change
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
// Chess piece silhouettes, Staunton style, drawn for this site (inline SVG so they never render as emoji).
const PIECES = {
  "king": "<svg class=\"piece\" viewBox=\"0 0 112 228\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M65.0 40.0C65.0 41.0 65.0 45.0 65.0 46.0C66.8 46.3 72.8 46.5 76.0 48.0C79.2 49.5 83.0 52.2 84.0 55.0C85.0 57.8 82.3 63.3 82.0 65.0C81.0 65.7 77.0 68.3 76.0 69.0C77.8 69.7 85.2 72.3 87.0 73.0C87.0 74.2 87.0 78.8 87.0 80.0C85.3 80.7 78.7 83.3 77.0 84.0C76.7 86.7 74.8 92.3 75.0 100.0C75.2 107.7 76.8 121.7 78.0 130.0C79.2 138.3 79.7 145.8 82.0 150.0C84.3 154.2 90.3 154.2 92.0 155.0C92.0 156.3 92.0 161.7 92.0 163.0C90.5 163.7 84.5 166.3 83.0 167.0C83.8 168.5 85.2 172.2 88.0 176.0C90.8 179.8 97.0 187.0 100.0 190.0C103.0 193.0 105.0 193.3 106.0 194.0C106.0 195.8 106.0 203.2 106.0 205.0C105.3 205.5 102.7 207.5 102.0 208.0C103.3 208.7 108.7 211.3 110.0 212.0C110.0 214.0 110.0 222.0 110.0 224.0C109.7 224.7 108.3 227.3 108.0 228.0C90.7 228.0 21.3 228.0 4.0 228.0C3.7 227.3 2.3 224.7 2.0 224.0C2.0 222.0 2.0 214.0 2.0 212.0C3.3 211.3 8.7 208.7 10.0 208.0C9.3 207.5 6.7 205.5 6.0 205.0C6.0 203.2 6.0 195.8 6.0 194.0C7.0 193.3 9.0 193.0 12.0 190.0C15.0 187.0 21.2 179.8 24.0 176.0C26.8 172.2 28.2 168.5 29.0 167.0C27.5 166.3 21.5 163.7 20.0 163.0C20.0 161.7 20.0 156.3 20.0 155.0C21.7 154.2 27.7 154.2 30.0 150.0C32.3 145.8 32.8 138.3 34.0 130.0C35.2 121.7 36.8 107.7 37.0 100.0C37.2 92.3 35.3 86.7 35.0 84.0C33.3 83.3 26.7 80.7 25.0 80.0C25.0 78.8 25.0 74.2 25.0 73.0C26.8 72.3 34.2 69.7 36.0 69.0C35.0 68.3 31.0 65.7 30.0 65.0C29.7 63.3 27.0 57.8 28.0 55.0C29.0 52.2 32.8 49.5 36.0 48.0C39.2 46.5 45.2 46.3 47.0 46.0C47.0 45.0 47.0 41.0 47.0 40.0C50.0 40.0 62.0 40.0 65.0 40.0Z\"/><path fill-rule=\"evenodd\" d=\"M51 4H61V15H72V26H61V47H51V26H40V15H51Z\"/></svg>",
  "queen": "<svg class=\"piece\" viewBox=\"0 0 112 210\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M60.0 16.0C62.0 16.5 62.7 17.8 64.0 19.0C65.3 20.2 67.3 22.3 68.0 23.0C68.8 22.5 72.2 20.5 73.0 20.0C73.8 21.5 77.2 27.5 78.0 29.0C79.5 27.5 85.5 21.5 87.0 20.0C86.5 22.3 84.5 31.7 84.0 34.0C83.0 35.7 80.0 41.3 78.0 44.0C76.0 46.7 73.0 49.0 72.0 50.0C73.8 50.7 81.2 53.3 83.0 54.0C83.0 55.2 83.0 59.8 83.0 61.0C81.3 61.7 74.7 64.3 73.0 65.0C72.7 67.8 70.8 74.2 71.0 82.0C71.2 89.8 72.7 103.5 74.0 112.0C75.3 120.5 76.3 128.7 79.0 133.0C81.7 137.3 88.2 137.2 90.0 138.0C90.0 139.3 90.0 144.7 90.0 146.0C88.5 146.7 82.5 149.3 81.0 150.0C82.2 151.3 84.8 154.3 88.0 158.0C91.2 161.7 97.0 169.0 100.0 172.0C103.0 175.0 105.0 175.3 106.0 176.0C106.0 177.8 106.0 185.2 106.0 187.0C105.3 187.5 102.7 189.5 102.0 190.0C103.3 190.7 108.7 193.3 110.0 194.0C110.0 196.0 110.0 204.0 110.0 206.0C109.7 206.7 108.3 209.3 108.0 210.0C90.7 210.0 21.3 210.0 4.0 210.0C3.7 209.3 2.3 206.7 2.0 206.0C2.0 204.0 2.0 196.0 2.0 194.0C3.3 193.3 8.7 190.7 10.0 190.0C9.3 189.5 6.7 187.5 6.0 187.0C6.0 185.2 6.0 177.8 6.0 176.0C7.0 175.3 9.0 175.0 12.0 172.0C15.0 169.0 20.8 161.7 24.0 158.0C27.2 154.3 29.8 151.3 31.0 150.0C29.5 149.3 23.5 146.7 22.0 146.0C22.0 144.7 22.0 139.3 22.0 138.0C23.8 137.2 30.3 137.3 33.0 133.0C35.7 128.7 36.7 120.5 38.0 112.0C39.3 103.5 40.8 89.8 41.0 82.0C41.2 74.2 39.3 67.8 39.0 65.0C37.3 64.3 30.7 61.7 29.0 61.0C29.0 59.8 29.0 55.2 29.0 54.0C30.8 53.3 38.2 50.7 40.0 50.0C39.0 49.0 36.0 46.7 34.0 44.0C32.0 41.3 29.0 35.7 28.0 34.0C27.5 31.7 25.5 22.3 25.0 20.0C26.5 21.5 32.5 27.5 34.0 29.0C34.8 27.5 38.2 21.5 39.0 20.0C39.8 20.5 43.2 22.5 44.0 23.0C44.7 22.3 46.7 20.2 48.0 19.0C49.3 17.8 50.0 16.5 52.0 16.0C54.0 15.5 58.0 15.5 60.0 16.0Z\"/><path fill-rule=\"evenodd\" d=\"M56 0a9 9 0 1 1 0 18a9 9 0 1 1 0-18Z\"/></svg>",
  "knight": "<svg class=\"piece\" viewBox=\"0 0 112 222\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M92 158C98 136 98 112 92 92C87 74 86 56 78 42C74 34 69 29 64 26C66 18 66 10 63 2C57 7 52 13 48 19C44 21 40 23 37 25L8 62C4 67 2 71 2 76L2 85C2 88 4 90 7 90L19 90L14 95C19 99 25 101 31 101C41 101 48 97 52 89C52 100 46 108 40 116C30 128 22 140 21 150C21 154 21 156 20 158L20 166L24 170L24 170L12 184L6 188L6 199L10 202L2 206L2 218L4 222L108 222L110 218L110 206L102 202L106 199L106 188L100 184L88 170L88 170L92 166ZM38 40c2.6 0 4.2 1.6 4.2 3.6s-1.6 3.4-4.2 3.4-4.4-1.6-4.4-3.6 1.8-3.4 4.4-3.4ZM8 77a2.4 2.4 0 1 1 0 .1Z\"/></svg>",
  "pawn": "<svg class=\"piece\" viewBox=\"0 0 112 160\" aria-hidden=\"true\" focusable=\"false\"><path fill-rule=\"evenodd\" d=\"M63.0 36.0C65.8 36.5 77.2 38.5 80.0 39.0C80.0 40.3 80.0 45.7 80.0 47.0C78.2 47.7 70.8 50.3 69.0 51.0C69.2 53.2 69.0 58.2 70.0 64.0C71.0 69.8 72.8 79.3 75.0 86.0C77.2 92.7 81.7 101.0 83.0 104.0C83.3 104.7 82.7 105.0 84.8 108.0C86.9 111.0 92.9 119.0 95.6 122.0C98.3 125.0 100.1 125.3 101.0 126.0C101.0 127.8 101.0 135.2 101.0 137.0C100.4 137.5 98.0 139.5 97.4 140.0C98.6 140.7 103.4 143.3 104.6 144.0C104.6 146.0 104.6 154.0 104.6 156.0C104.3 156.7 103.1 159.3 102.8 160.0C87.2 160.0 24.8 160.0 9.2 160.0C8.9 159.3 7.7 156.7 7.4 156.0C7.4 154.0 7.4 146.0 7.4 144.0C8.6 143.3 13.4 140.7 14.6 140.0C14.0 139.5 11.6 137.5 11.0 137.0C11.0 135.2 11.0 127.8 11.0 126.0C11.9 125.3 13.7 125.0 16.4 122.0C19.1 119.0 25.1 111.0 27.2 108.0C29.3 105.0 28.7 104.7 29.0 104.0C30.3 101.0 34.8 92.7 37.0 86.0C39.2 79.3 41.0 69.8 42.0 64.0C43.0 58.2 42.8 53.2 43.0 51.0C41.2 50.3 33.8 47.7 32.0 47.0C32.0 45.7 32.0 40.3 32.0 39.0C34.8 38.5 46.2 36.5 49.0 36.0C51.3 36.0 60.7 36.0 63.0 36.0Z\"/><path fill-rule=\"evenodd\" d=\"M56 2a19 19 0 1 1 0 38a19 19 0 1 1 0-38Z\"/></svg>"
};

const SPONSORS = [{ name: "Zarauzko Udala", url: "https://www.zarautz.eus/", logo: "babesleak/zarauzko-udala.png", w: 450, h: 292 }, { name: "Osanai Cloud", url: "https://osanai.cloud/", logo: "babesleak/osanai-cloud-zuria.png", w: 900, h: 138 }, { name: "Kooperatiba Laguntasuna", logo: "babesleak/laguntasuna.png", w: 600, h: 291 }];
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
      office: "Klubaren egoitza",
      links: "Estekak",
      blog: "2014ko klubaren bloga",
      fed: "Gipuzkoako Xake Federakuntza",
      sponsors: "Babesleak",
      colophon: "Zarauzko Kirol Elkartea · Xake saila",
      legal: [["lege-oharra", "Lege oharra"], ["pribatutasuna", "Pribatutasuna"], ["cookieak", "Cookieak"]],
      prefs: "Cookie hobespenak",
    },
    consent: {
      label: "Cookieak",
      text: "Google Analytics erabili nahi dugu bisitak neurtzeko eta webgunea hobetzeko. Ez dugu publizitaterik egiten. Zuk erabakitzen duzu.",
      policy: "Cookie politika",
      deny: "Ukatu",
      accept: "Onartu",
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
      office: "Sede del club",
      links: "Enlaces",
      blog: "Blog del club de 2014",
      fed: "Federación Guipuzcoana de Ajedrez",
      sponsors: "Patrocinan",
      colophon: "Zarautz Kirol Elkartea · Sección de ajedrez",
      legal: [["lege-oharra", "Aviso legal"], ["pribatutasuna", "Privacidad"], ["cookieak", "Cookies"]],
      prefs: "Preferencias de cookies",
    },
    consent: {
      label: "Cookies",
      text: "Queremos usar Google Analytics para medir las visitas y mejorar la web. No hacemos publicidad. Tú decides.",
      policy: "Política de cookies",
      deny: "Rechazar",
      accept: "Aceptar",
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
  "lege-oharra": (l) => {
    // Aviso legal (LSSI art. 10), privacy (RGPD) and cookies.
    const NIF = "G20164901";
    const REG = {
      eu: "Euskadiko Kirol Erakundeen Erregistroa, CD0000517 zenbakia (1986ko ekainaren 18a)",
      es: "Registro de Entidades Deportivas del País Vasco, número CD0000517 (18 de junio de 1986)",
    }[l];
    const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;
    const c = {
      eu: {
        title: "Lege oharra, pribatutasuna eta cookieak · ZKE Xake Taldea",
        description: "ZKE Xake Taldearen webgunearen lege oharra, pribatutasun politika eta cookie politika.",
        h1: "Lege oharra",
        lead: "Lege oharra, pribatutasun politika eta cookie politika.",
        updated: "Azken eguneraketa: 2026ko abenduaren 17a.",
        sections: [
          ["lege-oharra", "Lege oharra", [
            "Informazio Gizartearen Zerbitzuen eta Merkataritza Elektronikoaren 34/2002 Legea (LSSI) betez, hauek dira webgune honen titularraren datuak:",
            `<ul class="legal-data">
              <li><b>Titularra:</b> Zarauzko Kirol Elkartea (ZKE), xake saila</li>
              <li><b>IFZ:</b> ${NIF}</li>
              <li><b>Helbidea:</b> Kale Nagusia 7, 1., 20800 Zarautz, Gipuzkoa</li>
              <li><b>Emaila:</b> ${mail}</li>
              <li><b>Telefonoa (WhatsApp):</b> 634 41 42 78</li>
              <li><b>Erregistroa:</b> ${REG}</li>
            </ul>`,
            "Webgune honek klubaren jarduerak ezagutarazten ditu: txapelketak, eskola, historia eta babesleak.",
            "Testuak eta diseinua klubarenak dira. Argazki batzuk beste egile batzuenak dira, eta argazki bakoitzaren ondoan adierazten da egilea eta lizentzia (adibidez, Zarautz Guka, CC BY-SA 3.0, edo Zarauzko Udal Artxiboa). Ezin dira erabili egilearen baimenik gabe edo lizentziak uzten duena baino haratago.",
            "Webguneak beste webgune batzuetarako estekak ditu (Instagram, WhatsApp, YouTube, Gipuzkoako Xake Federakuntza…). Ez gara haien edukiaren arduradunak.",
          ]],
          ["pribatutasuna", "Pribatutasun politika", [
            "<b>Arduraduna:</b> Zarauzko Kirol Elkartea, xake saila (goiko datuak). Harremanetarako: " + mail + ".",
            "<b>Zer datu erabiltzen ditugu.</b> Klubaren jardueretako argazkiak eta bideoak, non jendea ager daitekeen, adingabeak barne; eta emailez edo WhatsAppez bidaltzen dizkiguzun datuak (izena, telefonoa, mezua). Webgune honek ez du formulariorik eta ez dizu daturik eskatzen.",
            "<b>Zertarako.</b> Argazkiak klubaren jarduerak ezagutarazteko argitaratzen ditugu. Bidaltzen dizkiguzun datuak zure galderari erantzuteko eta, hala eskatzen baduzu, klasetan edo txapelketetan izena emateko erabiltzen ditugu.",
            "<b>Lege oinarria.</b> Irudietarako, argazkian agertzen direnen baimena, edo adingabeen kasuan gurasoena edo legezko arduradunena. Zure mezuetarako, zuk zeuk harremana hasi izana eta zure eskaera kudeatzea.",
            "<b>Zenbat denbora.</b> Argazkiak klubaren historiaren parte dira eta argitaratuta jarraituko dute, norbaitek kentzeko eskatzen duen arte. Mezuak behar den denboran gordetzen ditugu.",
            "<b>Webgunearen estatistikak.</b> Cookieak onartzen badituzu bakarrik, Google Analytics erabiltzen dugu: zein orri ikusten diren, gutxi gorabeherako kokapena (herrialdea edo hiria), gailua, nabigatzailea eta nondik iritsi zaren. Ez dugu jakiten nor zaren. Lege oinarria zure baimena da, eta edozein unetan kendu dezakezu orri bakoitzaren beheko \"Cookie hobespenak\" estekan. Datuak 14 hilabetez gordetzen dira.",
            "<b>Norekin partekatzen ditugu.</b> Webgunea hosting zerbitzu batean dago (Vercel), eta horrek zerbitzariaren erregistro teknikoak (IP helbidea, adibidez) jaso ditzakete. Estatistikak onartzen badituzu, Google Ireland Limited-ek tratatzen ditu gure izenean. Zerbitzu horiek datuak Europar Batasunetik kanpo (AEB) trata ditzakete, RGPDk eskatzen dituen bermeekin (EB-AEB Datuen Pribatutasun Esparrua eta klausula kontraktual estandarrak).",
            "<b>Zure eskubideak.</b> Zure datuak ikusteko, zuzentzeko, ezabatzeko, aurka egiteko, mugatzeko eta eramateko eskubidea duzu. Argazki batean agertzen bazara eta kentzea nahi baduzu, idatzi " + mail + " helbidera eta kenduko dugu. Ados ez bazaude, Datuak Babesteko Espainiako Agentziari (<a href=\"https://www.aepd.es/\" rel=\"noopener\">aepd.es</a>) erreklamazioa egin diezaiokezu.",
          ]],
          ["cookieak", "Cookie politika", [
            "Cookieak webguneak zure nabigatzailean gordetzen dituen fitxategi txikiak dira. Webgune honek <b>estatistika cookieak</b> bakarrik erabiltzen ditu, eta <b>zuk onartzen badituzu bakarrik</b>. Ukatzen badituzu, webgunea berdin-berdin ibiltzen da.",
            `<table class="legal-table">
              <thead><tr><th scope="col">Izena</th><th scope="col">Nork</th><th scope="col">Zertarako</th><th scope="col">Iraupena</th></tr></thead>
              <tbody>
                <tr><td><code>_ga</code></td><td>Google Analytics</td><td>Bisitariak bereiztea, bisitak zenbatzeko</td><td>2 urte</td></tr>
                <tr><td><code>_ga_${GA_ID.replace(/^G-/, "")}</code></td><td>Google Analytics</td><td>Saioaren egoera gordetzea</td><td>2 urte</td></tr>
              </tbody>
            </table>`,
            "Zure erabakia gogoratzeko, zure nabigatzailean <code>zke-consent</code> izeneko datu bat gordetzen dugu (localStorage), 12 hilabetez. Ez da inora bidaltzen eta beharrezkoa da zure erabakia errespetatzeko.",
            "<b>Zure erabakia aldatzeko</b>, sakatu orri bakoitzaren beheko \"Cookie hobespenak\" esteka. Nabigatzailearen ezarpenetatik ere ezaba ditzakezu cookieak.",
            "Kluba ataleko bideo batzuen irudi txikiak YouTubetik kargatzen dira (cookierik gabe); bideoa ikusteko YouTubera joaten zarenean, YouTuberen politikak aplikatzen dira. Google Analyticsi buruzko informazio gehiago: <a href=\"https://policies.google.com/technologies/partner-sites\" rel=\"noopener\">policies.google.com</a>.",
          ]],
        ],
      },
      es: {
        title: "Aviso legal, privacidad y cookies · ZKE Xake Taldea",
        description: "Aviso legal, política de privacidad y política de cookies de la web de ZKE Xake Taldea.",
        h1: "Aviso legal",
        lead: "Aviso legal, política de privacidad y política de cookies.",
        updated: "Última actualización: 17 de diciembre de 2026.",
        sections: [
          ["lege-oharra", "Aviso legal", [
            "En cumplimiento de la Ley 34/2002 de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI), estos son los datos del titular de esta web:",
            `<ul class="legal-data">
              <li><b>Titular:</b> Zarautz Kirol Elkartea (ZKE), sección de ajedrez</li>
              <li><b>NIF:</b> ${NIF}</li>
              <li><b>Domicilio:</b> Kale Nagusia 7, 1.º, 20800 Zarautz, Gipuzkoa</li>
              <li><b>Email:</b> ${mail}</li>
              <li><b>Teléfono (WhatsApp):</b> 634 41 42 78</li>
              <li><b>Registro:</b> ${REG}</li>
            </ul>`,
            "Esta web da a conocer las actividades del club: torneos, escuela, historia y patrocinadores.",
            "Los textos y el diseño son del club. Algunas fotos son de otros autores, y junto a cada una se indica el autor y la licencia (por ejemplo, Zarautz Guka, CC BY-SA 3.0, o el Archivo Municipal de Zarautz). No pueden usarse sin permiso del autor ni más allá de lo que permite su licencia.",
            "La web enlaza a otras webs (Instagram, WhatsApp, YouTube, Federación Guipuzcoana de Ajedrez…). No somos responsables de su contenido.",
          ]],
          ["pribatutasuna", "Política de privacidad", [
            "<b>Responsable:</b> Zarautz Kirol Elkartea, sección de ajedrez (datos de arriba). Contacto: " + mail + ".",
            "<b>Qué datos tratamos.</b> Fotos y vídeos de las actividades del club en las que pueden aparecer personas, también menores; y los datos que nos envías por email o WhatsApp (nombre, teléfono, mensaje). Esta web no tiene formularios ni te pide datos.",
            "<b>Para qué.</b> Publicamos las fotos para dar a conocer las actividades del club. Usamos los datos que nos envías para responder a tu consulta y, si nos lo pides, para inscribirte en clases o torneos.",
            "<b>Base legal.</b> Para las imágenes, el consentimiento de quienes aparecen o, en el caso de menores, de sus padres, madres o tutores. Para tus mensajes, que tú inicias el contacto y la gestión de tu petición.",
            "<b>Cuánto tiempo.</b> Las fotos forman parte de la historia del club y seguirán publicadas mientras nadie pida retirarlas. Los mensajes los guardamos el tiempo necesario para atenderlos.",
            "<b>Estadísticas de la web.</b> Solo si aceptas las cookies, usamos Google Analytics: qué páginas se ven, ubicación aproximada (país o ciudad), dispositivo, navegador y desde dónde llegas. No sabemos quién eres. La base legal es tu consentimiento, y puedes retirarlo en cualquier momento en el enlace \"Preferencias de cookies\" al pie de cada página. Los datos se conservan 14 meses.",
            "<b>Con quién los compartimos.</b> La web está alojada en un servicio de hosting (Vercel), que puede recibir registros técnicos del servidor (como la dirección IP). Si aceptas las estadísticas, las trata Google Ireland Limited por cuenta nuestra. Estos servicios pueden tratar datos fuera de la Unión Europea (EE. UU.) con las garantías que exige el RGPD (Marco de Privacidad de Datos UE-EE. UU. y cláusulas contractuales tipo).",
            "<b>Tus derechos.</b> Puedes acceder a tus datos, rectificarlos, suprimirlos, oponerte a su tratamiento, limitarlo y pedir su portabilidad. Si apareces en una foto y quieres que la retiremos, escribe a " + mail + " y la quitaremos. Si no estás de acuerdo con cómo lo gestionamos, puedes reclamar ante la Agencia Española de Protección de Datos (<a href=\"https://www.aepd.es/\" rel=\"noopener\">aepd.es</a>).",
          ]],
          ["cookieak", "Política de cookies", [
            "Las cookies son pequeños archivos que una web guarda en tu navegador. Esta web solo usa <b>cookies de estadística</b>, y <b>solo si las aceptas</b>. Si las rechazas, la web funciona exactamente igual.",
            `<table class="legal-table">
              <thead><tr><th scope="col">Nombre</th><th scope="col">De quién</th><th scope="col">Para qué</th><th scope="col">Duración</th></tr></thead>
              <tbody>
                <tr><td><code>_ga</code></td><td>Google Analytics</td><td>Distinguir visitantes para contar las visitas</td><td>2 años</td></tr>
                <tr><td><code>_ga_${GA_ID.replace(/^G-/, "")}</code></td><td>Google Analytics</td><td>Guardar el estado de la sesión</td><td>2 años</td></tr>
              </tbody>
            </table>`,
            "Para recordar tu elección guardamos en tu navegador un dato llamado <code>zke-consent</code> (localStorage) durante 12 meses. No se envía a ningún sitio y es necesario para respetar tu decisión.",
            "<b>Para cambiar tu decisión</b>, pulsa el enlace \"Preferencias de cookies\" al pie de cada página. También puedes borrar las cookies desde los ajustes de tu navegador.",
            "Las miniaturas de algunos vídeos de la sección Club se cargan desde YouTube (sin cookies); cuando vas a YouTube a ver el vídeo, se aplican las políticas de YouTube. Más información sobre Google Analytics: <a href=\"https://policies.google.com/technologies/partner-sites\" rel=\"noopener\">policies.google.com</a>.",
          ]],
        ],
      },
    }[l];
    return {
      title: c.title,
      description: c.description,
      body: `  <section class="page-head">
    <div class="wrap">
      <h1 class="page-title">${c.h1}</h1>
    </div>
  </section>

  <section class="page-body legal">
    <div class="wrap">
      <nav class="legal-toc" aria-label="${c.lead}">${c.sections.map(([id, h]) => `<a href="#${id}">${h}</a>`).join("")}</nav>
${c.sections.map(([id, h, ps]) => `      <div id="${id}" class="legal-sec">
        <h2>${h}</h2>
${ps.map((x) => (x.trim().startsWith("<ul") ? `        ${x}` : `        <p>${x}</p>`)).join("\n")}
      </div>`).join("\n")}
      <p class="legal-updated">${c.updated}</p>
    </div>
  </section>`,
    };
  },

  index: (l, a) => {
    const c = {
      eu: {
        title: "ZKE Xake Taldea · Zarautz",
        description: "Zarauzko Kirol Elkartearen xake saila, 1945etik. Klasea asteartero.",
        credit: "2026ko ekainaren 20ko txapelketa, airetik",
        kicker: "Zarauzko Kirol Elkartearen xake saila",
        h1: "Xakean jokatzen dugu Zarautzen.",
        h1sub: "1945etik hona.",
        lead: "Zarauzko Kirol Elkartearen xake saila gara. Gipuzkoako ligan lehiatzen dugu, txapelketak antolatzen ditugu eta ikasi nahi duen edonori irakasten diogu jokatzen. Bisitatu gaitzazu eta hasieratik irakatsiko dizugu jokatzen. Jokalari guztiak dira ongi etorriak gure eskolan.",
        cta1: "Etorri jokatzera",
        cta2: "Eskola",
        crestAlt: "Zarauzko Kirol Elkartearen armarria",
        nextH: "Hurrengoa",
        nextTag: "Hilabeteko lehen igandea",
        nextText: "Lehen edizioa: igandea, otsailak 21, 17:00. Lekua: Arkaitz Mendi elkarte gastronomikoa. Chess960, 5+3 erritmoan. Hileroko txapelketa, ezusteko sariekin.",
        nextMore: "Informazio gehiago",
        nextAll: "Txapelketak",
        countdown: "Hurrengo edizioa: {d}. {n} egun falta dira.|Hurrengo edizioa: {d}. Gaur da!|Hurrengo edizioa: {d}. Bihar da!",
        whenH: "Noiz eta non",
        photoAlt: "Bi jokalari posizioa aztertzen 2026ko ekaineko txapelketan",
        dt: ["Lekua", "Klasea", "Liga", "Kuota"],
        place: `<a href="${MAP}" rel="noopener">Kale Nagusia 7, 1.</a>`,
        klass: `Asteartea, 18:00–20:00. <a href="eskola.html">Eskola</a>`,
        league: `Bi talde 2027ko Gipuzkoako Ligan: ZKE Zarautz A Lehen mailan eta B Bigarren mailan. Etxeko partidak lokal berean jokatzen dira.`,
        fee: "5 € hilean",
        note: "Lehen aldiz etortzeko ez duzu abisatu beharrik: etorri gogoz eta aurkari bat bilatuko dizugu.",
        ambience: "Txapelketaren giroa",
        schoolH: "Eskola",
        school: [["Xake klaseak", "Asteartero · 18:00–20:00"]],
        schoolMore: "Kartela ikusi",
        mosaicH: "Klubaren bizitza",
        mosaicMore: "Argazki guztiak",
        mosaic: [["fotos/2026/haurrak-2026-01", "2026"], ["fotos/2017-xake-festa/xake-festa-2017-02", "2017"], ["fotos/1981/artxiboa-011266", "1981"], ["fotos/2018/zke-2018-09", "2018"]],
        manifesto: "Zerotik irakatsiko dizugu.",
        manifestoSub: "Etorri asteartean, 18:00etatik 20:00etara, Kale Nagusia 7an. Ondo pasatzea da helburua.",
        wa: "Idatzi WhatsAppez",
      },
      es: {
        title: "ZKE Xake Taldea · Ajedrez en Zarautz",
        description: "Sección de ajedrez de Zarautz Kirol Elkartea desde 1945. Clase los martes.",
        credit: "Torneo del 20 de junio de 2026, desde el aire",
        kicker: "Sección de ajedrez de Zarautz Kirol Elkartea",
        h1: "Jugamos al ajedrez en Zarautz.",
        h1sub: "Desde 1945.",
        lead: "Somos la sección de ajedrez de Zarautz Kirol Elkartea. Competimos en la liga guipuzcoana, organizamos torneos y enseñamos a jugar a quien quiera aprender. Visítanos y te enseñamos a jugar desde el inicio. Todos los jugadores son bienvenidos en nuestra escuela.",
        cta1: "Ven a jugar",
        cta2: "Escuela",
        crestAlt: "Escudo de Zarautz Kirol Elkartea",
        nextH: "Próxima cita",
        nextTag: "Primer domingo de cada mes",
        nextText: "Primera edición: domingo 21 de febrero, 17:00. Lugar: sociedad gastronómica Arkaitz Mendi. Chess960, ritmo 5+3. Torneo mensual con premios sorpresa.",
        nextMore: "Más información",
        nextAll: "Torneos",
        countdown: "Próxima edición: {d}. Faltan {n} días.|Próxima edición: {d}. ¡Es hoy!|Próxima edición: {d}. ¡Es mañana!",
        whenH: "Cuándo y dónde",
        photoAlt: "Dos jugadoras analizan la posición en el torneo de junio de 2026",
        dt: ["Lugar", "Clase", "Liga", "Cuota"],
        place: `<a href="${MAP}" rel="noopener">Kale Nagusia 7, 1.</a>`,
        klass: `Martes, 18:00–20:00. <a href="eskola.html">Escuela</a>`,
        league: `Dos equipos en la Liga Guipuzcoana 2027: ZKE Zarautz A en Primera y B en Segunda. Las partidas en casa se juegan en el mismo local.`,
        fee: "5 € al mes",
        note: "La primera vez no hace falta avisar: pásate, trae ganas y te buscamos rival.",
        ambience: "El ambiente del torneo",
        schoolH: "Escuela",
        school: [["Clases de ajedrez", "Todos los martes · 18:00–20:00"]],
        schoolMore: "Ver el cartel",
        mosaicH: "La vida del club",
        mosaicMore: "Todas las fotos",
        mosaic: [["fotos/2026/haurrak-2026-01", "2026"], ["fotos/2017-xake-festa/xake-festa-2017-02", "2017"], ["fotos/1981/artxiboa-011266", "1981"], ["fotos/2018/zke-2018-09", "2018"]],
        manifesto: "Te enseñamos desde cero.",
        manifestoSub: "Ven un martes, de 18:00 a 20:00, a Kale Nagusia 7. El objetivo es pasarlo bien.",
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
          <p class="countdown" data-countdown="2027-02-21" data-fmt="${c.countdown}" hidden></p>
        </div>
        <i>${c.nextMore}</i>
      </a>
    </div>
  </section>

  <section id="eskola-teaser">
    <div class="wrap">
      <div class="row-head"><h2>${c.schoolH}</h2><a class="more" href="eskola.html">${c.schoolMore}</a></div>
      <ul class="school-cards">
${c.school.map(([n, when]) => `        <li><b>${n}</b><span>${when}</span></li>`).join("\n")}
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
${c.mosaic.map(([f, y], i) => `        <a href="kluba.html#zke-${y}" class="m${i + 1}"><img src="${a}${f}${i === 0 ? "" : "-sm"}.jpg"${i === 0 ? ` srcset="${a}${f}-sm.jpg 800w, ${a}${f}.jpg 1600w" sizes="(min-width: 900px) 50vw, 100vw"` : ""} alt="" loading="lazy" decoding="async"><span>${y}</span></a>`).join("\n")}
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
        posterAlt: "Tautalak Series lehen edizioaren kartela, Urola Kostakoentzat bakarrik, Chess960, 5+3 erritmoan: igandea, otsailak 21, 17:00. Lekua: Arkaitz Mendi elkarte gastronomikoa. Izen-ematea WhatsAppez 634 414 278 zenbakira, 5 €. Sari sorpresak. xakezarautz.eus",
        posterLink: "Kartela deskargatu (PDF, A3)",
        aboutH: "Zer da Tautalak Series?",
        about: [
          "Zarautzen jokatzen den txapelketa sorta bat da, eta Urola Kostako edonor apunta daiteke, edozein mailatakoa.",
          "Txapelketa bakoitza ezberdina izango da. Egun batean alfilik gabe jokatuko dugu, beste batean piezak ausaz jarrita… Ez da beti xake klasikoa izango, beti berak irabaz ez dezaten.",
          "Lehen hiru sailkatuek saria izango dute, baina ausazko sari asko ere banatuko ditugu.",
          "Ez da larunbat goizeko bost orduko txapelketa tipikoa: giro lasaia, eta jokatu bitartean zerbait edan dezakezu. Helburua ondo pasatzea da.",
        ],
      },
      es: {
        title: "Torneos · ZKE Xake Taldea",
        description: "Tautalak Series: torneo mensual de ajedrez en Zarautz, el primer domingo de cada mes.",
        h1: "Torneos",
        posterAlt: "Cartel de la primera edición de Tautalak Series, solo para gente de Urola Kosta, Chess960, ritmo 5+3: domingo 21 de febrero, 17:00. Lugar: sociedad gastronómica Arkaitz Mendi. Inscripción por WhatsApp al 634 414 278, 5 €. Premios sorpresa. xakezarautz.eus",
        posterLink: "Descargar el cartel (PDF, A3)",
        aboutH: "¿Qué es Tautalak Series?",
        about: [
          "Una serie de torneos en Zarautz abierta a cualquier persona de Urola Kosta, de cualquier nivel.",
          "Cada torneo será distinto. Un día jugaremos sin alfiles, otro con las piezas colocadas al azar… No todo será ajedrez clásico, para que no ganen siempre los mismos.",
          "Habrá premios para los tres primeros, pero también muchos premios al azar.",
          "Nada del típico torneo de cinco horas un sábado por la mañana: ambiente relajado, y puedes tomarte algo mientras juegas. El objetivo es pasarlo bien.",
        ],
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
          startDate: "2027-02-21T17:00:00+01:00",
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: { "@type": "Place", name: "Arkaitz Mendi elkarte gastronomikoa", address: { "@type": "PostalAddress", addressLocality: "Zarautz", addressRegion: "Gipuzkoa", addressCountry: "ES" } },
          offers: { "@type": "Offer", price: "5", priceCurrency: "EUR" },
          organizer: { "@type": "SportsOrganization", name: "ZKE Xake Taldea", url: SITE },
          image: SITE + "kartelak/tautalak-series-1.jpg?v=15",
        })}</script>
      <figure class="poster" id="tautalak-series">
        <a href="${a}kartelak/tautalak-series-1.pdf?v=15"><img src="${a}kartelak/tautalak-series-1.jpg?v=15" srcset="${a}kartelak/tautalak-series-1-sm.jpg?v=15 800w, ${a}kartelak/tautalak-series-1.jpg?v=15 1600w" sizes="(min-width: 940px) 860px, 100vw" width="1600" height="2263" alt="${c.posterAlt}" fetchpriority="high" decoding="async"></a>
        <figcaption><a class="dl" href="${a}kartelak/tautalak-series-1.pdf?v=15" download>${c.posterLink}</a></figcaption>
      </figure>
      <div class="series-about">
        <h2>${c.aboutH}</h2>
${c.about.map((t) => `        <p>${t}</p>`).join("\n")}
      </div>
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
        description: "La sección de ajedrez de Zarautz Kirol Elkartea: el club y su historia.",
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
        posterAlt: "Xake klaseen kartela, belaunaldi ezberdinetako jokalariak plazan xakean jokatzen agertzen diren argazkiarekin: ZKE Xake Taldea, Zarautz. Asteartero, 18:00–20:00, 2027ko urtarrilaren 12tik aurrera. Non: Kale Nagusia 7, 1., Zarautz. Informazio gehiago: 634 414 278, xakezarautz@gmail.com, xakezarautz.eus.",
        posterLink: "Kartela deskargatu (PDF, A4)",
      },
      es: {
        title: "Escuela · ZKE Xake Taldea",
        description: "Clases de ajedrez de Zarautz Kirol Elkartea: los martes de 18:00 a 20:00, en Kale Nagusia 7.",
        h1: "Escuela",
        posterAlt: "Cartel de las clases de ajedrez, con una foto de jugadores de distintas generaciones jugando en la plaza: ZKE Xake Taldea, Zarautz. Los martes, de 18:00 a 20:00, a partir del 12 de enero de 2027. Dónde: Kale Nagusia 7, 1.º, Zarautz. Más información: 634 414 278, xakezarautz@gmail.com, xakezarautz.eus.",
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
        <a href="${a}kartelak/eskola-klaseak.pdf?v=4"><img src="${a}kartelak/eskola-klaseak.jpg?v=4" srcset="${a}kartelak/eskola-klaseak-sm.jpg?v=4 800w, ${a}kartelak/eskola-klaseak.jpg?v=4 1588w" sizes="(min-width: 940px) 860px, 100vw" width="1588" height="2246" alt="${c.posterAlt}" fetchpriority="high" decoding="async"></a>
        <figcaption><a class="dl" href="${a}kartelak/eskola-klaseak.pdf?v=4" download>${c.posterLink}</a></figcaption>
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
        season: "denboraldiko",
        shirtAlt: "Klubaren kamiseta beltza, lauki zuriekin eta ZKEren armarriarekin, aurretik eta atzetik ikusita; atzean Zarautz K.E. dio.",
        shirtCap: "Klubaren kamiseta",
        tiers: [
          { name: "Errege maila", piece: "king", price: "1.000 €", main: true, items: [
            { hi: 1, t: "Zarauzko taldeak zure enpresaren izena hartuko du" },
            { hi: 2, t: "Publizitatea sare sozialetan, bideo eta argazkietan" },
            { hi: 2, t: "Zure enpresaren logoa klubaren merchandisingean" },
            { hi: 3, t: "Zure logoa webgune honetan" },
            { hi: 3, t: "Zure logoa Tautalak Series kartelean" },
            "Antolatzen ditugun txapelketa guztietan zure enpresa aipatuko dugu",
          ], note: "Plaza bakarra" },
          { name: "Erregina maila", piece: "queen", price: "600 €", items: [
            { hi: 2, t: "Publizitatea sare sozialetan, bideo eta argazkietan" },
            { hi: 2, t: "Zure enpresaren logoa klubaren merchandisingean" },
            { hi: 3, t: "Zure logoa webgune honetan" },
            { hi: 3, t: "Zure logoa Tautalak Series kartelean" },
            "Antolatzen ditugun txapelketa guztietan zure enpresa aipatuko dugu",
          ], note: "Gehienez hiru plaza" },
          { name: "Zaldi maila", piece: "knight", price: "250 €", items: [
            { hi: 3, t: "Zure logoa webgune honetan" },
            { hi: 3, t: "Zure logoa Tautalak Series kartelean" },
            "Antolatzen ditugun txapelketa guztietan zure enpresa aipatuko dugu",
          ], note: "Plaza kopuru mugagabea" },
          { name: "Peoi maila", piece: "pawn", price: "Opariak", per: "diruaren ordez", items: [
            { hi: 3, t: "Zure logoa Tautalak Series kartelean" },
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
        thanks: "Eskerrik asko gurekin zaudetenoi.",
        slot: "Babeslea",
        headLead: "Zure enpresaren laguntzak txapelketak, materiala eta haurren klaseak egiten ditu posible Zarautzen.",
        stats: [["1945", "xake saila sortu zen urtea"], ["12", "txapelketa herrian urtero"], ["1000+", "bistaratze hilabetero sare sozialetan"], ["50+", "ikasle klaseetan urtero"]],
        whyImgs: [["fotos/1975/gipuzkoa-1975", "Gipuzkoako txapelketako irabazleak, 1975"], ["fotos/2026/zke-2026-3170", "Haur bat partida batean"], ["fotos/2026/zke-2026-3216", "Partidak 2026ko txapelketan"], ["media/plaza-dron", "Zarauzko plaza airetik, txapelketa egunean"]],
      },
      es: {
        title: "Patrocinadores · ZKE Xake Taldea",
        description: "Patrocina el ajedrez en Zarautz: niveles de patrocinio, torneos, escuela y Xake Festa.",
        h1: "Patrocinadores",
        h2: "Un nivel para cada tamaño de empresa",
        season: "por temporada",
        shirtAlt: "Camiseta negra del club, con rombos blancos y el escudo del ZKE, vista de frente y de espaldas; detrás pone Zarautz K.E.",
        shirtCap: "La camiseta del club",
        tiers: [
          { name: "Nivel Rey", piece: "king", price: "1.000 €", main: true, items: [
            { hi: 1, t: "El equipo de Zarautz pasará a llevar el nombre de tu empresa" },
            { hi: 2, t: "Publicidad en redes sociales, en vídeos y fotos" },
            { hi: 2, t: "El logo de tu empresa en el merchandising del club" },
            { hi: 3, t: "Tu logo en esta web" },
            { hi: 3, t: "Tu logo en el cartel de Tautalak Series" },
            "Mencionaremos tu empresa en todos los torneos que organicemos",
          ], note: "Plaza única" },
          { name: "Nivel Dama", piece: "queen", price: "600 €", items: [
            { hi: 2, t: "Publicidad en redes sociales, en vídeos y fotos" },
            { hi: 2, t: "El logo de tu empresa en el merchandising del club" },
            { hi: 3, t: "Tu logo en esta web" },
            { hi: 3, t: "Tu logo en el cartel de Tautalak Series" },
            "Mencionaremos tu empresa en todos los torneos que organicemos",
          ], note: "Máximo tres plazas" },
          { name: "Nivel Caballo", piece: "knight", price: "250 €", items: [
            { hi: 3, t: "Tu logo en esta web" },
            { hi: 3, t: "Tu logo en el cartel de Tautalak Series" },
            "Mencionaremos tu empresa en todos los torneos que organicemos",
          ], note: "Sin límite de plazas" },
          { name: "Nivel Peón", piece: "pawn", price: "Regalos", per: "en lugar de dinero", items: [
            { hi: 3, t: "Tu logo en el cartel de Tautalak Series" },
            "Tus productos o regalos, como premio en nuestros sorteos y torneos",
            "Al entregar el premio, diremos que lo regala tu empresa",
          ], note: "Para tiendas, bares y cualquier empresa" },
        ],
        cta: "Escríbenos por WhatsApp",
        ctaNote: `O escribe a <a href="mailto:${EMAIL}">${EMAIL}</a>. Cada patrocinio se cierra con un convenio y podemos adaptarlo a tu empresa.`,
        whyH: "Por qué patrocinar",
        why: [
          ["En Zarautz desde 1945", "La sección de ajedrez de Zarautz Kirol Elkartea nació en 1945. Más de 500 jugadores federados han pasado por este club."],
          ["Trabajo con niños y niñas", "En los torneos y en las clases, la mayoría son chavales."],
          ["Un torneo cada mes", "El torneo Tautalak Series se juega el primer domingo de cada mes: los patrocinadores aparecen cada mes en carteles y premios."],
          ["Visibles en la plaza", "Cada año organizamos un torneo multitudinario en la plaza del pueblo."],
        ],
        listH: "Nuestros patrocinadores",
        franchise: "Franquicia:",
        thanks: "Gracias a quienes estáis con nosotros.",
        slot: "Patrocinador",
        headLead: "La ayuda de tu empresa hace posibles los torneos, el material y las clases para niños y niñas en Zarautz.",
        stats: [["1945", "año en que nació la sección"], ["12", "torneos en el pueblo cada año"], ["1000+", "visualizaciones al mes en redes sociales"], ["50+", "alumnos y alumnas en clase cada año"]],
        whyImgs: [["fotos/1975/gipuzkoa-1975", "Ganadores del campeonato de Gipuzkoa, 1975"], ["fotos/2026/zke-2026-3170", "Un niño durante una partida"], ["fotos/2026/zke-2026-3216", "Partidas en el torneo de 2026"], ["media/plaza-dron", "La plaza de Zarautz desde el aire, el día del torneo"]],
      },
    }[l];
    const tier = (t) => `        <article class="tier${t.main ? " main" : ""}">${t.main ? `
          <img class="tier-crest" src="${a}media/zke-armarria.png" alt="" width="281" height="349">` : ""}
          <h3>${PIECES[t.piece] ?? ""}${t.name}</h3>
          <p class="tier-price"><b>${t.price}</b><span>${t.per ?? c.season}</span></p>
          <ul>
${t.items.map((i) => typeof i === "string" ? `            <li>${i}</li>` : `            <li class="hi${i.hi}">${i.t}</li>`).join("\n")}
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
      <div class="tiers-head">
        <div>
          <h2>${c.h2}</h2>
        </div>
        <figure class="shirt">
          <img src="${a}media/kamiseta.jpg" width="561" height="240" alt="${c.shirtAlt}" loading="lazy" decoding="async">
          <figcaption>${c.shirtCap}</figcaption>
        </figure>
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
        map: "Mapan ikusi",
        klass: "Asteartea, 18:00–20:00 · Kale Nagusia 7, 1.",
        note: "WhatsApp zenbakia eta emaila xake sailarenak dira.",
      },
      es: {
        title: "Contacto · ZKE Xake Taldea",
        headLead: "Escríbenos por WhatsApp, email o Instagram. O pásate un martes, sin más.",
        description: "Contacto de la sección de ajedrez de Zarautz Kirol Elkartea.",
        h1: "Contacto",
        dt: ["Email", "WhatsApp", "Club", "Clases", "Redes"],
        map: "Ver en el mapa",
        klass: "Martes, 18:00–20:00 · Kale Nagusia 7, 1.",
        note: "El WhatsApp y el correo son los de la sección de ajedrez.",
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
          <li><a href="https://wa.me/34634414278" rel="noopener"><small>${c.dt[1]}</small><b>${PHONE.text}</b></a></li>
          <li><a href="mailto:${EMAIL}"><small>${c.dt[0]}</small><b>${EMAIL}</b></a></li>
          <li><a href="${INSTAGRAM.href}" rel="noopener"><small>Instagram</small><b>${INSTAGRAM.text}</b></a></li>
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
const GALLERIES = ["data/zke-2026.json", "data/zke-2025.json", "data/zke-2024.json", "data/zke-2023.json", "data/zke-2022.json", "data/zke-2021.json", "data/xake-festa-2019.json", "data/zke-2018.json", "data/xake-festa-2017.json", "data/zke-2017.json", "data/zke-2016.json", "data/zke-2015.json", "data/sari-banaketa-2013.json", "data/liga-2013.json", "data/zke-1990.json", "data/zke-1981.json", "data/zke-1975.json", "data/zke-1973.json"] // order = order on the page (newest first)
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
// Pages built and listed in the sitemap but not in the main menu.
const EXTRA = ["lege-oharra"];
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
    logo: SITE + "favicon.png",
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
    <a class="brand" href="index.html"><img class="mark" src="${a}media/zke-armarria-md.png" width="193" height="240" alt="">ZKE Xake Taldea <small>Zarautz</small></a>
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

// Cookie banner (hidden until js/consent.js decides). Not modal: the page stays usable.
function consentBox(lang, a = "") {
  const c = T[lang].consent;
  return `
<section id="consent" class="consent" aria-label="${c.label}" hidden>
  <p>${c.text} <a href="${a}${lang === "es" ? "es/" : ""}lege-oharra.html#cookieak">${c.policy}</a></p>
  <div class="consent-actions">
    <button type="button" class="btn accept" data-choice="granted">${c.accept}</button>
    <button type="button" class="btn" data-choice="denied">${c.deny}</button>
  </div>
</section>`;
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
    <p class="colophon">${f.colophon}<span class="foot-legal">${f.legal.map(([id, label]) => `<a href="${a}${lang === "es" ? "es/" : ""}lege-oharra.html#${id}">${label}</a>`).join("")}${GA_ID ? `<button type="button" class="link-btn" data-consent-open>${f.prefs}</button>` : ""}</span></p>
  </div>
</footer>${GA_ID ? consentBox(lang, a) : ""}`;
}

function head({ lang, title, description, canonical, alternates, a, scripts = [], ld = false, noindex = false, ogImage = "media/plaza-dron.jpg" }) {
  const alt = alternates
    .map(([hl, href]) => `<link rel="alternate" hreflang="${hl}" href="${href}">`)
    .join("\n");
  return `<!doctype html>
<html lang="${LANGS[lang].htmlLang}"${GA_ID ? ` data-ga="${GA_ID}"` : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="icon" href="${a}favicon.ico" sizes="48x48">
<link rel="icon" href="${a}favicon.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="${a}apple-touch-icon.png">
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
${["js/site.js", ...(GA_ID ? ["js/consent.js"] : []), ...scripts].map((s) => `<script src="${a}${s}?v=${V}" defer></script>\n`).join("")}${ld ? jsonLd(lang) : ""}</head>`;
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
${page === "babesleak" || page === "index" || EXTRA.includes(page) ? "" : ctaBand(lang)}</main>

${footer(lang, a)}
</body>
</html>
`;
}

// 404: one bilingual page at the root; the host (Vercel) serves it for any path,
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
  const urls = [...ORDER, ...EXTRA].flatMap((page) =>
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
// Point links at folders, not index.html, so "/" and "/index.html" count as one page (vercel.json also 301s the latter)
const cleanIndex = (html) => html.replace(/href="((?:\.\.\/|\/)?(?:es\/)?)index\.html(#[^"]*)?"/g, (_, dir, hash = "") => `href="${dir || "./"}${hash}"`);

for (const lang of ["eu", "es"]) {
  for (const page of [...ORDER, ...EXTRA]) {
    writeFileSync(LANGS[lang].dir + file(page), cleanIndex(render(lang, page)));
  }
}
writeFileSync("404.html", cleanIndex(render404()));
writeFileSync("sitemap.xml", sitemap());
console.log(`Built ${(ORDER.length + EXTRA.length) * 2} pages (${GALLERIES.length} gallery section(s) on Kluba) + 404.html + sitemap.xml`);
