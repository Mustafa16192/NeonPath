import { Card } from "./ui/card";
import { Star } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "Sarah Chen",
    location: "Used in Barcelona",
    quote: "I used three phrases from the app in the first hour. People smiled and helped me more—it felt like a completely different trip.",
    rating: 5,
  },
  {
    name: "Marcus Williams",
    location: "Used in Tokyo",
    quote: "The AR overlays made me notice buildings and alleys I would have walked right past. Plus the language prompts saved me at every konbini.",
    rating: 5,
  },
  {
    name: "Emma Dubois",
    location: "Used in Paris",
    quote: "Finally, a tour that doesn't feel like everyone else's Instagram. The Left Bank walk took me to spots I never would have found on my own.",
    rating: 5,
  },
];

export function SocialProof() {
  return (
    <section className="py-24 sm:py-32 bg-neutral-900 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-white mb-4">What travelers are saying</h2>
          <p className="text-xl text-neutral-400">
            Real experiences from people exploring cities with NeonPath
          </p>
        </motion.div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-8 bg-neutral-950 border-neutral-800 hover:border-cyan-500/30 transition-all duration-300 h-full flex flex-col">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="size-5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                
                <p className="text-neutral-300 leading-relaxed mb-8 flex-1">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center gap-4 pt-6 border-t border-neutral-800">
                  <div className="size-12 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center text-white shadow-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white">{testimonial.name}</div>
                    <div className="text-sm text-neutral-500">{testimonial.location}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
