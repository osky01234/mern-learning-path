# 12 · React Basics

⏱️ About 30 hours · 🎯 Goal: build interactive user interfaces from components: the **R** in MERN.

Remember the **state → render** pattern from module 07, where you kept data in an array and wrote a `render()` function to redraw the page? **React is that idea, done brilliantly.** You describe what the UI should look like for any given state, and React updates the page for you, efficiently.

---

## 1. Why React?

- **Components:** build UIs from small, reusable pieces (`<Navbar />`, `<TodoItem />`, `<Button />`), like LEGO.
- **Declarative:** you describe *what* the UI should look like, not the step-by-step DOM changes.
- **State-driven:** change the data and the UI updates automatically. No more manual `textContent` and `classList` juggling.
- **Huge ecosystem and job market:** React is the most used front-end library.

---

## 2. Creating a React app with Vite

**Vite** is a fast tool for creating and running front-end projects.

```bash
cd ~/code
npm create vite@latest my-first-react-app -- --template react
cd my-first-react-app
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173). Edit `src/App.jsx`, save, and the browser updates instantly. ⚡

```
my-first-react-app/
├── index.html          ← the single HTML page (has <div id="root">)
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx        ← starts React and renders <App /> into #root
    ├── App.jsx         ← your top-level component
    ├── App.css
    └── index.css
```

> **This module's exercises** are already set up as a Vite app in [`app/`](app/). Run `cd 12-react-basics/app`, then `npm install` once, then `npm run dev` to see the exercises, and `npm test` to check them.

---

## 3. Components and JSX

A **component** is a JavaScript function that returns **JSX** (HTML-like syntax):

```jsx
function Welcome() {
  const name = 'Sam';
  return (
    <div className="welcome">
      <h1>Hello, {name}!</h1>
      <p>You have {2 + 3} new messages.</p>
    </div>
  );
}

export default function App() {
  return (
    <main>
      <Welcome />
      <Welcome />
    </main>
  );
}
```

### JSX rules

| Rule | Example |
| ---- | ------- |
| Component names start with a **Capital** letter | `<Welcome />` (lowercase means a plain HTML tag) |
| Return **one** root element: wrap siblings in a `<div>` or a **fragment** `<>...</>` | `return <><h1/><p/></>;` |
| Close **every** tag | `<img />`, `<br />`, `<input />` |
| `class` → **`className`**, `for` → **`htmlFor`** | `<label htmlFor="email" className="big">` |
| `{ }` puts any JavaScript **expression** into JSX | `{user.name}`, `{items.length}`, `{isOpen ? 'Close' : 'Open'}` |
| Styles are objects with camelCase keys | `style={{ backgroundColor: 'red', fontSize: 20 }}` |
| Event handlers are camelCase and take a function | `onClick={handleClick}` (not `onclick="..."`) |
| Comments | `{/* like this */}` |

JSX is just syntax: `<h1>Hi</h1>` becomes a function call that creates an object describing that element. Vite converts it for you.

### One component per file (usually)

```jsx
// src/components/Avatar.jsx
export default function Avatar() {
  return <img className="avatar" src="/me.png" alt="My avatar" />;
}

// src/App.jsx
import Avatar from './components/Avatar.jsx';
```

---

## 4. Props: passing data into components

**Props** are a component's inputs, like function arguments:

```jsx
function Greeting({ name, emoji = '👋' }) {   // destructure props, with a default
  return <p>{emoji} Hello, {name}!</p>;
}

<Greeting name="Sam" />
<Greeting name="Ana" emoji="🎉" />
```

- Strings can be passed in quotes; everything else goes in braces: `count={5}`, `isOpen={true}`, `user={userObject}`, `onSave={handleSave}`.
- A prop with no value means `true`: `<Button primary />` is the same as `primary={true}`.
- **Props are read-only.** A component must never change its own props.

### `children`

Whatever you put between a component's tags arrives as `children`:

```jsx
function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

<Card title="Profile">
  <p>Any JSX can go in here!</p>
</Card>
```

---

## 5. State: data that changes

Props come from the parent. **State** is a component's own memory. When state changes, React re-renders the component.

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  //     ↑ current value  ↑ function to update it   ↑ initial value

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
}
```

`useState` is a **hook**. Hooks are special functions starting with `use`. **Rules:** only call hooks at the **top level** of a component (not inside ifs, loops, or nested functions).

### Rules of state

1. **Never modify state directly.** Always call the setter.
   ```jsx
   count = count + 1;          // ❌ React doesn't know, so nothing updates
   setCount(count + 1);        // ✅
   ```
2. **When the new value depends on the old one, use the function form:**
   ```jsx
   setCount((prev) => prev + 1);   // ✅ always uses the latest value
   ```
3. **Treat objects and arrays as read-only. Create new ones:**
   ```jsx
   // Arrays
   setTodos([...todos, newTodo]);                                         // add
   setTodos(todos.filter((t) => t.id !== id));                            // remove
   setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t))); // update one

   // Objects
   setUser({ ...user, name: 'New name' });

   todos.push(newTodo); setTodos(todos);   // ❌ same array → React may not re-render
   ```
   Now you know why module 06 made you practice spread and `map`/`filter` so much! 😉
4. **State updates aren't instant.** After `setCount(5)`, `count` still holds the old value until the next render.
5. **Don't store what you can calculate.** If you have `todos`, don't also store `remainingCount` in state. Calculate it: `const remaining = todos.filter((t) => !t.done).length;`

---

## 6. Events

