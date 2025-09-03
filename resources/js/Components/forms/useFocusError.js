import { useEffect, useRef } from 'react';

export default function useFocusError(errorsKeys = []) {
  const refs = useRef({});
  useEffect(() => {
    if (!errorsKeys || errorsKeys.length === 0) return;
    const key = errorsKeys[0];
    if (refs.current[key] && typeof refs.current[key].focus === 'function') {
      refs.current[key].focus();
    }
  }, [errorsKeys]);
  return refs;
}
