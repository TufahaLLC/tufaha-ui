# Complete Guide: Building Custom Component Registries with TurboRepo & Cloudflare Workers

A comprehensive guide for creating a high-performance monorepo that exposes two custom registries (Shadcn UI and React Native Reusables) hosted on Cloudflare Workers with Storybook integration.

## Project Overview

This project creates a unified component library system optimized with **TurboRepo**:

- **TurboRepo** - Intelligent caching and parallel task execution
- **Shadcn UI Registry** - Custom web components
- **React Native Reusables Registry** - Mobile components
- **Cloudflare Workers** - Serverless hosting for registries
- **Storybook** - Component documentation

## Architecture

```text
component-registry-monorepo/
├── .turbo/                      # TurboRepo cache
├── .vscode/                     # VS Code settings
│   ├── extensions.json          # Recommended extensions
│   └── settings.json            # Editor configuration
├── packages/
│   ├── web-components/          # Shadcn UI components
│   ├── native-components/       # React Native Reusables
│   └── shared/                  # Shared utilities & theme
├── workers/
│   ├── shadcn-registry/         # Cloudflare Worker for web
│   └── rn-registry/             # Cloudflare Worker for mobile
├── apps/
│   └── storybook/               # Storybook showcase
├── public/
│   ├── r/                       # Built Shadcn registry JSON
│   └── rn/                      # Built RN registry JSON
├── biome.json                   # Biome configuration
├── registry.json                # Shadcn registry config
├── rn-registry.json             # RN registry config
├── turbo.json                   # TurboRepo configuration
└── package.json
```

## Step 1: Initialize Monorepo

### 1.1 Create Root Structure

mkdir component-registry-monorepo
cd component-registry-monorepo
pnpm init

### 1.2 Install TurboRepo

```bash
pnpm add -D turbo
```

### 1.3 Configure Workspace

Create `pnpm-workspace.yaml`:

```yaml
packages:
  - 'packages/*'
  - 'workers/*'
  - 'apps/*'
```

### 1.4 Configure TurboRepo

Create `turbo.json` at the root. This configuration defines the dependency graph and caching rules.

```json
{
  "$schema": "https://turbo.build/schema.json",
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**", "!.next/cache/**", "storybook-static/**"]
    },
    "registry:build": {
      "inputs": [
        "registry.json", 
        "rn-registry.json", 
        "packages/web-components/registry/**/*",
        "packages/native-components/registry/**/*"
      ],
      "outputs": ["public/r/**", "public/rn/**"]
    },
    "lint": {
      "outputs": []
    },
    "typecheck": {
      "outputs": []
    },
    "format": {
      "outputs": []
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "deploy": {
      "dependsOn": ["build", "registry:build", "lint", "typecheck"]
    }
  }
}
```

### 1.5 Root Package Configuration

Update `package.json` to utilize Turbo. We remove `concurrently` because Turbo handles parallelization natively.

```json
{
  "name": "component-registry-monorepo",
  "version": "1.0.0",
  "private": true,
  "packageManager": "pnpm@8.0.0",
  "scripts": {
    "build": "turbo build registry:build",
    "dev": "turbo dev",
    "lint": "turbo lint",
    "typecheck": "turbo typecheck",
    "format": "biome format --write .",
    "check": "biome check --write .",
    "registry:build": "turbo registry:build:web registry:build:native",
    "registry:build:web": "shadcn build ./registry.json --output ./public/r",
    "registry:build:native": "shadcn build ./rn-registry.json --output ./public/rn",
    "deploy": "turbo deploy"
  },
  "devDependencies": {
    "@biomejs/biome": "latest",
    "shadcn": "latest",
    "turbo": "latest",
    "typescript": "^5.3.3",
    "ultracite": "latest"
  }
}
```

### 1.6 Setup Coding Standards (Biome & Ultracite)

We will integrate **Ultracite**, a zero-config, AI-ready preset for **Biome**, to handle linting and formatting. This replaces ESLint and Prettier with a significantly faster, unified toolchain that enforces strict coding standards suited for modern AI-assisted development.

#### 1.6.1 Install Dependencies

