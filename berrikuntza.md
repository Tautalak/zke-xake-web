# Berrikuntza: ZKE Xake Taldearen bigarren webgunea

Dokumentu honek proiektuaren **uneko argazkia** erakusten du: zein karpeta eta fitxategi dauden, eta bakoitzean zer dagoen.
Webgunean aldaketa bat egiten den bakoitzean eguneratzen da. **Dokumentu honek eta proiektuak bat etorri behar dute.**

Oinarriak: `../OINARRIAK.md` (mantendu beharreko arauak). `../HANDOFF.md` aurreko webgunearena da, eta zati batean zaharkituta dago.

Azken eguneraketa: 2026-12-30.

---

## 1. Proiektuaren argazkia

```
xake/
├── src/                        Iturburua: guk aldatzen duguna
│   ├── orriak/
│   │   ├── index.mjs
│   │   └── lege-oharra.mjs
│   ├── osagaiak/
│   │   ├── head.mjs
│   │   ├── goiburua.mjs
│   │   ├── oina.mjs
│   │   ├── cookie-oharra.mjs
│   │   └── piezak.mjs
│   ├── datuak/
│   │   ├── kluba.mjs
│   │   └── hizkuntzak.mjs
│   ├── css/
│   │   ├── oinarria.css
│   │   ├── goiburua.css
│   │   ├── hasiera.css
│   │   ├── lege-oharra.css
│   │   └── oina.css
│   ├── js/
│   │   ├── consent.js
│   │   ├── jokoa.js
│   │   └── kontagailua.js
│   ├── fonts/
│   │   ├── piazzolla-latin-wght-normal.woff2
│   │   ├── piazzolla-latin-wght-italic.woff2
│   │   └── OFL-piazzolla.txt
│   ├── irudiak/
│   │   ├── zke-armarria-sm.png, zke-armarria-md.png
│   │   ├── eszena.jpg
│   │   └── favicon.ico, favicon.png, apple-touch-icon.png
│   └── fotos/
│       ├── 1973/artxiboa-004777{,-sm,-xs}.jpg
│       ├── 1975/gipuzkoa-1975{,-sm,-xs}.jpg
│       ├── 1990/artxiboa-002357{,-sm,-xs}.jpg
│       └── 2026/zke-2026-3180{,-sm,-xs}.jpg
├── dist/                       SORTUA (node build.mjs). Ez ukitu eskuz
├── build.mjs
├── vercel.json
├── .gitignore
└── berrikuntza.md
```

`dist/`-en sortzen dena: `index.html`, `lege-oharra.html`, `es/index.html`, `es/lege-oharra.html`, `css/styles.css`, `sitemap.xml`, `robots.txt`, eta `src/`-eko `js/`, `fonts/`, `irudiak/` eta `fotos/` karpeten kopia.

## 2. Elementu bakoitzaren azalpena

Araua: **`src/`-en guk aldatzen duguna dago; `dist/` sortu egiten da, eta ez da eskuz ukitzen.**

### Erroa

| Bidea | Zer da | Zertarako |
|---|---|---|
| `build.mjs` | Sortzailea (Node script-a) | `node build.mjs`: `dist/` hustu, aktiboak kopiatu, CSS-a elkartu, orriak bi hizkuntzatan sortu, sitemap.xml eta robots.txt idatzi, eta itzultzeko falta dena erakutsi. Orri-zerrenda (`ORRIAK`) eta CSS-aren ordena (`CSS`) hemen daude |
| `vercel.json` | Vercel-en konfigurazioa | Vercel-ek `node build.mjs` exekutatu eta `dist/` argitaratzen du. `/index.html` → `/` eta `/es/index.html` → `/es/` birbideraketak |
| `.gitignore` | Git-ek ez gordetzekoak | `dist/`, `node_modules/`, `.DS_Store` |
| `berrikuntza.md` | Dokumentu hau | Proiektuaren egitura eta aldaketen erregistroa |
| `dist/` | Emaitza (sortua) | Argitaratzen dena. Build bakoitzean hutsetik sortzen da |

### `src/orriak/`: orri bakoitzaren edukia

Orri bakoitzak funtzio bat esportatzen du, eta funtzio horrek hizkuntza bakoitzerako `title`, `description`, `body` eta, behar badu, `scripts` eta `ld` itzultzen ditu. Testuak goian daude, `{ eu, es }` ondoz ondo.

