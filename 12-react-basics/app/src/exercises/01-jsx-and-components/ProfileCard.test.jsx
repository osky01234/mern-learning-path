import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProfileCard from './ProfileCard.jsx';

describe('ProfileCard', () => {
  it('is an article with the "card" class', () => {
    const { container } = render(<ProfileCard />);
    expect(container.querySelector('article.card')).toBeInTheDocument();
  });

  it('shows an image with alt text', () => {
    render(<ProfileCard />);
    const img = screen.getByRole('img', { name: 'Portrait of Ada Lovelace' });
    expect(img).toHaveAttribute('src', 'https://api.dicebear.com/9.x/initials/svg?seed=Ada%20Lovelace');
  });

  it('shows the name as a heading', () => {
    render(<ProfileCard />);
    expect(screen.getByRole('heading', { level: 2, name: 'Ada Lovelace' })).toBeInTheDocument();
  });

  it('shows the role', () => {
    render(<ProfileCard />);
    expect(screen.getByText('First computer programmer')).toBeInTheDocument();
  });

  it('calculates how many years ago the first program was written', () => {
    render(<ProfileCard />);
    const years = new Date().getFullYear() - 1843;
    expect(screen.getByText(`She wrote the first program ${years} years ago.`)).toBeInTheDocument();
  });

  it('lists three skills', () => {
    render(<ProfileCard />);
    const items = screen.getAllByRole('listitem').map((li) => li.textContent);
    expect(items).toEqual(['Mathematics', 'Poetry', 'Algorithms']);
  });
});
