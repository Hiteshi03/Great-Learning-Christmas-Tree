import { useCallback, useEffect, useState } from 'react';
import { STORAGE_KEY } from '../data/ornaments';
import type { Wish } from '../types/wish';

function loadWishes(): Wish[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Ignore malformed storage
  }
  return [];
}

function persistWishes(wishes: Wish[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
  } catch {
    // Ignore storage quota errors
  }
}

export function useWishes() {
  const [wishes, setWishes] = useState<Wish[]>(loadWishes);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setWishes(loadWishes());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const addWish = useCallback((wish: Wish) => {
    setWishes((prev) => {
      const next = [wish, ...prev];
      persistWishes(next);
      return next;
    });
  }, []);

  const toggleLike = useCallback((id: number) => {
    setWishes((prev) => {
      const next = prev.map((w) => {
        if (w.id !== id) return w;
        const liked = !w.liked;
        return {
          ...w,
          liked,
          likes: Math.max(0, w.likes + (liked ? 1 : -1)),
        };
      });
      persistWishes(next);
      return next;
    });
  }, []);

  const deleteWish = useCallback((id: number) => {
    setWishes((prev) => {
      const next = prev.filter((w) => w.id !== id);
      persistWishes(next);
      return next;
    });
  }, []);

  return {
    wishes,
    addWish,
    toggleLike,
    deleteWish,
  };
}
