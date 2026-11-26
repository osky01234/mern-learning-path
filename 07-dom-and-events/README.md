# 07 · DOM & Events

⏱️ About 25 hours · 🎯 Goal: make web pages interactive with JavaScript.

Until now your JavaScript ran in the terminal. Now it runs **in the browser** and controls the page: responding to clicks, reading forms, and updating what users see.

---

## 1. What is the DOM?

When the browser loads HTML, it builds a **tree of objects** in memory called the **DOM** (Document Object Model). JavaScript can read and change this tree, and the page updates instantly.

```html
<body>
  <h1>Todo</h1>
  <ul>
    <li>Learn the DOM</li>
  </ul>
</body>
```

```
document
└── html
    └── body
        ├── h1  ("Todo")
        └── ul
            └── li  ("Learn the DOM")
```

**The HTML file is the starting point; the DOM is the live version.** Change the DOM with JavaScript and the page changes, but the `.html` file on disk doesn't. (Open DevTools → Elements: that's the live DOM.)

---

## 2. Adding JavaScript to a page

```html
<head>
  <script src="script.js" defer></script>
</head>
```

`defer` means "download now, but run after the HTML is fully loaded," so your script can find all the elements. **Always use `defer`** (or put the script tag at the end of `<body>`).

Your `console.log`s now show up in the browser's DevTools **Console** (F12), not the terminal.

---

## 3. Selecting elements

```js
const title = document.querySelector('h1');             // the FIRST match, using any CSS selector
const button = document.querySelector('#save-btn');     // by id
const firstCard = document.querySelector('.card');      // by class
const items = document.querySelectorAll('.todo-item');  // ALL matches (a NodeList)

items.forEach((item) => console.log(item.textContent)); // NodeLists support forEach
const itemsArray = [...items];                          // convert to a real array to use map/filter

document.getElementById('save-btn');                    // older, but still common
```

If nothing matches, `querySelector` returns `null`, and then `null.textContent` crashes with *"Cannot read properties of null"*. If you see that error, your selector is wrong or the script ran before the HTML loaded.

---

## 4. Changing elements

```js
const title = document.querySelector('h1');

// Text
title.textContent = 'My Todos';                     // ✅ safe: treats everything as plain text
title.innerHTML = 'My <em>awesome</em> Todos';      // ⚠️ parses HTML. NEVER use with user input!

// Styles (prefer classes; use .style for one-off dynamic values)
title.style.color = 'tomato';
title.style.fontSize = '3rem';                      // CSS font-size → JS fontSize (camelCase)

// Classes (the best way to change appearance)
title.classList.add('highlight');
title.classList.remove('hidden');
title.classList.toggle('dark');                     // add if missing, remove if present
title.classList.contains('dark');                   // true/false

// Attributes
const img = document.querySelector('img');
img.src = 'cat.jpg';
img.alt = 'A sleepy cat';
img.setAttribute('width', '300');
link.getAttribute('href');

// Form inputs
const input = document.querySelector('#name');
input.value;                                        // what the user typed (always a string!)
input.value = '';                                   // clear it
checkbox.checked;                                   // true/false
button.disabled = true;

// data-* attributes: store your own info on elements
// <li data-id="42" data-priority="high">
li.dataset.id;          // '42'
li.dataset.priority;    // 'high'
```

> ⚠️ **Why `innerHTML` with user input is dangerous:** if a user types `<img src=x onerror="stealCookies()">` and you insert it with `innerHTML`, the browser runs their code. This is called **XSS (cross-site scripting)**. Use `textContent` for anything a user typed.

---

## 5. Creating and removing elements

```js
const list = document.querySelector('ul');

const li = document.createElement('li');   // 1. create
li.textContent = 'Buy milk';               // 2. fill it in
li.classList.add('todo-item');
list.append(li);                           // 3. put it on the page (at the end)

list.prepend(li);                          // ...or at the start
li.remove();                               // remove it from the page
list.replaceChildren();                    // remove ALL children (clear the list)
```

---

## 6. Events: reacting to the user

```js
const button = document.querySelector('#like-btn');

button.addEventListener('click', (event) => {
  console.log('Clicked!', event);
});
```

`addEventListener(eventType, callback)`: when the event happens, the browser calls your function and passes it an **event object** with details.

| Event | Fires when... |
| ----- | ------------- |
| `click` | An element is clicked |
| `input` | An input's value changes (every keystroke) |
| `change` | An input is changed and "committed" (selects, checkboxes, or leaving a text field) |
| `submit` | A form is submitted (on the `<form>`, not the button!) |
| `keydown` | A key is pressed |
| `mouseover` / `mouseout` | The mouse enters/leaves an element |
| `DOMContentLoaded` | The HTML has finished loading |

**The event object:**

