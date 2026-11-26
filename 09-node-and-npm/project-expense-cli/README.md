# 🛠️ Project: Expense Tracker CLI

Build a command-line app that tracks your spending and saves it to a JSON file. No browser, just you and the terminal, like a real developer tool.

## How it should work

From this folder (`cd 09-node-and-npm/project-expense-cli`):

```bash
$ node expenses.js add 12.50 food Lunch with Sam
✅ Added #1: $12.50 (food) Lunch with Sam

$ node expenses.js add 45 transport Train pass
✅ Added #2: $45.00 (transport) Train pass

$ node expenses.js list
#1  2026-11-25  food       $12.50  Lunch with Sam
#2  2026-11-25  transport  $45.00  Train pass

$ node expenses.js list --category=food
#1  2026-11-25  food       $12.50  Lunch with Sam

$ node expenses.js total
Total: $57.50

$ node expenses.js summary
transport  $45.00  ████████████████  78%
food       $12.50  ████               22%

$ node expenses.js delete 1
🗑️  Deleted #1

$ node expenses.js help
(shows all the commands)
```

## Requirements

- [ ] Expenses are saved in `expenses.json` **next to the script** (use `import.meta.dirname` and `path.join`), so it works no matter which folder you run it from
- [ ] Each expense: `{ id, amount, category, description, date }`, where `date` is today as `YYYY-MM-DD`
- [ ] IDs keep increasing, even after deletes (hint: the max existing id + 1)
- [ ] `add <amount> <category> [description...]`: the description can be several words
- [ ] `list` (optionally `--category=...`)
- [ ] `total` (optionally `--category=...`)
- [ ] `summary`: total per category, biggest first, with a percentage
- [ ] `delete <id>`
- [ ] `help`, and also show help for unknown commands
- [ ] **Validation** with friendly messages, exiting with `process.exit(1)` on errors:
  - amount must be a positive number
  - category is required
  - deleting an id that doesn't exist says so
- [ ] Works the first time, when `expenses.json` doesn't exist yet
- [ ] Money always shows 2 decimals

## Reuse your code!

You already wrote useful helpers:
- `parseArgs` from [exercise 01](../exercises/01-modules-and-process/args.js) (for `--category=food`)
- `readJSON` / `writeJSON` from [exercise 02](../exercises/02-files/files.js)

Import them instead of rewriting them.

## Bonus 🌟

- [ ] `list --month=2026-11` to filter by month
- [ ] `budget <amount>` that saves a monthly budget and warns when you go over it
- [ ] `export` that writes a `expenses.csv` file you could open in Excel
- [ ] Add an npm script so you can run it as `npm run expenses -- list`
- [ ] Colors in the terminal (look up ANSI escape codes, or Node's built-in `util.styleText`)

> 🔒 `expenses.json` is your personal data, so it's ignored by Git (see the `.gitignore` in this folder).
