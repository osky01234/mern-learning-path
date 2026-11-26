# 06 · JavaScript Intermediate

⏱️ About 30 hours · 🎯 Goal: write modern, professional JavaScript and handle real-world data with ease.

This module covers the tools you'll use **every single day** in React and Node: array methods, destructuring, spread, modules, and error handling.

---

## 1. Array methods: the big ones

In module 05 you wrote loops to transform, filter, and add up arrays. JavaScript has built-in methods that do this in one line. Each one takes a **callback** function.

```js
const products = [
  { name: 'Laptop', price: 1000, category: 'tech', inStock: true },
  { name: 'Phone', price: 600, category: 'tech', inStock: false },
  { name: 'Desk', price: 300, category: 'furniture', inStock: true },
];
```

### `map`: transform every item → new array of the same length

```js
const names = products.map((product) => product.name);
// ['Laptop', 'Phone', 'Desk']

const withTax = products.map((p) => ({ ...p, price: p.price * 1.1 }));
// note: wrap an object in ( ) when returning it from an arrow function
```

### `filter`: keep the items that pass a test → new, shorter array

```js
const available = products.filter((p) => p.inStock);
// [Laptop, Desk]
```

### `find` / `findIndex`: the first match (or `undefined` / `-1`)

```js
const desk = products.find((p) => p.name === 'Desk');       // { name: 'Desk', ... }
const missing = products.find((p) => p.name === 'Chair');   // undefined
const index = products.findIndex((p) => p.name === 'Phone'); // 1
```

### `some` / `every`: yes-or-no questions

```js
products.some((p) => !p.inStock);       // true:  is ANY product out of stock?
products.every((p) => p.price < 2000);  // true:  are ALL products under 2000?
```

### `reduce`: boil an array down to a single value

`reduce` is the most powerful (and most confusing at first). It's the accumulator pattern in one method:

```js
const total = products.reduce((sum, product) => sum + product.price, 0);
//                             ↑ accumulator  ↑ current item          ↑ starting value
// 0 → 1000 → 1600 → 1900
```

It can build any shape, even objects:

```js
const countByCategory = products.reduce((counts, p) => {
  counts[p.category] = (counts[p.category] || 0) + 1;
  return counts;            // ← always return the accumulator!
}, {});
// { tech: 2, furniture: 1 }
```

### `forEach`: just do something for each item (returns nothing)

```js
products.forEach((p) => console.log(p.name));
```

Use `map` when you want a new array; use `forEach` when you just want side effects (like logging).

### `sort`: ⚠️ careful

```js
const nums = [10, 1, 5];
nums.sort();                    // [1, 10, 5] 😱 sorts as STRINGS by default!
nums.sort((a, b) => a - b);     // [1, 5, 10] ✅ numbers ascending
nums.sort((a, b) => b - a);     // [10, 5, 1]    descending

// sort() CHANGES the original array. To keep the original, copy first:
const sorted = [...products].sort((a, b) => a.price - b.price);
// or use the newer non-mutating version:
const sorted2 = products.toSorted((a, b) => a.price - b.price);

// Sorting strings alphabetically:
names.toSorted((a, b) => a.localeCompare(b));
```

### Chaining

Because `map` and `filter` return arrays, you can chain them:

```js
const cheapTechNames = products
  .filter((p) => p.category === 'tech')
  .filter((p) => p.price < 800)
  .map((p) => p.name);
// ['Phone']
```

### Other handy ones

```js
[1, 2, 3].includes(2)            // true
[[1, 2], [3]].flat()             // [1, 2, 3]
['a', 'b'].concat(['c'])         // ['a', 'b', 'c']
Array.from({ length: 3 }, (_, i) => i * 2)   // [0, 2, 4]
[...new Set([1, 1, 2])]          // [1, 2]: remove duplicates with a Set
```

---

## 2. Destructuring

Pull values out of arrays and objects into variables.