Install Biome and Ultracite in the root of your workspace.

```bash
pnpm add -D -w @biomejs/biome ultracite
```

#### 1.6.2 Configure Biome with Ultracite

Create a `biome.json` file in the root directory. This configuration extends Ultracite's strict defaults but excludes the build artifacts and public registry output.

```json
{
  "$schema": "https://biomejs.dev/schemas/1.8.3/schema.json",
  "extends": ["ultracite"],
  "files": {
    "ignore": [
      "node_modules",
      ".turbo",
      "dist",
      "public",
      "storybook-static",
      ".next",
      "coverage"
    ]
  },
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true
    }
  },
  "vcs": {
    "enabled": true,
    "client": "git",
    "useIgnoreFile": true
  }
}
```

#### 1.6.3 VS Code Integration

To ensure the "Ultracite standard" is applied automatically on save, create or update your VS Code settings folder at the root.

Create `.vscode/extensions.json`:

```json
{
  "recommendations": ["biomejs.biome"]
}
```

Create `.vscode/settings.json`:

```json
{
  "editor.defaultFormatter": "biomejs.biome",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.biome": "explicit",
    "source.organizeImports.biome": "explicit"
  },
  "[javascript]": {
    "editor.defaultFormatter": "biomejs.biome"
  },
  "[typescript]": {
    "editor.defaultFormatter": "biomejs.biome"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "biomejs.biome"
  },
  "[json]": {
    "editor.defaultFormatter": "biomejs.biome"
  }
}
```

## Step 2: Setup Shared Package

### 2.1 Create Shared Package

mkdir -p packages/shared/src
cd packages/shared
pnpm init

### 2.2 Shared Theme Configuration

Create `packages/shared/src/theme.ts`:

export const colors = {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    500: '#0ea5e9',
    600: '#0284c7',
    900: '#0c4a6e',
  },
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    500: '#737373',
    900: '#171717',
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const typography = {
  fontFamily: {
    sans: 'system-ui, sans-serif',
    mono: 'ui-monospace, monospace',
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
  },
} as const;

export const theme = {
  colors,
  spacing,
  typography,
} as const;

export type Theme = typeof theme;

Create `packages/shared/src/utils.ts`:

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

### 2.3 Shared Package Configuration

Update `packages/shared/package.json`:

{
  "name": "@registry/shared",
  "version": "1.0.0",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "exports": {
    ".": "./src/index.ts",
    "./theme": "./src/theme.ts",
    "./utils": "./src/utils.ts"
  },
  "scripts": {
    "lint": "biome check .",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0"
  }
}

Create `packages/shared/src/index.ts`:

export * from './theme';
export * from './utils';

## Step 3: Setup Shadcn UI Registry

### 3.1 Create Web Components Package

mkdir -p packages/web-components/registry/default
cd packages/web-components
pnpm init

### 3.2 Install Dependencies & Configure Package

```bash
pnpm add react react-dom
pnpm add -D @types/react @types/react-dom typescript tailwindcss
pnpm add @registry/shared --workspace
pnpm add class-variance-authority lucide-react
```

Update `packages/web-components/package.json`:

```json
{
  "name": "@registry/web-components",
  "version": "1.0.0",
  "scripts": {
    "lint": "biome check .",
    "typecheck": "tsc --noEmit"
  },
  // ... dependencies
}
```

### 3.3 Create Sample Button Component

Create `packages/web-components/registry/default/button/button.tsx`:

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@registry/shared/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

### 3.4 Create Input Component

Create `packages/web-components/registry/default/input/input.tsx`:

import * as React from "react";
import { cn } from "@registry/shared/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };

## Step 4: Configure Shadcn Registry

### 4.1 Create Registry Configuration

Create `registry.json` at root:

