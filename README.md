# M. Riyadi Ilmi — Engineering & Applied AI Portfolio

Personal portfolio showcasing production web systems, edge computer vision devices, geospatial pipelines, and autonomous AI agents. Bilingual (EN/ID), single static page.

## What's inside

- **Kinetic hero typography** — giant display headlines with hover accents and thesis strip
- **Dual marquee tickers** — tech stack and role headlines
- **About & core philosophy** — narrative plus 3 focus pillars (Applied AI, Embedded IoT, Backends/GIS)
- **Project workbench** — 5 production case studies with problem/solution breakdowns, metrics, architecture steps, prototype photos, and interactive terminal-style simulators
- **Achievements grid** — certifications (BNSP, TSA AI, TOEIC 920, GenAI, Backend recognition)
- **Capabilities matrix** — software/backend, applied AI/vision, hardware/systems
- **Engineering timeline** — experience and education history
- **Resume viewer modal** — clean interactive CV document plus native PDF embed, with download
- **Language toggle** — full English / Bahasa Indonesia via `src/i18n.ts`
- **Motion** — Lenis smooth scroll, GSAP entrance animations, cursor glow

## Stack

TypeScript (strict) + Rollup (IIFE bundle) + Tailwind CSS via CDN + Google Fonts (Plus Jakarta Sans / Inter). No framework, no backend — `index.html` loads `src/style.css` and `dist/bundle.js`.

## Build & preview

```bash
npm install          # install build deps (typescript, rollup, lenis, gsap)
npm run build        # tsc -> dist-ts, then rollup bundle -> dist/bundle.js
npm run serve        # static preview on http://localhost:4173
```

`dist/bundle.js` is committed intentionally so static hosts can serve the site without a build step. After changing anything in `src/`, rebuild and commit `dist/bundle.js` together.

## Deploy

Vercel static: `npm run build`, output directory `.` (repo root serves `index.html`).
