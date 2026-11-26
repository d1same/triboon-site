# Triboon Website (`triboon-site`)

Official marketing, download, and hosting site for **[Triboon](https://github.com/d1same/triboon)** — styled in **Quiet Graphite 3.5**, zero build step, instant Vercel Edge deployment.

## Structure

- `index.html` — Landing page, interactive Quiet Graphite screenshot switcher, ElfHosted 1-Click Cloud section, Self-Host install tabs (Docker, Compose, Unraid, Windows Server), Native App downloads, and FAQ.
- `styles.css` — Self-contained Quiet Graphite stylesheet (responsive mobile + tablet + desktop).
- `app.js` — Lightweight vanilla JS for screenshot switcher, lightbox, install tabs, clipboard copy, ElfHosted launch modal, and live GitHub latest release badge.
- `vercel.json` — Security headers + long-lived caching for `/assets/*`.
- `assets/` — Self-hosted `Sora`, `Albert Sans`, and `JetBrains Mono` fonts, Triboon SVG logos, and Quiet Graphite WebP screenshots.

## Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import `d1same/triboon-site`.
2. Leave **Framework Preset** as `Other` (no build command needed).
3. Click **Deploy** — every push to `main` deploys automatically.
4. Connect your custom domain under **Settings → Domains**.
