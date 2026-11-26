# 13 · React Intermediate

⏱️ About 30 hours · 🎯 Goal: build real multi-page React apps that load data, share state, and talk to your own API.

You know components, props, and state. Now you'll learn the tools every real React app uses: **effects** for loading data, **custom hooks** for reusing logic, **React Router** for multiple pages, **context** for app-wide state, **`useReducer`** for complex state, and how to connect React to **your own Express API**.

---

## 1. `useEffect`: doing things outside of rendering

Rendering should be "pure": just turning props and state into JSX. But apps also need **side effects**: fetching data, timers, changing `document.title`, subscribing to events. That's what `useEffect` is for.

```jsx
import { useEffect, useState } from 'react';

function PageTitle({ count }) {
  useEffect(() => {
    document.title = `You clicked ${count} times`;
  }, [count]);   // ← dependency array: re-run this effect only when count changes

  return <p>Count: {count}</p>;
}
```

### The dependency array

| You write | The effect runs... |
| --------- | ------------------ |
| `useEffect(fn)` | after **every** render (rarely what you want) |
| `useEffect(fn, [])` | **once**, after the first render (when the component "mounts") |
| `useEffect(fn, [a, b])` | after the first render, and again whenever `a` or `b` changes |

**Include every prop and state variable the effect uses** in the array. Leaving one out causes bugs where the effect uses stale values.

### Cleanup

Return a function from your effect to clean up. React calls it before re-running the effect and when the component disappears (unmounts):

```jsx
function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);    // cleanup: stop the timer
  }, []);

  return <p>{now.toLocaleTimeString()}</p>;
}
```

Without cleanup, timers and listeners keep running forever (a **memory leak**).

> 🤔 **"Why does my effect run twice?"** In development, `<StrictMode>` (in `main.jsx`) runs every effect, cleans it up, and runs it again. It does this on purpose, to catch missing cleanups. It doesn't happen in production. If your effect breaks when run twice, it needs a cleanup.

---

## 2. Fetching data with `useEffect`

Every data-loading component needs three states: **loading**, **error**, and **success**.

```jsx
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();   // lets us cancel the request

    async function load() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        setUsers(await res.json());
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);   // ignore our own cancellations
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();   // cleanup: cancel if the component goes away
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

Notes:
- The effect function itself can't be `async`, so define an async function inside it and call it.
- Cancelling with `AbortController` prevents bugs when the user navigates away (or when StrictMode runs the effect twice).
- **Don't use effects for things you can calculate during render** (like filtering a list). Effects are for syncing with *outside* systems.

> 💡 In bigger apps, people often use a data-fetching library like **TanStack Query** that handles caching, retries, and loading states for you. Learn the manual way first so you understand what those libraries do.

---

## 3. Custom hooks: reuse logic

If two components need the same stateful logic, extract it into a **custom hook**: a function whose name starts with `use` and that calls other hooks.

```jsx
// hooks/useLocalStorage.js
import { useEffect, useState } from 'react';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);       // only runs on the first render
    return saved !== null ? JSON.parse(saved) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];   // same shape as useState!
}
```

```jsx
const [theme, setTheme] = useLocalStorage('theme', 'light');   // persists across reloads 🎉
```

Each component that calls a custom hook gets its **own** independent state. Hooks share *logic*, not *data*.

---

## 4. React Router: multiple pages

A React app is a **single-page application (SPA)**: one HTML page, and React swaps what's shown. **React Router** maps URLs to components, so the back button, bookmarks, and shareable links all work.

```bash
npm install react-router
```

```jsx
// main.jsx
import { BrowserRouter } from 'react-router';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
```

```jsx
// App.jsx
import { Routes, Route, Link, NavLink } from 'react-router';

