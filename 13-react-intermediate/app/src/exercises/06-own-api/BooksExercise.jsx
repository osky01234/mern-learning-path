// See README.md in this folder. Start your Bookshelf API on port 3000 first!
import { useEffect, useState } from 'react';
import { api } from './api.js';

// Works with both v1 (id) and v2 (_id) of your API
const idOf = (book) => book._id ?? book.id;

export default function BooksExercise() {
  // TODO: state for books, stats, loading, error, search, readFilter

  // TODO: a function that loads books (with ?search= and ?read=) AND stats

  // TODO: an effect that calls it when search or readFilter change

  // TODO: handlers: addBook, toggleRead, rateBook, deleteBook

  return (
    <div>
      <h2>06 · Your own API</h2>
      <p>TODO: build the bookshelf UI</p>
    </div>
  );
}
