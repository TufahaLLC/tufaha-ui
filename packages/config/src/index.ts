/**
 * @tufaha/config
 *
 * Shared configuration and design tokens for the UI registry.
 */

// Re-export all tokens
export * from './tokens';

// Re-export CSS variables utilities
export {
  generateCssVariables,
  generateCssString,
  lightCssVariables,
  darkCssVariables,
  cssVariablesOutput,
} from './css-variables';

// Re-export Tailwind config
export {
  tailwindThemeExtend,
  createTailwindConfig,
} from './tailwind.config';

// Re-export NativeWind config
export {
  nativewindThemeExtend,
  createNativewindConfig,
} from './nativewind.config';
