import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Profile, Review } from '../types';

interface AppContextValue {
  profile: Profile | null;
  saveProfile: (p: Profile) => void;
  reviews: Review[];
  reviewsForGame: (gameID: string) => Review[];
  addReview: (r: Omit<Review, 'id' | 'createdAt'>) => void;
  updateReview: (id: string, data: Partial<Pick<Review, 'rating' | 'text'>>) => void;
  deleteReview: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const PROFILE_KEY = 'gamehub.profile';
const REVIEWS_KEY = 'gamehub.reviews';

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(() =>
    load<Profile | null>(PROFILE_KEY, null)
  );
  const [reviews, setReviews] = useState<Review[]>(() =>
    load<Review[]>(REVIEWS_KEY, [])
  );

  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
  }, [reviews]);

  const saveProfile = (p: Profile) => setProfile(p);

  const reviewsForGame = (gameID: string) =>
    reviews.filter((r) => r.gameID === gameID);

  const addReview = (r: Omit<Review, 'id' | 'createdAt'>) => {
    const review: Review = {
      ...r,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setReviews((prev) => [review, ...prev]);
  };

  const updateReview = (
    id: string,
    data: Partial<Pick<Review, 'rating' | 'text'>>
  ) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...data } : r))
    );
  };

  const deleteReview = (id: string) =>
    setReviews((prev) => prev.filter((r) => r.id !== id));

  return (
    <AppContext.Provider
      value={{
        profile,
        saveProfile,
        reviews,
        reviewsForGame,
        addReview,
        updateReview,
        deleteReview,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}


export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
