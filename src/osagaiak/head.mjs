// <head>: hizkuntza, SEO, partekatzea, faviconak, letra-tipoa, CSS eta scriptak.
// `aktiboa(bidea)` build-ak ematen du: fitxategiaren bidea + cache-a hausteko atzizkia (?v=…).

import { HIZKUNTZAK, urla } from "../datuak/hizkuntzak.mjs";
import { SITE, GA_ID, IZENA } from "../datuak/kluba.mjs";

export function head({ l, orria, title, description, scripts = [], ld = "", ogImage = "irudiak/eszena.jpg", aktiboa }) {
  const canonical = urla(l, orria);
  const js = ["/js/consent.js", ...scripts];
  return `<!doctype html>
<html lang="${l}" data-ga="${GA_ID}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="eu" href="${urla("eu", orria)}">
<link rel="alternate" hreflang="es" href="${urla("es", orria)}">
<link rel="alternate" hreflang="x-default" href="${urla("eu", orria)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${IZENA}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}${ogImage}">
<meta property="og:locale" content="${HIZKUNTZAK[l].locale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#161616">
<link rel="icon" href="/irudiak/favicon.ico" sizes="48x48">
<link rel="icon" href="/irudiak/favicon.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/irudiak/apple-touch-icon.png">
<link rel="preload" href="/fonts/piazzolla-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${aktiboa("/css/styles.css")}">
${js.map((s) => `<script src="${aktiboa(s)}" defer></script>`).join("\n")}
${ld}</head>`;
}
