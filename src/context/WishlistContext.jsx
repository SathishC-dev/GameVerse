import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';

const WishlistContext = createContext(null);
const STORAGE_KEY = 'gameverse:wishlist';

function readInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(readInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors (private mode, quota, etc.)
    }
  }, [items]);

  const addToWishlist = useCallback((game) => {
    setItems((prev) => (prev.some((g) => g.id === game.id) ? prev : [...prev, game]));
  }, []);

  const removeFromWishlist = useCallback((id) => {
    setItems((prev) => prev.filter((g) => g.id !== id));
  }, []);

  const toggleWishlist = useCallback((game) => {
    setItems((prev) =>
      prev.some((g) => g.id === game.id)
        ? prev.filter((g) => g.id !== game.id)
        : [...prev, game]
    );
  }, []);

  const isInWishlist = useCallback((id) => items.some((g) => g.id === id), [items]);

  const value = useMemo(
    () => ({ items, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist }),
    [items, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within a WishlistProvider');
  return ctx;
}
