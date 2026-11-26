# 15 · Next Steps 🎓

You built and deployed a full-stack app with user accounts. **That's a huge deal.** Many people start learning to code and never get this far.

This module is about two things: **getting hired** and **what to learn next**. There's no fixed order here. Mix building, learning, and job hunting.

---

## 1. Polish your portfolio (do this first)

Employers look at your **GitHub** and **portfolio site** before they ever talk to you.

### Your GitHub profile
- [ ] A professional photo or avatar, your name, and a one-line bio ("Full-stack developer · React, Node, MongoDB")
- [ ] **Pin your best 3 to 6 repos** (capstone first!)
- [ ] A profile README: create a repo named exactly your username with a `README.md`. It shows at the top of your profile.
- [ ] Every pinned repo has a README with a **live link**, a **screenshot**, features, tech stack, and how to run it
- [ ] A green contribution graph (keep committing!)

### Your portfolio site (from module 04)
- [ ] Update it with your real projects: capstone, weather app, todo app
- [ ] Each project: screenshot, one-paragraph description, tech used, "Live" and "Code" buttons
- [ ] A short "About me" that tells your story. Career changers have great stories!
- [ ] Contact info, GitHub, LinkedIn

### Quality beats quantity
Three polished, working, deployed projects beat ten half-finished tutorial clones. **Recruiters click the live link.** Make sure it works, and that the first thing they see looks good.

---

## 2. Build something that's yours

Tutorials and guided projects teach you; **your own projects prove you can do it alone**. Pick something you or someone you know would actually use:

