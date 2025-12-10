/**
 * Tailwind CSS Configuration for @tufaha/ui-web
 *
 * Uses shared configuration from @tufaha/config
 */
const { createTailwindConfig } = require('@tufaha/config/tailwind');

module.exports = createTailwindConfig({
  content: ['./src/**/*.{ts,tsx}'],
});
