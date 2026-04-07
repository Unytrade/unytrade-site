"use client";

import AnimatedSection from "./ui/AnimatedSection";
import SectionWrapper from "./ui/SectionWrapper";
import Button from "./ui/Button";
import { PROBLEM } from "@/lib/constants";

const AlertIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-0.5">
    <circle cx="12" cy="12" r="10" fill="#F76F4E" opacity="0.1" />
    <path d="M12 8v4m0 4h.01" stroke="#F76F4E" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default function ProblemSection() {
  return (
    <SectionWrapper className="bg-[rgba(13,62,126,0.04)]">
      <AnimatedSection>
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-[48px] font-semibold leading-tight tracking-[-1.5px] text-heading mb-6">
            {PROBLEM.title}
          </h2>
          <p className="text-muted text-lg">{PROBLEM.description}</p>
        </div>
        <div className="max-w-2xl mx-auto space-y-4 mb-10">
          {PROBLEM.points.map((point, i) => (
            <div key={i} className="flex items-start gap-3 glass-card p-5">
              <AlertIcon />
              <span className="text-body">{point}</span>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Button variant="dark" href="#devis">
            {PROBLEM.cta}
          </Button>
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
