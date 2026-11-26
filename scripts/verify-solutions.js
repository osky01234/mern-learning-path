// Maintainer tool: proves that every solution in solutions/ passes its exercise's tests.
//
// Usage: npm run verify-solutions
//
// It copies the repo to a temporary folder, drops the solution files on top of the
// starter files, then runs every exercise test. Your own work is never touched.

import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync, symlinkSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const temp = mkdtempSync(path.join(os.tmpdir(), 'mern-solutions-'));

const skip = new Set(['node_modules', '.git', 'solutions']);
cpSync(root, temp, {
  recursive: true,
  filter: (source) => !skip.has(path.basename(source)),
});
cpSync(path.join(root, 'solutions'), temp, {
  recursive: true,
  filter: (source) => path.basename(source) !== 'node_modules',
});

if (existsSync(path.join(root, 'node_modules'))) {
  // 'junction' works on Windows without admin rights; other systems ignore the type.
  symlinkSync(path.join(root, 'node_modules'), path.join(temp, 'node_modules'), 'junction');
}

function findTests(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const entryPath = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...findTests(entryPath));
    else if (entry.name.endsWith('.test.js')) found.push(entryPath);
  }
  return found;
}

const tests = readdirSync(temp, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && /^\d{2}-/.test(entry.name))
  .flatMap((entry) => findTests(path.join(temp, entry.name)))
  .sort();

const result = spawnSync(
  process.execPath,
  ['--test', '--test-reporter=spec', '--test-timeout=30000', ...tests],
  { stdio: 'inherit', cwd: temp },
);

rmSync(temp, { recursive: true, force: true });
console.log(result.status === 0 ? '\n✅ All solutions pass.\n' : '\n❌ Some solutions fail.\n');
process.exit(result.status ?? 1);
