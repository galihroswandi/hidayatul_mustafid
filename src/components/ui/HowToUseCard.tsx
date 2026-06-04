"use client";

import React, { useState, useEffect } from "react";
import { BookOpen, ChevronRight, Hand, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HowToUseCard() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem("hidayatul_guide_dismissed");
    if (!dismissed) {
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem("hidayatul_guide_dismissed", "true");
  };

  const steps = [
    {
      icon: "1",
      title: "Pilih Pasal",
      desc: "Ketok salah sahiji pasal dina daptar di handap.",
    },
    {
      icon: "2",
      title: "Baca Patarosan & Waleran",
      desc: "Patarosan = patarosan (tanya). Waleran = waleran (jawab). Aya terjemah perkata di handap saban katana.",
    },
    {
      icon: "3",
      title: "Pindah Patarosan",
      desc: "Geser ka kiri/kanan, atawa pencét tombol Salajengna / Sateuacanna.",
    },
  ];

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        className="mx-1 mb-2"
      >
        <div className="bg-brand-brown-primary/20 border border-brand-gold/25 rounded-2xl overflow-hidden">
          <div className="flex items-start justify-between gap-3 px-4 pt-4 pb-3">
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <div className="p-2 bg-brand-gold/15 rounded-xl shrink-0">
                <BookOpen size={18} className="text-brand-gold" />
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="text-sm font-bold text-white leading-snug">
                  Cara Ngagunakeun Aplikasi Ieu
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Gampil pikeun anu anyar diajar ilmu tajwid.
                </p>
              </div>
            </div>
            <button
              onClick={handleDismiss}
              className="p-1.5 -mr-1 rounded-full hover:bg-white/10 text-zinc-500 hover:text-zinc-300 transition-colors shrink-0"
              aria-label="Tutup panduan"
            >
              <X size={16} />
            </button>
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between px-4 py-2.5 bg-brand-gold/8 border-t border-brand-gold/15 text-brand-gold text-xs font-bold uppercase tracking-wider hover:bg-brand-gold/12 transition-colors"
          >
            <span className="flex items-center gap-2">
              <Hand size={14} />
              {isExpanded ? "Tutup panduan" : "Téken pikeun nempo langkah-langkahna"}
            </span>
            <ChevronRight
              size={14}
              className={`transition-transform ${isExpanded ? "rotate-90" : ""}`}
            />
          </button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="px-4 py-4 flex flex-col gap-3 border-t border-brand-gold/10">
                  {steps.map((step) => (
                    <div key={step.icon} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-brand-gold/20 text-brand-gold text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                        {step.icon}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white">{step.title}</p>
                        <p className="text-xs text-zinc-400 leading-relaxed mt-0.5">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
