import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ShoppingCart, { ProductList, Cart } from './ShoppingCart.jsx';

const products = [
  { id: 1, name: 'Apple', price: 0.5 },
  { id: 2, name: 'Bread', price: 3.25 },
  { id: 3, name: 'Milk', price: 2.99 },
];

const cart = () => within(screen.getByRole('region', { name: 'Cart' }));

describe('ProductList', () => {
  it('shows each product with its price and an Add button', () => {
    render(<ProductList products={products} onAdd={() => {}} />);
    const list = within(screen.getByRole('region', { name: 'Products' }));
    expect(list.getByText('$0.50')).toBeInTheDocument();
    expect(list.getByText('$3.25')).toBeInTheDocument();
    expect(list.getByRole('button', { name: 'Add Milk' })).toBeInTheDocument();
  });

  it('calls onAdd with the product', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<ProductList products={products} onAdd={onAdd} />);
    await user.click(screen.getByRole('button', { name: 'Add Bread' }));
    expect(onAdd).toHaveBeenCalledWith(products[1]);
  });
});

describe('Cart', () => {
  it('says when it is empty', () => {
    render(<Cart items={[]} onRemove={() => {}} onClear={() => {}} />);
    expect(cart().getByRole('heading', { name: 'Cart (0)' })).toBeInTheDocument();
    expect(cart().getByText('Your cart is empty')).toBeInTheDocument();
    expect(cart().queryByRole('button', { name: 'Clear cart' })).not.toBeInTheDocument();
  });

  it('lists items with quantities and a total', () => {
    const items = [
      { id: 1, name: 'Apple', price: 0.5, quantity: 3 },
      { id: 2, name: 'Bread', price: 3.25, quantity: 1 },
    ];
    render(<Cart items={items} onRemove={() => {}} onClear={() => {}} />);
    expect(cart().getByRole('heading', { name: 'Cart (4)' })).toBeInTheDocument();
    expect(cart().getByText('Apple × 3')).toBeInTheDocument();
    expect(cart().getByText('Bread × 1')).toBeInTheDocument();
    expect(cart().getByText('Total: $4.75')).toBeInTheDocument();
  });

  it('calls onRemove with the id, and onClear', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    const onClear = vi.fn();
    render(<Cart items={[{ id: 2, name: 'Bread', price: 3.25, quantity: 1 }]} onRemove={onRemove} onClear={onClear} />);
    await user.click(screen.getByRole('button', { name: 'Remove Bread' }));
    expect(onRemove).toHaveBeenCalledWith(2);
    await user.click(screen.getByRole('button', { name: 'Clear cart' }));
    expect(onClear).toHaveBeenCalled();
  });
});

describe('ShoppingCart (everything together)', () => {
  it('starts with an empty cart', () => {
    render(<ShoppingCart products={products} />);
    expect(cart().getByText('Your cart is empty')).toBeInTheDocument();
  });

  it('adds products to the cart', async () => {
    const user = userEvent.setup();
    render(<ShoppingCart products={products} />);
    await user.click(screen.getByRole('button', { name: 'Add Apple' }));
    await user.click(screen.getByRole('button', { name: 'Add Milk' }));
    expect(cart().getByText('Apple × 1')).toBeInTheDocument();
    expect(cart().getByText('Milk × 1')).toBeInTheDocument();
    expect(cart().getByText('Total: $3.49')).toBeInTheDocument();
  });

  it('increases the quantity instead of adding duplicates', async () => {
    const user = userEvent.setup();
    render(<ShoppingCart products={products} />);
    await user.click(screen.getByRole('button', { name: 'Add Apple' }));
    await user.click(screen.getByRole('button', { name: 'Add Apple' }));
    await user.click(screen.getByRole('button', { name: 'Add Apple' }));
    expect(cart().getByText('Apple × 3')).toBeInTheDocument();
    expect(cart().getAllByRole('listitem')).toHaveLength(1);
    expect(cart().getByRole('heading', { name: 'Cart (3)' })).toBeInTheDocument();
  });

  it('removes an item', async () => {
    const user = userEvent.setup();
    render(<ShoppingCart products={products} />);
    await user.click(screen.getByRole('button', { name: 'Add Apple' }));
    await user.click(screen.getByRole('button', { name: 'Add Bread' }));
    await user.click(screen.getByRole('button', { name: 'Remove Apple' }));
    expect(cart().queryByText(/Apple ×/)).not.toBeInTheDocument();
    expect(cart().getByText('Bread × 1')).toBeInTheDocument();
  });

  it('clears the cart', async () => {
    const user = userEvent.setup();
    render(<ShoppingCart products={products} />);
    await user.click(screen.getByRole('button', { name: 'Add Apple' }));
    await user.click(screen.getByRole('button', { name: 'Clear cart' }));
    expect(cart().getByText('Your cart is empty')).toBeInTheDocument();
  });
});
