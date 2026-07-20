"use client";

import type { Card } from "@/data/types";
import { CardText } from "./CardText";

export function Flashcard({
  card,
  flipped,
  onFlip,
}: {
  card: Card;
  flipped: boolean;
  onFlip: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onFlip}
      className="perspective relative block h-full w-full text-left"
      aria-label={flipped ? "Card answer, tap to see question" : "Card question, tap to flip"}
    >
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-300 ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front */}
        <div className="backface-hidden absolute inset-0 flex flex-col overflow-y-auto rounded-2xl border border-border bg-surface p-5">
          <span className="mb-3 shrink-0 text-[11px] font-semibold uppercase tracking-widest text-white/40">
            Question
          </span>
          <CardText
            text={card.front}
            className="text-[15px] leading-relaxed text-white/90"
          />
          <span className="mt-auto shrink-0 pt-5 text-center text-xs text-white/30">
            tap to flip
          </span>
        </div>

        {/* Back */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col overflow-y-auto rounded-2xl border border-accent/50 bg-surface p-5">
          <span className="mb-3 shrink-0 text-[11px] font-semibold uppercase tracking-widest text-accent">
            Answer
          </span>
          <CardText
            text={card.back}
            className="text-[15px] leading-relaxed text-white/90"
          />
          {card.code && (
            <pre className="mt-3 overflow-x-auto whitespace-pre rounded-lg bg-background/80 p-3 font-mono text-[11px] leading-relaxed text-white/85">
              {card.code}
            </pre>
          )}
        </div>
      </div>
    </button>
  );
}
