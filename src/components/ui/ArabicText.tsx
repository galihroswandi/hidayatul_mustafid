import React from "react";

interface ArabicTextProps {
  text: string;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export default function ArabicText({ text, className = "", size = "md" }: ArabicTextProps) {
  const sizeClasses = {
    sm: "text-2xl md:text-3xl leading-[2.5rem]",
    md: "text-3xl md:text-4xl leading-[3.5rem]",
    lg: "text-4xl md:text-5xl leading-[4rem]",
    xl: "text-5xl md:text-6xl leading-[5rem]",
  };

  return (
    <div
      dir="rtl"
      className={`font-arabic text-brand-text-primary text-right select-text font-normal tracking-wide py-1 ${sizeClasses[size]} ${className}`}
    >
      {text}
    </div>
  );
}
