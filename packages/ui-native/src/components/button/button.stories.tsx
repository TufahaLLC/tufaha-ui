import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { Text } from '../text/text';

const meta: Meta<typeof Button> = {
  title: 'Native/Button',
  component: Button,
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
    disabled: {
      control: 'boolean',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: 16 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  render: (args) => (
    <Button {...args}>
      <Text>Button</Text>
    </Button>
  ),
  args: {
    variant: 'default',
    size: 'default',
  },
};

export const Destructive: Story = {
  render: (args) => (
    <Button {...args}>
      <Text>Destructive</Text>
    </Button>
  ),
  args: {
    variant: 'destructive',
  },
};

export const Outline: Story = {
  render: (args) => (
    <Button {...args}>
      <Text>Outline</Text>
    </Button>
  ),
  args: {
    variant: 'outline',
  },
};

export const Secondary: Story = {
  render: (args) => (
    <Button {...args}>
      <Text>Secondary</Text>
    </Button>
  ),
  args: {
    variant: 'secondary',
  },
};

export const Ghost: Story = {
  render: (args) => (
    <Button {...args}>
      <Text>Ghost</Text>
    </Button>
  ),
  args: {
    variant: 'ghost',
  },
};

export const Link: Story = {
  render: (args) => (
    <Button {...args}>
      <Text>Link</Text>
    </Button>
  ),
  args: {
    variant: 'link',
  },
};

export const Small: Story = {
  render: (args) => (
    <Button {...args}>
      <Text>Small</Text>
    </Button>
  ),
  args: {
    size: 'sm',
  },
};

export const Large: Story = {
  render: (args) => (
    <Button {...args}>
      <Text>Large</Text>
    </Button>
  ),
  args: {
    size: 'lg',
  },
};

export const Disabled: Story = {
  render: (args) => (
    <Button {...args}>
      <Text>Disabled</Text>
    </Button>
  ),
  args: {
    disabled: true,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
      <Button variant="default">
        <Text>Default</Text>
      </Button>
      <Button variant="destructive">
        <Text>Destructive</Text>
      </Button>
      <Button variant="outline">
        <Text>Outline</Text>
      </Button>
      <Button variant="secondary">
        <Text>Secondary</Text>
      </Button>
      <Button variant="ghost">
        <Text>Ghost</Text>
      </Button>
      <Button variant="link">
        <Text>Link</Text>
      </Button>
    </div>
  ),
};
