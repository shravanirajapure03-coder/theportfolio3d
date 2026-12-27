# Akshay Sunil Bhor — Next-Generation AI/ML Resume & Portfolio (2026)

Interactive, 4D-inspired digital resume and portfolio paired with a static, ATS-friendly, pure-white 2-page PDF resume (`public/Akshay_Sunil_Bhor_Resume_2026.pdf`). Built with React, TypeScript, Vite, Tailwind CSS 4, and Motion.

## Key Features

- **Interactive Digital Resume (Deep Navy `#080D18` Theme):**
  - Electric Blue (`#477BFF`), Cyan (`#38D5E8`), and Soft Violet (`#9B87FF`) palette with layered glass panels, subtle holographic borders, animated perspective engineering grid, and mouse-responsive lighting.
  - Interactive 3D depth-based profile card (`perspective`, `transform-style: preserve-3d`, `rotateX`/`rotateY`, floating skill labels) featuring Akshay's real portrait (`/assets/akshay-profile.webp`).
  - **Filterable Project Experience** (`All`, `AI & Gen AI`, `IoT & Embedded`, `Computer Vision`, `Full-Stack`) with original SVG concept artwork and full case-study modals.
  - **Education & 2026 Timeline** highlighting B.Tech CSE (AI) at NIAT × ALARD University, Pune, plus digital-only campus photography.
  - **Technical Skills** organized into 6 clean domain cards (no fabricated proficiency bars or percentages).
  - **3D Certificate Showcase** with inline modal preview and direct links to unaltered original certificate PDFs/WebP.
  - **Full accessibility**: semantic HTML, visible focus states, keyboard Escape/Tab focus traps, and `prefers-reduced-motion` support.
- **Static ATS-Friendly White PDF Resume:**
  - Downloadable directly at `/Akshay_Sunil_Bhor_Resume_2026.pdf` (2 balanced A4 pages, pure white background, navy typography, restrained blue accents, clickable links, selectable text).
  - Built-in **ATS Resume Preview** modal with direct **Print / Save PDF** (`@media print` rules).

## Install & Run

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build & Preview

```bash
npm run build      # TypeScript check (tsc -b) + Vite production build into dist/
npm run preview    # Serve dist/ locally
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**, Build command: `npm run build`, Output directory: `dist`.
4. Deploy. No environment variables or backend services are required.

## Updating Content

- Personal details, education, skills, projects, timeline, and verified certifications live in `src/data.ts`.
- Original SVG project concept artwork lives in `src/components/art/index.tsx`.
- Verified assets live in `public/assets/` and the static downloadable PDF is `public/Akshay_Sunil_Bhor_Resume_2026.pdf`.
- All shortened `lnkd.in` project links are preserved exactly as supplied.
