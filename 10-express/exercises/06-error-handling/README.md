# 06 · Error Handling

Make an API that fails **gracefully**: clear error messages for clients, no crashes, no leaked secrets. Fill in `app.js`.

## What to build

**1. The `HttpError` class** (in `app.js`)
- Extends `Error`, with a constructor `(status, message)` that stores `this.status`

**2. Routes** (`GET` and `POST` use the `books` array that's already there)

| Method | Path | Behaviour |
| ------ | ---- | --------- |
| GET | `/api/books/:id` | Return the book, or `throw new HttpError(404, 'Book not found')` |
| POST | `/api/books` | If `title` is missing/blank, `throw new HttpError(400, 'Title is required')`. Otherwise create the book (next id, trimmed title) and respond **201** |
| GET | `/api/crash` | `throw new Error('Database password is hunter2')` (a pretend bug that contains a secret!) |
| GET | `/api/async-crash` | An `async` handler that `await`s `failingDatabaseCall()` (it rejects) |

**3. A 404 catch-all** (after all routes): any unknown route → **404** `{ "error": "Route not found" }`

**4. The error-handling middleware** (last of all, with **4** parameters)
- `HttpError` → respond with its `status` and `{ "error": err.message }`
- Invalid JSON in the request body (Express sets `err.type === 'entity.parse.failed'`) → **400** `{ "error": "Invalid JSON" }`
- Anything else → **500** `{ "error": "Internal server error" }`. **Never** send the real message for a 500. Log it with `console.error` instead.

```bash
npm run check -- 10-express/exercises/06-error-handling
```

## Tips

- In Express 5 you can just `throw` inside a route (even an `async` one) and the error reaches your error handler. No try/catch needed!
- The error handler **must** have all four parameters `(err, req, res, next)`, or Express won't treat it as one.
