# 02 · Box Model

Style a set of profile cards and learn how padding, borders, and margins really work. **Only edit `styles.css`.**

## Tasks

Follow the `TODO`s in `styles.css`.

## DevTools investigation 🔍

1. Right-click a card → **Inspect**. In the **Computed** tab, find the box model diagram. Hover over each layer (margin, border, padding, content) and watch it highlight on the page.
2. Temporarily **remove** the `box-sizing: border-box` rule (TODO 1). What happens to the cards' width? Put it back.
3. Answer in a comment at the bottom of `styles.css`:
   - A box has `width: 300px; padding: 20px; border: 5px solid;`. How wide is it on screen with `box-sizing: content-box`? With `border-box`?

## ✅ Checklist

- [ ] Cards have padding, borders, rounded corners, and space between them
- [ ] The container is centered and doesn't get wider than 800px
- [ ] The featured card stands out
- [ ] The buttons are spaced nicely and look clickable
- [ ] Answered the width question
