import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = false,
}: CardProps) {
  return (
    <div
      className={`glass-card p-8 ${hover ? "transition-all duration-300 hover:scale-[1.02] hover:shadow-lg" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