{
  "$schema": "https://ui.shadcn.com/schema/registry.json",
  "name": "custom-ui",
  "homepage": "https://shadcn-registry.your-domain.workers.dev",
  "items": [
    {
      "$schema": "https://ui.shadcn.com/schema/registry-item.json",
      "name": "button",
      "type": "registry:ui",
      "title": "Button",
      "description": "A customizable button component with multiple variants",
      "dependencies": [
        "@radix-ui/react-slot",
        "class-variance-authority"
      ],
      "registryDependencies": [],
      "files": [
        {
          "path": "packages/web-components/registry/default/button/button.tsx",
          "type": "registry:ui"
        }
      ],
      "categories": ["button", "form"]
    },
    {
      "$schema": "https://ui.shadcn.com/schema/registry-item.json",
      "name": "input",
      "type": "registry:ui",
      "title": "Input",
      "description": "A styled input field component",
      "dependencies": [],
      "registryDependencies": [],
      "files": [
        {
          "path": "packages/web-components/registry/default/input/input.tsx",
          "type": "registry:ui"
        }
      ],
      "categories": ["input", "form"]
    }
  ],
  "aliases": {
    "@": "./src",
    "@/lib": "./src/lib",
    "@/components": "./src/components"
  }
}

### 4.2 Build Shadcn Registry

# Generate registry JSON files
pnpm registry:build:web

# Output will be in public/r/
# - public/r/button.json
# - public/r/input.json

## Step 5: Setup React Native Registry

### 5.1 Create Native Components Package

mkdir -p packages/native-components/registry/default
cd packages/native-components
pnpm init

### 5.2 Install Dependencies & Configure Package

```bash
pnpm add react react-native
pnpm add -D @types/react typescript
pnpm add @registry/shared --workspace
pnpm add class-variance-authority
```

Update `packages/native-components/package.json`:

```json
{
  "name": "@registry/native-components",
  "scripts": {
    "lint": "biome check .",
    "typecheck": "tsc --noEmit"
  }
  // ...
}
```

### 5.3 Create Sample Button Component

Create `packages/native-components/registry/default/button/button.tsx`:

