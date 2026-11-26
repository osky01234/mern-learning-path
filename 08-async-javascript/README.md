# 08 · Async JavaScript

⏱️ About 15 hours · 🎯 Goal: work with things that take time, like timers and fetching live data from APIs.

Almost everything interesting in web development is **asynchronous**: loading data from a server, reading a file, querying a database. This module teaches you how JavaScript handles waiting.

---

## 1. Synchronous vs asynchronous

**Synchronous** code runs line by line; each line waits for the previous one to finish.

```js
console.log('1');
console.log('2');
console.log('3');
// 1, 2, 3
```

But some things take time, like a network request (maybe 500ms) or a timer. If JavaScript just *stopped and waited*, the whole page would freeze. So instead it says *"start this, and call me back when it's done"* and keeps going:

```js
console.log('1');
setTimeout(() => console.log('2'), 1000);   // run this function after 1000ms
console.log('3');
// 1, 3, ...(1 second later)... 2
```

### The event loop (simplified)

JavaScript does **one thing at a time**. Slow tasks (timers, network, files) are handed off to the browser or Node, which do the waiting. When a task finishes, its callback goes into a **queue**. Whenever JavaScript is free, it takes the next callback from the queue and runs it.

```
  Your code ──▶ Call stack (runs one thing at a time)
                     │  "start a timer / fetch this"
                     ▼
               Browser / Node (does the waiting)
                     │  "done!"
                     ▼
               Task queue ──▶ back to the call stack when it's free
```

That's why `'2'` printed last, even with `setTimeout(..., 0)`!

---

## 2. Callbacks (the old way)

Originally, async code used callbacks:

```js
getUser(1, (user) => {
  getPosts(user.id, (posts) => {
    getComments(posts[0].id, (comments) => {
      console.log(comments);   // 😵 "callback hell": deeper and deeper nesting
    });
  });
});
```

This gets unreadable fast, and handling errors at each level is painful. **Promises** fixed this.

---

## 3. Promises

A **Promise** is an object representing a value that isn't ready **yet**. It's like a restaurant buzzer: you get it now, and it buzzes later with your food (or with bad news).

A promise is always in one of three states:
- **pending**: still waiting
- **fulfilled** (resolved): success, here's the value
- **rejected**: failed, here's the error

### Using promises: `.then()` and `.catch()`

```js
fetch('https://api.github.com/users/octocat')   // returns a Promise
  .then((response) => response.json())          // also returns a Promise
  .then((user) => console.log(user.name))       // runs when that resolves
  .catch((error) => console.error('Failed:', error))   // runs if ANY step fails
  .finally(() => console.log('Done either way'));
```

Each `.then` returns a new promise, so they chain in a flat line instead of nesting.

### Creating promises

You'll mostly *use* promises that libraries give you, but you can make your own:

```js
function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function checkAge(age) {
  return new Promise((resolve, reject) => {
    if (age >= 18) resolve('Welcome!');
    else reject(new Error('Too young'));
  });
}

wait(1000).then(() => console.log('One second later'));
```

`Promise.resolve(value)` and `Promise.reject(error)` create already-settled promises.

---

## 4. async / await (the modern way) ⭐

`async`/`await` lets you write async code that **reads like normal, top-to-bottom code**:

```js
async function showUser() {
  const response = await fetch('https://api.github.com/users/octocat');
  const user = await response.json();
  console.log(user.name);
}
```

- `async` before a function means it **always returns a promise**.
- `await` pauses *that function* (not the whole program!) until the promise settles, then gives you the value.
- You can only use `await` inside an `async` function (or at the top level of a module).

### Errors: try / catch

```js
async function showUser() {
  try {
    const response = await fetch('https://api.github.com/users/octocat');
    const user = await response.json();
    console.log(user.name);
  } catch (error) {
    console.error('Something went wrong:', error.message);
  } finally {
    hideLoadingSpinner();
  }
}
```

### Sequential vs parallel

```js
// 🐢 Sequential: each waits for the previous one. Total ≈ 3 seconds if each takes 1s.
const a = await getUser(1);
const b = await getUser(2);
const c = await getUser(3);

// 🚀 Parallel: start all at once, then wait for all. Total ≈ 1 second.
const [x, y, z] = await Promise.all([getUser(1), getUser(2), getUser(3)]);

// Use sequential only when a step NEEDS the previous result:
const user = await getUser(1);
const posts = await getPosts(user.id);   // needs user.id
```

