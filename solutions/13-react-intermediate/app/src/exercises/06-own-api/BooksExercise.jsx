import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';

const idOf = (book) => book._id ?? book.id;
const API_DOWN = "Couldn't reach the API. Is your Bookshelf server running on port 3000?";

function AddBookForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setErrors([]);
    try {
      const book = { title, author };
      if (year) book.year = Number(year);
      await onAdd(book);
      setTitle('');
      setAuthor('');
      setYear('');
    } catch (error) {
      setErrors(error.details ?? [error.message]);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>Add a book</h3>
      <div className="row">
        <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input type="text" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
        <input type="number" placeholder="Year" value={year} onChange={(e) => setYear(e.target.value)} />
        <button type="submit" disabled={saving}>
          {saving ? 'Adding...' : 'Add'}
        </button>
      </div>
      {errors.length > 0 && (
        <ul className="error">
          {errors.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}
    </form>
  );
}

function BookRow({ book, onUpdate, onDelete }) {
  return (
    <li className="card row" style={{ justifyContent: 'space-between' }}>
      <div>
        <strong className={book.read ? 'done' : ''}>{book.title}</strong>
        <div className="muted">
          {book.author}
          {book.year ? ` · ${book.year}` : ''}
        </div>
      </div>
      <div className="row">
        <label>
          <input type="checkbox" checked={book.read} onChange={() => onUpdate(book, { read: !book.read })} /> Read
        </label>
        <select
          value={book.rating ?? ''}
          onChange={(e) => onUpdate(book, { rating: e.target.value ? Number(e.target.value) : null })}
          aria-label={`Rating for ${book.title}`}
        >
          <option value="">No rating</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {'★'.repeat(n)}
            </option>
          ))}
        </select>
        <button onClick={() => onDelete(book)}>Delete</button>
      </div>
    </li>
  );
}

export default function BooksExercise() {
  const [books, setBooks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [readFilter, setReadFilter] = useState('all');

  const loadStats = useCallback(async () => {
    setStats(await api('/books/stats'));
  }, []);

  useEffect(() => {
    let ignore = false; // if search changes again before this finishes, ignore the old result

    async function load() {
      setError(null);
      try {
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (readFilter !== 'all') params.set('read', readFilter);
        const [list, statsData] = await Promise.all([api(`/books?${params}`), api('/books/stats')]);
        if (!ignore) {
          setBooks(list);
          setStats(statsData);
        }
      } catch (err) {
        if (!ignore) setError(err.status === undefined || err.status >= 500 ? API_DOWN : err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [search, readFilter]);

  async function addBook(book) {
    const created = await api('/books', { method: 'POST', body: book });
    setBooks((current) => [...current, created]);
    await loadStats();
  }

  async function updateBook(book, changes) {
    try {
      const updated = await api(`/books/${idOf(book)}`, { method: 'PATCH', body: changes });
      setBooks((current) => current.map((b) => (idOf(b) === idOf(book) ? updated : b)));
      await loadStats();
    } catch (err) {
      alert(err.message);
    }
  }

  async function deleteBook(book) {
    if (!window.confirm('Delete this book?')) return;
    try {
      await api(`/books/${idOf(book)}`, { method: 'DELETE' });
      setBooks((current) => current.filter((b) => idOf(b) !== idOf(book)));
      await loadStats();
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div>
      <h2>06 · Your own API</h2>

      {stats && (
        <p className="muted">
          {stats.total} books · {stats.read} read
          {stats.averageRating != null && ` · average rating ${stats.averageRating}`}
        </p>
      )}

      <AddBookForm onAdd={addBook} />

      <div className="row" style={{ marginBottom: '1rem' }}>
        <input type="search" placeholder="Search title or author" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={readFilter} onChange={(e) => setReadFilter(e.target.value)} aria-label="Filter by read status">
          <option value="all">All</option>
          <option value="true">Read</option>
          <option value="false">Unread</option>
        </select>
      </div>

      {loading && <p>Loading books...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && books.length === 0 && <p className="muted">No books found.</p>}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {books.map((book) => (
          <BookRow key={idOf(book)} book={book} onUpdate={updateBook} onDelete={deleteBook} />
        ))}
      </ul>
    </div>
  );
}
