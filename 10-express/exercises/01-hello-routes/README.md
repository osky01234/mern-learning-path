# 01 · Hello Routes

Your first Express routes! Fill in `app.js`.

| Method | Path | Response |
| ------ | ---- | -------- |
| GET | `/` | Text: `Hello from Express!` |
| GET | `/about` | JSON: `{ "name": "My First API", "version": "1.0.0" }` |
| GET | `/status` | JSON: `{ "ok": true, "uptime": <process.uptime()> }` |
| GET | `/teapot` | Status **418** with the text `I'm a teapot` ([it's a real status code](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/418) ☕) |
| GET | `/old-about` | Redirects to `/about` (`res.redirect('/about')`) |

```bash
npm run check -- 10-express/exercises/01-hello-routes
```

Try it in the browser:

```bash
node --watch 10-express/exercises/01-hello-routes/server.js
```

Then open http://localhost:3000/about. Open the DevTools **Network** tab and visit `/teapot` to see the 418 status. Visit `/old-about` and watch the redirect happen.