export default function App() {
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>          {/* NavLink adds class="active" on the current page */}
        <NavLink to="/users">Users</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/users/:id" element={<UserDetail />} />   {/* :id is a URL parameter */}
        <Route path="*" element={<NotFound />} />              {/* anything else */}
      </Routes>
    </>
  );
}
```

**Always use `<Link>` / `<NavLink>` instead of `<a href>`** for links inside your app. A plain `<a>` reloads the whole page and loses all your state.

### Reading URL parameters

```jsx
import { useParams } from 'react-router';

function UserDetail() {
  const { id } = useParams();       // for /users/7, id is '7' (a string!)
  // ...fetch /users/${id} in an effect with [id] as a dependency
}
```

### Navigating with code

```jsx
import { useNavigate } from 'react-router';

function LoginForm() {
  const navigate = useNavigate();
  async function handleSubmit(e) {
    e.preventDefault();
    await login();
    navigate('/dashboard');         // go somewhere after an action
  }
}

<button onClick={() => navigate(-1)}>Back</button>   // like the browser's back button
```

### Query strings

```jsx
import { useSearchParams } from 'react-router';

const [searchParams, setSearchParams] = useSearchParams();
const filter = searchParams.get('status') ?? 'all';        // /jobs?status=applied
setSearchParams({ status: 'interview' });                  // updates the URL
```

### Nested routes and layouts

```jsx
<Routes>
  <Route path="/" element={<Layout />}>          {/* Layout renders <Outlet /> where the child goes */}
    <Route index element={<Home />} />            {/* "index" = the parent's own path */}
    <Route path="about" element={<About />} />    {/* relative: /about */}
  </Route>
</Routes>

function Layout() {
  return (
    <>
      <Header />
      <main><Outlet /></main>    {/* the matching child route renders here */}
      <Footer />
    </>
  );
}
```

> React Router also has a "data mode" and a "framework mode" with loaders and actions. This course uses the simpler **declarative mode** shown here, which is plenty for most apps.

---

## 5. Context: share state without prop drilling

Passing props through five layers of components that don't need them ("prop drilling") gets painful. **Context** lets any component deep in the tree read a value directly.

```jsx
// ThemeContext.jsx
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

// A custom hook makes using it clean, and catches mistakes
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside <ThemeProvider>');
  return context;
}
```

```jsx
// Wrap the app (or the part that needs it)
<ThemeProvider>
  <App />
</ThemeProvider>

// Any component, anywhere inside:
function ThemeButton() {
  const { theme, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>Switch to {theme === 'light' ? 'dark' : 'light'}</button>;
}
```

> In React 19 you render `<ThemeContext value={...}>` directly. Older code (and many tutorials) write `<ThemeContext.Provider value={...}>`, which does the same thing.

**Good uses:** the logged-in user, theme, language. **Don't** put everything in context. Regular props are simpler and clearer for most data.

---

## 6. `useReducer`: complex state logic

When state has many related pieces or many ways to change, `useReducer` keeps all the update logic in one **pure function** called a **reducer**:

```jsx
function todosReducer(todos, action) {
  switch (action.type) {
    case 'added':
      return [...todos, { id: action.id, text: action.text, done: false }];
    case 'toggled':
      return todos.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case 'deleted':
      return todos.filter((t) => t.id !== action.id);
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

function TodoApp() {
  const [todos, dispatch] = useReducer(todosReducer, []);

  return (
    <button onClick={() => dispatch({ type: 'added', id: crypto.randomUUID(), text: 'Learn reducers' })}>
      Add
    </button>
  );
}
```

- **Reducer** `(currentState, action) → newState`: no side effects, never mutates, just returns the next state.
- **`dispatch(action)`** says *what happened*; the reducer decides *how the state changes*.
- Because reducers are plain functions, they're **easy to test**. Exercise 05 has automated tests for yours!

---

## 7. `useRef`: values that don't trigger renders

```jsx
function SearchBox() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();      // access the real DOM element
  }, []);

  return <input ref={inputRef} />;
}
```

`useRef` gives you a box (`ref.current`) that survives re-renders **without causing** them. Use it for DOM elements (focus, scroll) and for values like timer ids.

---

## 8. Connecting React to your own API

### The Vite dev proxy

Your React app runs on `localhost:5173` and your Express API on `localhost:3000`. Those are different origins, so the browser would block the requests (CORS). The easiest fix in development is to have **Vite forward API requests** for you:

```js
// vite.config.js
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',   // requests to /api/... go to your Express server
    },
  },
});
```

Now in React you just fetch relative URLs, and the browser thinks it's all one server:

```js
const res = await fetch('/api/books');
```

In production you'll serve the React build *from* Express (module 14), so the same relative URLs keep working. 🎉

### An API helper

Wrap `fetch` once, so every request handles JSON and errors the same way:

```js
// src/api.js
export async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error ?? `Request failed (${res.status})`);
  return data;
}

