export function Greeting({ name = 'friend' }) {
  return <p>Hello, {name}!</p>;
}

export function ProductCard({ name, price, onSale }) {
  return (
    <article className="card">
      <h3>{name}</h3>
      <p>${price.toFixed(2)}</p>
      {onSale && <span className="badge">SALE</span>}
    </article>
  );
}

export function Card({ title, children }) {
  return (
    <section className="card">
      <h3>{title}</h3>
      {children}
    </section>
  );
}
