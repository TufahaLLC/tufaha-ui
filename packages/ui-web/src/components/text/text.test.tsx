import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Text } from './text';

describe('Text', () => {
  it('renders with default props', () => {
    render(<Text>Hello World</Text>);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('renders as span by default', () => {
    render(<Text data-testid="text">Default</Text>);
    expect(screen.getByTestId('text').tagName).toBe('SPAN');
  });

  it('renders correct element for each variant', () => {
    const { rerender } = render(<Text variant="h1" data-testid="text">H1</Text>);
    expect(screen.getByTestId('text').tagName).toBe('H1');

    rerender(<Text variant="h2" data-testid="text">H2</Text>);
    expect(screen.getByTestId('text').tagName).toBe('H2');

    rerender(<Text variant="h3" data-testid="text">H3</Text>);
    expect(screen.getByTestId('text').tagName).toBe('H3');

    rerender(<Text variant="h4" data-testid="text">H4</Text>);
    expect(screen.getByTestId('text').tagName).toBe('H4');

    rerender(<Text variant="p" data-testid="text">Paragraph</Text>);
    expect(screen.getByTestId('text').tagName).toBe('P');

    rerender(<Text variant="blockquote" data-testid="text">Quote</Text>);
    expect(screen.getByTestId('text').tagName).toBe('BLOCKQUOTE');

    rerender(<Text variant="code" data-testid="text">Code</Text>);
    expect(screen.getByTestId('text').tagName).toBe('CODE');

    rerender(<Text variant="small" data-testid="text">Small</Text>);
    expect(screen.getByTestId('text').tagName).toBe('SMALL');
  });

  it('applies variant classes correctly', () => {
    const { rerender } = render(<Text variant="h1">H1</Text>);
    expect(screen.getByText('H1')).toHaveClass('text-4xl');

    rerender(<Text variant="lead">Lead</Text>);
    expect(screen.getByText('Lead')).toHaveClass('text-xl');

    rerender(<Text variant="muted">Muted</Text>);
    expect(screen.getByText('Muted')).toHaveClass('text-muted-foreground');
  });

  it('allows overriding element with as prop', () => {
    render(<Text as="div" data-testid="text">Custom element</Text>);
    expect(screen.getByTestId('text').tagName).toBe('DIV');
  });

  it('renders as child element when asChild is true', () => {
    render(
      <Text asChild variant="h1">
        <a href="/test">Link</a>
      </Text>
    );
    expect(screen.getByRole('link', { name: 'Link' })).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<Text className="custom-class">Custom</Text>);
    expect(screen.getByText('Custom')).toHaveClass('custom-class');
  });

  it('forwards ref correctly', () => {
    const ref = vi.fn();
    render(<Text ref={ref}>Ref Text</Text>);
    expect(ref).toHaveBeenCalled();
  });
});
