import type { Meta, StoryObj } from '@storybook/react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './card';
import { Text } from '../text/text';
import { Button } from '../button/button';

const meta: Meta<typeof Card> = {
  title: 'Native/Card',
  component: Card,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ padding: 16, maxWidth: 350 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card Description</CardDescription>
      </CardHeader>
      <CardContent>
        <Text>Card Content</Text>
      </CardContent>
      <CardFooter>
        <Text>Card Footer</Text>
      </CardFooter>
    </Card>
  ),
};

export const Simple: Story = {
  render: () => (
    <Card className="p-6">
      <Text>Simple card with just content</Text>
    </Card>
  ),
};

export const WithHeaderOnly: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>
    </Card>
  ),
};

export const WithContentOnly: Story = {
  render: () => (
    <Card>
      <CardContent>
        <Text>This card only has content, no header or footer.</Text>
      </CardContent>
    </Card>
  ),
};

export const WithFooterActions: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Create Project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardContent>
        <Text>Project configuration goes here.</Text>
      </CardContent>
      <CardFooter className="gap-4">
        <Button variant="outline">
          <Text>Cancel</Text>
        </Button>
        <Button>
          <Text>Deploy</Text>
        </Button>
      </CardFooter>
    </Card>
  ),
};
