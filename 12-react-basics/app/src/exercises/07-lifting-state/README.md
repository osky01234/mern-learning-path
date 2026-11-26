# 07 · Lifting State Up

Two sibling components need the same data: the product list adds to the cart, and the cart displays it. The solution is to **lift the state up** to their closest shared parent and pass it down as props. Edit `ShoppingCart.jsx`.

```
ShoppingCart  ← owns the `cart` state
├── ProductList  ← gets `products` and an `onAdd` function
└── Cart         ← gets the cart `items`, `onRemove`, and `onClear`
```

**Data flows down (props). Events flow up (callback functions passed as props).**

## Requirements

### `ShoppingCart({ products })`
- Owns the cart state: an array like `[{ id: 1, name: 'Apple', price: 0.5, quantity: 2 }]`
- Renders `<ProductList>` and `<Cart>`, passing them what they need

### `ProductList({ products, onAdd })`
- A `<section aria-label="Products">`
- For each product: its name, its price as `$0.50`, and a button with the text `Add Apple` (using the product's name)
- Clicking a button calls `onAdd(product)`

### `Cart({ items, onRemove, onClear })`
- A `<section aria-label="Cart">`
- An `<h3>` showing `Cart (N)`, where N is the total **quantity** of all items
- If empty: `<p>Your cart is empty</p>`
- Otherwise, a `<ul>` with an `<li>` per item containing:
  - a `<span>` with `Apple × 2` (name, the × symbol, quantity)
  - a button `Remove Apple` that calls `onRemove(id)`, removing that item entirely
- `<p>Total: $1.00</p>` with 2 decimals
- A `Clear cart` button (only when the cart isn't empty) that calls `onClear()`

### Adding rules
- Adding a product that's **not** in the cart → add it with `quantity: 1`
- Adding a product that's **already** in the cart → increase its quantity (don't add a second line)
- Update state **immutably**: use `map`, `filter`, and spread. Never `push` into state or change an item directly.

```bash
cd 12-react-basics/app
npm test -- 07-lifting
```
