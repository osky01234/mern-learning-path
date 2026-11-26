# 03 · HTTP Server

Build a small web server using **only** Node's built-in `http` module. No Express yet! Fill in `server.js`.

```bash
npm run check -- 09-node-and-npm/exercises/03-http-server
```

## Routes to build

| Method | URL | Response |
| ------ | --- | -------- |
| GET | `/` | `200`, plain text: `Welcome to my server!` |
| GET | `/api/time` | `200`, JSON: `{ "time": "<current time as an ISO string>" }` |
| GET | `/api/greet?name=Sam` | `200`, JSON: `{ "message": "Hello, Sam!" }` (no name → `Hello, stranger!`) |
| POST | `/api/echo` | `201`, JSON: whatever JSON was sent in the request body |
| anything else | | `404`, JSON: `{ "error": "Not found" }` |

## Try it in your browser

```bash
node 09-node-and-npm/exercises/03-http-server/start.js
```

Then visit http://localhost:3000, http://localhost:3000/api/time, and http://localhost:3000/api/greet?name=YourName. Press `Ctrl + C` in the terminal to stop the server.

## Tips

- `req.url` includes the query string (`/api/greet?name=Sam`). Parse it with `new URL(req.url, 'http://localhost')`, then use `.pathname` and `.searchParams.get('name')`.
- Two helpers are written for you: `sendJSON(res, status, data)` and `readBody(req)`. Read them and see if you can understand how they work.
- Notice how much manual work this is. Next module, Express does all of this for you!