```js
// Objects: by property name
const user = { name: 'Sam', age: 20, address: { city: 'Chicago' } };
const { name, age } = user;                 // name = 'Sam', age = 20
const { name: userName } = user;            // rename: userName = 'Sam'
const { role = 'member' } = user;           // default value if missing
const { address: { city } } = user;         // nested: city = 'Chicago'

// Arrays: by position
const colors = ['red', 'green', 'blue'];
const [first, second] = colors;             // 'red', 'green'
const [, , third] = colors;                 // skip items: 'blue'
const [head, ...tail] = colors;             // head = 'red', tail = ['green', 'blue']

// Swap two variables
let a = 1, b = 2;
[a, b] = [b, a];

// In function parameters (you'll see this in EVERY React component)
function greet({ name, age }) {
  return `${name} is ${age}`;
}
greet(user);
```

## 3. Spread and rest: `...`

**Spread** expands an array or object:

```js
const more = [...colors, 'purple'];               // copy + add
const merged = [...arrayOne, ...arrayTwo];        // combine
Math.max(...[3, 9, 2]);                           // 9: spread as arguments

const updatedUser = { ...user, age: 21 };         // copy + override (later wins)
const settings = { ...defaults, ...userChoices }; // merge objects
```

**Rest** collects "the rest" into an array or object:

```js
function sum(...numbers) { /* numbers is an array */ }
const { password, ...safeUser } = user;           // safeUser has everything except password
```

Same three dots, opposite jobs: spread **unpacks**, rest **packs**.

> 💡 **Why this matters:** React requires you to never mutate state directly. You'll constantly write things like `setTodos([...todos, newTodo])` and `setUser({ ...user, name: 'New' })`.

**Watch out: spread is shallow.** Nested objects are still shared:

```js
const copy = { ...user };
copy.address.city = 'Austin';    // 😱 also changes user.address.city!
const safeCopy = { ...user, address: { ...user.address, city: 'Austin' } };  // ✅
```

## 4. Optional chaining `?.` and nullish coalescing `??`

```js
const user = { name: 'Sam' };

user.address.city      // ❌ TypeError: Cannot read properties of undefined
user.address?.city     // ✅ undefined (stops safely if address is missing)
user.getName?.()       // call a method only if it exists

// ?? gives a fallback only for null or undefined
const city = user.address?.city ?? 'Unknown';

// || gives a fallback for ANY falsy value, which is sometimes wrong:
const count = 0;
count || 10;   // 10  😬 (0 is falsy)
count ?? 10;   // 0   ✅
```

## 5. Shorthand tricks

```js
const name = 'Sam', age = 20;
const person = { name, age };          // same as { name: name, age: age }

const key = 'favoriteColor';
const prefs = { [key]: 'blue' };       // computed key: { favoriteColor: 'blue' }
```

---

## 6. Error handling

Things go wrong: bad user input, network failures, missing files. Good code expects this.

### Throwing errors

```js
function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}
```

`throw` immediately stops the function and sends the error up to whoever called it.

### Catching errors

```js
try {
  const result = divide(10, 0);
  console.log(result);          // skipped
} catch (error) {
  console.log('Oops:', error.message);   // 'Oops: Cannot divide by zero'
} finally {
  console.log('This always runs');       // optional: cleanup code
}
```

An uncaught error crashes your program (or, in the browser, shows in the console). Catch errors where you can **do something useful** about them: show a message, use a fallback, or retry.

### Built-in error types

```js
throw new TypeError('Expected a number');     // wrong type
throw new RangeError('Age must be positive'); // value out of range
JSON.parse('{bad json}');                     // throws a SyntaxError
```

### Custom errors

```js
class ValidationError extends Error {
  constructor(message, field) {
    super(message);                 // call Error's constructor
    this.name = 'ValidationError';
    this.field = field;
  }
}

try {
  throw new ValidationError('Email is invalid', 'email');
} catch (error) {
  if (error instanceof ValidationError) {
    console.log(`Problem with ${error.field}: ${error.message}`);
  } else {
    throw error;   // not ours to handle: re-throw it
  }
}
```

In Express (module 10) you'll throw errors like this and turn them into `400 Bad Request` responses.

---

## 7. Classes

A **class** is a blueprint for creating objects that share the same shape and methods.

