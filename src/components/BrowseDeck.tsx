"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAtomValue } from "jotai";
import { getCards, getDeck } from "@/data/decks";
import { MAX_BOX } from "@/lib/leitner";
import { progressAtom } from "@/store/atoms";
import { CardText } from "./CardText";

export function BrowseDeck({ deckId }: { deckId: string }) {
  const deck = getDeck(deckId);
  const cards = getCards(deckId);
  const progress = useAtomValue(progressAtom);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!deck) {
    return (
      <main className="mx-auto max-w-lg p-6">
        <p className="text-white/70">Deck not found.</p>
        <Link href="/" className="mt-4 inline-block text-sm text-accent">
          &larr; Back
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-dvh max-w-lg px-4 pb-10 pt-[max(1rem,env(safe-area-inset-top))]">
      <header className="mb-5">
        <Link href="/" className="text-sm text-white/60">
          &larr; Back
        </Link>
        <h1 className="mt-2 text-xl font-bold">{deck.name}</h1>
        <p className="mt-1 text-sm text-white/50">
          {deck.tagline} · {cards.length} cards
        </p>
        <Link
          href={`/study/${deck.id}`}
          className="mt-4 flex h-11 w-full items-center justify-center rounded-xl bg-accent text-sm font-semibold text-white active:bg-accent-hover"
        >
          Study this deck
        </Link>
      </header>

      <ul className="space-y-3">
        {cards.map((card, i) => {
          const p = mounted ? progress[card.id] : undefined;
          const box = p?.box ?? 0;
          return (
            <li
              key={card.id}
              className="rounded-2xl border border-border bg-surface p-4"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-white/40">
                  #{i + 1}
                </span>
                <BoxBadge box={box} />
              </div>
              <CardText
                text={card.front}
                className="text-sm leading-relaxed text-white/90"
              />
              <div className="my-3 border-t border-border" />
              <CardText
                text={card.back}
                className="text-sm leading-relaxed text-white/70"
              />
              {card.code && (
                <pre className="mt-3 overflow-x-auto whitespace-pre rounded-lg bg-background/80 p-3 font-mono text-[11px] leading-relaxed text-white/85">
                  {card.code}
                </pre>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}

function BoxBadge({ box }: { box: number }) {
  if (box === 0) {
    return (
      <span className="rounded-full bg-background px-2 py-0.5 text-[11px] text-white/40">
        new
      </span>
    );
  }
  const mastered = box === MAX_BOX;
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[11px] tabular-nums ${
        mastered
          ? "bg-positive/15 text-positive"
          : "bg-background text-white/50"
      }`}
    >
      box {box}
    </span>
  );
}
