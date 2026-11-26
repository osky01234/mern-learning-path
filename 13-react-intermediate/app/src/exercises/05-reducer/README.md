# 05 · useReducer ✅

Write a reducer that manages a todo list. Because a reducer is a plain JavaScript function, it has **automated tests**. The page (`ReducerExercise.jsx`) uses your reducer with `useReducer`, so once the tests pass, the todo app works too. View it at http://localhost:5173/05-reducer.

Edit `todoReducer.js`, then check it **from the repo root**:

```bash
npm run check -- 13-react-intermediate/app/src/exercises/05-reducer
```

## The state

```js
{
  todos: [{ id: 'abc', text: 'Learn reducers', done: false }],
  filter: 'all', // 'all' | 'active' | 'completed'
}
```

## Actions to handle

| Action | What happens |
| ------ | ------------ |
| `{ type: 'added', id, text }` | Add `{ id, text, done: false }` to the end. Trim the text; if it's blank, change nothing. |
| `{ type: 'toggled', id }` | Flip that todo's `done` |
| `{ type: 'edited', id, text }` | Change that todo's text (trimmed); if it's blank, change nothing |
| `{ type: 'deleted', id }` | Remove that todo |
| `{ type: 'clearedCompleted' }` | Remove all done todos |
| `{ type: 'filterChanged', filter }` | Set the filter |
| anything else | `throw new Error(\`Unknown action: ${action.type}\`)` |

Also write two **selectors** (functions that calculate values from state):
- `selectVisibleTodos(state)`: the todos matching the current filter
- `selectRemainingCount(state)`: how many todos aren't done

## Rules
- **Never mutate** `state` or the todos. Return new objects and arrays (spread, `map`, `filter`). The tests check this!
- Reducers must be **pure**: no API calls, no `Math.random()`, no `Date.now()` inside. (That's why the page creates the `id` and passes it *in* the action.)
