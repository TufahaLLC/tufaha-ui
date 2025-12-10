/**
 * Button Types
 *
 * Shared type definitions for Button components across web and native.
 */

import type { ReactNode } from 'react';

/**
 * Button variant options
 */
export type ButtonVariant =
  | 'default'
  | 'destructive'
  | 'outline'
  | 'secondary'
  | 'ghost'
  | 'link';

/**
 * Button size options
 */
export type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

/**
 * Base button props shared between web and native
 */
export interface BaseButtonProps {
  /** Visual variant of the button */
  variant?: ButtonVariant;
  /** Size of the button */
  size?: ButtonSize;
  /** Whether the button is disabled */
  disabled?: boolean;
  /** Button content */
  children: ReactNode;
  /** Additional CSS/style class names */
  className?: string;
}

/**
 * Web-specific button props
 * Extends HTML button attributes
 */
export interface WebButtonProps
  extends BaseButtonProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> {
  /** Whether to render as a child component (for composition) */
  asChild?: boolean;
}

/**
 * Native-specific button props
 * Uses React Native's Pressable props
 */
export interface NativeButtonProps extends BaseButtonProps {
  /** Press handler for React Native */
  onPress?: () => void;
  /** Long press handler for React Native */
  onLongPress?: () => void;
  /** Accessibility label */
  accessibilityLabel?: string;
  /** Test ID for testing */
  testID?: string;
}
