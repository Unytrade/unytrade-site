"use client";

import AnimatedSection from "./ui/AnimatedSection";
import SectionWrapper from "./ui/SectionWrapper";
import ProcessStep from "./ui/ProcessStep";
import Button from "./ui/Button";
import { HOW_IT_WORKS } from "@/lib/constants";

export default function HowItWorks() {
  return (
    <SectionWrapper id="comment-ca-marche">
      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-[48px] font-semibold leading-tight tracking-[-1.5px] text-heading mb-4">
              {HOW_IT_WORKS.title}
            </h2>
            <p className="text-muted text-lg">{HOW_IT_WORKS.subtitle}</p>
          </div>

          <div className="mb-12">
            {HOW_IT_WORKS.steps.map((step, i) => (
              <ProcessStep
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.description}
                isLast={i === HOW_IT_WORKS.steps.length - 1}
              />
            ))}
          </div>

          <div className="text-center">
            <Button variant="dark" href="#devis">
              {HOW_IT_WORKS.cta}
            </Button>
          </div>
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
