/**
 * usePrevious Hook
 *
 * Returns the previous value of a variable.
 * Useful for comparing current and previous values in effects.
 */

import { useEffect, useRef } from 'react';

/**
 * Hook that returns the previous value of a variable
 *
 * @param value - The current value to track
 * @returns The previous value (undefined on first render)
 *
 * @example
 * const [count, setCount] = useState(0);
 * const prevCount = usePrevious(count);
 * // prevCount will be the value of count from the previous render
 */
export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}
