# 🚀 MERN Learning Path: Zero to Full-Stack Developer

Welcome! This repository is your **complete, step-by-step path** from "I've never written code" to "I built and deployed a full-stack web app."

You'll learn the **MERN stack**, one of the most popular ways to build web apps:

| Letter | Technology | What it does | Where it runs |
| ------ | ---------- | ------------ | ------------- |
| **M** | MongoDB | Stores your app's data (users, posts, etc.) | Database (in the cloud) |
| **E** | Express | Handles requests and sends back data | Server |
| **R** | React | Builds the screens people click on | Browser |
| **N** | Node.js | Lets JavaScript run outside the browser | Server |

The best part: **it's all JavaScript.** Learn one language, build the whole thing.

---

## 🗺️ The Path

Work through these **in order**. Each module builds on the one before it.

| # | Module | You'll learn to... | Time* |
| - | ------ | ------------------ | ----- |
| 00 | [Setup](00-setup/) | Install your tools and push this repo to your own GitHub | 3 h |
| 01 | [How the Web Works](01-how-the-web-works/) | Explain what happens when you type a URL | 3 h |
| 02 | [Terminal & Git](02-terminal-and-git/) | Move around with commands and save your work with Git | 8 h |
| 03 | [HTML](03-html/) | Build the structure of a web page | 12 h |
| 04 | [CSS](04-css/) | Make pages look good on phones and desktops | 30 h |
| 05 | [JavaScript Basics](05-javascript-basics/) | Write real programs: variables, loops, functions | 40 h |
| 06 | [JavaScript Intermediate](06-javascript-intermediate/) | Work with data like a pro | 30 h |
| 07 | [DOM & Events](07-dom-and-events/) | Make web pages interactive | 25 h |
| 08 | [Async JavaScript](08-async-javascript/) | Fetch live data from the internet | 15 h |
| 09 | [Node & npm](09-node-and-npm/) | Run JavaScript on your computer, not just the browser | 15 h |
| 10 | [Express](10-express/) | Build your own API (a back end) | 20 h |
| 11 | [MongoDB & Mongoose](11-mongodb-and-mongoose/) | Save data in a real database | 20 h |
| 12 | [React Basics](12-react-basics/) | Build user interfaces from components | 30 h |
| 13 | [React Intermediate](13-react-intermediate/) | Routing, data fetching, shared state | 30 h |
| 14 | [Full-Stack Capstone](14-full-stack-capstone/) | Build and deploy a complete MERN app with logins | 60 h |
| 15 | [Next Steps](15-next-steps/) | Portfolio, job search, and what to learn next | ongoing |

\* *Rough hours for a total beginner. Everyone is different, so don't stress if you're slower or faster. At ~10 hours a week, expect around 8 months. At ~20 hours a week, around 4 months.*

👉 **Track your progress in [ROADMAP.md](ROADMAP.md).** It has a checkbox for every lesson, exercise, and project.

---

## 📦 What you'll build

By the end, your GitHub will have real projects to show off:

1. **Recipe page** (HTML)
2. **Personal portfolio site** (HTML + CSS)
3. **Todo app** that remembers your tasks (JavaScript + DOM)
4. **Weather app** with live data (async JavaScript + a real API)
5. **Expense tracker** for the command line (Node.js)
6. **Bookshelf API** (Express + MongoDB)
7. **Job Application Tracker**: a full MERN app with sign-up/login, deployed live on the internet (capstone)

---

## 🧭 How each module works

Every module folder has the same layout:

```
05-javascript-basics/
├── README.md        ← 📖 The lesson. Start here. Read it and TYPE the examples yourself.
├── exercises/       ← 🏋️ Practice problems, from easy to harder
│   └── 01-.../
│       ├── README.md      ← What to do
│       ├── something.js   ← Where you write your code
│       └── something.test.js  ← Automated checks (don't edit these!)
└── project-.../     ← 🛠️ A bigger build that pulls it all together (not every module has one)
```

### The learning loop

1. **Read** the module's `README.md`. Type every example yourself. Don't copy-paste. Typing builds muscle memory.
2. **Do the exercises** in order. Most have automated checks:
   ```bash
   npm run check -- 05-javascript-basics/exercises/01-variables-and-operators
   ```
   You'll see ✅ for passing checks and ❌ with a hint for failing ones.
3. **Build the project** for that module (if it has one).
4. **Commit and push** your work to GitHub (you'll learn how in module 02).
5. **Tick the box** in [ROADMAP.md](ROADMAP.md).

### See how far you've come

```bash
npm run progress
```

This runs every auto-checked exercise and shows a scoreboard, plus what to work on next.

---

## 🔑 Solutions

Every exercise and project has a full solution in the [`solutions/`](solutions/) folder. It mirrors the main folder layout, so the solution for `05-javascript-basics/exercises/03-conditionals` is in `solutions/05-javascript-basics/exercises/03-conditionals`.

**The rule:** only open a solution after you've **(1)** really tried for at least 30 minutes and **(2)** followed the steps in [getting-unstuck.md](guides/getting-unstuck.md). Struggling is where the learning happens. If you peek too early, you rob yourself of it.

After you solve something, **do** compare your answer to the solution. There's usually more than one right way, and seeing another way teaches you a lot.

---

## 🧠 Ten rules for learning to code

1. **Consistency beats intensity.** 1 hour every day is better than 7 hours on Sunday.
2. **Type it, don't paste it.** Your fingers need to learn too.
3. **Break things on purpose.** Change the code and see what happens. You can't hurt anything.
4. **Read the error message.** Errors are hints, not insults. They usually tell you the file and line number.
5. **The 20-minute rule.** Stuck for 20 minutes? Follow the steps in [getting-unstuck.md](guides/getting-unstuck.md).
6. **Use AI as a tutor, not a ghostwriter.** Ask it to *explain*, not to *do it for you*. See [using-ai-while-learning.md](guides/using-ai-while-learning.md).
7. **Commit every day.** A green GitHub contribution graph is motivating *and* impresses employers.
8. **Build things you care about.** After each project, make it yours. Change it, add a feature.
9. **Feeling lost is normal.** Every developer feels it, even after 10 years. It means you're learning.
10. **Ask for help.** You have a brother who's a professional frontend engineer. Use him! 😉

---

## 📚 Guides

| Guide | When to read it |
| ----- | --------------- |
| [Getting unstuck](guides/getting-unstuck.md) | Whenever you're stuck (bookmark it!) |
| [Using AI while learning](guides/using-ai-while-learning.md) | Before you ask ChatGPT/Claude for help |
| [Glossary](guides/glossary.md) | When you hit a word you don't know |
| [Resources](guides/resources.md) | Free docs, videos, and practice sites |

---

## ⚡ Quick start

New here? Go to **[00-setup](00-setup/)** and follow it step by step. It walks you through installing everything on Windows and getting this repo onto your own GitHub account.

Let's go! 💪
