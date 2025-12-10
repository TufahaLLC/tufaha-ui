/**
 * Input Component (Native)
 *
 * A React Native TextInput component with consistent styling using NativeWind.
 */

import * as React from 'react';
import { TextInput, type TextInputProps } from 'react-native';
import { cn } from '@tufaha/utils';

type InputProps = TextInputProps & {
  className?: string;
};

const Input = React.forwardRef<TextInput, InputProps>(
  ({ className, placeholderTextColor, ...props }, ref) => {
    return (
      <TextInput
        ref={ref}
        className={cn(
          'h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground placeholder:text-muted-foreground disabled:opacity-50',
          className
        )}
        placeholderTextColor={placeholderTextColor ?? 'hsl(0 0% 45.1%)'}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
export type { InputProps };
