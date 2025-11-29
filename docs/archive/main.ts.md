# main.ts

```typescript
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-native-web-vite";

const config: StorybookConfig = {
  stories: [
    "../../../packages/web-components/**/*.stories.@(js|jsx|ts|tsx)",
    "../../../packages/native-components/**/*.stories.@(js|jsx|ts|tsx)",
  ],
  addons: [getAbsolutePath("@storybook/addon-links"), getAbsolutePath("@storybook/addon-docs")],
  framework: {
    name: getAbsolutePath("@storybook/react-native-web-vite"),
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
  viteFinal: (viteConfig) => {
    viteConfig.resolve ??= {};
    viteConfig.resolve.alias ??= {};
    if (Array.isArray(viteConfig.resolve.alias)) {
      viteConfig.resolve.alias.push({ find: "react-native", replacement: "react-native-web" });
    } else {
      (viteConfig.resolve.alias as Record<string, string>)["react-native"] = "react-native-web";
    }
    return viteConfig;
  },
};

export default config;

function getAbsolutePath(value: string): any {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
```
