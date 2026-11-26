# 01 · How the Web Works

⏱️ About 3 hours · 🎯 Goal: understand the big picture before writing any code.

You're going to spend months building things for the web. This short module gives you the mental map so everything later has a place to fit.

---

## 1. Clients and servers: the restaurant analogy 🍽️

Think of a restaurant:

| Restaurant | The Web |
| ---------- | ------- |
| You, the customer | The **client** (your browser) |
| Your order | A **request** |
| The waiter | The **internet** / HTTP |
| The kitchen | The **server** |
| The pantry/fridge | The **database** |
| Your food | The **response** |

You (the client) don't walk into the kitchen. You ask for something, the kitchen prepares it (maybe grabbing ingredients from the pantry), and it comes back to you.

- A **client** is anything that *asks* for things: usually a browser, but also phone apps or other programs.
- A **server** is a computer running a program that *listens* for requests and *responds*. It's just a computer, often in a big data center.

---

## 2. What happens when you type a URL and press Enter?

Say you type `https://www.example.com/about`:

1. **DNS lookup.** Computers find each other by numbers called IP addresses (like `93.184.215.14`), not names. Your computer asks a DNS server, the internet's phone book: *"What's the IP address for www.example.com?"*
2. **Connect.** Your browser opens a connection to that IP address. The `s` in `https` means the connection is encrypted, so nobody in between can read it.
3. **Request.** Your browser sends an HTTP request:
   ```
   GET /about HTTP/1.1
   Host: www.example.com
   ```
4. **Server does its work.** The server figures out what you asked for. Maybe it reads a file, maybe it asks a database for data.
5. **Response.** The server sends back a response:
   ```
   HTTP/1.1 200 OK
   Content-Type: text/html

   <!DOCTYPE html><html>...the page...</html>
   ```
6. **Render.** Your browser reads the HTML, then makes *more* requests for the CSS, JavaScript, and images that the HTML mentions, and draws (renders) the page.

All of that usually happens in less than a second. 🤯

---

## 3. The anatomy of a URL

```
https://www.example.com:443/products/shoes?color=red&size=10#reviews
└─┬─┘   └──────┬──────┘└┬┘└──────┬─────┘└────────┬─────────┘└──┬──┘
protocol     domain   port     path         query string     fragment
```

| Part | Meaning |
| ---- | ------- |
| **Protocol** | How to talk: `https` (secure) or `http` |
| **Domain** | Which server (turned into an IP address by DNS) |
| **Port** | Which "door" on the server. Usually hidden: 443 for https, 80 for http. On your own computer you'll use ports like `3000` or `5173`. |
| **Path** | Which resource on that server |
| **Query string** | Extra options, as `key=value` pairs separated by `&` |
| **Fragment** | A spot on the page. Never sent to the server. |

When you build apps you'll constantly visit `http://localhost:3000`. **localhost** means "this computer." It's how you test servers you're running yourself.

---

## 4. HTTP: the language of the web

### Methods: what you want to do

| Method | Purpose | Example |
| ------ | ------- | ------- |
| `GET` | Read something | Load a page, get a list of books |
| `POST` | Create something | Sign up, add a new book |
| `PUT` / `PATCH` | Update something | Edit your profile |
| `DELETE` | Delete something | Remove a book |

### Status codes: how it went

| Range | Meaning | Common ones |
| ----- | ------- | ----------- |
| `2xx` | ✅ Success | `200 OK`, `201 Created`, `204 No Content` |
| `3xx` | ↪️ Go somewhere else | `301 Moved Permanently`, `304 Not Modified` |
| `4xx` | 🙋 **You** (the client) made a mistake | `400 Bad Request`, `401 Unauthorized` (not logged in), `403 Forbidden` (logged in but not allowed), `404 Not Found` |
| `5xx` | 💥 The **server** broke | `500 Internal Server Error`, `503 Service Unavailable` |

### Headers: extra information

Both requests and responses have **headers**: key–value metadata. For example, `Content-Type: application/json` says "the body is JSON."

---

## 5. Front end, back end, database

