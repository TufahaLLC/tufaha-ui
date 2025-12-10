import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { Input } from '@tufaha/ui-native';

describe('Input', () => {
  it('renders with placeholder', () => {
    render(<Input placeholder="Enter text" testID="input" />);
    expect(screen.getByTestId('input')).toBeTruthy();
  });

  it('handles text changes', () => {
    const handleChange = jest.fn();
    render(<Input onChangeText={handleChange} testID="input" />);

    fireEvent.changeText(screen.getByTestId('input'), 'test');
    expect(handleChange).toHaveBeenCalledWith('test');
  });

  it('handles focus and blur events', () => {
    const handleFocus = jest.fn();
    const handleBlur = jest.fn();
    render(<Input onFocus={handleFocus} onBlur={handleBlur} testID="input" />);

    const input = screen.getByTestId('input');
    fireEvent(input, 'focus');
    expect(handleFocus).toHaveBeenCalledTimes(1);

    fireEvent(input, 'blur');
    expect(handleBlur).toHaveBeenCalledTimes(1);
  });

  it('supports editable prop', () => {
    render(<Input editable={false} testID="input" />);
    expect(screen.getByTestId('input')).toBeTruthy();
  });
});
