import { Navigation, Languages } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";

const features = [
  {
    icon: Navigation,
    title: "Tours that live on the street, not in a guidebook",
    description: "Every walk is carefully curated to take you through neighborhoods at a comfortable pace. AR overlays appear directly on buildings and landmarks as you approach them, revealing stories, architectural details, and what's happening right now. No more switching between apps or squinting at maps—just look up and walk.",
    image: "https://images.unsplash.com/photo-1613539266165-e444d4d3c977?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjB3YWxraW5nJTIwY2l0eSUyMHN0cmVldHxlbnwxfHx8fDE3NjM4ODg2NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    accentColor: "cyan",
  },
  {
    icon: Languages,
    title: "Language help exactly when you need it",
    description: "Forget random vocabulary drills. Our AI language coach surfaces phrases based on where you are and what you're actually doing—ordering at a café, asking for directions, or chatting with a shopkeeper. Each phrase is short, practical, and designed for you to use immediately with confidence.",
    image: "https://images.unsplash.com/photo-1638447841552-8194177a5536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBwaG9uZSUyMG5hdmlnYXRpb258ZW58MXx8fHwxNzYzODg4NjcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    accentColor: "coral",
  },
];

export function KeyFeatures() {
  return (
    <section className="py-24 sm:py-32 bg-neutral-900 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-32">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isEven = index % 2 === 0;
            
            return (
              <motion.div 
                key={index} 
                className={`grid gap-12 lg:gap-20 items-center ${isEven ? 'lg:grid-cols-[1fr,1.2fr]' : 'lg:grid-cols-[1.2fr,1fr]'}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                {/* Text content */}
                <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                  <motion.div 
                    className={`inline-flex items-center justify-center rounded-2xl p-4 mb-8 ${
                      feature.accentColor === 'cyan' 
                        ? 'bg-cyan-500/10 border border-cyan-500/20' 
                        : 'bg-[#FF6B6B]/10 border'
                    }`}
                    style={feature.accentColor === 'coral' ? { 
                      backgroundColor: 'rgba(255, 107, 107, 0.1)',
                      borderColor: 'rgba(255, 107, 107, 0.2)'
                    } : {}}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon className={`size-8 ${
                      feature.accentColor === 'cyan' 
                        ? 'text-cyan-400' 
                        : ''
                    }`}
                    style={feature.accentColor === 'coral' ? { color: '#FF6B6B' } : {}}
                    />
                  </motion.div>
                  
                  <h2 className="text-white mb-6">{feature.title}</h2>
                  <p className="text-lg text-neutral-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                
                {/* Image */}
                <motion.div 
                  className={isEven ? 'lg:order-2' : 'lg:order-1'}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <div className="relative group">
                    <div className={`absolute -inset-1 bg-gradient-to-tr ${
                      feature.accentColor === 'cyan'
                        ? 'from-cyan-500/50 to-teal-500/50'
                        : 'from-[#FF6B6B]/50 to-[#FF8C6B]/50'
                    } rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    ></div>
                    <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                      <ImageWithFallback 
                        src={feature.image}
                        alt={feature.title}
                        className="w-full h-[500px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/50 to-transparent" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
