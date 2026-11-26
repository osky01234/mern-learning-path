import { describe, it, before, after, mock } from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from '../test-helper.js';
import { createApp, HttpError } from './app.js';

let request;
let close;
before(async () => {
  mock.method(console, 'error', () => {}); // hide the error logs during tests
  ({ request, close } = await startServer(createApp()));
});
after(() => {
  mock.restoreAll();
  return close();
});

describe('HttpError', () => {
  it('is an Error with a status', () => {
    const error = new HttpError(404, 'Nope');
    assert.ok(error instanceof Error, 'HttpError should extend Error');
    assert.equal(error.status, 404);
    assert.equal(error.message, 'Nope');
  });
});

describe('GET /api/books/:id', () => {
  it('returns the book', async () => {
    const res = await request('/api/books/1');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { id: 1, title: 'The Hobbit' });
  });
  it('returns 404 via HttpError', async () => {
    const res = await request('/api/books/99');
    assert.equal(res.status, 404);
    assert.deepEqual(res.body, { error: 'Book not found' });
  });
});

describe('POST /api/books', () => {
  it('creates a book', async () => {
    const res = await request('/api/books', { method: 'POST', body: { title: '  Emma ' } });
    assert.equal(res.status, 201);
    assert.deepEqual(res.body, { id: 3, title: 'Emma' });
  });
  it('returns 400 when the title is missing', async () => {
    const res = await request('/api/books', { method: 'POST', body: { title: ' ' } });
    assert.equal(res.status, 400);
    assert.deepEqual(res.body, { error: 'Title is required' });
  });
  it('returns 400 for invalid JSON', async () => {
    const res = await request('/api/books', { method: 'POST', rawBody: '{"title": oops}' });
    assert.equal(res.status, 400);
    assert.deepEqual(res.body, { error: 'Invalid JSON' });
  });
});

describe('unexpected errors', () => {
  it('turns a thrown Error into a 500 without leaking the message', async () => {
    const res = await request('/api/crash');
    assert.equal(res.status, 500);
    assert.deepEqual(res.body, { error: 'Internal server error' });
    assert.doesNotMatch(res.text, /hunter2/, 'never send secret error details to the client!');
  });
  it('handles errors from async routes too', async () => {
    const res = await request('/api/async-crash');
    assert.equal(res.status, 500);
    assert.deepEqual(res.body, { error: 'Internal server error' });
  });
  it('logs the real error on the server with console.error', () => {
    assert.ok(console.error.mock.calls.length > 0, 'call console.error(err) in your error handler');
  });
});

describe('unknown routes', () => {
  it('return 404 JSON', async () => {
    const res = await request('/api/nothing-here');
    assert.equal(res.status, 404);
    assert.deepEqual(res.body, { error: 'Route not found' });
  });
});
