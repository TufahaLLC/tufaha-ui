# Unified UI Registry Monorepo Design

## Architecture Overview

This monorepo brings together React Native Reusables (mobile) and shadcn/ui (web) into a single codebase with a dual-registry system served via Cloudflare Workers. The design prioritizes:

1. **Shared Design Tokens** - Single source of truth for colors, spacing, typography, radius, shadows
2. **Shared Business Logic** - Utilities, hooks, and type definitions
3. **Platform-Specific UI** - Native implementations for web (DOM) and mobile (React Native)
4. **Dual Registries** - Independent registries for web (`@tufaha`) and native (`@tufaha-rn`)

---

### High-Level Runtime Architecture

Single Cloudflare Worker on `https://ui.tufaha.org`:

```
Consumers (CLI & apps)
    │
    ├─→ https://ui.tufaha.org/web/registry.json       (web registry)
    ├─→ https://ui.tufaha.org/native/registry.json    (native registry)
    └─→ https://ui.tufaha.org/health                  (health check)

            ↓
     Cloudflare Worker (Hono)
            ↓
      Static assets from apps/registry-worker/public/
```

---

## Directory Structure

```
tufaha-ui/
├── packages/
│   ├── config/                          # Shared configuration (@tufaha/config)
│   │   ├── src/
│   │   │   ├── tokens/
│   │   │   │   ├── colors.ts            # Color design tokens
│   │   │   │   ├── spacing.ts           # Spacing scale
│   │   │   │   ├── typography.ts        # Font families, sizes, weights
│   │   │   │   ├── radius.ts            # Border radius values
│   │   │   │   ├── shadows.ts           # Shadow definitions
│   │   │   │   └── index.ts             # Token exports
│   │   │   ├── tailwind.config.ts       # Tailwind preset for web
│   │   │   ├── nativewind.config.ts     # Nativewind preset for native
│   │   │   ├── css-variables.ts         # CSS variable generation
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── utils/                           # Pure utilities (@tufaha/utils)
│   │   ├── src/
│   │   │   ├── cn.ts                    # clsx + tailwind-merge utility
│   │   │   ├── hooks/
│   │   │   │   ├── use-controllable-state.ts
│   │   │   │   ├── use-previous.ts
│   │   │   │   └── index.ts
│   │   │   ├── types/
│   │   │   │   ├── button.ts            # Shared button prop types
│   │   │   │   ├── input.ts             # Shared input prop types
│   │   │   │   ├── common.ts            # Common type utilities
│   │   │   │   └── index.ts
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── ui-web/                          # Web components (@tufaha/ui-web)
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── button/
│   │   │   │   │   ├── button.tsx       # DOM implementation
│   │   │   │   │   ├── button.test.tsx  # Vitest unit tests
│   │   │   │   │   ├── button.stories.tsx
│   │   │   │   │   └── index.ts
│   │   │   │   ├── card/
│   │   │   │   ├── input/
│   │   │   │   ├── text/
│   │   │   │   └── ...
│   │   │   ├── styles/
│   │   │   │   └── global.css
│   │   │   └── index.ts
│   │   ├── components.json              # shadcn CLI config
│   │   ├── tailwind.config.js
│   │   ├── vitest.config.ts
│   │   ├── vitest.setup.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── ui-native/                       # Mobile components (@tufaha/ui-native)
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── button/
│   │   │   │   │   ├── button.tsx       # React Native implementation
│   │   │   │   │   ├── button.stories.tsx
│   │   │   │   │   └── index.ts
│   │   │   │   ├── card/
│   │   │   │   ├── input/
│   │   │   │   ├── text/
│   │   │   │   └── ...
│   │   │   ├── styles/
│   │   │   │   └── global.css
│   │   │   └── index.ts
│   │   ├── components.json              # shadcn CLI config
│   │   ├── tailwind.config.js
│   │   ├── nativewind-env.d.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── scripts/                         # Build scripts (@tufaha/scripts)
│   │   ├── src/
│   │   │   └── generate-component.ts    # Component scaffolding CLI
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── example-library/                 # Example/reference library (@tufaha/example-library)
│       ├── src/
│       ├── reusables/
│       ├── components.json
│       ├── tailwind.config.js
│       ├── package.json
│       └── tsconfig.json
│
├── apps/
│   ├── web-showcase/                    # Web showcase app (@tufaha/web-showcase)
│   │   ├── src/
│   │   │   ├── routes/                  # TanStack Router routes
│   │   │   ├── components/
│   │   │   └── ...
│   │   ├── public/
│   │   ├── components.json              # Registry: @tufaha
│   │   ├── registry.json                # shadcn registry definition
│   │   ├── vite.config.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── mobile-showcase/                 # React Native showcase app (@tufaha/mobile-showcase)
│   │   ├── app/                         # Expo Router app directory
│   │   ├── components/
│   │   ├── lib/
│   │   ├── hooks/
│   │   ├── public/
│   │   ├── components.json              # Registry: @tufaha-rn
│   │   ├── registry.json                # shadcn registry definition
│   │   ├── app.config.ts                # Expo config
│   │   ├── metro.config.js
│   │   ├── tailwind.config.js
│   │   ├── global.css
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── storybook/                       # Storybook (web + native via RNW)
│   │   ├── .storybook/
│   │   ├── storybook-static/            # Built Storybook output
│   │   ├── tailwind.config.ts
│   │   ├── postcss.config.mjs
│   │   ├── vitest.config.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── registry-worker/                 # Cloudflare Workers registry server (@tufaha/registry-worker)
│       ├── src/
│       │   └── index.ts                 # Hono worker entry point
│       ├── scripts/
│       │   └── build-registry.js        # Registry JSON builder
│       ├── public/
│       │   ├── web/
│       │   │   ├── registry.json        # Web registry index
│       │   │   └── r/                   # Individual component JSONs
│       │   │       ├── button.json
│       │   │       ├── card.json
│       │   │       ├── input.json
│       │   │       └── text.json
│       │   └── native/
│       │       ├── registry.json        # Native registry index
│       │       └── r/                   # Individual component JSONs
│       │           ├── button.json
│       │           ├── card.json
│       │           ├── input.json
│       │           └── text.json
│       ├── wrangler.toml                # Cloudflare config (test/staging/production)
│       ├── package.json
│       └── tsconfig.json
│
├── docs/                                # Design documentation
│   └── monorepo-design.md               # This document
│
├── package.json                         # Root package.json (@tufaha/ui)
├── pnpm-workspace.yaml                  # pnpm workspace config
├── turbo.json                           # Turborepo task config
├── biome.json                           # Biome linter/formatter config
├── .prettierrc                          # Prettier config
├── .nvmrc                               # Node version (>=20.11.0)
└── .github/
    └── workflows/                       # CI/CD workflows

```

