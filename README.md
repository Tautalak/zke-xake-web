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
- **Photos**: `PHOTO_IDS` at the bottom of `index.html`. IDs come from Google Drive file links (`/file/d/<ID>/view`). The folder must stay shared as "anyone with the link".
- **Videos**: `VIDEO_IDS`, same ID format. Rendered with Drive's `/preview` embed.

## Known limitations

- Photos and videos are served from Google Drive (thumbnails of CR2 originals and Drive's video player). This is an interim solution: Drive may rate-limit or change these URLs. Long term, ship optimized JPGs in the repo and host videos on YouTube/Vimeo.

## Deploy

Any static host works (GitHub Pages, Vercel, Netlify). For GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
