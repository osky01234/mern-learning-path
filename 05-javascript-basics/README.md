# 05 · JavaScript Basics

⏱️ About 40 hours · 🎯 Goal: write real programs using variables, conditions, loops, arrays, objects, and functions.

**This is the most important module in the whole course.** Everything after it (DOM, Node, Express, React) is "just JavaScript" applied to different places. Go slow. Do every exercise. Re-read sections. It's completely normal for this to take longer than you expect.

---

## 0. How to run JavaScript

**Option A: in Node (what the exercises use).** Create a scratch file, e.g. `playground.js` anywhere, and run it:

```bash
node playground.js
```

**Option B: in the browser console.** Press F12 → **Console**, and type JavaScript directly. Great for quick experiments.

> 💡 Make a `playground.js` file in this folder now. As you read, **type every example into it and run it.** Change things and see what happens. That's how this sticks.

---

## 1. Printing and comments

```js
console.log('Hello, world!');   // prints to the terminal (or browser console)
console.log(2 + 2);             // 4
console.log('Sum:', 2 + 2);     // Sum: 4  (you can log several things)

// A single-line comment: JavaScript ignores it

/*
  A multi-line comment.
  Use comments to explain WHY, not WHAT.
*/
```

`console.log` will be your best friend for understanding what your code is doing.

---

## 2. Variables

A **variable** is a named box that holds a value.

```js
const name = 'Sam';     // const: can't be reassigned
let score = 0;          // let: can be reassigned

score = 10;             // ✅ fine
score = score + 5;      // ✅ now 15
name = 'Alex';          // ❌ TypeError: Assignment to constant variable.
```

**Rule of thumb:** use `const` by default. Use `let` only when you know the value will change. (You'll see `var` in old code. Don't use it; it has confusing rules.)

**Naming:** use `camelCase`, and be descriptive: `userAge` ✅, `x` ❌, `user_age` (not JS style), `UserAge` (reserved for classes). Names can't start with a number or contain spaces or dashes.

---

## 3. Data types

```js
const greeting = 'Hello';       // string (text), in single quotes, double quotes, or backticks
const age = 25;                 // number (integers and decimals are both "number")
const price = 9.99;             // number
const isLoggedIn = true;        // boolean: true or false
let nickname;                   // undefined: declared but no value yet
const middleName = null;        // null: intentionally "nothing"

console.log(typeof greeting);   // 'string'
console.log(typeof age);        // 'number'
console.log(typeof isLoggedIn); // 'boolean'
```

There are also **arrays** and **objects** (covered below), which hold collections of values.

---

## 4. Operators

### Math

```js
10 + 3    // 13
10 - 3    // 7
10 * 3    // 30
10 / 3    // 3.3333333333333335
10 % 3    // 1   ← remainder ("modulo"). Super useful: n % 2 === 0 means n is even
2 ** 3    // 8   ← exponent (2 to the power of 3)

let count = 0;
count += 5;   // same as: count = count + 5
count -= 2;   // count = count - 2
count *= 3;   // count = count * 3
count++;      // add 1
count--;      // subtract 1
```

⚠️ `+` also joins strings: `'5' + 3` is `'53'`, not `8`. Convert with `Number('5')`.

### Comparison: always use `===`

```js
5 === 5      // true   (strictly equal: same value AND same type)
5 === '5'    // false  (number vs string)
5 !== 3      // true   (not equal)
5 > 3        // true
5 >= 5       // true
3 < 2        // false
```

> 🚫 Avoid `==` and `!=`. They convert types in surprising ways (`0 == ''` is `true`! 🤯). Always use `===` and `!==`.

### Logic

```js
true && false   // false  AND: both must be true
true || false   // true   OR: at least one must be true
!true           // false  NOT: flips it

const age = 20;
const hasTicket = true;
const canEnter = age >= 18 && hasTicket;   // true
```

### Truthy and falsy

In conditions, every value counts as either true or false. These are **falsy**: `false`, `0`, `''` (empty string), `null`, `undefined`, `NaN`. **Everything else is truthy**, including `'0'`, `'false'`, `[]`, and `{}`.

