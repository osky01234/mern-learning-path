# 09 · Node & npm

⏱️ About 15 hours · 🎯 Goal: run JavaScript on your computer and servers, use npm packages, and read/write files.

You've actually been using Node since module 05: it runs your exercise checks! Now you'll learn what it really is and what it can do. This is the **N** in MERN, and the foundation of your back end.

---

## 1. What is Node.js?

Browsers have a JavaScript engine built in (Chrome's is called **V8**). In 2009, someone took V8 out of the browser and wrapped it in a program that can run on any computer. That's **Node.js**.

| | Browser JavaScript | Node.js |
| - | ------------------ | ------- |
| Runs in | A browser tab | Your computer / a server |
| Has `document`, `window`, the DOM | ✅ | ❌ |
| Can read/write files | ❌ (for security) | ✅ |
| Can start a web server | ❌ | ✅ |
| Can access secret keys safely | ❌ (users can see your code) | ✅ |
| Language | JavaScript | The same JavaScript! |

### The REPL

Type `node` in the terminal with no file to get an interactive prompt (a **R**ead-**E**val-**P**rint **L**oop). Great for quick experiments. Exit with `Ctrl + C` twice, or `.exit`.

### Watch mode

```bash
node --watch app.js
```

Re-runs your file automatically every time you save. You'll use this constantly for servers.

---

## 2. The `process` object

`process` gives you information about the running program.

```js
console.log(process.argv);     // the command-line arguments (an array of strings)
console.log(process.env.HOME); // environment variables (on Windows, try process.env.USERPROFILE)
console.log(process.cwd());    // the folder you ran the command from
console.log(process.platform); // 'win32', 'darwin' (Mac), 'linux'
process.exit(1);               // quit now (0 = success, anything else = error)
```

**Command-line arguments:**

```bash
node greet.js Sam --shout
```

```js
// greet.js
console.log(process.argv);
// [ 'C:\\Program Files\\nodejs\\node.exe', 'C:\\...\\greet.js', 'Sam', '--shout' ]
const args = process.argv.slice(2);   // ['Sam', '--shout'] ← the useful part
```

**Where is this file?** In modules, `import.meta.dirname` is the folder of the current file, and `import.meta.filename` is the file itself. Use these to find files next to your script no matter where you run it from.

---

## 3. Modules in Node

Three kinds of things you can import:

```js
import fs from 'node:fs/promises';    // 1. built into Node (the "node:" prefix makes this clear)
import express from 'express';        // 2. a package from npm (installed in node_modules)
import { add } from './math.js';      // 3. your own file (a relative path, with .js)
```

Useful built-in modules: `fs` (files), `path` (file paths), `http` (servers), `os` (system info), `crypto` (random IDs, hashing), `url`, `events`, `child_process`.

```js
import crypto from 'node:crypto';
crypto.randomUUID();   // 'a3c9e1f2-...' a unique ID
```

---

## 4. npm: the Node Package Manager

npm hosts over **two million** free packages: code other people wrote that you can use.

### Starting a project

```bash
mkdir my-project
cd my-project
npm init -y          # creates package.json with default values
```

### package.json: your project's ID card

```json
{
  "name": "my-project",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "dev": "node --watch index.js"
  },
  "dependencies": {
    "express": "^5.3.0"
  },
  "devDependencies": {
    "prettier": "^3.0.0"
  }
}
```

- `"type": "module"` lets you use `import`/`export`. **Add this to every new project.**
- `scripts` are shortcuts: `npm run dev` runs `node --watch index.js`. (`npm start` and `npm test` work without `run`.)
- `dependencies` are packages your app needs to run.
- `devDependencies` are packages only needed while developing (formatters, test tools).

### Installing packages

```bash
npm install express              # add a dependency (short: npm i express)
npm install --save-dev prettier  # add a dev dependency (short: npm i -D prettier)
npm install                      # install EVERYTHING listed in package.json
npm uninstall express            # remove one
npx some-tool                    # run a package's command without installing it permanently
```

Installing creates:
- **`node_modules/`**: the actual package code. It can be huge. **Never commit it** (it's in `.gitignore`). Anyone can recreate it with `npm install`.
- **`package-lock.json`**: the exact version of every package installed. **Do commit it**, so everyone gets identical versions.

### Version numbers (semver)

`5.3.0` means `MAJOR.MINOR.PATCH`:
- **PATCH** (5.3.**1**): bug fixes
- **MINOR** (5.**4**.0): new features, nothing breaks
- **MAJOR** (**6**.0.0): breaking changes; your code may need updates

`^5.3.0` means "any 5.x.x version that's at least 5.3.0": you get fixes and features, but not breaking changes.

> ⚠️ **Be careful what you install.** Anyone can publish to npm. Prefer popular, maintained packages (check weekly downloads and last update on npmjs.com), and double-check spelling. Typo-named fake packages are a real attack.

---

## 5. Working with files

```js
import fs from 'node:fs/promises';
import path from 'node:path';

// Read a whole file as text
const text = await fs.readFile('notes.txt', 'utf8');

// Write a file (creates it, or REPLACES what's there)
await fs.writeFile('output.txt', 'Hello!');

// Add to the end of a file
await fs.appendFile('log.txt', 'New line\n');

// JSON files
const data = JSON.parse(await fs.readFile('data.json', 'utf8'));
await fs.writeFile('data.json', JSON.stringify(data, null, 2));

// Folders
await fs.mkdir('reports', { recursive: true });   // no error if it already exists
const files = await fs.readdir('reports');        // ['a.txt', 'b.txt']

// Does it exist? Try it, and catch the "ENOENT" (no such file) error
try {
  await fs.readFile('maybe.txt', 'utf8');
} catch (error) {
  if (error.code === 'ENOENT') console.log('File not found');
  else throw error;
}
```

### Paths: always use the `path` module

Windows uses `\` in paths and Mac/Linux use `/`. The `path` module handles it for you:

```js
path.join('data', 'users', 'sam.json');   // 'data\\users\\sam.json' on Windows, 'data/users/sam.json' elsewhere
path.basename('/docs/report.pdf');        // 'report.pdf'
path.extname('photo.jpg');                // '.jpg'
path.resolve('data');                     // the full absolute path

// A file next to THIS script, wherever you run it from:
const dbFile = path.join(import.meta.dirname, 'db.json');
```

> 💡 **Windows line endings:** text files made on Windows often end lines with `\r\n` instead of `\n`. When splitting a file into lines, use `text.split(/\r?\n/)` to handle both.

---

## 6. Environment variables and `.env` files

**Never put secrets (passwords, API keys, database URLs) directly in your code.** Code gets pushed to GitHub, and bots scan GitHub for leaked keys within minutes.

Instead, use **environment variables**: settings that live outside your code.

```bash
# .env  (in your project folder, and listed in .gitignore!)
PORT=3000
DATABASE_URL=mongodb+srv://user:password@cluster.mongodb.net/myapp
```

Node can load a `.env` file for you:

```bash
node --env-file=.env server.js
```

```js
const port = process.env.PORT ?? 3000;   // environment variables are always strings (or undefined)
```

**Best practice:** commit a `.env.example` file with the variable *names* but fake values, so others know what to set up:

```bash
# .env.example
PORT=3000
DATABASE_URL=your-mongodb-connection-string-here
```

---

## 7. A web server with no frameworks

Node can be a web server with the built-in `http` module. Seeing it "raw" helps you understand what Express does for you.

```js
import http from 'node:http';

const server = http.createServer((req, res) => {
  // req = the incoming request, res = the response you'll send back
  console.log(req.method, req.url);

  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello from Node!');
  } else if (req.method === 'GET' && req.url === '/api/time') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ time: new Date().toISOString() }));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
