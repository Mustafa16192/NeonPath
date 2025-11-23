import { Button } from "./ui/button";
import { ArrowRight, MapPin, Sparkles, Clock, Info } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

export function Hero() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-neutral-950">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/30 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(255, 107, 107, 0.3), transparent)' }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 sm:pt-40 sm:pb-32 lg:px-8 lg:pt-48 lg:pb-40">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Left column - Text content */}
          <motion.div 
            className="text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 px-4 py-2 mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Sparkles className="size-4 text-cyan-400" />
              <span className="text-sm text-neutral-300">Your personal city guide</span>
            </motion.div>
            
            <motion.h1 
              className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-[1.1] tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Explore cities like a{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                local
              </span>
              , one AR walk at a time
            </motion.h1>
            
            <motion.p 
              className="text-xl text-neutral-400 mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Curated AR walking tours and a context-aware language coach that help you confidently navigate and connect with any city.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white border-0 shadow-lg shadow-cyan-500/25 group"
                onClick={() => navigate("/tours")}
              >
                Start exploring
                <ArrowRight className="ml-2 size-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white/5 hover:bg-white/10 text-white border-white/10 backdrop-blur-xl"
                onClick={() => navigate("/tours")}
              >
                View tours
              </Button>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-3 gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div>
                <div className="text-4xl mb-2 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">50+</div>
                <div className="text-sm text-neutral-500">Curated walks</div>
              </div>
              <div>
                <div className="text-4xl mb-2 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">12</div>
                <div className="text-sm text-neutral-500">Cities</div>
              </div>
              <div>
                <div className="text-4xl mb-2 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">8</div>
                <div className="text-sm text-neutral-500">Languages</div>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right column - iPhone mockup */}
          <motion.div 
            className="relative lg:h-[700px] flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          >
            <div className="relative w-full max-w-[340px]">
              {/* Animated glow effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-tr from-cyan-500/40 via-teal-500/40 to-emerald-500/40 rounded-full blur-[100px]"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.4, 0.6, 0.4],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* iPhone 15 Pro mockup */}
              <div className="relative">
                {/* Phone body */}
                <div className="relative bg-neutral-900 rounded-[55px] p-2 shadow-2xl shadow-black/60 border border-neutral-800">
                  {/* Screen */}
                  <div className="relative bg-black rounded-[48px] overflow-hidden">
                    {/* Dynamic Island */}
                    <div className="absolute top-6 left-1/2 -translate-x-1/2 w-32 h-9 bg-black rounded-full z-20 shadow-lg" />
                    
                    {/* Status bar */}
                    <div className="absolute top-0 left-0 right-0 pt-4 px-8 flex justify-between items-start z-10">
                      <div className="text-white text-sm">9:41</div>
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-3 bg-white/90 rounded-sm" />
                        <div className="w-4 h-3 bg-white/90 rounded-sm" />
                        <div className="w-6 h-3 bg-white/90 rounded-sm" />
                      </div>
                    </div>
                    
                    {/* App content - AR camera view */}
                    <div className="relative h-[680px] bg-black overflow-hidden">
                      {/* Base image */}
                      <img 
                        src="https://images.unsplash.com/photo-1664027802288-293c4ebdcf95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWdyYWRhJTIwZmFtaWxpYSUyMGJhcmNlbG9uYSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NjM4ODk2MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt="Sagrada Familia AR view"
                        className="w-full h-full object-cover"
                      />
                      
                      {/* AR glow effect on monument */}
                      <div className="absolute inset-0">
                        <motion.div
                          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-48 h-64 rounded-full blur-[60px]"
                          style={{ 
                            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.4), rgba(20, 184, 166, 0.3), transparent)'
                          }}
                          animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.6, 0.8, 0.6],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                      </div>
                      
                      {/* Subtle scan line effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent h-32"
                        animate={{
                          y: [0, 680, 0],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      />
                      
                      {/* AR overlays */}
                      <div className="absolute inset-0">
                        {/* AR viewfinder corners */}
                        <div className="absolute top-48 left-12 w-20 h-20 border-l-2 border-t-2 border-cyan-400/60 rounded-tl-lg" />
                        <div className="absolute top-48 right-12 w-20 h-20 border-r-2 border-t-2 border-cyan-400/60 rounded-tr-lg" />
                        
                        {/* Main info card - positioned at building */}
                        <motion.div 
                          className="absolute top-1/3 left-6 right-6"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.8, delay: 1.6 }}
                        >
                          {/* Connection line to building */}
                          <div className="flex justify-center mb-3">
                            <motion.div 
                              className="w-0.5 h-12 bg-gradient-to-b from-cyan-400 to-transparent"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 48, opacity: 1 }}
                              transition={{ duration: 0.6, delay: 1.8 }}
                            />
                          </div>
                          
                          {/* Info card */}
                          <div className="bg-neutral-900/95 backdrop-blur-xl rounded-2xl p-4 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20">
                            <div className="flex items-start gap-3 mb-3">
                              <div className="bg-gradient-to-br from-cyan-500 to-teal-500 rounded-xl p-2 shadow-lg shadow-cyan-500/50">
                                <MapPin className="size-4 text-white" />
                              </div>
                              <div className="flex-1">
                                <div className="text-white text-sm mb-1">Sagrada Família</div>
                                <div className="text-xs text-neutral-400 mb-2">Gaudí's unfinished masterpiece</div>
                                <div className="flex items-center gap-3 text-xs text-neutral-500">
                                  <div className="flex items-center gap-1">
                                    <Clock className="size-3" />
                                    <span>Opens 9 AM</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Info className="size-3" />
                                    <span>120m away</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <button className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-xs py-2.5 rounded-lg hover:from-cyan-600 hover:to-teal-600 transition-all shadow-lg shadow-cyan-500/25">
                              View details & directions
                            </button>
                          </div>
                        </motion.div>
                        
                        {/* Language coach card */}
                        <motion.div 
                          className="absolute bottom-32 left-6 right-6"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 2 }}
                        >
                          <div className="bg-neutral-900/95 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-2xl">
                            <div className="flex items-start gap-3">
                              <div className="bg-gradient-to-br from-[#FF6B6B] to-[#FF8C6B] rounded-lg p-2 shadow-lg">
                                <Sparkles className="size-4 text-white" />
                              </div>
                              <div className="flex-1">
                                <div className="text-xs text-neutral-400 mb-1">Useful phrase nearby</div>
                                <div className="text-white text-sm mb-1">¿A qué hora abre?</div>
                                <div className="text-xs text-neutral-500">What time does it open?</div>
                              </div>
                              <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
                                Listen
                              </button>
                            </div>
                          </div>
                        </motion.div>
                        
                        {/* Bottom gesture indicator */}
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Side buttons */}
                <div className="absolute left-0 top-28 w-0.5 h-12 bg-neutral-800 rounded-r-full" />
                <div className="absolute left-0 top-44 w-0.5 h-16 bg-neutral-800 rounded-r-full" />
                <div className="absolute right-0 top-36 w-0.5 h-20 bg-neutral-800 rounded-l-full" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
