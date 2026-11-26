# 02 · Schemas ✅

Design a `Book` schema with validation and defaults. This one is **auto-checked**, and the tests don't need a database (Mongoose can validate documents without saving them).

```bash
npm run check -- 11-mongodb-and-mongoose/exercises/02-schemas
```

## Requirements for `book.js`

| Field | Type | Rules |
| ----- | ---- | ----- |
| `title` | String | required (`'Title is required'`), trimmed, max 200 characters (`'Title must be 200 characters or less'`) |
| `author` | String | required (`'Author is required'`), trimmed |
| `year` | Number | min 0 (`'Year cannot be negative'`), max the current year (`'Year cannot be in the future'`), must be a whole number (`'Year must be a whole number'`) |
| `genre` | String | lowercase, trimmed, one of `fantasy`, `sci-fi`, `mystery`, `romance`, `non-fiction`, `programming`, `self-help`, `other` (`'Unknown genre'`), default `'other'` |
| `read` | Boolean | default `false` |
| `rating` | Number | min 1, max 5 (`'Rating must be from 1 to 5'` for both), default `null` |
| `tags` | [String] | default `[]` |
| `isbn` | String | optional, must be 10 or 13 digits (`'ISBN must be 10 or 13 digits'`) |

Plus: turn on `timestamps`, and name the model `Book`.

## Tips

- Custom messages: `required: [true, 'Title is required']`, `min: [0, 'Year cannot be negative']`.
- Enum with a message: `enum: { values: [...], message: 'Unknown genre' }`.
- Whole numbers: `validate: { validator: Number.isInteger, message: 'Year must be a whole number' }`.
- ISBN pattern: `match: [/^(\d{10}|\d{13})$/, 'ISBN must be 10 or 13 digits']`.
- Current year: `new Date().getFullYear()`.

You'll **reuse this model** in exercises 03 and 04 and in the Bookshelf API v2 project.
