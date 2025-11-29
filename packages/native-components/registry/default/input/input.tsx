import { theme } from "@registry/shared/theme";
import { type ElementRef, forwardRef } from "react";
import { TextInput, type TextInputProps, type ViewStyle } from "react-native";

interface InputProps extends TextInputProps {}

const Input = forwardRef<ElementRef<typeof TextInput>, InputProps>(({ style, ...props }, ref) => {
  const baseStyle: ViewStyle = {
    height: 40,
    borderWidth: 1,
    borderColor: theme.colors.neutral[500],
    borderRadius: 8,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: "#fff",
  };

  return (
    <TextInput
      placeholderTextColor={theme.colors.neutral[500]}
      ref={ref}
      style={[baseStyle, style]}
      {...props}
    />
  );
});

Input.displayName = "Input";

export { Input };
