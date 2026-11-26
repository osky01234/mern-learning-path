# 10 · Express

⏱️ About 20 hours · 🎯 Goal: build REST APIs with Express, the **E** in MERN.

In module 09 you built a server with the raw `http` module and saw how clunky it was. **Express** is a small framework on top of Node that makes routing, JSON, and middleware easy. It's one of the most-used back-end tools in the JavaScript world.

---

## 1. Hello, Express

```bash
mkdir my-api && cd my-api
npm init -y
npm install express
```

Add `"type": "module"` to `package.json`, then create `index.js`:

```js
import express from 'express';

const app = express();
const PORT = process.env.PORT ?? 3000;

app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
```

```bash
node --watch index.js
```

Visit http://localhost:3000. That's a whole server in 10 lines. 🎉

> In this repo, Express is already installed at the root (you ran `npm install` in module 00), so the exercises just work.

---

## 2. Routes

A **route** = an HTTP method + a path + a handler function.

```js
app.get('/books', (req, res) => { ... });         // read all
app.get('/books/:id', (req, res) => { ... });     // read one
app.post('/books', (req, res) => { ... });        // create
app.put('/books/:id', (req, res) => { ... });     // replace
app.patch('/books/:id', (req, res) => { ... });   // update part
app.delete('/books/:id', (req, res) => { ... });  // delete
```

### The request (`req`)

```js
// GET /users/42?sort=name&active=true
app.get('/users/:id', (req, res) => {
  req.params.id;       // '42'     ← from the path (:id). ALWAYS a string!
  req.query.sort;      // 'name'   ← from the query string. Also strings!
  req.query.active;    // 'true'   (the string, not the boolean)
  req.headers['user-agent'];
  req.method;          // 'GET'
  req.body;            // the request body (needs express.json(), see below)
});
```

### The response (`res`)

```js
res.send('Some text');                       // text or HTML
res.json({ name: 'Sam' });                   // JSON (sets Content-Type for you)
res.status(201).json(newBook);               // set the status code, then send
res.status(204).end();                       // no content (common after DELETE)
res.status(404).json({ error: 'Book not found' });
```

**Each request gets exactly one response.** Sending twice causes the error *"Cannot set headers after they are sent"*. Use `return res.status(...).json(...)` to stop the function after sending.

---

## 3. Middleware: the assembly line 🏭

**Middleware** functions run *before* your route handlers. Each one can read or change `req` and `res`, then either send a response or call `next()` to pass control along.

```
Request ──▶ [ express.json() ] ──▶ [ logger ] ──▶ [ checkAuth ] ──▶ [ route handler ] ──▶ Response
```

```js
// Built-in: parse JSON request bodies into req.body
app.use(express.json());

// Your own: log every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();   // ⭐ pass to the next middleware. Forget this and the request hangs forever!
});

// Middleware for specific routes only
function requireApiKey(req, res, next) {
  if (req.headers['x-api-key'] !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Invalid API key' });   // stop here
  }
  next();
}
app.get('/admin', requireApiKey, (req, res) => { ... });

// Serve static files (HTML, CSS, images) from a folder
app.use(express.static('public'));
```

**Order matters!** Middleware runs top to bottom in the order you `app.use` it. Put `express.json()` *before* the routes that need `req.body`.

> ⚠️ **Express 5 gotcha:** if a request has no JSON body, `req.body` is `undefined`, not `{}`. So `const { title } = req.body;` can crash. Write `const { title } = req.body ?? {};` to be safe.

---

## 4. Designing a REST API

**REST** is a set of conventions for APIs. Think in **resources** (nouns) and use HTTP **methods** as the verbs:

| Action | Method & path | Success status | Response body |
| ------ | ------------- | -------------- | ------------- |
| List books | `GET /api/books` | `200 OK` | array of books |
| Get one book | `GET /api/books/:id` | `200 OK` | the book |
| Create a book | `POST /api/books` | `201 Created` | the new book (with its id) |
| Update a book | `PATCH /api/books/:id` | `200 OK` | the updated book |
| Replace a book | `PUT /api/books/:id` | `200 OK` | the replaced book |
| Delete a book | `DELETE /api/books/:id` | `204 No Content` | nothing |

**Errors:**

| Status | When |
| ------ | ---- |
| `400 Bad Request` | The client sent invalid data (missing title, wrong type) |
| `401 Unauthorized` | Not logged in (missing or invalid credentials) |
| `403 Forbidden` | Logged in, but not allowed (it's someone else's book) |
| `404 Not Found` | That resource doesn't exist |
| `409 Conflict` | It clashes with existing data (e.g. that email is already registered) |
| `500 Internal Server Error` | Your code crashed |

**Good URL habits:** plural nouns (`/books`, not `/book` or `/getBooks`), lowercase, filtering via query strings (`/books?genre=fantasy&sort=year`), and nesting for relationships (`/authors/7/books`).

### Validate everything

Never trust data from the client. Check it before using it:

```js
app.post('/api/books', (req, res) => {
  const { title, year } = req.body ?? {};

  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }
  if (year !== undefined && !Number.isInteger(year)) {
    return res.status(400).json({ error: 'Year must be a whole number' });
  }

  const book = { id: nextId++, title: title.trim(), year };
  books.push(book);
  res.status(201).json(book);
});
```

