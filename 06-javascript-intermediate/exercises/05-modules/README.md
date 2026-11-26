# 05 · Modules

This folder is a tiny utility library split across files, but **nothing is exported yet**, so nothing can use it. Wire it up with `export` and `import`.

```bash
npm run check -- 06-javascript-intermediate/exercises/05-modules
```

## Tasks

1. **`format.js`**: finish both functions and make them **named exports**.
2. **`math.js`**: finish both functions. Make `clamp` the **default export** and `roundTo` a **named export**.
3. **`index.js`**: re-export everything so other code can import it all from one place:
   ```js
   import { formatPrice, pluralize, clamp, roundTo } from './index.js';
   ```
4. **`demo.js`**: import from `./index.js` and run it with `node 06-javascript-intermediate/exercises/05-modules/demo.js` to see your library in action.

## Tips

- Named export: put `export` in front of a function, or write `export { a, b };` at the bottom.
- Default export: `export default function clamp(...) { }`.
- Re-exporting a default export under a name: `export { default as clamp } from './math.js';`.
