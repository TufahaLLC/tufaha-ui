# Implementation Plan: Unified UI Registry Monorepo

## Executive Summary

This plan turns the **Unified UI Registry Monorepo Design** into execution steps across 5 phases (≈8-12 weeks). It reflects the dual-registry, dual-platform architecture in [monorepo-design.md](./monorepo-design.md) and adds clarity on owners, environments, and hand-offs.

**Total Estimated Effort:** 300-400 developer hours (for a team of 2-3)

---

## Current Implementation Status

> **Last Updated:** December 2024

### ✅ Completed

| Item | Status | Notes |
|------|--------|-------|
| Monorepo structure (pnpm + Turborepo) | ✅ Complete | Root `package.json`, `pnpm-workspace.yaml`, `turbo.json` configured |
| Basic workspace configuration | ✅ Complete | `apps/*` and `packages/**/*` workspaces defined |
| **Shared config package (`@tufaha/config`)** | ✅ Complete | Design tokens, Tailwind config, NativeWind config |
| **Shared utils package (`@tufaha/utils`)** | ✅ Complete | `cn` function, shared types, hooks |
| Showcase app (`apps/showcase`) | ✅ Complete | Expo-based React Native app with web support |
| Storybook setup (`apps/storybook`) | ✅ Complete | Vite-based Storybook with RNW alias configured |
| Example library package | ✅ Complete | `packages/example-library` with Button, Card, Text components |
| **Web components package (`@tufaha/ui-web`)** | ✅ Complete | Platform-specific web components with Radix UI |
| **Native components package (`@tufaha/ui-native`)** | ✅ Complete | Platform-specific React Native components with NativeWind |
| **Component scaffolding script** | ✅ Complete | `pnpm generate-component <name>` generates both platforms |
| Registry JSON files | ✅ Complete | `public/r/` (web) and `public/rn/` (native) with Button, Input |
| Prettier + formatting | ✅ Complete | `.prettierrc`, `prettier-plugin-tailwindcss` |
| Biome linting | ✅ Complete | `biome.json` configured |

### 🚧 Partially Complete

| Item | Status | Notes |
|------|--------|-------|
| Registry builder package | 🚧 Partial | Using `shadcn build` directly; plan calls for custom `@tufaha/registry-builder` |

### ❌ Not Started

| Item | Status | Notes |
|------|--------|-------|
| Cloudflare Workers registry (`apps/registry-worker`) | ❌ Not Started | Plan calls for Hono-based worker serving both registries |
| Component tests | ❌ Not Started | No test files found |
| Contributing guidelines | ❌ Not Started | `CONTRIBUTING.md` not created |
| Wrangler deployment config | ❌ Not Started | No `wrangler.toml` exists |

---

## Phase 1: Foundation & Setup (Week 1-2)

> **Status: ✅ COMPLETE** — Core monorepo structure and shared config packages are in place.

### Objectives
- Initialize monorepo structure (pnpm + Turborepo)
- Set up shared configuration packages (tsconfig, linting, formatter)
- Establish shared tokens system + Tailwind/Nativewind configs

### Deliverables

#### 1.1 Initialize Monorepo
```bash
# Create root directory and initialize
mkdir my-ui-registry && cd my-ui-registry
git init

# Copy structure from tufaha-registry-template as starting point
# Then add shadcn web template structure
```

**Files to create:**
- `package.json` (root with pnpm workspaces)
- `pnpm-workspace.yaml`
- `turbo.json` (Turborepo configuration)
- `tsconfig.base.json` (shared TypeScript config)
- `.gitignore`, `.prettierrc`, `.eslintrc`
- `.editorconfig` (optional but recommended)

**Root `package.json`:**
```json
{
  "name": "@tufaha/ui-registry",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "turbo dev",
    "build": "turbo build",
    "registry": "turbo registry",
    "lint": "turbo lint",
    "format": "prettier --write \"**/*.{ts,tsx,json,md}\"",
    "deploy:worker": "pnpm -C apps/registry-worker deploy"
  },
  "devDependencies": {
    "turbo": "^1.10.0",
    "prettier": "^3.0.0",
    "eslint": "^8.50.0"
  },
  "workspaces": [
    "packages/*",
    "apps/*"
  ]
}
```

**`turbo.json`:**
```json
{
  "$schema": "https://turbo.build/schema.json",
  "globalDependencies": ["**/.env.local"],
  "globalEnv": ["NODE_ENV"],
  "pipeline": {
    "dev": {
      "cache": false,
      "persistent": true
    },
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", "build/**", "public/**"]
    },
    "registry": {
      "dependsOn": ["^build"],
      "outputs": ["public/r/**"]
    },
    "lint": {
      "outputs": []
    }
  }
}
```

#### 1.2 Create Design Tokens Package

```bash
mkdir -p packages/config/tokens
```

