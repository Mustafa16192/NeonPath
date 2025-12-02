# Lantern - Project Context for Gemini

## Project Overview
**Lantern** is a dark-mode, AR-inspired marketing site for a travel companion app. It features curated AR walking tours blended with a context-aware language coach.
- **Aesthetic:** Dark, neon-style overlays, "cyberpunk but grounded," high contrast.
- **Core Features (MVP):** AR Walkable Tours, AI Language Coach, Explore Shell.

## Tech Stack
- **Framework:** React (v18) + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS (inferred from `index.css` and usage of `clsx`/`tailwind-merge`), `lucide-react` for icons.
- **UI Components:** Headless UI primitives from Radix UI (`@radix-ui/*`) combined with custom styling (shadcn/ui pattern likely).
- **Animation:** `motion` (framer-motion)
- **Routing:** `react-router-dom`

## Project Structure
- **`src/`**: Root source directory.
  - **`components/`**:
    - **`ui/`**: Reusable low-level UI components (buttons, dialogs, etc.), likely based on shadcn/ui + Radix.
    - **`figma/`**: Specific components exported or inspired by Figma designs.
    - **High-level components**: `Hero.tsx`, `FeaturedTours.tsx`, etc., representing page sections.
  - **`pages/`**: Route components (`Landing`, `ToursPage`, `TourDetailPage`).
  - **`data/`**: Static data files (e.g., `tours.ts`).
  - **`guidelines/`**: Project-specific AI guidelines.
  - **`styles/`**: Global styles (`globals.css`).
- **`product-spec.md`**: Detailed product specifications, design principles, and feature pillars.
- **`public/`**: Static assets.

## Key Commands
- **Install Dependencies:** `npm install`
- **Start Dev Server:** `npm run dev`
- **Build for Production:** `npm run build`
- **Preview Production Build:** `npm run preview`

## Development Conventions
- **Design Principles:**
  - **Dark by default:** maintain strong contrast.
  - **Polish over clutter:** intentional and refined components.
  - **Motion as guidance:** animations should indicate direction or state.
- **Component Architecture:**
  - UI primitives in `src/components/ui` separate from feature-specific components.
  - Feature components often map to landing page sections (e.g., `Hero`, `SocialProof`).
- **Routing:** All navigation CTAs should route via `react-router-dom`.
- **Deployment:** Configured for Vercel (detects Vite, build command `npm run build`, output `build`).
