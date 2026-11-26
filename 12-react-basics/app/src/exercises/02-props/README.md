# 02 · Props

Make reusable components that take **props**. Edit `PropsExercises.jsx`. (`PropsPlayground.jsx` already uses your components with different props, so you can see them in the browser.)

## Requirements

### `Greeting({ name })`
- Renders a `<p>` with `Hello, {name}!`
- If no `name` is passed, it says `Hello, friend!` (use a **default value** in the destructuring)

### `ProductCard({ name, price, onSale })`
- Renders an `<article className="card">` containing:
  - an `<h3>` with the name
  - a `<p>` with the price formatted with 2 decimals: `$12.50` (hint: `price.toFixed(2)`)
  - **only if** `onSale` is true: a `<span className="badge">SALE</span>`

### `Card({ title, children })`
- Renders a `<section className="card">` with an `<h3>` title, then whatever is inside the component's tags (`children`)
- Usage: `<Card title="Tips"><p>Drink water</p></Card>`

```bash
cd 12-react-basics/app
npm test -- 02-props
```
