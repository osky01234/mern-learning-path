# 03 · Error Handling

Throw, catch, and create your own errors. This is exactly how you'll validate data in your Express API later. Fill in `errors.js`.

```bash
npm run check -- 06-javascript-intermediate/exercises/03-error-handling
```

## Tips

- `throw new Error('message')` stops the function immediately.
- The tests check the error's **type** and **message**, so match the messages in the comments exactly (copy-paste them).
- `error instanceof ValidationError` checks what kind of error you caught.
- In a `catch` block, if the error isn't one you know how to handle, **re-throw it** with `throw error;`.
