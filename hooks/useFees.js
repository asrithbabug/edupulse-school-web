'use client';

import { useCallback, useEffect, useState } from 'react';
import { feeApi } from '@/lib/api/fees';

export function useFees({ loadOnStart = true } = {}) {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(loadOnStart);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await feeApi.summary();
      const rows = result?.data || [];
      setFees(rows);
      return rows;
    } catch (err) {
      setError(err.message || 'Could not load fees.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (loadOnStart) reload().catch(() => {});
  }, [loadOnStart, reload]);

  return { fees, setFees, loading, error, reload };
}
