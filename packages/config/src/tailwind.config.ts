/**
 * Shared Tailwind CSS Configuration
 *
 * Base configuration for web applications using Tailwind CSS.
 * Import and extend this in your app's tailwind.config.
 */

import type { Config } from 'tailwindcss';
import { fontFamily } from './tokens/typography';
import { borderRadius } from './tokens/radius';

/**
 * Tailwind theme extension with CSS variable references
 * This allows the actual values to be set via CSS variables,
 * enabling runtime theme switching.
 */
export const tailwindThemeExtend = {
  colors: {
    border: 'hsl(var(--border))',
    input: 'hsl(var(--input))',
    ring: 'hsl(var(--ring))',
    background: 'hsl(var(--background))',
    foreground: 'hsl(var(--foreground))',
    primary: {
      DEFAULT: 'hsl(var(--primary))',
      foreground: 'hsl(var(--primary-foreground))',
    },
    secondary: {
      DEFAULT: 'hsl(var(--secondary))',
      foreground: 'hsl(var(--secondary-foreground))',
    },
    destructive: {
      DEFAULT: 'hsl(var(--destructive))',
      foreground: 'hsl(var(--destructive-foreground))',
    },
    muted: {
      DEFAULT: 'hsl(var(--muted))',
      foreground: 'hsl(var(--muted-foreground))',
    },
    accent: {
      DEFAULT: 'hsl(var(--accent))',
      foreground: 'hsl(var(--accent-foreground))',
    },
    popover: {
      DEFAULT: 'hsl(var(--popover))',
      foreground: 'hsl(var(--popover-foreground))',
    },
    card: {
      DEFAULT: 'hsl(var(--card))',
      foreground: 'hsl(var(--card-foreground))',
    },
    chart: {
      1: 'hsl(var(--chart-1))',
      2: 'hsl(var(--chart-2))',
      3: 'hsl(var(--chart-3))',
      4: 'hsl(var(--chart-4))',
      5: 'hsl(var(--chart-5))',
    },
  },
  borderRadius,
  fontFamily: {
    sans: fontFamily.sans,
    serif: fontFamily.serif,
    mono: fontFamily.mono,
  },
  keyframes: {
    'accordion-down': {
      from: { height: '0' },
      to: { height: 'var(--radix-accordion-content-height)' },
    },
    'accordion-up': {
      from: { height: 'var(--radix-accordion-content-height)' },
      to: { height: '0' },
    },
  },
  animation: {
    'accordion-down': 'accordion-down 0.2s ease-out',
    'accordion-up': 'accordion-up 0.2s ease-out',
  },
} as const;

/**
 * Base Tailwind configuration for web applications
 *
 * Usage in your app's tailwind.config.ts:
 * ```ts
 * import { createTailwindConfig } from '@tufaha/config/tailwind';
 *
 * export default createTailwindConfig({
 *   content: ['./src/**\/*.{ts,tsx}'],
 * });
 * ```
 */
export function createTailwindConfig(options: {
  content: string[];
  plugins?: Config['plugins'];
}): Config {
  return {
    darkMode: 'class',
    content: options.content,
    theme: {
      extend: tailwindThemeExtend,
    },
    plugins: [
      require('tailwindcss-animate'),
      ...(options.plugins || []),
    ],
  };
}

/**
 * Default export for direct use
 */
const config: Partial<Config> = {
  darkMode: 'class',
  theme: {
    extend: tailwindThemeExtend,
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
