"use client";

import React from "react";
import { BookOpen } from "lucide-react";
import TeacherNotes from "@/components/notes/TeacherNotes";
import BottomNavbar from "@/components/navigation/BottomNavbar";

export default function CatatanPage() {
  return (
    <div className="flex flex-col flex-1 min-h-screen pb-safe relative bg-[#0F0F0F]">
      
      {/* Sticky Top Header */}
      <div className="sticky top-0 bg-[#0F0F0F]/85 backdrop-blur-md border-b border-brand-border/15 px-6 py-5 z-40 flex items-center gap-3">
        <div className="p-2 bg-brand-brown-primary/45 rounded-xl text-brand-gold border border-brand-gold/15">
          <BookOpen size={20} strokeWidth={2.5} />
        </div>
        <div className="flex flex-col">
          <h1 className="text-lg font-extrabold text-white tracking-wide">
            Buku Catetan
          </h1>
          <p className="text-xs text-brand-text-muted font-medium">
            Serat catetan bimbingan ngawulang santri / murid anjeun.
          </p>
        </div>
      </div>

      {/* Notebook Editor Container */}
      <div className="flex-1 py-6 flex flex-col items-center">
        <TeacherNotes />
      </div>

      {/* Floating Bottom Nav */}
      <BottomNavbar />
    </div>
  );
}
