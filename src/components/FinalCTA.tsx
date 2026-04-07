"use client";

import AnimatedSection from "./ui/AnimatedSection";
import SectionWrapper from "./ui/SectionWrapper";
import Button from "./ui/Button";
import { FINAL_CTA } from "@/lib/constants";

export default function FinalCTA() {
  return (
    <SectionWrapper dark>
      <AnimatedSection>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-[48px] font-semibold leading-tight tracking-[-1.5px] text-white mb-6">
            {FINAL_CTA.title}
          </h2>
          <p className="text-white/60 text-lg mb-10">
            {FINAL_CTA.description}
          </p>
          <Button variant="blue" href="#devis" className="text-lg px-10 py-4">
            {FINAL_CTA.cta}
          </Button>
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
