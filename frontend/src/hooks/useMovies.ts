import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchTrendingMovies,
  fetchTopRatedMovies,
  fetchMovieById,
  fetchReviewsByMovieId,
  fetchCommunityFeed,
  fetchSearchResults,
  fetchNotifications,
  getWatchlistMovies,
} from '../services/api';
import { QUERY_KEYS } from '../constants';
import { useWatchlistStore } from '../store/useWatchlistStore';
import { MOCK_MOVIES } from '../constants/mockData';

export function useTrendingMovies() {
  return useQuery({ queryKey: QUERY_KEYS.trending, queryFn: fetchTrendingMovies });
}

export function useTopRatedMovies() {
  return useQuery({ queryKey: QUERY_KEYS.topRated, queryFn: fetchTopRatedMovies });
}

export function useMovie(id: string | null) {
  return useQuery({
    queryKey: QUERY_KEYS.movie(id ?? ''),
    queryFn: () => fetchMovieById(id!),
    enabled: !!id,
  });
}

export function useReviews(movieId: string | null) {
  return useQuery({
    queryKey: QUERY_KEYS.reviews(movieId ?? undefined),
    queryFn: () => fetchReviewsByMovieId(movieId!),
    enabled: !!movieId,
  });
}

export function useCommunityFeed(sort: 'helpful' | 'recent' | 'rating') {
  return useQuery({
    queryKey: [...QUERY_KEYS.communityFeed, sort],
    queryFn: () => fetchCommunityFeed(sort),
  });
}

export function useSearch(query: string, genre?: string) {
  return useQuery({
    queryKey: QUERY_KEYS.search(query),
    queryFn: () => fetchSearchResults(query, genre),
    enabled: query.length >= 1,
  });
}

export function useNotifications() {
  return useQuery({ queryKey: QUERY_KEYS.notifications, queryFn: fetchNotifications });
}

export function useWatchlist() {
  const movieIds = useWatchlistStore((s) => s.movieIds);
  return MOCK_MOVIES.filter((m) => movieIds.includes(m.id));
}
