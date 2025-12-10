import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './card';

describe('Card', () => {
  it('renders Card with children', () => {
    render(<Card data-testid="card">Card content</Card>);
    expect(screen.getByTestId('card')).toBeInTheDocument();
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('applies custom className to Card', () => {
    render(<Card className="custom-class" data-testid="card" />);
    expect(screen.getByTestId('card')).toHaveClass('custom-class');
  });

  it('forwards ref to Card', () => {
    const ref = vi.fn();
    render(<Card ref={ref} />);
    expect(ref).toHaveBeenCalled();
  });
});

describe('CardHeader', () => {
  it('renders CardHeader with children', () => {
    render(<CardHeader data-testid="header">Header content</CardHeader>);
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByText('Header content')).toBeInTheDocument();
  });

  it('applies custom className to CardHeader', () => {
    render(<CardHeader className="custom-class" data-testid="header" />);
    expect(screen.getByTestId('header')).toHaveClass('custom-class');
  });
});

describe('CardTitle', () => {
  it('renders CardTitle with text', () => {
    render(<CardTitle>Title</CardTitle>);
    expect(screen.getByText('Title')).toBeInTheDocument();
  });

  it('renders as h3 element', () => {
    render(<CardTitle>Title</CardTitle>);
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
  });

  it('applies custom className to CardTitle', () => {
    render(<CardTitle className="custom-class">Title</CardTitle>);
    expect(screen.getByText('Title')).toHaveClass('custom-class');
  });
});

describe('CardDescription', () => {
  it('renders CardDescription with text', () => {
    render(<CardDescription>Description</CardDescription>);
    expect(screen.getByText('Description')).toBeInTheDocument();
  });

  it('applies custom className to CardDescription', () => {
    render(<CardDescription className="custom-class">Description</CardDescription>);
    expect(screen.getByText('Description')).toHaveClass('custom-class');
  });
});

describe('CardContent', () => {
  it('renders CardContent with children', () => {
    render(<CardContent data-testid="content">Content</CardContent>);
    expect(screen.getByTestId('content')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('applies custom className to CardContent', () => {
    render(<CardContent className="custom-class" data-testid="content" />);
    expect(screen.getByTestId('content')).toHaveClass('custom-class');
  });
});

describe('CardFooter', () => {
  it('renders CardFooter with children', () => {
    render(<CardFooter data-testid="footer">Footer</CardFooter>);
    expect(screen.getByTestId('footer')).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });

  it('applies custom className to CardFooter', () => {
    render(<CardFooter className="custom-class" data-testid="footer" />);
    expect(screen.getByTestId('footer')).toHaveClass('custom-class');
  });
});

describe('Card composition', () => {
  it('renders a complete card with all subcomponents', () => {
    render(
      <Card data-testid="card">
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
        </CardHeader>
        <CardContent>Card Content</CardContent>
        <CardFooter>Card Footer</CardFooter>
      </Card>
    );

    expect(screen.getByTestId('card')).toBeInTheDocument();
    expect(screen.getByText('Card Title')).toBeInTheDocument();
    expect(screen.getByText('Card Description')).toBeInTheDocument();
    expect(screen.getByText('Card Content')).toBeInTheDocument();
    expect(screen.getByText('Card Footer')).toBeInTheDocument();
  });
});
