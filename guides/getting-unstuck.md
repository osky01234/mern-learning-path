# 🧩 Getting Unstuck

Being stuck is not a sign you're bad at this. It's **the job**. Professional developers are stuck most of the day; the difference is they have a process for getting unstuck. Here's yours.

---

## The 20-minute rule

- **Under 20 minutes stuck:** keep trying on your own. This is productive struggle.
- **Over 20 minutes:** go through the checklist below.
- **Over 60 minutes:** ask a person (or peek at the solution, then close it and redo it yourself from scratch).

---

## The checklist

### 1. Read the error message. Actually read it.

Error messages look scary, but they tell you **what** went wrong and **where**. Take this one:

```
file:///C:/Users/you/code/mern-learning-path/05-javascript-basics/exercises/02-strings/strings.js:12
  return str.toUppercase() + '!';
             ^

TypeError: str.toUppercase is not a function
```

- **Where:** `strings.js`, line `12`. The `^` points right at the problem.
- **What:** `TypeError: str.toUppercase is not a function`, so `toUppercase` doesn't exist.
- **Why:** it's spelled `toUpperCase` (capital C). JavaScript is case-sensitive.

**Common errors decoded:**

| Error | It usually means... |
| ----- | ------------------- |
| `ReferenceError: x is not defined` | You used a variable that doesn't exist. Typo? Forgot to declare it? Wrong scope? |
| `TypeError: Cannot read properties of undefined (reading 'name')` | You wrote `something.name` but `something` is `undefined`. Log `something` to see what it really is. |
| `TypeError: x is not a function` | You called `x()` but `x` isn't a function. Typo, or wrong thing imported. |
| `SyntaxError: Unexpected token` | Missing or extra `)`, `}`, `]`, `,` or quote somewhere *near* that line (often the line before). |
| `SyntaxError: Cannot use import statement outside a module` | Add `"type": "module"` to `package.json`. |
| `Error: Cannot find module 'express'` | Run `npm install` in the folder with the `package.json`. |
| `EADDRINUSE: address already in use :::3000` | Another server is already running on that port. Stop it with `Ctrl + C` in its terminal. |
| `CORS policy: No 'Access-Control-Allow-Origin'` | Your front end and back end are on different origins. See module 13. |
| `MongooseServerSelectionError` | Can't reach your database. Check your connection string, password, and Atlas Network Access settings. |

### 2. Check the obvious stuff

- Did you **save** the file? (Look for a ● dot on the tab in VS Code.)
- Are you editing the file you think you're running?
- Are you in the right folder in the terminal? (`pwd` shows where you are.)
- Did you restart the server after changing it?
- Typos: `lenght` vs `length`, `recieve` vs `receive`, `=` vs `===`.

### 3. `console.log` everything

Don't guess what your code is doing. **Look.**

```js
function getTotal(cart) {
  console.log('cart is:', cart);           // what did I actually receive?
  let total = 0;
  for (const item of cart) {
    console.log('item:', item, 'total so far:', total);
    total += item.price;
  }
  return total;
}
```

Labels like `'cart is:'` help when you have several logs. When you find the bug, delete the logs.

### 4. Make the problem smaller

Comment out half the code. Does the problem go away? Then it's in that half. Keep halving until you find the exact line. You can also copy the broken bit into a tiny new file and test it on its own.

### 5. Rubber duck it 🦆

Explain your code, **line by line, out loud**, to a rubber duck (or a pet, or a wall). You'll be amazed how often you find the bug halfway through a sentence like "and then this line takes the name and... oh."

### 6. Search the error

Copy the main part of the error (not your file paths) into a search engine:

> `TypeError: Cannot read properties of undefined (reading 'map') react`

Add the technology name (`react`, `express`, `mongoose`) for better results. Look for results on **Stack Overflow**, **MDN**, and the official docs.

### 7. Read the docs

The official docs are the source of truth:
- JavaScript, HTML, CSS: [MDN](https://developer.mozilla.org)
- React: [react.dev](https://react.dev)
- Express: [expressjs.com](https://expressjs.com)
- Mongoose: [mongoosejs.com/docs](https://mongoosejs.com/docs/)

### 8. Ask an AI *the right way*

See [using-ai-while-learning.md](using-ai-while-learning.md). Short version: paste your code + the error, and ask **"Explain what's wrong and give me a hint. Don't write the fix for me."**

### 9. Ask a human

When you ask for help, include:

1. **What you're trying to do** ("make the counter go up when I click +")
2. **What happens instead** ("nothing happens, no errors")
3. **What you've already tried** ("I logged inside the click handler and it never prints")
4. **The code** (as text, not a photo of your screen!) and the **full error**

Writing this out often solves the problem by itself. That's the rubber duck effect again.

### 10. Take a break

Seriously. Walk around, get water, sleep on it. Your brain keeps working in the background. Lots of bugs get solved in the shower.

---

## Using the VS Code debugger (level up)

`console.log` is great, but a **debugger** lets you pause your code and inspect everything.

1. Click in the gutter left of a line number to set a red **breakpoint**.
2. Open the terminal dropdown (**˅** next to **+**) → **JavaScript Debug Terminal**.
3. Run your code in that terminal as normal, e.g. `node myfile.js` or `npm run check -- ...`.
4. Execution pauses at your breakpoint. Hover over variables to see their values. Use the toolbar to step line by line.

For front-end code, use the **Sources** tab in browser DevTools, or put the word `debugger;` in your code. The browser pauses there while DevTools is open.
