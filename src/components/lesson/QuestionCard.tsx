import React from "react";
import ArabicText from "../ui/ArabicText";
import ArabicPerkata from "../ui/ArabicPerkata";
import { QAItem } from "@/data/chapters";
import { HelpCircle } from "lucide-react";

interface QuestionCardProps {
  item: QAItem;
}

export default function QuestionCard({ item }: QuestionCardProps) {
  return (
    <div className="flex flex-col gap-4 sm:gap-5 w-full text-brand-text-primary">
      {/* Question Card — PATAROSAN */}
      <div className="bg-brand-kitab-card border border-brand-border/60 rounded-2xl sm:rounded-[2rem] p-4 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] relative overflow-hidden flex flex-col gap-3 sm:gap-4">
        <div className="flex justify-between items-center gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-gold bg-brand-brown-primary/10 px-3 py-1 rounded-full border border-brand-gold/25">
            Patarosan
          </span>
          <span className="text-[10px] text-brand-text-muted font-medium italic hidden sm:inline">
            (Patarosan / Pertanyaan)
          </span>
        </div>

        <div className="py-1 flex justify-start text-right w-full overflow-x-auto">
          {item.questionWords ? (
            <ArabicPerkata words={item.questionWords} size="sm" />
          ) : (
            <ArabicText
              text={item.questionArabic}
              className="text-brand-brown-primary text-center !leading-relaxed drop-shadow-sm font-bold w-full"
              size="md"
            />
          )}
        </div>

        <div className="flex flex-col gap-2 pt-2 border-t border-brand-border/40">
          <div className="flex items-start gap-2">
            <HelpCircle size={14} className="text-brand-text-muted shrink-0 mt-0.5" />
            <h4 className="text-sm sm:text-base font-bold text-brand-text-primary leading-relaxed">
              {item.questionLatin}
            </h4>
          </div>
          {item.transliteration && (
            <p className="text-xs sm:text-[13px] text-brand-text-muted italic leading-relaxed font-medium pl-5">
              &ldquo;{item.transliteration}&rdquo;
            </p>
          )}
        </div>
      </div>

      {/* Answer Section — WALERAN */}
      <div className="bg-brand-kitab-card/95 border border-brand-border/40 rounded-2xl sm:rounded-[2rem] p-4 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex flex-col gap-3 sm:gap-4">
        <div className="flex justify-between items-center gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-success bg-brand-success/10 px-3 py-1 rounded-full border border-brand-success/30">
            Waleran
          </span>
          <span className="text-[10px] text-brand-text-muted font-medium italic hidden sm:inline">
            (Waleran / Jawaban)
          </span>
        </div>

        <div className="py-1 flex justify-start text-right w-full overflow-x-auto">
          {item.answerWords ? (
            <ArabicPerkata words={item.answerWords} size="md" />
          ) : (
            <ArabicText
              text={item.answerArabic}
              className="text-brand-text-primary !leading-loose font-normal w-full"
              size="lg"
            />
          )}
        </div>

        <div className="pt-3 border-t border-brand-border/40 flex flex-col gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-text-muted">
            Katerangan
          </span>
          <div className="text-sm sm:text-[15px] text-brand-text-primary/90 leading-relaxed whitespace-pre-line font-medium">
            {item.answerExplanation}
          </div>
        </div>
      </div>
    </div>
  );
}