```
┌───────────────────────┐        HTTP         ┌───────────────────────┐      queries     ┌──────────────┐
│       FRONT END       │  ───── request ───▶ │       BACK END        │ ───────────────▶ │   DATABASE   │
│  (runs in the browser)│                     │  (runs on a server)   │                  │              │
│                       │  ◀──── response ─── │                       │ ◀─────────────── │              │
│  HTML, CSS, JS, React │      (often JSON)   │  Node.js + Express    │                  │   MongoDB    │
└───────────────────────┘                     └───────────────────────┘                  └──────────────┘
         R of MERN                                   N + E of MERN                             M of MERN
```

- **Front end** = everything the user sees and interacts with. It runs on *their* device.
  - **HTML**: the structure and content (headings, paragraphs, buttons)
  - **CSS**: the looks (colors, layout, fonts)
  - **JavaScript**: the behavior (what happens when you click)
  - **React**: a JavaScript library that makes building complex UIs much easier
- **Back end** = code on a server. It handles logins, checks rules ("can this user delete this?"), and talks to the database. Users can't see or change this code, which is why secrets live here.
- **Database** = where data is stored permanently.

A **full-stack developer** works on all three. That's you, soon. 😎

---

## 6. APIs and JSON

Not every response is a web page. Often the front end just needs **data**: a list of products, the weather, a user's profile. A server that sends data (instead of pages) is called an **API**.

APIs usually send data as **JSON** (JavaScript Object Notation), a text format that looks like JavaScript objects:

```json
{
  "name": "Ada Lovelace",
  "age": 36,
  "skills": ["math", "programming"],
  "isActive": true
}
```

**Try it now:** open these in your browser. They're real APIs returning JSON:

- https://api.github.com/users/octocat (a GitHub user's profile)
- https://jsonplaceholder.typicode.com/todos/1 (a fake todo item for practice)
- https://api.open-meteo.com/v1/forecast?latitude=41.88&longitude=-87.63&current=temperature_2m&temperature_unit=fahrenheit (the current temperature in Chicago)

In the MERN stack, your **React** front end will request JSON from your **Express** API, which reads and writes data in **MongoDB**.

---

## 7. 🧪 Hands-on: watch the web happen

1. Open Chrome or Edge and go to any website (try https://developer.mozilla.org).
2. Press **F12** to open DevTools → click the **Network** tab.
3. Refresh the page (**F5**).
4. Watch dozens of requests appear! Click on the first one (the HTML document) and look at:
   - **Headers** tab: the request method, URL, status code, and headers
   - **Response** tab: the raw HTML the server sent
5. Find a CSS file, a JavaScript file, and an image in the list. Notice each is a *separate request*.
6. Now visit https://jsonplaceholder.typicode.com/users with the Network tab open, and look at the response. That's JSON from an API.

---

## 8. Check your understanding

Try to answer out loud before peeking.

<details>
<summary>1. What's the difference between a client and a server?</summary>

A client *asks* for things (makes requests), usually a browser. A server *listens* for requests and sends back responses.
</details>

<details>
<summary>2. What does DNS do?</summary>

It translates human-friendly domain names (like `google.com`) into IP addresses that computers use to find each other.
</details>

<details>
<summary>3. You get a 404. Whose "fault" is it, and what does it mean?</summary>

It's a 4xx, so it's a client error: the thing you asked for wasn't found (wrong URL, or it was deleted).
</details>

<details>
<summary>4. Which HTTP method would you use to sign up a new user? To load a list of posts?</summary>

`POST` to create a new user. `GET` to read posts.
</details>

<details>
<summary>5. In <code>https://shop.com/search?q=hat&page=2</code>, what's the path and what's the query string?</summary>

Path: `/search`. Query string: `q=hat&page=2` (two parameters: `q` is `hat`, `page` is `2`).
</details>

<details>
<summary>6. Why do passwords and database logins live on the back end, never the front end?</summary>

Anything sent to the browser can be seen by the user (View Source, DevTools). Back-end code stays on the server where users can't read it.
</details>

<details>
<summary>7. Which part of MERN runs in the browser?</summary>

React. Node and Express run on the server, and MongoDB is the database.
</details>

---

## ✅ You're done when you can...

- [ ] Explain the restaurant analogy to someone else
- [ ] Describe what happens when you type a URL (DNS → request → response → render)
- [ ] Name 4 HTTP methods and 5 status codes
- [ ] Explain what an API and JSON are
- [ ] Find a request in the DevTools Network tab and read its status code

---

Next up: **[02 · Terminal & Git →](../02-terminal-and-git/)**
