# Task: Setup Shared Package

## Status
- [x] Create Shared Package Structure <!-- id: 0 -->
- [x] Shared Theme Configuration (`theme.ts`) <!-- id: 1 -->
- [x] Shared Utilities (`utils.ts`) <!-- id: 2 -->
- [x] Shared Package Configuration (`package.json`, `index.ts`) <!-- id: 3 -->

## Details

### 2.1 Create Shared Package
```bash
mkdir -p packages/shared/src
cd packages/shared
pnpm init
```

### 2.2 Shared Theme Configuration
Create `packages/shared/src/theme.ts`:
```typescript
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

Create `packages/shared/src/utils.ts`:
```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### 2.3 Shared Package Configuration
Update `packages/shared/package.json`:
```json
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
```

Create `packages/shared/src/index.ts`:
```typescript
export * from './theme';
export * from './utils';
```
