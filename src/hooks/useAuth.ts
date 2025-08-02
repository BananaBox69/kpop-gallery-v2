import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // onAuthStateChanged returns a function to unsubscribe from the listener
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user); // Set the user state if logged in, or null if logged out
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  return { user };
}