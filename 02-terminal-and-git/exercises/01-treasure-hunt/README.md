# Exercise 1: Terminal Treasure Hunt 🗺️

**Rule: no mouse!** Do everything in this exercise by typing commands. Don't use File Explorer or VS Code's file panel.

## Part A: Find the treasure

There's a treasure hidden somewhere inside the `hunt` folder next to this README. Each clue tells you where to go next.

1. In the VS Code terminal, go to this exercise's folder. From the repo root:
   ```bash
   cd 02-terminal-and-git/exercises/01-treasure-hunt
   ```
   (Use **Tab** to auto-complete each folder name!)
2. Look around with `ls`, then go into `hunt` and read the first clue:
   ```bash
   cd hunt
   cat START-HERE.txt
   ```
3. Follow the clues until you find the treasure. 🏆

When you find it, write the secret phrase here: ______________________

## Part B: Build a project skeleton with commands

Go to your code folder (outside this repo):

```bash
cd ~/code
```

Using only the terminal, create this structure:

```
terminal-practice/
├── index.html
├── about.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── images/
```

Then, still only using commands:

1. List everything inside `terminal-practice` to confirm it's right.
2. Rename `about.html` to `about-me.html`.
3. Copy `index.html` to `index-backup.html`.
4. Write the text `<h1>Hello from the terminal</h1>` into `index.html` using `echo` and `>`.
5. Print the contents of `index.html` to check it worked.
6. Delete `index-backup.html`.
7. Open the folder in VS Code with one command, and look at what you made.
8. Go back up to `~/code` and delete the whole `terminal-practice` folder. (Careful: there's no undo!)

## ✅ Checklist

- [ ] Found the treasure using `cd`, `ls`, `ls -a`, and `cat`
- [ ] Built the skeleton with `mkdir` and `touch`
- [ ] Renamed with `mv`, copied with `cp`, deleted with `rm`
- [ ] Used Tab completion at least 10 times 😄

<details>
<summary>💡 Hint for Part B</summary>

`mkdir -p` can create several folders at once: `mkdir -p terminal-practice/css terminal-practice/js`. And `touch` can create several files at once: `touch a.html b.html`.
</details>
