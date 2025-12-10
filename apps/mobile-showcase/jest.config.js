module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testMatch: ['**/__tests__/**/*.test.{ts,tsx}'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg|nativewind|@rn-primitives/.*|class-variance-authority|clsx|tailwind-merge|@tufaha/.*)',
  ],
  moduleNameMapper: {
    '^@tufaha/ui-native$': '<rootDir>/../../packages/ui-native/src/index.ts',
    '^@tufaha/ui-native/(.*)$': '<rootDir>/../../packages/ui-native/src/$1',
  },
};
