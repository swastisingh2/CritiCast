export const QUERY_KEYS = {
  movies: ['movies'] as const,
  movie: (id: string) => ['movie', id] as const,
  reviews: (movieId?: string) => (movieId ? ['reviews', movieId] : ['reviews']) as readonly string[],
  trending: ['trending'] as const,
  topRated: ['topRated'] as const,
  search: (query: string) => ['search', query] as const,
  notifications: ['notifications'] as const,
  watchlist: ['watchlist'] as const,
  communityFeed: ['communityFeed'] as const,
} as const;

export const LIST_LIMIT = 20;
export const POSTER_ASPECT = 2 / 3;
