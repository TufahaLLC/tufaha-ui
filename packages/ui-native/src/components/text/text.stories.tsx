import type { Meta, StoryObj } from '@storybook/react';
import { Text } from './text';

const meta: Meta<typeof Text> = {
  title: 'Native/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'h1',
        'h2',
        'h3',
        'h4',
        'p',
        'blockquote',
        'code',
        'lead',
        'large',
        'small',
        'muted',
      ],
    },
    asChild: {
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
type Story = StoryObj<typeof Text>;

export const Default: Story = {
  args: {
    children: 'Default text',
    variant: 'default',
  },
};

export const Heading1: Story = {
  args: {
    children: 'Heading 1',
    variant: 'h1',
  },
};

export const Heading2: Story = {
  args: {
    children: 'Heading 2',
    variant: 'h2',
  },
};

export const Heading3: Story = {
  args: {
    children: 'Heading 3',
    variant: 'h3',
  },
};

export const Heading4: Story = {
  args: {
    children: 'Heading 4',
    variant: 'h4',
  },
};

export const Paragraph: Story = {
  args: {
    children:
      'This is a paragraph of text. It demonstrates the paragraph variant with proper leading and spacing.',
    variant: 'p',
  },
};

export const Blockquote: Story = {
  args: {
    children:
      'This is a blockquote. It can be used for quotes or highlighted text.',
    variant: 'blockquote',
  },
};

export const Code: Story = {
  args: {
    children: 'const hello = "world"',
    variant: 'code',
  },
};

export const Lead: Story = {
  args: {
    children: 'This is lead text, typically used for introductory paragraphs.',
    variant: 'lead',
  },
};

export const Large: Story = {
  args: {
    children: 'Large text',
    variant: 'large',
  },
};

export const Small: Story = {
  args: {
    children: 'Small text',
    variant: 'small',
  },
};

export const Muted: Story = {
  args: {
    children: 'Muted text',
    variant: 'muted',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Text variant="h1">Heading 1</Text>
      <Text variant="h2">Heading 2</Text>
      <Text variant="h3">Heading 3</Text>
      <Text variant="h4">Heading 4</Text>
      <Text variant="p">
        This is a paragraph of text demonstrating the paragraph variant.
      </Text>
      <Text variant="blockquote">This is a blockquote.</Text>
      <Text variant="code">const code = true</Text>
      <Text variant="lead">This is lead text.</Text>
      <Text variant="large">Large text</Text>
      <Text variant="small">Small text</Text>
      <Text variant="muted">Muted text</Text>
    </div>
  ),
};