**`packages/config/tokens/colors.ts`:**
```typescript
// Semantic color palette usable by both platforms
export const colors = {
  // Neutrals
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  
  // Primary (teal - customize for your brand)
  primary: {
    50: '#f0fdfa',
    500: '#14b8a6',
    600: '#0d9488',
    700: '#0f766e',
  },
  
  // Semantic
  success: '#10b981',
  error: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
};

export const spacing = {
  0: '0',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  6: '1.5rem',    // 24px
  8: '2rem',      // 32px
  12: '3rem',     // 48px
  16: '4rem',     // 64px
};

export const typography = {
  fontFamily: {
    sans: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(', '),
    mono: [
      'ui-monospace',
      'SFMono-Regular',
      'Menlo',
      'Monaco',
      'Consolas',
      '"Liberation Mono"',
      'monospace',
    ].join(', '),
  },
  fontSize: {
    xs: ['12px', { lineHeight: '16px' }],
    sm: ['14px', { lineHeight: '20px' }],
    base: ['16px', { lineHeight: '24px' }],
    lg: ['18px', { lineHeight: '28px' }],
    xl: ['20px', { lineHeight: '28px' }],
  },
};

export const borderRadius = {
  sm: '0.375rem',    // 6px
  base: '0.5rem',    // 8px
  md: '0.75rem',     // 12px
  lg: '1rem',        // 16px
  full: '9999px',
};

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
};
```

**`packages/config/tokens/index.ts`:**
```typescript
export * from './colors';
export * from './spacing';
export * from './typography';
export * from './border-radius';
export * from './shadows';

// Export tailwind extension
export const tailwindExtend = {
  colors,
  spacing,
  borderRadius,
  boxShadow: shadows,
  fontFamily: typography.fontFamily,
  fontSize: typography.fontSize,
};

// Export nativewind extension
export const nativewindExtend = {
  colors,
  spacing,
  borderRadius,
};
```

**Add platform configs (pulling from tokens):**
- `packages/config/tailwind-config.ts`
```typescript
import type { Config } from 'tailwindcss';
import { tailwindExtend } from './tokens';

const config: Config = {
  content: [],
  theme: { extend: tailwindExtend },
  plugins: [],
};
export default config;
```
- `packages/config/nativewind-config.ts`
```typescript
import { nativewindExtend } from './tokens';

export const nativewindConfig = {
  theme: { extend: nativewindExtend },
};
```

**Add shared tsconfig:** `packages/config/tsconfig.json`
```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "composite": true,
    "declaration": true,
    "declarationMap": true,
    "outDir": "./dist"
  },
  "include": ["./**/*.ts"]
}
```

**`packages/config/package.json`:**
```json
{
  "name": "@tufaha/config",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "exports": {
    "./tokens": "./tokens/index.ts",
    "./tailwind": "./tailwind.config.ts",
    "./nativewind": "./nativewind.config.ts"
  },
  "dependencies": {
    "tailwindcss": "^3.3.0",
    "nativewind": "^2.0.0"
  }
}
```

#### 1.3 Create Utils Package

```bash
mkdir -p packages/utils/src/{types,hooks,validation,formatting}
```

**`packages/utils/src/types/button.ts`:**
```typescript
import type { ReactNode } from 'react';
import type { GestureResponderEvent } from 'react-native';

export interface BaseButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}

export interface WebButtonProps extends BaseButtonProps {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
}

export interface NativeButtonProps extends BaseButtonProps {
  onPress?: (event: GestureResponderEvent) => void;
}
```

**`packages/utils/src/hooks/index.ts`:**
```typescript
// Export shared hooks that work on both platforms
export { usePrevious } from './use-previous';
export { useAsync } from './use-async';
```

**`packages/utils/package.json`:**
```json
{
  "name": "@tufaha/utils",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": "./dist/index.js",
    "./types": "./dist/types/index.js",
    "./hooks": "./dist/hooks/index.js"
  },
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "devDependencies": {
    "react": "^18.0.0",
    "typescript": "^5.2.0"
  }
}
```

### Success Criteria
- ✅ Monorepo initializes without errors — **DONE**
- ✅ All packages have proper `package.json` and `tsconfig.json` — **DONE**
- ✅ `turbo dev` command works — **DONE**
- ✅ Design tokens can be imported from `@tufaha/config/tokens` — **DONE**
- ✅ Tailwind & Nativewind configs read from tokens — **DONE**
- ✅ Utils package builds successfully — **DONE** (`@tufaha/utils` with `cn`, types, hooks)

### Completed Packages

#### `packages/config` — Shared Configuration
```
packages/config/
├── package.json
├── tsconfig.json
└── src/
    ├── index.ts
    ├── css-variables.ts          # CSS variable generators
    ├── tailwind.config.ts        # createTailwindConfig()
    ├── nativewind.config.ts      # createNativewindConfig()
    └── tokens/
        ├── index.ts              # Central token exports
        ├── colors.ts             # Light/dark color tokens (HSL)
        ├── spacing.ts            # Spacing scale (rem + px)
        ├── typography.ts         # Font families, sizes, weights
        ├── radius.ts             # Border radius tokens
        └── shadows.ts            # Box shadows (web + native)
```

