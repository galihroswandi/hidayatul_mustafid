"use client";

import React, { useState, useEffect, useRef } from "react";
import { FileText, Save, Check } from "lucide-react";
import { motion } from "framer-motion";
import { chaptersData } from "@/data/chapters";

interface TeacherNotesProps {
  initialChapterId?: number;
}

export default function TeacherNotes({ initialChapterId = 1 }: TeacherNotesProps) {
  const [chapterId, setChapterId] = useState(initialChapterId);
  const [note, setNote] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved">("idle");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Load note from localStorage when chapterId changes
  useEffect(() => {
    const savedNotes = localStorage.getItem(`teacher_notes_ch_${chapterId}`);
    if (savedNotes) {
      setNote(savedNotes);
    } else {
      setNote("");
    }
    setSaveStatus("idle");
  }, [chapterId]);

  // Autosave after 1.5 seconds of typing
  useEffect(() => {
    if (!note) return;

    setSaveStatus("idle");
    const timer = setTimeout(() => {
      handleSave(note);
    }, 1500);

    return () => clearTimeout(timer);
  }, [note]);

  const handleSave = (contentToSave: string) => {
    setIsSaving(true);
    localStorage.setItem(`teacher_notes_ch_${chapterId}`, contentToSave);
    
    // Simulate slight save time for nice visual feedback
    setTimeout(() => {
      setIsSaving(false);
      setSaveStatus("saved");
    }, 400);
  };

  const activeChapter = chaptersData.find((c) => c.id === chapterId) || chaptersData[0];

  const placeholderText = `Serat catetan ngaos di dieu...
Contoh:
- Santri sering lepat ngaoskeun Ikhfa dina kalimah ieu.
- Pasihan tekenan dina makhraj Halqi nalika ngawulang.
- Target hafalan rengse dina 2 kali pertemuan.`;

  return (
    <div className="flex flex-col gap-6 w-full text-brand-text-primary px-4 pb-28">
      {/* Chapter Selector Dropdown */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[11px] font-extrabold uppercase tracking-widest text-brand-text-muted">
          Pilih Pasal / Bab Kitab
        </label>
        <select
          value={chapterId}
          onChange={(e) => setChapterId(Number(e.target.value))}
          className="w-full bg-brand-kitab-card border border-brand-border/60 rounded-2xl px-4 py-3 font-semibold text-brand-text-primary focus:outline-none focus:ring-2 focus:ring-brand-gold/50 cursor-pointer shadow-sm text-sm"
        >
          {chaptersData.map((ch) => (
            <option key={ch.id} value={ch.id}>
              {ch.number} — {ch.titleLatin}
            </option>
          ))}
        </select>
      </div>

      {/* Lined Paper Note Editor */}
      <div className="bg-brand-kitab-card border border-brand-border/60 rounded-[2rem] p-6 shadow-[inset_0_2px_8px_rgba(0,0,0,0.06),0_10px_35px_rgba(0,0,0,0.12)] relative overflow-hidden flex flex-col gap-4">
        
        {/* Notebook Header Decoration */}
        <div className="flex justify-between items-center border-b border-brand-border/65 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-brand-brown-primary/10 rounded-lg text-brand-brown-primary">
              <FileText size={18} />
            </div>
            <div className="flex flex-col">
              <h3 className="text-xs font-extrabold text-brand-text-primary uppercase tracking-widest">
                Catetan Pengajar
              </h3>
              <p className="text-[11px] text-brand-text-muted font-semibold italic">
                {activeChapter.titleLatin}
              </p>
            </div>
          </div>

          {/* Save Status Indicator */}
          <div className="text-[10px] font-bold text-brand-text-muted flex items-center gap-1 bg-brand-border/30 px-3 py-1 rounded-full">
            {isSaving ? (
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-ping" />
                Nyimpen...
              </span>
            ) : saveStatus === "saved" ? (
              <span className="flex items-center gap-1 text-brand-success font-extrabold">
                <Check size={11} strokeWidth={3.5} /> Disimpen
              </span>
            ) : (
              <span>Draf</span>
            )}
          </div>
        </div>

        {/* Lined Textarea Container */}
        <div className="relative mt-2">
          <textarea
            ref={textareaRef}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={placeholderText}
            className="w-full min-h-[300px] bg-transparent resize-none focus:outline-none font-medium text-[15px] text-brand-text-primary tracking-wide leading-8 lined-paper border-0 p-0 focus:ring-0 placeholder:text-brand-text-muted/40"
            style={{
              fontFamily: "inherit",
            }}
          />
        </div>
      </div>

      {/* Save Button */}
      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => handleSave(note)}
        className="w-full bg-gradient-to-r from-brand-brown-primary to-brand-brown-secondary text-white font-bold py-4 rounded-2xl shadow-[0_6px_20px_rgba(75,46,5,0.25)] flex justify-center items-center gap-2 border border-brand-gold/30 hover:shadow-[0_8px_25px_rgba(75,46,5,0.35)] transition-all cursor-pointer"
      >
        <Save size={18} className="text-brand-gold" />
        Simpen Catetan
      </motion.button>
    </div>
  );
}
