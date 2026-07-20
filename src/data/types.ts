export type Card = {
  /** Stable id, e.g. "ts-bellman-trap". Progress is keyed by this. */
  id: string;
  deckId: string;
  /** Plain text; fenced ``` blocks are rendered as code. */
  front: string;
  back: string;
  /** Optional snippet rendered as a code block under the back text. */
  code?: string;
};

export type Deck = {
  id: string;
  name: string;
  tagline: string;
};
