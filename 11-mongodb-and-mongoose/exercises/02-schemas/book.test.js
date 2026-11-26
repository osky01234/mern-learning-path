import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Book } from './book.js';

const currentYear = new Date().getFullYear();
const validBook = () => ({ title: 'Dune', author: 'Frank Herbert', year: 1965 });

// Validates without saving (no database needed). Returns the error, or null if valid.
async function validationErrors(data) {
  try {
    await new Book(data).validate();
    return null;
  } catch (error) {
    return error.errors ?? {};
  }
}

async function messageFor(data, field) {
  const errors = await validationErrors(data);
  return errors?.[field]?.message;
}

describe('Book model', () => {
  it('is named Book', () => {
    assert.equal(Book.modelName, 'Book');
  });
  it('has timestamps turned on', () => {
    assert.equal(Book.schema.options.timestamps, true);
  });
  it('accepts a valid book', async () => {
    assert.equal(await validationErrors(validBook()), null);
  });
});

describe('title', () => {
  it('is required', async () => {
    assert.equal(await messageFor({ author: 'X' }, 'title'), 'Title is required');
  });
  it('is trimmed', () => {
    assert.equal(new Book({ ...validBook(), title: '  Dune  ' }).title, 'Dune');
  });
  it('has a maximum length of 200', async () => {
    assert.equal(
      await messageFor({ ...validBook(), title: 'x'.repeat(201) }, 'title'),
      'Title must be 200 characters or less',
    );
    assert.equal(await validationErrors({ ...validBook(), title: 'x'.repeat(200) }), null);
  });
});

describe('author', () => {
  it('is required', async () => {
    assert.equal(await messageFor({ title: 'X' }, 'author'), 'Author is required');
  });
  it('is trimmed', () => {
    assert.equal(new Book({ ...validBook(), author: ' Frank ' }).author, 'Frank');
  });
});

describe('year', () => {
  it('cannot be negative', async () => {
    assert.equal(await messageFor({ ...validBook(), year: -5 }, 'year'), 'Year cannot be negative');
  });
  it('cannot be in the future', async () => {
    assert.equal(
      await messageFor({ ...validBook(), year: currentYear + 1 }, 'year'),
      'Year cannot be in the future',
    );
  });
  it('must be a whole number', async () => {
    assert.equal(await messageFor({ ...validBook(), year: 1965.5 }, 'year'), 'Year must be a whole number');
  });
  it('is optional', async () => {
    assert.equal(await validationErrors({ title: 'A', author: 'B' }), null);
  });
});

describe('genre', () => {
  it('defaults to other', () => {
    assert.equal(new Book(validBook()).genre, 'other');
  });
  it('is stored lowercase and trimmed', () => {
    assert.equal(new Book({ ...validBook(), genre: '  Sci-Fi ' }).genre, 'sci-fi');
  });
  it('must be a known genre', async () => {
    assert.equal(await messageFor({ ...validBook(), genre: 'cooking' }, 'genre'), 'Unknown genre');
  });
});

describe('read', () => {
  it('defaults to false', () => {
    assert.equal(new Book(validBook()).read, false);
  });
});

describe('rating', () => {
  it('defaults to null', () => {
    assert.equal(new Book(validBook()).rating, null);
  });
  it('must be from 1 to 5', async () => {
    assert.equal(await messageFor({ ...validBook(), rating: 0 }, 'rating'), 'Rating must be from 1 to 5');
    assert.equal(await messageFor({ ...validBook(), rating: 6 }, 'rating'), 'Rating must be from 1 to 5');
    assert.equal(await validationErrors({ ...validBook(), rating: 5 }), null);
  });
});

describe('tags', () => {
  it('defaults to an empty array', () => {
    assert.deepEqual([...new Book(validBook()).tags], []);
  });
  it('stores strings', () => {
    assert.deepEqual([...new Book({ ...validBook(), tags: ['classic', 'desert'] }).tags], ['classic', 'desert']);
  });
});

describe('isbn', () => {
  it('accepts 10 or 13 digits', async () => {
    assert.equal(await validationErrors({ ...validBook(), isbn: '0441013597' }), null);
    assert.equal(await validationErrors({ ...validBook(), isbn: '9780441013593' }), null);
  });
  it('rejects anything else', async () => {
    assert.equal(await messageFor({ ...validBook(), isbn: '12345' }, 'isbn'), 'ISBN must be 10 or 13 digits');
    assert.equal(await messageFor({ ...validBook(), isbn: '978-0441013593' }, 'isbn'), 'ISBN must be 10 or 13 digits');
  });
});
