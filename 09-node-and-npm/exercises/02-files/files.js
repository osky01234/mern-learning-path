import fs from 'node:fs/promises';
import path from 'node:path';

/**
 * Reads a text file and returns an array of its lines, without empty lines.
 * Lines should be trimmed. Handle both \n and \r\n line endings.
 * A file containing "apples\r\n\r\n bananas \n" → ['apples', 'bananas']
 */
export async function readLines(filePath) {
  // TODO
}

/**
 * Returns how many words are in a text file (words are separated by any whitespace).
 * Hint: text.trim().split(/\s+/) splits on any run of spaces, tabs, or newlines.
 * An empty file has 0 words.
 */
export async function countWordsInFile(filePath) {
  // TODO
}

/**
 * Writes `data` to a file as pretty-printed JSON (2-space indentation).
 */
export async function writeJSON(filePath, data) {
  // TODO
}

/**
 * Reads and parses a JSON file.
 * If the file doesn't exist (error.code === 'ENOENT'), return `fallback` instead.
 * Any other error (like invalid JSON) should still be thrown.
 */
export async function readJSON(filePath, fallback = null) {
  // TODO
}

/**
 * Adds a line to the end of a log file (creating it if needed). Each call adds `message` + '\n'.
 */
export async function appendLog(filePath, message) {
  // TODO
}

/**
 * Returns the names of the files in a folder that have the given extension, sorted A–Z.
 * listFilesByExtension('/some/folder', '.txt') → ['a.txt', 'notes.txt']
 * Hint: path.extname('notes.txt') → '.txt'
 */
export async function listFilesByExtension(dirPath, extension) {
  // TODO
}

/**
 * Copies a file into a backup folder inside the same directory, creating the folder if needed.
 * backupFile('/data/notes.txt') creates '/data/backups/notes.txt' and returns that new path.
 * Hint: path.dirname, path.basename, path.join, fs.mkdir with { recursive: true }, fs.copyFile
 */
export async function backupFile(filePath) {
  // TODO
}