#### `packages/utils` — Shared Utilities
```
packages/utils/
├── package.json
├── tsconfig.json
└── src/
    ├── index.ts
    ├── cn.ts                     # Class name merge utility
    ├── types/
    │   ├── index.ts
    │   ├── common.ts             # Size, Variant, BaseComponentProps
    │   ├── button.ts             # BaseButtonProps, WebButtonProps, NativeButtonProps
    │   └── input.ts              # BaseInputProps, WebInputProps, NativeInputProps
    └── hooks/
        ├── index.ts
        ├── use-previous.ts
        └── use-controllable-state.ts
```

### Time Estimate: 2-3 days (original) → **✅ COMPLETE**

---

## Phase 2: Platform-Specific Component Packages (Week 2-3)

> **Status: ✅ COMPLETE** — Separate `ui-web` and `ui-native` packages created with platform-specific components.

### Objectives
- Set up `ui-web` package with initial components (shadcn + Tailwind)
- Set up `ui-native` package with initial components (React Native + Nativewind)
- Create component scaffolding system that generates **both** implementations + stories
- Ensure both platforms can build independently and share prop types

### Deliverables

#### 2.1 Create Web Components Package (`packages/ui-web`)

```bash
mkdir -p packages/ui-web/src/{button,card,input,form}
cd packages/ui-web
```

**`packages/ui-web/package.json`:**
```json
{
  "name": "@tufaha/ui-web",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc && vite build",
    "dev": "vite",
    "registry": "shadcn build",
    "lint": "eslint src"
  },
  "exports": {
    ".": "./dist/index.js",
    "./button": "./dist/button/index.js",
    "./card": "./dist/card/index.js"
  },
  "dependencies": {
    "@tufaha/config": "workspace:*",
    "@tufaha/utils": "workspace:*",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0"
  },
  "devDependencies": {
    "tailwindcss": "^3.3.0",
    "typescript": "^5.2.0",
    "vite": "^4.4.0",
    "@shadcn/cli": "^0.4.0"
  }
}
```

**`packages/ui-web/src/button/button.tsx`:**
```typescript
import { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';
import type { WebButtonProps } from '@tufaha/utils/types';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary-600 text-white hover:bg-primary-700',
        secondary: 'bg-slate-200 text-slate-900 hover:bg-slate-300',
        outline: 'border border-slate-300 hover:bg-slate-50',
        ghost: 'hover:bg-slate-100',
      },
      size: {
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-4 text-base',
        lg: 'h-12 px-6 text-lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
);

Button.displayName = 'Button';

export { Button, buttonVariants };
```

**`packages/ui-web/src/button/button.stories.tsx`:**
```typescript
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta = {
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Button',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex gap-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};
```

**`packages/ui-web/src/index.ts`:**
```typescript
export { Button } from './button/button';
export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './card/card';
export { Input } from './input/input';
// ... export other components
```

**`packages/ui-web/tailwind.config.ts`:**
```typescript
import type { Config } from 'tailwindcss';
import { tailwindExtend } from '@tufaha/config/tokens';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: tailwindExtend,
  },
  plugins: [],
};

export default config;
```

#### 2.2 Create Native Components Package (`packages/ui-native`)

```bash
mkdir -p packages/ui-native/src/{button,card,input,form}
cd packages/ui-native
```

**`packages/ui-native/package.json`:**
```json
{
  "name": "@tufaha/ui-native",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch",
    "registry": "tufaha-cli build",
    "lint": "eslint src"
  },
  "exports": {
    ".": "./dist/index.js",
    "./button": "./dist/button/index.js",
    "./card": "./dist/card/index.js"
  },
  "dependencies": {
    "@tufaha/config": "workspace:*",
    "@tufaha/utils": "workspace:*",
    "nativewind": "^2.0.0",
    "react": "^18.0.0",
    "react-native": "^0.72.0"
  },
  "devDependencies": {
    "typescript": "^5.2.0"
  },
  "peerDependencies": {
    "react": "^18.0.0",
    "react-native": "^0.72.0"
  }
}
```

