"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAtomValue } from "jotai";
import { allCards, decks, getCards } from "@/data/decks";
import { deckCounts } from "@/lib/leitner";
import { progressAtom } from "@/store/atoms";
import { DeckCard } from "./DeckCard";

export function HomePage() {
  const stored = useAtomValue(progressAtom);
  // Wait for mount so localStorage progress and Date.now() match the client.
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState(0);
  useEffect(() => {
    setNow(Date.now());
    setReady(true);
  }, []);
  const progress = ready ? stored : {};
  const overall = deckCounts(allCards, progress, now);
  const dueOrNew = overall.due + overall.fresh;

  return (
    <main className="mx-auto min-h-dvh max-w-lg px-4 pb-10 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <header className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">
          On the go
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">
          Algo Flashcards
        </h1>
        <p className="mt-2 text-sm text-white/50">
          {overall.due} due · {overall.fresh} new · {overall.mastered}/
          {overall.total} mastered
        </p>
      </header>

      <Link
        href="/study/all"
        className="mb-5 flex h-12 w-full items-center justify-center rounded-xl bg-accent text-sm font-semibold text-white active:bg-accent-hover"
      >
        {dueOrNew > 0 ? `Study all due (${dueOrNew})` : "Study all decks"}
      </Link>

      <div className="space-y-3">
        {decks.map((deck) => (
          <DeckCard
            key={deck.id}
            deck={deck}
            counts={deckCounts(getCards(deck.id), progress, now)}
          />
        ))}
      </div>
    </main>
  );
}
