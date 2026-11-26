// Expense Tracker CLI. See README.md for how it should work.
// Run it from this folder with:  node expenses.js help

import path from 'node:path';
import { parseArgs } from '../exercises/01-modules-and-process/args.js';
import { readJSON, writeJSON } from '../exercises/02-files/files.js';

const DATA_FILE = path.join(import.meta.dirname, 'expenses.json');

const args = parseArgs(process.argv.slice(2));
const [command, ...rest] = args._;

// TODO: write a function for each command: add, list, total, summary, delete, help
// TODO: load expenses with readJSON(DATA_FILE, []) and save with writeJSON(DATA_FILE, expenses)
// TODO: pick which function to run based on `command` (a switch statement works nicely)

console.log('Command:', command, 'Rest:', rest, 'Options:', args);
