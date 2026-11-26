# 03 · CRUD

Create, read, update, and delete books in your real database, using the `Book` model you built in exercise 02.

## Tasks

Fill in the numbered steps in `crud.js`, then run it from the `11-mongodb-and-mongoose` folder:

```bash
node --env-file=.env exercises/03-crud/crud.js
```

Run it as often as you like. Step 1 clears the `books` collection, so you always start fresh.

After it runs, open Atlas → **Browse Collections** (or the MongoDB VS Code extension) and look at your `books` collection. You'll see the documents you created, with `_id`, `createdAt`, and `updatedAt` added automatically.

## ✅ Checklist

- [ ] Created books with `Book.create` (one) and `Book.insertMany` (several)
- [ ] Found books with `find`, `findOne`, and `findById`
- [ ] Updated a book with `findByIdAndUpdate` and got the **new** version back
- [ ] Saw a validation error when saving bad data, and printed its messages
- [ ] Deleted a book and counted what's left
- [ ] Looked at the data in Atlas
