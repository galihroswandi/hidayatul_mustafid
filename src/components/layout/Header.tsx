import React from "react";
import ArabicText from "../ui/ArabicText";

export default function Header() {
  return (
    <header className="relative bg-gradient-to-br from-brand-brown-primary via-[#5a3607] to-brand-brown-secondary px-6 pt-8 pb-8 rounded-b-[2.5rem] shadow-[0_10px_30px_rgba(0,0,0,0.35)] overflow-hidden border-b border-brand-gold/30">
      {/* Decorative Islamic Geometric Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-5 mix-blend-overlay pointer-events-none" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M40 0 L80 40 L40 80 L0 40 Z' fill='%23C9A86A' fill-opacity='0.6'/%3E%3Ccircle cx='40' cy='40' r='10' fill='none' stroke='%23C9A86A' stroke-width='1.5'/%3E%3Cpath d='M40 0 L40 80 M0 40 L80 40' stroke='%23C9A86A' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Gold Accent Top Border Shape */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-brand-gold to-transparent opacity-60" />

      {/* Header Content */}
      <div className="flex flex-col items-center text-center relative z-10">
        <span className="text-brand-gold font-arabic text-xl mb-1 drop-shadow-md">
          هِدَايَةُ الْمُسْتَفِيْدِ
        </span>
        <h1 className="text-2xl font-bold tracking-wide text-white drop-shadow-sm font-sans">
          Hidayatul Mustafid
        </h1>
        <p className="text-brand-gold/85 text-xs sm:text-sm font-semibold uppercase tracking-widest mt-1 mb-5 sm:mb-6">
          Ilmu Tajwid — Kitab Hidayatul Mustafid
        </p>
        <p className="text-white/70 text-xs sm:text-sm font-medium mb-4 max-w-xs leading-relaxed">
          Diajar ilmu tajwid kana basa Sunda, saperti kitab asli. Pilih pasal di handap pikeun mimiti.
        </p>

        {/* Basmalah */}
        <div className="w-full flex justify-center py-3 border-t border-b border-brand-gold/15 bg-black/10 backdrop-blur-sm rounded-lg px-4">
          <ArabicText 
            text="بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ" 
            className="text-brand-gold text-center !text-3xl leading-relaxed" 
            size="md"
          />
        </div>
      </div>
    </header>
  );
}
