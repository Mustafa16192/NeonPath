# NeonPath

A dark, AR-inspired marketing site for NeonPath (Vite + React + Tailwind-style utilities).

## Getting Started
1. Install dependencies: `npm install`
2. Dev server: `npm run dev`
3. Production build: `npm run build`
4. Preview build locally: `npm run preview`

## Project Structure
- `src/` – React components and pages (`Landing`, `Tours`, `TourDetail`), shared data in `src/data/tours.ts`.
- `src/components` – UI sections (Hero, FeaturedTours, Header, etc.) plus UI primitives.
- `src/pages` – Routed pages used by React Router.
- `index.css` – Base styles (Tailwind preset + custom globals).
- `vite.config.ts` – Vite config.

## GitHub + Vercel Deployment
1. Push this project to GitHub.
2. In Vercel, “Import Project” from GitHub.
   - Framework: detect Vite
   - Build Command: `npm run build`
   - Output Directory: `build`
3. Deploy. Vercel will build on every push to your default branch and provide preview URLs for PRs.
4. (Optional) Add a custom domain in Vercel’s dashboard.

## Local Production Preview
After `npm run build`, run `npm run preview` to serve the built `build/` directory.

## Notes
- Active nav states use brand cyan/teal accents from the spec.
- All nav CTAs route via React Router (`/`, `/tours`, `/tours/:slug`).
