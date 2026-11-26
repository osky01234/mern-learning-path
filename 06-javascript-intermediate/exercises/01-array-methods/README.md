# 01 · Array Methods

Analyze a product catalog using `map`, `filter`, `reduce`, `find`, `some`, `every`, and `sort`. Fill in `arrayMethods.js`.

```bash
npm run check -- 06-javascript-intermediate/exercises/01-array-methods
```

## The rule for this exercise

**No `for` loops or `while` loops!** Use array methods only. Most answers are a single line.

## The data

Every function receives an array of products shaped like this:

```js
{ id: 1, name: 'Laptop', price: 999.99, category: 'tech', stock: 5 }
```

## Tips

- Not sure which method to use? Ask yourself what you want back:
  - *A new array, same length, transformed* → `map`
  - *A new array with some items removed* → `filter`
  - *One item* → `find`
  - *true/false* → `some` / `every`
  - *One value built from everything (a number, an object...)* → `reduce`
- `sort` mutates! Copy first with `[...arr]`, or use `toSorted`.
