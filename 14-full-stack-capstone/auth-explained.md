# 🔐 Authentication, Explained

Login systems feel like magic until you see the pieces. This guide explains every piece your capstone uses, and **why**. Read it before Milestone 3, and come back to it whenever something is confusing.

---

## Two different questions

- **Authentication** (*"who are you?"*): proving identity, which is what logging in does.
- **Authorization** (*"what are you allowed to do?"*): e.g. you can only edit **your own** applications.

You need both. Plenty of real-world security bugs come from checking the first and forgetting the second.

---

## Part 1: Storing passwords safely

### ❌ Never store plain-text passwords

If your database leaks (it happens to big companies all the time), every user's password is exposed. And because people reuse passwords, that means their email and bank accounts too.

### ✅ Store a *hash*

A **hash function** turns any input into a scrambled string. It's **one-way**: easy to compute, practically impossible to reverse.

```
"correct horse battery"  ──bcrypt──▶  "$2b$12$Kq3l9xY...Wm2"   (can't go backwards)
```

To check a login, you hash what they typed and compare the hashes. You never need the original password.

### Why bcrypt?

Regular hashes (like SHA-256) are designed to be **fast**, which is bad here: attackers can try billions of guesses per second. **bcrypt** is designed to be **slow** on purpose (the "cost" factor, e.g. `12`), and it automatically adds a random **salt** to each password, so two users with the same password get different hashes.

```js
import bcrypt from 'bcryptjs';

const hash = await bcrypt.hash('correct horse battery', 12);   // when registering
const ok = await bcrypt.compare('correct horse battery', hash); // when logging in → true
```

In the capstone, a Mongoose `pre('save')` hook hashes the password automatically, so it's impossible to forget:

```js
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;      // don't re-hash an already-hashed password!
  this.password = await bcrypt.hash(this.password, 12);
});
```

And `select: false` on the password field means queries **don't return it** unless you explicitly ask (`.select('+password')`, which you only do in the login route).

---

## Part 2: Staying logged in

HTTP is **stateless**: every request is independent, and the server doesn't remember the previous one. So after logging in, how does the server know the *next* request is from you?

The answer: after a successful login, the server gives the browser a **token**, and the browser sends it back with every request.

### JSON Web Tokens (JWT)

A JWT is a small, **signed** piece of text with three parts separated by dots:

```
eyJhbGciOiJIUzI1NiJ9 . eyJzdWIiOiI2NjVmMWMyZSIsImV4cCI6MTc2NH0 . 3q2-7Tf9...
       header                         payload                       signature
```

- **Payload:** data like `{ "sub": "665f1c2e...", "exp": 1764... }`, meaning "this token is about user 665f..., and it expires at this time". It's only base64-encoded, **not encrypted**, so anyone can read it. Never put secrets in it!
- **Signature:** created with your server's `JWT_SECRET`. If anyone changes even one character of the payload (say, to pretend to be another user), the signature no longer matches and `jwt.verify` throws.

```js
import jwt from 'jsonwebtoken';

const token = jwt.sign({ sub: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const payload = jwt.verify(token, process.env.JWT_SECRET);   // throws if tampered with or expired
```

> 🔑 `JWT_SECRET` must be long, random, and **secret**. Anyone who knows it can create valid tokens for any user. It lives in `.env` locally and in Render's environment variables in production.

### Where does the browser keep the token?

| Option | Pros | Cons |
| ------ | ---- | ---- |
| `localStorage` + an `Authorization: Bearer ...` header | Simple to understand, and common in tutorials | **Any JavaScript on the page can read it.** One XSS bug and attackers can steal it. |
| **httpOnly cookie** ✅ (what we use) | JavaScript **can't** read it, and the browser sends it automatically | Needs care with cross-site requests (solved by serving front and back end from one origin) |

Our cookie settings:

```js
res.cookie('token', token, {
  httpOnly: true,                 // invisible to JavaScript (document.cookie can't see it)
  sameSite: 'lax',                // not sent along with POSTs from other websites (CSRF protection)
  secure: isProduction,           // only sent over HTTPS in production
  maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days, in milliseconds
});
```

