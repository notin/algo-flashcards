import { BrowseDeck } from "@/components/BrowseDeck";

export default async function DeckPage({
  params,
}: {
  params: Promise<{ deckId: string }>;
}) {
  const { deckId } = await params;
  return <BrowseDeck deckId={deckId} />;
}
