# 06 · Objects

Group and look up data with objects, the shape of almost all real-world data (and exactly what MongoDB stores). Fill in `objects.js`.

```bash
npm run check -- 05-javascript-basics/exercises/06-objects
```

## Tips

- Dot notation (`person.name`) when you know the key; brackets (`obj[key]`) when the key is in a variable.
- To copy an object with changes, use spread: `{ ...person, age: 30 }`.
- `Object.keys(obj)`, `Object.values(obj)`, and `Object.entries(obj)` turn an object into arrays you can loop over.
- Counting things? Start with an empty object `{}` and add/increase keys as you go.
