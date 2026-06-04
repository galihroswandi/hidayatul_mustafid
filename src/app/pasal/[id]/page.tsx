"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Bookmark, ChevronLeft, ChevronRight, CheckCircle2, Hand } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { chaptersData } from "@/data/chapters";
import QuestionCard from "@/components/lesson/QuestionCard";
import ProgressDots from "@/components/lesson/ProgressDots";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 120 : -120,
    opacity: 0,
  }),
};

export default function PasalDetailPage() {
  const params = useParams();
  const router = useRouter();
  const chapterId = Number(params.id);

  const chapter = chaptersData.find((c) => c.id === chapterId);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showSwipeHint, setShowSwipeHint] = useState(false);

  useEffect(() => {
    if (!chapter) return;
    localStorage.setItem("hidayatul_last_chapter", String(chapter.id));

    const saved = localStorage.getItem("hidayatul_bookmarks");
    if (saved) {
      try {
        const list = JSON.parse(saved) as number[];
        setIsBookmarked(list.includes(chapter.id));
      } catch (e) {
        console.error(e);
      }
    }

    const hintSeen = localStorage.getItem("hidayatul_swipe_hint_seen");
    if (!hintSeen) {
      setShowSwipeHint(true);
      const timer = setTimeout(() => {
        setShowSwipeHint(false);
        localStorage.setItem("hidayatul_swipe_hint_seen", "true");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [chapter]);

  const totalQuestions = chapter?.questions.length ?? 0;

  useEffect(() => {
    if (!chapter) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && currentIdx < totalQuestions - 1) {
        setDirection(1);
        setCurrentIdx((prev) => prev + 1);
      }
      if (e.key === "ArrowLeft" && currentIdx > 0) {
        setDirection(-1);
        setCurrentIdx((prev) => prev - 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [chapter, currentIdx, totalQuestions]);

  if (!chapter) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-6 bg-[#0F0F0F]">
        <p className="text-brand-text-muted mb-4 font-medium">Pasal teu kapendak.</p>
        <button
          onClick={() => router.push("/")}
          className="bg-brand-brown-primary text-brand-gold px-6 py-3 rounded-full border border-brand-gold/30 font-semibold min-h-[48px]"
        >
          Mulang ka Daptar Pasal
        </button>
      </div>
    );
  }

  const currentItem = chapter.questions[currentIdx];

  const handleBookmarkToggle = () => {
    const saved = localStorage.getItem("hidayatul_bookmarks");
    let list: number[] = [];
    if (saved) {
      try {
        list = JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }

    const updated = list.includes(chapter.id)
      ? list.filter((id) => id !== chapter.id)
      : [...list, chapter.id];

    localStorage.setItem("hidayatul_bookmarks", JSON.stringify(updated));
    setIsBookmarked(updated.includes(chapter.id));
  };

  const handleNext = () => {
    if (currentIdx < totalQuestions - 1) {
      setDirection(1);
      setCurrentIdx((prev) => prev + 1);
    } else {
      const progressKey = `chapter_progress_${chapter.id}`;
      localStorage.setItem(progressKey, "100");
      router.push("/");
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setDirection(-1);
      setCurrentIdx((prev) => prev - 1);
    }
  };

  const progressPercent = ((currentIdx + 1) / totalQuestions) * 100;

  return (
    <div className="flex flex-col flex-1 min-h-screen pb-safe relative bg-[#0F0F0F]">
      <div className="sticky top-0 bg-[#0F0F0F]/90 backdrop-blur-md border-b border-brand-border/15 px-4 sm:px-6 py-3 sm:py-4 z-40 flex justify-between items-center shadow-sm pt-safe">
        <button
          onClick={() => router.push("/")}
          className="p-2.5 -ml-1 rounded-full hover:bg-zinc-800/40 text-brand-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold/50"
          aria-label="Mulang ka daptar pasal"
        >
          <ArrowLeft size={22} strokeWidth={2.5} />
        </button>
        <div className="flex flex-col items-center text-center flex-1 min-w-0 px-2">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-gold">
            {chapter.number}
          </span>
          <h2 className="text-sm sm:text-base font-bold text-white max-w-[240px] sm:max-w-xs truncate">
            {chapter.titleLatin}
          </h2>
        </div>
        <button
          onClick={handleBookmarkToggle}
          className="p-2.5 -mr-1 rounded-full hover:bg-zinc-800/40 text-brand-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold/50"
          aria-label={isBookmarked ? "Copot bookmark" : "Simpen bookmark"}
        >
          <Bookmark
            size={20}
            className={isBookmarked ? "fill-brand-gold text-brand-gold stroke-[2.5px]" : "text-brand-text-muted"}
          />
        </button>
      </div>

      <div className="px-4 sm:px-6 pt-3 sm:pt-4 pb-2 flex flex-col gap-2 sm:gap-3">
        <div className="flex justify-between items-center text-xs font-bold tracking-wider text-brand-gold px-1">
          <span>
            Patarosan {currentIdx + 1} tina {totalQuestions}
          </span>
          <span className="text-[11px] bg-brand-brown-primary/45 px-2 py-0.5 rounded text-white font-semibold truncate max-w-[120px] sm:max-w-none">
            {chapter.subtitle.split(",")[0] || "Diajar"}
          </span>
        </div>

        <div className="w-full bg-[#1A1A1A] h-2 rounded-full overflow-hidden border border-brand-border/10">
          <motion.div
            className="bg-brand-gold h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
          />
        </div>

        <ProgressDots
          total={totalQuestions}
          current={currentIdx}
          onDotClick={(idx) => {
            setDirection(idx > currentIdx ? 1 : -1);
            setCurrentIdx(idx);
          }}
        />
      </div>

      <AnimatePresence>
        {showSwipeHint && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-4 sm:mx-6 mb-2 flex items-center gap-2 bg-brand-gold/10 border border-brand-gold/25 rounded-xl px-3 py-2.5"
          >
            <Hand size={16} className="text-brand-gold shrink-0" />
            <p className="text-xs text-brand-gold font-medium">
              Geser ka kiri/kanan pikeun pindah patarosan, atawa pencét tombol di handap.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 px-4 sm:px-6 py-2 flex flex-col items-center justify-start overflow-y-auto overflow-x-hidden relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIdx}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 350, damping: 28 },
              opacity: { duration: 0.15 },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_e, info) => {
              if (info.offset.x < -50) handleNext();
              else if (info.offset.x > 50) handlePrev();
            }}
            className="w-full cursor-grab active:cursor-grabbing flex flex-col gap-4 select-none touch-pan-y"
          >
            <QuestionCard item={currentItem} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="sticky bottom-0 px-4 sm:px-6 py-4 flex gap-3 sm:gap-4 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/95 to-transparent">
        <button
          onClick={handlePrev}
          disabled={currentIdx === 0}
          className={`flex-1 rounded-2xl py-3.5 sm:py-4 flex items-center justify-center gap-2 border transition-all font-bold text-sm min-h-[52px] ${
            currentIdx === 0
              ? "bg-[#1A1A1A] text-zinc-600 border-zinc-800 opacity-50 cursor-not-allowed"
              : "bg-brand-brown-primary text-brand-gold border-brand-gold/30 hover:bg-brand-brown-secondary shadow-md active:scale-[0.98]"
          }`}
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
          Sateuacanna
        </button>

        <button
          onClick={handleNext}
          className="flex-1 rounded-2xl py-3.5 sm:py-4 bg-brand-brown-primary text-brand-gold border border-brand-gold/30 hover:bg-brand-brown-secondary flex items-center justify-center gap-2 shadow-md transition-all font-bold text-sm min-h-[52px] active:scale-[0.98]"
        >
          {currentIdx === totalQuestions - 1 ? (
            <>
              Réngsé
              <CheckCircle2 size={16} className="text-brand-success" />
            </>
          ) : (
            <>
              Salajengna
              <ChevronRight size={20} strokeWidth={2.5} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
