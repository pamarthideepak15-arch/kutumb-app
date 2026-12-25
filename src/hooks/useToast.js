import { useState, useRef, useCallback } from 'react';

/**
 * Provides a transient toast message helper with automatic timeout cleanup.
 */
export function useToast(durationMs = 2200) {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const showToast = useCallback(
    (msg) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setToast(msg);
      timerRef.current = setTimeout(() => {
        setToast(null);
        timerRef.current = null;
      }, durationMs);
    },
    [durationMs]
  );

  return { toast, showToast };
}
