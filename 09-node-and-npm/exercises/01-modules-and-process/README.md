# 01 · Modules and Process

Write the helpers for a tiny command-line program. Fill in `args.js`, then try the real CLI in `greet.js`.

```bash
npm run check -- 09-node-and-npm/exercises/01-modules-and-process
```

## Try it for real

Once the tests pass:

```bash
node 09-node-and-npm/exercises/01-modules-and-process/greet.js --name=Sam
node 09-node-and-npm/exercises/01-modules-and-process/greet.js --name=Sam --shout
node 09-node-and-npm/exercises/01-modules-and-process/greet.js
```

And with an environment variable (in Git Bash):

```bash
GREETING=Howdy node 09-node-and-npm/exercises/01-modules-and-process/greet.js --name=Sam
```

## Tips

- `'--name=Sam'.startsWith('--')` → `true`
- `'name=Sam'.split('=')` → `['name', 'Sam']`
- Environment variables are on `process.env`.
