import { useState } from 'react';

export default function FilterableList({ items }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const categories = [...new Set(items.map((item) => item.category))];

  // Derived data: calculated on every render, never stored in state
  const visible = items.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'all' || item.category === category),
  );

  return (
    <div className="card">
      <label htmlFor="search">Search</label>{' '}
      <input id="search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} />{' '}
      <label htmlFor="category">Category</label>{' '}
      <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <p>
        Showing {visible.length} of {items.length}
      </p>

      {visible.length === 0 ? (
        <p>No matches</p>
      ) : (
        <ul>
          {visible.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
