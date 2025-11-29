# Tufaha UI Monorepo Upgrade Plan

This document outlines the tasks required to align the existing `tufaha-ui` monorepo with the unified registry architecture described in `upgrade_guide.md`.

---

## Current State Assessment

### ✅ Already Implemented

The monorepo already has the foundational structure in place:

| Component | Status | Notes |
|-----------|--------|-------|
| **pnpm workspaces** | ✅ Complete | `pnpm-workspace.yaml` configured |
| **Turborepo** | ✅ Complete | `turbo.json` with registry tasks |
| **Root package.json** | ✅ Complete | Scripts for build, lint, registry |
| **packages/shared** | ✅ Complete | Theme, utils, cn function |
| **packages/web-components** | ✅ Complete | Button, Input components |
| **packages/native-components** | ✅ Complete | Button, Input components |
| **registry.json** | ✅ Complete | Web registry config |
| **rn-registry.json** | ✅ Complete | React Native registry config |
| **public/r/** | ✅ Complete | Built web registry |
| **public/rn/** | ✅ Complete | Built RN registry |
| **apps/storybook** | ✅ Complete | Component showcase |
| **Biome + Ultracite** | ✅ Complete | Linting/formatting |

### ⚠️ Gaps & Improvements Needed

| Component | Status | Issue |
|-----------|--------|-------|
| **Root tsconfig.json** | ❌ Missing | No root TypeScript config with path aliases |
| **workers/** | ❌ Empty | Cloudflare Workers not implemented |
| **Package naming** | ⚠️ Inconsistent | Uses `@registry/*` vs guide's `@unified-registry/*` |
| **Tailwind version** | ⚠️ Mixed | Storybook uses v3, web-components uses v4 |
| **TypeScript version** | ⚠️ Inconsistent | Root has `^5.3.3`, packages have `^5.9.3` |
| **README** | ❌ Missing | No root README documentation |

---

## Phase 1: Foundation Alignment

> **Note:** This phase updates the existing monorepo structure rather than creating a new one.

### Task 1.1: Create Root TypeScript Configuration

**Priority:** High  
**Effort:** Small  
**File:** `tsconfig.json` (root)

Create a root `tsconfig.json` with shared compiler options and path aliases:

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

**Subtasks:**
- [ ] Create `tsconfig.json` at root
- [ ] Update `packages/web-components/tsconfig.json` to extend root
- [ ] Update `packages/native-components/tsconfig.json` to extend root
- [ ] Create `packages/shared/tsconfig.json` to extend root

---

### Task 1.2: Standardize TypeScript Versions

**Priority:** Medium  
**Effort:** Small

Align all TypeScript versions to `^5.9.3`:

**Files to update:**
- [ ] `package.json` (root): Change `"typescript": "^5.3.3"` → `"typescript": "^5.9.3"`

---

### Task 1.3: Resolve Tailwind Version Mismatch

**Priority:** High  
**Effort:** Medium

The storybook uses Tailwind v3 while web-components uses Tailwind v4.

Upgrade to Tailwind v4 for latest features.

**Subtasks:**
- [ ] Update `apps/storybook/package.json`: `"tailwindcss": "^4.1.17"`
- [ ] Update `apps/storybook/tailwind.config.ts` to v4 syntax
- [ ] Update `apps/storybook/postcss.config.mjs` if needed
- [ ] Test Storybook build

---

### Task 1.4: Add Root README

**Priority:** Medium  
**Effort:** Small  
**File:** `README.md` (root)

Create documentation covering:
- [ ] Project overview
- [ ] Getting started instructions
- [ ] Package structure
- [ ] Available scripts
- [ ] Registry usage examples

---

## Phase 2: Component Migration (Optional)

> **Note:** Skip this phase if not pulling from upstream templates.

### Task 2.1: Add Upstream Remotes (Optional)

If you want to sync with official templates:

```bash
git remote add shadcn-template https://github.com/shadcn-ui/registry-template.git
git remote add rnr-template https://github.com/gabimoncha/rnr-registry-template.git
```

**Subtasks:**
- [ ] Add shadcn-template remote
- [ ] Add rnr-template remote
- [ ] Document sync workflow in README

---

### Task 2.2: Expand Web Components

**Priority:** Medium  
**Effort:** Large

Add more shadcn components to `packages/web-components/registry/default/`:

**Suggested components:**
- [ ] Card
- [ ] Dialog
- [ ] Dropdown Menu
- [ ] Tabs
- [ ] Toast
- [ ] Form components (Label, Checkbox, Radio, Select)

**For each component:**
1. Create component directory in `packages/web-components/registry/default/[name]/`
2. Add component file(s)
3. Update `registry.json` with new item entry
4. Run `pnpm registry:build:web`

---

### Task 2.3: Expand Native Components

**Priority:** Medium  
**Effort:** Large

Add more React Native components to `packages/native-components/registry/default/`:

**Suggested components:**
- [ ] Card
- [ ] Modal
- [ ] Tabs
- [ ] Toast
- [ ] Form components

**For each component:**
1. Create component directory in `packages/native-components/registry/default/[name]/`
2. Add component file(s)
3. Update `rn-registry.json` with new item entry
4. Run `pnpm registry:build:native`

---

## Phase 3: Shared Package Enhancement

### Task 3.1: Expand Theme Tokens

**Priority:** Medium  
**Effort:** Small  
**File:** `packages/shared/src/theme.ts`

Add additional design tokens:

**Subtasks:**
- [ ] Add border radius tokens
- [ ] Add shadow tokens
- [ ] Add animation/transition tokens
- [ ] Add breakpoint tokens (web-specific)

---

### Task 3.2: Add Shared Types

**Priority:** Low  
**Effort:** Small  
**File:** `packages/shared/src/types.ts`

Create shared TypeScript types:

**Subtasks:**
- [ ] Create `types.ts` with common component prop types
- [ ] Export from `index.ts`
- [ ] Update `package.json` exports

---

## Phase 4: Registry Configuration

### Task 4.1: Update Registry Homepages

**Priority:** High  
**Effort:** Small

Update placeholder URLs in registry configs:

**Files:**
- [ ] `registry.json`: Update `homepage` to actual deployment URL
- [ ] `rn-registry.json`: Update `homepage` to actual deployment URL

---

### Task 4.2: Add Registry Metadata

**Priority:** Low  
**Effort:** Small

Enhance registry items with additional metadata:

**For each item in `registry.json` and `rn-registry.json`:**
- [ ] Add `docs` URL if available
- [ ] Add `source` URL pointing to GitHub
- [ ] Verify `categories` are accurate

---

## Phase 5: Cloudflare Workers Deployment

### Task 5.1: Create Web Registry Worker

**Priority:** High  
**Effort:** Medium  
**Directory:** `workers/shadcn-registry/`

**Subtasks:**
- [ ] Create `workers/shadcn-registry/` directory
- [ ] Initialize Wrangler project
- [ ] Create worker script to serve `public/r/` files
- [ ] Add `wrangler.toml` configuration
- [ ] Add `package.json` with deploy script
- [ ] Test locally with `wrangler dev`

---

### Task 5.2: Create RN Registry Worker

**Priority:** High  
**Effort:** Medium  
**Directory:** `workers/rn-registry/`

**Subtasks:**
- [ ] Create `workers/rn-registry/` directory
- [ ] Initialize Wrangler project
- [ ] Create worker script to serve `public/rn/` files
- [ ] Add `wrangler.toml` configuration
- [ ] Add `package.json` with deploy script
- [ ] Test locally with `wrangler dev`

---

### Task 5.3: Update Turborepo Deploy Pipeline

**Priority:** Medium  
**Effort:** Small  
**File:** `turbo.json`

Add worker deployment tasks:

```json
{
  "tasks": {
    "deploy:workers": {
      "dependsOn": ["registry:build"],
      "cache": false
    }
  }
}
```

**Subtasks:**
- [ ] Add `deploy:workers` task to `turbo.json`
- [ ] Add `deploy:workers` script to root `package.json`

---

## Phase 6: Build & Test

### Task 6.1: Verify Full Build Pipeline

**Priority:** High  
**Effort:** Small

Run complete build and verify outputs:

```bash
pnpm install
pnpm build
pnpm registry:build
pnpm lint
pnpm typecheck
```

**Subtasks:**
- [ ] Run `pnpm install` - verify no errors
- [ ] Run `pnpm build` - verify all packages build
- [ ] Run `pnpm registry:build` - verify `public/r/` and `public/rn/` populated
- [ ] Run `pnpm lint` - fix any linting errors
- [ ] Run `pnpm typecheck` - fix any type errors

---

### Task 6.2: Test Registry Output

**Priority:** High  
**Effort:** Small

Verify registry JSON files are valid:

**Subtasks:**
- [ ] Check `public/r/index.json` exists and is valid JSON
- [ ] Check `public/r/button.json` exists and is valid JSON
- [ ] Check `public/rn/index.json` exists and is valid JSON
- [ ] Check `public/rn/button.json` exists and is valid JSON

---

### Task 6.3: Test Storybook

**Priority:** Medium  
**Effort:** Small

Verify Storybook builds and runs:

```bash
cd apps/storybook
pnpm dev
pnpm build
```

**Subtasks:**
- [ ] Run `pnpm dev` in storybook - verify it starts
- [ ] Run `pnpm build` in storybook - verify it builds
- [ ] Verify components render correctly

---

## Task Summary by Priority

### High Priority
1. Task 1.1: Create Root TypeScript Configuration
2. Task 1.3: Resolve Tailwind Version Mismatch
3. Task 4.1: Update Registry Homepages
4. Task 5.1: Create Web Registry Worker
5. Task 5.2: Create RN Registry Worker
6. Task 6.1: Verify Full Build Pipeline
7. Task 6.2: Test Registry Output

### Medium Priority
1. Task 1.2: Standardize TypeScript Versions
2. Task 1.4: Add Root README
3. Task 2.2: Expand Web Components
4. Task 2.3: Expand Native Components
5. Task 3.1: Expand Theme Tokens
6. Task 5.3: Update Turborepo Deploy Pipeline
7. Task 6.3: Test Storybook

### Low Priority
1. Task 2.1: Add Upstream Remotes (Optional)
2. Task 3.2: Add Shared Types
3. Task 4.2: Add Registry Metadata

---

## Estimated Timeline

| Phase | Effort | Duration |
|-------|--------|----------|
| Phase 1: Foundation | Small-Medium | 1-2 days |
| Phase 2: Components | Large | 3-5 days |
| Phase 3: Shared Package | Small | 0.5 days |
| Phase 4: Registry Config | Small | 0.5 days |
| Phase 5: Workers | Medium | 1-2 days |
| Phase 6: Build & Test | Small | 0.5 days |

**Total Estimated:** 6-10 days (depending on component expansion scope)

---

## Quick Start Commands

```bash
# Install dependencies
pnpm install

# Build everything
pnpm build

# Build registries only
pnpm registry:build

# Development
pnpm dev

# Lint & format
pnpm lint
pnpm format

# Type check
pnpm typecheck
```