---

## Key Packages Explained

### `packages/config` (`@tufaha/config`)
**Purpose:** Single source of truth for design system values and Tailwind/Nativewind configurations.

**Exports:**
- `@tufaha/config/tokens` - All design tokens
- `@tufaha/config/tokens/colors` - Color palette
- `@tufaha/config/tokens/spacing` - Spacing scale
- `@tufaha/config/tokens/typography` - Font definitions
- `@tufaha/config/tokens/radius` - Border radius values
- `@tufaha/config/tokens/shadows` - Shadow definitions
- `@tufaha/config/tailwind` - Tailwind preset for web
- `@tufaha/config/nativewind` - Nativewind preset for native
- `@tufaha/config/css-variables` - CSS variable generation utilities

**Dependencies:**
- `tailwindcss` (peer)
- `nativewind` (peer, optional)
- `tailwindcss-animate`

### `packages/utils` (`@tufaha/utils`)
**Purpose:** Shared utilities and type definitions with NO UI dependencies.

**Exports:**
- `@tufaha/utils` - All utilities
- `@tufaha/utils/cn` - `clsx` + `tailwind-merge` utility
- `@tufaha/utils/types` - Shared type definitions
- `@tufaha/utils/types/button` - Button prop types
- `@tufaha/utils/types/input` - Input prop types
- `@tufaha/utils/hooks` - Shared hooks

