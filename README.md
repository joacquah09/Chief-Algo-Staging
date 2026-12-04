# Chief Algo website (staging)

Staging copy of the Chief Algo site: https://joacquah09.github.io/Chief-Algo-Staging/
Production (chiefalgo.com) lives in the Chief-Algo-Production repo. The old Vercel site is archived in Chief-Algo-Old.

- `index.html` is self-contained (inline CSS, Google Fonts only).
- Staging is hidden from search engines by the `robots noindex` meta tag in `index.html`.

## Promote staging to production
1. Copy `index.html`, `brand/` and `img/` into Chief-Algo-Production.
2. In the production copy of `index.html`, delete the `<meta name="robots" ...>` line.
3. Keep production's `CNAME` (chiefalgo.com), `README.md` and the Google Analytics tag (G-VME02NCL6B) in `<head>`. Commit and push `main`.
