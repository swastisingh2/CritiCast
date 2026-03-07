import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface WatchlistState {
  movieIds: string[];
  addToWatchlist: (id: string) => void;
  removeFromWatchlist: (id: string) => void;
  isInWatchlist: (id: string) => boolean;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      movieIds: [],
      addToWatchlist: (id) =>
        set((s) => (s.movieIds.includes(id) ? s : { movieIds: [...s.movieIds, id] })),
      removeFromWatchlist: (id) =>
        set((s) => ({ movieIds: s.movieIds.filter((x) => x !== id) })),
      isInWatchlist: (id) => get().movieIds.includes(id),
    }),
    { name: 'criticast-watchlist', storage: createJSONStorage(() => AsyncStorage) }
  )
);
