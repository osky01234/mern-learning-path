# Exercise 2: Your First Git Repo

You'll create a brand-new practice repo **outside** this course repo (repos inside repos get confusing).

## Steps

Run `git status` after **every** step to see what Git thinks is going on. That's the main habit to build here.

1. Create and enter a practice folder:
   ```bash
   cd ~/code
   mkdir git-practice
   cd git-practice
   ```
2. Turn it into a Git repo with `git init`. Run `ls -a`: notice the hidden `.git` folder. That's where Git stores all history. (Never edit it by hand.)
3. Create a file called `about-me.md` and open it in VS Code (`code about-me.md`). Write 3 lines about yourself and save.
4. Run `git status`. The file is **untracked** (red).
5. Stage it with `git add about-me.md`, then `git status` again. Now it's green: **staged**.
6. Commit it: `git commit -m "Add about me file"`.
7. Run `git log --oneline`. There's your first commit! 🎉
8. Add a 4th line to `about-me.md` (your favorite food). Save. Run `git diff` to see exactly what changed.
9. Stage and commit it with a good message.
10. Create a file called `secrets.txt` containing `password123`. Create a `.gitignore` file containing the line `secrets.txt`. Run `git status`: `secrets.txt` is no longer listed! Commit the `.gitignore`.
11. **Undo practice:** delete all the text in `about-me.md` and save (oh no!). Run `git status`, then rescue the file with:
    ```bash
    git restore about-me.md
    ```
    Open it again: your text is back. Git is a time machine. ⏳
12. Make two more commits (anything you like). Then run `git log --oneline` and see your history grow.

## ✅ Checklist

- [ ] Created a repo with `git init`
- [ ] Made at least 4 commits with good messages
- [ ] Used `git diff` to see a change before committing
- [ ] Ignored a file with `.gitignore`
- [ ] Rescued a file with `git restore`

**Keep this `git-practice` folder.** You'll use it in exercises 3 and 4.
