# EVENT HORIZON — Hiten Ghoghari

Personal portfolio of **Hiten Ghoghari** (Developer | Data Analyst), combining cinematic astrophysics visual direction with data analytics case studies, software projects, an interactive skills constellation, live GitHub & NASA API explorers, and a recruiter-ready resume viewer.

## Tech Stack
- **Frontend:** React 18, Vite 6
- **Motion:** `motion/react` (with full `prefers-reduced-motion` support)
- **Icons:** `lucide-react`
- **Resume PDF Viewer:** `pdfjs-dist` (lazy-loaded on `/resume` with responsive full-width HiDPI canvas rendering and zoom controls)

## Routes
- `/` — Portfolio overview, About, Skills Constellation, Featured Projects, GitHub Observatory, Astronomy & NASA Journal, Education & Experience, and Contact
- `/resume` — Responsive `PDF Preview` (`public/resume.pdf` download + zoomable canvas preview) and `Visual` summary
- `/projects/telco-churn` — Telco Customer Churn Analysis (7,043 records, statistical tests & visualizations)
- `/projects/mobile-games-ab` — Mobile Games A/B Test: Gate Placement (90,189 players, level 30 vs. 40 retention)
- `/projects/lavanya-memories` — Lavanya Memories photography & films web platform
- `/projects/travis` — T.R.A.V.I.S. v2.0 modular Python voice assistant

## Local Development
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Production Build & SEO Generation
```bash
npm run build
npm run preview
```

During production builds, `scripts/generate-sitemap.mjs` reads `SITE_URL` (or automatically falls back to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` on Vercel) to generate `dist/sitemap.xml`, append the sitemap URL to `dist/robots.txt`, enrich `dist/llms.txt`, and inject absolute canonical, Open Graph, and JSON-LD URLs into `dist/index.html`.