**`packages/ui-native/src/button/button.tsx`:**
```typescript
import { forwardRef } from 'react';
import { Pressable, Text, View } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import type { NativeButtonProps } from '@tufaha/utils/types';

const buttonVariants = cva(
  'flex items-center justify-center rounded',
  {
    variants: {
      variant: {
        primary: 'bg-primary-600',
        secondary: 'bg-slate-200',
        outline: 'border border-slate-300',
        ghost: '',
      },
      size: {
        sm: 'px-3 py-2',
        md: 'px-4 py-2.5',
        lg: 'px-6 py-3',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

const textVariants = cva('font-medium', {
  variants: {
    variant: {
      primary: 'text-white',
      secondary: 'text-slate-900',
      outline: 'text-slate-900',
      ghost: 'text-slate-900',
    },
    size: {
      sm: 'text-xs',
      md: 'text-base',
      lg: 'text-lg',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export interface ButtonProps
  extends NativeButtonProps,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<View, ButtonProps>(
  ({ variant = 'primary', size = 'md', disabled, children, onPress, ...props }, ref) => (
    <Pressable
      ref={ref}
      disabled={disabled}
      onPress={onPress}
      className={buttonVariants({ variant, size })}
      {...props}
    >
      <Text className={textVariants({ variant, size })}>
        {children}
      </Text>
    </Pressable>
  )
);

Button.displayName = 'Button';

export { Button, buttonVariants };
```

**`packages/ui-native/src/button/button.stories.tsx`:**
```typescript
import type { Meta, StoryObj } from '@storybook/react-native';
import { Button } from './button';

const meta = {
  component: Button,
  args: {
    children: 'Button',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'primary',
  },
};

// ... other stories
```

#### 2.3 Create Component Scaffolding

Create a script to generate component boilerplate:

```bash
# packages/scripts/generate-component.ts
#!/usr/bin/env node

import { promises as fs } from 'fs';
import path from 'path';

async function generateComponent(componentName: string) {
  const pascalName = componentName.charAt(0).toUpperCase() + componentName.slice(1);
  
  // Create web component
  const webPath = path.join(process.cwd(), `packages/ui-web/src/${componentName}`);
  // ... create files
  
  // Create native component
  const nativePath = path.join(process.cwd(), `packages/ui-native/src/${componentName}`);
  // ... create files
  
  console.log(`Generated component: ${pascalName}`);
}

const componentName = process.argv[2];
if (!componentName) {
  console.error('Usage: pnpm generate-component <name>');
  process.exit(1);
}

generateComponent(componentName).catch(console.error);
```

### Success Criteria
- ✅ Both `ui-web` and `ui-native` packages build successfully — **DONE**
- ✅ Button component works identically on both platforms — **DONE**
- ✅ Storybook can import and display both versions — **DONE** (paths updated to `packages/ui-web` and `packages/ui-native`)
- ✅ Design tokens are properly applied to both components — **DONE**
- ✅ Component exports are type-safe and share `@tufaha/utils/types` — **DONE**
- ✅ Scaffolder generates web + native component folders, tests, and stories — **DONE**

### Completed Packages

#### `packages/ui-web` — Web Components
```
packages/ui-web/
├── package.json
├── tsconfig.json
├── components.json
├── tailwind.config.js
└── src/
    ├── index.ts
    ├── styles/global.css
    └── components/ui/
        ├── button.tsx
        ├── input.tsx
        ├── card.tsx
        └── text.tsx
```

#### `packages/ui-native` — Native Components
```
packages/ui-native/
├── package.json
├── tsconfig.json
├── components.json
├── tailwind.config.js
├── nativewind-env.d.ts
└── src/
    ├── index.ts
    ├── styles/global.css
    └── components/ui/
        ├── button.tsx
        ├── input.tsx
        ├── card.tsx
        └── text.tsx
```

#### `packages/scripts` — Component Generator
```
packages/scripts/
├── package.json
├── tsconfig.json
└── src/
    └── generate-component.ts
```

**Usage:** `pnpm generate-component <ComponentName>`

### Time Estimate: 3-4 days (original) → **✅ COMPLETE**

---

## Phase 3: Registry System & Building (Week 3-4)

> **Status: ✅ COMPLETE** — Registry configurations done. CLI installation testing requires Cloudflare deployment (Phase 4).

### Objectives
- Use `shadcn build` to generate per-platform registries from showcase apps
- Output registry JSON to root `public/` folder for easy Cloudflare Worker access
- Configure shadcn CLI in both showcases to test installing from deployed registries
- Set up Storybook with React Native Web to render both implementations

### Architecture

```
apps/
├── mobile-showcase/              # ✅ React Native/Expo showcase (renamed from showcase)
│   ├── registry.json             # Points to @tufaha/ui-native components
│   ├── components.json           # shadcn config with @tufaha-rn registry
│   └── ...
├── web-showcase/                 # ✅ TanStack Start web showcase (scaffolded)
│   ├── registry.json             # Points to @tufaha/ui-web components
│   ├── components.json           # shadcn config with @tufaha registry
│   └── ...
└── storybook/                    # Storybook for both platforms

public/                           # Root-level registry output (for CF Worker)
├── r/                            # Web registry (built from web-showcase)
│   ├── button.json
│   └── ...
└── rn/                           # Native registry (built from mobile-showcase)
    ├── button.json
    └── ...
```

### Deliverables

