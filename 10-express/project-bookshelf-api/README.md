# 🛠️ Project: Bookshelf API

Build a REST API for tracking books you've read and want to read. Structure it like a real-world project: separate files for the app, routes, middleware, and utilities.

For now the books live in memory (an array), so they reset when the server restarts. In [module 11](../../11-mongodb-and-mongoose/) you'll swap the array for a real database, and thanks to good structure, you'll only need to change a few files.

## Set up the project

In this folder:

```bash
npm init -y
```

Then edit `package.json`: add `"type": "module"` and these scripts:

```json
"scripts": {
  "dev": "node --watch src/server.js",
  "start": "node src/server.js"
}
```

Express is already installed at the repo root, and Node finds it by looking in parent folders. (In a standalone project you'd run `npm install express` here.)

## Suggested structure

```
project-bookshelf-api/
├── package.json
├── requests.http            ← try every endpoint (already written for you)
└── src/
    ├── server.js            ← imports app, calls listen
    ├── app.js               ← creates the app, adds middleware, mounts routers, error handling
    ├── data/bookStore.js    ← the in-memory array + async functions: findAll, findById, create, update, remove, stats
    ├── routes/books.js      ← an express.Router() for /api/books (calls the store, never touches the array directly)
    ├── middleware/
    │   ├── logger.js
    │   ├── notFound.js
    │   └── errorHandler.js
    └── utils/
        ├── HttpError.js
        └── validateBook.js
```

> 💡 **Why a "store"?** If your routes only talk to functions like `findAll()` and `create()`, they don't care *where* the books live. In module 11 you'll rewrite just `bookStore.js` to use MongoDB, and the routes won't need to change at all. Make the store functions `async` now, because database calls will be.

## The Book resource

```json
{
  "id": 1,
  "title": "The Hobbit",
  "author": "J.R.R. Tolkien",
  "year": 1937,
  "genre": "fantasy",
  "read": true,
  "rating": 5
}
```

| Field | Rules |
| ----- | ----- |
| `title` | required, non-empty string (trimmed) |
| `author` | required, non-empty string (trimmed) |
| `year` | optional, whole number from 0 to the current year |
| `genre` | optional string, stored in lowercase |
| `read` | optional boolean, defaults to `false` |
| `rating` | optional, whole number from 1 to 5 (or `null`) |

## Endpoints

| Method | Path | Description |
| ------ | ---- | ----------- |
| GET | `/health` | `{ "status": "ok" }`: handy for checking the server is up |
| GET | `/api/books` | List books. Supports query parameters (below). |
| GET | `/api/books/:id` | One book, or 404 |
| POST | `/api/books` | Create a book. **201** with the book, or **400** with validation errors |
| PATCH | `/api/books/:id` | Update some fields. Same validation (but nothing is required). |
| DELETE | `/api/books/:id` | **204**, or 404 |
| GET | `/api/books/stats` | `{ total, read, unread, averageRating, byGenre: { fantasy: 2, ... } }` |

**Query parameters for `GET /api/books`** (they can be combined):
- `?genre=fantasy`: filter by genre
- `?read=true` / `?read=false`: filter by read status
- `?search=tolkien`: title **or** author contains the text (case-insensitive)
- `?sort=year` / `?sort=-year` / `?sort=title` / `?sort=-rating`: sort ascending, or descending with a `-`

**Validation errors** should list every problem at once:

```json
{
  "error": "Validation failed",
  "details": ["Title is required", "Rating must be a whole number from 1 to 5"]
}
```

## Requirements checklist

- [ ] All endpoints above work, including combined query parameters
- [ ] `GET /api/books/stats` is defined **before** `GET /api/books/:id` (why? try it the other way around!)
- [ ] Validation returns all errors at once with status 400
- [ ] Unknown routes → `404 { "error": "Route not found" }`
- [ ] Errors go through one error-handling middleware; 500s never leak details
- [ ] Invalid JSON bodies → 400
- [ ] A logger middleware prints `METHOD /path STATUS - 12ms` (hint: listen for `res.on('finish', ...)`)
- [ ] Code is split into files as suggested above
- [ ] Every endpoint tested with `requests.http`

## Bonus 🌟

- [ ] Pagination: `?page=2&limit=5`, responding with `{ data: [...], page, limit, total }`
- [ ] `PUT /api/books/:id` that replaces the whole book
- [ ] Save the books to a JSON file so they survive restarts (reuse your module 09 helpers!)
- [ ] Write a few automated tests for your API using `node:test` and `fetch`, like the exercises do
