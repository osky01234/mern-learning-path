# 03 · Conditionals

Make decisions in code with `if`/`else if`/`else`, the ternary operator, and `switch`. Fill in `conditionals.js`.

```bash
npm run check -- 05-javascript-basics/exercises/03-conditionals
```

## Tips

- **Order matters** in `if`/`else if` chains. Check the most specific (or highest) case first. For grades, check `>= 90` before `>= 80`.
- A function can have several `return` statements. The first one that runs ends the function.
- When a condition is already a boolean, you can return it directly: `return age >= 18;` instead of `if (age >= 18) { return true; } else { return false; }`.
