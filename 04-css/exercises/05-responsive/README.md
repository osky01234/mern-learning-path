# 05 · Responsive Design

This page was built **desktop-only** with fixed pixel widths. On a phone it's a disaster: things overflow and you have to scroll sideways. Your job: rewrite `styles.css` **mobile-first** so it looks great on every screen.

## Before you start

1. Open `index.html` in your browser, open DevTools, and turn on the **device toolbar** (`Ctrl + Shift + M`).
2. Pick a phone size (like iPhone SE). See the horizontal scrolling? Things cut off? That's what you're fixing.

## Tasks

Follow the `TODO`s in `styles.css`. The goal:

| Part | Phone (default) | Tablet (≥ 600px) | Desktop (≥ 1000px) |
| ---- | --------------- | ---------------- | ------------------ |
| Nav | Links stacked under the logo | Logo left, links right in a row | same as tablet |
| Cards | 1 column | 2 columns | 3 columns |
| About section | Image above text | Image above text | Image and text side by side |
| Heading size | Smaller | grows smoothly | Bigger |

Rules:
- **No fixed widths in px** for layout (use `%`, `fr`, `max-width`, `min()`)
- Base styles are for phones. Use `@media (min-width: ...)` to **add** styles for bigger screens.
- Images must never overflow their container.

## ✅ Checklist

- [ ] No horizontal scrolling at 320px wide (the smallest common phone width)
- [ ] Cards go 1 → 2 → 3 columns as the screen gets wider
- [ ] Nav stacks on phones, sits in a row on bigger screens
- [ ] About section goes side by side only on desktop
- [ ] The heading uses `clamp()` to scale smoothly
- [ ] Tested at phone, tablet, and desktop sizes in DevTools
