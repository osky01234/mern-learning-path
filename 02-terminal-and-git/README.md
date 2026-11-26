# 02 · Terminal & Git

⏱️ About 8 hours · 🎯 Goal: get comfortable in the terminal, and save and share your work with Git and GitHub.

These two skills feel awkward at first and then become second nature. Every developer uses them every day.

---

## Part 1: The Terminal

The terminal lets you control your computer by typing commands instead of clicking. It's faster once you know it, and lots of developer tools *only* work there.

Open VS Code's terminal with `` Ctrl + ` `` (make sure it says **bash**; see [00-setup](../00-setup/)).

### Reading the prompt

```
YourName@PC MINGW64 ~/code/mern-learning-path (main)
$
```

- `~/code/mern-learning-path` is the folder you're in. `~` means your home folder (`C:\Users\YourName`).
- `(main)` is the Git branch (more on that soon).
- `$` means "type here."

> 💡 Git Bash writes Windows paths differently: `C:\Users\YourName\code` becomes `/c/Users/YourName/code`. Same place, different spelling.

### The essential commands

| Command | What it does | Example |
| ------- | ------------ | ------- |
| `pwd` | **P**rint **w**orking **d**irectory (where am I?) | `pwd` |
| `ls` | **L**i**s**t files in this folder | `ls` |
| `ls -a` | List **all** files, including hidden ones (starting with `.`) | `ls -a` |
| `ls -l` | List with details (size, date) | `ls -la` (combine flags!) |
| `cd folder` | **C**hange **d**irectory (go into a folder) | `cd 03-html` |
| `cd ..` | Go up one folder | `cd ..` |
| `cd ~` | Go to your home folder | `cd ~` |
| `cd -` | Go back to the previous folder | `cd -` |
| `mkdir name` | **M**a**k**e a **dir**ectory (folder) | `mkdir my-project` |
| `mkdir -p a/b/c` | Make nested folders in one go | `mkdir -p src/components` |
| `touch file` | Create an empty file | `touch index.html` |
| `cat file` | Print a file's contents | `cat README.md` |
| `echo "text"` | Print text | `echo "hello"` |
| `echo "text" > file` | Write text into a file (**replaces** contents) | `echo "hi" > notes.txt` |
| `echo "text" >> file` | **Append** text to a file | `echo "more" >> notes.txt` |
| `cp from to` | **C**o**p**y a file | `cp index.html backup.html` |
| `cp -r from to` | Copy a folder | `cp -r project project-copy` |
| `mv from to` | **M**o**v**e or rename | `mv old.txt new.txt` |
| `rm file` | **R**e**m**ove a file ⚠️ (no recycle bin!) | `rm junk.txt` |
| `rm -r folder` | Remove a folder and everything in it ⚠️⚠️ | `rm -r old-project` |
| `clear` | Clear the screen (or `Ctrl + L`) | `clear` |
| `code .` | Open the current folder in VS Code | `code .` |
| `explorer .` | Open the current folder in File Explorer | `explorer .` |

### Time-saving tricks

- **Tab completion:** type the first few letters of a file or folder and press `Tab`. It finishes the name for you. Press `Tab` twice to see options. **Use this constantly.** It prevents typos.
- **↑ / ↓ arrows:** scroll through commands you've typed before.
- **`Ctrl + C`:** stop whatever is running (like a server). You'll use this a lot.
- **`Ctrl + R`:** search your command history.
- **Paste** into Git Bash with `Shift + Insert` or right-click, *not* `Ctrl + V` in some setups.

### Paths: absolute vs relative

- **Absolute path:** the full address from the top: `/c/Users/YourName/code/mern-learning-path`
- **Relative path:** from where you are now: `03-html/exercises`
- `.` means "this folder," and `..` means "the folder above."

So `cd ../04-css` means "go up one, then into 04-css."

> ⚠️ **Spaces in names:** commands split on spaces, so `cd my folder` fails. Use quotes (`cd "my folder"`) or better, **never put spaces in folder/file names**. Use dashes: `my-folder`.

👉 Now do **[Exercise 1: Terminal treasure hunt](exercises/01-treasure-hunt/)**

---

## Part 2: Git

### What is Git and why should I care?

Git is a **time machine for your code**. It saves snapshots (called **commits**) of your project whenever you choose. With Git you can:

- Undo mistakes by going back to any earlier snapshot
- Try risky ideas on a separate **branch** without breaking working code
- See exactly what changed, when, and why
- Collaborate: teams of hundreds work on the same code with Git

**GitHub** is a website that stores Git repositories online. Git is the tool; GitHub is a place to put your repos (and your portfolio).

### The three areas

This is the most important Git idea. Your files move through three areas:

```
  Working directory  ──git add──▶  Staging area  ──git commit──▶  Repository (history)
  (your files as you    (changes you've picked        (permanent snapshots)
   edit them)            for the next snapshot)
```

Why the middle step? It lets you choose *exactly* what goes into each snapshot. Maybe you changed 5 files but only 2 belong to the feature you just finished.

