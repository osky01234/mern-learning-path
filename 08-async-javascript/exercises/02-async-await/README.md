# 02 · Async / Await

`fakeApi.js` pretends to be a slow server with users, posts, and comments. Each call takes about 100ms, just like a real network request. Use it to practice `async`/`await`. Fill in `asyncAwait.js`.

```bash
npm run check -- 08-async-javascript/exercises/02-async-await
```

## The fake API

```js
await getUser(1);          // → { id: 1, name: 'Ana', email: 'ana@example.com' }
await getUser(99);         // ❌ rejects: Error('User 99 not found')
await getPostsByUser(1);   // → [{ id: 101, userId: 1, title: '...' }, ...]
await getComments(101);    // → [{ id: 1, postId: 101, text: '...' }, ...]
```

Open `fakeApi.js` to see all the data.

## Tips

- Mark your functions `async` and use `await` on every fake API call.
- One test checks that `getUserNames` runs requests **in parallel**. If it's slow, you're awaiting inside a loop. Use `Promise.all`.
- `try { ... } catch (error) { ... }` handles rejected promises when you use `await`.
