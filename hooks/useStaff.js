'use client';

import { useCallback, useEffect, useState } from 'react';
import { staffApi } from '@/lib/api/staff';

export function useStaff({ loadOnStart = true } = {}) {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(loadOnStart);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await staffApi.list();
      const rows = result?.data || [];
      setStaff(rows);
      return rows;
    } catch (err) {
      setError(err.message || 'Could not load staff.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (loadOnStart) reload().catch(() => {});
  }, [loadOnStart, reload]);

  return { staff, setStaff, loading, error, reload };
}
