import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { HowItWorks } from "../components/HowItWorks";
import { KeyFeatures } from "../components/KeyFeatures";
import { FeaturedTours } from "../components/FeaturedTours";
import { LanguageHighlight } from "../components/LanguageHighlight";
import { SocialProof } from "../components/SocialProof";
import { FAQ } from "../components/FAQ";
import { Footer } from "../components/Footer";
import type { Tour } from "../data/tours";

type LandingProps = {
  tours: Tour[];
};

export function Landing({ tours }: LandingProps) {
  return (
    <div className="min-h-screen bg-neutral-950">
      <Header />
      <Hero />
      <HowItWorks />
      <KeyFeatures />
      <FeaturedTours tours={tours} />
      <LanguageHighlight />
      <SocialProof />
      <FAQ />
      <Footer />
    </div>
  );
}
