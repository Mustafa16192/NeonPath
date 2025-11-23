import { Map, Smartphone, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: Map,
    title: "Pick a city and a curated walking route",
    description: "Choose a walk that matches your time, mood, and energy.",
  },
  {
    icon: Smartphone,
    title: "Follow AR overlays on the street",
    description: "See buildings, stories, and events layered on the real world as you walk.",
  },
  {
    icon: MessageCircle,
    title: "Use local phrases in real interactions",
    description: "Get short, practical phrases you can use with locals on the spot.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-neutral-950 relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-white mb-4">How NeonPath works</h2>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            Three simple steps to exploring cities with confidence
          </p>
        </motion.div>
        
        <div className="grid gap-16 md:grid-cols-3 relative">
          {/* Connection lines */}
          <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
          
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={index} 
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="flex flex-col items-center text-center">
                  {/* Icon circle with glow */}
                  <div className="relative mb-8">
                    <motion.div 
                      className="absolute inset-0 bg-cyan-500/30 rounded-full blur-2xl"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.5
                      }}
                    />
                    <div className="relative bg-gradient-to-br from-cyan-500 to-teal-500 rounded-2xl p-8 shadow-2xl shadow-cyan-500/25 border border-cyan-400/20">
                      <Icon className="size-10 text-white" />
                    </div>
                    {/* Step number */}
                    <div className="absolute -top-3 -right-3 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-full size-10 flex items-center justify-center shadow-lg border-2 border-neutral-950">
                      <span className="text-sm text-white">{index + 1}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-white mb-4">{step.title}</h3>
                  <p className="text-neutral-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
