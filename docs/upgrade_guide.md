Based on my analysis of both repositories and the existing documentation you have, I'll create a comprehensive guide on merging these two registry templates into a single unified monorepo.

# Guide: Merging shadcn-ui and React Native Reusables Registry Templates

## Overview

This guide explains how to merge the official **shadcn-ui/registry-template** and **gabimoncha/rnr-registry-template** into a single monorepo that can host both web (shadcn) and React Native component registries.

## Key Similarities & Differences

### Similarities
Both repositories share:
- **pnpm workspaces** for monorepo management
- **Turborepo** for build orchestration
- **Registry JSON format** compatible with shadcn CLI
- **Component-based architecture** with organized file structures

### Key Differences

| Aspect | shadcn-ui/registry-template | rnr-registry-template |
|--------|----------------------------|----------------------|
| **Framework** | React (Web) + Tailwind CSS | React Native |
| **Registry Output** | `public/r/` directory | `public/rn/` or custom path |
| **Build Command** | `shadcn build` | `shadcn build` (with RN-specific config) |
| **Component Style** | Tailwind CSS classes | React Native StyleSheet/inline styles |
| **Dependencies** | @radix-ui, tailwindcss | react-native primitives |

***

## Merged Architecture

```
unified-registry-monorepo/
├── packages/
│   ├── shared/                     # Shared utilities & theme
│   │   ├── src/
│   │   │   ├── theme.ts           # Cross-platform theme tokens
│   │   │   ├── utils.ts           # Shared utilities (cn, etc.)
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── web-components/            # shadcn UI components
│   │   ├── registry/
│   │   │   └── default/
│   │   │       ├── button/
│   │   │       ├── input/
│   │   │       └── ...
│   │   └── package.json
│   │
│   └── native-components/         # React Native Reusables
│       ├── registry/
│       │   └── default/
│       │       ├── button/
│       │       ├── input/
│       │       └── ...
│       └── package.json
│
├── workers/                       # Cloudflare Workers 
│   ├── shadcn-registry/
│   └── rn-registry/
│
├── apps/
│   └── storybook/                  Component showcase
│
├── public/
│   ├── r/                         # Built shadcn registry
│   └── rn/                        # Built RN registry
│
├── registry.json                  # Web registry config
├── rn-registry.json              # React Native registry config
├── pnpm-workspace.yaml
├── turbo.json
└── package.json
```

***

## Step-by-Step Merge Process

### Phase 1: Verify Existing Monorepo Structure

> **Note:** This project (`tufaha-ui`) already has the unified monorepo structure in place. This phase documents the existing configuration and identifies any gaps.

#### 1.1 Existing Repository Structure

The monorepo is already initialized with the following structure:

```
tufaha-ui/
├── packages/
│   ├── shared/                # ✅ Cross-platform theme & utilities
│   ├── web-components/        # ✅ shadcn UI components
│   └── native-components/     # ✅ React Native components
├── apps/
│   └── storybook/             # ✅ Component showcase
├── workers/                   # ⚠️ Empty - needs Cloudflare Workers
├── public/
│   ├── r/                     # ✅ Built web registry
│   └── rn/                    # ✅ Built RN registry
├── registry.json              # ✅ Web registry config
├── rn-registry.json           # ✅ React Native registry config
├── pnpm-workspace.yaml        # ✅ Workspace config
├── turbo.json                 # ✅ Turborepo config
├── biome.json                 # ✅ Linting/formatting
└── package.json               # ✅ Root package config
```

#### 1.2 Current pnpm Workspace Configuration

The `pnpm-workspace.yaml` is already configured:

```yaml
packages:
  - 'packages/*'
  - 'workers/*'
  - 'apps/*'
```

#### 1.3 Current Turborepo Configuration

The `turbo.json` is already configured with registry build tasks:

```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [
        "dist/**",
        ".next/**",
        "!.next/cache/**",
        "storybook-static/**"
      ]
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

#### 1.4 Current Root Package Configuration

The `package.json` is already configured:

```json
{
  "name": "component-registry-monorepo",
  "version": "1.0.0",
  "private": true,
  "packageManager": "pnpm@10.22.0",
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
    "deploy": "turbo deploy",
    "prepare": "husky"
  },
  "devDependencies": {
    "@biomejs/biome": "2.3.6",
    "husky": "^9.1.7",
    "shadcn": "latest",
    "turbo": "latest",
    "typescript": "^5.3.3",
    "ultracite": "6.3.4"
  }
}
```

#### 1.5 Gap: Add Root TypeScript Configuration

Create a root `tsconfig.json` for shared compiler options:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["ES2020", "DOM"],
    "jsx": "react-jsx",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "paths": {
      "@registry/*": ["./packages/*/src"]
    }
  }
}
```

***

### Phase 2: Migrate shadcn-ui Components

#### 2.1 Clone Web Components from shadcn-ui/registry-template

```bash
# Add shadcn template as a remote
git remote add shadcn-template https://github.com/shadcn-ui/registry-template.git
git fetch shadcn-template

# Create web-components package
mkdir -p packages/web-components/registry
```

#### 2.2 Copy Component Files

```bash
git subtree add --prefix packages/web-components shadcn-template main --squash
```

#### 2.3 Create Web Components Package.json

Create `packages/web-components/package.json`:

```json
{
  "name": "@unified-registry/web-components",
  "version": "1.0.0",
  "main": "./registry/index.ts",
  "types": "./registry/index.ts",
  "scripts": {
    "lint": "biome check .",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "@radix-ui/react-slot": "^1.0.2",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0",
    "@unified-registry/shared": "workspace:*"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "typescript": "^5.3.3",
    "tailwindcss": "^4.0.0"
  }
}
```

***

### Phase 3: Migrate React Native Components

