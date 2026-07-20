# Algo Flashcards

A mobile-first flashcard app for drilling coding-interview algorithm patterns on the go. Card content is authored from two personal study guides: an algorithm trouble-spots reference and a problem-pattern recognition guide.

## Features

- 5 decks (~125 cards): Trouble Spots, Pattern Recognition, Keyword Hijacks & Decisions, Code Templates, and full TypeScript Implementations
- Leitner-box spaced repetition (5 boxes, intervals of 0/1/3/7/14 days) with two-button grading: **Again** and **Got it**
- Progress persisted in `localStorage` — no accounts, no backend, works offline once loaded
- Tap-to-flip 3D card animation, thumb-zone grading buttons, dark theme
- Web manifest so it can be added to a phone home screen as a standalone app

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3, Jotai (`atomWithStorage`).

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000 (or on your phone, your machine's LAN IP at port 3000).

## Structure

- `src/data/` — deck definitions and all card content (typed TypeScript)
- `src/lib/leitner.ts` — spaced-repetition box logic and due-queue building
- `src/store/atoms.ts` — localStorage-backed progress atom
- `src/app/` — Home (deck list), Study (`/study/[deckId]`), Browse (`/deck/[deckId]`)
- `src/components/` — flashcard, grade bar, deck cards, card text renderer