**What goes here:**
- `cn()` utility for class name merging
- Custom hooks (`useControllableState`, `usePrevious`)
- Shared type definitions for component props
- Common type utilities

**Dependencies:**
- `clsx`
- `tailwind-merge`

### `packages/ui-web` (`@tufaha/ui-web`)
**Purpose:** Web-only components using DOM + Tailwind.

**Exports:**
- `@tufaha/ui-web` - All components
- `@tufaha/ui-web/button` - Button component
- `@tufaha/ui-web/input` - Input component
- `@tufaha/ui-web/card` - Card component
- `@tufaha/ui-web/text` - Text component
- `@tufaha/ui-web/styles` - Global CSS

**Structure per component:**
```
components/button/
├── button.tsx           # Component implementation
├── button.test.tsx      # Vitest unit tests
├── button.stories.tsx   # Storybook story
└── index.ts             # Exports
```

**Dependencies:**
- `@tufaha/config` (workspace)
- `@tufaha/utils` (workspace)
- `@radix-ui/react-slot`
- `class-variance-authority`

**Testing:** Vitest with `@testing-library/react`

### `packages/ui-native` (`@tufaha/ui-native`)
**Purpose:** React Native-only components using Nativewind.

**Exports:**
- `@tufaha/ui-native` - All components
- `@tufaha/ui-native/button` - Button component
- `@tufaha/ui-native/input` - Input component
- `@tufaha/ui-native/card` - Card component
- `@tufaha/ui-native/text` - Text component
- `@tufaha/ui-native/styles` - Global CSS

**Structure per component:**
```
components/button/
├── button.tsx           # React Native implementation
├── button.stories.tsx   # Storybook story
└── index.ts             # Exports
```

**Dependencies:**
- `@tufaha/config` (workspace)
- `@tufaha/utils` (workspace)
- `@rn-primitives/slot`
- `class-variance-authority`
- `nativewind`

### `packages/scripts` (`@tufaha/scripts`)
**Purpose:** CLI tools for component scaffolding.

**Commands:**
```bash
pnpm generate-component
```

Generates component boilerplate in both `ui-web` and `ui-native` packages with proper file structure.

### `apps/web-showcase` (`@tufaha/web-showcase`)
**Purpose:** Demo and documentation for web components.

**Tech Stack:**
- TanStack Start + TanStack Router
- Vite 7
- React 19
- Tailwind CSS 4
- shadcn CLI for registry

**Registry:** Configured as `@tufaha` registry source

### `apps/mobile-showcase` (`@tufaha/mobile-showcase`)
**Purpose:** Demo and documentation for native components.

**Tech Stack:**
- Expo SDK 53
- Expo Router
- React Native 0.79
- Nativewind 4
- shadcn CLI for registry

**Registry:** Configured as `@tufaha-rn` registry source

### `apps/storybook`
**Purpose:** Interactive visual documentation for ALL components.

**Tech Stack:**
- Storybook 10
- React 18
- `react-native-web` for rendering native components in browser
- Vite bundler
- Vitest for testing

**Key Feature:** Uses `react-native-web` to render React Native components in the browser alongside web components.

### `apps/registry-worker` (`@tufaha/registry-worker`)
**Purpose:** Serves both registries via HTTP using Hono + Cloudflare Workers.

**Routes:**
- `GET /health` - Health check
- `GET /web/registry.json` - Web component registry index
- `GET /web/r/{component}.json` - Individual web component
- `GET /native/registry.json` - Native component registry index
- `GET /native/r/{component}.json` - Individual native component

**Environments:**
- `test` - `ui-test.tufaha.org`
- `staging` - `ui-staging.tufaha.org`
- `production` - `ui.tufaha.org`

**Dependencies:**
- `hono` - Web framework
- `wrangler` - Cloudflare CLI

---

## Registry JSON Format