```js
const username = '';
if (username) {
  console.log('Hi ' + username);
} else {
  console.log('Please enter a name');   // this runs, because '' is falsy
}
```

---

## 5. Strings

```js
const first = 'Ada';
const last = "Lovelace";

// Template literals (backticks) let you insert values with ${...}. Use these!
const full = `${first} ${last}`;              // 'Ada Lovelace'
const message = `In 5 years she'd be ${36 + 5}`;

full.length            // 12
full[0]                // 'A'   (counting starts at 0!)
full[full.length - 1]  // 'e'   (the last character)
full.at(-1)            // 'e'   (same thing, newer syntax)

// Strings have built-in methods. They return NEW strings (they never change the original)
full.toUpperCase()           // 'ADA LOVELACE'
full.toLowerCase()           // 'ada lovelace'
'  hi  '.trim()              // 'hi'
full.includes('Love')        // true
full.startsWith('Ada')       // true
full.indexOf('L')            // 4    (-1 if not found)
full.slice(0, 3)             // 'Ada'   (from index 0 up to, but NOT including, 3)
full.slice(4)                // 'Lovelace'
full.replace('Ada', 'Augusta')    // replaces the first match
'a-b-c'.replaceAll('-', ' ')      // 'a b c'
'a,b,c'.split(',')           // ['a', 'b', 'c']   (string → array)
'ha'.repeat(3)               // 'hahaha'
'7'.padStart(3, '0')         // '007'
```

📖 Full list: search "MDN String methods".

---

## 6. Numbers and Math

```js
Math.round(4.6)     // 5
Math.floor(4.6)     // 4   (round down)
Math.ceil(4.1)      // 5   (round up)
Math.max(3, 9, 2)   // 9
Math.min(3, 9, 2)   // 2
Math.abs(-7)        // 7
Math.random()       // random decimal between 0 (inclusive) and 1 (exclusive)
Math.floor(Math.random() * 6) + 1   // a random dice roll: 1 to 6

(9.876).toFixed(2)  // '9.88' (a string!)
Number('42')        // 42
Number('hello')     // NaN ("Not a Number")
parseInt('42px')    // 42
```

---

## 7. Conditionals

```js
const score = 85;

if (score >= 90) {
  console.log('A');
} else if (score >= 80) {
  console.log('B');      // ← this runs
} else {
  console.log('Keep going!');
}
```

**Ternary operator:** a compact if/else that produces a value:

```js
const status = age >= 18 ? 'adult' : 'minor';
//             condition ? if true : if false
```

**Switch:** compares one value against many options:

```js
switch (day) {
  case 'Saturday':
  case 'Sunday':
    console.log('Weekend!');
    break;                    // ← don't forget break, or it "falls through" to the next case
  case 'Monday':
    console.log('Ugh.');
    break;
  default:
    console.log('Weekday');
}
```

---

## 8. Loops

Loops repeat code.

```js
// for loop: when you know how many times
for (let i = 0; i < 5; i++) {
  console.log(i);   // 0, 1, 2, 3, 4
}
//   start    ; keep going while ; after each loop

// while loop: when you don't know how many times
let lives = 3;
while (lives > 0) {
  console.log(`Lives left: ${lives}`);
  lives--;
}

// for...of: loop over each item of an array (or each character of a string)
for (const letter of 'hey') {
  console.log(letter);   // 'h', 'e', 'y'
}

// break exits the loop early; continue skips to the next round
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;   // skip even numbers
  if (i > 7) break;            // stop completely after 7
  console.log(i);              // 1, 3, 5, 7
}
```

**The accumulator pattern** (you'll use it constantly):

```js
let total = 0;                 // 1. start with an "empty" value
for (let i = 1; i <= 5; i++) {
  total += i;                  // 2. build it up inside the loop
}
console.log(total);            // 3. use it after: 15
```

⚠️ **Infinite loops:** if the condition never becomes false, the loop never ends and your program freezes. Press `Ctrl + C` in the terminal to stop it.

---

## 9. Arrays

An **array** is an ordered list.

```js
const fruits = ['apple', 'banana', 'cherry'];

fruits[0]           // 'apple'  (index starts at 0)
fruits.length       // 3
fruits[fruits.length - 1]   // 'cherry' (last item)

