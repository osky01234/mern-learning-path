# 04 · CSS

⏱️ About 30 hours · 🎯 Goal: make pages look good and work on every screen size.

If HTML is the skeleton, **CSS (Cascading Style Sheets)** is the skin and clothes. CSS controls colors, fonts, spacing, and layout. This module takes a while because layout takes practice. That's normal.

---

## 1. Adding CSS to a page

Put your CSS in a separate file and link it in the `<head>`:

```html
<head>
  <link rel="stylesheet" href="styles.css" />
</head>
```

(You *can* also write CSS in a `<style>` tag or a `style="..."` attribute, but separate files keep things clean.)

## 2. Syntax

```css
selector {
  property: value;
  another-property: value;
}
```

```css
h1 {
  color: navy;
  font-size: 2rem;
}
```

"Find every `h1` and make it navy and 2rem big." Don't forget the semicolons.

---

## 3. Selectors: choosing what to style

```css
p { }                 /* element: every <p> */
.card { }             /* class: every element with class="card" */
#main-title { }       /* id: the ONE element with id="main-title" */
nav a { }             /* descendant: every <a> inside a <nav> */
.card > h2 { }        /* child: <h2> directly inside .card */
h1, h2, h3 { }        /* group: all of these */
a:hover { }           /* pseudo-class: a link while the mouse is over it */
input:focus { }       /* an input that's selected */
li:first-child { }    /* the first <li> in its parent */
li:nth-child(odd) { } /* every odd <li> (great for striped tables) */
button:disabled { }
```

```html
<h1 id="main-title">Hi</h1>
<div class="card featured">...</div>   <!-- an element can have several classes -->
```

**Use classes for almost everything.** Avoid styling with ids. They're too strong and can't be reused (see specificity below).

### The cascade and specificity

When two rules conflict, which wins?

1. **Specificity:** the more specific selector wins. Roughly: `id` (strongest) > `.class` / `:hover` > `element` (weakest). Inline `style=""` beats them all.
2. **Order:** if specificity is equal, the rule written **last** wins.

```css
p { color: black; }
.intro { color: blue; }   /* wins for <p class="intro">, since a class beats an element */
p { color: red; }         /* still loses to .intro, despite coming later */
```

> 🚫 Avoid `!important`. It's a sledgehammer that makes CSS hard to maintain. If you need it, your selectors probably need rethinking.

### Inheritance

Some properties (like `color`, `font-family`, `line-height`) pass down from parent to children. So set your fonts once on `body`, and everything inside gets them.

---

## 4. Colors and units

```css
color: tomato;                    /* named color */
color: #ff6347;                   /* hex */
color: rgb(255 99 71);            /* red green blue (0 to 255) */
color: rgb(255 99 71 / 50%);      /* 50% transparent */
color: hsl(9 100% 64%);           /* hue saturation lightness: easiest to tweak by hand */
background-color: #f5f5f5;
```

| Unit | Meaning | Use for |
| ---- | ------- | ------- |
| `px` | Pixels | Borders, small fixed sizes |
| `rem` | Multiples of the root font size (usually 16px) | **Font sizes, spacing.** Respects user settings. |
| `em` | Multiples of the element's own font size | Padding that should scale with text |
| `%` | Percent of the parent | Widths |
| `vw` / `vh` | Percent of the viewport (screen) width/height | Full-screen sections |

---

## 5. Text and fonts

```css
body {
  font-family: 'Inter', system-ui, sans-serif;  /* fallbacks in case the first isn't available */
  font-size: 1rem;
  line-height: 1.6;          /* space between lines; 1.5 to 1.7 is very readable */
  color: #222;
}

h1 {
  font-size: 2.5rem;
  font-weight: 700;          /* 400 = normal, 700 = bold */
  letter-spacing: -0.02em;
  text-align: center;
  text-transform: uppercase;
}

a {
  text-decoration: none;     /* remove the underline */
}
```

