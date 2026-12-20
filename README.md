# Hiten Ghoghari — Portfolio

> Data Analyst | Developer · BCA student (Semester 5) · Surat, India
> Site name: **DataVerse** · Code name: **Event Horizon**

**Live site:** https://hitenghoghari.vercel.app/

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)

A personal portfolio with a space and astronomy theme. It shows data analytics case studies, software projects, a skills map, a live GitHub panel, a NASA image journal, and a resume viewer. The goal is simple: a recruiter should find the projects, the resume, and the contact details quickly.

<!--
SCREENSHOTS (add before sharing the repo):
1. Take 3 screenshots: home page, a case study page, the resume page.
2. Save them in docs/ (for example docs/home.png).
3. Replace this comment with:
   ![Home page](docs/home.png)
-->

---

## What is inside

| Page | Route | What it shows |
|---|---|---|
| Home | `/` | Hero, About, Skills Constellation, Selected Work, GitHub panel, Astronomy notes, NASA journal, Education & Experience, Contact |
| Resume | `/resume` | Zoomable PDF preview, download button, and a "Visual" summary view |
| Telco Churn | `/projects/telco-churn` | Churn analysis of 7,043 customers with Chi-square and Welch's t-tests |
| Mobile Games A/B Test | `/projects/mobile-games-ab` | Level 30 vs level 40 gate test on 90,189 players |
| Lavanya Memories | `/projects/lavanya-memories` | Photography and wedding films website (React, Cloudinary) |
| T.R.A.V.I.S. | `/projects/travis` | Modular Python voice assistant (offline speech-to-text, local memory) |

### Main features

- **Skills Constellation:** an interactive map of skills in four groups (Analytics, Statistics, Programming, Tools). Each skill shows what it was used for.
- **Case study pages:** problem, method, results, and what was learned. Data projects show real charts; software projects show a system diagram.
- **GitHub panel:** loads public repositories live from the GitHub REST API. Search and sort are built in.
- **Astronomy journal:** searches the NASA Image and Video Library by topic (black holes, galaxies, neutron stars, nebulae).
- **Resume viewer:** PDF rendered with `pdfjs-dist`, loaded only when `/resume` is opened.
- **Quick navigation** in the header, plus a "Skip to main content" link.
- **Motion respects user settings:** animations are reduced when the device asks for reduced motion.

---

## Tech stack

- **Framework:** React 18 + Vite 6
- **Animation:** `motion` (`motion/react`)
- **Icons:** `lucide-react`
- **PDF:** `pdfjs-dist`
- **Styling:** plain CSS in `src/styles.css` (no CSS framework)
- **Fonts:** Inter, IBM Plex Mono, Instrument Serif (Google Fonts)
- **Hosting:** Vercel

Routing is done by a small custom router (`src/App.jsx` and `src/utils/navigation.js`). There is no router library.

---

## Getting started

**Requirements:** Node.js 20.19+ or 22.12+

```bash
# 1. Clone
git clone https://github.com/HitenGhoghari/portfolio.git
cd portfolio

# 2. Install
npm install

# 3. Start the dev server
npm run dev
```

Open the local address that Vite prints (usually `http://localhost:5173`).

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server |
| `npm run build` | Builds the site into `dist/` and then creates `sitemap.xml` and `robots.txt` |
| `npm run preview` | Serves the built site locally so you can test it |

### Environment variables (optional)

| Variable | Use |
|---|---|
| `SITE_URL` | Your final site address. Used in the sitemap, `robots.txt`, `llms.txt`, and page tags. |
| `VERCEL_PROJECT_PRODUCTION_URL` | Set automatically by Vercel. Used if `SITE_URL` is not set. |

If neither is set, the build uses `https://hitenghoghari.vercel.app`.

---

## Project structure

