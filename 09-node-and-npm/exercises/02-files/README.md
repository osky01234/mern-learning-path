# 02 · Files

Read and write files with `fs/promises` and `path`. Fill in `files.js`.

```bash
npm run check -- 09-node-and-npm/exercises/02-files
```

The tests create a temporary folder for every run, so your computer won't fill up with junk files.

## Tips

- `import fs from 'node:fs/promises';` gives you `readFile`, `writeFile`, `appendFile`, `readdir`, `mkdir`, and more. Every one returns a promise, so `await` it.
- Always pass `'utf8'` to `readFile` to get text instead of raw bytes.
- A missing file throws an error with `error.code === 'ENOENT'`.
- Remember Windows line endings: split lines with `/\r?\n/`.
