/**
 * NativeWind Configuration for @tufaha/ui-native
 *
 * Uses shared configuration from @tufaha/config
 */
const { createNativewindConfig } = require('@tufaha/config/nativewind');

module.exports = createNativewindConfig({
  content: ['./src/**/*.{ts,tsx}'],
});
