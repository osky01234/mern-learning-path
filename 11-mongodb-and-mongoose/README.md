# 11 · MongoDB & Mongoose

⏱️ About 20 hours · 🎯 Goal: store data permanently in a real cloud database: the **M** in MERN.

Until now your data vanished every time the server restarted. Real apps need a **database**. You'll use **MongoDB** (hosted free on **MongoDB Atlas**) and **Mongoose**, a library that makes MongoDB easy and safe to use from Node.

---

## 1. Databases in 2 minutes

A **database** stores data so it survives restarts, can be searched quickly, and can be shared by many users at once.

There are two big families:

| | SQL (relational) | NoSQL (document) |
| - | ---------------- | ---------------- |
| Examples | PostgreSQL, MySQL, SQLite | **MongoDB**, Firestore, DynamoDB |
| Data looks like | Tables with rows and columns | JSON-like **documents** |
| Structure | Strict schema defined up front | Flexible (Mongoose adds structure back) |
| Great for | Highly related data, complex reports | Rapid development, JavaScript apps |

Both are great and worth learning eventually. MongoDB fits naturally with JavaScript because its documents look just like JS objects.

### MongoDB vocabulary

```
Cluster (your Atlas server)
└── Database: "bookshelf"
    ├── Collection: "books"        ← like a table / an array of documents
    │   ├── Document { _id: ObjectId("665f..."), title: "Dune", year: 1965 }   ← like a row / an object
    │   └── Document { _id: ObjectId("665f..."), title: "Emma", year: 1815 }
    └── Collection: "users"
```

Every document gets a unique **`_id`** automatically: an **ObjectId**, a 24-character hex string like `665f1c2e9b1e8a3d4c5b6a7f`.

---

## 2. Set up MongoDB Atlas (free) ☁️

Atlas's screens change from time to time, so the button names might be slightly different. The steps are the same.

1. **Sign up** at https://www.mongodb.com/cloud/atlas/register (signing in with Google is fine).
2. **Create a cluster**: choose the **Free** tier (it never expires). Pick any cloud provider, and a region close to you (e.g. a US-East or US-Central region). Name it `Cluster0` or anything you like.
3. **Create a database user** (Atlas will prompt you, or go to **Security → Database Access**):
   - Username: e.g. `appuser`
   - Password: click **Autogenerate** and **copy it somewhere safe** (like a password manager).
   - 💡 Avoid passwords with `@ : / ? #` in them. They break connection strings unless encoded.
   - This is *not* your Atlas login. It's the username/password your **app** uses to connect.
4. **Network access** (**Security → Network Access**): click **Add IP Address**.
   - For learning: **Allow access from anywhere** (`0.0.0.0/0`). This is also needed later so your deployed app can connect. Your database is still protected by the username and password.
5. **Get your connection string**: click **Connect** on your cluster → **Drivers** → Node.js. Copy the string. It looks like:
   ```
   mongodb+srv://appuser:<db_password>@cluster0.abc123.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   ```
6. **Edit the string:**
   - Replace `<db_password>` (including the `< >`) with your real password.
   - Add a **database name** right after `.mongodb.net/` and before the `?`, e.g. `learning`:
   ```
   mongodb+srv://appuser:S3cretPass123@cluster0.abc123.mongodb.net/learning?retryWrites=true&w=majority&appName=Cluster0
   ```
   (The database is created automatically the first time you save something.)

### Store it in a `.env` file 🔐

In the `11-mongodb-and-mongoose` folder, copy `.env.example` to a new file named `.env`:

```bash
cd 11-mongodb-and-mongoose
cp .env.example .env
```

Open `.env` and paste your connection string:

```bash
MONGODB_URI=mongodb+srv://appuser:S3cretPass123@cluster0.abc123.mongodb.net/learning?retryWrites=true&w=majority&appName=Cluster0
```

`.env` is already in `.gitignore`, so it will **never** be committed. Double-check with `git status`: `.env` must not appear. If your connection string ever ends up on GitHub, change the database user's password in Atlas immediately.

### Look at your data

- In Atlas: click your cluster → **Browse Collections** (Data Explorer).
- In VS Code: the **MongoDB for VS Code** extension (recommended in setup). Paste your connection string to connect.

---

## 3. Mongoose basics

Mongoose is already installed in this repo (`npm install mongoose` in your own projects).

### Connecting

```js
import mongoose from 'mongoose';

await mongoose.connect(process.env.MONGODB_URI);
console.log('Connected to', mongoose.connection.name);   // the database name

// ...do things...

await mongoose.disconnect();   // scripts should disconnect when done, or they won't exit
```