**Free fonts:** go to https://fonts.google.com, pick a font, and copy the `<link>` tag it gives you into your `<head>`.

---

## 6. The box model 📦

**Every element is a box.** From inside out:

```
┌─────────────── margin (space outside, between boxes) ───────────────┐
│  ┌──────────── border ───────────────────────────────────────────┐  │
│  │  ┌───────── padding (space inside, around content) ────────┐  │  │
│  │  │                                                         │  │  │
│  │  │                       CONTENT                           │  │  │
│  │  │                                                         │  │  │
│  │  └─────────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

```css
.card {
  width: 300px;
  padding: 1.5rem;              /* all sides */
  padding: 1rem 2rem;           /* top/bottom  left/right */
  padding: 1rem 2rem 0.5rem 2rem; /* top right bottom left (clockwise, like a clock) */
  border: 2px solid #ddd;
  border-radius: 12px;          /* rounded corners */
  margin: 0 auto;               /* top/bottom 0, left/right auto: centers a block with a width! */
}
```

### Always use `border-box`

By default, `width: 300px` sets only the *content* width, and padding and border are added on top (so the box ends up wider than 300px 🤯). This fixes it:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

Now `width` includes padding and border. **Put this at the top of every stylesheet.**

> 🔍 **DevTools tip:** inspect any element (right-click → Inspect). In the **Computed** tab you'll see a diagram of its box model. You can also edit CSS live in the **Styles** panel. It's the fastest way to experiment.

### Display

```css
display: block;         /* full width, starts on a new line (div, p, h1) */
display: inline;        /* flows with text; width/height ignored (span, a) */
display: inline-block;  /* flows with text but respects width/height */
display: none;          /* hidden completely */
display: flex;          /* flexbox layout (next section) */
display: grid;          /* grid layout */
```

---

## 7. Flexbox: layout in one direction

Flexbox arranges children in a **row** or a **column**. It's perfect for navbars, rows of cards, and centering things.

```css
.container {
  display: flex;
  flex-direction: row;             /* or column */
  justify-content: space-between;  /* along the main axis: flex-start | center | flex-end | space-between | space-around | space-evenly */
  align-items: center;             /* along the cross axis: stretch | flex-start | center | flex-end */
  gap: 1rem;                       /* space between children */
  flex-wrap: wrap;                 /* allow wrapping to the next line */
}

.child {
  flex: 1;          /* grow to fill available space equally */
}
```

**Classic recipes:**

```css
/* Navbar: logo on the left, links on the right */
.navbar { display: flex; justify-content: space-between; align-items: center; }

/* Perfectly center something inside a box */
.center-me { display: flex; justify-content: center; align-items: center; min-height: 100vh; }

/* Row of equal-width cards that wrap on small screens */
.cards { display: flex; flex-wrap: wrap; gap: 1rem; }
.cards > * { flex: 1 1 250px; }   /* grow, shrink, start at 250px */
```

🎮 **Practice:** play all 24 levels of [Flexbox Froggy](https://flexboxfroggy.com) before the flexbox exercise.

---

## 8. Grid: layout in two directions

Grid handles rows **and** columns at once. It's perfect for galleries and whole-page layouts.

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);   /* 3 equal columns ("fr" = fraction of free space) */
  gap: 1rem;
}

/* The magic responsive gallery: as many 200px+ columns as fit, no media queries needed */
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}

/* Make one item span 2 columns */
.featured { grid-column: span 2; }
```

**Page layout with named areas:**

```css
.page {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    'header  header'
    'sidebar main'
    'footer  footer';
  min-height: 100vh;
}
header { grid-area: header; }
aside  { grid-area: sidebar; }
main   { grid-area: main; }
footer { grid-area: footer; }
```

**Flexbox or Grid?** Flexbox for a single row/column of things; Grid for two-dimensional layouts. You'll often use both together.

