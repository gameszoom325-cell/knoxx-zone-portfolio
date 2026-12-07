# KNOXX ZONE®

**Independent personal portfolio & project archive for Ayush Singh (`gameszoom325-cell`).**

Built with Next.js App Router, React 19, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis smooth scroll, Framer Motion, and Three.js WebGL interactive scenes—preserving the 10-screen KNOXX ZONE® Stitch design system across desktop and mobile viewports.

---

## Features & Architecture

- **10 Stitch UI Screens Integrated**: Intro counter & split-curtain loader, Hero showcase with Three.js polyhedron & pointer-reactive tilt, Featured Works asymmetric spreads, All Projects archive with live category filtering, reusable `/projects/[slug]` case study pages, Experiments Lab with hover preview swapping & interactive pointer-velocity canvas, About monolith section, Contact copy-to-clipboard, Footer with Back-to-Top, and full-screen mobile drawer navigation.
- **Verified Project Catalog (`data/projects.ts`)**: Single source of truth indexing real repositories, verified live deployments (`landwatch-tau.vercel.app`, `busitech-dmop-nine.vercel.app`, `smartfarmerportal.vercel.app`, `shiftsnc.vercel.app`, `tutionportal-omega.vercel.app`, `expense-orpin-psi.vercel.app`, `onlinecomplier-kappa.vercel.app`), and verified GitHub Release installers/APKs (`ClearOfficeViewer v2.0.0`, `Cinematic Music Player v1.5.0`).
- **Accessible Motion**: Respects `prefers-reduced-motion` across CSS transitions, GSAP ScrollTrigger, Lenis, Framer Motion, and Three.js.

## Directory Layout

- `app/` — Next.js App Router root layout, homepage (`/`), dynamic/static case study routes (`/projects/[slug]`), and `not-found.tsx`.
- `sections/` — Intro overlay, Hero, Featured Works, All Projects gallery, Experiments Lab, About, Contact, and Footer.
- `components/` — Responsive sticky header & mobile drawer, Lenis smooth scroll wrapper, Three.js WebGL stage, and Project Detail layout.
- `data/projects.ts` — Structured project & experiment catalog and creator metadata.
- `lib/projects.ts` — Lookup, filtering, and adjacent navigation helpers.
- `public/projects/` & `public/stitch/` — Verified project screenshots, release icons, editorial artwork, and SVG presentation mockups.
- `styles/globals.css` — Design tokens, animations, and accessibility styles.

## Adding a New Project

Open [`data/projects.ts`](data/projects.ts) and add a new `ProjectEntry` object to `PROJECTS`. Every view (`Featured Works`, `All Projects`, category counts, `/projects/[slug]`, and prev/next navigation) updates automatically.

## Environment Variables

No API keys or private credentials are required. See [`.env.example`](.env.example) if you want to set an optional `NEXT_PUBLIC_SITE_URL`.

## Local Development & Verification

```bash
git clone https://github.com/gameszoom325-cell/knoxx-zone-portfolio.git
cd knoxx-zone-portfolio

npm ci
npm run typecheck
npm run lint
npm run build
npm run dev       # http://localhost:3000
# or serve production build:
npm run start
```

## Deploying to Vercel

1. Push this repository to GitHub (`https://github.com/gameszoom325-cell/knoxx-zone-portfolio`).
2. Import the repository in [Vercel](https://vercel.com/new) using default Next.js settings (`npm run build`).
3. Deploy — all 15 routes (including every `/projects/[slug]`) pre-render as static pages out of the box.
