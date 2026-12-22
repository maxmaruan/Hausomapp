# Release checklist

Before merging to `main` (all must be pass or written down as known):
- `landing/privacy/index.html` has no placeholders (`[DATE]`, `[WEBSITE URL]`, `[YOUR FULL NAME]`, `[YOUR EMAIL]`).
- The early-access form sends data somewhere real. Without that, do not publish the form.
- App: `cd app && npm run build` passes.
- Widths 360, 390, 430, 600, 809, 810, 1000, 1439, 1440, 1920, 2560: no horizontal scroll, no broken images.
- After the deploy: open the live landing, `/privacy/`, `/app/` and a wrong address; check title, description and the social image in a link preview.

Known and open: images without alt text are marked decorative (`alt=""`); the second hero line ("Changing renting process…") is baked into the video, a hidden `h1` carries it with the visible hero words; Core Web Vitals not measured.

## Opening to search engines (currently closed)
`robots.txt` should read:
```
User-agent: *
Allow: /
Sitemap: __SITE_URL__/sitemap.xml
```
and the `<meta name="robots" content="noindex, nofollow">` line must be removed from `landing/index.html` and `landing/privacy/index.html`. `landing/404.html` stays `noindex`.
