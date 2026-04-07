"use client";

import AnimatedSection from "./ui/AnimatedSection";
import SectionWrapper from "./ui/SectionWrapper";
import { PRESENTATION } from "@/lib/constants";

const CheckIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    className="flex-shrink-0 mt-0.5"
  >
    <circle cx="12" cy="12" r="10" fill="#2B6EF3" opacity="0.1" />
    <path
      d="M8 12l3 3 5-5"
      stroke="#2B6EF3"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Presentation() {
  return (
    <SectionWrapper>
      <AnimatedSection>
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <h2 className="text-3xl md:text-[48px] font-semibold leading-tight tracking-[-1.5px] text-heading mb-8">
              {PRESENTATION.title}
            </h2>
            <ul className="space-y-4">
              {PRESENTATION.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-body">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Dashboard illustration */}
          <div className="relative">
            <div className="glass-card p-4 rounded-2xl">
              <img
                src="/hero-parfum.png"
                alt="Parfum French Aura - So Mula"
                className="w-full h-auto rounded-xl object-cover"
                loading="lazy"
              />
              {/* Overlay stats */}
              <div className="absolute bottom-8 left-8 right-8 glass-card p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-blue/10 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2B6EF3" strokeWidth="2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted">Commandes traitees</p>
                  <p className="font-semibold text-heading">+2,847 ce mois</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
