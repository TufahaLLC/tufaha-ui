import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { Button } from '@tufaha/ui-native';
import { Text } from '@tufaha/ui-native';

describe('Button', () => {
  it('renders with children', () => {
    render(
      <Button testID="button">
        <Text>Click me</Text>
      </Button>
    );
    expect(screen.getByTestId('button')).toBeTruthy();
  });

  it('handles press events', () => {
    const handlePress = jest.fn();
    render(
      <Button testID="button" onPress={handlePress}>
        <Text>Press me</Text>
      </Button>
    );
    fireEvent.press(screen.getByTestId('button'));
    expect(handlePress).toHaveBeenCalledTimes(1);
  });

  it('does not fire press when disabled', () => {
    const handlePress = jest.fn();
    render(
      <Button testID="button" disabled onPress={handlePress}>
        <Text>Disabled</Text>
      </Button>
    );
    fireEvent.press(screen.getByTestId('button'));
    expect(handlePress).not.toHaveBeenCalled();
  });

  it('has correct accessibility role', () => {
    render(
      <Button testID="button">
        <Text>Accessible</Text>
      </Button>
    );
    expect(screen.getByRole('button')).toBeTruthy();
  });
});