```text
portfolio/
├── index.html                 # Page shell, meta tags, JSON-LD
├── vercel.json                # Clean URLs, route rewrites, security headers, cache rules
├── vite.config.js
├── scripts/
│   └── generate-sitemap.mjs   # Runs after build: sitemap.xml, robots.txt, URL replacement
├── public/
│   ├── resume.pdf             # The resume that visitors download
│   ├── llms.txt               # Short plain-text summary for AI tools
│   ├── robots.txt, sitemap.xml, site.webmanifest, favicon.svg
│   └── images/
│       ├── (hero, nebula, contact images)
│       └── projects/          # Chart images for each case study
└── src/
    ├── App.jsx                # Routes + page titles and descriptions
    ├── CaseStudy.jsx          # Template for every /projects/:slug page
    ├── ResumePage.jsx
    ├── GitHubObservatory.jsx  # Live GitHub panel
    ├── AstronomyJournal.jsx   # NASA image search
    ├── components/            # Hero, About, Skills, Projects, Contact, Header, Footer, ...
    ├── data/
    │   ├── portfolio.js       # Name, links, education, experience, certificates
    │   ├── projects.js        # All case study content
    │   └── skills.js          # Skills constellation (groups, skills, positions)
    └── utils/navigation.js
```

---

## How to edit the content

You do not need to touch the components for normal updates.

- **Personal details, education, experience, certificates:** edit `src/data/portfolio.js`.
- **Projects:** edit `src/data/projects.js`.
- **Skills map:** edit `src/data/skills.js`. The `x` and `y` values are positions in percent (0–100) inside the map.
- **Resume:** replace `public/resume.pdf` and keep the same file name.

### Add a new project

1. Add a new object to the `PROJECTS` array in `src/data/projects.js`. Copy an existing one and change the values. Give it a unique `slug`.
2. For a data project, put chart images in `public/images/projects/<your-project>/` and list them in `charts`. For a software project, use `architectureNodes`.
3. Add the new route to the `routes` list in `scripts/generate-sitemap.mjs`, so it appears in the sitemap.
4. Add one line for it in `public/llms.txt`.

---

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import it in Vercel. Vercel detects Vite automatically.
3. Build command: `npm run build`. Output folder: `dist`.

`vercel.json` already handles:

- clean URLs without `.html`
- refresh and direct links for `/resume` and `/projects/:slug`
- basic security headers
- long-term caching for files in `/assets`

---

## Data sources

- **GitHub REST API** (`api.github.com`): called from the browser without a token. GitHub allows about 60 requests per hour per IP address. If the limit is reached, the panel shows a message and the project links still work.
- **NASA Image and Video Library** (`images-api.nasa.gov`): no API key needed.

---

## Search and sharing setup

- Page title, description, and canonical link are updated for each route in `src/App.jsx`.
- `index.html` includes Open Graph, Twitter card, and JSON-LD (`Person`, `WebSite`) data.
- `public/llms.txt` gives AI tools a short, plain summary of the site.

**Known limit:** this is a client-side React app. Link previews on LinkedIn, WhatsApp, and similar apps use the tags from `index.html` (the home page) for every route.

---

## Credits

- **Fonts:** Inter, IBM Plex Mono, Instrument Serif (Google Fonts)
- **Icons:** [Lucide](https://lucide.dev)
- **Space images from the NASA journal:** NASA Image and Video Library. Each image links to its original NASA record.
- **Data for the case studies:** IBM Telco Customer Churn dataset; Cookie Cats mobile game A/B test dataset.
- **Images in `public/images/`:** *add the source and license for each file here.*

| File | Source / author | License |
|---|---|---|
| `gargantua-inspired.jpg` | TODO | TODO |
| `gargantua-mobile.jpg` | TODO | TODO |
| `astronomy-nebula.jpg` | TODO | TODO |
| `contact-cosmos.jpg` | TODO | TODO |

---

## Roadmap

- [ ] Build each route as its own HTML file so link previews are correct for every page
- [ ] SQL case study with query files
- [ ] Dashboard project (Power BI or Tableau) with a public link
- [ ] Link preview image (1200×630) with name and role
- [ ] GitHub Actions: build check on every pull request

---

## Contact

- **Email:** hitenghoghari@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/hitenghoghari/
- **GitHub:** https://github.com/HitenGhoghari

---

## License

© 2026 Hiten Ghoghari. All rights reserved.
The source is public so you can read and learn from it. Please do not copy the design, text, or images and publish them as your own portfolio. If you want to reuse a part, email me first.