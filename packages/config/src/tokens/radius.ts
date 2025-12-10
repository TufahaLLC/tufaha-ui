/**
 * Design Tokens: Border Radius
 *
 * Consistent border radius values across platforms.
 */

/** Base radius value in rem */
export const RADIUS_BASE = '0.625rem'; // 10px

/**
 * Border radius scale
 */
export const borderRadius = {
  none: '0',
  sm: 'calc(var(--radius) - 4px)',
  DEFAULT: 'var(--radius)',
  md: 'calc(var(--radius) - 2px)',
  lg: 'var(--radius)',
  xl: 'calc(var(--radius) + 4px)',
  '2xl': 'calc(var(--radius) + 8px)',
  '3xl': 'calc(var(--radius) + 16px)',
  full: '9999px',
} as const;

/**
 * Border radius in pixels (for React Native)
 * Based on --radius: 0.625rem (10px)
 */
export const borderRadiusPx = {
  none: 0,
  sm: 6, // 10 - 4
  DEFAULT: 10,
  md: 8, // 10 - 2
  lg: 10,
  xl: 14, // 10 + 4
  '2xl': 18, // 10 + 8
  '3xl': 26, // 10 + 16
  full: 9999,
} as const;

export type BorderRadiusToken = keyof typeof borderRadius;

/**
 * Get border radius in pixels
 */
export function getBorderRadiusPx(token: BorderRadiusToken): number {
  return borderRadiusPx[token];
}
