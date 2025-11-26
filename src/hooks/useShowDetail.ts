import { useState, useEffect, useCallback } from 'react';
import { getShowWithChapters } from '../services/firebase';
import { ShowWithChapters } from '../types';

interface UseShowDetailResult {
  show: ShowWithChapters | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export const useShowDetail = (showId: string | null): UseShowDetailResult => {
  const [show, setShow] = useState<ShowWithChapters | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchShowDetail = useCallback(async () => {
    if (!showId) {
      setShow(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await getShowWithChapters(showId);
      setShow(data);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch show detail');
      setError(error);
      console.error('Error in useShowDetail:', error);
    } finally {
      setLoading(false);
    }
  }, [showId]);

  useEffect(() => {
    fetchShowDetail();
  }, [fetchShowDetail]);

  return {
    show,
    loading,
    error,
    refetch: fetchShowDetail,
  };
};