### Web Registry Item: `/public/web/r/button.json`
```json
{
  "name": "button",
  "description": "A reusable button component",
  "type": "components:ui",
  "files": [
    {
      "name": "button.tsx",
      "content": "// Component code...",
      "type": "component"
    }
  ],
  "dependencies": {
    "react": "^18.0.0"
  }
}
```

### Native Registry Item: `/public/native/r/button.json`
```json
{
  "name": "button",
  "description": "A reusable button component",
  "type": "components:ui",
  "files": [
    {
      "name": "button.tsx",
      "content": "// React Native component code...",
      "type": "component"
    }
  ],
  "dependencies": {
    "react-native": "^0.72.0",
    "nativewind": "^2.0.0"
  }
}
```

---

## Build & Deployment Flow

### 1. Local Development
```bash
# Install dependencies
pnpm install

# Run all dev servers
pnpm dev

# Individual dev servers
pnpm dev:showcase       # Mobile showcase (Expo)
pnpm dev:web-showcase   # Web showcase (TanStack Start)
pnpm dev:storybook      # Storybook
pnpm dev:registry       # Registry worker (local)

# This starts:
# - web-showcase on http://localhost:3000
# - storybook on http://localhost:6006
# - registry-worker on http://localhost:8787
```

### 2. Build Registries
```bash
# Build registry.json files from source components
pnpm registry

# Or build individually:
pnpm registry:web       # Web registry only
pnpm registry:native    # Native registry only
pnpm registry:build     # Build both via registry-worker scripts

# Outputs:
# - apps/registry-worker/public/web/registry.json
# - apps/registry-worker/public/web/r/*.json
# - apps/registry-worker/public/native/registry.json
# - apps/registry-worker/public/native/r/*.json
```

### 3. Deploy Registry Worker
```bash
# From repo root
pnpm install
pnpm build                      # Build packages/apps
pnpm registry:build             # Generate registry JSONs

# Deploy to environments
pnpm registry:deploy:test       # Deploy to ui-test.tufaha.org
pnpm registry:deploy:staging    # Deploy to ui-staging.tufaha.org
pnpm registry:deploy:production # Deploy to ui.tufaha.org
```

### 4. Usage in Applications

**Web App (with shadcn CLI):**
```bash
# Add @tufaha registry to components.json, then:
npx shadcn@latest add @tufaha/button
npx shadcn@latest add @tufaha/input
```

**React Native App (with shadcn CLI):**
```bash
# Add @tufaha-rn registry to components.json, then:
npx shadcn@latest add @tufaha-rn/button
npx shadcn@latest add @tufaha-rn/input
```

### 5. Test Component Installation
```bash
# Test web component installation
pnpm test:install:web

# Test native component installation
pnpm test:install:native
```

---

## Design Token Synchronization

### Flow Diagram
```
packages/config/src/tokens/
    ├── colors.ts
    ├── spacing.ts
    ├── typography.ts
    ├── radius.ts
    └── shadows.ts
           ↓
    ├─→ packages/config/src/tailwind.config.ts (web preset)
    ├─→ packages/config/src/nativewind.config.ts (native preset)
    ├─→ packages/config/src/css-variables.ts (CSS var generation)
           ↓
    ├─→ packages/ui-web/tailwind.config.js
    ├─→ packages/ui-native/tailwind.config.js
    ├─→ apps/storybook/tailwind.config.ts
```

### Example: Using a Token in Both Platforms

**Token Definition:**
```typescript
// packages/config/src/tokens/colors.ts
export const colors = {
  primary: {
    DEFAULT: 'hsl(var(--primary))',
    foreground: 'hsl(var(--primary-foreground))',
  },
  // ... semantic color tokens
};
```

**Web Component:**
```typescript
// packages/ui-web/src/components/button/button.tsx
export function Button() {
  return (
    <button className="bg-primary text-primary-foreground hover:bg-primary/90">
      Click me
    </button>
  );
}
```

