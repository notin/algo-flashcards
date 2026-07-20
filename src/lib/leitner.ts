import type { Card } from "@/data/types";

export type CardProgress = {
  /** Leitner box 1-5. New cards have no progress entry at all. */
  box: number;
  /** Epoch ms at which the card becomes due again. */
  dueAt: number;
  /** Times the card was graded "Again". */
  lapses: number;
};

export type ProgressMap = Record<string, CardProgress>;

export const MAX_BOX = 5;

/** Review interval in days for boxes 1..5. Box 1 = every session. */
export const BOX_INTERVAL_DAYS = [0, 1, 3, 7, 14];

const DAY_MS = 24 * 60 * 60 * 1000;

export function intervalMs(box: number): number {
  const clamped = Math.min(Math.max(box, 1), MAX_BOX);
  return BOX_INTERVAL_DAYS[clamped - 1] * DAY_MS;
}

/** Apply a grade. `ok` = "Got it" (up one box), otherwise back to box 1. */
export function gradeCard(
  prev: CardProgress | undefined,
  ok: boolean,
  now: number
): CardProgress {
  if (!ok) {
    return { box: 1, dueAt: now, lapses: (prev?.lapses ?? 0) + 1 };
  }
  const box = Math.min((prev?.box ?? 1) + 1, MAX_BOX);
  return { box, dueAt: now + intervalMs(box), lapses: prev?.lapses ?? 0 };
}

export function isDue(progress: CardProgress | undefined, now: number): boolean {
  return progress !== undefined && progress.dueAt <= now;
}

export function isNew(progress: CardProgress | undefined): boolean {
  return progress === undefined;
}

/**
 * Study queue: due cards first (oldest due first), then new cards in
 * authored order.
 */
export function buildQueue(
  cards: Card[],
  progress: ProgressMap,
  now: number
): Card[] {
  const due = cards
    .filter((card) => isDue(progress[card.id], now))
    .sort((a, b) => progress[a.id].dueAt - progress[b.id].dueAt);
  const fresh = cards.filter((card) => isNew(progress[card.id]));
  return [...due, ...fresh];
}

export function shuffled<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export type DeckCounts = {
  total: number;
  due: number;
  fresh: number;
  /** Cards that have reached the top box. */
  mastered: number;
};

export function deckCounts(
  cards: Card[],
  progress: ProgressMap,
  now: number
): DeckCounts {
  let due = 0;
  let fresh = 0;
  let mastered = 0;
  for (const card of cards) {
    const p = progress[card.id];
    if (isNew(p)) fresh++;
    else if (isDue(p, now)) due++;
    if (p !== undefined && p.box === MAX_BOX) mastered++;
  }
  return { total: cards.length, due, fresh, mastered };
}
