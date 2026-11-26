# 03 · State

Make components that **remember** things with `useState`. Edit `StateExercises.jsx`.

## Requirements

### `Counter({ step })`
- Shows `Count: 0` in a `<p>`
- Three buttons with exactly this text: `−` (minus), `+`, and `Reset`
  - `+` adds `step` (default `1`)
  - `−` subtracts `step`, but the count can **never go below 0**
  - `Reset` sets it back to 0
- The `−` button is **disabled** when the count is 0

> The minus button uses the real minus sign `−`, not a hyphen `-`. Copy it from here: **−**

### `LightSwitch()`
- Shows `The light is off` in a `<p>`, and a button `Turn on`
- Clicking the button switches to `The light is on` and the button text becomes `Turn off` (and back again)
- Bonus: change the background color of a wrapper `<div>` when the light is on

```bash
cd 12-react-basics/app
npm test -- 03-state
```

## Reminders

```jsx
const [count, setCount] = useState(0);
setCount(count + 1);              // fine
setCount((prev) => prev + 1);     // safest when the new value depends on the old one
```

Never change state directly (`count = 5` or `count++`). Always use the setter, or React won't re-render.