#### 3.1 Mobile Showcase Configuration (✅ Renamed)

**`apps/mobile-showcase/package.json`** — Already renamed to `@tufaha/mobile-showcase`. Update scripts:
```json
{
  "scripts": {
    "registry": "shadcn build --output ../../public/rn",
    "test:install": "rm -rf components/ui/button.tsx && pnpm dlx shadcn@latest add @tufaha-rn/button",
    "test:install:all": "rm -rf components/ui && pnpm dlx shadcn@latest add @tufaha-rn/button @tufaha-rn/input"
  }
}
```

**`apps/mobile-showcase/components.json`** — Add registry configuration:
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "global.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "@showcase/components",
    "utils": "@showcase/lib/utils",
    "ui": "@showcase/components/ui",
    "lib": "@showcase/lib",
    "hooks": "@showcase/hooks"
  },
  "registries": {
    "@tufaha-rn": "https://ui.tufaha.org/native/r/{name}.json"
  }
}
```

**`apps/mobile-showcase/registry.json`** — Points to `@tufaha/ui-native`:
```json
{
  "$schema": "https://ui.shadcn.com/schema/registry.json",
  "name": "Tufaha UI Native Registry",
  "homepage": "https://ui.tufaha.org/native/registry.json",
  "items": [
    {
      "name": "button",
      "type": "registry:ui",
      "title": "Button",
      "description": "A React Native button component with multiple variants",
      "files": [
        {
          "path": "./node_modules/@tufaha/ui-native/src/button.tsx",
          "type": "registry:ui"
        }
      ],
      "dependencies": ["class-variance-authority", "@rn-primitives/slot"],
      "registryDependencies": []
    }
  ]
}
```

#### 3.2 Web Showcase Configuration (✅ Scaffolded)

**`apps/web-showcase/package.json`** — Update name and add scripts:
```json
{
  "name": "@tufaha/web-showcase",
  "scripts": {
    "dev": "vite dev --port 3000",
    "build": "vite build",
    "serve": "vite preview",
    "registry": "shadcn build --output ../../public/r",
    "test:install": "rm -rf src/components/ui/button.tsx && pnpm dlx shadcn@latest add @tufaha/button",
    "test:install:all": "rm -rf src/components/ui && pnpm dlx shadcn@latest add @tufaha/button @tufaha/input"
  },
  "dependencies": {
    "@tufaha/ui-web": "workspace:*",
    "shadcn": "^2.9.2"
  }
}
```

**`apps/web-showcase/components.json`** — Add registry and Tailwind config:
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/styles.css",
    "baseColor": "zinc",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide",
  "registries": {
    "@tufaha": "https://ui.tufaha.org/web/r/{name}.json"
  }
}
```

**`apps/web-showcase/registry.json`** — Points to `@tufaha/ui-web`:
```json
{
  "$schema": "https://ui.shadcn.com/schema/registry.json",
  "name": "Tufaha UI Web Registry",
  "homepage": "https://ui.tufaha.org/web/registry.json",
  "items": [
    {
      "name": "button",
      "type": "registry:ui",
      "title": "Button",
      "description": "A customizable button component with multiple variants",
      "files": [
        {
          "path": "./node_modules/@tufaha/ui-web/src/button.tsx",
          "type": "registry:ui"
        }
      ],
      "dependencies": ["@radix-ui/react-slot", "class-variance-authority"],
      "registryDependencies": []
    }
  ]
}
```

#### 3.3 Update Registry Build Scripts

**Root `package.json`:**
```json
{
  "scripts": {
    "registry": "turbo run registry",
    "registry:web": "pnpm --filter @tufaha/web-showcase registry",
    "registry:native": "pnpm --filter @tufaha/mobile-showcase registry",
    "test:install:web": "pnpm --filter @tufaha/web-showcase test:install",
    "test:install:native": "pnpm --filter @tufaha/mobile-showcase test:install"
  }
}
```

#### 3.4 Testing Registry Installation

To test that the CLI can install components from the deployed registry:

**Web Showcase:**
```bash
# Build and deploy registry first, then:
cd apps/web-showcase

# Test single component
rm -rf src/components/ui/button.tsx
pnpm dlx shadcn@latest add @tufaha/button

# Test multiple components
rm -rf src/components/ui
pnpm dlx shadcn@latest add @tufaha/button @tufaha/input
```

**Mobile Showcase:**
```bash
cd apps/mobile-showcase

# Test single component
rm -rf components/ui/button.tsx
pnpm dlx shadcn@latest add @tufaha-rn/button

# Test multiple components
rm -rf components/ui
pnpm dlx shadcn@latest add @tufaha-rn/button @tufaha-rn/input
```

#### 3.5 Set Up Storybook

Storybook configuration remains the same as before, using React Native Web to render both platforms.

