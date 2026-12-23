# Working rules for this repo

- **All changes go to the `dev` branch.** Vercel deploys `dev` as a preview; the live site (xakezarautz.eus) is built from `main`.
- **Never push or merge to `main` unless the owner explicitly asks** to put the changes on the live site ("publica dev", "ponlo en la web real"…). Then merge `dev` into `main` (fast-forward when possible) and push.
- Before committing: `git pull --rebase` on `dev`, run `node build.mjs`, and commit the generated pages together with the source change.
- See `docs/HANDOFF.md` for the project structure.
