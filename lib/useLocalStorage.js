'use client';
import { useCallback, useEffect, useState } from 'react';

// Small localStorage-backed state hook; hydrates after mount to avoid SSR mismatch.
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(initial);

  useEffect(() => {
    const read = () => {
      try {
        const raw = localStorage.getItem(key);
        if (raw != null) setValue(JSON.parse(raw));
      } catch {}
    };
    read();
    const onStorage = (e) => e.key === key && read();
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key]);

  const update = useCallback(
    (next) => {
      setValue((prev) => {
        const v = typeof next === 'function' ? next(prev) : next;
        try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
        return v;
      });
    },
    [key]
  );
  return [value, update];
}

export function useFavorites() {
  const [favs, setFavs] = useLocalStorage('favorites', []);
  const toggle = useCallback(
    (id) => setFavs((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])),
    [setFavs]
  );
  return { favs, toggle, isFav: (id) => favs.includes(id) };
}
