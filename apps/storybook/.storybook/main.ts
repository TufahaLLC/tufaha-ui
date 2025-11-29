import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";

function getAbsolutePath(value: string): string {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}

const config: StorybookConfig = {
  stories: [
    "../../../packages/web-components/registry/**/*.stories.@(js|jsx|ts|tsx)",
    "../../../packages/native-components/registry/**/*.stories.@(js|jsx|ts|tsx)",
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

    // Ensure react-native-web is pre-bundled
    viteConfig.optimizeDeps ??= {};
    viteConfig.optimizeDeps.include ??= [];
    viteConfig.optimizeDeps.include.push("react-native-web");

    return viteConfig;
  },
};

export default config;
