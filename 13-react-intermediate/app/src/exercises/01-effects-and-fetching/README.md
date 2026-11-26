# 01 · Effects and Fetching

Practice `useEffect` with a timer, the document title, and loading real data. Edit `EffectsExercise.jsx`, and view it at http://localhost:5173/01-effects.

## Part A: `Clock`
- Shows the current time (`new Date().toLocaleTimeString()`), updating every second
- Uses `setInterval` in an effect **with a cleanup** that calls `clearInterval`
- Test the cleanup: click the "Hide clock" button (already written), then check the console. There should be no errors or leftover ticking. (Add a `console.log('tick')` inside the interval to see it stop.)

## Part B: `ClickTitle`
- A button `Clicked N times` that counts clicks
- An effect that sets `document.title` to `Clicked N times`. Look at the browser tab!
- Use the right dependency array, so the effect only re-runs when the count changes

## Part C: `UserDirectory`
Load users from `https://jsonplaceholder.typicode.com/users`:
- While loading: `Loading users...`
- On error: the message in `<p className="error">`, plus a `Try again` button that reloads
- On success: a grid of cards (`className="card"`) showing each user's **name**, **email**, and **company name** (`user.company.name`)
- A `Reload` button that fetches again (hint: keep a `reloadKey` number in state, add it to the effect's dependencies, and increase it to re-run the effect)
- Cancel the request in the cleanup with an `AbortController`

**Test your error state:** temporarily change the URL to something broken (like `/usersXYZ`), or turn off your Wi-Fi. Do you see your error message and Try again button?

## ✅ Checklist
- [ ] The clock ticks every second and stops when hidden
- [ ] The tab title shows the click count
- [ ] Users load with a loading message first
- [ ] Errors show a message and a working Try again button
- [ ] Reload fetches the data again
- [ ] In the DevTools Network tab, you see the request (twice in development because of StrictMode, and the first one is cancelled. That's your AbortController working!)
