import {
  MOCK_MOVIES,
  MOCK_REVIEWS,
  MOCK_NOTIFICATIONS,
  MOCK_USER,
  MOCK_GENRES,
} from '../constants/mockData';
import type { Movie, Review, NotificationItem } from '../constants/types';
import { QUERY_KEYS } from '../constants';
import { useWatchlistStore } from '../store/useWatchlistStore';

/** Simulated API delay */
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function fetchTrendingMovies(): Promise<Movie[]> {
  await delay(400);
  return MOCK_MOVIES.slice(0, 6);
}

export async function fetchTopRatedMovies(): Promise<Movie[]> {
  await delay(400);
  return [...MOCK_MOVIES].sort((a, b) => b.averageRating - a.averageRating).slice(0, 6);
}

export async function fetchMovieById(id: string): Promise<Movie | null> {
  await delay(300);
  return MOCK_MOVIES.find((m) => m.id === id) ?? null;
}

export async function fetchReviewsByMovieId(movieId: string): Promise<Review[]> {
  await delay(350);
  return MOCK_REVIEWS.filter((r) => r.movieId === movieId);
}

export async function fetchCommunityFeed(sort: 'helpful' | 'recent' | 'rating'): Promise<Review[]> {
  await delay(400);
  const list = [...MOCK_REVIEWS];
  if (sort === 'helpful') list.sort((a, b) => b.upvotes - a.upvotes);
  if (sort === 'recent') list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  return list;
}

export async function fetchNotifications(): Promise<NotificationItem[]> {
  await delay(300);
  return MOCK_NOTIFICATIONS;
}

export async function fetchSearchResults(query: string, genre?: string): Promise<Movie[]> {
  await delay(350);
  let list = MOCK_MOVIES.filter(
    (m) =>
      m.title.toLowerCase().includes(query.toLowerCase()) ||
      m.genres.some((g) => g.toLowerCase().includes(query.toLowerCase()))
  );
  if (genre) list = list.filter((m) => m.genres.includes(genre));
  return list;
}

export function getCurrentUser() {
  return MOCK_USER;
}

export function getGenres() {
  return MOCK_GENRES;
}

export function getWatchlistMovies(): Movie[] {
  const ids = useWatchlistStore.getState().movieIds;
  return MOCK_MOVIES.filter((m) => ids.includes(m.id));
}
