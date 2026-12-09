import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import { getErrorMessage } from "@/lib/api-client";

type QueryState<T> = {
  data: T | null;
  error: string | null;
  isLoading: boolean;
  isRefreshing: boolean;
  /** Loads again, for pull-to-refresh and after a change. */
  refresh: () => Promise<void>;
};

/**
 * Loads data for a screen and loads it again every time the screen comes back into view,
 * so a lesson finished on one screen shows up on the others.
 * Pass a function made with `useCallback`, or it will load on every render.
 */
export function useApiQuery<T>(loadData: () => Promise<T>): QueryState<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const result = await loadData();
      setData(result);
      setError(null);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setIsLoading(false);
    }
  }, [loadData]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await load();
    setIsRefreshing(false);
  }, [load]);

  return { data, error, isLoading, isRefreshing, refresh };
}
