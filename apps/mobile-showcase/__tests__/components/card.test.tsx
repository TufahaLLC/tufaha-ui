import React from 'react';
import { render, screen } from '@testing-library/react-native';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@tufaha/ui-native';

describe('Card', () => {
  it('renders Card', () => {
    render(<Card testID="card" />);
    expect(screen.getByTestId('card')).toBeTruthy();
  });
});

describe('CardHeader', () => {
  it('renders CardHeader', () => {
    render(<CardHeader testID="header" />);
    expect(screen.getByTestId('header')).toBeTruthy();
  });
});

describe('CardTitle', () => {
  it('renders CardTitle with text', () => {
    render(<CardTitle>Title</CardTitle>);
    expect(screen.getByText('Title')).toBeTruthy();
  });

  it('has heading role', () => {
    render(<CardTitle>Title</CardTitle>);
    expect(screen.getByRole('heading')).toBeTruthy();
  });
});

describe('CardDescription', () => {
  it('renders CardDescription with text', () => {
    render(<CardDescription>Description</CardDescription>);
    expect(screen.getByText('Description')).toBeTruthy();
  });
});

describe('CardContent', () => {
  it('renders CardContent', () => {
    render(<CardContent testID="content" />);
    expect(screen.getByTestId('content')).toBeTruthy();
  });
});

describe('CardFooter', () => {
  it('renders CardFooter', () => {
    render(<CardFooter testID="footer" />);
    expect(screen.getByTestId('footer')).toBeTruthy();
  });
});

describe('Card composition', () => {
  it('renders a complete card with all subcomponents', () => {
    render(
      <Card testID="card">
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>Card Content</CardDescription>
        </CardContent>
        <CardFooter>
          <CardDescription>Card Footer</CardDescription>
        </CardFooter>
      </Card>
    );

    expect(screen.getByTestId('card')).toBeTruthy();
    expect(screen.getByText('Card Title')).toBeTruthy();
    expect(screen.getByText('Card Description')).toBeTruthy();
    expect(screen.getByText('Card Content')).toBeTruthy();
    expect(screen.getByText('Card Footer')).toBeTruthy();
  });
});
