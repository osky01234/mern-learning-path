# 03 · HTML

⏱️ About 12 hours · 🎯 Goal: structure any web page's content with clean, meaningful HTML.

HTML (HyperText Markup Language) is the **skeleton** of every web page. It's not a programming language. It doesn't "do" anything. It **describes content**: "this is a heading, this is a paragraph, this is a link."

---

## 1. Elements, tags, and attributes

```html
<a href="https://github.com" target="_blank">Visit GitHub</a>
│ │                         │                │            │
│ └ attribute               └ attribute      └ content    └ closing tag
└ opening tag
```

- An **element** is usually an opening tag, content, and a closing tag: `<p>Hello</p>`.
- **Attributes** go in the opening tag and give extra info: `href="..."`.
- Some elements are **self-closing** (no content, no closing tag): `<img>`, `<br>`, `<input>`, `<meta>`.
- Elements **nest** inside each other. Close them in reverse order:

```html
<p>This is <strong>very <em>important</em></strong>.</p>   <!-- ✅ -->
<p>This is <strong>very <em>important</strong></em>.</p>   <!-- ❌ crossed tags -->
```

- `<!-- this is a comment -->`: the browser ignores it.

---

## 2. The boilerplate

Every HTML page starts with this structure:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Page</title>
  </head>
  <body>
    <h1>Hello, world!</h1>
  </body>
</html>
```

| Part | Purpose |
| ---- | ------- |
| `<!DOCTYPE html>` | "This is modern HTML." |
| `<html lang="en">` | The root element; `lang` helps screen readers and search engines. |
| `<head>` | Info *about* the page (not shown on it): title, character set, CSS links. |
| `<meta charset="UTF-8">` | Lets you use any character, including emoji 😀. |
| `<meta name="viewport" ...>` | Makes the page work properly on phones. **Always include it.** |
| `<title>` | The text on the browser tab. |
| `<body>` | Everything visible on the page. |

> ⚡ **VS Code shortcut:** in an empty `.html` file, type `!` and press **Tab**. Boom, boilerplate. (This is called **Emmet**. It also works for tags: type `ul>li*3` and press Tab.)

### Viewing your page

Right-click your HTML file in VS Code → **Show Preview** (from the Live Preview extension), or open it in the browser. The preview updates every time you save.

---

## 3. Text

```html
<h1>Main title (one per page)</h1>
<h2>Section title</h2>
<h3>Sub-section title</h3>
<!-- ...down to h6 -->

<p>A paragraph of text. Browsers ignore extra    spaces
and line breaks in your code.</p>

<p>Use <strong>strong</strong> for important text (bold)
and <em>em</em> for emphasis (italic).</p>

<p>Line one<br />Line two</p>   <!-- br = line break; use sparingly -->

<hr />   <!-- a thematic break (horizontal line) -->

<blockquote>A quote from somewhere else.</blockquote>

<code>let x = 5;</code>   <!-- inline code -->
```

**Use headings in order** (h1 → h2 → h3). Don't pick a heading because of its size; that's CSS's job. Headings are an outline of your page, and screen readers use them to navigate.

---

## 4. Links

```html
<!-- To another website (absolute URL) -->
<a href="https://developer.mozilla.org">MDN Web Docs</a>

<!-- Open in a new tab -->
<a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>

<!-- To another page in your project (relative path) -->
<a href="about.html">About me</a>
<a href="pages/contact.html">Contact</a>
<a href="../index.html">Back home</a>

<!-- To a section on the same page -->
<a href="#recipes">Jump to recipes</a>
...
<h2 id="recipes">Recipes</h2>

<!-- Email and phone -->
<a href="mailto:me@example.com">Email me</a>
<a href="tel:+15555551234">Call me</a>
```

Write link text that makes sense on its own: "Read the setup guide" ✅, not "click here" ❌.

---

## 5. Images

```html
<img src="images/dog.jpg" alt="A golden retriever catching a frisbee" width="400" />
```

- `src`: path or URL to the image
- `alt`: **always include it.** It describes the image for blind users (screen readers read it aloud) and shows if the image fails to load. Describe what matters. If the image is purely decorative, use `alt=""`.
- `width`/`height`: optional, but help the page avoid jumping around as images load

To give an image a caption:

```html
<figure>
  <img src="images/chart.png" alt="Bar chart of sales rising each month in 2026" />
  <figcaption>Sales grew every month.</figcaption>
</figure>
```

---

## 6. Lists

```html
<!-- Unordered (bullets) -->
<ul>
  <li>Eggs</li>
  <li>Milk</li>
</ul>

<!-- Ordered (numbers) -->
<ol>
  <li>Preheat the oven</li>
  <li>Mix the ingredients</li>
</ol>

<!-- Nested: a list inside a list item -->
<ul>
  <li>Fruits
    <ul>
      <li>Apple</li>
      <li>Mango</li>
    </ul>
  </li>