| Bidea | Zer da | Zertarako |
|---|---|---|
| `orriak/index.mjs` | Hasiera orria | Hero (testua + lauki beltza, 3D taula zegoen lekuan; mahaigainean atzealde beltz hutsa), Zertara zatoz?, minijokoa, historia (4 argazki egilearekin), klaseak (erlojua + datuak) eta itxiera banda. Hasierarako JSON-LDa ere hemen dago. Oraindik ez dauden orrietarako estekak testu nabarmendu gisa daude (`.nabarmen`) |
| `orriak/lege-oharra.mjs` | Lege orria | Lege oharra, pribatutasun politika eta cookie politika, hiru aingurarekin. **Webgunean zerbait berria gehitzen bada, testua eta data aldi berean eguneratu** |

### `src/osagaiak/`: orri guztiek partekatzen dituzten zatiak

| Bidea | Zer da | Zertarako |
|---|---|---|
| `osagaiak/head.mjs` | `<head>` | Hizkuntza, title, description, canonical, hreflang, Open Graph, faviconak, letra-tipoaren preload-a, CSS-a eta scriptak (bertsio automatikoarekin) |
| `osagaiak/goiburua.mjs` | Goiburua | Jauzi-esteka, armarria + izena (hasierara) eta EU/ES aldatzailea. Menurik ez oraingoz |
| `osagaiak/oina.mjs` | Oina | Harremana, egoitza, estekak (bloga, Federazioa), lege-estekak eta "Cookie hobespenak" botoia. Babeslerik ez oraingoz |
| `osagaiak/cookie-oharra.mjs` | Cookie oharra | GA baimena eskatzen duen laukia. Ezkutatuta hasten da; `js/consent.js`-ek erakusten du |
| `osagaiak/piezak.mjs` | Xake piezen SVGak | Taula txikietan, minijokoan eta itxiera bandako zaldian erabiltzen dira |

### `src/datuak/`

| Bidea | Zer da | Zertarako |
|---|---|---|
| `datuak/kluba.mjs` | Klubaren konstanteak | Domeinua, GA IDa, titularra, IFZ, erregistroa, helbidea, emaila, telefonoa, WhatsApp, Instagram, mapa. **Leku bakarra**: aldatu hemen eta orri guztietan aldatzen da |
| `datuak/hizkuntzak.mjs` | Hizkuntzak eta itzulpen-tresna | `HIZKUNTZAK` (eu erroan, es `/es/` azpian), URLak sortzeko funtzioak, eta `hautatu()`: `{ eu, es }` bikoteetatik hizkuntza bat hartzen du. Gaztelania falta bada, euskara jartzen du eta build-ak amaieran zerrendatzen du |

### `src/css/`: estiloak

Build-ak ordena honetan elkartzen ditu `dist/css/styles.css` bakar batean: oinarria · goiburua · hasiera · lege-oharra · oina.

| Bidea | Zer da | Zertarako |
|---|---|---|
| `css/oinarria.css` | Oinarria | Piazzolla, 3 koloreak eta tokenak, oinarrizko elementuak, `.wrap`, botoiak, `.nabarmen`, datu-zerrendak (`.facts`), irisgarritasuna |
| `css/goiburua.css` | Goiburua | Armarria, izena eta hizkuntza-aldatzailea |
| `css/hasiera.css` | Hasiera orria | Hero, aukerak, minijokoa, historia, erlojua, itxiera banda |
| `css/lege-oharra.css` | Lege orria | Izenburu banda, aurkibidea, atalak, cookie taula |
| `css/oina.css` | Oina eta cookie oharra | Oina, lege-estekak, cookie laukia |

### `src/js/`: portaera (hobekuntza progresiboa: orriak JS gabe ere dabiltza)

| Bidea | Zer da | Zertarako |
|---|---|---|
| `js/consent.js` | Cookie baimena | GA ez da kargatzen "Onartu" sakatu arte. Erabakia 12 hilabetez gordetzen du; "Ukatu"-k GA gelditu eta haren cookieak ezabatzen ditu. Orri guztietan |
| `js/jokoa.js` | Minijokoa (hasiera) | Hiru mate. Gainera, "Zertara zatoz?"-eko piezak mugiarazten ditu ikusten direnean |
| `js/kontagailua.js` | Kontagailua (hasiera) | Hurrengo Tautalak Series-erako egunak |

### `src/fonts/`, `src/irudiak/`, `src/fotos/`

