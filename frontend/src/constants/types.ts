export interface Movie {
  id: string;
  title: string;
  posterUri: string;
  year: number;
  genres: string[];
  duration: string;
  description: string;
  director: string;
  cast: string[];
  averageRating: number;
  reviewCount: number;
  sentiment?: { positive: number; neutral: number; negative: number };
}

export interface Review {
  id: string;
  movieId: string;
  movieTitle?: string;
  userId: string;
  username: string;
  avatarUri: string;
  rating: number;
  text: string;
  containsSpoilers: boolean;
  upvotes: number;
  downvotes: number;
  createdAt: string;
  helpfulCount?: number;
}

export interface User {
  id: string;
  username: string;
  avatarUri: string;
  bio?: string;
  reviewCount: number;
  helpfulCount: number;
  badgeCount: number;
  memberSince?: string;
}

export interface NotificationItem {
  id: string;
  type: 'upvote' | 'watchlist' | 'rating' | 'helpful' | 'spoiler_warning' | 'activity';
  title: string;
  body?: string;
  createdAt: string;
  read: boolean;
  icon?: string;
}
