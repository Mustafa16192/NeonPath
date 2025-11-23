import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Clock, TrendingUp, MapPin, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import type { Tour } from "../data/tours";
import { useNavigate } from "react-router-dom";

type FeaturedToursProps = {
  tours: Tour[];
};

export function FeaturedTours({ tours }: FeaturedToursProps) {
  const navigate = useNavigate();
  return (
    <section id="tours" className="py-24 sm:py-32 bg-neutral-950 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-[150px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-white mb-4">Start with these cities</h2>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            More cities are coming soon. We're starting where walkable neighborhoods meet rich street life.
          </p>
        </motion.div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tours.slice(0, 3).map((tour, index) => (
            <motion.div
              key={tour.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden bg-neutral-900 border-neutral-800 hover:border-cyan-500/50 transition-all duration-300 group h-full flex flex-col min-h-[480px]">
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback 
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
                      <div className="size-1 rounded-full bg-neutral-700"></div>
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
        
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white shadow-lg shadow-cyan-500/25"
            onClick={() => navigate("/tours")}
          >
            Browse all tours
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
