# Task: Setup Shadcn UI Registry

## Status
- [x] Create Web Components Package <!-- id: 0 -->
- [x] Install Dependencies & Configure Package <!-- id: 1 -->
- [x] Create Sample Button Component <!-- id: 2 -->
- [x] Create Input Component <!-- id: 3 -->
- [x] Create Registry Configuration (`registry.json`) <!-- id: 4 -->
- [x] Build Shadcn Registry <!-- id: 5 -->

## Details

### 3.1 Create Web Components Package
```bash
mkdir -p packages/web-components/registry/default
cd packages/web-components
pnpm init
```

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
  }
}
```

### 3.3 Create Sample Button Component
Create `packages/web-components/registry/default/button/button.tsx`:
```tsx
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
```

### 3.4 Create Input Component
Create `packages/web-components/registry/default/input/input.tsx`:
```tsx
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
```

### 4.1 Create Registry Configuration
Create `registry.json` at root:
```json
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
```

### 4.2 Build Shadcn Registry
```bash
pnpm registry:build:web
```
