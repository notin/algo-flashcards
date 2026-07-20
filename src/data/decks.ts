import type { Card, Deck } from "./types";
import { troubleSpotCards } from "./cards/trouble-spots";
import { patternCards } from "./cards/patterns";
import { hijackCards } from "./cards/hijacks";
import { templateCards } from "./cards/templates";

export const decks: Deck[] = [
  {
    id: "trouble",
    name: "Trouble Spots",
    tagline: "The algorithms that tripped me up, and exactly how",
  },
  {
    id: "patterns",
    name: "Pattern Recognition",
    tagline: "Problem shape and keywords to the right algorithm",
  },
  {
    id: "hijacks",
    name: "Keyword Hijacks & Decisions",
    tagline: "The decision questions that keyword-matching misses",
  },
  {
    id: "templates",
    name: "Code Templates",
    tagline: "Write the skeleton from memory",
  },
];

export const allCards: Card[] = [
  ...troubleSpotCards,
  ...patternCards,
  ...hijackCards,
  ...templateCards,
];

export function getDeck(deckId: string): Deck | undefined {
  return decks.find((deck) => deck.id === deckId);
}

export function getCards(deckId: string): Card[] {
  if (deckId === "all") return allCards;
  return allCards.filter((card) => card.deckId === deckId);
}
