"use client";

import { atomWithStorage } from "jotai/utils";
import type { ProgressMap } from "@/lib/leitner";

export const progressAtom = atomWithStorage<ProgressMap>(
  "flashcards-progress",
  {},
  undefined,
  { getOnInit: true }
);
