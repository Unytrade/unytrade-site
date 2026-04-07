"use client";

import AnimatedSection from "./ui/AnimatedSection";
import SectionWrapper from "./ui/SectionWrapper";
import FAQItem from "./ui/FAQItem";
import Button from "./ui/Button";
import { FAQ_ITEMS } from "@/lib/constants";

export default function FAQ() {
  return (
    <SectionWrapper id="faq">
      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-[48px] font-semibold leading-tight tracking-[-1.5px] text-heading mb-10 text-center">
            Les questions frequentes
          </h2>
          <div className="mb-10">
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem key={i} question={item.question} answer={item.answer} />
            ))}
          </div>
          <div className="text-center">
            <Button variant="outline" href="#devis" showIcon={false}>
              Contactez-nous
            </Button>
          </div>
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