import * as React from 'react';
import {
  Pressable,
  Text,
  type PressableProps,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { theme } from '@registry/shared/theme';

const buttonVariants = cva('', {
  variants: {
    variant: {
      default: 'bg-primary',
      destructive: 'bg-destructive',
      outline: 'border-2 border-primary bg-transparent',
      secondary: 'bg-secondary',
      ghost: 'bg-transparent',
    },
    size: {
      default: '',
      sm: '',
      lg: '',
      icon: '',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

interface ButtonProps extends PressableProps, VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
}

const Button = React.forwardRef<React.ElementRef<typeof Pressable>, ButtonProps>(
  ({ variant, size, children, style, ...props }, ref) => {
    const baseStyle: ViewStyle = {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    };

    const variantStyles: Record<string, ViewStyle> = {
      default: { backgroundColor: theme.colors.primary[500] },
      outline: { 
        borderWidth: 2, 
        borderColor: theme.colors.primary[500],
        backgroundColor: 'transparent'
      },
      ghost: { backgroundColor: 'transparent' },
    };

    const textStyle: TextStyle = {
      color: variant === 'outline' || variant === 'ghost' 
        ? theme.colors.primary[500] 
        : '#fff',
      fontSize: 16,
      fontWeight: '600',
    };

    return (
      <Pressable
        ref={ref}
        style={[baseStyle, variantStyles[variant || 'default'], style]}
        {...props}
      >
        <Text style={textStyle}>{children}</Text>
      </Pressable>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };

### 5.4 Create Input Component

Create `packages/native-components/registry/default/input/input.tsx`:

import * as React from 'react';
import {
  TextInput,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { theme } from '@registry/shared/theme';

interface InputProps extends TextInputProps {}

const Input = React.forwardRef<React.ElementRef<typeof TextInput>, InputProps>(
  ({ style, ...props }, ref) => {
    const baseStyle: ViewStyle = {
      height: 40,
      borderWidth: 1,
      borderColor: theme.colors.neutral[500],
      borderRadius: 8,
      paddingHorizontal: theme.spacing.md,
      fontSize: 16,
      backgroundColor: '#fff',
    };

    return (
      <TextInput
        ref={ref}
        style={[baseStyle, style]}
        placeholderTextColor={theme.colors.neutral[500]}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';

export { Input };

## Step 6: Configure React Native Registry

### 6.1 Create RN Registry Configuration

Create `rn-registry.json` at root:

{
  "$schema": "https://ui.shadcn.com/schema/registry.json",
  "name": "custom-rn",
  "homepage": "https://rn-registry.your-domain.workers.dev",
  "items": [
    {
      "$schema": "https://ui.shadcn.com/schema/registry-item.json",
      "name": "button",
      "type": "registry:ui",
      "title": "Button",
      "description": "A React Native button component with multiple variants",
      "dependencies": [
        "class-variance-authority"
      ],
      "registryDependencies": [],
      "files": [
        {
          "path": "packages/native-components/registry/default/button/button.tsx",
          "type": "registry:ui"
        }
      ],
      "categories": ["button", "form"]
    },
    {
      "$schema": "https://ui.shadcn.com/schema/registry-item.json",
      "name": "input",
      "type": "registry:ui",
      "title": "Input",
      "description": "A React Native input field component",
      "dependencies": [],
      "registryDependencies": [],
      "files": [
        {
          "path": "packages/native-components/registry/default/input/input.tsx",
          "type": "registry:ui"
        }
      ],
      "categories": ["input", "form"]
    }
  ],
  "aliases": {
    "@": "./src",
    "@/components": "./src/components"
  }
}

### 6.2 Build React Native Registry

# Generate registry JSON files
pnpm registry:build:native

# Output will be in public/rn/
# - public/rn/button.json
# - public/rn/input.json

## Step 7: Setup Storybook

### 7.1 Initialize Storybook

mkdir -p apps/storybook
cd apps/storybook
pnpm init
npx storybook@latest init --type react

### 7.2 Install Additional Dependencies

# For React Native Web support
pnpm add react-native-web @storybook/addon-react-native-web
pnpm add -D babel-plugin-react-native-web

# Workspace packages
pnpm add @registry/web-components --workspace
pnpm add @registry/native-components --workspace
pnpm add @registry/shared --workspace

### 7.3 Configure Storybook for RN Web

Update `apps/storybook/.storybook/main.ts`:

import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: [
    "../stories/**/*.mdx",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../../packages/web-components/**/*.stories.@(js|jsx|ts|tsx)",
    "../../packages/native-components/**/*.stories.@(js|jsx|ts|tsx)",
  ],
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
    "@storybook/addon-react-native-web",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  docs: {
    autodocs: "tag",
  },
};

export default config;

Update `apps/storybook/.storybook/preview.ts`:

import type { Preview } from "@storybook/react";
import { withBackgrounds } from '@storybook/addon-backgrounds';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#333333' },
      ],
    },
  },
  decorators: [withBackgrounds],
};

export default preview;

### 7.4 Create Component Stories

Create `packages/web-components/registry/default/button/button.stories.tsx`:

import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta = {
  title: 'Web Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button',
    variant: 'default',
  },
};

export const Outline: Story = {
  args: {
    children: 'Outline Button',
    variant: 'outline',
  },
};

export const Destructive: Story = {
  args: {
    children: 'Delete',
    variant: 'destructive',
  },
};

Create `packages/native-components/registry/default/button/button.stories.tsx`:

import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Button } from './button';

const meta = {
  title: 'Native Components/Button',
  component: Button,
  decorators: [
    (Story) => (
      <View style={{ padding: 20 }}>
        <Story />
      </View>
    ),
  ],
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost'],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button',
    variant: 'default',
  },
};

export const Outline: Story = {
  args: {
    children: 'Outline Button',
    variant: 'outline',
  },
};

### 7.5 Update Storybook Package Configuration

Update `apps/storybook/package.json`:

{
  "name": "storybook",
  "version": "1.0.0",
  "scripts": {
    "dev": "storybook dev -p 6006",
    "build": "storybook build",
    "preview": "serve storybook-static"
  },
  "dependencies": {
    "@registry/web-components": "workspace:*",
    "@registry/native-components": "workspace:*",
    "@registry/shared": "workspace:*",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-native-web": "^0.19.10"
  },
  "devDependencies": {
    "@storybook/addon-essentials": "^7.6.6",
    "@storybook/addon-interactions": "^7.6.6",
    "@storybook/addon-links": "^7.6.6",
    "@storybook/addon-react-native-web": "^7.6.6",
    "@storybook/react": "^7.6.6",
    "@storybook/react-vite": "^7.6.6",
    "@storybook/testing-library": "^0.2.2",
    "storybook": "^7.6.6",
    "babel-plugin-react-native-web": "^0.19.10"
  }
}

## Step 8: Setup Cloudflare Workers

### 8.1 Create Shadcn Registry Worker

mkdir -p workers/shadcn-registry
cd workers/shadcn-registry
pnpm init
pnpm add -D wrangler

Create `workers/shadcn-registry/wrangler.toml`:

name = "shadcn-registry"
main = "src/index.ts"
compatibility_date = "2024-01-01"

[site]
bucket = "../../public/r"

[[routes]]
pattern = "shadcn-registry.your-domain.workers.dev/*"

Create `workers/shadcn-registry/src/index.ts`:

export interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    
    // CORS headers for public access
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json',
    };

    // Handle OPTIONS for CORS
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: corsHeaders,
      });
    }

    // Only allow GET requests
    if (request.method !== 'GET') {
      return new Response('Method not allowed', { 
        status: 405,
        headers: corsHeaders,
      });
    }

    try {
      // Serve registry items from /r/{name}.json
      // Example: /r/button.json
      const assetUrl = new URL(url.pathname, url.origin);
      
      // Fetch from static assets
      const response = await env.ASSETS.fetch(assetUrl);
      
      if (!response.ok) {
        return new Response(
          JSON.stringify({ error: 'Component not found' }), 
          { 
            status: 404,
            headers: corsHeaders,
          }
        );
      }

      // Return the JSON with CORS headers
      const data = await response.json();
      return new Response(JSON.stringify(data), {
        headers: corsHeaders,
      });
    } catch (error) {
      return new Response(
        JSON.stringify({ error: 'Internal server error' }), 
        { 
          status: 500,
          headers: corsHeaders,
        }
      );
    }
  },
};

