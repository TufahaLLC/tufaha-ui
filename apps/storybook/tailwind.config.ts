import { createTailwindConfig } from "@tufaha/config/tailwind";

export default createTailwindConfig({
  content: [
    "./.storybook/**/*.{js,ts,jsx,tsx,mdx}",
    "./styles/**/*.css",
    "../../packages/ui-web/src/**/*.{js,ts,jsx,tsx}",
    // Native components disabled until @rn-primitives/slot JSX issue is resolved
    // "../../packages/ui-native/src/**/*.{js,ts,jsx,tsx}",
  ],
});
