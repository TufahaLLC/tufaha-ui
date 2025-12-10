/**
 * Shared NativeWind Configuration
 *
 * Base configuration for React Native applications using NativeWind.
 * Import and extend this in your app's tailwind.config.
 */

import type { Config } from 'tailwindcss';
import { fontFamily } from './tokens/typography';
import { borderRadius } from './tokens/radius';

/**
 * NativeWind theme extension with CSS variable references
 * Compatible with NativeWind v4's CSS variable support.
 */
export const nativewindThemeExtend = {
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
 * Get hairline width for NativeWind
 * This is imported from nativewind/theme at runtime
 */
function getHairlineWidth() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { hairlineWidth } = require('nativewind/theme');
    return hairlineWidth();
  } catch {
    return '1px';
  }
}

/**
 * Base NativeWind configuration for React Native applications
 *
 * Usage in your app's tailwind.config.js:
 * ```js
 * const { createNativewindConfig } = require('@tufaha/config/nativewind');
 *
 * module.exports = createNativewindConfig({
 *   content: ['./src/**\/*.{ts,tsx}'],
 * });
 * ```
 */
export function createNativewindConfig(options: {
  content: string[];
  plugins?: Config['plugins'];
}): Config {
  return {
    darkMode: 'class',
    content: options.content,
    presets: [require('nativewind/preset')],
    theme: {
      extend: {
        ...nativewindThemeExtend,
        borderWidth: {
          hairline: getHairlineWidth(),
        },
      },
    },
    future: {
      hoverOnlyWhenSupported: true,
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
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      ...nativewindThemeExtend,
      borderWidth: {
        hairline: getHairlineWidth(),
      },
    },
  },
  future: {
    hoverOnlyWhenSupported: true,
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
