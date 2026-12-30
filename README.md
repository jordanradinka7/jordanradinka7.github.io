# Jordan Radinka Tadeo — UI/UX Designer & Product Manager Portfolio

Portfolio website built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion (`prefers-reduced-motion` aware)
- **Icons:** Lucide React
- **Linting:** Oxlint

## Project Structure

```text
public/
  Jordan-UIUX-CV.pdf        # Downloadable resume PDF
  images/                   # Portfolio hero & case study assets
src/
  components/               # Modular section & detail page components
  data/portfolioData.ts     # Case studies, work experience, process & stack data
  utils/scroll.ts           # Smooth section scroll helper
  App.tsx                   # Main app shell & SPA route state
  index.css                 # Theme tokens & base styles
```

## Scripts

```bash
pnpm install        # or npm install
pnpm dev            # Start local dev server
pnpm build          # Typecheck (tsc -b) & build production bundle
pnpm lint           # Run oxlint
pnpm preview        # Preview production build
```
