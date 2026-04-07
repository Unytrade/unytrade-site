"use client";

import React from "react";

type ButtonVariant = "dark" | "blue" | "outline";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
  children: React.ReactNode;
  showIcon?: boolean;
}

const SparkleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M8 0L9.79 6.21L16 8L9.79 9.79L8 16L6.21 9.79L0 8L6.21 6.21L8 0Z"
      fill="currentColor"
    />
  </svg>
);

export default function Button({
  variant = "dark",
  children,
  href,
  showIcon = true,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 font-medium text-[15px] rounded-[7px] transition-all duration-300 cursor-pointer hover:-translate-y-[1px]";

  const variants: Record<ButtonVariant, string> = {
    dark: "bg-primary-dark text-white hover:opacity-90 pl-3 pr-6 py-3",
    blue: "bg-primary-blue text-white hover:opacity-90 px-6 py-3",
    outline:
      "bg-transparent border border-[rgba(31,38,50,0.15)] text-primary-dark hover:bg-gray-50 px-6 py-3",
  };

  const iconBg: Record<ButtonVariant, string> = {
    dark: "bg-primary-blue",
    blue: "bg-white/20",
    outline: "bg-primary-dark/10",
  };

  const iconColor: Record<ButtonVariant, string> = {
    dark: "text-white",
    blue: "text-white",
    outline: "text-primary-dark",
  };

  const content = (
    <>
      {showIcon && (
        <span
          className={`w-8 h-8 rounded-[5px] flex items-center justify-center ${iconBg[variant]} ${iconColor[variant]}`}
        >
          <SparkleIcon />
        </span>
      )}
      {children}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${base} ${variants[variant]} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {content}
    </button>
  );
}