```js
input.addEventListener('input', (event) => {
  console.log(event.target);         // the element that triggered the event
  console.log(event.target.value);   // its current value
});

document.addEventListener('keydown', (event) => {
  console.log(event.key);            // 'a', 'Enter', 'ArrowUp', 'Escape'...
});
```

### Event delegation

Instead of adding a listener to every list item (including ones that don't exist yet), add **one** listener to the parent and check what was clicked:

```js
list.addEventListener('click', (event) => {
  if (event.target.matches('.delete-btn')) {
    const li = event.target.closest('li');   // find the nearest <li> ancestor
    li.remove();
  }
});
```

This works because events **bubble up**: a click on a button also counts as a click on its `<li>`, its `<ul>`, and so on up to `document`.

---

## 7. Forms

```html
<form id="signup">
  <input name="email" id="email" type="email" />
  <button type="submit">Sign up</button>
</form>
```

```js
const form = document.querySelector('#signup');

form.addEventListener('submit', (event) => {
  event.preventDefault();               // ⭐ stop the page from reloading!

  const email = form.email.value.trim();   // inputs are available by their name
  // or: const data = Object.fromEntries(new FormData(form));  → { email: '...' }

  if (!email.includes('@')) {
    showError('Please enter a valid email');
    return;
  }

  console.log('Signing up', email);
  form.reset();                         // clear all fields
});
```

---

## 8. localStorage: remember things between visits

The browser can store strings that survive page reloads:

```js
localStorage.setItem('theme', 'dark');
localStorage.getItem('theme');        // 'dark' (or null if it was never set)
localStorage.removeItem('theme');

// Only strings! For arrays/objects, use JSON:
const todos = [{ text: 'Learn DOM', done: false }];
localStorage.setItem('todos', JSON.stringify(todos));
const saved = JSON.parse(localStorage.getItem('todos')) ?? [];
```

You can see and edit it in DevTools → **Application** → **Local Storage**.

> localStorage is per-browser and per-site, and it isn't secure. Never store passwords or secrets in it. For real user data you'll use a database (module 11).

---

## 9. ⭐ The most important pattern: state → render

Beginners often update the page bit by bit: add an `li` here, change a count there, remove something over there. This quickly becomes a buggy mess, because the page and your data get out of sync.

Instead:

1. Keep your data in **one place** (the **state**), like an array of todos.
2. Write **one `render()` function** that draws the whole UI from the state.
3. When something happens: **update the state, then call `render()`**.

```js
// 1. State
let todos = [];

// 2. Render: state → screen
function render() {
  list.replaceChildren();                       // clear
  for (const todo of todos) {
    const li = document.createElement('li');
    li.textContent = todo.text;
    li.dataset.id = todo.id;
    li.classList.toggle('done', todo.done);     // add 'done' if todo.done is true
    list.append(li);
  }
  counter.textContent = `${todos.filter((t) => !t.done).length} left`;
}

// 3. Events: update state → render
form.addEventListener('submit', (event) => {
  event.preventDefault();
  todos.push({ id: crypto.randomUUID(), text: input.value, done: false });   // a unique id string
  input.value = '';
  render();
});

list.addEventListener('click', (event) => {
  const id = event.target.closest('li').dataset.id;
  todos = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  render();
});
```

**This is exactly how React works**, except React writes the `render` part for you, efficiently. Master this pattern now and React will feel natural.

---

## 10. Debugging in the browser

- **Console** tab: your `console.log`s and any errors (click the file link to jump to the line).
- **Elements** tab: see whether your classes/text actually changed.
- **Sources** tab: click a line number to set a **breakpoint**, then trigger the event. The code pauses so you can inspect variables.
- Put `debugger;` in your code to pause there automatically while DevTools is open.

---

## 🏋️ Exercises

Open each exercise's `index.html` with **Live Preview** (or in your browser) and write your code in `script.js`. These are checked by hand; each README has a checklist.

1. [01 · Select and change](exercises/01-select-and-change/)
2. [02 · Events](exercises/02-events/)
3. [03 · Create elements](exercises/03-create-elements/)
4. [04 · Forms](exercises/04-forms/)
5. [05 · Local storage](exercises/05-local-storage/)

## 🛠️ Project

**[Todo app](project-todo-app/)**: a complete todo app with filters, persisted in localStorage, built with the state → render pattern.

---

## ✅ You're done when you can...

- [ ] Select elements and change their text, classes, and attributes
- [ ] Explain why `textContent` is safer than `innerHTML`
- [ ] Create, insert, and remove elements
- [ ] Handle clicks, typing, and form submissions
- [ ] Use event delegation
- [ ] Save and load data with localStorage
- [ ] Explain the state → render pattern
- [ ] Finished the todo app

Next up: **[08 · Async JavaScript →](../08-async-javascript/)**
