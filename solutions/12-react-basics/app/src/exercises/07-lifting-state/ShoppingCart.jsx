import { useState } from 'react';

const money = (amount) => `$${amount.toFixed(2)}`;

export function ProductList({ products, onAdd }) {
  return (
    <section aria-label="Products" className="card">
      <h3>Products</h3>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} <span>{money(product.price)}</span>{' '}
            <button onClick={() => onAdd(product)}>Add {product.name}</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Cart({ items, onRemove, onClear }) {
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section aria-label="Cart" className="card">
      <h3>Cart ({count})</h3>
      {items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.name} × {item.quantity}
                </span>{' '}
                <button onClick={() => onRemove(item.id)}>Remove {item.name}</button>
              </li>
            ))}
          </ul>
          <p>Total: {money(total)}</p>
          <button onClick={onClear}>Clear cart</button>
        </>
      )}
    </section>
  );
}

export default function ShoppingCart({ products }) {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <div>
      <ProductList products={products} onAdd={addToCart} />
      <Cart items={cart} onRemove={removeFromCart} onClear={clearCart} />
    </div>
  );
}
