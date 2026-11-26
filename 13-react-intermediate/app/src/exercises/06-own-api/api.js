/**
 * A small fetch helper for your Bookshelf API.
 *
 * api('/books')                                   → GET /api/books
 * api('/books', { method: 'POST', body: {...} }) → POST /api/books with a JSON body
 * api(`/books/${id}`, { method: 'DELETE' })      → DELETE /api/books/:id
 *
 * - Returns the parsed JSON (or null for a 204 response)
 * - Throws an Error with the server's `error` message (and `details`) when the response is not ok
 */
export async function api(path, { method = 'GET', body } = {}) {
  // TODO
  throw new Error('api() is not written yet. See api.js');
}
