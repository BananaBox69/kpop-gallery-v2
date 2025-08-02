import { useState, useEffect } from 'react';
import { signOut } from 'firebase/auth';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Photocard } from './Gallery';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export function AdminPanel() {
  const [cards, setCards] = useState<Photocard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  // State to track which card we are about to delete
  const [cardToDelete, setCardToDelete] = useState<Photocard | null>(null);

  const fetchCards = async () => {
    const querySnapshot = await getDocs(collection(db, "cards"));
    const fetchedCards = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Photocard[];
    setCards(fetchedCards);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchCards();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };
  
  const handleDeleteConfirm = async () => {
    if (!cardToDelete) return;
    try {
      // Delete the document from Firestore
      await deleteDoc(doc(db, "cards", cardToDelete.id));
      // Update the local state to remove the card from the UI instantly
      setCards(cards.filter(card => card.id !== cardToDelete.id));
    } catch (error) {
      console.error("Error deleting card: ", error);
    } finally {
      // Close the dialog
      setCardToDelete(null);
    }
  };

  return (
    <>
      <div className="bg-muted p-4 rounded-lg mb-8 border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Admin Panel</h2>
          <Button variant="destructive" onClick={handleLogout}>
            Logout
          </Button>
        </div>
        
        <div className="mb-4">
          <Button disabled>+ Create New Card</Button>
        </div>

        {isLoading ? <p>Loading cards...</p> : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Group</TableHead>
                <TableHead>Member</TableHead>
                <TableHead>Album</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cards.map((card) => (
                <TableRow key={card.id}>
                  <TableCell>{card.group}</TableCell>
                  <TableCell>{card.member}</TableCell>
                  <TableCell>{card.album}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="sm" disabled>Edit</Button>
                    {/* This button now opens the confirmation dialog */}
                    <Button variant="outline" size="sm" className="text-red-500" onClick={() => setCardToDelete(card)}>Delete</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      {/* The Confirmation Dialog for Deleting */}
      <AlertDialog open={!!cardToDelete} onOpenChange={() => setCardToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              {cardToDelete && ` ${cardToDelete.member} - ${cardToDelete.album} `}
              photocard from your database.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}