import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useBasketStore } from "@/store/basketStore"; // 👈 1. IMPORT our store

export function Basket() {
  // 2. GET the cards array and removeCard function from the store
  const { cards, removeCard } = useBasketStore();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="fixed bottom-6 right-6 z-50">
          <Button size="lg" className="relative rounded-full h-16 w-16 text-3xl">
            🛒
            {/* A small badge to show the number of items in the basket */}
            {cards.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-sm text-white">
                {cards.length}
              </span>
            )}
          </Button>
        </div>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Your Basket</DialogTitle>
          <DialogDescription>
            Here are the photocards you've selected for trade or sale.
          </DialogDescription>
        </DialogHeader>

        {/* 3. CONDITIONALLY RENDER the list of cards */}
        <div className="mt-4">
          {cards.length === 0 ? (
            <p>Your basket is empty.</p>
          ) : (
            <ul className="space-y-2">
              {/* 4. MAP over the cards and display each one */}
              {cards.map((card) => (
                <li key={card.id} className="flex items-center justify-between p-2 rounded-md bg-muted">
                  <span>
                    {card.member} - <span className="text-muted-foreground">{card.album}</span>
                  </span>
                  {/* 5. ADD a remove button that calls the store's action */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeCard(card.id)}
                  >
                    &times;
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}