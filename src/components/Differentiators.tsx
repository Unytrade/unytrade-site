"use client";

import AnimatedSection from "./ui/AnimatedSection";
import SectionWrapper from "./ui/SectionWrapper";
import { DIFFERENTIATORS } from "@/lib/constants";

export default function Differentiators() {
  return (
    <SectionWrapper>
      <AnimatedSection>
        <h2 className="text-3xl md:text-[48px] font-semibold leading-tight tracking-[-1.5px] text-heading mb-12 text-center">
          {DIFFERENTIATORS.title}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {DIFFERENTIATORS.items.map((item, i) => (
            <div key={i} className="glass-card p-6 md:p-8">
              <h4 className="font-semibold text-lg text-heading mb-4">
                {item.title}
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs text-primary-blue font-medium mb-0.5">Unytrade</p>
                    <p className="text-body text-sm">{item.ours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="3">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs text-muted font-medium mb-0.5">Les autres</p>
                    <p className="text-muted text-sm">{item.others}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
