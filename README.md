# ZKE Xake Taldea — website

Static website for the chess section of Zarautz Kirol Elkartea (Zarautz, Gipuzkoa).

Single `index.html`, no build step, no dependencies besides Google Fonts.

## Local preview

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Editing content

- **Pending data** is wrapped in `<span class="todo">…</span>` and highlighted in yellow. Fill it in, then delete the `.todo` CSS rule.
- **Board diagram**: change `FEN` (piece placement only) and the `<figcaption>` next to the board.
- **Photos**: JPGs in `fotos/`, listed in the `PHOTOS` array at the bottom of `index.html`. Each photo has two sizes: `<name>-sm.jpg` (800px, grid) and `<name>.jpg` (1600px, lightbox). Strip EXIF/GPS before adding new ones.
- **Videos**: `VIDEO_IDS`, Google Drive file IDs (`/file/d/<ID>/view`), rendered with Drive's `/preview` embed. The Drive folder must stay shared as "anyone with the link".

## Known limitations

- Videos are served from Google Drive's player. This is an interim solution: Drive may rate-limit embeds. Long term, host them on YouTube/Vimeo.

## Deploy

Any static host works (GitHub Pages, Vercel, Netlify). For GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