Run scripts with your `.env` loaded:

```bash
node --env-file=.env exercises/01-connect/connect.js
```

### Schemas and models

MongoDB itself doesn't care what you put in a document. That's flexible, but it means typos and junk can sneak in. A Mongoose **schema** describes what a document should look like and **validates** data before saving.

```js
const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],   // [rule, custom error message]
      trim: true,                              // remove spaces at the ends
      maxlength: [200, 'Title is too long'],
    },
    author: { type: String, required: true, trim: true },
    year: { type: Number, min: 0, max: 2100 },
    genre: {
      type: String,
      lowercase: true,
      enum: { values: ['fantasy', 'sci-fi', 'other'], message: 'Unknown genre' },
    },
    read: { type: Boolean, default: false },
    tags: { type: [String], default: [] },     // an array of strings
  },
  { timestamps: true },                        // adds createdAt and updatedAt automatically
);

// A model is the tool for working with one collection.
// 'Book' → Mongoose uses the collection "books" (lowercase, plural).
export const Book = mongoose.model('Book', bookSchema);
```

Common schema types: `String`, `Number`, `Boolean`, `Date`, `[String]` (array), `mongoose.Schema.Types.ObjectId` (a reference to another document), and nested objects.

Common options: `required`, `default`, `min`/`max` (numbers), `minlength`/`maxlength` (strings), `enum`, `match` (a regex), `trim`, `lowercase`, `unique` (creates a unique index; see the note in section 6), and custom `validate` functions.

---

## 4. CRUD with Mongoose

Every model method returns a promise, so always `await`.

### Create

```js
const book = await Book.create({ title: 'Dune', author: 'Frank Herbert', year: 1965 });
console.log(book._id);   // the generated ObjectId

await Book.insertMany([{ title: 'A', author: 'X' }, { title: 'B', author: 'Y' }]);
```

### Read

```js
const all = await Book.find();                          // every book (an array)
const fantasy = await Book.find({ genre: 'fantasy' });  // matching a filter
const one = await Book.findOne({ title: 'Dune' });      // the first match, or null
const byId = await Book.findById('665f1c2e9b1e8a3d4c5b6a7f');   // or null
const count = await Book.countDocuments({ read: false });
```

### Update

```js
const updated = await Book.findByIdAndUpdate(
  id,
  { read: true, rating: 5 },                       // the changes
  { returnDocument: 'after', runValidators: true }, // ⭐ return the NEW version, and validate the changes
);
// Without returnDocument: 'after' you get the OLD document back. Without runValidators, updates skip validation!

await Book.updateMany({ genre: 'scifi' }, { genre: 'sci-fi' });   // fix many at once

// Or: load, change, save (runs validation and middleware)
const book = await Book.findById(id);
book.read = true;
await book.save();
```

### Delete

```js
await Book.findByIdAndDelete(id);      // returns the deleted doc, or null if it didn't exist
await Book.deleteMany({ read: true }); // careful!
await Book.deleteMany({});             // deletes EVERYTHING in the collection 😬
```

---

## 5. Queries

Filters are objects. Operators start with `$`:

```js
Book.find({ year: { $gt: 2000 } });                       // greater than   ($gte, $lt, $lte, $ne also exist)
Book.find({ year: { $gte: 1950, $lte: 1999 } });          // between
Book.find({ genre: { $in: ['fantasy', 'sci-fi'] } });     // one of these
Book.find({ title: { $regex: 'the', $options: 'i' } });   // contains "the", case-insensitive
Book.find({ $or: [{ author: /tolkien/i }, { title: /tolkien/i }] });   // either condition
Book.find({ tags: 'classic' });                           // the array contains 'classic'
Book.find({ rating: { $exists: true } });                 // the field exists
```

**Chain** modifiers onto a query:

```js
const page = 2;
const limit = 5;

const books = await Book.find({ read: true })
  .sort({ year: -1 })            // -1 = descending, 1 = ascending (or the string '-year')
  .skip((page - 1) * limit)      // skip the earlier pages
  .limit(limit)                  // how many to return
  .select('title author year');  // only these fields (plus _id)
```

**Aggregation** answers questions like "how many books per genre?":

```js
const perGenre = await Book.aggregate([
  { $group: { _id: '$genre', count: { $sum: 1 }, avgRating: { $avg: '$rating' } } },
  { $sort: { count: -1 } },
]);
// [{ _id: 'fantasy', count: 4, avgRating: 4.5 }, ...]
```

