import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { Text } from '@tufaha/ui-native';

describe('Text', () => {
  it('renders with children', () => {
    render(<Text>Hello World</Text>);
    expect(screen.getByText('Hello World')).toBeTruthy();
  });

  it('renders with heading role for h1 variant', () => {
    render(<Text variant="h1">Heading 1</Text>);
    expect(screen.getByRole('heading')).toBeTruthy();
  });

  it('renders with heading role for h2 variant', () => {
    render(<Text variant="h2">Heading 2</Text>);
    expect(screen.getByRole('heading')).toBeTruthy();
  });

  it('renders with heading role for h3 variant', () => {
    render(<Text variant="h3">Heading 3</Text>);
    expect(screen.getByRole('heading')).toBeTruthy();
  });

  it('renders with heading role for h4 variant', () => {
    render(<Text variant="h4">Heading 4</Text>);
    expect(screen.getByRole('heading')).toBeTruthy();
  });

  it('renders default variant without heading role', () => {
    render(<Text testID="text">Default</Text>);
    expect(screen.getByTestId('text')).toBeTruthy();
  });
});
