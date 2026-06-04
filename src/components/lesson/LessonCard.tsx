"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Chapter } from "@/data/chapters";

interface LessonCardProps {
  chapter: Chapter;
  isBookmarked: boolean;
  onBookmarkToggle: (chapterId: number, e: React.MouseEvent) => void;
}

export default function LessonCard({ chapter, isBookmarked, onBookmarkToggle }: LessonCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="block w-full"
    >
      <Link href={`/pasal/${chapter.id}`}>
        <div className="bg-brand-kitab-card border-b border-brand-gold/40 rounded-3xl p-5 shadow-[0_6px_25px_rgba(0,0,0,0.12)] flex flex-col gap-4 text-brand-text-primary transition-all hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] relative overflow-hidden group">
          
          {/* Top Accent Strip */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-brown-primary via-brand-gold to-brand-brown-secondary opacity-30" />

          {/* Top Row: Number and Bookmark */}
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-text-muted bg-brand-border/25 px-2.5 py-0.5 rounded-full">
              {chapter.number}
            </span>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onBookmarkToggle(chapter.id, e);
              }}
              className="p-2 -mr-2 rounded-full hover:bg-brand-gold/10 transition-colors focus:outline-none z-10 group/btn"
              title="Simpen Bab Ieu"
            >
              <Bookmark
                size={16}
                className={`transition-all duration-300 ${
                  isBookmarked
                    ? "text-brand-gold fill-brand-gold stroke-[2.5px] scale-110"
                    : "text-brand-text-muted/50 group-hover/btn:text-brand-text-primary"
                }`}
              />
            </button>
          </div>

          {/* Middle Row: Titles */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-start gap-4">
              <h3 className="text-lg font-bold leading-snug text-brand-text-primary group-hover:text-brand-brown-primary transition-colors flex-1">
                {chapter.titleLatin}
              </h3>
              <span className="font-arabic text-xl text-brand-brown-secondary text-right select-text whitespace-nowrap mt-0.5">
                {chapter.titleArabic}
              </span>
            </div>
            <p className="text-xs text-brand-text-muted font-medium italic">
              {chapter.subtitle}
            </p>
          </div>

          {/* Divider */}
          <div className="h-[1px] bg-brand-border/40 w-full" />

          {/* Bottom Row: Progress and Chevron */}
          <div className="flex justify-between items-center gap-4">
            <div className="flex-1 flex items-center gap-3">
              <div className="flex-1 bg-brand-border/30 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-brand-brown-primary to-brand-gold h-full rounded-full transition-all duration-500"
                  style={{ width: `${chapter.progressPercent}%` }}
                />
              </div>
              <span className="text-[11px] font-bold text-brand-text-muted whitespace-nowrap min-w-[28px] text-right">
                {chapter.progressPercent}%
              </span>
              {chapter.progressPercent === 100 && (
                <CheckCircle2 size={14} className="text-brand-success shrink-0" />
              )}
            </div>
            <div className="text-brand-gold group-hover:translate-x-1 transition-transform p-1 bg-brand-border/20 rounded-full">
              <ChevronRight size={16} strokeWidth={2.5} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
