# 06 · Semantic Layout

`index.html` is a small news site built with **only `div`s** ("div soup"). It looks fine but means nothing to screen readers or search engines.

## Tasks

Refactor `index.html` (change the structure without changing what it shows):

1. Replace each `div` with the most fitting semantic element: `header`, `nav`, `main`, `article`, `section`, `aside`, `footer`. The `class` names are hints!
2. The navigation links should be in a `<ul>` with `<li>` items, inside `<nav>`.
3. Fix the headings so there's exactly **one** `h1`, and every article has an `h2`.
4. The "fake button" (`<div class="button" ...>`) should become a real `<button>`.
5. The image is missing an `alt`. Add one.
6. Each article has a date. Wrap it in `<time datetime="2026-03-14">March 14, 2026</time>` (with the right date for each).
7. Remove the `class` attributes that only described what the element was (like `class="header"`), since the element names now say that.

When you're done, there should be **zero** `div`s left.

## ✅ Checklist

- [ ] No `div`s remain
- [ ] One `h1`, and an `h2` for each article
- [ ] Nav links are a list inside `nav`
- [ ] A real `<button>` is used
- [ ] The image has `alt` text
- [ ] Dates use `<time>`
- [ ] The page still shows all the same content
