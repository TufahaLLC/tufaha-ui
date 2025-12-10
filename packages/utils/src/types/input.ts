/**
 * Input Types
 *
 * Shared type definitions for Input components across web and native.
 */

/**
 * Input type options (HTML input types)
 */
export type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'search';

/**
 * Base input props shared between web and native
 */
export interface BaseInputProps {
  /** Placeholder text */
  placeholder?: string;
  /** Current value */
  value?: string;
  /** Default value (uncontrolled) */
  defaultValue?: string;
  /** Whether the input is disabled */
  disabled?: boolean;
  /** Whether the input is read-only */
  readOnly?: boolean;
  /** Whether the input is required */
  required?: boolean;
  /** Additional CSS/style class names */
  className?: string;
  /** Maximum length of input */
  maxLength?: number;
}

/**
 * Web-specific input props
 * Extends HTML input attributes
 */
export interface WebInputProps
  extends BaseInputProps,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, keyof BaseInputProps> {
  /** Input type */
  type?: InputType;
}

/**
 * Native-specific input props
 * Uses React Native's TextInput props
 */
export interface NativeInputProps extends BaseInputProps {
  /** Change handler for React Native */
  onChangeText?: (text: string) => void;
  /** Submit handler for React Native */
  onSubmitEditing?: () => void;
  /** Keyboard type */
  keyboardType?:
    | 'default'
    | 'email-address'
    | 'numeric'
    | 'phone-pad'
    | 'url';
  /** Whether to auto-capitalize */
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  /** Whether to enable auto-correct */
  autoCorrect?: boolean;
  /** Whether to secure text entry (password) */
  secureTextEntry?: boolean;
  /** Accessibility label */
  accessibilityLabel?: string;
  /** Test ID for testing */
  testID?: string;
}
