import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import type { Tour } from "../data/tours";
import { motion } from "motion/react";
import { Clock, MapPin, TrendingUp, ArrowRight, Sparkles } from "lucide-react";

type ToursPageProps = {
  tours: Tour[];
};

const durations = ["<1 hr", "1–2 hr", "2+ hr"] as const;
const difficultyLevels = ["Easy", "Moderate"] as const;

export function ToursPage({ tours }: ToursPageProps) {
  const navigate = useNavigate();
  const [durationFilter, setDurationFilter] = useState<(typeof durations)[number] | "all">("all");
  const [difficultyFilter, setDifficultyFilter] = useState<(typeof difficultyLevels)[number] | "all">(
    "all",
  );

  const filtered = useMemo(() => {
    return tours.filter((tour) => {
      const durationMatch =
        durationFilter === "all" ||
        (durationFilter === "<1 hr" && tour.duration.startsWith("0")) ||
        (durationFilter === "1–2 hr" && tour.duration.toLowerCase().includes("1")) ||
        (durationFilter === "2+ hr" && tour.duration.toLowerCase().includes("2"));
      const difficultyMatch = difficultyFilter === "all" || tour.difficulty === difficultyFilter;
      return durationMatch && difficultyMatch;
    });
  }, [tours, durationFilter, difficultyFilter]);

  const filterButtonBase =
    "h-10 px-4 text-sm rounded-full border transition-colors font-semibold tracking-tight";

  return (
    <div className="min-h-screen bg-neutral-950">
      <Header />

      <main className="pt-32 md:pt-36 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 px-4 py-2 mb-4">
              <Sparkles className="size-4 text-cyan-400" />
              <span className="text-sm text-neutral-300">Pick your walk</span>
            </div>
            <h1 className="text-white text-4xl sm:text-5xl font-semibold tracking-tight mb-3">
              Browse curated AR walking tours
            </h1>
            <p className="text-neutral-400 text-lg max-w-3xl">
              Filter by time and difficulty, then jump into a route. Every card links to a full tour
              detail page so no path ends in a dead end.
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center gap-3 mb-10">
            <span className="text-sm text-neutral-400 mr-1">Duration</span>
            {["all", ...durations].map((dur) => {
              const active = durationFilter === dur;
              return (
                <Button
                  key={dur}
                  variant={active ? "default" : "outline"}
                  className={`${filterButtonBase} ${
                    active
                      ? "bg-gradient-to-r from-cyan-500 to-teal-500 text-white border-0"
                      : "border-neutral-800 text-white bg-white/5 hover:border-cyan-500/40"
                  }`}
                  onClick={() => setDurationFilter(dur as any)}
                >
                  {dur}
                </Button>
              );
            })}

            <span className="text-sm text-neutral-400 ml-4 mr-1">Difficulty</span>
            {["all", ...difficultyLevels].map((level) => {
              const active = difficultyFilter === level;
              return (
                <Button
                  key={level}
                  variant={active ? "default" : "outline"}
                  className={`${filterButtonBase} ${
                    active
                      ? "bg-gradient-to-r from-cyan-500 to-teal-500 text-white border-0"
                      : "border-neutral-800 text-white bg-white/5 hover:border-cyan-500/40"
                  }`}
                  onClick={() => setDifficultyFilter(level as any)}
                >
                  {level}
                </Button>
              );
            })}
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((tour, idx) => (
              <motion.div
                key={tour.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Card className="overflow-hidden bg-neutral-900 border-neutral-800 hover:border-cyan-500/50 transition-all duration-300 group h-full flex flex-col min-h-[480px]">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={tour.image}
                      alt={`${tour.city} - ${tour.title}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-neutral-950/80 text-white backdrop-blur-xl border-white/10">
                        <MapPin className="size-3 mr-1" />
                        {tour.city}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col flex-1">
                    <div className="flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-2">
                        <h3 className="text-white text-lg">{tour.title}</h3>
                        <p className="text-neutral-400 leading-relaxed min-h-[64px]">
                          {tour.description}
                        </p>
                      </div>
                    <div className="flex items-center gap-4 text-sm text-neutral-500 pb-4">
                        <div className="flex items-center gap-1.5">
                          <Clock className="size-4" />
                          <span>{tour.duration}</span>
                        </div>
                        <div className="size-1 rounded-full bg-neutral-700" />
                        <div className="flex items-center gap-1.5">
                          <TrendingUp className="size-4" />
                          <span>{tour.difficulty}</span>
                        </div>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      className="w-full mt-3 border-neutral-700 bg-neutral-800/50 text-white hover:bg-neutral-800 hover:border-cyan-500/50 group/btn"
                      onClick={() => navigate(`/tours/${tour.slug}`)}
                    >
                      View details
                      <ArrowRight className="ml-2 size-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