| Idea | You'd practice |
| ---- | -------------- |
| 🏋️ Workout logger with progress charts | Data modeling, charts |
| 🍳 Recipe box with ingredient search and shopping lists | Relationships, search |
| 🧾 Expense splitter for roommates/trips | Multiple users sharing data |
| 📚 Book club app with reviews and ratings | Ratings, aggregation |
| 🗓️ Appointment booking for a local business (barber, tutor) | Dates/times, availability |
| 🏀 Pickup game organizer (who's in tonight?) | Real-time-ish updates |
| 🐶 Pet care tracker (feeding, vet visits, reminders) | Reminders, schedules |
| 💬 Real-time chat | WebSockets (Socket.IO) |
| 🛒 Small e-commerce store | Cart, Stripe test payments |
| 🧑‍🏫 Flashcards with spaced repetition | Algorithms, scheduling |

**Tip:** make the first version tiny (one feature), deploy it, then add features one at a time. Shipping beats perfect.

---

## 3. What to learn next

You don't need all of these before applying for jobs. Pick based on the job postings you're interested in.

### 🟦 TypeScript (highest priority)
Most professional React/Node codebases use TypeScript: JavaScript with types that catch bugs before you run the code. Start with the [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html), then convert a small project. Vite has a `react-ts` template.

### ✅ Testing
You've *used* tests all course long. Now write them:
- Unit tests with **Vitest** (or `node:test`, which you already know!)
- Component tests with **React Testing Library** (look at module 12's test files)
- API tests: start your Express app on a random port and `fetch` it (look at module 10's tests), with **mongodb-memory-server** for a throwaway database
- End-to-end tests with **Playwright**

### ⚛️ Next.js
A React framework with file-based routing, server-side rendering, and API routes built in. Very popular in job postings. Everything you learned in modules 12 and 13 transfers.

### 🐘 SQL and PostgreSQL
Many companies use relational databases. Learn SQL basics (SELECT, JOIN, GROUP BY), then try PostgreSQL with an ORM like Prisma or Drizzle. It makes you much more versatile.

### 🎨 Tailwind CSS
A utility-first CSS framework used by many teams. Easy to pick up now that you know real CSS.

### 🧰 Professional tooling
- **ESLint and Prettier**: consistent code (you've been using Prettier already)
- **GitHub Actions**: run your tests automatically on every push (CI)
- **Docker basics**: package an app so it runs the same everywhere
- **Environment management, logging, and monitoring**

### 🧠 Computer science fundamentals
For interviews and for becoming a stronger developer: Big-O notation, arrays/hash maps/sets, stacks/queues, recursion, sorting, binary search, trees. Resources: [NeetCode](https://neetcode.io) (free roadmap and videos), [LeetCode](https://leetcode.com) (start with Easy problems), and the free *Grokking*-style explanations on YouTube.

📍 For the bigger picture, see the [Full Stack roadmap on roadmap.sh](https://roadmap.sh/full-stack).

---

## 4. Your resume

- **One page.** Clean, simple layout. A PDF named `FirstName-LastName-Resume.pdf`.
- **Top:** name, city, email, phone, GitHub, portfolio, LinkedIn.
- **Skills:** group them: *Languages* (JavaScript, HTML, CSS), *Front end* (React, React Router), *Back end* (Node.js, Express, REST APIs), *Database* (MongoDB, Mongoose), *Tools* (Git, GitHub, VS Code, Render).
- **Projects** (your most important section as a new developer). For each: name + live link, the tech, and 2 to 3 bullet points with **what you built and why it matters**:
  > **Job Tracker** · React, Node, Express, MongoDB · [live](https://...) · [code](https://...)
  > - Built a full-stack app for tracking job applications with secure cookie-based authentication and per-user data isolation
  > - Designed a REST API with filtering, search, and aggregated stats; validated input on client and server
  > - Deployed a single-service production build on Render with MongoDB Atlas
- **Experience:** previous jobs count! Highlight transferable skills: teamwork, problem-solving, customer service, leadership.
- **Education:** include this course ("Self-taught full-stack development, 2026: 300+ hours, 7 deployed projects").

Ask your brother to review it. He's read plenty of developer resumes.

---

## 5. Finding a job

### Where to look
- **LinkedIn Jobs, Indeed, Wellfound** (startups), **Built In** (tech jobs by city), company career pages
- Search terms: "junior developer", "junior full-stack", "associate software engineer", "front-end developer", "web developer", "apprenticeship", "entry level software engineer"
- Don't skip jobs that ask for "2 years experience". Postings are wish lists. If you match about 60%, apply.
- **Apprenticeships and internships** are great entry points, even if they pay less at first.
- Freelancing for small local businesses (restaurants, shops, nonprofits) builds real experience *and* references.

### Networking (seriously, it matters most)
- Most jobs are filled through people. Tell everyone you know that you're looking.
- Go to **local tech meetups** (search Meetup.com for JavaScript/React/Node groups near you). Show up, ask questions, learn names.
- Be helpful in online communities (Discord servers, forums). Answering beginners' questions is great practice.
- Post your projects on LinkedIn with a short write-up of what you learned. It's not bragging; it's showing your work.

### Track your applications
You built an app for this. **Use your Job Tracker!** 😄 Aim for steady volume (e.g. 5 to 10 thoughtful applications a week) and keep building in between.

---

## 6. Interview prep

Interviews for junior roles usually have 3 parts:

### 🗣️ Behavioral
"Tell me about yourself", "a time you were stuck", "a time you disagreed with someone". Use the **STAR** method (**S**ituation, **T**ask, **A**ction, **R**esult). Prepare 5 stories. Your learning journey and your capstone are great material.

### 💻 Technical questions
Be ready to explain, in your own words:
- `let` vs `const` vs `var`; `==` vs `===`; truthy/falsy
- Closures, callbacks, promises, `async`/`await`, the event loop
- `map`/`filter`/`reduce`; spread and destructuring
- What happens when you type a URL (module 01!)
- REST, HTTP methods, and status codes
- React: props vs state, why keys matter, `useEffect` and its dependency array, lifting state up
- How your login system works (from [auth-explained.md](../14-full-stack-capstone/auth-explained.md))
- SQL vs NoSQL; embedding vs referencing in MongoDB

### 🧩 Live coding
Usually an easy problem, like the module 05 challenges, or building a small component. Practice **talking out loud while you code**. Interviewers care more about how you think than about perfect code. It's okay to say "I'd look that up on MDN."

### 🧑‍💻 Take-home projects
Some companies give a small project. Treat it like your capstone: clean code, a README, and tests if you can.

**Always prepare questions to ask them:** "What does a typical day look like?", "How do you support junior developers?", "What would success look like in the first 90 days?"

---

## 7. Keep the habit going

- **Code a little every day**, even 30 minutes.
- **Read other people's code** on GitHub. You'll pick up patterns and tricks.
- **Teach what you learn**: write a blog post, explain a concept to a friend. Teaching is the fastest way to find gaps.
- **Contribute to open source**: start with documentation fixes or issues labeled `good first issue`.
- **Rest.** Burnout is real. Take breaks; your brain consolidates learning while you sleep.

---

## 💬 A final word

Every senior developer you'll ever meet was once exactly where you were on day one, confused by `undefined` and fighting with CSS centering. The difference between people who make it and people who don't usually isn't talent. **It's that they kept going.**

You've proven you can. Now go build things. 🚀