| Combinator | Resolves when... | Rejects when... |
| ---------- | ---------------- | --------------- |
| `Promise.all([...])` | **all** succeed (array of results) | **any** fails |
| `Promise.allSettled([...])` | all finish, success or not (array of `{ status, value/reason }`) | never |
| `Promise.race([...])` | the **first** one settles (success or failure) | the first one fails |
| `Promise.any([...])` | the first one **succeeds** | all fail |

### A common mistake: forgetting `await`

```js
const user = getUser(1);       // ❌ user is a Promise, not the user!
console.log(user.name);        // undefined

const user2 = await getUser(1);  // ✅
```

If you ever see `Promise { <pending> }` in your logs, you forgot an `await`.

---

## 5. fetch: talking to APIs

`fetch(url)` makes an HTTP request and returns a promise for a **Response**.

### GET (reading data)

```js
async function getTodo(id) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);

  if (!response.ok) {                       // ⚠️ fetch does NOT throw on 404 or 500!
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();                   // parse the body as JSON (also returns a promise)
}
```

> ⚠️ **Gotcha:** `fetch` only rejects when the network itself fails (offline, DNS error). A `404 Not Found` or `500 Server Error` still *resolves*. **Always check `response.ok`** (true for status 200 to 299).

### POST (sending data)

```js
async function createTodo(title) {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },   // "I'm sending JSON"
    body: JSON.stringify({ title, completed: false }),  // the body must be a string
  });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return response.json();
}
```

`PUT`, `PATCH`, and `DELETE` work the same way. Just change `method`. You'll write the server side of these in module 10!

### Building URLs with query parameters

```js
const params = new URLSearchParams({ name: 'New York', count: 5 });
const url = `https://geocoding-api.open-meteo.com/v1/search?${params}`;
// ...search?name=New+York&count=5  (spaces and special characters are encoded for you)
```

### Loading and error states in the UI

Users need feedback while waiting:

```js
async function loadWeather(city) {
  statusEl.textContent = 'Loading...';
  try {
    const data = await getWeather(city);
    render(data);
    statusEl.textContent = '';
  } catch (error) {
    statusEl.textContent = `Couldn't load the weather: ${error.message}`;
  }
}
```

Every async UI needs three states: **loading**, **success**, and **error**. You'll do this constantly in React.

---

## 6. About APIs

- Many public APIs are free and need no key, like [Open-Meteo](https://open-meteo.com) (weather) and [JSONPlaceholder](https://jsonplaceholder.typicode.com) (fake data for practice).
- Others need an **API key** to identify you. ⚠️ **Never put secret keys in front-end code**: anyone can see them in DevTools. Keys belong on your server (module 10+).
- **CORS:** browsers block requests to other domains unless that server allows it. Public APIs usually do. When you build your own API in module 10, you'll configure this yourself.

---

## 🏋️ Exercises (auto-checked ✅)

| # | Exercise | Practices |
| - | -------- | --------- |
| 01 | [Promises](exercises/01-promises/) | Creating promises, `.then`, `Promise.all`, `Promise.race` |
| 02 | [Async/await](exercises/02-async-await/) | `async`/`await`, `try/catch`, parallel requests, retries |
| 03 | [Fetch](exercises/03-fetch/) | `fetch`, `response.ok`, POST requests, a real weather API |

```bash
npm run check -- 08-async-javascript/exercises/01-promises
```

The fetch tests use a **fake** `fetch`, so they work offline and always give the same answers.

## 🛠️ Project

**[Weather app](project-weather-app/)**: search any city and see live weather, using the functions you wrote in exercise 03.

---

## ✅ You're done when you can...

- [ ] Explain why JavaScript needs async code, and roughly how the event loop works
- [ ] Create and consume promises
- [ ] Write `async` functions with `await` and `try/catch`
- [ ] Run requests in parallel with `Promise.all`
- [ ] Fetch data with GET and send it with POST, checking `response.ok`
- [ ] Show loading and error states in a UI
- [ ] Finished the weather app

Next up: **[09 · Node & npm →](../09-node-and-npm/)**
