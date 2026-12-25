# Chief Algo website (staging)

Staging copy of the Chief Algo site: https://joacquah09.github.io/Chief-Algo-Staging/
Production (chiefalgo.com) lives in the Chief-Algo-Production repo. The old Vercel site is archived in Chief-Algo-Old.

- `index.html` is self-contained (inline CSS, Google Fonts only).
- Staging is hidden from search engines by the `robots noindex` meta tag in `index.html`.

## Pages
- `index.html` (home), `services/`, `africa/`, `about/`, `partners/`, `faq/`, each a self-contained HTML page with the same header, footer and booking call to action.

## Promote staging to production
1. Copy every page (`index.html`, `services/`, `africa/`, `about/`, `faq/`, and `partners/` once it is ready, along with its nav link) plus `brand/` and `img/` into Chief-Algo-Production.
2. In each production page, delete the `<meta name="robots" ...>` line and add the Google Analytics tag (G-VME02NCL6B) just before `</head>`.
3. Leave out the review markers: skip the `review/` folder, and in each page delete the `review/review.js` script line and the `data-review="..."` and `data-review-link` attributes.
4. Keep production's `CNAME` (chiefalgo.com) and `README.md`. Commit and push `main`.
