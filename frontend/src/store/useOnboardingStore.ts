import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface OnboardingState {
  hasCompletedOnboarding: boolean;
  selectedGenres: string[];
  favoriteMovieIds: string[];
  setHasCompletedOnboarding: (value: boolean) => void;
  setSelectedGenres: (genres: string[]) => void;
  setFavoriteMovieIds: (ids: string[]) => void;
  toggleGenre: (genre: string) => void;
  toggleFavoriteMovie: (id: string) => void;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      hasCompletedOnboarding: false,
      selectedGenres: [],
      favoriteMovieIds: [],
      setHasCompletedOnboarding: (value) => set({ hasCompletedOnboarding: value }),
      setSelectedGenres: (genres) => set({ selectedGenres: genres }),
      setFavoriteMovieIds: (ids) => set({ favoriteMovieIds: ids }),
      toggleGenre: (genre) =>
        set((s) => ({
          selectedGenres: s.selectedGenres.includes(genre)
            ? s.selectedGenres.filter((g) => g !== genre)
            : [...s.selectedGenres, genre],
        })),
      toggleFavoriteMovie: (id) =>
        set((s) => ({
          favoriteMovieIds: s.favoriteMovieIds.includes(id)
            ? s.favoriteMovieIds.filter((x) => x !== id)
            : [...s.favoriteMovieIds, id],
        })),
    }),
    { name: 'criticast-onboarding', storage: createJSONStorage(() => AsyncStorage) }
  )
);
