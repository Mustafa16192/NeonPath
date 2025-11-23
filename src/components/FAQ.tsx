import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { motion } from "motion/react";

const faqs = [
  {
    question: "Do I need mobile data?",
    answer:
      "Yes, NeonPath requires an active internet connection for AR overlays, real-time events, and language translations. We recommend having a data plan or using local Wi-Fi when starting tours. Core tour routes and key phrases are cached once a tour begins, so brief connection drops won't interrupt your walk.",
  },
  {
    question: "Does it work if I don't speak any of the language yet?",
    answer: "Absolutely. The language coach is designed for beginners and travelers who want practical help, not fluency. Every phrase comes with transliteration (when needed) and clear English translations. You'll learn short, useful expressions you can use immediately—no prior language experience required.",
  },
  {
    question: "Is it safe to use while walking?",
    answer: "Safety is a top priority. AR overlays are designed to be glanceable, and we provide audio cues for navigation so you don't need to stare at your screen. The app reminds you to look up and stay aware of your surroundings, especially when crossing streets. All routes are curated for walkable, pedestrian-friendly areas.",
  },
  {
    question: "Can I use this offline?",
    answer: "The MVP requires an internet connection for full functionality. However, once you start a tour, core route information and essential phrases are cached locally. We're working on expanded offline support for future releases.",
  },
  {
    question: "What cities are available?",
    answer: "We're launching with 12 cities including Barcelona, Tokyo, Paris, Lisbon, Berlin, and more. Each city has 3–6 curated walking tours covering different neighborhoods, themes, and difficulty levels. New cities and tours are added regularly based on traveler feedback.",
  },
  {
    question: "How long are the walks?",
    answer: "Tours range from 1 hour to 3 hours, with most falling between 1–2 hours. Each tour page clearly shows estimated duration, distance, and difficulty so you can choose one that fits your schedule and energy level. You can pause and resume tours anytime.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 sm:py-32 bg-neutral-950 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
      
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-white mb-4">Frequently asked questions</h2>
          <p className="text-xl text-neutral-400">
            Everything you need to know about NeonPath
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-neutral-800 rounded-2xl px-6 bg-neutral-900/50 backdrop-blur-xl hover:border-cyan-500/30 transition-colors"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6 text-white">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-neutral-400 leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
