import React from "react";

interface ProgressDotsProps {
  total: number;
  current: number;
  onDotClick?: (index: number) => void;
}

export default function ProgressDots({ total, current, onDotClick }: ProgressDotsProps) {
  return (
    <div className="overflow-x-auto py-1 -mx-1 px-1">
      <div className="flex gap-2 justify-center items-center min-w-min mx-auto">
        {Array.from({ length: total }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => onDotClick && onDotClick(idx)}
            disabled={!onDotClick}
            className={`rounded-full transition-all duration-300 shrink-0 ${
              idx === current
                ? "w-7 h-2.5 bg-brand-gold shadow-[0_0_8px_rgba(201,168,106,0.5)]"
                : "w-2.5 h-2.5 bg-brand-border/30 hover:bg-brand-border/60"
            } ${onDotClick ? "cursor-pointer min-w-[10px] min-h-[10px]" : ""}`}
            aria-label={`Buka patarosan nomor ${idx + 1}`}
            aria-current={idx === current ? "step" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
