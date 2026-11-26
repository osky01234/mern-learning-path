import fs from 'node:fs/promises';
import path from 'node:path';

export async function readLines(filePath) {
  const text = await fs.readFile(filePath, 'utf8');
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== '');
}

export async function countWordsInFile(filePath) {
  const text = (await fs.readFile(filePath, 'utf8')).trim();
  if (text === '') return 0;
  return text.split(/\s+/).length;
}

export async function writeJSON(filePath, data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

export async function readJSON(filePath, fallback = null) {
  try {
    const text = await fs.readFile(filePath, 'utf8');
    return JSON.parse(text);
  } catch (error) {
    if (error.code === 'ENOENT') return fallback;
    throw error;
  }
}

export async function appendLog(filePath, message) {
  await fs.appendFile(filePath, `${message}\n`);
}

export async function listFilesByExtension(dirPath, extension) {
  const names = await fs.readdir(dirPath);
  return names.filter((name) => path.extname(name) === extension).sort();
}

export async function backupFile(filePath) {
  const backupDir = path.join(path.dirname(filePath), 'backups');
  await fs.mkdir(backupDir, { recursive: true });
  const destination = path.join(backupDir, path.basename(filePath));
  await fs.copyFile(filePath, destination);
  return destination;
}
