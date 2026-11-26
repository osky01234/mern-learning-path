import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  readLines,
  countWordsInFile,
  writeJSON,
  readJSON,
  appendLog,
  listFilesByExtension,
  backupFile,
} from './files.js';

let dir;
before(async () => {
  dir = await fs.mkdtemp(path.join(os.tmpdir(), 'mern-files-'));
});
after(async () => {
  await fs.rm(dir, { recursive: true, force: true });
});

const file = (name) => path.join(dir, name);

describe('readLines(filePath)', () => {
  it('returns trimmed, non-empty lines', async () => {
    await fs.writeFile(file('fruit.txt'), 'apples\n\n bananas \ncherries\n');
    assert.deepEqual(await readLines(file('fruit.txt')), ['apples', 'bananas', 'cherries']);
  });
  it('handles Windows line endings', async () => {
    await fs.writeFile(file('windows.txt'), 'one\r\ntwo\r\n\r\nthree');
    assert.deepEqual(await readLines(file('windows.txt')), ['one', 'two', 'three']);
  });
});

describe('countWordsInFile(filePath)', () => {
  it('counts words separated by any whitespace', async () => {
    await fs.writeFile(file('words.txt'), 'The quick  brown\nfox\tjumps');
    assert.equal(await countWordsInFile(file('words.txt')), 5);
  });
  it('returns 0 for an empty file', async () => {
    await fs.writeFile(file('empty.txt'), '   \n');
    assert.equal(await countWordsInFile(file('empty.txt')), 0);
  });
});

describe('writeJSON(filePath, data)', () => {
  it('writes pretty-printed JSON', async () => {
    await writeJSON(file('out.json'), { a: 1, list: [1, 2] });
    const text = await fs.readFile(file('out.json'), 'utf8');
    assert.equal(text, JSON.stringify({ a: 1, list: [1, 2] }, null, 2));
  });
});

describe('readJSON(filePath, fallback)', () => {
  it('reads and parses JSON', async () => {
    await fs.writeFile(file('in.json'), '{"name":"Sam"}');
    assert.deepEqual(await readJSON(file('in.json')), { name: 'Sam' });
  });
  it('returns the fallback when the file does not exist', async () => {
    assert.deepEqual(await readJSON(file('missing.json'), []), []);
    assert.equal(await readJSON(file('missing.json')), null);
  });
  it('still throws for invalid JSON', async () => {
    await fs.writeFile(file('bad.json'), '{not json');
    await assert.rejects(readJSON(file('bad.json'), []), SyntaxError);
  });
});

describe('appendLog(filePath, message)', () => {
  it('appends lines to a file', async () => {
    await appendLog(file('app.log'), 'started');
    await appendLog(file('app.log'), 'stopped');
    assert.equal(await fs.readFile(file('app.log'), 'utf8'), 'started\nstopped\n');
  });
});

describe('listFilesByExtension(dirPath, extension)', () => {
  it('lists matching files, sorted', async () => {
    const sub = file('listing');
    await fs.mkdir(sub);
    for (const name of ['b.txt', 'a.txt', 'photo.jpg', 'notes.md']) {
      await fs.writeFile(path.join(sub, name), '');
    }
    assert.deepEqual(await listFilesByExtension(sub, '.txt'), ['a.txt', 'b.txt']);
    assert.deepEqual(await listFilesByExtension(sub, '.png'), []);
  });
});

describe('backupFile(filePath)', () => {
  it('copies the file into a backups folder and returns the new path', async () => {
    await fs.writeFile(file('important.txt'), 'do not lose me');
    const backupPath = await backupFile(file('important.txt'));
    assert.equal(backupPath, path.join(dir, 'backups', 'important.txt'));
    assert.equal(await fs.readFile(backupPath, 'utf8'), 'do not lose me');
  });
  it('works when the backups folder already exists', async () => {
    await fs.writeFile(file('second.txt'), 'me too');
    await backupFile(file('second.txt'));
    assert.equal(await fs.readFile(path.join(dir, 'backups', 'second.txt'), 'utf8'), 'me too');
  });
});
