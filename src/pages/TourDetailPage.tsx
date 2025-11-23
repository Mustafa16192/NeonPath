import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Clock, MapPin, TrendingUp, Route, Calendar, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import type { Tour } from "../data/tours";
import { motion } from "motion/react";

type TourDetailPageProps = {
  tours: Tour[];
};

export function TourDetailPage({ tours }: TourDetailPageProps) {
  const { slug } = useParams();
  const navigate = useNavigate();

  const tour = useMemo(() => tours.find((t) => t.slug === slug), [slug, tours]);

  const metaPill =
    "inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 text-neutral-200";

  if (!tour) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center text-center p-10">
          <div>
            <p className="text-neutral-400 mb-4">Tour not found.</p>
            <Button onClick={() => navigate("/tours")}>Back to tours</Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Header />
      <main className="pt-32 md:pt-36 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Button
            variant="ghost"
            className="text-neutral-300 hover:text-white w-fit"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="mr-2 size-4" />
            Back
          </Button>

          <motion.section
            className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr] items-start"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-3xl border border-neutral-800">
                <img src={tour.image} alt={tour.title} className="w-full h-[360px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/40 to-transparent" />
                <div className="absolute bottom-6 left-6 flex items-center gap-3">
                  <Badge className="bg-neutral-900/80 text-white backdrop-blur-xl border-white/10">
                    <MapPin className="size-3 mr-1" />
                    {tour.city}
                  </Badge>
                  <Badge className="bg-cyan-500/20 border-cyan-500/50 text-cyan-100">
                    {tour.neighborhood}
                  </Badge>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <div className={metaPill}>
                    <Clock className="size-4 text-cyan-300" />
                    {tour.duration}
                  </div>
                  <div className={metaPill}>
                    <TrendingUp className="size-4 text-cyan-300" />
                    {tour.difficulty}
                  </div>
                  <div className={metaPill}>
                    <Route className="size-4 text-cyan-300" />
                    {tour.distance}
                  </div>
                  <div className={metaPill}>
                    <Calendar className="size-4 text-cyan-300" />
                    Best at {tour.bestTime}
                  </div>
                </div>

                <div>
                  <h1 className="text-4xl font-semibold mb-3">{tour.title}</h1>
                  <p className="text-neutral-400 text-lg">{tour.description}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {tour.languageFocus.map((tag) => (
                    <Badge
                      key={tag}
                      className="bg-white/5 text-white border-white/10 backdrop-blur-xl rounded-full"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3 flex-wrap">
                  <Button
                    className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white"
                    onClick={() => navigate(`/tours/${tour.slug}#start`)}
                  >
                    Start this walk
                  </Button>
                  <Button
                    variant="outline"
                    className="bg-white/5 text-white border-white/10"
                    onClick={() => navigate("/tours")}
                  >
                    See all tours
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="bg-neutral-900 border-neutral-800">
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-4 text-cyan-400" />
                    <span className="text-neutral-300 text-sm">Route stops</span>
                  </div>
                  <div className="space-y-3">
                    {tour.stops.map((stop) => (
                      <div
                        key={stop.name}
                        className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/40 transition"
                      >
                        <div className="text-white font-medium">{stop.name}</div>
                        <div className="text-neutral-400 text-sm">{stop.blurb}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className="bg-neutral-900 border-neutral-800">
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="size-4 text-cyan-400" />
                    <span className="text-neutral-300 text-sm">What’s happening</span>
                  </div>
                  <ul className="space-y-3">
                    {tour.events.map((event) => (
                      <li
                        key={event}
                        className="p-3 rounded-2xl bg-white/5 border border-white/5 text-neutral-300"
                      >
                        {event}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </div>
          </motion.section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
