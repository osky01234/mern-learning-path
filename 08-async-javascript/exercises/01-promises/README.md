# 01 · Promises

Create and combine promises. Fill in `promises.js`.

```bash
npm run check -- 08-async-javascript/exercises/01-promises
```

## Tips

- To make a promise: `return new Promise((resolve, reject) => { ... });`
- Call `resolve(value)` for success and `reject(new Error('...'))` for failure.
- `setTimeout(callback, ms)` is how you wait.
- For this exercise, use `.then()`, not `async`/`await`. That comes in exercise 02.
- If a test fails with "test timed out", you probably never called `resolve` or `reject`.