Update `workers/shadcn-registry/package.json`:

{
  "name": "shadcn-registry",
  "version": "1.0.0",
  "scripts": {
    "dev": "wrangler dev",
    "deploy": "wrangler deploy"
  },
  "devDependencies": {
    "@cloudflare/workers-types": "^4.20231218.0",
    "wrangler": "^3.22.1"
  }
}

### 8.2 Create React Native Registry Worker

mkdir -p workers/rn-registry
cd workers/rn-registry
pnpm init
pnpm add -D wrangler

Create `workers/rn-registry/wrangler.toml`:

name = "rn-registry"
main = "src/index.ts"
compatibility_date = "2024-01-01"

[site]
bucket = "../../public/rn"

[[routes]]
pattern = "rn-registry.your-domain.workers.dev/*"

Create `workers/rn-registry/src/index.ts`:

export interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    
    // CORS headers for public access
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json',
    };

    // Handle OPTIONS for CORS
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: corsHeaders,
      });
    }

    // Only allow GET requests
    if (request.method !== 'GET') {
      return new Response('Method not allowed', { 
        status: 405,
        headers: corsHeaders,
      });
    }

    try {
      // Serve registry items from /rn/{name}.json
      const assetUrl = new URL(url.pathname, url.origin);
      
      // Fetch from static assets
      const response = await env.ASSETS.fetch(assetUrl);
      
      if (!response.ok) {
        return new Response(
          JSON.stringify({ error: 'Component not found' }), 
          { 
            status: 404,
            headers: corsHeaders,
          }
        );
      }

      // Return the JSON with CORS headers
      const data = await response.json();
      return new Response(JSON.stringify(data), {
        headers: corsHeaders,
      });
    } catch (error) {
      return new Response(
        JSON.stringify({ error: 'Internal server error' }), 
        { 
          status: 500,
          headers: corsHeaders,
        }
      );
    }
  },
};

Update `workers/rn-registry/package.json`:

{
  "name": "rn-registry",
  "version": "1.0.0",
  "scripts": {
    "dev": "wrangler dev",
    "deploy": "wrangler deploy"
  },
  "devDependencies": {
    "@cloudflare/workers-types": "^4.20231218.0",
    "wrangler": "^3.22.1"
  }
}

## Step 9: Development Workflow (The Turbo Way)

### 9.1 Intelligent Building

Build everything with caching. If you haven't changed the component files, Turbo will restore the `public/` folder from cache immediately.

```bash
pnpm build
```

### 9.2 Parallel Development

Start Storybook and both Workers simultaneously using Turbo's parallelism.

```bash
pnpm dev
```

Turbo will prefix logs with the package name (e.g., `[storybook]`, `[shadcn-registry]`) so you can easily distinguish output.

### 9.3 Adding a New Component

1.  Create the component file in `packages/web-components/registry/...`.
2.  Add it to `registry.json`.
3.  Run the registry build:
    ```bash
    pnpm registry:build
    ```
    *Turbo will detect the change in `registry.json` and inputs, invalidating the cache and rebuilding only what is necessary.*

## Step 10: Deployment

### 10.1 Deployment Command

We configured a `deploy` pipeline in `turbo.json` that ensures `build` and `registry:build` run first.

```bash
pnpm deploy
```

This will:
1.  Build the registry JSONs (cached if possible).
2.  Build Storybook (cached if possible).
3.  Run `wrangler deploy` for both workers in parallel.

## Step 11: CI/CD Integration

Create `.github/workflows/ci.yml`. TurboRepo shines in CI by preventing redundant builds.

```yaml
name: CI
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 2
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
      - run: pnpm install
      - name: Build and Deploy
        run: pnpm build
        env:
          TURBO_TOKEN: ${{ secrets.TURBO_TOKEN }}
          TURBO_TEAM: ${{ secrets.TURBO_TEAM }}
```

## Step 12: Using the Registries

### 12.1 Install Shadcn Components

In any React web project:

```bash
# Configure project to use custom registry
npx shadcn@latest init

# Install component from custom registry
npx shadcn@latest add https://shadcn-registry.your-username.workers.dev/button.json
```

Or configure `components.json` to use your registry:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "registries": {
    "@custom": "https://shadcn-registry.your-username.workers.dev/{name}.json"
  }
}
```

Then install:

```bash
npx shadcn@latest add @custom/button
```

### 12.2 Install React Native Components

In any React Native project:

```bash
# Install component from custom RN registry
npx shadcn@latest add https://rn-registry.your-username.workers.dev/button.json
```

Or configure with namespace:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "registries": {
    "@custom-rn": "https://rn-registry.your-username.workers.dev/{name}.json"
  }
}
```

Then install:

```bash
npx shadcn@latest add @custom-rn/button
```

## Step 13: Adding New Components (Detailed)

### 13.1 Create Component Files

```bash
# For web component
mkdir -p packages/web-components/registry/default/card
touch packages/web-components/registry/default/card/card.tsx
touch packages/web-components/registry/default/card/card.stories.tsx

# For native component
mkdir -p packages/native-components/registry/default/card
touch packages/native-components/registry/default/card/card.tsx
touch packages/native-components/registry/default/card/card.stories.tsx
```

### 13.2 Add to Registry Configuration

Update `registry.json` to include the new component:

```json
{
  "items": [
    // ... existing items
    {
      "$schema": "https://ui.shadcn.com/schema/registry-item.json",
      "name": "card",
      "type": "registry:ui",
      "title": "Card",
      "description": "A card component for displaying content",
      "dependencies": [],
      "registryDependencies": [],
      "files": [
        {
          "path": "packages/web-components/registry/default/card/card.tsx",
          "type": "registry:ui"
        }
      ],
      "categories": ["layout"]
    }
  ]
}
```

### 13.3 Rebuild and Deploy

```bash
# Rebuild registries
pnpm registry:build

# Deploy to Cloudflare
pnpm deploy
```

## Maintenance and Best Practices

### Version Control

- Use semantic versioning for component changes
- Tag releases in Git
- Document breaking changes

### Component Guidelines