**Native Component:**
```typescript
// packages/ui-native/src/components/button/button.tsx
import { Pressable, Text } from 'react-native';

export function Button() {
  return (
    <Pressable className="bg-primary active:bg-primary/90">
      <Text className="text-primary-foreground">Click me</Text>
    </Pressable>
  );
}
```

**Both reference the same token source via CSS variables, ensuring visual consistency.**

---

## Shared Component API Example

Shared type definitions live in `@tufaha/utils/types`:

```typescript
// packages/utils/src/types/button.ts
export type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
export type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

export interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  children?: React.ReactNode;
}

// packages/utils/src/types/common.ts
export type SlottableViewProps = ViewProps & { asChild?: boolean };
```

Both web and native implementations import these types, keeping the API surface aligned while allowing platform-specific extensions.

---

## Dependencies Matrix

### `packages/config` Dependencies
```json
{
  "tailwindcss-animate": "^1.0.7",
  "tailwindcss": "^3.4.14 (peer)",
  "nativewind": "^4.0.0 (peer, optional)"
}
```

### `packages/utils` Dependencies
```json
{
  "clsx": "^2.1.0",
  "tailwind-merge": "^2.2.1",
  "react": "* (peer)"
}
```

### `packages/ui-web` Dependencies
```json
{
  "@tufaha/config": "workspace:*",
  "@tufaha/utils": "workspace:*",
  "@radix-ui/react-slot": "^1.1.0",
  "class-variance-authority": "^0.7.0",
  "react": "^18.0.0 || ^19.0.0 (peer)",
  "react-dom": "^18.0.0 || ^19.0.0 (peer)"
}
```

### `packages/ui-native` Dependencies
```json
{
  "@tufaha/config": "workspace:*",
  "@tufaha/utils": "workspace:*",
  "@rn-primitives/slot": "~1.2.0",
  "class-variance-authority": "^0.7.0",
  "nativewind": "^4.1.23",
  "react": "^18.0.0 || ^19.0.0 (peer)",
  "react-native": "* (peer)"
}
```

### `apps/storybook` Dependencies
```json
{
  "@tufaha/ui-web": "workspace:*",
  "@tufaha/ui-native": "workspace:*",
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-native": "^0.76.0",
  "react-native-web": "^0.21.2",
  "storybook": "^10.0.8",
  "@storybook/react-vite": "^10.0.8"
}
```

### `apps/registry-worker` Dependencies
```json
{
  "hono": "^4.7.10",
  "wrangler": "^4.19.1 (dev)"
}
```

---

## Development Workflows

### Adding a New Component

**Option 1: Use the component generator (recommended)**
```bash
pnpm generate-component
# Follow the interactive prompts to create component scaffolding
```

This creates the proper folder structure in both `ui-web` and `ui-native` packages.

**Option 2: Manual creation**

1. **Create component folders:**
   ```bash
   mkdir -p packages/ui-web/src/components/my-component
   mkdir -p packages/ui-native/src/components/my-component
   ```

2. **Implement web version:**
   ```typescript
   // packages/ui-web/src/components/my-component/my-component.tsx
   export function MyComponent() {
     // DOM-based implementation
   }
   ```

3. **Implement native version:**
   ```typescript
   // packages/ui-native/src/components/my-component/my-component.tsx
   export function MyComponent() {
     // React Native implementation
   }
   ```

4. **Add Storybook stories:**
   ```typescript
   // packages/ui-web/src/components/my-component/my-component.stories.tsx
   // packages/ui-native/src/components/my-component/my-component.stories.tsx
   ```

5. **Add tests (web):**
   ```typescript
   // packages/ui-web/src/components/my-component/my-component.test.tsx
   ```

6. **Update package exports:**
   ```json
   // packages/ui-web/package.json & packages/ui-native/package.json
   {
     "exports": {
       "./my-component": "./src/components/my-component/index.ts"
     }
   }
   ```

7. **Build registries:**
   ```bash
   pnpm registry:build
   ```

8. **Test in showcase apps:**
   ```bash
   pnpm dev
   # Test in web-showcase, mobile-showcase, and storybook
   ```

### Publishing Components

