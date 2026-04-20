import { useState, useEffect } from 'react';
import { safeGet, safeSet } from '../utils';

export function useStorage(key, defaultValue) {
  const [state, setState] = useState(() => {
    const stored = safeGet(key);
    return stored !== null ? stored : defaultValue;
  });

  useEffect(() => {
    safeSet(key, state);
  }, [key, state]);

  return [state, setState];
}