### The everyday commands

```bash
git init                       # turn the current folder into a Git repo (once per project)
git status                     # what's changed? (run this ALL the time)
git add index.html             # stage one file
git add .                      # stage everything that changed
git commit -m "Add homepage"   # save a snapshot with a message
git log --oneline              # see the history, one line per commit
git diff                       # see changes you haven't staged yet
git diff --staged              # see changes you have staged
```

### Writing good commit messages

A commit message explains **what** you did, so future you (and your team) can understand the history.

| ❌ Bad | ✅ Good |
| ------ | ------- |
| `stuff` | `Add contact form to homepage` |
| `fix` | `Fix total price ignoring discount` |
| `asdfgh` | `Style navbar for mobile screens` |
| `changes` | `Finish loops exercise` |

**Tip:** write it as a command: *"Add…"*, *"Fix…"*, *"Update…"*, *"Remove…"*. Imagine it completes the sentence "If applied, this commit will ___."

**Commit often**: every time something works. Small commits are easier to understand and undo.

### Ignoring files: `.gitignore`

Some files should never be committed:
- `node_modules/`: huge, and anyone can recreate it with `npm install`
- `.env`: contains secrets like passwords 🔐

List them in a file called `.gitignore` and Git pretends they don't exist. This repo already has one; open it and take a look.

👉 Now do **[Exercise 2: Your first Git repo](exercises/02-first-repo/)**

### Branches

A **branch** is a separate line of development. The main branch is called `main`. When you start a new feature, you make a branch, work there, and merge it back when it's done.

```
main:     A───B───────────E (merge)
               \         /
feature:        C───D───┘
```

```bash
git branch                    # list branches (* marks the current one)
git switch -c add-navbar      # create a new branch AND switch to it
git switch main               # switch back to main
git merge add-navbar          # merge add-navbar INTO the branch you're on
git branch -d add-navbar      # delete the branch after merging
```

### Merge conflicts (don't panic!)

If two branches change **the same lines** of the same file, Git can't decide which to keep. That's a **merge conflict**. Git marks the spot in the file:

```
<<<<<<< HEAD
<h1>Welcome to my site</h1>
=======
<h1>Hello, world!</h1>
>>>>>>> add-header
```

- Between `<<<<<<<` and `=======` is what's on your current branch.
- Between `=======` and `>>>>>>>` is what's on the branch you're merging in.

**To fix it:** edit the file to look how you want (delete the markers!), then `git add` the file and `git commit`. VS Code shows handy buttons: *Accept Current*, *Accept Incoming*, *Accept Both*.

👉 Now do **[Exercise 3: Branches and merging](exercises/03-branches/)**

---

## Part 3: GitHub

### Remote repositories

A **remote** is a copy of your repo somewhere else, usually GitHub. The default remote is named `origin`.

```bash
git remote add origin https://github.com/you/repo.git   # connect to GitHub (once)
git push -u origin main    # upload main and remember the connection (first time)
git push                   # upload new commits (after the first time)
git pull                   # download and merge new commits from GitHub
git clone <url>            # download a whole repo from GitHub
```

### Pull requests (how teams work)

At a job, you won't push straight to `main`. Instead:

1. Create a branch: `git switch -c fix-login-bug`
2. Commit your work
3. Push the branch: `git push -u origin fix-login-bug`
4. On GitHub, open a **Pull Request (PR)**: "please merge my branch into main"
5. Teammates review your code and leave comments
6. Once approved, the PR is merged on GitHub
7. Locally: `git switch main` then `git pull` to get the merged code

Practicing this now, even alone, makes you look experienced. Hiring managers *do* look at GitHub.

👉 Now do **[Exercise 4: Push to GitHub and open a pull request](exercises/04-github/)**

---

## 🆘 The "undo" cheat sheet

| Situation | Command |
| --------- | ------- |
| I changed a file and want to throw away my changes | `git restore file.txt` |
| I staged a file by accident | `git restore --staged file.txt` |
| I want to fix my last commit's message | `git commit --amend -m "Better message"` (only if not pushed yet!) |
| I forgot to add a file to my last commit | `git add file.txt` then `git commit --amend --no-edit` (only if not pushed yet!) |
| I want to undo a commit that's already pushed | `git revert <commit-id>` (makes a new commit that undoes it) |
| I want to see an old version of a file | `git log --oneline`, then `git show <commit-id>:path/to/file` |
| I'm in a weird screen with `~` symbols or `:` at the bottom | That's a text viewer or the Vim editor. Press `q` to quit a viewer; for Vim, press `Esc`, type `:q!` and press Enter |

---

## ✅ You're done when you can...

- [ ] Move around folders, and create, move, and delete files using only the terminal
- [ ] Explain the working directory → staging → repository flow
- [ ] Make commits with clear messages
- [ ] Create a branch, merge it, and resolve a merge conflict
- [ ] Push to GitHub and open a pull request

---

Next up: **[03 · HTML →](../03-html/)**
