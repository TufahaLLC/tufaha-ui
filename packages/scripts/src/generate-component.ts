#!/usr/bin/env node
/**
 * Component Generator Script
 *
 * Generates platform-specific component files for both web and native packages.
 *
 * Usage:
 *   pnpm generate-component Button
 *   pnpm generate-component --name=Button --variant=default
 */

import * as fs from 'node:fs';
import * as path from 'node:path';

interface ComponentConfig {
  name: string;
  kebabName: string;
  hasVariants: boolean;
}

function toKebabCase(str: string): string {
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
}

function toPascalCase(str: string): string {
  return str
    .split(/[-_\s]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}

function generateWebComponent(config: ComponentConfig): string {
  const { name } = config;

  return `/**
 * ${name} Component (Web)
 *
 * A web-specific ${name.toLowerCase()} component.
 */

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@tufaha/utils';

const ${name.toLowerCase()}Variants = cva(
  // Base styles
  '',
  {
    variants: {
      variant: {
        default: '',
      },
      size: {
        default: '',
        sm: '',
        lg: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

type ${name}Props = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof ${name.toLowerCase()}Variants>;

const ${name} = React.forwardRef<HTMLDivElement, ${name}Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(${name.toLowerCase()}Variants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
${name}.displayName = '${name}';

export { ${name}, ${name.toLowerCase()}Variants };
export type { ${name}Props };
`;
}

function generateNativeComponent(config: ComponentConfig): string {
  const { name } = config;

  return `/**
 * ${name} Component (Native)
 *
 * A React Native ${name.toLowerCase()} component using NativeWind.
 */

import * as React from 'react';
import { View, type ViewProps } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@tufaha/utils';

const ${name.toLowerCase()}Variants = cva(
  // Base styles
  '',
  {
    variants: {
      variant: {
        default: '',
      },
      size: {
        default: '',
        sm: '',
        lg: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

type ${name}Props = ViewProps &
  VariantProps<typeof ${name.toLowerCase()}Variants> & {
    className?: string;
  };

const ${name} = React.forwardRef<View, ${name}Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <View
        ref={ref}
        className={cn(${name.toLowerCase()}Variants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
${name}.displayName = '${name}';

export { ${name}, ${name.toLowerCase()}Variants };
export type { ${name}Props };
`;
}

function generateWebStory(config: ComponentConfig): string {
  const { name, kebabName } = config;

  return `import type { Meta, StoryObj } from '@storybook/react';
import { ${name} } from './${kebabName}';

const meta: Meta<typeof ${name}> = {
  title: 'Components/${name}',
  component: ${name},
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ${name}>;

export const Default: Story = {
  args: {
    children: '${name} content',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small ${name}',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large ${name}',
  },
};
`;
}

function generateNativeStory(config: ComponentConfig): string {
  const { name, kebabName } = config;

  return `import type { Meta, StoryObj } from '@storybook/react';
import { ${name} } from './${kebabName}';
import { Text } from '../text';

const meta: Meta<typeof ${name}> = {
  title: 'Native/${name}',
  component: ${name},
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ${name}>;

export const Default: Story = {
  render: (args) => (
    <${name} {...args}>
      <Text>${name} content</Text>
    </${name}>
  ),
};

export const Small: Story = {
  render: (args) => (
    <${name} {...args} size="sm">
      <Text>Small ${name}</Text>
    </${name}>
  ),
};

export const Large: Story = {
  render: (args) => (
    <${name} {...args} size="lg">
      <Text>Large ${name}</Text>
    </${name}>
  ),
};
`;
}

function generateTypes(config: ComponentConfig): string {
  const { name } = config;

  return `/**
 * ${name} Types
 *
 * Shared type definitions for ${name} components across web and native.
 */

import type { ReactNode } from 'react';

/**
 * ${name} variant options
 */
export type ${name}Variant = 'default';

/**
 * ${name} size options
 */
export type ${name}Size = 'default' | 'sm' | 'lg';

/**
 * Base ${name.toLowerCase()} props shared between web and native
 */
export interface Base${name}Props {
  /** Visual variant of the ${name.toLowerCase()} */
  variant?: ${name}Variant;
  /** Size of the ${name.toLowerCase()} */
  size?: ${name}Size;
  /** ${name} content */
  children?: ReactNode;
  /** Additional CSS/style class names */
  className?: string;
}

/**
 * Web-specific ${name.toLowerCase()} props
 */
export interface Web${name}Props
  extends Base${name}Props,
    Omit<React.HTMLAttributes<HTMLDivElement>, keyof Base${name}Props> {}

/**
 * Native-specific ${name.toLowerCase()} props
 */
export interface Native${name}Props extends Base${name}Props {
  /** Test ID for testing */
  testID?: string;
}
`;
}

async function generateComponent(componentName: string): Promise<void> {
  const name = toPascalCase(componentName);
  const kebabName = toKebabCase(componentName);

  const config: ComponentConfig = {
    name,
    kebabName,
    hasVariants: true,
  };

  // Get the monorepo root (assuming script is run from packages/scripts)
  const scriptDir = path.dirname(new URL(import.meta.url).pathname);
  const packagesDir = path.resolve(scriptDir, '../..');

  // Paths
  const webComponentDir = path.join(packagesDir, 'ui-web/src/components/ui');
  const nativeComponentDir = path.join(packagesDir, 'ui-native/src/components/ui');
  const typesDir = path.join(packagesDir, 'utils/src/types');

  // Ensure directories exist
  fs.mkdirSync(webComponentDir, { recursive: true });
  fs.mkdirSync(nativeComponentDir, { recursive: true });
  fs.mkdirSync(typesDir, { recursive: true });

  // Generate files
  const files = [
    {
      path: path.join(webComponentDir, `${kebabName}.tsx`),
      content: generateWebComponent(config),
    },
    {
      path: path.join(webComponentDir, `${kebabName}.stories.tsx`),
      content: generateWebStory(config),
    },
    {
      path: path.join(nativeComponentDir, `${kebabName}.tsx`),
      content: generateNativeComponent(config),
    },
    {
      path: path.join(nativeComponentDir, `${kebabName}.stories.tsx`),
      content: generateNativeStory(config),
    },
    {
      path: path.join(typesDir, `${kebabName}.ts`),
      content: generateTypes(config),
    },
  ];

  console.log(`\\n🚀 Generating ${name} component...\\n`);

  for (const file of files) {
    if (fs.existsSync(file.path)) {
      console.log(`⚠️  Skipping (exists): ${path.relative(packagesDir, file.path)}`);
    } else {
      fs.writeFileSync(file.path, file.content);
      console.log(`✅ Created: ${path.relative(packagesDir, file.path)}`);
    }
  }

  console.log(`\\n📝 Don't forget to:`);
  console.log(`   1. Export the component from packages/ui-web/src/index.ts`);
  console.log(`   2. Export the component from packages/ui-native/src/index.ts`);
  console.log(`   3. Export the types from packages/utils/src/types/index.ts`);
  console.log(`\\n`);
}

// Parse CLI arguments
const args = process.argv.slice(2);
let componentName = args[0];

if (!componentName) {
  console.error('Usage: generate-component <ComponentName>');
  console.error('Example: generate-component Accordion');
  process.exit(1);
}

// Handle --name=ComponentName format
if (componentName.startsWith('--name=')) {
  componentName = componentName.replace('--name=', '');
}

generateComponent(componentName).catch((error) => {
  console.error('Error generating component:', error);
  process.exit(1);
});
