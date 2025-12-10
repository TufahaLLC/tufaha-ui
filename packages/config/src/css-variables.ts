/**
 * CSS Variables Generator
 *
 * Generates CSS variable definitions from design tokens.
 */

import { lightColors, darkColors, hslToCssVar, type HSLValue } from './tokens/colors';
import { RADIUS_BASE } from './tokens/radius';

/**
 * Convert camelCase to kebab-case
 */
function toKebabCase(str: string): string {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}

/**
 * Generate CSS variables object for Tailwind theme
 */
export function generateCssVariables(theme: 'light' | 'dark') {
  const colors = theme === 'light' ? lightColors : darkColors;
  const variables: Record<string, string> = {};

  for (const [key, value] of Object.entries(colors)) {
    const cssVarName = `--${toKebabCase(key)}`;
    variables[cssVarName] = hslToCssVar(value as HSLValue);
  }

  variables['--radius'] = RADIUS_BASE;

  return variables;
}

/**
 * Light theme CSS variables
 */
export const lightCssVariables = generateCssVariables('light');

/**
 * Dark theme CSS variables
 */
export const darkCssVariables = generateCssVariables('dark');

/**
 * Generate CSS string for :root
 */
export function generateCssString(theme: 'light' | 'dark'): string {
  const variables = theme === 'light' ? lightCssVariables : darkCssVariables;
  return Object.entries(variables)
    .map(([key, value]) => `    ${key}: ${value};`)
    .join('\n');
}

/**
 * Full CSS output for both themes
 */
export const cssVariablesOutput = `@layer base {
  :root {
${generateCssString('light')}
  }

  .dark:root {
${generateCssString('dark')}
  }
}
`;
