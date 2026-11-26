# 04 · Events and Conditional Rendering

Respond to clicks and typing, and show different UI depending on state. Edit `EventExercises.jsx`.

## Requirements

### `LikeButton({ initialLikes })`
- `initialLikes` defaults to `0`
- Shows a button with the text `🤍 Like (N)` where N is the number of likes
- Clicking it **likes**: the text becomes `❤️ Liked (N+1)`
- Clicking again **unlikes**: back to `🤍 Like (N)`
- Hint: you only need ONE boolean in state (`liked`). The number shown can be calculated from it!

### `PasswordField()`
- A labelled password input: `<label htmlFor="password">Password</label>` + `<input id="password" type="password" />`
- A button that says `Show`; clicking it changes the input's `type` to `"text"` and the button to `Hide` (and back)
- A message below the input:
  - empty → no message at all
  - 1 to 7 characters → `<p className="error">Too short</p>`
  - 8 or more characters → `<p className="success">Looks good ✓</p>`

### `Spoiler({ text })`
- A button `Show spoiler`
- When clicked, displays the `text` in a `<p>` and the button changes to `Hide spoiler`
- When hidden, the text is **not in the page at all** (not just invisible). Use `&&` or a ternary.

```bash
cd 12-react-basics/app
npm test -- 04-events
```
