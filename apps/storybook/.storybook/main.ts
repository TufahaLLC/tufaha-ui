import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";

function getAbsolutePath(value: string): string {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}

const config: StorybookConfig = {
  stories: [
    "../../../packages/ui-web/src/components/**/*.stories.@(js|jsx|ts|tsx)",
    // Native components disabled until @rn-primitives/slot JSX issue is resolved
    // "../../../packages/ui-native/src/components/**/*.stories.@(js|jsx|ts|tsx)",
  ],
  addons: [
    getAbsolutePath("@storybook/addon-links"),
    getAbsolutePath("@storybook/addon-docs"),
    getAbsolutePath("@storybook/addon-vitest")
  ],
  framework: {
    name: getAbsolutePath("@storybook/react-vite"),
    options: {},
  },
  typescript: {
    reactDocgen: "react-docgen-typescript",
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => {
        if (prop.parent?.fileName) {
          return !prop.parent.fileName.includes("node_modules");
        }
        return true;
      },
    },
  },
  viteFinal: async (viteConfig) => {
    // Set up resolve alias for react-native -> react-native-web
    viteConfig.resolve ??= {};
    viteConfig.resolve.alias ??= {};
    
    if (Array.isArray(viteConfig.resolve.alias)) {
      viteConfig.resolve.alias.push({
        find: /^react-native$/,
        replacement: "react-native-web",
      });
    } else {
      (viteConfig.resolve.alias as Record<string, string>)["react-native"] =
        "react-native-web";
    }

    // Pre-bundle React Native packages to transform JSX
    viteConfig.optimizeDeps ??= {};
    viteConfig.optimizeDeps.include ??= [];
    viteConfig.optimizeDeps.include.push(
      "react-native-web",
    );
    
    // Force esbuild to transform JSX
    viteConfig.optimizeDeps.esbuildOptions ??= {};
    viteConfig.optimizeDeps.esbuildOptions.jsx = "automatic";

    return viteConfig;
  },
};

export default config;