---

## 5. Error handling

### The error-handling middleware

A middleware with **four** parameters `(err, req, res, next)` is special: Express sends errors to it. Put it **last**, after all routes:

```js
// 404 for any route that didn't match (must come after all your routes)
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// The error handler (must have all 4 parameters, even if you don't use next)
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status ?? 500;
  res.status(status).json({
    error: status === 500 ? 'Internal server error' : err.message,
  });
});
```

> 🔒 Don't send raw error messages for 500s to the client. They can leak details about your code or database. Log them on the server instead.

### Throwing errors in routes

In **Express 5**, if a route handler throws, or an `async` handler's promise rejects, Express automatically sends the error to your error handler:

```js
app.get('/api/books/:id', async (req, res) => {
  const book = await findBook(req.params.id);   // if this rejects, the error handler gets it
  if (!book) {
    throw new HttpError(404, 'Book not found');  // so does this
  }
  res.json(book);
});
```

A small custom error class makes this clean:

```js
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
```

---

## 6. Organizing a bigger app

### Routers

`express.Router()` is a mini-app for a group of related routes. Put each resource in its own file:

```js
// routes/books.js
import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => { ... });       // GET /api/books
router.get('/:id', (req, res) => { ... });    // GET /api/books/:id
router.post('/', (req, res) => { ... });      // POST /api/books

export default router;
```

```js
// app.js
import booksRouter from './routes/books.js';
app.use('/api/books', booksRouter);   // every route in booksRouter starts with /api/books
```

### Split `app` from `listen`

```js
// app.js: builds and exports the app (no listen!)
const app = express();
// ...middleware and routes...
export default app;
```

```js
// server.js: starts it
import app from './app.js';
app.listen(process.env.PORT ?? 3000);
```

Why? Tests can import `app` and start it on a random port without clashing with your dev server. The exercises are set up this way.

A typical structure:

```
my-api/
├── package.json
├── .env
├── src/
│   ├── server.js          ← starts the server
│   ├── app.js             ← creates the app, adds middleware and routes
│   ├── routes/
│   │   └── books.js
│   ├── middleware/
│   │   └── errorHandler.js
│   └── utils/
│       └── HttpError.js
```

---

## 7. Testing your API by hand

**GET requests:** just use the browser.

**Everything else:** use the **REST Client** VS Code extension (recommended in [00-setup](../00-setup/)). Create a file ending in `.http`:

```http
### List books
GET http://localhost:3000/api/books

### Create a book
POST http://localhost:3000/api/books
Content-Type: application/json

{
  "title": "The Hobbit",
  "author": "J.R.R. Tolkien",
  "year": 1937
}

### Delete a book
DELETE http://localhost:3000/api/books/1
```

A **"Send Request"** link appears above each request. Click it to see the response. Separate requests with `###`.

Other popular tools: `curl` in the terminal, Thunder Client (VS Code), Postman, Insomnia.

---

## 8. CORS (a preview)

Browsers block a web page from calling an API on a **different origin** (a different domain or port) unless the API allows it. Your React app on `localhost:5173` calling your API on `localhost:3000` counts as different origins!

Two fixes you'll see:
1. The `cors` package: `npm install cors`, then `app.use(cors({ origin: 'http://localhost:5173' }))`.
2. A **dev proxy** in Vite, so the browser thinks both are the same origin. We'll use this in modules 13 and 14, because it's simpler.

---

## 🏋️ Exercises (auto-checked ✅)

Each exercise has an `app.js` (where you write code) and a `server.js` that starts it so you can try it in the browser:

```bash
node --watch 10-express/exercises/01-hello-routes/server.js
```

| # | Exercise | Practices |
| - | -------- | --------- |
| 01 | [Hello routes](exercises/01-hello-routes/) | `app.get`, `res.send`, `res.json`, status codes |
| 02 | [Params and query](exercises/02-params-and-query/) | `req.params`, `req.query`, 400/404 |
| 03 | [JSON body](exercises/03-json-body/) | `express.json()`, `req.body`, validation, 201 |
| 04 | [Middleware](exercises/04-middleware/) | Custom middleware, `next()`, route-level middleware |
| 05 | [REST CRUD](exercises/05-rest-crud/) | A complete CRUD API |
| 06 | [Error handling](exercises/06-error-handling/) | Error middleware, `HttpError`, async errors, 404s |

```bash
npm run check -- 10-express/exercises/01-hello-routes
```

## 🛠️ Project

**[Bookshelf API](project-bookshelf-api/)**: a well-structured REST API with routers, validation, and error handling. In module 11 you'll connect it to a real database.

---

## ✅ You're done when you can...

- [ ] Create an Express app with GET, POST, PATCH, and DELETE routes
- [ ] Read `req.params`, `req.query`, and `req.body`
- [ ] Send the right status codes for success and errors
- [ ] Write middleware and explain `next()` and why order matters
- [ ] Handle errors with an error-handling middleware and a 404 catch-all
- [ ] Organize routes with `express.Router()`
- [ ] Test endpoints with a `.http` file
- [ ] Finished the Bookshelf API

Next up: **[11 · MongoDB & Mongoose →](../11-mongodb-and-mongoose/)**
