# 01 · JSX and Components

Build a profile card for Ada Lovelace, the world's first computer programmer. Edit `ProfileCard.jsx`.

## Requirements

`ProfileCard` should render an `<article>` with `className="card"` containing:

1. An `<img>` with `src="https://api.dicebear.com/9.x/initials/svg?seed=Ada%20Lovelace"`, `alt="Portrait of Ada Lovelace"`, and `width="96"`
2. An `<h2>` with the text `Ada Lovelace`
3. A `<p>` with the text `First computer programmer`
4. A `<p>` with the text `She wrote the first program X years ago.` where **X is calculated** in JavaScript: the current year minus 1843 (use `new Date().getFullYear()` and curly braces `{}` in your JSX)
5. A `Skills` component (write it in the same file!) that renders a `<ul>` with three `<li>`s: `Mathematics`, `Poetry`, `Algorithms`. Use `<Skills />` inside `ProfileCard`.

## Check it

```bash
cd 12-react-basics/app
npm test -- 01-jsx
```

And see it in the browser with `npm run dev`.

## JSX reminders

- `class` → `className`
- Every tag must close: `<img ... />`
- A component returns **one** root element (wrap siblings in a `<div>` or `<>...</>`)
- `{ }` runs JavaScript inside JSX: `<p>{2 + 2}</p>`
- Component names start with a **capital letter**
