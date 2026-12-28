'use client';

import { useCallback, useEffect, useState } from 'react';
import { studentApi } from '@/lib/api/students';

// Shared student loading state for student-related screens.
export function useStudents({ loadOnStart = true } = {}) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(loadOnStart);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await studentApi.list();
      setStudents(result?.data || []);
      return result;
    } catch (err) {
      setError(err.message || 'Could not load students.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (loadOnStart) reload().catch(() => {});
  }, [loadOnStart, reload]);

  return { students, setStudents, loading, error, reload };
}
