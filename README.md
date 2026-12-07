# Bilal Choudhary — Product, Growth & AI

Personal portfolio for Bilal Choudhary, focused on 0-to-1 product discovery, growth & funnel analytics, product strategy, and AI-assisted product development.

## Stack

- Next.js 16 + React 19
- TypeScript
- Tailwind CSS 4

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available commands

```bash
npm run dev
npm run lint
npm run build
npm run start
npm run build:resume
```

## Project structure

- `src/app` — application shell, homepage and static case-study routes
- `src/components/vcard` — active vCard tabs, sidebar, and navigation
- `src/components/ui` — shared UI utilities (`Reveal`)
- `src/data/projects.ts` — typed case-study content, experience, skills, and profile data
- `src/app/work/[slug]` — generated case-study pages for the portfolio projects
- `public/project-previews` — home page UI screenshots used for project media
- `public/Resume.pdf` — single synchronized resume PDF
- `resumes/templates` — single resume template (`modern_clean.html`), data (`data/pm_resume.json`), and build script (`build.mjs`) that regenerates `public/Resume.pdf`

## Case studies

- `/work/handovr`
- `/work/finassist`
- `/work/netflix-strategy`
- `/work/productlens`
- `/work/bizguide-ai`
- `/work/karobarkit`
- `/work/zomato-restaurant-intelligence`
- `/work/dinescope-marketplace-intelligence`
- `/work/ai-business-analytics-studio`
- `/work/crm-pro`
- `/work/invoice-intelligence`

Set `NEXT_PUBLIC_SITE_URL` in production so metadata and Open Graph URLs resolve to the deployed origin.