Because the React app and API share one origin (via the Vite proxy in development, and Express serving React in production), the browser attaches the cookie to every `fetch('/api/...')` **automatically**. Your React code never touches the token at all.

---

## Part 3: The whole flow

### Registering / logging in

```
React                           Express                              MongoDB
  │ POST /api/auth/login           │                                    │
  │ { email, password } ─────────▶ │ find user by email (+password) ──▶ │
  │                                │ ◀────────────────────── user doc   │
  │                                │ bcrypt.compare(password, hash)     │
  │                                │ ✔ sign JWT { sub: user._id }       │
  │ ◀──── 200 { user }             │                                    │
  │       Set-Cookie: token=eyJ... │                                    │
  │ (the browser stores the cookie)│                                    │
```

### Every request after that

```
React                           Express
  │ GET /api/applications          │
  │ Cookie: token=eyJ... ────────▶ │ requireAuth middleware:
  │   (sent automatically)         │   1. read req.cookies.token     (no token → 401)
  │                                │   2. jwt.verify(token, secret)  (invalid/expired → 401)
  │                                │   3. User.findById(payload.sub) (deleted user → 401)
  │                                │   4. req.user = user; next()
  │                                │ route handler:
  │                                │   Application.find({ user: req.user._id })
  │ ◀──── 200 { applications }     │
```

### Page refresh

React's state is wiped on refresh, but the cookie survives. So `AuthProvider` calls `GET /api/auth/me` when the app loads: 200 means "you're still logged in, here's your user", and 401 means "not logged in".

### Logging out

The server clears the cookie (`res.clearCookie('token', sameOptions)`). React sets `user` to `null`.

---

## Part 4: Authorization: only your own data

Authentication tells you **who** is asking. You still have to check **what they're asking for**:

```js
// ❌ WRONG: any logged-in user can read ANY application if they guess or copy an id
const application = await Application.findById(req.params.id);

// ✅ RIGHT: the application must ALSO belong to the logged-in user
const application = await Application.findOne({ _id: req.params.id, user: req.user._id });
if (!application) throw new HttpError(404, 'Application not found');
```

Return **404** (not 403) for other people's data, so you don't reveal that the id exists.

And when creating: set `user` from `req.user._id` on the **server**. Never trust a `user` field sent by the client.

---

## Part 5: Security checklist ✅

- [ ] Passwords hashed with bcrypt (never stored or logged in plain text)
- [ ] Password field has `select: false` and is removed from JSON responses
- [ ] Login returns the **same** error for "no such email" and "wrong password"
- [ ] `JWT_SECRET` is long, random, and only in environment variables
- [ ] Tokens expire (`expiresIn`)
- [ ] Cookie is `httpOnly`, `sameSite: 'lax'`, and `secure` in production
- [ ] Every application query filters by `user: req.user._id`
- [ ] Only allowed fields are copied from `req.body` (no `user`, `_id`, `isAdmin`...)
- [ ] 500 errors don't leak details to the client
- [ ] `.env` is in `.gitignore`
- [ ] Validation happens on the **server**, even though the client validates too (anyone can skip your React app and call the API directly with REST Client or curl!)

### Going further (stretch goals)

- Rate-limit `/api/auth/login` to slow down password guessing (`express-rate-limit`)
- "Forgot password" emails with one-time reset tokens
- Let users change their password (and check the old one first)
- Read the [OWASP Top 10](https://owasp.org/www-project-top-ten/): the most common web security risks

---

## 🧠 Explain it back (interview practice)

Try answering out loud:

1. Why do we hash passwords instead of encrypting them?
2. What's in a JWT, and why can't a user just edit theirs to become someone else?
3. Why is an httpOnly cookie safer than localStorage for a token?
4. A logged-in user changes the id in the URL to someone else's application. What stops them?
5. Why validate on the server if the React form already validates?
