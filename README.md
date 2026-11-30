# Meghana Reddy Pothula – Portfolio

React + TypeScript + Vite + Tailwind CSS (v3). Fonts (Inter, Space Grotesk) and technology icons (Devicon, MIT) are installed locally from npm, so there are no CDN scripts, no in-browser Babel and no runtime third-party requests.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs ./dist
npm run preview    # serve the production build
npm run typecheck  # optional TypeScript check
```
Requires Node 18+.

## Deploy free on GitHub Pages
1. Create a GitHub repo and push this folder to the `main` branch.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes `dist`.

Vercel also works: import the repo, framework "Vite", defaults.

## Edit your content
- `src/data.ts`: experience, skills, projects, education, certifications, stats, links.
- Photo: put an image in `public/` and set `PHOTO` (e.g. `"photo.jpg"`).
- Certification verify links: fill `CERT_LINKS`, e.g. `{"AWS Certified Developer – Associate": "https://…"}`.
- Resume: replace `public/Meghana_Reddy_Pothula_resume.pdf` (keep the filename or update `LINKS.resume`).
- Icons: `public/devicon` is generated from `node_modules/devicon` by `scripts/copy-icons.mjs` before dev and build.
