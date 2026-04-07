"use client";

import AnimatedSection from "./ui/AnimatedSection";
import SectionWrapper from "./ui/SectionWrapper";
import { MARKET_INSIGHTS } from "@/lib/constants";

export default function MarketInsights() {
  return (
    <SectionWrapper id="marche" dark>
      <AnimatedSection>
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-[48px] font-semibold leading-tight tracking-[-1.5px] text-white mb-6">
            {MARKET_INSIGHTS.title}
          </h2>
          <p className="text-white/60 text-lg max-w-3xl mx-auto">
            {MARKET_INSIGHTS.description}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {MARKET_INSIGHTS.stats.map((stat, i) => (
            <div
              key={i}
              className="text-center bg-white/5 rounded-2xl p-8 border border-white/10"
            >
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <p className="text-white/80 font-medium mb-1">{stat.label}</p>
              <p className="text-primary-blue text-sm font-semibold">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