```js
class Dog {
  #secret = 'loves socks';           // private field: only code inside the class can see it

  constructor(name, breed) {         // runs when you do: new Dog(...)
    this.name = name;
    this.breed = breed;
  }

  bark() {                           // a method
    return `${this.name} says woof!`;
  }

  get description() {                // a getter: used like a property, dog.description
    return `${this.name} the ${this.breed}`;
  }

  static species() {                 // static: called on the class itself, Dog.species()
    return 'Canis familiaris';
  }
}

const rex = new Dog('Rex', 'Beagle');
rex.bark();          // 'Rex says woof!'
rex.description;     // 'Rex the Beagle'  (no parentheses!)
rex.#secret;         // ❌ SyntaxError: private field
```

### Inheritance

```js
class ServiceDog extends Dog {
  constructor(name, breed, job) {
    super(name, breed);              // must call the parent constructor first
    this.job = job;
  }

  bark() {
    return `${super.bark()} (quietly, I'm working)`;   // call the parent's version
  }
}
```

Modern React doesn't use classes much, but you'll see them for errors, in libraries, and in lots of existing code.

---

## 8. Modules: splitting code into files

Real apps have hundreds of files. **Modules** let each file share (export) and use (import) code.

```js
// math.js
export function add(a, b) { return a + b; }      // named export
export const PI = 3.14159;
export default function multiply(a, b) {          // default export (max ONE per file)
  return a * b;
}
```

```js
// app.js
import multiply, { add, PI } from './math.js';   // default first, then named in { }
import { add as plus } from './math.js';          // rename on import
import * as math from './math.js';                // everything, as an object: math.add(...)
```

```js
// index.js: re-export things to create one tidy entry point
export { add, PI } from './math.js';
export { default as multiply } from './math.js';
```

**Rules:**
- In Node, include the file extension in the path: `'./math.js'`.
- `./` means "same folder", and `../` means "up one folder".
- Packages from npm are imported by name, no path: `import express from 'express';`
- Node needs `"type": "module"` in `package.json` to use `import`/`export` (this repo has it). You'll also see the older `require()` / `module.exports` style in tutorials and older code.

---

## 9. JSON

JSON is how data travels between front end and back end. It's just text.

```js
const user = { name: 'Sam', age: 20 };

const text = JSON.stringify(user);       // '{"name":"Sam","age":20}'  object → string
const back = JSON.parse(text);           // { name: 'Sam', age: 20 }   string → object

JSON.stringify(user, null, 2);           // pretty-printed with 2-space indentation
```

JSON rules: keys **must** have double quotes, no trailing commas, no functions, no comments.

---

## 10. Dates (the basics)

```js
const now = new Date();
now.toISOString();          // '2026-11-25T18:30:00.000Z': the standard format for storing dates
now.getFullYear();          // 2026
now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); // 'Nov 25, 2026'
Date.now();                 // milliseconds since Jan 1, 1970 (handy for timing)
crypto.randomUUID();        // 'f47ac10b-58cc-...' a unique id (works in browsers and Node)

const d = new Date('2026-03-15');
'2026-03-15'.slice(0, 7);   // '2026-03': a quick way to get year-month from an ISO date string
```

---

## 🏋️ Exercises (auto-checked ✅)

| # | Exercise | Practices |
| - | -------- | --------- |
| 01 | [Array methods](exercises/01-array-methods/) | `map`, `filter`, `reduce`, `find`, `some`, `every`, `sort` |
| 02 | [Destructuring and spread](exercises/02-destructuring-and-spread/) | Destructuring, spread/rest, `?.`, `??` |
| 03 | [Error handling](exercises/03-error-handling/) | `throw`, `try/catch`, custom errors |
| 04 | [Classes](exercises/04-classes/) | Classes, private fields, getters, inheritance |
| 05 | [Modules](exercises/05-modules/) | Named/default exports, re-exports |
| 06 | [Data challenge](exercises/06-data-challenge/) | Analyze a dataset of orders, like a real job task |

```bash
npm run check -- 06-javascript-intermediate/exercises/01-array-methods
```

---

## ✅ You're done when you can...

- [ ] Reach for `map`/`filter`/`reduce` instead of manual loops
- [ ] Destructure objects and arrays, including in function parameters
- [ ] Copy and update arrays/objects without mutating them
- [ ] Throw and catch errors, and write a custom error class
- [ ] Split code across files with `import` and `export`
- [ ] All 6 exercises pass ✅

Next up: **[07 · DOM & Events →](../07-dom-and-events/)**
