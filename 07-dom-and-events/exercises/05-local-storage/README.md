# 05 · Local Storage

Make three features that **survive a page refresh**.

Use DevTools → **Application** → **Local Storage** to watch your saved values change. You can also delete them there to start fresh.

## ✅ Checklist

**Theme toggle**
- [ ] Clicking the button switches between light and dark mode (toggle the `dark` class on `<body>`)
- [ ] The button text says "Switch to dark mode" or "Switch to light mode" as appropriate
- [ ] Refresh the page: your theme is remembered

**Auto-saving notes**
- [ ] Whatever you type in the textarea is saved on every keystroke
- [ ] Refresh: your notes are still there
- [ ] The "Clear notes" button empties the textarea and removes the saved notes

**Visit counter**
- [ ] Shows "You've visited this page N times", going up by 1 on every refresh
- [ ] Remember: localStorage stores **strings**. `'1' + 1` is `'11'`! Convert with `Number()`.

**Favorites (uses JSON)**
- [ ] Clicking a ☆ star next to a language toggles it as a favorite (★)
- [ ] Favorites are saved as a JSON array, e.g. `["JavaScript","Python"]`
- [ ] Refresh: your favorites still show as ★
