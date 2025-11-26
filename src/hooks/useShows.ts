import { useState, useEffect, useCallback, useMemo } from 'react';
import { getShowsByCategory } from '../services/firebase';
import { Show } from '../types';

interface UseShowsResult {
  shows: Show[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export const useShows = (categoryId: string | null): UseShowsResult => {
  const [shows, setShows] = useState<Show[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchShows = useCallback(async () => {
    if (!categoryId) {
      setShows([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await getShowsByCategory(categoryId);
      setShows(data);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch shows');
      setError(error);
      console.error('Error in useShows:', error);
    } finally {
      setLoading(false);
    }
  }, [categoryId]);

  useEffect(() => {
    fetchShows();
  }, [fetchShows]);

  // Memoize the result to prevent unnecessary re-renders
  const memoizedShows = useMemo(() => shows, [shows]);

  return {
    shows: memoizedShows,
    loading,
    error,
    refetch: fetchShows,
  };
};