| Bidea | Zer da | Zertarako |
|---|---|---|
| `fonts/piazzolla-*.woff2` | Piazzolla, aldakorra (100–900), arrunta eta etzana | Letra-tipo bakarra |
| `fonts/OFL-piazzolla.txt` | Letra-tipoaren lizentzia | SIL Open Font License |
| `irudiak/zke-armarria-sm.png`, `-md.png` | Armarria, 77 eta 193 px | Goiburua. Nabigatzaileak pantailaren arabera aukeratzen du (`srcset`) |
| `irudiak/eszena.jpg` | 3D taularen irudia (1600×860) | Partekatzeko irudia bakarrik (`og:image`): esteka bat WhatsAppen edo sare sozialetan partekatzean agertzen dena. Orrian ez da ikusten. Ikus 3. atala |
| `irudiak/favicon.ico`, `favicon.png`, `apple-touch-icon.png` | Ikonoak | Nabigatzailearen fitxa eta mugikorraren hasiera-pantaila |
| `fotos/<urtea>/<izena>{,-sm,-xs}.jpg` | Historiako 4 argazkiak, hiru tamainatan | Hasierako historia atala. EXIF daturik gabe. Egileak orrian bertan |

## 3. Erabiltzen ez diren elementuak

Repoan dagoen baina webguneak erabiltzen ez duen fitxategi edo dokumentu oro hemen jasotzen da, arrazoiarekin eta zer egin behar den adierazita (ezabatu, berrerabili, artxibatu…).

| Bidea | Noiztik | Zergatik ez da erabiltzen | Zer egin |
|---|---|---|---|
| `fotos/*/<izena>.jpg` (handiak, 4 argazki) | 2026-12-30 | Hasierak `-xs` eta `-sm` bakarrik erabiltzen ditu. Handiak argazki-ikustailearentzat dira, eta oraindik ez dago | Mantendu: Kluba orriak eta ikustaileak beharko dituzte |
| `irudiak/eszena.jpg` | 2026-12-30 | Orrian ez da erakusten (3D taula kendu da). Partekatzeko irudi gisa bakarrik dago, eta webgunean jada ez dagoen taula erakusten du | Erabaki: partekatzeko beste irudi bat aukeratu eta hau ezabatu |
| `fonts/piazzolla-latin-wght-italic.woff2` | 2026-12-30 | Orri batek ere ez du testu etzanik oraingoz. Nabigatzaileak ez du deskargatzen behar ez badu | Mantendu: oinarrietako letra-tipoaren parte da |

## 4. Aldaketen erregistroa

Berriena goian.

| Data | Aldaketa |
|---|---|
| 2026-12-30 | **GitHub-era igo da** (`Tautalak/zke-xake-web`, `dev` adarra, `368ca35` commita): aurreko webgunearen fitxategi guztiak `dev`-etik kendu eta proiektu hau sartu da. `main` ez da ukitu. `vercel.json` (build komandoa eta `dist/`) eta `.gitignore` gehitu dira. |
| 2026-12-30 | Hasieratik **3D taula kendu da**: bere lekuan lauki beltza (mugikorrean, testuaren azpian; mahaigainean, atzealde beltz hutsa). Ezabatuta: `js/eszena.js`, `js/vendor/` (three.js, 655 KB) eta `irudiak/eszena-mugikorra.jpg`. Itxiera bandako ("Etorri, eta jokatu.") **zaldi handia kendu da**. `eszena.jpg` partekatzeko irudi gisa geratzen da oraingoz (ikus 3. atala). |
| 2026-12-30 | **Lehen bi orriak**, aurreko webguneko hasieratik abiatuta, euskaraz eta gaztelaniaz: hasiera eta lege oharra. Egitura berria: `orriak/`, `osagaiak/` (head, goiburua, oina, cookie oharra, piezak), `datuak/` (konstanteak, hizkuntzak), CSS-a bost fitxategitan. `build.mjs` berria: CSS-a elkartu, bertsio automatikoa (edukiaren hash-a), sitemap.xml eta robots.txt, itzulpen falten zerrenda. Aurrekoarekiko aldaketak: menurik ez; existitzen ez diren orrietarako estekak testu nabarmendu bihurtuta; historiako argazkiek egilea dute ondoan; argazkiek eta armarriak `srcset` dute; cookie oharreko bi botoiak berdinak; GA hasieratik; babeslerik ez; prezioa "5 €"; goiburua ez da finkoa (menurik ez dagoenez, ez da behar). Mahaigainean (1440 px), 390 px-tan eta 320 px-tan probatuta. |
| 2026-12-29 | `build.mjs` sortu da: `dist/` hustu eta `src/` kopiatzen du. Node v26.15.1 (LTS) instalatu da, eta build-a probatu da: `dist/css/` sortzen du. |
| 2026-12-29 | `src/`, `src/css/` eta `dist/` karpetak sortu dira (hutsik). CSS-a `src/` barruan, iturburua delako. |
| 2026-12-28 | `xake/` karpeta eta `berrikuntza.md` sortu dira. |
