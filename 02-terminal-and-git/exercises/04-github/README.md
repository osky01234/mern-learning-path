# Exercise 4: Push to GitHub and Open a Pull Request

## Part A: Push your practice repo

1. On GitHub: **+** → **New repository** → name it `git-practice` → leave all boxes unticked → **Create repository**.
2. GitHub shows commands for "push an existing repository from the command line". In `~/code/git-practice`, run:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/git-practice.git
   git branch -M main
   git push -u origin main
   ```
3. Refresh the GitHub page. Your files and commit history are online! Click **commits** to see them.

## Part B: The pull request workflow (how real teams work)

1. Create a branch: `git switch -c add-goals`
2. Create `goals.md` listing 3 things you want to build once you finish this course. Commit.
3. Push the branch to GitHub:
   ```bash
   git push -u origin add-goals
   ```
4. On GitHub you'll see a yellow banner: **"add-goals had recent pushes"** → click **Compare & pull request**.
5. Write a title and a short description of your change, then click **Create pull request**.
6. Look at the **Files changed** tab. This is where teammates would review your code. Try clicking the **+** next to a line to leave a comment on it.
7. Click **Merge pull request** → **Confirm merge**. Then **Delete branch**.
8. Back in your terminal, your local `main` doesn't have the merge yet. Get it:
   ```bash
   git switch main
   git pull
   ```
9. `ls`: `goals.md` is there. Clean up the local branch: `git branch -d add-goals`.

## Part C: Edit on GitHub, pull locally

1. On GitHub, open `about-me.md`, click the ✏️ pencil icon, add a line, and commit directly to main.
2. Locally, run `git pull`. The change appears in your file.

> ⚠️ Golden rule: **pull before you start working** each day if you ever edit in more than one place. It avoids conflicts.

## Part D: Make it a habit with this course repo

From now on, at the end of every study session, in your `mern-learning-path` folder:

```bash
git add .
git commit -m "What I did today"
git push
```

## ✅ Checklist

- [ ] `git-practice` is on GitHub
- [ ] Opened, reviewed, and merged a pull request
- [ ] Pulled changes made on GitHub down to your computer
- [ ] Pushed your progress on this course repo
