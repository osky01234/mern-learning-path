// See README.md in this folder for the requirements.
import { useState } from 'react';

export function ProductList({ products, onAdd }) {
  // TODO
  return <section aria-label="Products">TODO: ProductList</section>;
}

export function Cart({ items, onRemove, onClear }) {
  // TODO
  return <section aria-label="Cart">TODO: Cart</section>;
}

export default function ShoppingCart({ products }) {
  // TODO: the cart state lives here
  // TODO: addToCart(product), removeFromCart(id), clearCart()

  return (
    <div>
      <ProductList products={products} />
      <Cart items={[]} />
    </div>
  );
}
