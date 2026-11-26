# 💼 Job Tracker

Keep every job application in one place: track where you applied, what stage you're at, and what to follow up on.

**🔗 Live demo:** https://your-app.onrender.com *(replace with your link. The first load may take up to a minute while the free server wakes up.)*

![Screenshot of the Job Tracker dashboard](docs/screenshot.png)
*(Take a screenshot of your dashboard, save it as `docs/screenshot.png`, and it'll show up here.)*

---

## ✨ Features

- 🔐 Sign up and log in (passwords hashed with bcrypt, sessions in secure httpOnly cookies)
- 📝 Create, edit, and delete job applications
- 🏷️ Track status: Wishlist → Applied → Interview → Offer / Rejected
- 🔎 Filter by status, search by company/position/location, and sort, with filters saved in the URL
- 📊 A count of applications per status
- ⚡ Quick status changes right from each card
- 📱 Responsive design that works on phones
- 🛡️ Every user only ever sees their own data

## 🧰 Tech stack

| Layer | Tech |
| ----- | ---- |
| Front end | React 19, React Router, Vite, plain CSS |
| Back end | Node.js, Express 5 |
| Database | MongoDB Atlas with Mongoose |
| Auth | bcrypt password hashing, JWT in an httpOnly cookie |
| Hosting | Render (one service serves both the API and the React build) |

## 🏗️ How it's built

```
client/   React app (pages, components, AuthContext, a small fetch helper)
server/   Express API (auth + applications routes, Mongoose models, middleware)
```

- In development, Vite proxies `/api` requests to Express, so both run as if they were one site.
- In production, Express serves the built React app *and* the API from a single URL.

## 🚀 Run it locally

You'll need Node.js 22+ and a MongoDB connection string (a free MongoDB Atlas cluster works great).

```bash
git clone https://github.com/YOUR-USERNAME/job-tracker.git
cd job-tracker
npm run install-all

cp server/.env.example server/.env
# open server/.env and fill in MONGODB_URI and JWT_SECRET

npm run dev:server    # terminal 1 → API on http://localhost:3000
npm run dev:client    # terminal 2 → app on http://localhost:5173
```

## 📡 API overview

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/me` | The current user |
| GET | `/api/applications` | List (with `status`, `search`, `sort`) |
| GET | `/api/applications/stats` | Counts per status |
| GET | `/api/applications/:id` | One application |
| POST | `/api/applications` | Create |
| PATCH | `/api/applications/:id` | Update |
| DELETE | `/api/applications/:id` | Delete |

## 💡 What I learned

*(Write this section yourself! For example: designing a REST API, how cookie-based auth works, protecting routes on both the server and the client, deploying a full-stack app...)*

## 🔮 What's next

- [ ] Kanban board view
- [ ] Follow-up reminders
- [ ] Export to CSV
- [ ] Automated tests

---

Built by **Your Name** · [Portfolio](https://your-portfolio.example) · [LinkedIn](https://linkedin.com/in/you)
