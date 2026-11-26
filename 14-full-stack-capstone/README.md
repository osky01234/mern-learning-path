# 14 · Full-Stack Capstone: Job Application Tracker 💼

⏱️ About 60 hours · 🎯 Goal: design, build, and **deploy** a complete MERN application with user accounts.

This is it: the project that ties everything together. You'll build **Job Tracker**, an app where people sign up, log in, and keep track of every job they apply for: company, role, status, dates, links, and notes.

Why this app? Because (1) it covers every core full-stack skill, (2) it's a great portfolio piece that employers instantly understand, and (3) **you'll actually use it** when you start your own job search. 😉

---

## 📄 Documents for this module

| Document | What's in it |
| -------- | ------------ |
| **This README** | The plan: features, structure, and 10 milestones |
| [api-contract.md](api-contract.md) | Every API endpoint: requests, responses, status codes. Your spec. |
| [auth-explained.md](auth-explained.md) | How passwords, tokens, and cookies work. **Read before Milestone 3.** |
| [deployment.md](deployment.md) | Putting your app on the internet (Render + MongoDB Atlas) |
| [requests.http](requests.http) | Ready-made requests for testing your API with REST Client |
| [Reference solution](../solutions/14-full-stack-capstone/job-tracker/) | A complete working version. Only peek after trying! |

---

## ✨ Features

### Must have (MVP)
- **Accounts:** sign up, log in, log out, and stay logged in after a refresh
- **Privacy:** users only ever see their own applications
- **Applications:** create, view, edit, and delete job applications with:
  - company *(required)*, position *(required)*
  - status: `wishlist` 💭, `applied` 📨, `interview` 🗣️, `offer` 🎉, `rejected` ❌
  - location, salary, link to the job posting, date applied, notes
- **Dashboard:** all your applications as cards, with a count per status
- **Filter** by status, **search** by company/position/location, and **sort**
- **Quick status change** right from the card
- **Good UX:** loading states, error messages, an empty state for new users, confirm before deleting, works on phones
- **Deployed** on the internet with a real URL

