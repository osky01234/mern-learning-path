# 02 · Params and Query

Read data from the URL with `req.params` and `req.query`. Fill in `app.js`.

| Method | Path | Response |
| ------ | ---- | -------- |
| GET | `/greet/:name` | `{ "message": "Hello, Sam!" }` |
| GET | `/add?a=2&b=3` | `{ "result": 5 }`. If `a` or `b` is missing or not a number: **400** `{ "error": "a and b must be numbers" }` |
| GET | `/users` | All users. With `?city=chicago`, only users in that city (**case-insensitive**) |
| GET | `/users/:id` | The user with that id, or **404** `{ "error": "User not found" }` |

```bash
npm run check -- 10-express/exercises/02-params-and-query
```

## Tips

- Params and query values are **always strings**: `req.params.id` is `'2'`, not `2`. Convert with `Number()`.
- `Number('abc')` is `NaN`, and `Number('')` is `0`! Check for missing values separately. `Number.isNaN()` helps.
- Use `return res.status(400).json(...)` so the function stops after sending the error.
