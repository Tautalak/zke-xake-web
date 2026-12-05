# ZKE Xake Taldea — website

Static website for the chess section of Zarautz Kirol Elkartea (Zarautz, Gipuzkoa).

Plain HTML/CSS/JS, no build step, no dependencies besides Google Fonts.

```
index.html       home: hero, club, when & where, links to other pages
egutegia.html    calendar + tournaments
eskola.html      chess school
argazkiak.html   photos + videos (lightbox)
historia.html    timeline
styles.css       shared styles
js/board.js      hero board diagram (home only)
js/media.js      gallery, lightbox and video embeds (argazkiak only)
fotos/           photos, two sizes each
media/           hero background loop + videos
```

The header and footer are repeated in each HTML file. When changing them, update all five pages.

## Local preview

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Editing content

- **Pending data** is wrapped in `<span class="todo">…</span>` and highlighted in yellow. Fill it in, then delete the `.todo` CSS rule.
- **Board diagram**: change `FEN` in `js/board.js` and the `<figcaption>` in `index.html`.
- **Photos**: JPGs in `fotos/`, listed in the `PHOTOS` array in `js/media.js`. Each photo has two sizes: `<name>-sm.jpg` (800px, grid) and `<name>.jpg` (1600px, lightbox). Strip EXIF/GPS before adding new ones.
- **Videos**: local files in `media/` (in `argazkiak.html`), plus `VIDEO_IDS` in `js/media.js`: Google Drive file IDs (`/file/d/<ID>/view`), rendered with Drive's `/preview` embed. The Drive folder must stay shared as "anyone with the link".

## Known limitations

- Videos are served from Google Drive's player. This is an interim solution: Drive may rate-limit embeds. Long term, host them on YouTube/Vimeo.

## Deploy

Any static host works (GitHub Pages, Vercel, Netlify). For GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
