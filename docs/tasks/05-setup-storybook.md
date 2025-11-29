# Task: Setup Storybook

## Status
- [x] Initialize Storybook <!-- id: 0 -->
- [x] Install Additional Dependencies <!-- id: 1 -->
- [x] Configure Storybook for RN Web <!-- id: 2 -->
- [x] Create Component Stories <!-- id: 3 -->
- [x] Update Storybook Package Configuration <!-- id: 4 -->

## Details

### 7.1 Initialize Storybook
```bash
mkdir -p apps/storybook
cd apps/storybook
pnpm init
npx storybook@latest init --type react
```

### 7.2 Install Additional Dependencies
```bash
# For React Native Web support
pnpm add react-native-web @storybook/addon-react-native-web
pnpm add -D babel-plugin-react-native-web

# Workspace packages
pnpm add @registry/web-components --workspace
pnpm add @registry/native-components --workspace
pnpm add @registry/shared --workspace
```

### 7.3 Configure Storybook for RN Web
Update `apps/storybook/.storybook/main.ts`:
```typescript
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
```

Update `apps/storybook/.storybook/preview.ts`:
```typescript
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
```

### 7.4 Create Component Stories
Create `packages/web-components/registry/default/button/button.stories.tsx`:
```tsx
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
```

Create `packages/native-components/registry/default/button/button.stories.tsx`:
```tsx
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
```

### 7.5 Update Storybook Package Configuration
Update `apps/storybook/package.json`:
```json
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
```
