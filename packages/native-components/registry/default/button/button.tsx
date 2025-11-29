import { theme } from "@registry/shared/theme";
import { cva, type VariantProps } from "class-variance-authority";
import { type ElementRef, forwardRef, type ReactNode } from "react";
import { Pressable, type PressableProps, Text, type TextStyle, type ViewStyle } from "react-native";

const buttonVariants = cva("", {
  variants: {
    variant: {
      default: "bg-primary",
      destructive: "bg-destructive",
      outline: "border-2 border-primary bg-transparent",
      secondary: "bg-secondary",
      ghost: "bg-transparent",
    },
    size: {
      default: "",
      sm: "",
      lg: "",
      icon: "",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

interface ButtonProps extends PressableProps, VariantProps<typeof buttonVariants> {
  children: ReactNode;
}

const Button = forwardRef<ElementRef<typeof Pressable>, ButtonProps>(
  ({ variant, size, children, style, ...props }, ref) => {
    const baseStyle: ViewStyle = {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
    };

    const variantStyles: Record<string, ViewStyle> = {
      default: { backgroundColor: theme.colors.primary[500] },
      outline: {
        borderWidth: 2,
        borderColor: theme.colors.primary[500],
        backgroundColor: "transparent",
      },
      ghost: { backgroundColor: "transparent" },
    };

    const textStyle: TextStyle = {
      color: variant === "outline" || variant === "ghost" ? theme.colors.primary[500] : "#fff",
      fontSize: 16,
      fontWeight: "600",
    };

    return (
      <Pressable
        ref={ref}
        style={(state) => {
          const computedStyle = typeof style === "function" ? style(state) : style;
          return [baseStyle, variantStyles[variant || "default"], computedStyle];
        }}
        {...props}
      >
        <Text style={textStyle}>{children}</Text>
      </Pressable>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
