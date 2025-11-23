export type Tour = {
  slug: string;
  city: string;
  title: string;
  duration: string;
  difficulty: string;
  image: string;
  description: string;
  highlight: string;
  neighborhood: string;
  distance: string;
  bestTime: string;
  languageFocus: string[];
  stops: { name: string; blurb: string }[];
  events: string[];
};

export const tours: Tour[] = [
  {
    slug: "gothic-quarter-first-day-walk",
    city: "Barcelona",
    title: "Gothic Quarter First Day Walk",
    duration: "1.5 hr",
    difficulty: "Easy",
    distance: "2.8 km",
    bestTime: "Late afternoon",
    neighborhood: "Gothic Quarter & El Born",
    image:
      "https://images.unsplash.com/photo-1701210797781-7acb50a9895b?auto=format&fit=crop&w=1200&q=80",
    description:
      "Medieval streets, hidden squares, and the best introduction to Barcelona's old heart.",
    highlight: "Street markets and live events this week",
    languageFocus: ["Café asks", "Directions", "Small talk"],
    stops: [
      { name: "Plaça Reial", blurb: "Arcades, cafés, perfect first stop to warm up phrases." },
      { name: "Carrer del Bisbe", blurb: "Gothic bridge sightline with short local legend overlay." },
      { name: "Santa Maria del Mar", blurb: "Façade overlay + phrase card for respectful questions." },
      { name: "El Born Market", blurb: "Live events badge plus food ordering phrases." },
    ],
    events: ["Street music 6–8p", "Night market Thursday", "Guided interior tours available"],
  },
  {
    slug: "shibuya-night-walk",
    city: "Tokyo",
    title: "Shibuya Night Walk",
    duration: "2 hr",
    difficulty: "Moderate",
    distance: "3.4 km",
    bestTime: "After sunset",
    neighborhood: "Shibuya & backstreets",
    image:
      "https://images.unsplash.com/photo-1617581219723-68d352f989e7?auto=format&fit=crop&w=1200&q=80",
    description: "Neon-lit crossings, hidden izakayas, and the rhythm of Tokyo after dark.",
    highlight: "Language cues for izakaya ordering",
    languageFocus: ["Ordering food/drinks", "Transit asks", "Polite requests"],
    stops: [
      { name: "Shibuya Crossing", blurb: "AR arrows to best viewing spots + quick facts." },
      { name: "Center Gai", blurb: "Snack bar overlays with price hints and ordering phrases." },
      { name: "Nonbei Yokocho", blurb: "Tiny alley bars with phrase prompts for seating politely." },
      { name: "Shibuya Sky", blurb: "Viewpoint info + night photography tips." },
    ],
    events: ["Live DJ set nearby 9p", "Late-night ramen rec", "Rain-safe indoor detour"],
  },
  {
    slug: "left-bank-latin-quarter",
    city: "Paris",
    title: "Left Bank & Latin Quarter",
    duration: "1 hr",
    difficulty: "Easy",
    distance: "2.1 km",
    bestTime: "Golden hour",
    neighborhood: "Left Bank",
    image:
      "https://images.unsplash.com/photo-1710505736995-d29a37efdc0c?auto=format&fit=crop&w=1200&q=80",
    description: "Bookshops, cafés, and cobblestones—Paris at its most charming.",
    highlight: "Best before sunset",
    languageFocus: ["Café seating", "Asking for recommendations", "Polite thanks"],
    stops: [
      { name: "Shakespeare & Company", blurb: "Bookshop overlay + quiet-voice reminder." },
      { name: "Seine riverbank", blurb: "Route cues for scenic stroll + vendor phrases." },
      { name: "Panthéon view", blurb: "Context card on history with short Q&A phrases." },
      { name: "Rue Mouffetard", blurb: "Food market with sample ordering prompts." },
    ],
    events: ["Street market Saturday", "Evening jazz nearby", "Sunset photo spot"],
  },
];
