"use client";

import AnimatedSection from "./ui/AnimatedSection";
import SectionWrapper from "./ui/SectionWrapper";
import { WHY_EXTERNALIZE } from "@/lib/constants";

const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-0.5">
    <circle cx="12" cy="12" r="10" fill="#EF4444" opacity="0.1" />
    <path d="M15 9l-6 6M9 9l6 6" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default function WhyExternalize() {
  return (
    <SectionWrapper id="pourquoi">
      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-[48px] font-semibold leading-tight tracking-[-1.5px] text-heading mb-6">
            {WHY_EXTERNALIZE.title}
          </h2>
          <p className="text-muted text-lg mb-10">{WHY_EXTERNALIZE.intro}</p>

          <div className="space-y-4 mb-12">
            {WHY_EXTERNALIZE.problems.map((problem, i) => (
              <div key={i} className="flex items-start gap-3">
                <XIcon />
                <span className="text-body">{problem}</span>
              </div>
            ))}
          </div>

          <div className="glass-card p-8 md:p-10 mb-10">
            <h3 className="text-xl md:text-2xl font-semibold text-heading mb-3">
              {WHY_EXTERNALIZE.solution}
            </h3>
            <p className="text-muted">{WHY_EXTERNALIZE.solutionDescription}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            {WHY_EXTERNALIZE.badges.map((badge, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 bg-primary-blue/5 text-primary-blue rounded-full px-5 py-2.5 text-sm font-medium"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {badge}
              </span>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
