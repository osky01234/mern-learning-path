# Solutions: 02 · Terminal & Git

## Exercise 1: Treasure hunt

### Part A

```bash
cd 02-terminal-and-git/exercises/01-treasure-hunt
cd hunt
cat START-HERE.txt
ls                       # forest  mountain  beach  START-HERE.txt
cd forest
cat clue.txt
cd cave
ls                       # shows nothing!
ls -a                    # .  ..  .hidden-note.txt
cat .hidden-note.txt
cd ../..                 # up two levels, back in hunt/
cd mountain
cat clue.txt
cd ../beach/chest        # up one, then down two
pwd
cat treasure.txt
```

Secret phrase: **I AM NOT AFRAID OF THE TERMINAL**

### Part B

```bash
cd ~/code
mkdir -p terminal-practice/css terminal-practice/js terminal-practice/images
cd terminal-practice
touch index.html about.html css/styles.css js/app.js
ls -R                                    # list everything, recursively
mv about.html about-me.html
cp index.html index-backup.html
echo "<h1>Hello from the terminal</h1>" > index.html
cat index.html
rm index-backup.html
code .
cd ..
rm -r terminal-practice
```

## Exercises 2 to 4

These are step-by-step walkthroughs, so the commands are in each README. If something went wrong:

- `git status` tells you what state you're in and often suggests the next command.
- `git log --oneline --graph --all` shows the whole picture.
- Stuck in a merge you want to abandon? `git merge --abort` puts everything back to before the merge.
- Pushed to the wrong remote URL? Check with `git remote -v` and fix it with `git remote set-url origin <correct-url>`.
