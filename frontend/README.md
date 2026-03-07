# CritiCast Frontend

Production-quality mobile frontend for **CritiCast** – a movie review platform – built with **React Native (Expo)** and **TypeScript**.

## Tech stack

- **React Native** with **Expo** (SDK 54)
- **TypeScript**
- **React Navigation** (bottom tabs + native stack)
- **TanStack Query** (server state, caching)
- **Zustand** (local UI state, persistence)
- **FlashList** (lists)
- **expo-image** (posters, caching)
- **expo-haptics** (feedback)

## Design

- **Cinematic dark theme**: `#0F0F0F` background, `#1E1E1E` cards, `#FF3D00` accent, `#FFD54F` ratings
- Card-based layout, 12–16px rounded corners
- Bottom tabs: Home, Search, Community, Alerts, Profile
- Central **FAB** for quick “Write review”

## Project structure

```
frontend/
├── App.tsx                 # Root: QueryClient, Navigation, Onboarding gate
├── index.ts                # Expo entry
├── app.json
├── src/
│   ├── components/         # MovieCard, ReviewCard, RatingStars, SearchBar, FAB, etc.
│   ├── navigation/         # RootNavigator (tabs + stack)
│   ├── screens/            # Home, Search, Community, Profile, MovieDetail, WriteReview, etc.
│   ├── services/           # api.ts (mock data + fetch helpers)
│   ├── store/              # Zustand: UI, onboarding, watchlist
│   ├── hooks/              # useMovies, useTrending, useReviews, etc.
│   ├── constants/          # types, QUERY_KEYS, mock data
│   ├── theme/              # colors, typography, spacing
│   └── utils/              # haptics, format
```

## Run in Expo Go

1. Install **Expo Go** on your device (iOS/Android).
2. From this folder:
   ```bash
   npm start
   ```
   For tunnel (e.g. if QR code times out):
   ```bash
   npm run start:tunnel
   ```
3. Scan the QR code with Expo Go (or Camera on iOS).

## Scripts

- `npm start` – start Expo dev server
- `npm run start:tunnel` – start with tunnel (for different networks)
- `npm run ios` – open iOS simulator
- `npm run android` – open Android emulator

## Features

- **Onboarding**: genre selection + favorite movies, then main app
- **Home**: search bar, Trending / Top Rated carousels, Latest Reviews
- **Search**: query + genre filter, movie list with poster/rating/review count
- **Movie detail**: poster, metadata, rating card, About, Review sentiment, Write review CTA, reviews list
- **Write review**: star rating, text input, spoiler toggle, submit (with haptics)
- **Community**: feed of reviews with sort (Most Helpful / Recent / Highest Rated), FlashList, upvote/downvote (optimistic)
- **Profile**: avatar, stats (Reviews, Helpful, Badges), Watchlist strip, My Reviews
- **Watchlist**: grid of saved movies (add from movie detail later)
- **Notifications**: list of mock notifications (upvotes, spoiler warning, etc.)
- **Error boundary** and **skeleton loaders** for key screens

## Backend

The app uses **mock data** in `src/constants/mockData.ts` and `src/services/api.ts`. Replace these with real API calls when adding a backend.