fruits.push('mango');        // add to the END   → ['apple','banana','cherry','mango']
fruits.pop();                // remove from the END (and return it)
fruits.unshift('kiwi');      // add to the START
fruits.shift();              // remove from the START

fruits.includes('banana')    // true
fruits.indexOf('cherry')     // 2   (-1 if not found)
fruits.join(', ')            // 'apple, banana, cherry'  (array → string)
fruits.slice(0, 2)           // ['apple', 'banana']  (a copy of part of it)
fruits.slice()               // a copy of the whole array

// Loop over an array
for (const fruit of fruits) {
  console.log(fruit);
}

// When you need the index too
for (let i = 0; i < fruits.length; i++) {
  console.log(i, fruits[i]);
}
```

> 🤔 Wait, `fruits` is a `const` but we changed it with `push`? Yes! `const` means you can't **reassign** the variable (`fruits = [...]`), but you **can** change what's inside the array.

**Mutating vs not mutating:** `push`, `pop`, `shift`, `unshift`, `sort`, `reverse`, and `splice` **change the original array**. Often you'll want a **new** array instead, so the original stays safe:

```js
const numbers = [1, 2, 3];
const doubled = [];
for (const n of numbers) {
  doubled.push(n * 2);
}
// numbers is still [1, 2, 3]; doubled is [2, 4, 6]
```

Arrays can hold anything, even other arrays: `const grid = [[1, 2], [3, 4]]; grid[1][0]` is `3`.

---

## 10. Objects

An **object** groups related data using **key: value** pairs.

```js
const user = {
  name: 'Sam',
  age: 20,
  isStudent: true,
  hobbies: ['gaming', 'soccer'],
  address: {
    city: 'Chicago',
    zip: '60608',
  },
};

user.name                 // 'Sam'           (dot notation)
user['age']               // 20              (bracket notation)
user.address.city         // 'Chicago'
user.hobbies[0]           // 'gaming'

const key = 'isStudent';
user[key]                 // true   ← brackets let you use a variable as the key

user.age = 21;            // update
user.email = 'sam@x.com'; // add a new property
delete user.isStudent;    // remove a property

user.phone                // undefined (doesn't exist, no error)

Object.keys(user)         // ['name', 'age', 'hobbies', 'address', 'email']
Object.values(user)       // [ 'Sam', 21, [...], {...}, 'sam@x.com' ]
Object.entries(user)      // [ ['name','Sam'], ['age',21], ... ]

// Loop over an object
for (const [key, value] of Object.entries(user)) {
  console.log(`${key}: ${value}`);
}

// Make a COPY with some changes (the "spread" syntax ...). The original isn't touched.
const olderUser = { ...user, age: 22 };
```

**Arrays of objects** are how almost all real-world data looks (and exactly what your MongoDB database will give you):

```js
const products = [
  { name: 'Laptop', price: 999, inStock: true },
  { name: 'Mouse', price: 25, inStock: false },
];

for (const product of products) {
  if (product.inStock) console.log(product.name);
}
```

**Methods** are functions inside objects:

```js
const dog = {
  name: 'Rex',
  bark() {
    return `${this.name} says woof!`;   // "this" refers to the object
  },
};
dog.bark();   // 'Rex says woof!'
```

---

## 11. Functions

A **function** is a reusable recipe: inputs go in, an output comes out.

```js
//        name     parameters
function add(a, b) {
  return a + b;          // return sends the result back (and exits the function)
}

const result = add(2, 3);   // calling it with arguments 2 and 3 → result is 5
```

**`return` vs `console.log`:** this trips up every beginner. `console.log` just *displays* something. `return` *gives the value back* so other code can use it. A function without `return` gives back `undefined`. The exercises test what your functions **return**.

```js
function badDouble(n) {
  console.log(n * 2);    // shows 10, but returns undefined
}
function goodDouble(n) {
  return n * 2;          // returns 10
}
const x = badDouble(5);  // x is undefined 😢
const y = goodDouble(5); // y is 10 😀
```

**Default parameters:**

```js
function greet(name = 'friend') {
  return `Hello, ${name}!`;
}
greet();        // 'Hello, friend!'
greet('Sam');   // 'Hello, Sam!'
```

**Arrow functions:** a shorter way to write functions. You'll see these everywhere in React.

```js
const add = (a, b) => {
  return a + b;
};

