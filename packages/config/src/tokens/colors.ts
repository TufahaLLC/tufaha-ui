/**
 * Design Tokens: Colors
 *
 * These are the semantic color tokens used across both web and native platforms.
 * Colors are defined as HSL values for consistency with CSS variables.
 */

/** HSL color value as a tuple [hue, saturation%, lightness%] */
export type HSLValue = [number, number, number];

/** Convert HSL tuple to CSS hsl() string */
export function hslToString(hsl: HSLValue): string {
  return `hsl(${hsl[0]} ${hsl[1]}% ${hsl[2]}%)`;
}

/** Convert HSL tuple to CSS variable format (without hsl wrapper) */
export function hslToCssVar(hsl: HSLValue): string {
  return `${hsl[0]} ${hsl[1]}% ${hsl[2]}%`;
}

/**
 * Light theme color tokens
 */
export const lightColors = {
  background: [0, 0, 100] as HSLValue,
  foreground: [0, 0, 3.9] as HSLValue,
  card: [0, 0, 100] as HSLValue,
  cardForeground: [0, 0, 3.9] as HSLValue,
  popover: [0, 0, 100] as HSLValue,
  popoverForeground: [0, 0, 3.9] as HSLValue,
  primary: [0, 0, 9] as HSLValue,
  primaryForeground: [0, 0, 98] as HSLValue,
  secondary: [0, 0, 96.1] as HSLValue,
  secondaryForeground: [0, 0, 9] as HSLValue,
  muted: [0, 0, 96.1] as HSLValue,
  mutedForeground: [0, 0, 45.1] as HSLValue,
  accent: [0, 0, 96.1] as HSLValue,
  accentForeground: [0, 0, 9] as HSLValue,
  destructive: [0, 84.2, 60.2] as HSLValue,
  destructiveForeground: [0, 0, 98] as HSLValue,
  border: [0, 0, 89.8] as HSLValue,
  input: [0, 0, 89.8] as HSLValue,
  ring: [0, 0, 63] as HSLValue,
  // Chart colors
  chart1: [12, 76, 61] as HSLValue,
  chart2: [173, 58, 39] as HSLValue,
  chart3: [197, 37, 24] as HSLValue,
  chart4: [43, 74, 66] as HSLValue,
  chart5: [27, 87, 67] as HSLValue,
} as const;

/**
 * Dark theme color tokens
 */
export const darkColors = {
  background: [0, 0, 3.9] as HSLValue,
  foreground: [0, 0, 98] as HSLValue,
  card: [0, 0, 3.9] as HSLValue,
  cardForeground: [0, 0, 98] as HSLValue,
  popover: [0, 0, 3.9] as HSLValue,
  popoverForeground: [0, 0, 98] as HSLValue,
  primary: [0, 0, 98] as HSLValue,
  primaryForeground: [0, 0, 9] as HSLValue,
  secondary: [0, 0, 14.9] as HSLValue,
  secondaryForeground: [0, 0, 98] as HSLValue,
  muted: [0, 0, 14.9] as HSLValue,
  mutedForeground: [0, 0, 63.9] as HSLValue,
  accent: [0, 0, 14.9] as HSLValue,
  accentForeground: [0, 0, 98] as HSLValue,
  destructive: [0, 70.9, 59.4] as HSLValue,
  destructiveForeground: [0, 0, 98] as HSLValue,
  border: [0, 0, 14.9] as HSLValue,
  input: [0, 0, 14.9] as HSLValue,
  ring: [0, 0, 45] as HSLValue,
  // Chart colors
  chart1: [220, 70, 50] as HSLValue,
  chart2: [160, 60, 45] as HSLValue,
  chart3: [30, 80, 55] as HSLValue,
  chart4: [280, 65, 60] as HSLValue,
  chart5: [340, 75, 55] as HSLValue,
} as const;

export type ColorToken = keyof typeof lightColors;

/**
 * Get color as HSL string for a given theme
 */
export function getColor(
  token: ColorToken,
  theme: 'light' | 'dark' = 'light'
): string {
  const colors = theme === 'light' ? lightColors : darkColors;
  return hslToString(colors[token]);
}

/**
 * Generate theme object with HSL strings (for React Native StyleSheet)
 */
export function getThemeColors(theme: 'light' | 'dark') {
  const colors = theme === 'light' ? lightColors : darkColors;
  return Object.fromEntries(
    Object.entries(colors).map(([key, value]) => [key, hslToString(value)])
  ) as Record<ColorToken, string>;
}
