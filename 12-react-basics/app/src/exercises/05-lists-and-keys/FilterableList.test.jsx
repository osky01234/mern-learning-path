import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FilterableList from './FilterableList.jsx';

const items = [
  { id: 1, name: 'Apple', category: 'fruit' },
  { id: 2, name: 'Banana', category: 'fruit' },
  { id: 3, name: 'Carrot', category: 'vegetable' },
  { id: 4, name: 'Blueberry', category: 'fruit' },
  { id: 5, name: 'Broccoli', category: 'vegetable' },
];

const visibleNames = () => screen.queryAllByRole('listitem').map((li) => li.textContent);

describe('FilterableList', () => {
  it('shows every item at first', () => {
    render(<FilterableList items={items} />);
    expect(visibleNames()).toEqual(['Apple', 'Banana', 'Carrot', 'Blueberry', 'Broccoli']);
    expect(screen.getByText('Showing 5 of 5')).toBeInTheDocument();
  });

  it('filters by search text, ignoring case', async () => {
    const user = userEvent.setup();
    render(<FilterableList items={items} />);
    await user.type(screen.getByLabelText('Search'), 'b');
    expect(visibleNames()).toEqual(['Banana', 'Blueberry', 'Broccoli']);
    expect(screen.getByText('Showing 3 of 5')).toBeInTheDocument();
    await user.type(screen.getByLabelText('Search'), 'LU');
    expect(visibleNames()).toEqual(['Blueberry']);
  });

  it('has a category select with All plus each unique category', () => {
    render(<FilterableList items={items} />);
    const select = screen.getByLabelText('Category');
    const options = within(select).getAllByRole('option').map((o) => o.textContent);
    expect(options).toEqual(['All', 'fruit', 'vegetable']);
    expect(select).toHaveValue('all');
  });

  it('filters by category', async () => {
    const user = userEvent.setup();
    render(<FilterableList items={items} />);
    await user.selectOptions(screen.getByLabelText('Category'), 'vegetable');
    expect(visibleNames()).toEqual(['Carrot', 'Broccoli']);
  });

  it('combines search and category', async () => {
    const user = userEvent.setup();
    render(<FilterableList items={items} />);
    await user.selectOptions(screen.getByLabelText('Category'), 'fruit');
    await user.type(screen.getByLabelText('Search'), 'b');
    expect(visibleNames()).toEqual(['Banana', 'Blueberry']);
    expect(screen.getByText('Showing 2 of 5')).toBeInTheDocument();
  });

  it('shows "No matches" when nothing matches', async () => {
    const user = userEvent.setup();
    render(<FilterableList items={items} />);
    await user.type(screen.getByLabelText('Search'), 'pizza');
    expect(screen.getByText('No matches')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
