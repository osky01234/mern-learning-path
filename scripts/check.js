// Runs the automated tests for one exercise (or a whole module) and tells you how you did.
//
// Usage (from the root of this repo):
//   npm run check -- 05-javascript-basics/exercises/01-variables-and-operators
//   npm run check -- 05-javascript-basics          (every exercise in the module)
//
// You don't need to understand this file yet. By the end of module 09 you will!

import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const target = process.argv[2];

if (!target) {
  console.log(`
Tell me which exercise to check, for example:

  npm run check -- 05-javascript-basics/exercises/01-variables-and-operators

Tip: type the first few letters of a folder name and press Tab to auto-complete it.
`);
  process.exit(1);
}

const fullPath = path.resolve(target);

if (!existsSync(fullPath)) {
  console.error(`\nI can't find "${target}". Check the spelling, and make sure you are in the repo's root folder.\n`);
  process.exit(1);
}

function findTestFiles(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
    const entryPath = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...findTestFiles(entryPath));
    else if (entry.name.endsWith('.test.js')) found.push(entryPath);
  }
  return found.sort();
}

const testFiles = statSync(fullPath).isDirectory() ? findTestFiles(fullPath) : [fullPath];

if (testFiles.length === 0) {
  // React exercises use a different test runner (Vitest), inside their own app folder.
  const reactApp = fullPath.match(/^(.*?[\\/](?:12-react-basics|13-react-intermediate)[\\/]app)/)?.[1];
  if (reactApp) {
    const appFolder = path.relative(process.cwd(), reactApp);
    console.log(`
React exercises are checked with Vitest, from inside the app folder:

  cd ${appFolder}
  npm install        (only the first time)
  npm test -- ${path.basename(fullPath)}
`);
    process.exit(0);
  }

  console.log(`
There are no automated tests in "${target}".
This one is checked by hand: open its README.md and go through the checklist.
`);
  process.exit(0);
}

const result = spawnSync(
  process.execPath,
  ['--test', '--test-reporter=spec', '--test-timeout=30000', ...testFiles],
  { stdio: 'inherit' },
);

if (result.status === 0) {
  console.log(`
🎉 All tests passed! Nice work.
   1. Commit your work:  git add .  then  git commit -m "Finish ${path.basename(fullPath)}"
   2. Tick it off in ROADMAP.md
`);
} else {
  console.log(`
❌ Some tests are not passing yet. That's normal: this is how programming works.
   • Scroll up to the FIRST failure. It shows what was "expected" and what your code gave back ("actual").
   • Fix one thing, save, and run the check again.
   • Stuck for more than 20 minutes? Read guides/getting-unstuck.md
`);
}

process.exit(result.status ?? 1);
