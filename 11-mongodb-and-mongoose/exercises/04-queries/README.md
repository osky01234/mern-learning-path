# 04 · Queries

Ask your database interesting questions. `seed.js` loads 20 books into your database, then you'll write queries in `queries.js`.

## Steps

From the `11-mongodb-and-mongoose` folder:

```bash
# 1. Load the sample data (run it again any time to reset)
node --env-file=.env exercises/04-queries/seed.js

# 2. Run your queries
node --env-file=.env exercises/04-queries/queries.js
```

## The questions

Write one query for each. The expected answers are in the comments in `queries.js`, so you can check yourself.

1. All **fantasy** books (titles only)
2. Books published **after 2000**, newest first
3. The **top 3** highest-rated books
4. Books by **Tolkien or Rowling** (hint: `$in`)
5. Books with **"the"** anywhere in the title, ignoring case (hint: `$regex` with `$options: 'i'`)
6. **Page 2**, with 5 books per page, sorted by title A–Z (hint: `skip` and `limit`)
7. **How many** books haven't been read yet?
8. Just the `title` and `year` of **programming** books (hint: `select`)
9. Books published **between 1950 and 1999** that **have been read**
10. ⭐ Bonus: the **number of books per genre**, most first (hint: `aggregate` with `$group`)

## ✅ Checklist

- [ ] All 9 queries print the expected results
- [ ] Bonus aggregation works
- [ ] Tried at least one query of your own
