import { useCallback, useEffect, useState } from 'react';
import { getProvinces } from '../services/api';

// Loads the province list and allows retrying after a failure
export function useProvinces() {
  const [provinces, setProvinces] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setProvinces(await getProvinces());
    } catch (cause) {
      setError((cause as Error).message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { provinces, isLoading, error, retry: load };
}
