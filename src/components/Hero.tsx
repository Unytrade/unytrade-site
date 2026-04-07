"use client";

import { motion } from "framer-motion";
import { fadeInUp, fadeInUpDelay, staggerContainer } from "@/lib/animations";
import { HERO, BADGES_HERO } from "@/lib/constants";
import Button from "./ui/Button";
import Badge from "./ui/Badge";

function CubeIcon() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      className="mx-auto mb-6 opacity-40"
    >
      <path
        d="M32 4L56 18V46L32 60L8 46V18L32 4Z"
        stroke="#2B6EF3"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 60V32"
        stroke="#2B6EF3"
        strokeWidth="1.5"
      />
      <path
        d="M56 18L32 32L8 18"
        stroke="#2B6EF3"
        strokeWidth="1.5"
      />
      <path
        d="M32 4L32 32"
        stroke="#2B6EF3"
        strokeWidth="0.5"
        strokeDasharray="2 3"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-hero-start to-white -z-10" />

      {/* Decorative shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary-blue/5 blur-3xl -z-10" />
      <div className="absolute top-40 right-20 w-48 h-48 rounded-full bg-primary-purple/5 blur-3xl -z-10" />
      <div className="absolute bottom-20 left-1/3 w-40 h-40 rounded-full bg-accent-orange/5 blur-3xl -z-10" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-[1200px] mx-auto px-5 md:px-8 text-center"
      >
        <motion.div variants={fadeInUp}>
          <CubeIcon />
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="text-4xl md:text-6xl lg:text-[76px] font-semibold leading-[1.2] lg:leading-[91.2px] tracking-[-1.5px] lg:tracking-[-2.4px] text-heading mb-6"
        >
          {HERO.titleStart}{" "}
          <span className="gradient-text">{HERO.titleGradient}</span>{" "}
          {HERO.titleEnd}
        </motion.h1>

        <motion.p
          variants={fadeInUpDelay}
          className="text-xl font-semibold text-body mb-4"
        >
          {HERO.subtitle}
        </motion.p>

        <motion.p
          variants={fadeInUpDelay}
          className="text-base text-muted max-w-2xl mx-auto mb-10"
        >
          {HERO.description}
        </motion.p>

        <motion.div variants={fadeInUpDelay}>
          <Button variant="dark" href="#devis">
            {HERO.cta}
          </Button>
        </motion.div>

        {/* Badges */}
        <motion.div
          variants={fadeInUpDelay}
          className="mt-16 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6"
        >
          {BADGES_HERO.map((badge, i) => (
            <div key={i} className="flex flex-col items-center">
              <Badge icon={badge.icon} label={badge.label} />
              {i < BADGES_HERO.length - 1 && (
                <div className="hidden md:block w-12 h-0 border-t-2 border-dashed border-primary-blue/20 absolute" style={{ display: "none" }} />
              )}
            </div>
          ))}
        </motion.div>

        {/* Dotted lines connecting badges to content below */}
        <div className="flex justify-center gap-32 mt-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="hidden md:block w-0 h-16 border-l-2 border-dashed border-primary-blue/20"
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
