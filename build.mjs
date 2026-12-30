// Sortzailea: src/ irakurri eta dist/ idazten du. Argitaratzen dena dist/ da.
// Exekutatzeko: node build.mjs   (Node ≥ 18, menpekotasunik gabe)
//
// Urratsak:
//   1. dist/ hustu.
//   2. Aktiboak kopiatu (letra-tipoa, irudiak, argazkiak, scriptak).
//   3. src/css/-eko fitxategiak bakar batean elkartu: dist/css/styles.css.
//   4. Orri bakoitza bi hizkuntzatan sortu: euskara erroan, gaztelania es/ azpian.
//   5. sitemap.xml eta robots.txt sortu.
//   6. Gaztelaniara itzultzeko falta diren testuak erakutsi.

import { rmSync, mkdirSync, cpSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { HIZKUNTZAK, urla, itzultzeko } from "./src/datuak/hizkuntzak.mjs";
import { SITE } from "./src/datuak/kluba.mjs";
import { head } from "./src/osagaiak/head.mjs";
import { goiburua } from "./src/osagaiak/goiburua.mjs";
import { oina } from "./src/osagaiak/oina.mjs";
import { cookieOharra } from "./src/osagaiak/cookie-oharra.mjs";

const SRC = "src";
const DIST = "dist";

// Orriak, src/orriak/<izena>.mjs. Hau da orri-zerrenda bakarra: sitemapak ere hemendik hartzen du.
const ORRIAK = ["index", "lege-oharra"];

// Bisitariak jasotzen dituen karpetak, dauden bezala kopiatuta.
const AKTIBOAK = ["fonts", "irudiak", "fotos", "js"];

// CSS fitxategiak, ordena honetan elkartuta.
const CSS = ["oinarria", "goiburua", "hasiera", "lege-oharra", "oina"];

const idatzi = (bidea, edukia) => {
  mkdirSync(dirname(bidea), { recursive: true });
  writeFileSync(bidea, edukia);
};

// 1. dist/ hustu, aurreko build-eko fitxategi zaharrik gera ez dadin.
rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST);

// 2. Aktiboak kopiatu.
for (const k of AKTIBOAK) cpSync(`${SRC}/${k}`, `${DIST}/${k}`, { recursive: true });

// 3. CSS-a elkartu.
idatzi(`${DIST}/css/styles.css`, CSS.map((f) => readFileSync(`${SRC}/css/${f}.css`, "utf8")).join("\n"));

// Cache-a hausteko atzizkia, fitxategiaren edukitik: edukia aldatzen bada bakarrik aldatzen da.
const aktiboa = (bidea) => {
  const hash = createHash("sha256").update(readFileSync(DIST + bidea)).digest("hex").slice(0, 8);
  return `${bidea}?v=${hash}`;
};

// 4. Orriak.
for (const orria of ORRIAK) {
  const sortu = (await import(pathToFileURL(`${SRC}/orriak/${orria}.mjs`))).default;
  for (const l of Object.keys(HIZKUNTZAK)) {
    const p = sortu(l, { url: urla(l, orria) });
    const html = `${head({ l, orria, title: p.title, description: p.description, scripts: p.scripts, ld: p.ld, aktiboa })}
<body>
${goiburua(l, orria)}

<main id="main">
${p.body}
</main>

${oina(l)}
${cookieOharra(l)}
</body>
</html>
`;
    idatzi(`${DIST}/${HIZKUNTZAK[l].dir}${orria}.html`, html);
  }
}

// 5. sitemap.xml (orri bakoitza bi hizkuntzetan, bere alternate-ekin) eta robots.txt.
const lerroak = ORRIAK.flatMap((orria) => Object.keys(HIZKUNTZAK).map((l) => `  <url>
    <loc>${urla(l, orria)}</loc>
    <xhtml:link rel="alternate" hreflang="eu" href="${urla("eu", orria)}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${urla("es", orria)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${urla("eu", orria)}"/>
  </url>`));
idatzi(`${DIST}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${lerroak.join("\n")}
</urlset>
`);
idatzi(`${DIST}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);

// 6. Laburpena.
console.log(`Eginda: ${ORRIAK.length * 2} orri (${ORRIAK.join(", ")}, eu + es), styles.css, sitemap.xml, robots.txt → ${DIST}/`);
if (itzultzeko.size) {
  console.log(`\nGaztelaniara itzultzeko (euskara jarri da bitartean):`);
  for (const non of itzultzeko) console.log(`  - ${non}`);
}
