# Exercise 3: Branches and Merging

Use your `~/code/git-practice` repo from exercise 2.

## Part A: A clean merge

1. Make sure you're on `main` with nothing uncommitted (`git status` should say "nothing to commit, working tree clean").
2. Create and switch to a new branch:
   ```bash
   git switch -c add-hobbies
   ```
3. Create `hobbies.md` with a list of 3 hobbies. Commit it.
4. Switch back to main: `git switch main`. Run `ls`. **`hobbies.md` is gone!** (It only exists on the other branch.)
5. Switch back to `add-hobbies`. It's back. Neat, right?
6. Go to `main` and merge the branch in:
   ```bash
   git switch main
   git merge add-hobbies
   ```
7. Now `hobbies.md` is on main. Delete the old branch: `git branch -d add-hobbies`.
8. See the history as a graph: `git log --oneline --graph --all`

## Part B: Cause (and fix) a merge conflict 💥

1. On `main`, create a branch called `change-title` but **don't switch to it yet**:
   ```bash
   git branch change-title
   ```
2. Still on `main`, change the **first line** of `about-me.md` to `# All About Me`. Commit.
3. Switch to `change-title`. Change the **first line** of `about-me.md` to `# Meet Me!`. Commit.
4. Switch to `main` and try to merge: `git merge change-title`
5. Git says: `CONFLICT (content): Merge conflict in about-me.md`. Run `git status` to see which file is conflicted.
6. Open `about-me.md` in VS Code. You'll see the conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`).
7. Decide what the first line should be: pick one, or write a new one. **Remove all the markers.** Save.
8. Finish the merge:
   ```bash
   git add about-me.md
   git commit -m "Merge change-title, resolve title conflict"
   ```
9. Run `git log --oneline --graph` to see the merge.

You just resolved a merge conflict. Lots of beginners fear these for months. You won't. 💪

## ✅ Checklist

- [ ] Created, switched, merged, and deleted a branch
- [ ] Caused a merge conflict on purpose
- [ ] Resolved it and committed the merge
