# 🌍 Deploying Your MERN App

Time to put your app on the internet! We'll use:

- **[MongoDB Atlas](https://www.mongodb.com/atlas)**: your database (you already have it, and the Free cluster tier is free forever)
- **[Render](https://render.com)**: runs your Express server, which also serves your built React app. Render has a free tier for web services, no credit card needed.

Hosting companies change their free plans from time to time. If something here doesn't match what you see, check their docs, or ask your brother. The overall steps are the same on any host.

---

## How production differs from development

| | Development | Production |
| - | ----------- | ---------- |
| React | Vite dev server (port 5173), hot reload | **Built** into static files (`client/dist`) by `vite build` |
| Express | Port 3000 | Whatever port Render gives it (`process.env.PORT`) |
| Connection | Vite proxies `/api` to Express | **Express serves both** the React files and `/api` |
| Env vars | `server/.env` | Render's **Environment** settings |
| Cookie | `secure: false` (plain http://localhost) | `secure: true` (Render gives you HTTPS automatically) |

One server, one URL: no CORS, and cookies just work.

---

## Step 1: Make sure your app is production-ready

### Express serves React in production

In `server/src/app.js`, **after** your API routes and the `/api` 404:

```js
if (process.env.NODE_ENV === 'production') {
  const clientDist = path.join(import.meta.dirname, '..', '..', 'client', 'dist');
  app.use(express.static(clientDist));
  // Any other GET returns index.html, so React Router can handle URLs like /applications/123/edit
  app.get('/{*splat}', (req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}
```

Without that last line, refreshing on `/applications/new` would give a 404, because there's no such file on the server; that route only exists inside React.

### Root `package.json` scripts

Render needs one command to build everything and one to start:

```json
{
  "engines": { "node": ">=22.22.0" },
  "scripts": {
    "build": "npm install --prefix server && npm install --include=dev --prefix client && npm run build --prefix client",
    "start": "npm start --prefix server"
  }
}
```

> 💡 Why `--include=dev`? Vite is a **dev** dependency of the client. In production (`NODE_ENV=production`), npm skips dev dependencies by default, and then the build fails with `vite: not found`.

### Server start script

`server/package.json` → `"start": "node src/server.js"` (no `--env-file` in production; Render provides the variables).

### Test a production build locally (optional but smart)

```bash
npm run build
cd server
NODE_ENV=production node --env-file=.env src/server.js
```

Open http://localhost:3000. You should see your React app served by Express. Try refreshing on an inner page.

---

## Step 2: Prepare MongoDB Atlas

1. **Network Access**: Render's free tier doesn't have fixed IP addresses, so make sure `0.0.0.0/0` (allow access from anywhere) is in your access list. Your database is still protected by the username and password.
2. **Connection string**: use the one from module 11, with your database name (e.g. `/job-tracker?`).
3. Optional but good practice: create a **separate database user** just for production.

---

## Step 3: Deploy on Render

1. Push your latest code to GitHub.
2. Sign up at **https://render.com** (signing in with GitHub is easiest).
3. Click **New +** → **Web Service** → connect your GitHub account → select your `job-tracker` repo.
4. Fill in the settings:

   | Setting | Value |
   | ------- | ----- |
   | Name | `job-tracker` (this becomes part of your URL) |
   | Region | One near you |
   | Branch | `main` |
   | Root Directory | *(leave empty)* |
   | Runtime / Language | **Node** |
   | Build Command | `npm run build` |
   | Start Command | `npm start` |
   | Instance Type | **Free** |

5. Under **Environment Variables**, add:

   | Key | Value |
   | --- | ----- |
   | `NODE_ENV` | `production` |
   | `MONGODB_URI` | your Atlas connection string |
   | `JWT_SECRET` | a **new** long random string (don't reuse your dev one) |

   Don't set `PORT`. Render sets it for you.

6. Click **Create Web Service**. Watch the logs: you'll see the build, then `✅ Connected to MongoDB` and `🚀 API running...`.
7. Open your URL: `https://job-tracker-xxxx.onrender.com`. **It's live!** 🎉

From now on, every `git push` to `main` **redeploys automatically**.

---

## Step 4: Test it like a user

- [ ] Register a new account on the live site
- [ ] Add, edit, filter, and delete applications
- [ ] Refresh on an inner page (like the edit page): it still works
- [ ] Log out and back in
- [ ] Try it on your phone
- [ ] `https://your-app.onrender.com/api/health` returns `{"status":"ok"}`

---

## Good to know about free tiers

- Render's free web services **go to sleep after about 15 minutes without traffic**. The next visitor waits up to a minute while it wakes up. That's fine for a portfolio, and worth a line in your README ("first load may take a moment").
- Atlas's free cluster has a storage limit (around 512 MB) and is plenty for portfolio projects.

---

## 🆘 Troubleshooting

| Problem | Likely cause and fix |
| ------- | -------------------- |
| Build fails: `vite: not found` | Dev dependencies weren't installed. Use `npm install --include=dev --prefix client` in the build script. |
| Logs: `Missing environment variable MONGODB_URI` | Add it under Render → your service → **Environment**, then redeploy. |
| Logs: `MongooseServerSelectionError` / timeout | Atlas **Network Access** doesn't allow Render. Add `0.0.0.0/0`. Also double-check the password in the connection string. |
| Logs: `bad auth` | Wrong database username/password in `MONGODB_URI`. |
| The page loads, but `/api` calls 404 | Check that the API routes are registered **before** the `/{*splat}` catch-all in `app.js`. |
| Refreshing an inner page shows "Not Found" | The `app.get('/{*splat}', ...)` fallback is missing, or `NODE_ENV` isn't `production`. |
| Login works, but you're immediately logged out | The cookie isn't being saved. Check `secure` (it must be `true` on HTTPS and `false` on localhost) and that requests go to the same origin. |
| A blank white page | Open the browser console. Usually a JavaScript error, or the `client/dist` path in `app.js` is wrong. |
| "Application failed to respond" | Make sure the server listens on `process.env.PORT`. |

**Always read the logs first** (Render → your service → **Logs**). The answer is almost always there.

---

## Bonus: a custom domain

Buy a domain (around $10 to $15 a year from registrars like Namecheap, Porkbun, or Cloudflare), then in Render → your service → **Settings** → **Custom Domains**, follow the instructions to point it at your app. Render handles the HTTPS certificate for you. `jobs.yourname.dev` looks great on a resume!