#### 3.1 Clone RN Components from rnr-registry-template

```bash
# Add RN template as a remote
git remote add rnr-template https://github.com/gabimoncha/rnr-registry-template.git
git fetch rnr-template

# Create native-components package
mkdir -p packages/native-components/registry
```

#### 3.2 Copy RN Component Files

```bash
git subtree add --prefix packages/native-components rnr-template main --squash
```

#### 3.3 Create Native Components Package.json

Create `packages/native-components/package.json`:

```json
{
  "name": "@unified-registry/native-components",
  "version": "1.0.0",
  "main": "./registry/index.ts",
  "types": "./registry/index.ts",
  "scripts": {
    "lint": "biome check .",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "react": "^18.3.0",
    "react-native": "^0.76.0",
    "class-variance-authority": "^0.7.0",
    "@unified-registry/shared": "workspace:*"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "typescript": "^5.3.3"
  }
}
```

***

### Phase 4: Create Shared Package

This is crucial for cross-platform consistency.

#### 4.1 Create Shared Package Structure

```bash
mkdir -p packages/shared/src
```

#### 4.2 Shared Theme Configuration

Create `packages/shared/src/theme.ts`:

```typescript
// Cross-platform design tokens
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
```

#### 4.3 Shared Utilities

Create `packages/shared/src/utils.ts`:

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// cn utility for Tailwind (Web only, but defined here for reuse)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

#### 4.4 Shared Package Configuration

Create `packages/shared/package.json`:

```json
{
  "name": "@unified-registry/shared",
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
  },
  "devDependencies": {
    "typescript": "^5.3.3"
  }
}
```

Create `packages/shared/src/index.ts`:

```typescript
export * from './theme';
export * from './utils';
```

***

### Phase 5: Configure Registry Files

#### 5.1 Web Registry Configuration

Create `registry.json` at root:

```json
{
  "$schema": "https://ui.shadcn.com/schema/registry.json",
  "name": "unified-web-registry",
  "homepage": "https://your-registry.dev",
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
    }
  ],
  "aliases": {
    "@": "./src",
    "@/lib": "./src/lib",
    "@/components": "./src/components"
  }
}
```

#### 5.2 React Native Registry Configuration

Create `rn-registry.json` at root:

```json
{
  "$schema": "https://ui.shadcn.com/schema/registry.json",
  "name": "unified-native-registry",
  "homepage": "https://your-rn-registry.dev",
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
    }
  ],
  "aliases": {
    "@": "./src",
    "@/components": "./src/components"
  }
}
```

***

### Phase 6: Build & Test

#### 6.1 Install Dependencies

```bash
pnpm install
```

#### 6.2 Build Both Registries

```bash
# Build both registries
pnpm registry:build

# Or build individually
pnpm registry:build:web
pnpm registry:build:native
```

#### 6.3 Verify Output

Check that the following directories are created:
- `public/r/` - Contains web component JSONs
- `public/rn/` - Contains React Native component JSONs

***

## Usage Examples

### Installing Web Components

```bash
npx shadcn add https://your-registry.dev/r/button.json
```

### Installing React Native Components

```bash
npx shadcn add https://your-rn-registry.dev/rn/button.json
```

***

## Key Considerations

### 1. **Import Path Management**

Ensure components import from the shared package correctly:

**Web Component:**
```tsx
import { cn } from '@unified-registry/shared/utils';
import { theme } from '@unified-registry/shared/theme';
```

**Native Component:**
```tsx
import { theme } from '@unified-registry/shared/theme';
```

### 2. **TypeScript Configuration**

Create a root `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["ES2020", "DOM"],
    "jsx": "react-jsx",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "paths": {
      "@unified-registry/*": ["./packages/*/src"]
    }
  }
}
```

### 3. **Git History Management**

If using git subtree, you can update from upstream:

```bash
# Update web components
git subtree pull --prefix packages/web-components shadcn-template main --squash

# Update native components
git subtree pull --prefix packages/native-components rnr-template main --squash
```

### 4. **Deployment Strategy**

You have several options:

**Option A: Cloudflare Workers (Recommended)**
- Deploy separate workers for web and native registries
- Use Turborepo's deploy pipeline

***

## Maintenance Workflow

### Adding New Components

1. **Add to appropriate package:**
   ```bash
   # Web
   packages/web-components/registry/default/[component-name]/
   
   # Native
   packages/native-components/registry/default/[component-name]/
   ```

2. **Update registry config:**
   - Add entry to `registry.json` (web)
   - Add entry to `rn-registry.json` (native)

3. **Build registries:**
   ```bash
   pnpm registry:build
   ```

### Syncing with Upstream

```bash
# Check for updates in original templates
git fetch shadcn-template
git fetch rnr-template

# Review changes
git diff shadcn-template/main packages/web-components
git diff rnr-template/main packages/native-components

# Merge if needed
git subtree pull --prefix packages/web-components shadcn-template main --squash
git subtree pull --prefix packages/native-components rnr-template main --squash
```

***

## Troubleshooting

### Issue: Components not found

**Solution:** Verify paths in registry JSON files match actual file locations.

### Issue: TypeScript errors in shared package

**Solution:** Ensure `tsconfig.json` paths are correctly configured and packages are properly linked.

### Issue: Build fails for one registry

**Solution:** Build registries separately to isolate issues:
```bash
pnpm registry:build:web
pnpm registry:build:native
```

***

## Conclusion

This merged structure gives you:

✅ **Single source of truth** for both web and native registries  
✅ **Shared design system** via the shared package  
✅ **Independent versioning** for each platform  
✅ **Turborepo optimization** for fast builds  
✅ **Easy maintenance** with clear separation of concerns  

You now have a production-ready monorepo that can serve both shadcn UI and React Native Reusables components from a unified codebase.