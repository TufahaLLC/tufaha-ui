/**
 * Common Types
 *
 * Shared type definitions used across components.
 */

import type { ReactNode } from 'react';

/**
 * Common size variants
 */
export type Size = 'sm' | 'md' | 'lg';

/**
 * Extended size variants including icon
 */
export type SizeWithIcon = Size | 'icon';

/**
 * Common variant types
 */
export type Variant =
  | 'default'
  | 'destructive'
  | 'outline'
  | 'secondary'
  | 'ghost'
  | 'link';

/**
 * Base props shared by all components
 */
export interface BaseComponentProps {
  /** Additional CSS class names */
  className?: string;
  /** Component children */
  children?: ReactNode;
  /** Whether the component is disabled */
  disabled?: boolean;
  /** Test ID for testing */
  testID?: string;
}

/**
 * Props for components that support variants
 */
export interface VariantProps {
  /** Visual variant of the component */
  variant?: Variant;
}

/**
 * Props for components that support sizes
 */
export interface SizeProps {
  /** Size of the component */
  size?: Size;
}

/**
 * Props for components that support loading state
 */
export interface LoadingProps {
  /** Whether the component is in a loading state */
  loading?: boolean;
}

/**
 * Utility type to make specific properties required
 */
export type RequiredProps<T, K extends keyof T> = T & Required<Pick<T, K>>;

/**
 * Utility type to make all properties optional except specified ones
 */
export type PartialExcept<T, K extends keyof T> = Partial<Omit<T, K>> & Pick<T, K>;
