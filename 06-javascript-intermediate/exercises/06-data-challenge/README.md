# 06 · Data Challenge 📊

You've just started at a small online coffee shop. Your manager sends you the order data (`data.js`) and asks: *"How are we doing?"* Write the functions in `orders.js` to answer their questions.

This is what a lot of real developer work looks like: take a pile of data and shape it into answers.

```bash
npm run check -- 06-javascript-intermediate/exercises/06-data-challenge
```

## The data

Each order in `data.js` looks like:

```js
{
  id: 1,
  customer: 'Ana',
  date: '2026-01-05',
  status: 'delivered', // 'delivered' | 'pending' | 'cancelled'
  items: [
    { product: 'Coffee Beans', price: 12.5, quantity: 2 },
    { product: 'Mug', price: 8.25, quantity: 1 },
  ],
}
```

**Important business rule:** cancelled orders don't count toward revenue, top customers, or best sellers.

## Tips

- Write small helper functions and reuse them. `orderTotal` is useful in almost every other function!
- Create a scratch file and `console.log` the data to explore it before writing code.
- `'2026-01-05'.slice(0, 7)` gives `'2026-01'`.
- Don't edit `data.js`. The tests pass in their own copy of the data anyway.