1. **Consistency**: Follow the same API patterns across web and native
2. **Documentation**: Write comprehensive Storybook stories
3. **Accessibility**: Ensure components are accessible
4. **Testing**: Add unit tests for complex logic
5. **Theme**: Always use shared theme tokens

### Registry Management

- Keep `registry.json` and `rn-registry.json` synchronized
- Use consistent naming conventions
- Document all components thoroughly
- Version your registry items

### Performance

- Cloudflare Workers cache static JSON automatically
- Enable compression for larger components
- Monitor registry usage through Cloudflare Analytics

## Troubleshooting

### Registry Build Fails

# Check shadcn CLI version
shadcn --version

# Clear cache and rebuild
rm -rf public/r public/rn
pnpm registry:build

### Worker Deployment Issues

# Check wrangler authentication
wrangler whoami

# View worker logs
wrangler tail shadcn-registry
wrangler tail rn-registry

### Component Installation Fails

- Verify registry URLs are publicly accessible
- Check CORS headers are properly configured
- Ensure JSON format matches schema specification

### Storybook Not Showing RN Components

- Verify `@storybook/addon-react-native-web` is installed
- Check babel configuration for React Native Web
- Ensure component imports are correct

### Biome Linting or Formatting Issues

```bash
# Check Biome version
pnpm biome --version

# Run diagnostics
pnpm biome check .

# Fix auto-fixable issues
pnpm check

# Clear Biome cache if needed
rm -rf node_modules/.cache/biome
```

If VS Code is not formatting on save:
- Ensure the Biome extension is installed (`biomejs.biome`)
- Check that `.vscode/settings.json` is properly configured
- Reload VS Code window (`Cmd/Ctrl + Shift + P` → "Reload Window")

## Advanced Features

### Authentication (Optional)

If you want to add authentication later, you can modify the Worker to check for API keys:

// workers/shadcn-registry/src/index.ts
const API_KEY = 'your-secret-key';

if (request.headers.get('Authorization') !== `Bearer ${API_KEY}`) {
  return new Response('Unauthorized', { status: 401 });
}

### Versioning

Add version support to your registries:

# In registry.json
{
  "items": [
    {
      "name": "button",
      "version": "1.0.0",
      // ...
    }
  ]
}

### Analytics

Track component installations using Cloudflare Analytics:

// In worker
await env.ANALYTICS?.writeDataPoint({
  blobs: [componentName],
  doubles: [1],
  indexes: [url.pathname],
});

## Why This TurboRepo Setup is Better

1.  **Registry Caching**: The `registry:build` task is expensive if you have many components. Turbo caches the `public/` folder. If you only change documentation in Storybook, Turbo skips rebuilding the registry.
2.  **Parallel Workers**: `pnpm dev` boots up the Storybook server and both Cloudflare Worker emulators instantly in parallel processes.
3.  **Dependency Awareness**: If you change `packages/shared/theme.ts`, Turbo knows that `storybook` and `web-components` depend on it and will rebuild/invalidate caches accordingly.
4.  **Unified Tooling with Biome**: Biome replaces both ESLint and Prettier with a single, blazing-fast tool. It's 10-100x faster than traditional linters and formatters, making your development workflow significantly more responsive.
5.  **AI-Ready Standards**: Ultracite provides strict, opinionated defaults optimized for modern AI-assisted development, ensuring consistent code quality across your entire monorepo.

## Conclusion

You now have a complete custom component registry system with:

✅ **Two public registries** - Shadcn UI for web and React Native Reusables for mobile
✅ **Cloudflare Workers hosting** - Fast, global CDN with zero configuration
✅ **Storybook integration** - Visual component showcase and documentation
✅ **Monorepo structure** - Shared theming and utilities across platforms
✅ **TurboRepo Optimization** - Fast builds, caching, and parallel execution
✅ **Biome & Ultracite** - Lightning-fast linting and formatting with AI-ready standards
✅ **CI/CD pipeline** - Automated builds and deployments
✅ **No authentication** - Public access for easy consumption

This setup provides a solid foundation for managing and distributing your component library across web and mobile applications with consistent styling and theming.