**`apps/storybook/.storybook/main.ts`:**
```typescript
import type { StorybookConfig } from '@storybook/react-webpack5';

const config: StorybookConfig = {
  framework: '@storybook/react-webpack5',
  stories: [
    '../stories/**/*.stories.ts',
    '../stories/**/*.stories.tsx',
  ],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    'storybook-addon-react-native-web',
  ],
  webpackFinal: async (config) => {
    if (config.resolve?.alias) {
      config.resolve.alias['react-native'] = 'react-native-web';
    }
    return config;
  },
};

export default config;
```

### Success Criteria
- [x] `apps/showcase` renamed to `apps/mobile-showcase`
- [x] `apps/web-showcase` scaffolded with TanStack Start
- [x] `apps/mobile-showcase/registry.json` points to `@tufaha/ui-native`
- [x] `apps/mobile-showcase/components.json` has `@tufaha-rn` registry
- [x] `apps/web-showcase/registry.json` points to `@tufaha/ui-web`
- [x] `apps/web-showcase/components.json` has `@tufaha` registry
- [x] `pnpm registry` outputs to root `public/r/` and `public/rn/`
- [ ] `pnpm dlx shadcn@latest add @tufaha/button` works in web-showcase (requires deployment)
- [ ] `pnpm dlx shadcn@latest add @tufaha-rn/button` works in mobile-showcase (requires deployment)
- [x] Storybook configured for both web and native stories

### Registry Namespaces

| Namespace | URL Pattern (prod) | Platform |
|-----------|--------------------|----------|
| `@tufaha` | `https://ui.tufaha.org/web/r/{name}.json` | Web |
| `@tufaha-rn` | `https://ui.tufaha.org/native/r/{name}.json` | React Native |

Staging endpoints follow the same paths on `https://ui-staging.tufaha.org`.

### Final Registry Structure

```
public/                           # Root-level (for CF Worker)
├── r/                            # Web registry (@tufaha namespace)
│   ├── button.json
│   ├── input.json
│   └── ...
└── rn/                           # Native registry (@tufaha-rn namespace)
    ├── button.json
    ├── input.json
    └── ...
```

### Time Estimate: ~2 days

---

## Phase 4: Cloudflare Workers Registry & Showcase App (Week 4-5)

> **Status: ✅ COMPLETE** — Registry worker created and tested locally. Ready for deployment.

### Objectives
- Create registry worker (Hono on Cloudflare Workers) that serves both registries **and** hosts static apps
- Deploy to Cloudflare Workers (test + staging + prod) using local builds + `wrangler publish`
- Build TanStack Start web showcase app
- Ensure routes align with design (`/web-showcase/*`, `/storybook/*`, `/docs/*`, `/health`)
- Test registry consumption from showcase + CLIs

### Implementation Summary

#### Registry Worker (`apps/registry-worker`)
- ✅ Hono-based Cloudflare Worker created
- ✅ CORS configured for CLI consumption (all origins, GET/HEAD/OPTIONS)
- ✅ Health check endpoint at `/health`
- ✅ Web registry routes: `/web/registry.json`, `/web/r/{component}.json`
- ✅ Native registry routes: `/native/registry.json`, `/native/r/{component}.json`
- ✅ Component JSON files bundled at build time for fast responses
- ✅ Static assets served via Cloudflare Workers assets binding
- ✅ `wrangler.toml` configured with test/staging/production environments

#### Web Showcase App (`apps/web-showcase`)
- ✅ TanStack Start app created and configured
- ✅ `components.json` configured with `@tufaha` registry pointing to `https://ui.tufaha.org/web/r/{name}.json`
- ✅ Components manually copied to `src/components/ui/` for local development:
  - `button.tsx` — Button with variants (default, destructive, outline, secondary, ghost, link)
  - `card.tsx` — Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter
  - `input.tsx` — Input component with consistent styling
- ✅ Once registry is deployed, components can be installed via CLI: `npx shadcn@latest add @tufaha/button`

#### Root Scripts Added
```bash
pnpm dev:registry          # Run registry worker locally
pnpm registry:build        # Build registry JSON files from packages
pnpm registry:deploy:test  # Deploy to test environment
pnpm registry:deploy:staging    # Deploy to staging
pnpm registry:deploy:production # Deploy to production
```

### Registry Worker Architecture

