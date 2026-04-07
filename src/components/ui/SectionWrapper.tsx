import React from "react";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
}

export default function SectionWrapper({
  children,
  className = "",
  id,
  dark = false,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-20 md:py-28 lg:py-32 ${dark ? "bg-bg-dark text-white" : ""} ${className}`}
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">{children}</div>
    </section>
  );
}
