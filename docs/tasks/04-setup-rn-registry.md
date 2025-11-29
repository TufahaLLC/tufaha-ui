# Task: Setup React Native Registry

## Status
- [ ] Create Native Components Package <!-- id: 0 -->
- [ ] Install Dependencies & Configure Package <!-- id: 1 -->
- [ ] Create Sample Button Component <!-- id: 2 -->
- [ ] Create Input Component <!-- id: 3 -->
- [ ] Create RN Registry Configuration (`rn-registry.json`) <!-- id: 4 -->
- [ ] Build React Native Registry <!-- id: 5 -->

## Details

### 5.1 Create Native Components Package
```bash
mkdir -p packages/native-components/registry/default
cd packages/native-components
pnpm init
```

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
}
```

### 5.3 Create Sample Button Component
Create `packages/native-components/registry/default/button/button.tsx`:
```tsx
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
```

### 5.4 Create Input Component
Create `packages/native-components/registry/default/input/input.tsx`:
```tsx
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
```

### 6.1 Create RN Registry Configuration
Create `rn-registry.json` at root:
```json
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
```

### 6.2 Build React Native Registry
```bash
pnpm registry:build:native
```
