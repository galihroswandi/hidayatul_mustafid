"use client";

import React, { useState, useEffect } from "react";
import { Bookmark, Inbox } from "lucide-react";
import LessonCard from "@/components/lesson/LessonCard";
import BottomNavbar from "@/components/navigation/BottomNavbar";
import { chaptersData } from "@/data/chapters";

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<number[]>([]);

  // Load bookmarks on mount safely on client-side
  useEffect(() => {
    const saved = localStorage.getItem("hidayatul_bookmarks");
    if (saved) {
      try {
        setBookmarks(JSON.parse(saved));
      } catch (e) {
        console.error("Gagal memuat bookmark:", e);
      }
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

  const bookmarkedChapters = chaptersData.filter((ch) => bookmarks.includes(ch.id));

  return (
    <div className="flex flex-col flex-1 min-h-screen pb-safe relative bg-[#0F0F0F]">
      
      {/* Sticky Header */}
      <div className="sticky top-0 bg-[#0F0F0F]/85 backdrop-blur-md border-b border-brand-border/15 px-6 py-5 z-40 flex items-center gap-3">
        <div className="p-2 bg-brand-brown-primary/45 rounded-xl text-brand-gold border border-brand-gold/15">
          <Bookmark size={20} strokeWidth={2.5} className="fill-brand-gold" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-lg font-extrabold text-white tracking-wide">
            Bookmark Simpanan
          </h1>
          <p className="text-xs text-brand-text-muted font-medium">
            Daptar pasal penting anu disimpen ku anjeun pikeun diajar deui.
          </p>
        </div>
      </div>

      {/* Bookmarks List */}
      <div className="flex-1 px-4 py-6 flex flex-col gap-4 overflow-y-auto">
        {bookmarkedChapters.length > 0 ? (
          <div className="flex flex-col gap-4">
            {bookmarkedChapters.map((chapter) => (
              <LessonCard
                key={chapter.id}
                chapter={chapter}
                isBookmarked={true}
                onBookmarkToggle={handleBookmarkToggle}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-8 mt-12 gap-4">
            <div className="p-4 bg-white/5 rounded-full border border-zinc-800 text-zinc-600">
              <Inbox size={40} strokeWidth={1.5} />
            </div>
            <div className="flex flex-col gap-1 max-w-[260px]">
              <h3 className="text-sm font-bold text-zinc-300">
                Teu Acan Aya Bookmark
              </h3>
              <p className="text-xs text-brand-text-muted leading-relaxed font-medium">
                Ketok ikon bookmark dina pasal anu nuju diajar pikeun nambihan di dieu.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Floating Bottom Nav */}
      <BottomNavbar />
    </div>
  );
}
