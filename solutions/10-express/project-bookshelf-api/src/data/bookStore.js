// The in-memory "database". Every function is async, so swapping this file for a
// real database in module 11 won't require any changes in the routes.

const books = [
  { id: 1, title: 'The Hobbit', author: 'J.R.R. Tolkien', year: 1937, genre: 'fantasy', read: true, rating: 5 },
  { id: 2, title: 'Dune', author: 'Frank Herbert', year: 1965, genre: 'sci-fi', read: false, rating: null },
  { id: 3, title: 'The Fellowship of the Ring', author: 'J.R.R. Tolkien', year: 1954, genre: 'fantasy', read: true, rating: 4 },
  { id: 4, title: 'Atomic Habits', author: 'James Clear', year: 2018, genre: 'self-help', read: true, rating: 4 },
  { id: 5, title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', year: 2011, genre: 'programming', read: false, rating: null },
];

let nextId = books.length + 1;

const toId = (id) => Number(id);

function compareBy(field) {
  // "-year" means descending by year
  const descending = field.startsWith('-');
  const key = descending ? field.slice(1) : field;
  return (a, b) => {
    const x = a[key] ?? '';
    const y = b[key] ?? '';
    const result = typeof x === 'string' ? x.localeCompare(y) : x - y;
    return descending ? -result : result;
  };
}

export async function findAll({ genre, read, search, sort } = {}) {
  let result = books;

  if (genre) {
    result = result.filter((b) => b.genre === genre.toLowerCase());
  }
  if (read === 'true' || read === 'false') {
    result = result.filter((b) => b.read === (read === 'true'));
  }
  if (search) {
    const term = search.toLowerCase();
    result = result.filter(
      (b) => b.title.toLowerCase().includes(term) || b.author.toLowerCase().includes(term),
    );
  }
  if (sort && ['title', 'author', 'year', 'rating'].includes(sort.replace('-', ''))) {
    result = result.toSorted(compareBy(sort));
  }

  return result;
}

export async function findById(id) {
  return books.find((b) => b.id === toId(id)) ?? null;
}

export async function create(data) {
  // Defaults first, then the validated data on top
  const book = { id: nextId++, title: '', author: '', year: null, genre: null, read: false, rating: null, ...data };
  books.push(book);
  return book;
}

export async function update(id, changes) {
  const book = await findById(id);
  if (!book) return null;
  Object.assign(book, changes);
  return book;
}

export async function remove(id) {
  const index = books.findIndex((b) => b.id === toId(id));
  if (index === -1) return false;
  books.splice(index, 1);
  return true;
}

export async function stats() {
  const rated = books.filter((b) => b.rating != null);
  const averageRating = rated.length
    ? Math.round((rated.reduce((sum, b) => sum + b.rating, 0) / rated.length) * 10) / 10
    : null;

  const byGenre = books.reduce((counts, b) => {
    const genre = b.genre ?? 'unknown';
    counts[genre] = (counts[genre] ?? 0) + 1;
    return counts;
  }, {});

  const read = books.filter((b) => b.read).length;
  return { total: books.length, read, unread: books.length - read, averageRating, byGenre };
}