// usage
const books = await api('/books');
const created = await api('/books', { method: 'POST', body: { title, author } });
await api(`/books/${id}`, { method: 'DELETE' });
```

### Keeping the UI in sync after changes

After creating/updating/deleting, either:
- **Refetch** the list (simplest, always correct), or
- **Update state with the server's response** (faster):
  ```js
  const created = await api('/books', { method: 'POST', body: newBook });
  setBooks((books) => [...books, created]);
  ```

### Environment variables in Vite

Only variables starting with `VITE_` are exposed to your React code: `import.meta.env.VITE_API_URL`. **Never put secrets in front-end env variables.** They end up in the JavaScript that anyone can download.

---

## 9. Organizing a React project

```
src/
├── main.jsx
├── App.jsx            ← routes
├── api.js             ← fetch helper
├── components/        ← reusable pieces (Button, Navbar, BookCard)
├── pages/             ← one component per route (HomePage, BookDetailPage)
├── context/           ← providers (AuthContext)
├── hooks/             ← custom hooks (useFetch, useLocalStorage)
└── styles/
```

There's no single right structure. This one is common and scales well for small-to-medium apps.

---

## 🏋️ Exercises

The exercises live in one Vite + React Router app in [`app/`](app/):

```bash
cd 13-react-intermediate/app
npm install        # first time only
npm run dev
```

Each exercise is a page in the app (use the sidebar). They're checked by hand with the checklist in each README, except exercise 05's reducer, which has automated tests:

```bash
npm run check -- 13-react-intermediate/app/src/exercises/05-reducer   # from the repo root
```

| # | Exercise | Practices |
| - | -------- | --------- |
| 01 | [Effects and fetching](app/src/exercises/01-effects-and-fetching/) | `useEffect`, cleanup, loading/error states, AbortController |
| 02 | [Custom hooks](app/src/exercises/02-custom-hooks/) | `useFetch`, `useLocalStorage` |
| 03 | [Routing](app/src/exercises/03-routing/) | Nested routes, `useParams`, `NavLink`, `useNavigate`, 404 |
| 04 | [Context](app/src/exercises/04-context/) | Theme and auth contexts with custom hooks |
| 05 | [useReducer](app/src/exercises/05-reducer/) ✅ | A tested reducer powering a todo app |
| 06 | [Connect to your own API](app/src/exercises/06-own-api/) | Vite proxy, full CRUD against your Bookshelf API |

---

## ✅ You're done when you can...

- [ ] Fetch data in `useEffect` with loading, error, and cleanup
- [ ] Explain the dependency array and why StrictMode runs effects twice
- [ ] Write custom hooks
- [ ] Build multi-page apps with React Router, including URL params and a 404 page
- [ ] Share state with context and a custom `useSomething()` hook
- [ ] Manage complex state with `useReducer`
- [ ] Connect React to an Express API through the Vite proxy
- [ ] All 6 exercises done

Next up: **[14 · Full-Stack Capstone →](../14-full-stack-capstone/)** 🚀
