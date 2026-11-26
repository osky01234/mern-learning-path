# 02 · Text and Links

`index.html` contains a page about the history of the web, but it's just plain text crammed into one paragraph. Turn it into proper HTML.

## Tasks

Open `index.html` and edit it so that:

1. `"A Short History of the Web"` is the `h1`.
2. Each of the three section titles (`The Beginning`, `The Browser Wars`, `The Modern Web`) is an `h2`, and each has an `id` (`beginning`, `browser-wars`, `modern-web`).
3. The text under each title is split into proper `<p>` paragraphs.
4. **Tim Berners-Lee** is in `<strong>` and the word *revolutionary* is in `<em>`.
5. Right under the `h1`, add a **table of contents**: three links that jump to each section (`href="#beginning"` etc.).
6. In "The Modern Web", turn `MDN Web Docs` into a link to `https://developer.mozilla.org` that opens in a new tab (remember `rel="noopener noreferrer"`).
7. At the bottom, add a link to `sources.html` with the text `See my sources`. Create `sources.html` with the boilerplate, an `h1` of `Sources`, and a link back to `index.html`.
8. Add an email link at the very bottom: `Questions? Email me` that opens a new email to any address.

## ✅ Checklist

- [ ] Clicking a table-of-contents link jumps to that section
- [ ] The MDN link opens in a new tab
- [ ] You can navigate to `sources.html` and back
- [ ] Headings are in order (h1 → h2)
- [ ] Validator shows no errors
