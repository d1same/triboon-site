# Triboon Website (`triboon-site`)

Official marketing, download, and hosting site for **[Triboon](https://github.com/d1same/triboon)** — styled in **Quiet Graphite 3.5**, zero build step, instant Vercel Edge deployment.

## Structure

- `index.html` — Landing page, interactive Quiet Graphite screenshot switcher, Self-Host install tabs (Docker, Compose / YAML, Unraid, Windows Server), 1-Click / 1-Command Quick Install card, Native App downloads, and FAQ.
- `docker-compose.yml` — Downloadable Docker Compose YAML served directly at `/docker-compose.yml`.
- `install.sh` — 1-command Docker Compose installer script served at `/install.sh`.
- `styles.css` — Self-contained Quiet Graphite stylesheet (responsive mobile + tablet + desktop).
- `app.js` — Lightweight vanilla JS for screenshot switcher, lightbox, install tabs, clipboard copy, and live GitHub latest release badge.
- `vercel.json` — Security headers + long-lived caching for `/assets/*`.
- `assets/` — Self-hosted `Sora`, `Albert Sans`, and `JetBrains Mono` fonts, Triboon SVG logos, and Quiet Graphite WebP screenshots.

## Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import `d1same/triboon-site`.
2. Leave **Framework Preset** as `Other` (no build command needed).
3. Click **Deploy** — every push to `main` deploys automatically.
4. Connect your custom domain under **Settings → Domains**.