</ul>
```

Fun fact: website navigation menus are usually just a `<ul>` of links, styled with CSS.

---

## 7. Tables

Use tables for **tabular data** (rows and columns of related info), *never* for page layout.

```html
<table>
  <caption>Weekly study plan</caption>
  <thead>
    <tr>
      <th scope="col">Day</th>
      <th scope="col">Topic</th>
      <th scope="col">Hours</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Monday</td>
      <td>HTML</td>
      <td>2</td>
    </tr>
    <tr>
      <td>Tuesday</td>
      <td>CSS</td>
      <td>1.5</td>
    </tr>
  </tbody>
</table>
```

`tr` = table row, `th` = header cell, `td` = data cell.

---

## 8. Forms

Forms collect input from users. You'll use them *constantly*: sign-up, login, search, "add a todo."

```html
<form action="/signup" method="POST">
  <label for="name">Name</label>
  <input type="text" id="name" name="name" required />

  <label for="email">Email</label>
  <input type="email" id="email" name="email" placeholder="you@example.com" required />

  <label for="password">Password</label>
  <input type="password" id="password" name="password" minlength="8" required />

  <label for="level">Experience</label>
  <select id="level" name="level">
    <option value="beginner">Beginner</option>
    <option value="intermediate">Intermediate</option>
  </select>

  <fieldset>
    <legend>Favorite stack</legend>
    <input type="radio" id="mern" name="stack" value="mern" checked />
    <label for="mern">MERN</label>
    <input type="radio" id="other" name="stack" value="other" />
    <label for="other">Other</label>
  </fieldset>

  <input type="checkbox" id="terms" name="terms" required />
  <label for="terms">I agree to the terms</label>

  <label for="bio">Bio</label>
  <textarea id="bio" name="bio" rows="4"></textarea>

  <button type="submit">Sign up</button>
</form>
```

**Key ideas:**
- Every input needs a `<label>`. The label's `for` must match the input's `id`. Clicking the label focuses the input, and screen readers announce it.
- `name` is the key the data is sent under (`name=Sam&email=...`).
- `type` changes the input: `text`, `email`, `password`, `number`, `date`, `checkbox`, `radio`, `search`, `tel`, `url`, `color`, `range`, `file`...
- Radio buttons with the same `name` form a group where only one can be picked.
- `required`, `minlength`, `min`, `max`, `pattern` give you **free browser validation**.
- Later, with JavaScript, you'll handle the form yourself instead of using `action`.

---

## 9. Semantic HTML: use the right element for the job

`<div>` (a block) and `<span>` (inline) are generic containers with no meaning. **Semantic** elements describe what their content *is*:

```html
<body>
  <header>
    <h1>My Blog</h1>
    <nav>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article>
      <h2>How I learned to code</h2>
      <p>It started with a treasure hunt in the terminal...</p>
    </article>

    <aside>
      <h2>Popular posts</h2>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 Me</p>
  </footer>
</body>
```

| Element | Meaning |
| ------- | ------- |
| `<header>` | Intro content or site header (logo, nav) |
| `<nav>` | A block of navigation links |
| `<main>` | The main content. Only one per page. |
| `<section>` | A thematic group of content, usually with a heading |
| `<article>` | Self-contained content (a blog post, a product card) |
| `<aside>` | Side content (sidebar, related links) |
| `<footer>` | Footer: copyright, contact links |
| `<button>` | Something clickable that **does** something. Don't use a `div` for this! |

**Why bother?** Screen readers, search engines (SEO), and other developers all understand your page better. It's also an easy way to look professional in a code review.

### Block vs inline

- **Block** elements (`div`, `p`, `h1`, `section`, `ul`...) start on a new line and take the full width.
- **Inline** elements (`span`, `a`, `strong`, `em`, `img`...) sit inside text and only take the space they need.

---

## 10. Accessibility (a11y) quick wins ♿

About 1 in 4 adults in the US lives with a disability. Building accessible pages is the right thing to do, it's often legally required, and employers care about it.

- ✅ Use semantic elements (`button`, `nav`, `main`...)
- ✅ Every `<img>` has a meaningful `alt`
- ✅ Every form input has a `<label>`
- ✅ Headings in order, one `h1`
- ✅ Link text that makes sense out of context
- ✅ `<html lang="en">`
- 🧪 **Try it:** use your page with only the keyboard (Tab, Shift+Tab, Enter). Can you reach everything?

---

## 11. Check your HTML

Paste your code into **https://validator.w3.org/#validate_by_input** to find mistakes like unclosed tags.

---

## 🏋️ Exercises

Do these in order. Each folder has a README with instructions.

1. [01 · First page](exercises/01-first-page/)
2. [02 · Text and links](exercises/02-text-and-links/)
3. [03 · Images and lists](exercises/03-images-and-lists/)
4. [04 · Tables](exercises/04-tables/)
5. [05 · Forms](exercises/05-forms/)
6. [06 · Semantic layout](exercises/06-semantic-layout/)

## 🛠️ Project

**[Recipe page](project-recipe-page/)**: build a complete recipe page from scratch.

---

## ✅ You're done when you can...

- [ ] Write the boilerplate from memory (or with `!` + Tab, while knowing what each line does)
- [ ] Use headings, paragraphs, links, images, lists, and tables correctly
- [ ] Build an accessible form with labels and validation
- [ ] Choose semantic elements instead of `div` soup
- [ ] Finished the recipe page project

Next up: **[04 · CSS →](../04-css/)**
