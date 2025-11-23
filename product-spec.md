# NeonPath – Product Spec

_Last updated: 2025-11-23_  
_Status: Draft v0.3 – Synced to current landing page design_

---

## 1. Product Overview

### 1.1 One-line

**NeonPath is a dark-mode travel companion that blends curated AR walking tours with a context-aware language coach, so travelers can explore cities like a local—one AR walk at a time.**

### 1.2 Hero paragraph (matches current design)

City guides shouldn’t feel like spreadsheets. NeonPath gives you **curated AR walking routes** in the world’s most walkable neighborhoods, with overlays that explain what you’re seeing and what’s happening around you. At the same time, a **context-aware language coach** surfaces short, practical phrases you can actually try with locals. Put your headphones in, follow the glowing path, and let the city—and your language—come alive.

### 1.3 Problem

Most travelers who want immersive, local experiences end up with:

- Generic top-10 lists from blogs and review sites  
- Flat map pins that don’t feel like the real city  
- Language apps that teach random phrases they’ll never say on the street  

Result: they bounce between multiple apps, keep their eyes glued to their phone, and still feel like obvious tourists.

### 1.4 Solution

NeonPath brings exploration and language into a single, polished experience:

- **AR night walks** that guide you through real streets with neon-style overlays on buildings, squares, and venues.
- **Just-in-time language prompts** that suggest phrases based on where you are and what you’re doing.
- **Live-ish city context** that highlights events happening now or within the next few days along your path.

---

## 2. Core Feature Pillars (MVP)

1. **AR Walkable Tours**
   - Curated city routes optimized for 45–120 minute walks.
   - AR overlays for buildings, POIs, and viewpoints.
   - Animated guidance: pulsing path, subtle turn indicators.
   - Event markers on venues with tonight/soon information.

2. **AI Language Coach**
   - Scenario-based phrase packs (ordering, directions, transit, small talk).
   - Context-triggered prompts at relevant stops on the walk.
   - Simple listen-and-repeat flow with clean cards.

3. **Explore Shell**
   - Browse tours by city, duration, difficulty, theme.
   - Tour detail pages with route preview and language focus.
   - “Phrases for tonight” surfacing useful language before you step out.

---

## 3. Target Users & Scenarios

### 3.1 Primary User – Night & Neighborhood Explorer

- 22–40 years old, comfortable with tech.
- Loves walking, night city energy, and feeling “in the neighborhood.”
- Currently hacks together Google Maps, TikTok/IG, and Duolingo.

### 3.2 Secondary User – Digital Nomad

- 2–6 weeks in a city.
- Uses NeonPath for first few nights and then to discover new areas/events.
- Cares about repeatable routes and café/bar language skills.

### 3.3 Example Scenarios

1. **Landing in Barcelona**
   - Opens NeonPath, sees “Gothic Quarter First Night Walk.”
   - Checks duration/difficulty, taps “Start walk.”
   - Follows AR path through alleys, learns tap-friendly phrases for ordering tapas.

2. **Friday in Tokyo**
   - Browses “Shibuya Night Walk.”
   - Sees highlights and events tonight.
   - Uses language cards at a bar and on the street to ask simple questions.

3. **Sunday in Paris**
   - Selects “Left Bank & Latin Quarter.”
   - Gets AR overlays on bookshops, cafés, and river spots.
   - Practices phrases for ordering, paying, and asking for local recommendations.

---

## 4. Product Principles

1. **Dark by default, never muddy** – Always maintain strong contrast, legibility, and clean grids.
2. **Polish over clutter** – Every component (hero, cards, buttons) should look intentional and refined.
3. **Motion as guidance** – Animations indicate direction, hierarchy, or state; they’re never random flair.
4. **Street-safe design** – Assume the user is walking and distracted; keep interactions simple and large.
5. **Confidence in small steps** – Focus on the next turn, the next phrase, the next decision.

---

## 5. Brand, Tone & Copy

### 5.1 Name & Feel

- Name: **NeonPath**
- Visual metaphor: neon reflections on wet pavement, subtle grid lines, soft glows.
- Not cyberpunk; grounded in real cities, with a hint of sci-fi polish.

### 5.2 Voice & Tone

- Calm, confident, quietly excited.
- Observant and concrete (what you see, hear, feel).
- Never shaming: we celebrate attempts to speak, not fluency.

**Examples:**

- “Follow the path towards the square—this street opens into a late-night meeting place for locals.”
- “Use this phrase when you order. It’s friendly and very common here.”

---

## 6. Visual Design Guidelines (Aligned to Current Landing Page)

### 6.1 Color & Surfaces

- Background:
  - Main page: very dark gradient (`#020617` → `#020617` with subtle cyan/orange glows).
  - Hero uses a faint grid pattern to suggest maps/streets.
- Surfaces:
  - Cards: dark charcoal (`#0B1120`) with soft border (`rgba(148, 163, 184, 0.4)`).
  - Highlight panels (stats, language coach cards): slightly brighter surfaces.
- Accents:
  - Primary: Electric teal / cyan (`#06B6D4` / `#22D3EE`).
  - Secondary: Soft coral or warm orange for events and alerts.
- Text:
  - Primary: near-white (`#F9FAFB`).
  - Secondary: muted (`#9CA3AF`).

### 6.2 Typography & Hierarchy

