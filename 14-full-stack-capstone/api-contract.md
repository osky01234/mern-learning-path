# 📜 API Contract: Job Tracker

This is the "agreement" between your front end and back end. Build the server to match it exactly, and build the client to expect it. Teams write documents like this so front-end and back-end developers can work in parallel.

- Base URL: `/api` (in development, `http://localhost:3000/api`, or through the Vite proxy)
- All request and response bodies are JSON
- Authentication uses an **httpOnly cookie** named `token`, set by `register`/`login` and sent automatically by the browser
- Errors always look like `{ "error": "message" }`, sometimes with `"details": ["...", "..."]`

---

## Data shapes

### User

```json
{
  "_id": "665f1c2e9b1e8a3d4c5b6a7f",
  "name": "Ana Rivera",
  "email": "ana@example.com",
  "createdAt": "2026-11-25T18:00:00.000Z",
  "updatedAt": "2026-11-25T18:00:00.000Z"
}
```

The password is **never** included in any response.

### Application

```json
{
  "_id": "6660a1b2c3d4e5f6a7b8c9d0",
  "user": "665f1c2e9b1e8a3d4c5b6a7f",
  "company": "Acme Corp",
  "position": "Junior Full-Stack Developer",
  "status": "applied",
  "location": "Chicago, IL (hybrid)",
  "url": "https://jobs.acme.com/123",
  "salary": "$70k–$85k",
  "notes": "Referred by Jordan. Follow up on Dec 2.",
  "appliedAt": "2026-11-20T00:00:00.000Z",
  "createdAt": "2026-11-20T15:12:00.000Z",
  "updatedAt": "2026-11-22T09:30:00.000Z"
}
```

| Field | Type | Rules |
| ----- | ---- | ----- |
| `company` | string | **required**, trimmed, max 100 |
| `position` | string | **required**, trimmed, max 100 |
| `status` | string | one of `wishlist`, `applied`, `interview`, `offer`, `rejected`; default `wishlist` |
| `location` | string | optional, max 100, default `""` |
| `url` | string | optional; empty, or starts with `http://` or `https://` |
| `salary` | string | optional, max 50 (free text like "$70k–$85k") |
| `notes` | string | optional, max 2000 |
| `appliedAt` | date | optional (`"2026-11-20"` or `null`) |
| `user` | ObjectId | set by the **server** from the logged-in user, never from the request body |

---

## Auth endpoints

### `POST /api/auth/register`

Create an account and log in.

```json
// Request
{ "name": "Ana Rivera", "email": "ana@example.com", "password": "correct horse battery" }
```

| Status | When | Body |
| ------ | ---- | ---- |
| **201** | Created. Also sets the `token` cookie. | `{ "user": User }` |
| 400 | Validation failed | `{ "error": "Validation failed", "details": ["Password must be at least 8 characters"] }` |
| 409 | Email already registered | `{ "error": "An account with that email already exists" }` |

### `POST /api/auth/login`

```json
// Request
{ "email": "ana@example.com", "password": "correct horse battery" }
```

| Status | When | Body |
| ------ | ---- | ---- |
| **200** | Logged in. Sets the `token` cookie. | `{ "user": User }` |
| 400 | Email or password missing | `{ "error": "Email and password are required" }` |
| 401 | Wrong email **or** password (same message for both!) | `{ "error": "Invalid email or password" }` |

### `POST /api/auth/logout`

Clears the cookie. Works even if you're not logged in.

| Status | Body |
| ------ | ---- |
| **204** | (none) |

### `GET /api/auth/me` 🔒

Who is logged in? The React app calls this on page load.

| Status | Body |
| ------ | ---- |
| **200** | `{ "user": User }` |
| 401 | `{ "error": "Please log in" }` |

---

## Application endpoints 🔒

**Every** endpoint below requires the login cookie (401 otherwise) and only ever touches **the logged-in user's** applications.

### `GET /api/applications`

| Query param | Example | Effect |
| ----------- | ------- | ------ |
| `status` | `?status=interview` | Only that status (ignored if not a valid status) |
| `search` | `?search=acme` | Company, position, or location contains the text (case-insensitive) |
| `sort` | `?sort=company` | `newest` (default), `oldest`, `applied` (date applied, newest first), `company` (A–Z) |

| Status | Body |
| ------ | ---- |
| **200** | `{ "applications": [Application, ...] }` |

### `GET /api/applications/stats`

| Status | Body |
| ------ | ---- |
| **200** | `{ "total": 7, "byStatus": { "wishlist": 2, "applied": 3, "interview": 1, "offer": 1, "rejected": 0 } }` |

Every status is always present, even with a count of 0.

> ⚠️ Define this route **before** `/:id`, or Express will think "stats" is an id.

### `GET /api/applications/:id`

| Status | When | Body |
| ------ | ---- | ---- |
| **200** | Found | `{ "application": Application }` |
| 404 | Doesn't exist, **belongs to someone else**, or isn't a valid id | `{ "error": "Application not found" }` |

### `POST /api/applications`

```json
// Request (only company and position are required)
{
  "company": "Acme Corp",
  "position": "Junior Full-Stack Developer",
  "status": "applied",
  "appliedAt": "2026-11-20"
}
```

| Status | Body |
| ------ | ---- |
| **201** | `{ "application": Application }` |
| 400 | `{ "error": "Validation failed", "details": ["Company is required"] }` |

Any field not in the table above (like `user` or `_id`) is **ignored**.

### `PATCH /api/applications/:id`

Send only the fields that change:

```json
{ "status": "interview" }
```

| Status | Body |
| ------ | ---- |
| **200** | `{ "application": Application }` (the updated version) |
| 400 | Validation failed |
| 404 | Not found (or not yours) |

### `DELETE /api/applications/:id`

| Status | Body |
| ------ | ---- |
| **204** | (none) |
| 404 | Not found (or not yours) |

---

## Other

| Endpoint | Response |
| -------- | -------- |
| `GET /api/health` | `200 { "status": "ok" }` |
| Any other `/api/...` | `404 { "error": "Route not found" }` |
| Invalid JSON body | `400 { "error": "Invalid JSON" }` |
| Unexpected server error | `500 { "error": "Something went wrong on our end. Please try again." }` (the real error is only logged on the server) |