```jsx
function Form() {
  function handleClick(event) {
    console.log('Clicked!', event.target);
  }

  return (
    <>
      <button onClick={handleClick}>Click</button>                   {/* pass the function */}
      <button onClick={() => console.log('hi')}>Inline</button>       {/* or an arrow function */}
      <button onClick={() => deleteTodo(todo.id)}>Delete</button>     {/* use an arrow to pass arguments */}
    </>
  );
}
```

⚠️ `onClick={handleClick()}` (with parentheses) **calls** the function immediately during render. Pass the function itself: `onClick={handleClick}`.

Common events: `onClick`, `onChange` (inputs: fires on every keystroke in React), `onSubmit` (forms), `onKeyDown`, `onMouseEnter`, `onFocus`, `onBlur`.

---

## 7. Conditional rendering

```jsx
function Status({ isLoggedIn, user, messages }) {
  // 1. Early return
  if (!user) return <p>Loading...</p>;

  return (
    <div>
      {/* 2. Ternary: one thing or the other */}
      {isLoggedIn ? <button>Log out</button> : <button>Log in</button>}

      {/* 3. && : show something or nothing */}
      {messages.length > 0 && <p>You have {messages.length} messages</p>}
    </div>
  );
}
```

⚠️ **`&&` with numbers:** `{messages.length && <p>...</p>}` renders a literal **`0`** when the array is empty! Use `messages.length > 0 && ...`.

---

## 8. Lists and keys

Use `map` to turn an array of data into an array of elements:

```jsx
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
```

**Every item needs a unique, stable `key`** so React can track which item is which between renders. Use an id from your data. **Avoid using the array index as a key** when items can be added, removed, or reordered, because it causes subtle bugs.

---

## 9. Forms: controlled inputs

In React, the input's value lives in **state**, and the input just displays it. This is called a **controlled input**:

```jsx
function NewTodoForm({ onAdd }) {
  const [text, setText] = useState('');

  function handleSubmit(event) {
    event.preventDefault();        // still needed!
    if (!text.trim()) return;
    onAdd(text.trim());
    setText('');                   // clearing the input is just setting state
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="todo">New todo</label>
      <input id="todo" value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit" disabled={!text.trim()}>Add</button>
    </form>
  );
}
```

- Text, email, password, textarea, select: `value` + `onChange` reading `e.target.value`
- Checkbox: `checked` + `onChange` reading `e.target.checked`

---

## 10. Lifting state up

When two components need the same data, move the state to their **closest common parent** and pass it down:

```jsx
function App() {
  const [todos, setTodos] = useState([]);    // ← the state lives here

  const addTodo = (text) => setTodos([...todos, { id: crypto.randomUUID(), text, done: false }]);

  return (
    <>
      <NewTodoForm onAdd={addTodo} />           {/* events go UP via callbacks */}
      <TodoList todos={todos} />                 {/* data goes DOWN via props */}
      <p>{todos.length} todos</p>
    </>
  );
}
```

> **Data flows down, events flow up.** This one sentence explains most of React.

---

## 11. Thinking in React 🧠

When building something new:

1. **Sketch the UI** and draw boxes around components.
2. **Build a static version** with props only (no state), using hard-coded data.
3. **Find the minimal state.** What changes over time and can't be calculated from something else?
4. **Decide where state lives:** the closest common parent of every component that needs it.
5. **Add inverse data flow:** pass callback functions down so children can ask the parent to update state.

---

## 12. React Developer Tools

Install the **React Developer Tools** browser extension (Chrome or Edge). It adds **Components** and **Profiler** tabs to DevTools, where you can inspect any component's props and state live. Super helpful for debugging.

---

## 13. How the exercise tests work

The exercises are checked with **Vitest** and **React Testing Library**, which render your components and interact with them like a user would: finding buttons by their text, typing into inputs by their label, and checking what appears on screen. That's why the READMEs are specific about text and labels.

```bash
cd 12-react-basics/app
npm install          # first time only
npm test             # run all exercise tests
npm test -- 03       # only exercise 03
npm run test:watch   # re-run tests automatically when you save
npm run dev          # see the exercises in the browser
```

---

## 🏋️ Exercises (auto-checked ✅)

All exercises live in [`app/src/exercises/`](app/src/exercises/). Each folder has a README with requirements.

| # | Exercise | Practices |
| - | -------- | --------- |
| 01 | [JSX and components](app/src/exercises/01-jsx-and-components/) | JSX rules, expressions, composing components |
| 02 | [Props](app/src/exercises/02-props/) | Props, defaults, `children`, conditional badge |
| 03 | [State](app/src/exercises/03-state/) | `useState`, updating based on previous state |
| 04 | [Events and conditional rendering](app/src/exercises/04-events-and-conditional/) | Click/change events, ternaries, `&&` |
| 05 | [Lists and keys](app/src/exercises/05-lists-and-keys/) | `map`, keys, derived data, filtering |
| 06 | [Forms](app/src/exercises/06-forms/) | Controlled inputs, checkboxes, submit, validation |
| 07 | [Lifting state up](app/src/exercises/07-lifting-state/) | Shared state, callbacks, immutable updates |

**Bonus project:** rebuild your module 07 todo app in React. It's a great way to see how much simpler React makes it.

---

## ✅ You're done when you can...

- [ ] Create a React app with Vite
- [ ] Write components with JSX and pass them props (including `children`)
- [ ] Use `useState` and update arrays/objects immutably
- [ ] Handle events and render conditionally
- [ ] Render lists with proper keys
- [ ] Build controlled forms
- [ ] Lift state up and pass callbacks down
- [ ] All 7 exercises pass ✅

Next up: **[13 · React Intermediate →](../13-react-intermediate/)**
