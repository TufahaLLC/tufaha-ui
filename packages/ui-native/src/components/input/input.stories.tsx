import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './input';

const meta: Meta<typeof Input> = {
  title: 'Native/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    editable: {
      control: 'boolean',
    },
    placeholder: {
      control: 'text',
    },
    secureTextEntry: {
      control: 'boolean',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: 16, width: 300 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithValue: Story = {
  args: {
    value: 'Hello World',
  },
};

export const Password: Story = {
  args: {
    secureTextEntry: true,
    placeholder: 'Enter password...',
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled input',
    editable: false,
  },
};

export const Email: Story = {
  args: {
    placeholder: 'Enter email...',
    keyboardType: 'email-address',
    autoCapitalize: 'none',
  },
};

export const Number: Story = {
  args: {
    placeholder: 'Enter number...',
    keyboardType: 'numeric',
  },
};

export const Multiline: Story = {
  args: {
    placeholder: 'Enter multiple lines...',
    multiline: true,
    numberOfLines: 4,
  },
};