const add2 = (a, b) => a + b;         // one expression? skip the braces and "return"
const square = (n) => n * n;
const sayHi = () => 'Hi!';            // no parameters
```

**Scope:** variables only exist inside the `{ }` block where they're declared.

```js
function test() {
  const secret = 42;
}
console.log(secret);   // ❌ ReferenceError: secret is not defined
```

**Functions are values.** You can store them in variables, pass them to other functions, and return them from functions:

```js
function doTwice(action) {
  action();
  action();
}
doTwice(() => console.log('Hi'));   // Hi Hi
```

A function passed into another function is called a **callback**. This idea powers events, array methods, and async code later.

**Rest parameters** collect any number of arguments into an array:

```js
function sumAll(...numbers) {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}
sumAll(1, 2, 3, 4);   // 10
```

**Closures:** a function "remembers" the variables from where it was created, even after the outer function is done:

```js
function makeCounter() {
  let count = 0;
  return () => {
    count++;
    return count;
  };
}
const counter = makeCounter();
counter();   // 1
counter();   // 2  ← it remembers count!
```

---

## 12. How to solve a coding problem 🧠

When you face an exercise and your mind goes blank, follow these steps:

1. **Understand it.** Re-read it. What goes in? What should come out? Write it in your own words.
2. **Work through examples by hand.** If `sumTo(4)` should return `10`, why? `1 + 2 + 3 + 4`. Do it on paper.
3. **Write the steps in plain English** (called *pseudocode*) as comments:
   ```js
   // start a total at 0
   // for each number from 1 to n
   //   add it to the total
   // return the total
   ```
4. **Turn each comment into code**, one line at a time.
5. **Test it**: run the check, read the output, `console.log` what's confusing.
6. **Clean it up** once it works.

---

## 🏋️ Exercises (auto-checked ✅)

Each exercise folder has a README, a `.js` file where you write code, and a `.test.js` file that checks your work. **Don't edit the test files.**

1. Open the `.js` file. Each function has a comment explaining what it should do, with examples.
2. Write your code where it says `TODO`.
3. Run the check from the repo root:
   ```bash
   npm run check -- 05-javascript-basics/exercises/01-variables-and-operators
   ```
4. Read the results. Fix failures one at a time. Repeat until all are ✅.

**Reading a failing test:**

```
✖ converts 100°C to 212°F
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

  + actual - expected

  + undefined
  - 212
```

This says: the test called `celsiusToFahrenheit(100)` and expected `212` (the `-` line), but your function returned `undefined` (the `+` line). Getting `undefined` usually means **you forgot to `return`**! Ignore the lines starting with `at ...` below it; they just show where in the test file the check happened.

| # | Exercise | Practices |
| - | -------- | --------- |
| 01 | [Variables and operators](exercises/01-variables-and-operators/) | `const`, `let`, types, math, comparisons |
| 02 | [Strings](exercises/02-strings/) | Template literals, string methods |
| 03 | [Conditionals](exercises/03-conditionals/) | `if`/`else`, ternary, `switch` |
| 04 | [Loops](exercises/04-loops/) | `for`, `while`, `for...of`, accumulators |
| 05 | [Arrays](exercises/05-arrays/) | Indexing, looping, building new arrays |
| 06 | [Objects](exercises/06-objects/) | Properties, nested data, arrays of objects |
| 07 | [Functions](exercises/07-functions/) | Defaults, callbacks, closures, rest params |
| 08 | [Challenges](exercises/08-challenges/) | Put it all together. Classic interview-style problems. |

Check the whole module at once with `npm run check -- 05-javascript-basics`.

---

## ✅ You're done when you can...

- [ ] Explain `const` vs `let`, and `===` vs `==`
- [ ] Use if/else, loops, arrays, and objects without looking up the syntax
- [ ] Explain the difference between `return` and `console.log`
- [ ] Write arrow functions and functions that take callbacks
- [ ] All 8 exercises pass ✅

Next up: **[06 · JavaScript Intermediate →](../06-javascript-intermediate/)**