### Stretch goals (after the MVP works!)
Pick a few that excite you. Each one is a great talking point in interviews.
- 🌙 Dark mode (remember module 13's context + localStorage?)
- 📋 Kanban board view with columns per status (drag and drop is a fun challenge)
- 📊 A chart of applications per week
- ⏰ "Follow up" reminders: highlight applications with no update in 14 days
- 📤 Export to CSV
- 👥 Contacts per application (recruiter name, email)
- 🔒 Rate-limit login attempts (look up `express-rate-limit`)
- ✅ Automated tests: API tests with `node:test` + `mongodb-memory-server`, UI tests with Vitest + React Testing Library
- 🟦 Convert to TypeScript

---

## 🏗️ Architecture

```
                       Browser
   ┌──────────────────────────────────────────────────┐
   │  React app (Vite)                                │
   │  pages ─ components ─ AuthContext ─ api.js       │
   └───────────────────────┬──────────────────────────┘
                           │  fetch('/api/...')  + login cookie (automatic)
                           ▼
   ┌──────────────────────────────────────────────────┐
   │  Express API (Node)                              │
   │  /api/auth/*         register, login, logout, me │
   │  /api/applications/* CRUD + stats (protected)    │
   │  middleware: json, cookies, requireAuth, errors  │
   └───────────────────────┬──────────────────────────┘
                           │  Mongoose
                           ▼
   ┌──────────────────────────────────────────────────┐
   │  MongoDB Atlas: users, applications              │
   └──────────────────────────────────────────────────┘
```

- **In development**, Vite (port 5173) serves React and **proxies** `/api` to Express (port 3000). Two terminals.
- **In production**, Express serves the **built** React files *and* the API from **one** server, at one URL. No CORS headaches, and cookies just work.

### Project structure

```
job-tracker/                  ← its own Git repo, OUTSIDE this course repo
├── package.json              ← scripts to build & start everything (for deployment)
├── .gitignore
├── README.md                 ← your project's README (screenshots!)
├── server/
│   ├── package.json
│   ├── .env                  ← secrets (never commit!)
│   ├── .env.example
│   └── src/
│       ├── server.js         ← connect to MongoDB, then listen
│       ├── app.js            ← Express app: middleware, routes, errors
│       ├── config.js         ← reads and checks environment variables
│       ├── models/           ← User.js, Application.js
│       ├── routes/           ← auth.js, applications.js
│       ├── middleware/       ← requireAuth.js, errorHandler.js, notFound.js
│       └── utils/            ← HttpError.js, auth.js (tokens & cookies)
└── client/
    ├── package.json
    ├── vite.config.js        ← the /api proxy
    └── src/
        ├── main.jsx          ← BrowserRouter + AuthProvider
        ├── App.jsx           ← routes
        ├── api.js            ← fetch helper
        ├── constants.js      ← statuses, date formatting
        ├── context/          ← AuthContext.jsx
        ├── components/       ← Layout, ProtectedRoute, ApplicationCard, ApplicationForm, StatsBar, StatusBadge
        └── pages/            ← Dashboard, Login, Register, NewApplication, EditApplication, NotFound
```

---

## 🧭 The milestones

Work through these in order. Each ends with a **checkpoint**: don't move on until it works. **Commit after every milestone** (and more often!).

> 💡 Stuck? Re-read the module mentioned in the hint, check [getting-unstuck.md](../guides/getting-unstuck.md), and only then look at the matching file in the reference solution.

---

### Milestone 1: Plan and set up (≈ 3 h)

1. **Sketch the screens** on paper: login, register, dashboard, application form. Seriously, 15 minutes of sketching saves hours.
2. Read [api-contract.md](api-contract.md) end to end.
3. Create the project **outside** this course repo:
   ```bash
   cd ~/code
   mkdir job-tracker && cd job-tracker
   git init
   npm init -y
   ```
4. Create the server:
   ```bash
   mkdir server && cd server
   npm init -y
   npm install express mongoose bcryptjs jsonwebtoken cookie-parser helmet
   cd ..
   ```
   Add `"type": "module"` and `dev`/`start` scripts to `server/package.json` (see module 11's project).
5. Create the client:
   ```bash
   npm create vite@latest client -- --template react
   cd client
   npm install
   npm install react-router
   cd ..
   ```
6. Add a root `.gitignore` with `node_modules/`, `.env`, and `dist/`.
7. Commit, create a GitHub repo called `job-tracker`, and push.

✅ **Checkpoint:** your repo is on GitHub with `server/` and `client/` folders, and no `node_modules` committed.

---

### Milestone 2: Server skeleton and database (≈ 4 h)

1. In MongoDB Atlas, you can reuse your cluster. Use a new database name in the connection string: `.../job-tracker?retryWrites=...`
2. Create `server/.env` and `server/.env.example` with `PORT`, `MONGODB_URI`, and `JWT_SECRET`. Generate a secret with:
   ```bash
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```
3. Write `config.js` that reads the env variables and **throws a clear error** if one is missing.
4. Write `app.js` (`express.json()`, `cookieParser()`, `helmet()`, `GET /api/health`, a JSON 404 for unknown `/api` routes, error handler) and `server.js` (connect to MongoDB, *then* listen).
5. Copy your `HttpError` and error handler from module 11's project and extend it.

✅ **Checkpoint:** `npm run dev` in `server/` logs "Connected to MongoDB", and `GET http://localhost:3000/api/health` returns `{ "status": "ok" }`.

*Hints: modules 10 (structure, errors) and 11 (Mongoose, `.env`).*

---

### Milestone 3: Users and authentication (≈ 8 h)

📖 **Read [auth-explained.md](auth-explained.md) first.**

1. `models/User.js`: `name`, `email` (unique, lowercase, validated), `password` (min 8, `select: false`), timestamps.
   - A `pre('save')` hook that hashes the password with bcrypt **only if it changed**.
   - A `comparePassword(candidate)` method.
   - A `toJSON` transform that removes `password` (belt and braces!).
2. `utils/auth.js`: `signToken(userId)`, `verifyToken(token)`, `setAuthCookie(res, userId)`, `clearAuthCookie(res)`.
3. `routes/auth.js`: `register`, `login`, `logout`, `me` exactly as in the [API contract](api-contract.md).
4. `middleware/requireAuth.js`: read the cookie, verify the token, load the user into `req.user`, or throw 401.

✅ **Checkpoint** (use [requests.http](requests.http)):
- [ ] Register → 201 and a `Set-Cookie` header; the response has **no** password
- [ ] In Atlas, the stored password is a long hash starting with `$2`
- [ ] `GET /api/auth/me` returns you; after `logout`, it returns 401
- [ ] Wrong password and unknown email return the **same** 401 message
- [ ] Registering the same email twice → 409

---

### Milestone 4: Applications API (≈ 6 h)

1. `models/Application.js`: every field from the [contract](api-contract.md), including `user` (ObjectId, ref `User`, required) and the `status` enum.
2. `routes/applications.js`, all behind `requireAuth`:
   - `GET /` with `status`, `search`, and `sort` query parameters
   - `GET /stats` (hint: `aggregate` with `$match` on the user and `$group` by status)
   - `GET /:id`, `POST /`, `PATCH /:id`, `DELETE /:id`
3. 🔒 **Security rules:**
   - Every query includes `user: req.user._id`. Use `findOne({ _id, user })`, never just `findById`.
   - Someone else's application returns **404** (don't even admit it exists).
   - Only copy allowed fields from `req.body` (a `pickEditable` helper). Never let the client set `user`!

✅ **Checkpoint:**
- [ ] Create a few applications and list them; filters, search, and sort work
- [ ] Register a **second** user (a second REST Client file, or log out and in). They see **none** of the first user's applications, and get 404 when requesting one by id
- [ ] Invalid data (missing company, bad status, bad URL) → 400 with `details`

---

### Milestone 5: React app, routing, and layout (≈ 5 h)

1. Clean out Vite's demo content.
2. Add the `/api` proxy to `vite.config.js` (module 13, section 8).
3. Write `api.js` (the same helper as module 13, exercise 06).
4. Set up `BrowserRouter` in `main.jsx` and the routes in `App.jsx`, with a `Layout` (navbar + `<Outlet />`) and placeholder pages.
5. Write `constants.js` with the statuses (value, label, emoji).
6. Basic styles: decide on a color palette and fonts now (module 04!).

✅ **Checkpoint:** with both servers running, you can click between placeholder pages, and the browser's back button works.

---

### Milestone 6: Sign up, log in, log out (≈ 6 h)

1. `context/AuthContext.jsx`: `user`, `loading`, `login()`, `register()`, `logout()`. On mount, call `GET /api/auth/me` to find out if someone's already logged in.
2. `LoginPage` and `RegisterPage` with validation and server error messages. Logged-in users visiting them get redirected to the dashboard.
3. `ProtectedRoute`: shows "Loading..." while checking, redirects to `/login` if logged out (remembering where they wanted to go), otherwise renders `<Outlet />`.
4. Navbar shows the user's name and a Log out button when logged in.

✅ **Checkpoint:**
- [ ] Register → you land on the dashboard
- [ ] **Refresh the page: you're still logged in** (the cookie + `/me` at work!)
- [ ] Log out → visiting `/` sends you to `/login`
- [ ] Open DevTools → Application → Cookies: you see `token`, marked **HttpOnly**. Try `document.cookie` in the console: the token isn't there. That's the point!

---

### Milestone 7: Dashboard and CRUD (≈ 8 h)

1. `DashboardPage`: load applications, show them as `ApplicationCard`s, with loading, error, and empty states.
2. `ApplicationForm`: a reusable controlled form used by both the New and Edit pages (one `handleChange` using each input's `name`).
3. `NewApplicationPage` → POST, then navigate to the dashboard.
4. `EditApplicationPage` → load by id, then PATCH. (Tip: `<input type="date">` needs `YYYY-MM-DD`, so `appliedAt.slice(0, 10)`.)
5. Delete from the card, with a `window.confirm` first.

✅ **Checkpoint:** you can add, view, edit, and delete applications, and everything survives a refresh.

---

### Milestone 8: Filters, search, stats (≈ 5 h)

1. `StatsBar`: one button per status with its count (from `/api/applications/stats`). Clicking filters the list.
2. A search box and a sort dropdown.
3. Keep `status`, `search`, and `sort` in the **URL** with `useSearchParams` (module 13), so filters survive a refresh and can be bookmarked.
4. A status dropdown on each card for quick updates (PATCH just `{ status }`), and refresh the stats afterwards.
5. Don't send a request on every keystroke: wait ~250ms after the user stops typing (a timeout in your effect, cleared in the cleanup).

✅ **Checkpoint:** filtering, searching, and sorting all work together, and the counts update when you change a status.

---

### Milestone 9: Polish (≈ 6 h)

Go through this list like a QA tester:
- [ ] Every request has a loading state and a friendly error message
- [ ] Buttons are disabled while saving ("Saving...")
- [ ] New users see a welcoming empty state with a big "Add your first application" button
- [ ] Works on a phone (DevTools device toolbar): no sideways scrolling, tappable buttons
- [ ] Keyboard only: you can tab through everything and see where focus is
- [ ] Every input has a label
- [ ] A 404 page for unknown URLs
- [ ] A page title and favicon (`index.html`)
- [ ] No errors or warnings in the browser console or server logs
- [ ] Code cleanup: remove `console.log`s, delete unused files, consistent naming

---

### Milestone 10: Ship it! 🚀 (≈ 5 h)

1. Follow [deployment.md](deployment.md) to put it live on Render with MongoDB Atlas.
2. Write a great `README.md` for the project:
   - What it is (one sentence) + a **live demo link**
   - A **screenshot** or GIF
   - Features
   - Tech stack
   - How to run it locally
   - What you learned / what you'd do next
3. Add it to your portfolio site and pin the repo on your GitHub profile.
4. Send the link to your brother and your friends. Celebrate. 🎉 **You're a full-stack developer.**

The [reference solution's README](../solutions/14-full-stack-capstone/job-tracker/README.md) is a good template.

---

## 🧪 Running the reference solution

Curious how it all fits together? Run the reference app:

```bash
cd solutions/14-full-stack-capstone/job-tracker
npm run install-all
cp server/.env.example server/.env      # then fill in MONGODB_URI and JWT_SECRET
npm run dev:server                      # terminal 1
npm run dev:client                      # terminal 2 → http://localhost:5173
```

---

## ✅ You're done when...

- [ ] All 10 milestones are complete
- [ ] It's live on the internet and you've shared the link
- [ ] The repo has a README with a screenshot
- [ ] You can explain how login works, from the password field to the database and back, in your own words. (This **will** come up in interviews!)

Next up: **[15 · Next Steps →](../15-next-steps/)**
