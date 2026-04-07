"use client";

import AnimatedSection from "./ui/AnimatedSection";
import SectionWrapper from "./ui/SectionWrapper";
import StatCard from "./ui/StatCard";
import { COMPARISON } from "@/lib/constants";

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-1">
    <path d="M18 6L6 18M6 6l12 12" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-1">
    <path d="M20 6L9 17l-5-5" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Comparison() {
  return (
    <SectionWrapper dark>
      <AnimatedSection>
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {/* Others */}
          <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
            <h3 className="text-xl font-semibold text-white/50 mb-6">
              {COMPARISON.others.title}
            </h3>
            <ul className="space-y-4">
              {COMPARISON.others.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/40">
                  <XIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Us */}
          <div className="bg-primary-blue/10 rounded-2xl p-8 border border-primary-blue/20">
            <h3 className="text-xl font-semibold text-white mb-6">
              {COMPARISON.us.title}
            </h3>
            <ul className="space-y-4">
              {COMPARISON.us.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/90">
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-white/10">
          {COMPARISON.stats.map((stat, i) => (
            <StatCard key={i} value={stat.value} label={stat.label} />
          ))}
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
