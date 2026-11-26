# 04 · Middleware

Write your own middleware functions. Fill in `app.js`.

## What to build

**1. `addRequestId` (runs for every request)**
- Gives each request a number, starting at 1: store it on `req.id`
- Sets a response header `X-Request-Id` with that number (`res.set('X-Request-Id', String(id))`)
- Calls `next()`

**2. `logger` (runs for every request)**
- Logs something like `#3 GET /public` to the console, then calls `next()`

**3. `requireApiKey` (only for `/admin` routes)**
- If the `x-api-key` request header is not exactly `secret123`, respond **401** `{ "error": "Invalid API key" }` and **don't** call `next()`
- Otherwise call `next()`

**Routes**

| Method | Path | Response |
| ------ | ---- | -------- |
| GET | `/public` | `{ "message": "Anyone can see this", "requestId": <req.id> }` |
| GET | `/admin/stats` | (needs the API key) `{ "totalRequests": <how many requests the server has received so far> }` |

```bash
npm run check -- 10-express/exercises/04-middleware
```

## Tips

- Middleware is just a function `(req, res, next) => { ... }`.
- `req.headers['x-api-key']` reads a header (Node lowercases header names).
- To protect one route: `app.get('/admin/stats', requireApiKey, (req, res) => { ... })`. To protect a whole group: `app.use('/admin', requireApiKey)`.
- Try it in the browser, and look at the response headers in the DevTools Network tab to find your `X-Request-Id`.
