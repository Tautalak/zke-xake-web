// Lege oharra (LSSI 34/2002, 10. art.), pribatutasun politika (RGPD) eta cookie politika, orri bakarrean.
// Menuan ez dago; oineko hiru estekek eta cookie oharrak hona ekartzen dute.
//
// KONTUZ: testu honek webguneak egiten duena esan behar du. Zerbait berria gehitzen bada
// (txertatutako bideoak, mapak, formularioak, beste analitika bat…), testua eta data aldi berean eguneratu.

import { hautatu } from "../datuak/hizkuntzak.mjs";
import { GA_ID, TITULARRA, IFZ, ERREGISTROA, HELBIDEA, EMAILA, TELEFONOA } from "../datuak/kluba.mjs";

const posta = `<a href="mailto:${EMAILA}">${EMAILA}</a>`;
const gaCookie = `_ga_${GA_ID.replace(/^G-/, "")}`;

const T = {
  title: { eu: "Lege oharra, pribatutasuna eta cookieak · ZKE Xake Taldea", es: "Aviso legal, privacidad y cookies · ZKE Xake Taldea" },
  description: {
    eu: "ZKE Xake Taldearen webgunearen lege oharra, pribatutasun politika eta cookie politika.",
    es: "Aviso legal, política de privacidad y política de cookies de la web de ZKE Xake Taldea.",
  },
  h1: { eu: "Lege oharra", es: "Aviso legal" },
  aurkibidea: { eu: "Orri honen atalak", es: "Secciones de esta página" },
  eguneratua: { eu: "Azken eguneraketa: 2026ko abenduaren 30a.", es: "Última actualización: 30 de diciembre de 2026." },

  atalak: [
    {
      id: "lege-oharra",
      h: { eu: "Lege oharra", es: "Aviso legal" },
      p: [
        {
          eu: "Informazio Gizartearen Zerbitzuen eta Merkataritza Elektronikoaren 34/2002 Legea (LSSI) betez, hauek dira webgune honen titularraren datuak:",
          es: "En cumplimiento de la Ley 34/2002 de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI), estos son los datos del titular de esta web:",
        },
        {
          eu: `<ul class="legal-data">
          <li><b>Titularra:</b> ${TITULARRA.eu}</li>
          <li><b>IFZ:</b> ${IFZ}</li>
          <li><b>Helbidea:</b> ${HELBIDEA.kalea.eu}, ${HELBIDEA.pk} ${HELBIDEA.herria}, ${HELBIDEA.probintzia}</li>
          <li><b>Emaila:</b> ${posta}</li>
          <li><b>Telefonoa (WhatsApp):</b> ${TELEFONOA.testua}</li>
          <li><b>Erregistroa:</b> ${ERREGISTROA.eu}</li>
        </ul>`,
          es: `<ul class="legal-data">
          <li><b>Titular:</b> ${TITULARRA.es}</li>
          <li><b>NIF:</b> ${IFZ}</li>
          <li><b>Domicilio:</b> ${HELBIDEA.kalea.es}, ${HELBIDEA.pk} ${HELBIDEA.herria}, ${HELBIDEA.probintzia}</li>
          <li><b>Email:</b> ${posta}</li>
          <li><b>Teléfono (WhatsApp):</b> ${TELEFONOA.testua}</li>
          <li><b>Registro:</b> ${ERREGISTROA.es}</li>
        </ul>`,
        },
        {
          eu: "Webgune honek klubaren jarduerak ezagutarazten ditu: txapelketak, eskola, historia eta babesleak.",
          es: "Esta web da a conocer las actividades del club: torneos, escuela, historia y patrocinadores.",
        },
        {
          eu: "Testuak eta diseinua klubarenak dira. Argazki batzuk beste egile batzuenak dira, eta argazki bakoitzaren ondoan adierazten da egilea eta iturria (adibidez, Zarauzko Artxiboa). Ezin dira erabili egilearen baimenik gabe edo lizentziak uzten duena baino haratago.",
          es: "Los textos y el diseño son del club. Algunas fotos son de otros autores, y junto a cada una se indica el autor y la fuente (por ejemplo, el Archivo de Zarautz). No pueden usarse sin permiso del autor ni más allá de lo que permite su licencia.",
        },
        {
          eu: "Webguneak beste webgune batzuetarako estekak ditu (Instagram, WhatsApp, Gipuzkoako Xake Federakuntza…). Ez gara haien edukiaren arduradunak.",
          es: "La web enlaza a otras webs (Instagram, WhatsApp, Federación Guipuzcoana de Ajedrez…). No somos responsables de su contenido.",
        },
      ],
    },
    {
      id: "pribatutasuna",
      h: { eu: "Pribatutasun politika", es: "Política de privacidad" },
      p: [
        {
          eu: `<b>Arduraduna:</b> Zarauzko Kirol Elkartea, xake saila (goiko datuak). Harremanetarako: ${posta}.`,
          es: `<b>Responsable:</b> Zarautz Kirol Elkartea, sección de ajedrez (datos de arriba). Contacto: ${posta}.`,
        },
        {
          eu: "<b>Zer datu erabiltzen ditugu.</b> Klubaren jardueretako argazkiak eta bideoak, non jendea ager daitekeen, adingabeak barne; eta emailez edo WhatsAppez bidaltzen dizkiguzun datuak (izena, telefonoa, mezua). Webgune honek ez du formulariorik eta ez dizu daturik eskatzen.",
          es: "<b>Qué datos tratamos.</b> Fotos y vídeos de las actividades del club en las que pueden aparecer personas, también menores; y los datos que nos envías por email o WhatsApp (nombre, teléfono, mensaje). Esta web no tiene formularios ni te pide datos.",
        },
        {
          eu: "<b>Zertarako.</b> Argazkiak klubaren jarduerak ezagutarazteko argitaratzen ditugu. Bidaltzen dizkiguzun datuak zure galderari erantzuteko eta, hala eskatzen baduzu, klasetan edo txapelketetan izena emateko erabiltzen ditugu.",
          es: "<b>Para qué.</b> Publicamos las fotos para dar a conocer las actividades del club. Usamos los datos que nos envías para responder a tu consulta y, si nos lo pides, para inscribirte en clases o torneos.",
        },
        {
          eu: "<b>Lege oinarria.</b> Irudietarako, argazkian agertzen direnen baimena, edo adingabeen kasuan gurasoena edo legezko arduradunena. Zure mezuetarako, zuk zeuk harremana hasi izana eta zure eskaera kudeatzea.",
          es: "<b>Base legal.</b> Para las imágenes, el consentimiento de quienes aparecen o, en el caso de menores, de sus padres, madres o tutores. Para tus mensajes, que tú inicias el contacto y la gestión de tu petición.",
        },
        {
          eu: "<b>Zenbat denbora.</b> Argazkiak klubaren historiaren parte dira eta argitaratuta jarraituko dute, norbaitek kentzeko eskatzen duen arte. Mezuak behar den denboran gordetzen ditugu.",
          es: "<b>Cuánto tiempo.</b> Las fotos forman parte de la historia del club y seguirán publicadas mientras nadie pida retirarlas. Los mensajes los guardamos el tiempo necesario para atenderlos.",
        },
        {
          eu: "<b>Webgunearen estatistikak.</b> Cookieak onartzen badituzu bakarrik, Google Analytics erabiltzen dugu: zein orri ikusten diren, gutxi gorabeherako kokapena (herrialdea edo hiria), gailua, nabigatzailea eta nondik iritsi zaren. Ez dugu jakiten nor zaren. Lege oinarria zure baimena da, eta edozein unetan kendu dezakezu orri bakoitzaren beheko \"Cookie hobespenak\" estekan. Datuak 14 hilabetez gordetzen dira.",
          es: "<b>Estadísticas de la web.</b> Solo si aceptas las cookies, usamos Google Analytics: qué páginas se ven, ubicación aproximada (país o ciudad), dispositivo, navegador y desde dónde llegas. No sabemos quién eres. La base legal es tu consentimiento, y puedes retirarlo en cualquier momento en el enlace \"Preferencias de cookies\" al pie de cada página. Los datos se conservan 14 meses.",
        },
        {
          eu: "<b>Norekin partekatzen ditugu.</b> Webgunea hosting zerbitzu batean dago (Vercel), eta horrek zerbitzariaren erregistro teknikoak (IP helbidea, adibidez) jaso ditzakete. Estatistikak onartzen badituzu, Google Ireland Limited-ek tratatzen ditu gure izenean. Zerbitzu horiek datuak Europar Batasunetik kanpo (AEB) trata ditzakete, RGPDk eskatzen dituen bermeekin (EB-AEB Datuen Pribatutasun Esparrua eta klausula kontraktual estandarrak).",
          es: "<b>Con quién los compartimos.</b> La web está alojada en un servicio de hosting (Vercel), que puede recibir registros técnicos del servidor (como la dirección IP). Si aceptas las estadísticas, las trata Google Ireland Limited por cuenta nuestra. Estos servicios pueden tratar datos fuera de la Unión Europea (EE. UU.) con las garantías que exige el RGPD (Marco de Privacidad de Datos UE-EE. UU. y cláusulas contractuales tipo).",
        },
        {
          eu: `<b>Zure eskubideak.</b> Zure datuak ikusteko, zuzentzeko, ezabatzeko, aurka egiteko, mugatzeko eta eramateko eskubidea duzu. Argazki batean agertzen bazara eta kentzea nahi baduzu, idatzi ${posta} helbidera eta kenduko dugu. Ados ez bazaude, Datuak Babesteko Espainiako Agentziari (<a href="https://www.aepd.es/" rel="noopener">aepd.es</a>) erreklamazioa egin diezaiokezu.`,
          es: `<b>Tus derechos.</b> Puedes acceder a tus datos, rectificarlos, suprimirlos, oponerte a su tratamiento, limitarlo y pedir su portabilidad. Si apareces en una foto y quieres que la retiremos, escribe a ${posta} y la quitaremos. Si no estás de acuerdo con cómo lo gestionamos, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es/" rel="noopener">aepd.es</a>).`,
        },
      ],
    },
    {
      id: "cookieak",
      h: { eu: "Cookie politika", es: "Política de cookies" },
      p: [
        {
          eu: "Cookieak webguneak zure nabigatzailean gordetzen dituen fitxategi txikiak dira. Webgune honek <b>estatistika cookieak</b> bakarrik erabiltzen ditu, eta <b>zuk onartzen badituzu bakarrik</b>. Ukatzen badituzu, webgunea berdin-berdin ibiltzen da.",
          es: "Las cookies son pequeños archivos que una web guarda en tu navegador. Esta web solo usa <b>cookies de estadística</b>, y <b>solo si las aceptas</b>. Si las rechazas, la web funciona exactamente igual.",
        },
        {
          eu: `<table class="legal-table">
          <thead><tr><th scope="col">Izena</th><th scope="col">Nork</th><th scope="col">Zertarako</th><th scope="col">Iraupena</th></tr></thead>
          <tbody>
            <tr><td><code>_ga</code></td><td>Google Analytics</td><td>Bisitariak bereiztea, bisitak zenbatzeko</td><td>2 urte</td></tr>
            <tr><td><code>${gaCookie}</code></td><td>Google Analytics</td><td>Saioaren egoera gordetzea</td><td>2 urte</td></tr>
          </tbody>
        </table>`,
          es: `<table class="legal-table">
          <thead><tr><th scope="col">Nombre</th><th scope="col">De quién</th><th scope="col">Para qué</th><th scope="col">Duración</th></tr></thead>
          <tbody>
            <tr><td><code>_ga</code></td><td>Google Analytics</td><td>Distinguir visitantes para contar las visitas</td><td>2 años</td></tr>
            <tr><td><code>${gaCookie}</code></td><td>Google Analytics</td><td>Guardar el estado de la sesión</td><td>2 años</td></tr>
          </tbody>
        </table>`,
        },
        {
          eu: "Zure erabakia gogoratzeko, zure nabigatzailean <code>zke-consent</code> izeneko datu bat gordetzen dugu (localStorage), 12 hilabetez. Ez da inora bidaltzen eta beharrezkoa da zure erabakia errespetatzeko.",
          es: "Para recordar tu elección guardamos en tu navegador un dato llamado <code>zke-consent</code> (localStorage) durante 12 meses. No se envía a ningún sitio y es necesario para respetar tu decisión.",
        },
        {
          eu: "<b>Zure erabakia aldatzeko</b>, sakatu orri bakoitzaren beheko \"Cookie hobespenak\" esteka. Nabigatzailearen ezarpenetatik ere ezaba ditzakezu cookieak.",
          es: "<b>Para cambiar tu decisión</b>, pulsa el enlace \"Preferencias de cookies\" al pie de cada página. También puedes borrar las cookies desde los ajustes de tu navegador.",
        },
        {
          eu: "Google Analyticsi buruzko informazio gehiago: <a href=\"https://policies.google.com/technologies/partner-sites\" rel=\"noopener\">policies.google.com</a>.",
          es: "Más información sobre Google Analytics: <a href=\"https://policies.google.com/technologies/partner-sites\" rel=\"noopener\">policies.google.com</a>.",
        },
      ],
    },
  ],
};

// Zerrenda edo taula bada, dagoen bezala; bestela, paragrafo bat.
const blokea = (x) => (/^<(ul|table)/.test(x.trim()) ? `        ${x}` : `        <p>${x}</p>`);

export default function legeOharra(l) {
  const c = hautatu(T, l, "orriak/lege-oharra");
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
      <nav class="legal-toc" aria-label="${c.aurkibidea}">${c.atalak.map((a) => `<a href="#${a.id}">${a.h}</a>`).join("")}</nav>
${c.atalak.map((a) => `      <div id="${a.id}" class="legal-sec">
        <h2>${a.h}</h2>
${a.p.map(blokea).join("\n")}
      </div>`).join("\n")}
      <p class="legal-updated">${c.eguneratua}</p>
    </div>
  </section>`,
  };
}