```

Run it, then visit http://localhost:3000 and http://localhost:3000/api/time in your browser. Stop it with `Ctrl + C`.

**It works, but it's clunky:** you have to parse URLs and query strings yourself, read request bodies from streams, set headers by hand, and write giant if/else chains. That's why **Express** exists (next module).

---

## 8. Debugging Node

- `console.log` still works (output goes to the terminal).
- In VS Code, open a **JavaScript Debug Terminal** (terminal dropdown ˅ → JavaScript Debug Terminal), set breakpoints by clicking left of line numbers, and run `node yourfile.js` as normal. It stops at your breakpoints.

---

## 🏋️ Exercises (auto-checked ✅)

| # | Exercise | Practices |
| - | -------- | --------- |
| 01 | [Modules and process](exercises/01-modules-and-process/) | `process.argv`, environment variables, building a tiny CLI |
| 02 | [Files](exercises/02-files/) | `fs/promises`, `path`, JSON files, error codes |
| 03 | [HTTP server](exercises/03-http-server/) | A server with the built-in `http` module |

## 🛠️ Project

**[Expense tracker CLI](project-expense-cli/)**: a command-line app that saves your expenses to a JSON file.

---

## ✅ You're done when you can...

- [ ] Explain what Node is and how it differs from browser JavaScript
- [ ] Create a project with `npm init`, install packages, and write npm scripts
- [ ] Explain `node_modules`, `package.json`, and `package-lock.json` (and which to commit)
- [ ] Read and write files with `fs/promises` and build paths with `path`
- [ ] Keep secrets in `.env` and read them with `process.env`
- [ ] Build a basic server with the `http` module
- [ ] Finished the expense tracker

Next up: **[10 · Express →](../10-express/)**
