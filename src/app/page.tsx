"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/layout/Header";
import LessonCard from "@/components/lesson/LessonCard";
import BottomNavbar from "@/components/navigation/BottomNavbar";
import HowToUseCard from "@/components/ui/HowToUseCard";
import { chaptersData } from "@/data/chapters";
import Link from "next/link";
import { PlayCircle } from "lucide-react";

export default function HomePage() {
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [lastChapterId, setLastChapterId] = useState<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("hidayatul_bookmarks");
    if (saved) {
      try {
        setBookmarks(JSON.parse(saved));
      } catch (e) {
        console.error("Gagal memuat bookmark:", e);
      }
    }

    const lastChapter = localStorage.getItem("hidayatul_last_chapter");
    if (lastChapter) {
      setLastChapterId(Number(lastChapter));
    }
  }, []);

  const handleBookmarkToggle = (chapterId: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = bookmarks.includes(chapterId)
      ? bookmarks.filter((id) => id !== chapterId)
      : [...bookmarks, chapterId];

    setBookmarks(updated);
    localStorage.setItem("hidayatul_bookmarks", JSON.stringify(updated));
  };

  const continueChapter = lastChapterId
    ? chaptersData.find((c) => c.id === lastChapterId)
    : null;

  return (
    <div className="flex flex-col flex-1 min-h-screen pb-safe">
      <Header />

      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6 flex flex-col gap-4 overflow-y-auto">
        <HowToUseCard />

        {continueChapter && (
          <Link href={`/pasal/${continueChapter.id}`} className="block">
            <div className="bg-brand-brown-primary/30 border border-brand-gold/30 rounded-2xl p-4 flex items-center gap-3 hover:bg-brand-brown-primary/40 transition-colors active:scale-[0.99]">
              <div className="p-2.5 bg-brand-gold/15 rounded-xl shrink-0">
                <PlayCircle size={22} className="text-brand-gold" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-brand-gold mb-0.5">
                  Teruskeun Diajar
                </p>
                <p className="text-sm font-bold text-white truncate">
                  {continueChapter.number} — {continueChapter.titleLatin}
                </p>
              </div>
            </div>
          </Link>
        )}

        <div className="flex flex-col gap-1 mb-1 px-1">
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-brand-gold">
            Daptar Pasal
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm font-medium leading-relaxed">
            Pilih pasal di handap pikeun mimiti diajar. Saban pasal ngandung patarosan jeung waleran kitab Hidayatul Mustafid.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:gap-4">
          {chaptersData.map((chapter) => (
            <LessonCard
              key={chapter.id}
              chapter={chapter}
              isBookmarked={bookmarks.includes(chapter.id)}
              onBookmarkToggle={handleBookmarkToggle}
            />
          ))}
        </div>
      </div>

      <BottomNavbar />
    </div>
  );
}
