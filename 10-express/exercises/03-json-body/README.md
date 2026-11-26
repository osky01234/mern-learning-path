# 03 · JSON Body

Accept data from clients with `express.json()` and `req.body`, and validate it. Fill in `app.js`.

| Method | Path | Body | Response |
| ------ | ---- | ---- | -------- |
| POST | `/echo` | any JSON | **200**, the same JSON back |
| POST | `/users` | `{ "name": "Sam", "email": "sam@example.com" }` | **201** `{ "id": 1, "name": "Sam", "email": "sam@example.com" }` |
| GET | `/users` | | **200**, every user created so far |

### Validation for `POST /users` (check in this order)
1. `name` missing, not a string, or only spaces → **400** `{ "error": "Name is required" }`
2. `email` missing or doesn't contain `@` → **400** `{ "error": "A valid email is required" }`
3. Store the **trimmed** name and the email in **lowercase**
4. Ids start at 1 and go up by 1
5. Ignore any extra fields the client sends (only save `id`, `name`, `email`)

```bash
npm run check -- 10-express/exercises/03-json-body
```

## Try it with REST Client

Run `node --watch 10-express/exercises/03-json-body/server.js`, then open `requests.http` in this folder and click **Send Request** above each request.

## Tips

- Without `app.use(express.json())`, `req.body` is `undefined`.
- Even *with* it, a request without a JSON body leaves `req.body` as `undefined`. Use `req.body ?? {}`.
- Never save the whole `req.body` blindly: a client could send `{ "name": "Sam", "isAdmin": true }`! Pick out only the fields you want.
