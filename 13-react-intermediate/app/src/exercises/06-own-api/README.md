# 06 · Connect to Your Own API 🔌

Time to make the front end and back end talk! Build a React UI for the **Bookshelf API** you made in modules 10 and 11. Edit `api.js` and `BooksExercise.jsx`. View it at http://localhost:5173/06-own-api.

## Setup: two terminals

You'll run **two servers at once**, which is normal for full-stack development.

**Terminal 1: your API** (port 3000). Use your v2 (MongoDB) project, or v1 (in memory):

```bash
cd 11-mongodb-and-mongoose/project-bookshelf-api-v2
npm run dev
```

> Don't have one working? The reference solutions work: `cd solutions/10-express/project-bookshelf-api && npm run dev` runs without a database.

**Terminal 2: this React app** (port 5173). Click the **+** in the VS Code terminal panel to open a second terminal:

```bash
cd 13-react-intermediate/app
npm run dev
```

`vite.config.js` already has a **proxy**: any request from React to `/api/...` is forwarded to `http://localhost:3000/api/...`. So in React you just write `fetch('/api/books')`.

> 💡 Your v1 API uses `id`, while v2 (MongoDB) uses `_id`. Write `book._id ?? book.id` to support both.

## Requirements

### `api.js`
- [ ] An `api(path, { method, body })` helper that calls `fetch('/api' + path)`, sends JSON bodies with the right header, returns `null` for `204`, returns the parsed JSON otherwise, and **throws an Error** with the server's `error` message when the response isn't ok. Attach the server's `details` array to the error too (`error.details = data.details`), so you can show validation messages.

### `BooksExercise.jsx`
- [ ] Load and show all books (title, author, year) with a loading message
- [ ] If the API isn't running, show a friendly error: "Couldn't reach the API. Is your Bookshelf server running on port 3000?"
- [ ] **Add** a book with a form (title, author, year). On success, the new book appears without reloading the page. On a 400, show the validation messages from `details`.
- [ ] **Toggle read** with a checkbox (`PATCH` with `{ read }`)
- [ ] **Rate** with a select of 1 to 5 (`PATCH` with `{ rating }`)
- [ ] **Delete** with a button (`DELETE`), asking `window.confirm('Delete this book?')` first
- [ ] **Search** box and **read/unread filter** that pass `?search=` and `?read=` to the API (refetch when they change)
- [ ] **Stats** line from `GET /api/books/stats`: "5 books · 3 read · average rating 4.3" that updates after every change
- [ ] Open the DevTools **Network** tab and watch the requests go to `/api/...`

## Bonus 🌟
- [ ] Disable buttons while a request is in progress
- [ ] Debounce the search box so it only fetches after the user stops typing for 300ms
- [ ] Edit a book's title inline