- Fonts: modern sans-serif, slightly condensed for headings.
- Scale (desktop reference):
  - Nav links: 14–16px.
  - Hero badge text: 12–14px.
  - Hero H1: 44–48px, bold.
  - Hero subtitle: 16–18px, normal.
  - Section headings: 28–32px.
  - Body: 16px, 1.5 line height.
- Rules:
  - Every major section begins with a visible heading.
  - On scroll, user should always be able to name the section in 1–2 words.

### 6.3 Component Polish

**Nav bar**

- Left: NeonPath logo (glyph + wordmark).
- Center/right: links (Cities, How it works, Stories), language switch (optional), “Get the app” button.
- Dark-transparent background; slight blur on scroll.

**Hero**

- Layout: Two columns (text left, phone mock right) on desktop; stacked on mobile.
- Elements:
  - Top pill / tag: e.g., “New in Barcelona & Tokyo”.
  - H1: “Explore cities like a local, one AR walk at a time.”
  - Subcopy (1–2 lines).
  - CTA group:
    - Primary: “Start exploring”.
    - Secondary: “View tours”.
  - Metrics row under CTAs (3 small stat cards), e.g.:
    - “50+ cities”
    - “12 languages”
    - “8k+ walks completed”

**Stat cards**

- Small pill-like surfaces, icon + number + label.
- Hover: subtle raise and glow.

**Feature cards**

- Icons within rounded squares, soft glows, clear headings.
- Uniform height with consistent spacing and alignment.

**Tour cards**

- Photo header with subtle gradient overlay and city name.
- Title, short description, meta pills (duration, difficulty).
- CTA: “View details” with arrow icon.
- Hover: lift + glow + slight zoom on image.

**Language coach cards**

- Chat-style or stacked cards with:
  - Phrase text.
  - Small label (“Ordering”, “Ask for directions”).
  - Status (Saved / Practiced).
- Option to show “Play” icon for audio.

**Testimonial cards**

- Star rating row.
- Quote, name, city (avatar optional).
- Background surface slightly brighter than page.

**FAQ accordions**

- Full-width list; each item has:
  - Question text.
  - Chevron icon that rotates.
  - Expanded answer on open.
- Animation: smooth height/opacity transition.

**Footer**

- Multi-column layout:
  - Product, Company, Account (or similar).
- Social icons row.
- Thin top border and very subtle glow behind.

---

## 7. Motion & Animation

- Hero gradient: very slow ambient shift; no harsh flashes.
- Phone mock: gentle 3–5 px float loop.
- Buttons:
  - Hover: background brightens, slight scale/translate, inner shadow.
- Cards:
  - Fade + slide-up on scroll into view (respect reduced motion).
- FAQ:
  - Expand/collapse with 150–200ms ease animation.

---

## 8. Information Architecture & Pages (Marketing Site)

### 8.1 Landing Page – Current Sections

1. **Sticky Nav Bar**
   - Logo, navigation links, “Get the app” button.

2. **Hero**
   - Pill/tag (e.g., “Now walking in 50+ cities”).
   - H1: “Explore cities like a local, one AR walk at a time.”
   - Subheadline (1–2 lines).
   - CTA row: “Start exploring” (primary), “View tours” (secondary).
   - Metrics row: cities, languages, walks completed.
   - Phone mock with AR UI and small language prompt overlay.

3. **Three-Column Feature / How It Works Section**
   - Heading: “Walk with guidance that feels local.”
   - Three cards (examples):
     - “Curated AR routes” – short description.
     - “Follow the glowing path” – short description.
     - “Speak with confidence” – short description.

4. **Immersive City Visual Section #1**
   - Large image of people walking city streets.
   - Heading & copy overlay explaining “See the city in motion / on foot.”

5. **Immersive City Visual Section #2**
   - Large close-up of phone navigating.
   - Copy about using the app in-hand.

6. **Featured Tours / Cities**
   - Heading: “Start with these night walks.”
   - Three tour cards (Barcelona, Tokyo, Paris) with:
     - City, tour name.
     - Duration, difficulty.
     - “View details” buttons.
   - CTA button centered below: “Explore all tours”.

7. **Language Coach Highlight**
   - Heading: something like “Learn phrases you’ll actually use.”
   - Left column: text describing situational phrases.
   - Right column: UI-like language cards (phrases on dark panels with bright accent).

8. **Testimonials**
   - Heading: “What travelers are saying.”
   - Three testimonial cards with stars, quote, name.

9. **FAQ**
   - Heading: “Questions before your first walk?”
   - Accordion questions (4–6).

10. **Footer**
   - Columns: Product, Company, Account.
   - Social links (icons).
   - Copyright line.

---

## 9. Tours List Page (Spec to Design Next)

Use the same visual language (dark background, glowing accents, polished cards):

- Header with city name.
- Filter chips and dropdown(s) above a grid of tour cards.
- Optional small stat row (“3 walks in Barcelona tonight”).
- CTA to switch city or go back to main landing.

---

## 10. Tour Detail Page (Spec to Design Next)

Aligned visually to landing:

- Hero with photo, gradient overlay, title, city, neighborhood, duration, difficulty.
- “Start this walk” CTA prominently visible.
- Sections for route overview, what you’ll see, language focus, typical events, practical info, reviews.

---

## 11. Usage Notes

- This spec is now **anchored to the current Figma landing page**; any future layout changes should be reflected here.
- When prompting design or code tools, reference:
  - Dark neon theme.
  - Hero H1 line (“Explore cities like a local, one AR walk at a time.”).
  - Section order from the “Landing Page – Current Sections” list.
  - Emphasis on polished components with clear headings in every section.
