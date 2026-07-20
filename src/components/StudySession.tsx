"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAtom } from "jotai";
import { getCards, getDeck } from "@/data/decks";
import type { Card } from "@/data/types";
import { buildQueue, gradeCard, shuffled } from "@/lib/leitner";
import { progressAtom } from "@/store/atoms";
import { Flashcard } from "./Flashcard";
import { GradeBar } from "./GradeBar";

export function StudySession({ deckId }: { deckId: string }) {
  const deck = getDeck(deckId);
  const deckName = deckId === "all" ? "All decks" : deck?.name;
  const cards = getCards(deckId);

  const [progress, setProgress] = useAtom(progressAtom);
  const [queue, setQueue] = useState<Card[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [stats, setStats] = useState({ again: 0, got: 0 });

  // Snapshot the queue once on mount so grading doesn't reshuffle it.
  useEffect(() => {
    setQueue(buildQueue(cards, progress, Date.now()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (deckName === undefined) {
    return (
      <Screen title="Deck not found">
        <EmptyState message="This deck doesn't exist.">
          <HomeLink />
        </EmptyState>
      </Screen>
    );
  }

  if (queue === null) {
    return <Screen title={deckName} />;
  }

  if (queue.length === 0) {
    return (
      <Screen title={deckName}>
        <EmptyState message="Nothing due right now. Nice work.">
          <button
            type="button"
            onClick={() => {
              setQueue(shuffled(cards));
              setIndex(0);
              setFlipped(false);
              setStats({ again: 0, got: 0 });
            }}
            className="h-12 rounded-xl bg-accent px-6 text-sm font-semibold text-white active:bg-accent-hover"
          >
            Study anyway (shuffle all)
          </button>
          <HomeLink />
        </EmptyState>
      </Screen>
    );
  }

  if (index >= queue.length) {
    const total = stats.again + stats.got;
    const pct = total > 0 ? Math.round((stats.got / total) * 100) : 0;
    return (
      <Screen title={deckName}>
        <EmptyState message="Session complete!">
          <div className="rounded-2xl border border-border bg-surface px-8 py-6 text-center">
            <p className="text-4xl font-bold">{pct}%</p>
            <p className="mt-2 text-sm text-white/60">
              {stats.got} got it · {stats.again} again · {total} reviews
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setQueue(buildQueue(cards, progress, Date.now()));
              setIndex(0);
              setFlipped(false);
              setStats({ again: 0, got: 0 });
            }}
            className="h-12 rounded-xl bg-accent px-6 text-sm font-semibold text-white active:bg-accent-hover"
          >
            Study again
          </button>
          <HomeLink />
        </EmptyState>
      </Screen>
    );
  }

  const card = queue[index];
  const sessionPct = Math.round((index / queue.length) * 100);

  const handleGrade = (ok: boolean) => {
    const now = Date.now();
    setProgress((prev) => ({
      ...prev,
      [card.id]: gradeCard(prev[card.id], ok, now),
    }));
    setStats((prev) =>
      ok ? { ...prev, got: prev.got + 1 } : { ...prev, again: prev.again + 1 }
    );
    // "Again" cards come back later in the same session.
    if (!ok) setQueue((prev) => (prev === null ? prev : [...prev, card]));
    setFlipped(false);
    setIndex((prev) => prev + 1);
  };

  return (
    <Screen
      title={deckName}
      subtitle={`${index + 1} / ${queue.length}`}
      progressPct={sessionPct}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-4 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="min-h-0 flex-1">
          <Flashcard
            card={card}
            flipped={flipped}
            onFlip={() => setFlipped((prev) => !prev)}
          />
        </div>
        <GradeBar
          flipped={flipped}
          onFlip={() => setFlipped(true)}
          onGrade={handleGrade}
        />
      </div>
    </Screen>
  );
}

function Screen({
  title,
  subtitle,
  progressPct,
  children,
}: {
  title: string;
  subtitle?: string;
  progressPct?: number;
  children?: React.ReactNode;
}) {
  return (
    <main className="mx-auto flex h-dvh max-w-lg flex-col">
      <header className="shrink-0 px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between">
          <Link href="/" className="-ml-1 p-1 text-sm text-white/60">
            &larr; Back
          </Link>
          <h1 className="text-sm font-semibold">{title}</h1>
          <span className="min-w-12 text-right text-sm tabular-nums text-white/60">
            {subtitle ?? ""}
          </span>
        </div>
        {progressPct !== undefined && (
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
      </header>
      {children}
    </main>
  );
}

function EmptyState({
  message,
  children,
}: {
  message: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 p-6">
      <p className="text-center text-lg font-medium text-white/80">{message}</p>
      {children}
    </div>
  );
}

function HomeLink() {
  return (
    <Link
      href="/"
      className="text-sm text-white/50 underline underline-offset-4"
    >
      Back to decks
    </Link>
  );
}
