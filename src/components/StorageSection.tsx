"use client";

import AnimatedSection from "./ui/AnimatedSection";
import SectionWrapper from "./ui/SectionWrapper";
import Card from "./ui/Card";
import { STORAGE } from "@/lib/constants";

export default function StorageSection() {
  return (
    <SectionWrapper id="services">
      <AnimatedSection>
        <h2 className="text-3xl md:text-[48px] font-semibold leading-tight tracking-[-1.5px] text-heading mb-12 text-center">
          {STORAGE.title}
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {STORAGE.items.map((item, i) => (
            <Card key={i} hover>
              <span className="inline-block bg-primary-blue/10 text-primary-blue text-xs font-semibold px-3 py-1 rounded-full mb-4">
                {item.tag}
              </span>
              <h4 className="text-xl font-semibold text-heading mb-3">
                {item.title}
              </h4>
              <p className="text-muted leading-relaxed text-sm">
                {item.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Stat banner */}
        <div className="bg-gradient-to-r from-primary-blue to-primary-purple rounded-2xl p-8 md:p-10 text-center text-white">
          <p className="text-2xl md:text-3xl font-bold mb-2">{STORAGE.stat}</p>
          <p className="text-white/70">{STORAGE.statDescription}</p>
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
