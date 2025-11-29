# Task: Initialize Monorepo

## Status
- [x] Create root structure <!-- id: 0 -->
- [x] Install TurboRepo <!-- id: 1 -->
- [x] Configure Workspace (`pnpm-workspace.yaml`) <!-- id: 2 -->
- [x] Configure TurboRepo (`turbo.json`) <!-- id: 3 -->
- [x] Root Package Configuration (`package.json`) <!-- id: 4 -->
- [x] Setup Coding Standards (Biome & Ultracite) <!-- id: 5 -->
    - [x] Install Dependencies <!-- id: 6 -->
    - [x] Configure Biome (`biome.json`) <!-- id: 7 -->
    - [x] VS Code Integration (`.vscode/extensions.json`, `.vscode/settings.json`) <!-- id: 8 -->

## Details

### 1.1 Create Root Structure
```bash
pnpm init
```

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
Create `turbo.json`:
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
Update `package.json`:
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

### 1.6 Setup Coding Standards
#### Install Dependencies
```bash
pnpm add -D -w @biomejs/biome ultracite
```

#### Configure Biome
Create `biome.json`:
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

#### VS Code Integration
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
