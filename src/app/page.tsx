import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Presentation from "@/components/Presentation";
import StorageSection from "@/components/StorageSection";
import MarketInsights from "@/components/MarketInsights";
import ProblemSection from "@/components/ProblemSection";
import WhyExternalize from "@/components/WhyExternalize";
import Comparison from "@/components/Comparison";
import HowItWorks from "@/components/HowItWorks";
import AboutUs from "@/components/AboutUs";
import Differentiators from "@/components/Differentiators";
import FinalCTA from "@/components/FinalCTA";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Presentation />
        <StorageSection />
        <MarketInsights />
        <ProblemSection />
        <WhyExternalize />
        <Comparison />
        <HowItWorks />
        <AboutUs />
        <Differentiators />
        <FinalCTA />
        <ContactForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