🎮 **Practice:** play [Grid Garden](https://cssgridgarden.com) before the grid exercise.

---

## 9. Positioning

```css
position: static;    /* default, normal flow */
position: relative;  /* normal flow, but you can nudge it with top/left, AND it becomes an anchor for absolute children */
position: absolute;  /* removed from flow, placed relative to the nearest positioned ancestor */
position: fixed;     /* stuck to the screen, even when scrolling (e.g. a chat button) */
position: sticky;    /* normal until you scroll past it, then it sticks (e.g. a header) */
```

```css
/* A "NEW" badge in the corner of a card */
.card { position: relative; }
.badge { position: absolute; top: 0.5rem; right: 0.5rem; }

/* A header that sticks to the top as you scroll */
header { position: sticky; top: 0; z-index: 10; }  /* z-index: what's on top when overlapping */
```

---

## 10. Responsive design 📱💻

Your site must work on phones (most web traffic!), tablets, and desktops.

**Rule 1:** always include the viewport meta tag (it's in the boilerplate).

**Rule 2: mobile-first.** Write styles for small screens first, then add **media queries** for bigger screens:

```css
/* Mobile (default): one column */
.cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

/* Tablets and up */
@media (min-width: 600px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}

/* Desktops and up */
@media (min-width: 1000px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
}
```

**Rule 3:** use flexible sizes:

```css
img { max-width: 100%; height: auto; }   /* images never overflow their container */

.container {
  width: min(1100px, 100% - 2rem);       /* max 1100px wide, with 1rem of space each side on small screens */
  margin-inline: auto;                   /* center it */
}

h1 { font-size: clamp(2rem, 5vw, 3.5rem); }  /* grows with the screen, between a min and a max */
```

> 🔍 **Test it:** in DevTools, click the **device toolbar** icon (📱, or `Ctrl+Shift+M`) to see your page at phone sizes.

---

## 11. CSS variables (custom properties)

Define values once and reuse them. Change your whole color scheme in one place:

```css
:root {
  --color-primary: #4f46e5;
  --color-text: #1f2937;
  --color-bg: #ffffff;
  --radius: 12px;
  --space: 1rem;
}

.button {
  background: var(--color-primary);
  border-radius: var(--radius);
  padding: calc(var(--space) / 2) var(--space);
}
```

---

## 12. A little polish

```css
.button {
  transition: transform 150ms ease, background-color 150ms ease;
}
.button:hover {
  transform: translateY(-2px);
  background-color: #4338ca;
}

.card {
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.08);
}

/* Show a clear outline when navigating with the keyboard */
:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}
```

---

## 13. A starter stylesheet

Start new projects with something like this:

```css
*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  line-height: 1.6;
}

img { max-width: 100%; display: block; }

input, button, textarea, select { font: inherit; }
```

---

## 🏋️ Exercises

Each exercise has an `index.html` (don't change it unless told to) and a `styles.css` with TODOs for you.

1. [01 · Selectors and colors](exercises/01-selectors-and-colors/)
2. [02 · Box model](exercises/02-box-model/)
3. [03 · Flexbox](exercises/03-flexbox/): play Flexbox Froggy first!
4. [04 · Grid](exercises/04-grid/): play Grid Garden first!
5. [05 · Responsive](exercises/05-responsive/)

**Bonus practice:** go back to your recipe page from module 03 and style it.

## 🛠️ Project

**[Portfolio site](project-portfolio/)**: your personal developer website, deployed live with GitHub Pages.

---

## ✅ You're done when you can...

- [ ] Link a stylesheet and target elements with classes, descendants, and pseudo-classes
- [ ] Explain specificity and the box model
- [ ] Build a navbar and center things with Flexbox
- [ ] Build a gallery and a page layout with Grid
- [ ] Make a page mobile-first with media queries
- [ ] Use CSS variables
- [ ] Have a live portfolio site

Next up: **[05 · JavaScript Basics →](../05-javascript-basics/)**
