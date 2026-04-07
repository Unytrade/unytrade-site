"use client";

import AnimatedSection from "./ui/AnimatedSection";
import SectionWrapper from "./ui/SectionWrapper";
import TestimonialCard from "./ui/TestimonialCard";
import { TESTIMONIALS } from "@/lib/constants";

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#FBBF24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function RatingBadge({ platform, rating, count }: { platform: string; rating: string; count: string }) {
  return (
    <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-gray-100">
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <StarIcon key={i} />
        ))}
      </div>
      <span className="font-semibold text-sm text-heading">{rating}</span>
      <span className="text-muted text-xs">sur {platform} ({count})</span>
    </div>
  );
}

export default function Testimonials() {
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <SectionWrapper id="temoignages" className="bg-[rgba(13,62,126,0.03)] overflow-hidden">
      <AnimatedSection>
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-[48px] font-semibold leading-tight tracking-[-1.5px] text-heading mb-6">
            Les avis de nos clients partenaires
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <RatingBadge platform="Trustpilot" rating="4.4/5" count="127" />
            <RatingBadge platform="Google" rating="4.7/5" count="89" />
          </div>
        </div>
      </AnimatedSection>

      {/* Marquee carousel */}
      <div className="relative">
        <div className="flex gap-6 animate-marquee w-max">
          {doubled.map((t, i) => (
            <TestimonialCard
              key={i}
              quote={t.quote}
              name={t.name}
              company={t.company}
            />
          ))}
        </div>
        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[rgba(13,62,126,0.03)] to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[rgba(13,62,126,0.03)] to-transparent pointer-events-none" />
      </div>
    </SectionWrapper>
  );
}
