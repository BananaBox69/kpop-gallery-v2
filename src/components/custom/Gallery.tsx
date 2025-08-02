import { useState, useEffect, useMemo } from "react"; // 👈 1. Import useMemo
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PhotocardCarousel } from './PhotocardCarousel';

export interface Photocard {
  id: string;
  album: string;
  group: string;
  imageUrl: string;
  member: string;
  price: number;
  tags?: string[];
}

// A new type to describe our structured data
type GroupedCards = {
  [group: string]: {
    [member: string]: Photocard[];
  };
};

export function Gallery() {
  const [cards, setCards] = useState<Photocard[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const cardsCollectionRef = collection(db, "cards");
        const querySnapshot = await getDocs(cardsCollectionRef);
        const fetchedCards = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Photocard[];
        setCards(fetchedCards);
      } catch (error) {
        console.error("Error fetching cards: ", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCards();
  }, []);

  // 2. Use useMemo to group the cards by group, then by member
  const groupedCards = useMemo(() => {
    return cards.reduce<GroupedCards>((acc, card) => {
      const { group, member } = card;
      // If the group doesn't exist in our accumulator, create it
      if (!acc[group]) {
        acc[group] = {};
      }
      // If the member doesn't exist in the group, create their array
      if (!acc[group][member]) {
        acc[group][member] = [];
      }
      // Add the current card to the correct member's array
      acc[group][member].push(card);
      return acc;
    }, {});
  }, [cards]); // This calculation re-runs only when the 'cards' array changes

  if (isLoading) {
    return <div className="text-center p-10">Loading your collection...</div>;
  }

  // 3. Render the structured data
  return (
    <div className="mt-8">
      {Object.entries(groupedCards).map(([groupName, members]) => (
        <section key={groupName} className="mb-12">
          <h2 className="text-3xl font-bold border-b-2 border-primary pb-2 mb-6">
            {groupName}
          </h2>
          {Object.entries(members).map(([memberName, memberCards]) => (
            <div key={memberName} className="mb-8">
              <h3 className="text-2xl font-semibold text-muted-foreground">
                {memberName}
              </h3>
              <PhotocardCarousel cards={memberCards} />
              {/* We will replace this with the carousel in the next step! */}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}