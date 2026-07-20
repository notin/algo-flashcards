"use client";

import Link from "next/link";
import type { Deck } from "@/data/types";
import type { DeckCounts } from "@/lib/leitner";

export function DeckCard({
  deck,
  counts,
}: {
  deck: Deck;
  counts: DeckCounts;
}) {
  const dueOrNew = counts.due + counts.fresh;

  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-semibold">{deck.name}</h2>
          <p className="mt-1 text-sm text-white/50">{deck.tagline}</p>
        </div>
        <span className="shrink-0 rounded-full bg-background px-2.5 py-1 text-xs tabular-nums text-white/60">
          {counts.total}
        </span>
      </div>

      <div className="mt-3 flex gap-3 text-xs text-white/50">
        <span>
          <span className="font-semibold text-accent">{counts.due}</span> due
        </span>
        <span>
          <span className="font-semibold text-white/80">{counts.fresh}</span> new
        </span>
        <span>
          <span className="font-semibold text-positive">{counts.mastered}</span>{" "}
          mastered
        </span>
      </div>

      <div className="mt-4 flex gap-2">
        <Link
          href={`/study/${deck.id}`}
          className="flex h-11 flex-1 items-center justify-center rounded-xl bg-accent text-sm font-semibold text-white active:bg-accent-hover"
        >
          {dueOrNew > 0 ? `Study (${dueOrNew})` : "Study"}
        </Link>
        <Link
          href={`/deck/${deck.id}`}
          className="flex h-11 items-center justify-center rounded-xl border border-border px-4 text-sm font-medium text-white/70 active:bg-surface-hover"
        >
          Browse
        </Link>
      </div>
    </div>
  );
}
