# 🛠️ Project: Todo App

Build a real todo app. The HTML and CSS are done for you so you can focus on JavaScript. Write everything in `app.js`.

This project is a rite of passage. Every developer has built one. It teaches the fundamentals you'll use in every app: **state, rendering, events, and persistence**.

## Requirements

### Core
- [ ] Type a todo and press Enter (or click **Add**) to add it to the list
- [ ] Empty or whitespace-only todos are ignored
- [ ] Click a todo's checkbox to mark it complete/incomplete (completed todos get the `completed` class: crossed out)
- [ ] Click a todo's ✕ button to delete it
- [ ] The footer shows how many todos are left: "3 items left" / "1 item left"
- [ ] Filter buttons show **All**, **Active** (not completed), or **Completed** todos. The current filter button has the `selected` class.
- [ ] **Clear completed** removes all completed todos
- [ ] Todos are saved to localStorage and are still there after refresh
- [ ] When there are no todos at all, show the "Nothing to do. Enjoy your day! ☀️" message

### Code quality
- [ ] Use the **state → render** pattern: one `todos` array, one `filter` variable, one `render()` function
- [ ] Each todo is an object: `{ id, text, completed }`. Make ids with `crypto.randomUUID()`, which gives a unique string every time. (`Date.now()` can give two todos the same id if they are added in the same millisecond!)
- [ ] Use **event delegation**: one listener on the list for both checkboxes and delete buttons
- [ ] Never use `innerHTML` with the todo text (XSS!). Use `textContent`.
- [ ] Save to localStorage in **one** place (e.g. at the end of `render()` or in a `save()` helper)

### Bonus 🌟
- [ ] Double-click a todo's text to edit it (Enter saves, Escape cancels)
- [ ] "Mark all complete" button
- [ ] Remember the selected filter in localStorage too
- [ ] Show when each todo was created ("2 minutes ago")
- [ ] Drag and drop to reorder (hard!)

## Suggested steps

1. Make adding work: state array + render function + form submit. Don't worry about saving yet.
2. Make delete work (event delegation + `filter`).
3. Make toggle work (`map` with spread).
4. Add the counter.
5. Add filters.
6. Add "Clear completed".
7. Add localStorage.
8. Test everything again, then try a bonus.

When it works, add it to your portfolio! You can deploy it with GitHub Pages exactly like your portfolio site.
