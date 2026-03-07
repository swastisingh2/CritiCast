import { create } from 'zustand';

interface UIState {
  writeReviewModalVisible: boolean;
  writeReviewMovieId: string | null;
  setWriteReviewModal: (visible: boolean, movieId?: string | null) => void;
  expandedReviewId: string | null;
  setExpandedReviewId: (id: string | null) => void;
  optimisticVotes: Record<string, { up: number; down: number }>;
  setOptimisticVote: (reviewId: string, upDelta: number, downDelta: number) => void;
}

export const useUIStore = create<UIState>((set) => ({
  writeReviewModalVisible: false,
  writeReviewMovieId: null,
  setWriteReviewModal: (visible, movieId = null) =>
    set({ writeReviewModalVisible: visible, writeReviewMovieId: movieId }),
  expandedReviewId: null,
  setExpandedReviewId: (id) => set({ expandedReviewId: id }),
  optimisticVotes: {},
  setOptimisticVote: (reviewId, upDelta, downDelta) =>
    set((s) => ({
      optimisticVotes: {
        ...s.optimisticVotes,
        [reviewId]: {
          up: (s.optimisticVotes[reviewId]?.up ?? 0) + upDelta,
          down: (s.optimisticVotes[reviewId]?.down ?? 0) + downDelta,
        },
      },
    })),
}));
