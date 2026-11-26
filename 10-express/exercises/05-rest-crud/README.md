# 05 · REST CRUD

Build a complete **C**reate, **R**ead, **U**pdate, **D**elete API for todos, stored in memory. Fill in `app.js`.

This exercise uses a `createApp()` function instead of a single `app`, so every test gets a brand-new app with an empty todo list.

## Endpoints

| Method | Path | Success | Errors |
| ------ | ---- | ------- | ------ |
| GET | `/api/todos` | **200**, all todos. `?completed=true` or `?completed=false` filters them. | |
| GET | `/api/todos/:id` | **200**, the todo | **404** `{ "error": "Todo not found" }` |
| POST | `/api/todos` | **201**, the new todo `{ id, title, completed: false }` | **400** `{ "error": "Title is required" }` |
| PATCH | `/api/todos/:id` | **200**, the updated todo | **404** not found, **400** invalid data |
| DELETE | `/api/todos/:id` | **204**, no body | **404** not found |

### Rules
- Ids start at 1 and go up by 1. Never reuse an id, even after a delete.
- `title` is trimmed; it must be a non-empty string.
- `PATCH` can update `title` and/or `completed`:
  - if `title` is sent, it must be a non-empty string → otherwise **400** `{ "error": "Title must be a non-empty string" }`
  - if `completed` is sent, it must be a boolean (`true`/`false`, not `"true"`) → otherwise **400** `{ "error": "Completed must be true or false" }`
  - any other fields are ignored (you can't change the `id`!)

```bash
npm run check -- 10-express/exercises/05-rest-crud
```

Run it with `node --watch 10-express/exercises/05-rest-crud/server.js` and use `requests.http` to try every endpoint.

## Tips

- A small helper `findTodo(id)` saves repetition.
- Use `Object.hasOwn(body, 'completed')` or `body.completed !== undefined` to tell whether a field was sent.
