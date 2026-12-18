# EVENT HORIZON — Stage 10.1: Cosmic Environment

React + Vite personal portfolio for Hiten Ghoghari.

Stage 10.1 begins the immersive-universe evolution using the confirmed Stage 9 project as its foundation. This package is a local development handoff only. It has not been deployed, and it does not create or modify a GitHub repository.

## Stage 10.1 changes
- Added a restrained cosmic-depth layer behind the existing hero composition.
- Refined the existing black-hole artwork presentation with more natural contrast and a subtle gravitational-lensing halo.
- Changed the hero artwork to preserve the full source composition instead of aggressively cropping it.
- Added a minimal scientific scene readout as a visual detail, without changing the portfolio's professional copy or calls to action.
- Tuned tablet and mobile artwork positioning separately. Mobile uses a static, contained image treatment to avoid cropping and reduce GPU work.
- Preserved reduced-motion behavior and the existing accessible content/navigation layers.

## Preserved from Stage 9
- Existing black-hole artwork asset and hero content.
- About, skills, all four projects and their case-study routes.
- GitHub Observatory and repository explorer.
- Astronomy section and Astronomy Journal / NASA image explorer.
- Education, internship, resume page and PDF download.
- Contact details, social links, mobile menu and command palette.
- SEO metadata, robots file, Vercel routing configuration and sitemap generator.

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build and preview

```bash
npm run build
npm run preview
```

## Routes
- `/` — Main portfolio
- `/resume` — Resume preview and download
- `/projects/telco-churn`
- `/projects/mobile-games-ab`
- `/projects/lavanya-memories`
- `/projects/travis`

## Next milestone
Stage 10.2: Observatory navigation. The planned hybrid experience will combine a cinematic opening, an orbital navigation layer and ordinary accessible page navigation. That work is not included in this package.

## Verification notes
- The archive is based on the uploaded `event-horizon-stage-9-mobile-fix.zip`.
- Source edits are limited to the home hero markup, cosmic environment styling and this README.
- A production build was attempted, but the provided `node_modules` directory did not contain an executable Vite installation and `npm ci` timed out in this environment. Run `npm ci` and `npm run build` locally to verify the production bundle.
- Desktop and mobile browser rendering has not been visually tested in this environment. Please review the hero at your actual device widths.
- No deployment was performed.


## Stage 10.2 — Observatory Navigation

This stage adds an orbital destination map immediately after the hero. On desktop and tablet, destinations are arranged around an Event Horizon hub. On mobile, the orbital map becomes a compact two-column destination list (one column on very narrow screens). All destinations remain ordinary anchor links, and an IntersectionObserver highlights the section currently in view. The existing header, command palette, pages, integrations, and project content are retained.

No deployment is performed as part of this stage.


## Stage 10.3 — Gravitational Scroll Transitions

Adds a subtle scroll-progress instrument and scroll-linked atmospheric halo using the existing Framer Motion dependency. Main content sections receive a restrained reveal as they enter the viewport. The effects are decorative, do not intercept pointer input, and are disabled or simplified for users who request reduced motion. The existing orbital navigation, header, command palette, sections, project pages, integrations, and resume remain in place.

No deployment is performed as part of this stage.
