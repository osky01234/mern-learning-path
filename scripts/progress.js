// Shows which auto-checked exercises you have finished.
//
// Usage (from the root of this repo):
//   npm run progress
//
// It runs the tests for every exercise that has them and prints a scoreboard.
// Exercises checked by hand (HTML, CSS, DOM, React intermediate) are tracked in ROADMAP.md instead.

import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MODULE_PATTERN = /^\d{2}-/;

function findTestFolders(dir) {
  const folders = new Set();
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
    const entryPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      for (const folder of findTestFolders(entryPath)) folders.add(folder);
    } else if (entry.name.endsWith('.test.js')) {
      folders.add(dir);
    }
  }
  return [...folders];
}

const modules = readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && MODULE_PATTERN.test(entry.name))
  .map((entry) => entry.name)
  .sort();

const folders = modules.flatMap((name) => findTestFolders(path.join(root, name)).sort());

function runTests(folder) {
  return new Promise((resolve) => {
    const files = readdirSync(folder)
      .filter((name) => name.endsWith('.test.js'))
      .map((name) => path.join(folder, name));
    const child = spawn(process.execPath, ['--test', '--test-timeout=30000', ...files], {
      stdio: 'ignore',
    });
    child.on('close', (code) => resolve(code === 0));
  });
}

console.log('\nChecking your exercises... (this takes a few seconds)\n');

const results = new Map();
const queue = [...folders];
const workers = Array.from({ length: 4 }, async () => {
  while (queue.length > 0) {
    const folder = queue.shift();
    results.set(folder, await runTests(folder));
  }
});
await Promise.all(workers);

let passed = 0;
let nextUp = null;
let currentModule = '';

for (const folder of folders) {
  const relative = path.relative(root, folder).split(path.sep).join('/');
  const moduleName = relative.split('/')[0];
  if (moduleName !== currentModule) {
    currentModule = moduleName;
    console.log(`\n${moduleName}`);
  }
  const ok = results.get(folder);
  if (ok) passed += 1;
  else if (!nextUp) nextUp = relative;
  console.log(`  ${ok ? '✅' : '⬜'} ${relative.slice(moduleName.length + 1) || '(module checks)'}`);
}

const percent = folders.length === 0 ? 0 : Math.round((passed / folders.length) * 100);
const barLength = 30;
const filled = Math.round((percent / 100) * barLength);

console.log(`\n[${'█'.repeat(filled)}${'░'.repeat(barLength - filled)}] ${passed}/${folders.length} auto-checked exercises (${percent}%)`);

if (nextUp) {
  console.log(`\nNext up: ${nextUp}`);
  console.log(`Run:     npm run check -- ${nextUp}\n`);
} else {
  console.log('\n🏆 Every auto-checked exercise passes. Keep going with the projects in ROADMAP.md!\n');
}
