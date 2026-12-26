# ZKE Xake Taldea — website

Static website for the chess section of Zarautz Kirol Elkartea (Zarautz, Gipuzkoa).

Plain HTML/CSS/JS. The HTML pages are **generated** by `build.mjs` (Node ≥ 18, no dependencies) in two languages:

- Basque (default) at the root: `/`, `/kluba.html`, …
- Spanish under `/es/`: `/es/`, `/es/kluba.html`, …

A language switch (top right) links each page to the same page in the other language. Pages carry `hreflang` alternates, and `sitemap.xml` lists both versions.

```
build.mjs          content (both languages) + layout -> generates all HTML, 404.html and sitemap.xml
index.html …       generated Basque pages (do not edit by hand)
es/*.html          generated Spanish pages (do not edit by hand)
styles.css         shared styles
js/eszena.js       home hero: 3D chess scene lit by the pointer (three.js, in js/vendor/)
js/jokoa.js        home minigame: three mate puzzles
js/bg-video.js     background video loader + pause button (not used at the moment)
js/lightbox.js     in-page photo viewer for gallery links (Kluba)
fotos/             photos per year: <name>.jpg (viewer), <name>-sm.jpg (grid, 800 px), <name>-xs.jpg (previews, 320 px)
media/             background videos (hero, Giroa) and posters
fonts/             self-hosted Piazzolla (SIL OFL)
docs/HANDOFF.md    design handoff spec (tokens, components, states, responsive, a11y)
robots.txt, favicon.png, apple-touch-icon.png (club crest)
data/*.json        Kluba chapters: photo galleries (liga-2013, sari-banaketa-2013, zke-2015…zke-2018, zke-2026; optional "videos": [{id, date, eu, es}] adds YouTube links; order set in GALLERIES in build.mjs) and the Facebook archive (facebook-artxiboa, unpublished)
```

### Workflow

1. Edit text in `build.mjs` (each page has an `eu` and an `es` block; shared strings are in `T`).
2. Run `node build.mjs`.
3. Commit the generated files and push. Vercel deploys them as they are.

## Local preview

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Editing content

- **Pending data** is written as `todo("…")` in `build.mjs` and rendered as `<span class="todo">…</span>` and highlighted in yellow. Fill it in, then delete the `.todo` CSS rule.
- **Galleries on Kluba** (`data/sari-banaketa-2013.json`): edit title/intro per language, remove or reorder photos (first 6 shown, the rest behind "see all"), add captions, or set `"published": false` to hide the section; then rebuild. Photos are stored in `fotos/2013/` (`file` in the JSON); `original` keeps the old blog URL for reference.
- **Facebook archive on Kluba** (`data/facebook-artxiboa.json`): timeline items and linked YouTube videos per language; edit, reorder, delete or set `"published": false`, then rebuild.
- **Sponsors**: the `babesleak` page in `build.mjs`; logos go in `babesleak/`.
- **Photos**: JPGs in `fotos/`, two sizes each: `<name>-sm.jpg` (800px) and `<name>.jpg` (1600px). Strip EXIF/GPS before adding new ones.

## Known limitations


## Deploy

Any static host works (GitHub Pages, Vercel, Netlify). For GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.

## Notes

- The site URL `https://xakezarautz.eus/` (Vercel; GitHub Pages was disabled on 2026-12-17) is hardcoded in `sitemap.xml`, `robots.txt`, the `canonical`/Open Graph tags of every page, the JSON-LD and `404.html`. All except `robots.txt` come from `SITE` and `BASE_PATH` in `build.mjs`: change those two constants (and `robots.txt` by hand) if the site moves to its own domain.
- The home hero is a 3D scene (`js/eszena.js`). With reduced motion, data saver or no WebGL, the still images `media/eszena.jpg` and `media/eszena-mugikorra.jpg` stay instead.
- CSS and JS are referenced with a `?v=` suffix (constant `V` in `build.mjs`) so browsers fetch the new version after a deploy. Bump it when you change `styles.css` or anything in `js/`, then rebuild.
