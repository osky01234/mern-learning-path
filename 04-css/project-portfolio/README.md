# 🛠️ Project: Your Developer Portfolio

Build your personal portfolio website and put it **live on the internet**. You'll keep updating this site for the rest of the course as you build more projects. It's the home base of your developer career.

## Requirements

Build it in this folder as `index.html` + `styles.css` (+ an `images/` folder if needed).

### Sections
- [ ] **Header / nav**: your name or logo on the left, links to each section on the right (`#about`, `#projects`, `#contact`). Sticky on scroll.
- [ ] **Hero**: a big headline ("Hi, I'm ___. I'm learning full-stack development."), a short sentence, and a call-to-action button that links to your projects.
- [ ] **About**: a photo (or illustration/avatar) and a few sentences about you, your background, and why you're learning to code.
- [ ] **Skills**: a list of technologies you know or are learning (HTML, CSS, JavaScript, Git...). Displayed as styled "badges" in a wrapping flex row.
- [ ] **Projects**: a **grid of cards**, one per project. Each card has a title, short description, tech used, and links ("Live site" / "Code"). Start with your recipe page and add a placeholder card like "Coming soon: Todo app".
- [ ] **Contact**: your email (as a `mailto:` link), GitHub, and LinkedIn links.
- [ ] **Footer**: copyright and year.

### CSS requirements
- [ ] A border-box reset and a starter stylesheet
- [ ] **CSS variables** for your colors, font, and spacing
- [ ] A Google Font
- [ ] **Flexbox** used for the nav and skills
- [ ] **Grid** used for the projects
- [ ] **Mobile-first** with at least two media queries
- [ ] Hover effects on buttons, links, and project cards (with `transition`)
- [ ] Visible `:focus-visible` styles for keyboard users
- [ ] No horizontal scrolling at 320px wide

### Quality
- [ ] Semantic HTML (`header`, `nav`, `main`, `section`, `footer`)
- [ ] Every image has `alt` text
- [ ] HTML passes the validator
- [ ] Looks good on phone, tablet, and desktop

## 🎨 Design tips
- Pick **one** main color and **one** accent color. Use https://coolors.co or https://realtimecolors.com to explore palettes.
- Use **lots of white space**. Cramped looks amateur; spacious looks pro.
- Limit yourself to 1 or 2 fonts.
- Look at other developers' portfolios for inspiration (search "developer portfolio examples").

## 🌍 Deploy it with GitHub Pages (free!)

Your portfolio deserves its own repo so it gets a clean URL.

1. Create a new folder outside this course repo: `~/code/portfolio`, and copy your `index.html`, `styles.css`, and `images/` into it.
2. In that folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   ```
3. On GitHub, create a repo named **`YOUR-USERNAME.github.io`** (exactly your username + `.github.io`). Push to it (same commands as in module 02).
4. On the repo page: **Settings → Pages**. Under "Build and deployment", set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, and save.
5. Wait a minute or two, then visit **`https://YOUR-USERNAME.github.io`**. Your site is live! 🎉
6. Every time you `git push`, the site updates automatically.

Add the live link to your GitHub profile and, eventually, your resume.

A reference version is in [`solutions/04-css/project-portfolio`](../../solutions/04-css/project-portfolio/), but make yours unique!