---

## 6. Relationships

### Option 1: Embed (put it inside)

```js
const postSchema = new mongoose.Schema({
  title: String,
  comments: [{ text: String, author: String, createdAt: { type: Date, default: Date.now } }],
});
```

Good when the data is **owned by** the parent, is always loaded together, and doesn't grow forever (a few comments, an address, line items in an order).

### Option 2: Reference (store the other document's `_id`)

```js
const postSchema = new mongoose.Schema({
  title: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
});

const post = await Post.create({ title: 'Hi', author: user._id });

const posts = await Post.find().populate('author', 'name email');
// populate swaps the id for the actual user document: post.author.name
```

Good when the related data is **shared**, large, or used on its own (users, products, authors). In your capstone, each job application will reference the user who owns it.

### Unique fields

```js
email: { type: String, required: true, unique: true, lowercase: true }
```

⚠️ `unique` is **not a validator**. It creates a database index, so a duplicate fails when *saving*, with an error whose `code` is `11000`. Handle that error and respond **409 Conflict**.

---

## 7. Using Mongoose in Express

```js
// server.js: connect FIRST, then start listening
import mongoose from 'mongoose';
import app from './app.js';

await mongoose.connect(process.env.MONGODB_URI);
console.log('✅ Connected to MongoDB');
app.listen(process.env.PORT ?? 3000);
```

```js
// a route
router.get('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new HttpError(404, 'Book not found');   // "abc" can't be an ObjectId, so it can't exist
  }
  const book = await Book.findById(req.params.id);
  if (!book) throw new HttpError(404, 'Book not found');
  res.json(book);
});
```

Turn Mongoose errors into good HTTP responses in your error handler:

```js
if (err.name === 'ValidationError') {
  // err.errors is an object: { title: { message: 'Title is required' }, ... }
  const details = Object.values(err.errors).map((e) => e.message);
  return res.status(400).json({ error: 'Validation failed', details });
}
if (err.name === 'CastError') {
  return res.status(400).json({ error: `Invalid ${err.path}` });
}
if (err.code === 11000) {
  return res.status(409).json({ error: 'That already exists' });
}
```

---

## 8. Security basics 🔒

- **Never commit** your connection string. Keep it in `.env`.
- **Don't pass user input straight into queries.** `Book.find(req.query)` lets a user send `?read[$ne]=x` and run operators you didn't intend. Build the filter yourself from specific, validated fields.
- **Escape user text before using it in a regex** (characters like `.` and `*` have special meanings):
  ```js
  const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  ```
- **Pick fields when creating/updating:** `Book.create({ title, author })`, not `Book.create(req.body)`. Otherwise someone could set fields like `isAdmin`.

---

## 🏋️ Exercises

Most of these are scripts you run against your Atlas database, watching the output. Exercise 02 is auto-checked.

**Before you start:** create your Atlas cluster and `.env` file (section 2).

Run every script **from the `11-mongodb-and-mongoose` folder** so it finds `.env`:

```bash
cd 11-mongodb-and-mongoose
node --env-file=.env exercises/01-connect/connect.js
```

| # | Exercise | Practices |
| - | -------- | --------- |
| 01 | [Connect](exercises/01-connect/) | Connecting with Mongoose, environment variables |
| 02 | [Schemas](exercises/02-schemas/) ✅ | Schemas, validation, defaults (auto-checked, no database needed) |
| 03 | [CRUD](exercises/03-crud/) | Create, read, update, delete |
| 04 | [Queries](exercises/04-queries/) | Filters, operators, sort, pagination, aggregation |
| 05 | [Relationships](exercises/05-relationships/) | References, `populate`, embedded documents |

## 🛠️ Project

**[Bookshelf API v2](project-bookshelf-api-v2/)**: connect your Bookshelf API from module 10 to MongoDB.

---

## ✅ You're done when you can...

- [ ] Explain databases, collections, documents, and `_id`
- [ ] Set up an Atlas cluster and connect safely using `.env`
- [ ] Define schemas with validation and defaults
- [ ] Create, read, update, and delete documents with Mongoose
- [ ] Filter, sort, and paginate queries
- [ ] Explain embedding vs referencing, and use `populate`
- [ ] Handle `ValidationError`, `CastError`, and duplicate key errors in Express
- [ ] Your Bookshelf API saves to MongoDB

Next up: **[12 · React Basics →](../12-react-basics/)**