1. **Build registries:**
   ```bash
   pnpm registry:build
   ```

2. **Deploy to test environment:**
   ```bash
   pnpm registry:deploy:test
   ```

3. **Verify at `ui-test.tufaha.org`**

4. **Deploy to staging:**
   ```bash
   pnpm registry:deploy:staging
   ```

5. **Deploy to production:**
   ```bash
   pnpm registry:deploy:production
   ```

### Running Tests

```bash
# Run all tests
pnpm test

# Run web component tests
pnpm --filter @tufaha/ui-web test

# Run tests in watch mode
pnpm --filter @tufaha/ui-web test:watch
```

---

## Configuration Files

### `wrangler.toml` (Cloudflare Workers config)
```toml
name = "ui-registry-worker"
main = "src/index.ts"
compatibility_date = "2024-12-01"
workers_dev = false

# Assets configuration for serving static files
[assets]
directory = "./public"

# Test environment
[env.test]
name = "ui-registry-worker-test"
routes = [
  { pattern = "ui-test.tufaha.org", zone_name = "tufaha.org", custom_domain = true }
]

# Staging environment
[env.staging]
name = "ui-registry-worker-staging"
routes = [
  { pattern = "ui-staging.tufaha.org", zone_name = "tufaha.org", custom_domain = true }
]

# Production environment
[env.production]
name = "ui-registry-worker-prod"
routes = [
  { pattern = "ui.tufaha.org", zone_name = "tufaha.org", custom_domain = true }
]
```

### `turbo.json` (Turborepo config)
```json
{
  "$schema": "https://turborepo.org/schema.json",
  "ui": "tui",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", "build/**", ".next/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "test": {
      "dependsOn": ["^build"],
      "cache": false
    },
    "registry": {
      "outputs": ["public/r/**"]
    }
  }
}
```

### `pnpm-workspace.yaml`
```yaml
packages:
  - apps/*
  - packages/**/*
```

---

## Key Benefits of This Design

| Aspect | Benefit |
|--------|---------|
| **Single Codebase** | Components, tokens, and docs in one place |
| **Shared Tokens** | Visual consistency guaranteed across platforms via CSS variables |
| **No Duplication** | Shared utils, types, and hooks live in `@tufaha/utils` |
| **Independent Registries** | Web (`@tufaha`) and mobile (`@tufaha-rn`) teams can use what they need |
| **Dual Showcase** | Storybook shows both platforms side-by-side via react-native-web |
| **Scalable** | Cloudflare Workers serve registries at the edge globally |
| **Type-Safe** | Full TypeScript across all packages |
| **DX-Friendly** | Turborepo caching + component generator CLI |
| **shadcn Compatible** | Uses shadcn CLI for component installation |

---

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **pnpm** | 10.24.0 | Package manager with workspaces |
| **Turborepo** | 2.5.5 | Monorepo build orchestration |
| **TypeScript** | 5.8.3 | Type safety across all packages |
| **React** | 19.0.0 | UI framework (web + native) |
| **React Native** | 0.79.5 | Mobile framework |
| **Expo** | SDK 53 | React Native toolchain |
| **Tailwind CSS** | 3.4.14 / 4.0.6 | Web styling |
| **Nativewind** | 4.1.23 | Tailwind for React Native |
| **Hono** | 4.7.10 | Cloudflare Workers framework |
| **Storybook** | 10.0.8 | Component documentation |
| **Vitest** | 3.2.4 | Unit testing |
| **shadcn CLI** | 2.9.2 | Component registry CLI |

---

## Current Components

| Component | Web | Native | Tests | Stories |
|-----------|-----|--------|-------|---------|
| Button | ✅ | ✅ | ✅ | ✅ |
| Card | ✅ | ✅ | ✅ | ✅ |
| Input | ✅ | ✅ | ✅ | ✅ |
| Text | ✅ | ✅ | ✅ | ✅ |

---

## Next Steps

1. Add more components to both registries
2. Expand test coverage
3. Add CI/CD workflows for automated deployment
4. Publish documentation site