# 02 · Destructuring and Spread

Practice the modern syntax you'll use constantly in React: destructuring, spread/rest, optional chaining (`?.`), and nullish coalescing (`??`). Fill in `destructuring.js`.

```bash
npm run check -- 06-javascript-intermediate/exercises/02-destructuring-and-spread
```

## Tips

- Several functions must **not mutate** their inputs. Spread (`...`) is your friend.
- For `getDisplayName`, think carefully about the difference between `??` and `||`. One of the tests is designed to catch it!
- For `updateCity`, remember spread is **shallow**. You need to spread at each level you change.