**`apps/registry-worker/src/index.ts`:**
```typescript
import { Hono } from 'hono';
import { cors } from 'hono/cors';

// Import registry data (bundled at build time)
import webRegistry from '../public/web/registry.json';
import nativeRegistry from '../public/native/registry.json';

// Import component JSON files
import webButton from '../public/web/r/button.json';
// ... other components

const webComponents: Record<string, unknown> = {
  'button.json': webButton,
  // ... other components
};

const app = new Hono();

// Enable CORS for registry access from CLI tools
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'HEAD', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Accept'],
  exposeHeaders: ['Content-Length', 'Content-Type'],
  maxAge: 86400,
}));

// Health check endpoint
app.get('/health', (c) => c.json({ status: 'ok', timestamp: new Date().toISOString(), version: '1.0.0' }));

// Web Registry Routes
app.get('/web/registry.json', (c) => c.json(webRegistry));
app.get('/web/r/:name{.+\\.json}', (c) => {
  const name = c.req.param('name');
  const component = webComponents[name];
  if (!component) return c.json({ error: 'Component not found', name }, 404);
  return c.json(component);
});

// Native Registry Routes
app.get('/native/registry.json', (c) => c.json(nativeRegistry));
app.get('/native/r/:name{.+\\.json}', (c) => {
  const name = c.req.param('name');
  const component = nativeComponents[name];
  if (!component) return c.json({ error: 'Component not found', name }, 404);
  return c.json(component);
});

// Fallback: 404 for unmatched routes
// Static assets (web-showcase, storybook, docs) served via Cloudflare Workers assets binding
app.all('*', (c) => c.json({ error: 'Not found', path: c.req.path }, 404));

export default app;
```

**`apps/registry-worker/wrangler.toml`:**
```toml
name = "ui-registry-worker"
main = "src/index.ts"
compatibility_date = "2024-12-01"
workers_dev = false

[assets]
directory = "./public"

[env.test]
name = "ui-registry-worker-test"
routes = [{ pattern = "ui-test.tufaha.org/*", zone_name = "tufaha.org" }]

[env.staging]
name = "ui-registry-worker-staging"
routes = [{ pattern = "ui-staging.tufaha.org/*", zone_name = "tufaha.org" }]

[env.production]
name = "ui-registry-worker-prod"
routes = [{ pattern = "ui.tufaha.org/*", zone_name = "tufaha.org" }]
```

### Deployment Commands
```bash
# Local development
pnpm dev:registry

# Deploy to environments
pnpm registry:deploy:test
pnpm registry:deploy:staging
pnpm registry:deploy:production
```

### Success Criteria
- ✅ Registry worker created at `apps/registry-worker` — **DONE**
- ✅ `/web/registry.json` and `/native/registry.json` return valid registries — **DONE**
- ✅ `/web/r/{name}.json` and `/native/r/{name}.json` return individual components — **DONE**
- ✅ `/health` endpoint responds with status — **DONE**
- ✅ CORS is properly configured for CLI consumption — **DONE**
- ✅ Web showcase app created with TanStack Start — **DONE** (`apps/web-showcase`)
- ✅ Components manually copied for local development — **DONE** (`src/components/ui/`)
- ✅ Mobile showcase app points to native registry — **DONE** (`apps/mobile-showcase` is Expo-based)
- ⏳ Static assets for `/web-showcase/*`, `/storybook/*`, `/docs/*` — **PENDING** (requires build outputs in `public/`)

### Current Showcase Architecture

| App | Framework | Purpose |
|-----|-----------|---------|
| `apps/web-showcase` | TanStack Start | Web component showcase |
| `apps/mobile-showcase` | Expo | iOS/Android component showcase |
| `apps/registry-worker` | Hono + Cloudflare Workers | Registry API + static hosting |

### Next Steps (Post-Deployment)
1. Deploy to test environment: `pnpm registry:deploy:test`
2. Test CLI installation: `npx shadcn@latest add @tufaha/button`
3. Build and copy static assets to `apps/registry-worker/public/`:
   - `web-showcase/` — TanStack Start build output
   - `storybook/` — Storybook build output

### Time Estimate: ✅ COMPLETE

---

## Phase 5: Polish, Testing, & Documentation (Week 5-6)

> **Status: 🚧 PARTIALLY COMPLETE** — Documentation exists, testing not started.

### Objectives
- Add comprehensive tests (components, builder, worker routes)
- Document **local build + wrangler publish** release flow (no GitHub Actions)
- Create contributing guidelines
- Finalize deployment strategy including environment variables and caching

### Deliverables

#### 5.1 Add Testing

**`packages/ui-web/src/button/button.test.tsx`:**
```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './button';

describe('Button', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });
  
  it('handles click events', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    
    render(<Button onClick={onClick}>Click</Button>);
    await user.click(screen.getByRole('button'));
    
    expect(onClick).toHaveBeenCalledOnce();
  });
  
  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Click</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
```

Add to root `package.json`:
```json
{
  "scripts": {
    "test": "turbo run test --parallel",
    "test:ui": "turbo run test:ui --parallel",
    "lint": "turbo run lint --parallel",
    "registry": "turbo run registry --parallel",
    "dev": "turbo dev"
  },
  "devDependencies": {
    "@testing-library/react": "^14.0.0",
    "@testing-library/user-event": "^14.0.0",
    "vitest": "^0.34.0"
  }
}
```

Add worker integration tests (smoke):
- `apps/registry-worker/src/index.test.ts` using Miniflare or Wrangler test harness to hit `/health` and registry routes.

