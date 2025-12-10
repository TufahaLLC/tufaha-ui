/**
 * useControllableState Hook
 *
 * Manages state that can be either controlled or uncontrolled.
 * Useful for building components that support both patterns.
 */

import { useCallback, useState } from 'react';

interface UseControllableStateParams<T> {
  /** The controlled value (if provided, component is controlled) */
  value?: T;
  /** The default value for uncontrolled mode */
  defaultValue?: T;
  /** Callback when value changes */
  onChange?: (value: T) => void;
}

/**
 * Hook for managing controllable state
 *
 * @example
 * // In a component that can be controlled or uncontrolled:
 * function Input({ value, defaultValue, onChange }) {
 *   const [inputValue, setInputValue] = useControllableState({
 *     value,
 *     defaultValue: defaultValue ?? '',
 *     onChange,
 *   });
 *
 *   return <input value={inputValue} onChange={e => setInputValue(e.target.value)} />;
 * }
 */
export function useControllableState<T>({
  value: controlledValue,
  defaultValue,
  onChange,
}: UseControllableStateParams<T>): [T, (value: T) => void] {
  const [uncontrolledValue, setUncontrolledValue] = useState<T>(
    defaultValue as T
  );

  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : uncontrolledValue;

  const setValue = useCallback(
    (nextValue: T) => {
      if (!isControlled) {
        setUncontrolledValue(nextValue);
      }
      onChange?.(nextValue);
    },
    [isControlled, onChange]
  );

  return [value, setValue];
}
