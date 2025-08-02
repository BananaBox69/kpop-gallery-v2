import { create } from 'zustand';

// First, let's define what a "Photocard" looks like for our app.
// We will expand on this later.
export interface Photocard {
  id: string;
  member: string;
  album: string;
}

// Next, we define the state and the actions for our store.
interface BasketState {
  cards: Photocard[];
  addCard: (card: Photocard) => void;
  removeCard: (cardId: string) => void;
  clearBasket: () => void;
}

// Finally, we create the store using Zustand!
export const useBasketStore = create<BasketState>((set) => ({
  // The initial state of the basket, with one test card.
  cards: [{ id: 'dummy-1', member: 'WINTER', album: 'Savage' }],

  // The 'addCard' action. It takes a new card and adds it to the existing array.
  addCard: (card) => 
    set((state) => ({ cards: [...state.cards, card] })),

  // The 'removeCard' action. It filters the array, keeping every card
  // except the one with the matching ID.
  removeCard: (cardId) =>
    set((state) => ({ cards: state.cards.filter((card) => card.id !== cardId) })),

  // The 'clearBasket' action. It resets the cards array to be empty.
  clearBasket: () => 
    set({ cards: [] }),
}));