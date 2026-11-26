import { Router } from 'express';
import * as store from '../data/bookStore.js';
import { HttpError } from '../utils/HttpError.js';
import { validateBook } from '../utils/validateBook.js';

const router = Router();

// GET /api/books?genre=&read=&search=&sort=
router.get('/', async (req, res) => {
  const { genre, read, search, sort } = req.query;
  res.json(await store.findAll({ genre, read, search, sort }));
});

// GET /api/books/stats
// ⚠️ Must come BEFORE '/:id', otherwise Express would treat "stats" as an id!
router.get('/stats', async (req, res) => {
  res.json(await store.stats());
});

// GET /api/books/:id
router.get('/:id', async (req, res) => {
  const book = await store.findById(req.params.id);
  if (!book) throw new HttpError(404, 'Book not found');
  res.json(book);
});

// POST /api/books
router.post('/', async (req, res) => {
  const data = validateBook(req.body); // throws a 400 HttpError if invalid
  const book = await store.create(data);
  res.status(201).json(book);
});

// PATCH /api/books/:id
router.patch('/:id', async (req, res) => {
  const changes = validateBook(req.body, { partial: true });
  const book = await store.update(req.params.id, changes);
  if (!book) throw new HttpError(404, 'Book not found');
  res.json(book);
});

// DELETE /api/books/:id
router.delete('/:id', async (req, res) => {
  const deleted = await store.remove(req.params.id);
  if (!deleted) throw new HttpError(404, 'Book not found');
  res.status(204).end();
});

export default router;
