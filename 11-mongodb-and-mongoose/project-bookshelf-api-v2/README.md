# 🛠️ Project: Bookshelf API v2 (with MongoDB)

Upgrade your [Bookshelf API](../../10-express/project-bookshelf-api/) so books are saved in MongoDB and survive restarts. 💾

If you structured v1 with a **store** (`bookStore.js`), you'll mostly be rewriting that one file. That's the payoff of good structure!

## Steps

### 1. Copy your v1 project

Copy everything from `10-express/project-bookshelf-api` into this folder (except `node_modules`, if you have one).

### 2. Add your connection string

Create a `.env` in this folder (and a `.env.example` without the real password):

```bash
PORT=3000
MONGODB_URI=mongodb+srv://USER:PASS@cluster0.xxxxx.mongodb.net/bookshelf?retryWrites=true&w=majority
```

Notice the database name `bookshelf`, so this app's data stays separate from your exercises. Update your npm scripts to load it:

```json
"scripts": {
  "dev": "node --watch --env-file=.env src/server.js",
  "start": "node --env-file=.env src/server.js",
  "seed": "node --env-file=.env src/seed.js"
}
```

### 3. Create `src/db.js`

Export a `connectDB()` function that connects with Mongoose and logs success. If `MONGODB_URI` is missing, throw a clear error.

### 4. Create `src/models/Book.js`

Reuse your schema from [exercise 02](../exercises/02-schemas/). Add `timestamps: true` if you haven't.

### 5. Rewrite `src/data/bookStore.js` with Mongoose

Keep the same function names, so your routes don't change:

| Function | Mongoose |
| -------- | -------- |
| `findAll({ genre, read, search, sort })` | Build a **filter object** from the query, then `Book.find(filter).sort(sort)` |
| `findById(id)` | Return `null` if `!mongoose.isValidObjectId(id)`, else `Book.findById(id)` |
| `create(data)` | `Book.create(data)` |
| `update(id, changes)` | `Book.findByIdAndUpdate(id, changes, { returnDocument: 'after', runValidators: true })` |
| `remove(id)` | `Book.findByIdAndDelete(id)`: return whether something was deleted |
| `stats()` | `Book.countDocuments(...)` and/or `Book.aggregate(...)` |

Search hints:
- `?search=` → `{ $or: [{ title: regex }, { author: regex }] }` where `regex = new RegExp(escapeRegex(search), 'i')`
- `?sort=-year` → Mongoose understands this string directly: `.sort('-year')`. But only allow known fields!

### 6. Update `src/server.js`

Connect to the database **before** `app.listen`. If connecting fails, log the error and exit with code 1.

### 7. Handle Mongoose errors in your error handler

- `err.name === 'ValidationError'` → **400** with the messages as `details`
- `err.name === 'CastError'` → **400** `Invalid <field>`
- `err.code === 11000` → **409** (duplicate)

### 8. Write `src/seed.js`

A script that clears the collection and inserts a few sample books. Run it with `npm run seed`.

## Requirements checklist

- [ ] Data survives a server restart (that's the whole point!)
- [ ] Books now have a MongoDB `_id` (a string like `665f...`) instead of `1, 2, 3`
- [ ] Every v1 endpoint still works, including filters, search, and sort
- [ ] `GET /api/books/not-a-real-id` → 404 (not a crash)
- [ ] Invalid data → 400 with details (from your validator and/or Mongoose)
- [ ] `.env` is ignored by Git, and `.env.example` is committed
- [ ] `npm run seed` resets the sample data
- [ ] Update `requests.http`: ids are now ObjectIds, so copy one from a list response

## Bonus 🌟

- [ ] Pagination with `skip`/`limit` and a `total` from `countDocuments`
- [ ] Add an `isbn` field with `unique: true`, and return 409 for duplicates
- [ ] Use `Book.aggregate` for `stats()` so the database does the math
