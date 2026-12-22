# Hausom

One repository for the Hausom landing page and the app prototype. One deploy to GitHub Pages.

| Path | What it is | Public address |
|---|---|---|
| `landing/` | Landing page: `index.html`, `privacy/`, `404.html`, `assets/`, `robots.txt`, `sitemap.xml` | `/` |
| `app/` | App prototype (Vite, React, TypeScript, Tailwind) | `/app/` |
| `docs/` | Notes: how to release, how to connect a domain | not published |
| `.github/workflows/pages.yml` | Builds the app, assembles `landing/` + `app/dist`, deploys | |

Until a domain is connected the site is at `https://maxmaruan.github.io/Hausomapp/` (landing) and `/app/` (app).

## Working on it
- **Landing:** plain static files. Edit `landing/index.html` directly. Addresses of the site are written as `__SITE_URL__`; the workflow replaces them with the real address on every deploy. Do not hardcode a host.
- **App:** `cd app && npm ci && npm run dev`. The production base path comes from the `APP_BASE` environment variable (set by the workflow), default `/Hausomapp/app/`.
- **Release:** merge to `main`. The workflow runs on every push to `main`. Check the live pages after the run, not only the green check.

## Domain
See `docs/DOMAIN.md`.

## Indexing is switched off
Until the privacy policy is filled in and the early-access form sends data, the pages carry `noindex` and `robots.txt` disallows everything. To open the site to search engines: remove the `robots` meta from `landing/index.html` and `landing/privacy/index.html`, and restore `robots.txt` to `Allow: /` with the sitemap line (see `docs/RELEASE.md`).
