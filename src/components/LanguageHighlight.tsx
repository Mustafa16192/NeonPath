import { Sparkles, Volume2 } from "lucide-react";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";

const examplePhrases = [
  { phrase: "Could we sit outside?", context: "At a café" },
  { phrase: "Where is the nearest metro stop?", context: "Getting around" },
  { phrase: "Is there a local dish you recommend?", context: "Ordering food" },
  { phrase: "What time does the show start?", context: "Events & nightlife" },
];

export function LanguageHighlight() {
  return (
    <section className="py-24 sm:py-32 bg-gradient-to-b from-neutral-900 to-neutral-950 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-[120px]" 
           style={{ background: 'radial-gradient(circle, rgba(255, 107, 107, 0.1), transparent)' }} />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          {/* Left column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 px-4 py-2 mb-8">
              <Sparkles className="size-4" style={{ color: '#FF6B6B' }} />
              <span className="text-sm text-neutral-300">AI Language Coach</span>
            </div>
            
            <h2 className="text-white mb-6">Learn phrases you'll actually use</h2>
            <p className="text-xl text-neutral-400 leading-relaxed mb-6">
              Forget random vocabulary drills like "the apple is red." Our AI coach knows where you are, what you're doing, and surfaces the exact phrases you need for today, in this neighborhood, for this situation.
            </p>
            <p className="text-lg text-neutral-500 leading-relaxed">
              Whether you're ordering coffee, asking for directions, or chatting with a shopkeeper, you'll have the right words at the right moment. Context isn't just helpful—it's everything.
            </p>
          </motion.div>
          
          {/* Right column - Phrase examples */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              {examplePhrases.map((item, index) => (
                <motion.div 
                  key={index}
                  className="bg-neutral-900/80 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <p className="text-lg text-white flex-1">{item.phrase}</p>
                    <Badge 
                      variant="outline" 
                      className="shrink-0 border-[#FF6B6B]/30"
                      style={{ 
                        backgroundColor: 'rgba(255, 107, 107, 0.1)', 
                        borderColor: 'rgba(255, 107, 107, 0.3)', 
                        color: '#FF6B6B' 
                      }}
                    >
                      {item.context}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                      <Volume2 className="size-4" />
                      Listen
                    </button>
                    <div className="size-1 rounded-full bg-neutral-700"></div>
                    <button className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                      Practice
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Floating indicator */}
            <motion.div 
              className="absolute -right-6 -top-6 rounded-2xl p-5 shadow-2xl"
              style={{ background: 'linear-gradient(135deg, #FF6B6B, #FF8C6B)' }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Sparkles className="size-8 text-white" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
