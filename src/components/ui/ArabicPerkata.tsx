"use client";

import React from "react";

interface WordItem {
  ar: string;
  tr: string;
}

interface ArabicPerkataProps {
  words: WordItem[];
  size?: "sm" | "md" | "lg";
}

export default function ArabicPerkata({ words, size = "md" }: ArabicPerkataProps) {
  const arFontSize =
    size === "sm" ? "clamp(1.4rem, 5vw, 1.8rem)" : size === "md" ? "clamp(1.6rem, 5.5vw, 2.2rem)" : "clamp(1.8rem, 6vw, 2.6rem)";
  const trFontSize =
    size === "sm" ? "clamp(10px, 2.8vw, 11px)" : size === "md" ? "clamp(11px, 3vw, 12.5px)" : "clamp(12px, 3.2vw, 14px)";

  return (
    <div
      className="flex flex-row flex-wrap gap-x-3 sm:gap-x-5 gap-y-5 sm:gap-y-7 justify-start items-end py-3 sm:py-4 w-full select-text"
      dir="rtl"
    >
      {words.map((word, idx) => (
        <div
          key={idx}
          className="inline-flex flex-col items-center gap-1.5 sm:gap-2 pb-2 border-b border-dashed border-brand-border/70 min-w-[52px] sm:min-w-[60px] flex-grow-0 sm:flex-grow-0 text-center group"
        >
          <span
            className="font-arabic text-brand-brown-primary font-semibold leading-none tracking-wide text-center select-text transition-colors group-hover:text-brand-gold"
            style={{ fontSize: arFontSize }}
          >
            {word.ar}
          </span>

          <span
            dir="ltr"
            className="font-sans italic font-bold text-brand-brown-secondary/85 leading-tight text-center select-text tracking-normal px-1 max-w-[90px] sm:max-w-none break-words"
            style={{ fontSize: trFontSize }}
          >
            {word.tr}
          </span>
        </div>
      ))}
    </div>
  );
}
