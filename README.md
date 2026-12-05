# ZKE Xake Taldea — website

Static website for the chess section of Zarautz Kirol Elkartea (Zarautz, Gipuzkoa).

Plain HTML/CSS/JS, no build step, no dependencies besides Google Fonts.

```
index.html         Hasiera: hero, when & where, links to other pages
txapelketak.html   Tautalak Series (monthly tournament)
kluba.html         the club + history timeline
eskola.html        chess school
babesleak.html     sponsors
harremana.html     contact
styles.css         shared styles
js/board.js        hero board diagram (home only)
js/bg-video.js     background video loader + pause buttons (home only)
fotos/             tournament photos, two sizes each (one used on home; the gallery was removed, see git history)
media/             background videos (hero, Giroa) and posters
404.html           GitHub Pages not-found page (root-absolute URLs)
sitemap.xml        page list for search engines
robots.txt
favicon.svg
```

The header and footer are repeated in each HTML file. When changing them, update all six pages.

## Local preview

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Editing content

- **Pending data** is wrapped in `<span class="todo">…</span>` and highlighted in yellow. Fill it in, then delete the `.todo` CSS rule.
- **Sponsors**: one `<li>` per sponsor in `babesleak.html`; logos go in `babesleak/`.
- **Board diagram**: change `FEN` in `js/board.js` and the `<figcaption>` in `index.html`.
- **Photos**: JPGs in `fotos/`, two sizes each: `<name>-sm.jpg` (800px) and `<name>.jpg` (1600px). Strip EXIF/GPS before adding new ones.

## Known limitations


## Deploy

Any static host works (GitHub Pages, Vercel, Netlify). For GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.

## Notes

- The site URL `https://tautalak.github.io/zke-xake-web/` is hardcoded in `sitemap.xml`, `robots.txt`, the `canonical`/Open Graph tags of every page, the JSON-LD on `index.html` and the links in `404.html`. Update them all if the site moves to its own domain.
- Background videos (hero, ambience band) are attached by `js/bg-video.js` when they scroll into view and only when the visitor has not enabled reduced motion or data saver; otherwise only the poster image is shown.
- CSS and JS are referenced with a `?v=YYYYMMDDx` suffix so browsers fetch the new version after a deploy. Bump it in every HTML file when you change `styles.css` or anything in `js/`.
