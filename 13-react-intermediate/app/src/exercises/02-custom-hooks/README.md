# 02 · Custom Hooks

Extract reusable logic into your own hooks. Edit `useFetch.js` and `useLocalStorage.js`. The page (`CustomHooksExercise.jsx`) already uses them, so it starts working as soon as your hooks do. View it at http://localhost:5173/02-custom-hooks.

## `useFetch(url)`

Returns `{ data, loading, error, refetch }`:
- Fetches `url` when the component mounts **and whenever `url` changes**
- `loading` is `true` while fetching
- `error` is an error message string (or `null`). Non-ok responses count as errors!
- `refetch()` loads the same URL again
- Cancels the previous request (AbortController) when the URL changes or the component unmounts

## `useLocalStorage(key, initialValue)`

Works exactly like `useState`, returning `[value, setValue]`, but:
- On the first render, it reads the saved value from `localStorage` (parsed from JSON), or uses `initialValue` if nothing is saved
- Every time the value changes, it saves it to `localStorage` (as JSON)

## ✅ Checklist
- [ ] The posts list loads, shows "Loading...", and the user picker changes which posts are shown (the URL changes, so `useFetch` refetches)
- [ ] The Refresh button calls `refetch`
- [ ] Type in the notepad, refresh the page, and your note is still there
- [ ] The "Favorite color" picker is remembered after a refresh too
- [ ] **Bonus:** go back to exercise 01 and rewrite `UserDirectory` using `useFetch`. Notice how much shorter it gets!
