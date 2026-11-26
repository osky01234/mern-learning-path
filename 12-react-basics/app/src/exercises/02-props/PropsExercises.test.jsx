import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Greeting, ProductCard, Card } from './PropsExercises.jsx';

describe('Greeting', () => {
  it('greets by name', () => {
    render(<Greeting name="Sam" />);
    expect(screen.getByText('Hello, Sam!')).toBeInTheDocument();
  });
  it('greets "friend" by default', () => {
    render(<Greeting />);
    expect(screen.getByText('Hello, friend!')).toBeInTheDocument();
  });
});

describe('ProductCard', () => {
  it('shows the name in an h3 and the formatted price', () => {
    render(<ProductCard name="Keyboard" price={89.5} />);
    expect(screen.getByRole('heading', { level: 3, name: 'Keyboard' })).toBeInTheDocument();
    expect(screen.getByText('$89.50')).toBeInTheDocument();
  });
  it('uses an article with the card class', () => {
    const { container } = render(<ProductCard name="Cable" price={9} />);
    expect(container.querySelector('article.card')).toBeInTheDocument();
  });
  it('shows a SALE badge when on sale', () => {
    const { container } = render(<ProductCard name="Keyboard" price={89.5} onSale />);
    expect(screen.getByText('SALE')).toHaveClass('badge');
    expect(container.querySelector('span.badge')).toBeInTheDocument();
  });
  it('hides the badge when not on sale', () => {
    render(<ProductCard name="Cable" price={9} onSale={false} />);
    expect(screen.queryByText('SALE')).not.toBeInTheDocument();
  });
});

describe('Card', () => {
  it('shows the title and renders its children', () => {
    const { container } = render(
      <Card title="Tips">
        <p>Drink water</p>
        <button>OK</button>
      </Card>,
    );
    expect(container.querySelector('section.card')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Tips' })).toBeInTheDocument();
    expect(screen.getByText('Drink water')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'OK' })).toBeInTheDocument();
  });
});