#### 5.3 Local Release & Deployment (wrangler CLI)

**Build and verify locally:**
```bash
# from repo root
pnpm install
pnpm build
pnpm registry
pnpm test
```

**Publish to Cloudflare Workers:**
```bash
# staging
pnpm -C apps/registry-worker wrangler publish --env staging

# production
pnpm -C apps/registry-worker wrangler publish --env production
```

**Artifacts served by the worker:**
- `packages/ui-web/public/registry.json` + `public/r/*.json`
- `packages/ui-native/public/registry.json` + `public/r/*.json`
- Static builds for web-showcase, storybook, docs (if applicable)

#### 5.4 Create Contributing Guidelines

**`CONTRIBUTING.md`:**
```markdown
# Contributing

## Adding a New Component

1. Generate component boilerplate
2. Implement web version in `packages/ui-web`
3. Implement native version in `packages/ui-native`
4. Add Storybook stories to both
5. Run tests and build
6. Create PR with both implementations

## Development Workflow

```bash
# Start all dev servers
pnpm dev

# Build for production
pnpm build

# Build registries
pnpm registry

# Run tests
pnpm test
```
```

### Success Criteria
- ❌ 80%+ test coverage across components and smoke tests for worker routes — **NOT DONE** (no tests exist)
- ⚠️ Storybook build is deployed to `/storybook/*` — **PARTIAL** (Storybook exists but not deployed)
- ❌ Local build + `wrangler publish` flow documented and repeatable — **NOT DONE**
- ❌ Contributing guidelines are clear and reference dual-platform process — **NOT DONE**
- ⚠️ Registry URLs, env vars, and CLI commands are documented — **PARTIAL** (basic usage in docs)
- ❌ Health check and perf target (>=1000 req/min) validated — **NOT DONE**

### Remaining Work for Phase 5
- [ ] Add component tests (`vitest` + `@testing-library/react`)
- [ ] Add worker integration tests
- [ ] Create `CONTRIBUTING.md`
- [ ] Document deployment workflow

### Time Estimate: 3-4 days (original) → **~3-4 days remaining**

---

## Implementation Timeline

| Phase | Weeks | Status | Owner |
|-------|-------|--------|-------|
| 1. Foundation & Setup | 1-2 | ✅ Complete | Dev 1 |
| 2. Platform Packages | 2-3 | ✅ Complete | Dev 1-2 |
| 3. Registry System | 3-4 | ✅ Mostly Complete | Dev 2 |
| 4. Worker & Showcase | 4-5 | 🚧 Partial (Showcase done, Worker not started) | Dev 1-2 |
| 5. Polish & Docs | 5-6 | 🚧 Partial (Docs done, Tests not started) | Dev 1-2 |

**Total: 6 weeks (8-12 weeks if part-time)**

### Estimated Remaining Work

| Area | Estimated Time |
|------|----------------|
| ~~Phase 1 completion (tokens package)~~ | ~~1 day~~ ✅ DONE |
| ~~Phase 2 completion (ui-web, ui-native packages)~~ | ~~3-4 days~~ ✅ DONE |
| Phase 3 completion (Storybook stories, registry updates) | ~1 day |
| Phase 4 completion (Cloudflare Worker) | ~3-4 days |
| Phase 5 completion (tests, CONTRIBUTING) | ~3-4 days |
| **Total Remaining** | **~7-9 days** |

---

## Critical Dependencies

1. **Phase 1** → everything else (unblocks parallel work)
2. **Phase 2** → Phase 3 (registry needs components)
3. **Phase 3** → Phase 4 (registry builder needed before worker)
4. **Phase 4** can start during Phase 3 (parallel tracks)
5. **Phase 5** can run alongside Phase 4

---

## Risk Mitigation

| Risk | Mitigation |
|------|-----------|
| React Native Web setup complexity | Create Storybook setup example early, test with simple components first |
| Registry format compatibility | Use existing shadcn/tufaha formats, validate against official specs |
| Cross-platform token sync | Automated token generation from single source |
| Cloudflare Worker scaling | Start with simple JSON serving, add KV caching in Phase 5 |
| Team learning curve | Detailed docs, pair programming sessions, weekly syncs |

---

## Success Metrics

- ✅ Both web and native registries deploy successfully — **PARTIAL** (static files exist, worker not deployed)
- ⚠️ Components install via shadcn CLI and tufaha CLI — **PARTIAL** (registry files exist, needs testing)
- ⚠️ Storybook displays both platforms identically styled — **PARTIAL** (configured, needs story updates)
- ❌ Registry worker handles 1000+ requests/min — **NOT TESTED**
- ✅ New components can be added in <2 hours — **ACHIEVABLE** (via `shadcn build`)
- ✅ Design token changes propagate instantly — **DONE** (CSS variables approach)
- ✅ <5% component code duplication between platforms — **DONE** (universal components with `Platform.select()`)