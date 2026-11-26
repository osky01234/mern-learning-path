import path from 'node:path';
import { parseArgs } from '../exercises/01-modules-and-process/args.js';
import { readJSON, writeJSON } from '../exercises/02-files/files.js';

const DATA_FILE = path.join(import.meta.dirname, 'expenses.json');

const money = (amount) => `$${amount.toFixed(2)}`;
// 'en-CA' formats dates as YYYY-MM-DD, in YOUR time zone.
// (toISOString() would use UTC, so late in the evening it could say it's already tomorrow!)
const today = () => new Date().toLocaleDateString('en-CA');

function fail(message) {
  console.error(`❌ ${message}`);
  process.exit(1);
}

function filterByCategory(expenses, category) {
  if (!category) return expenses;
  return expenses.filter((e) => e.category === category.toLowerCase());
}

function sum(expenses) {
  return expenses.reduce((total, e) => total + e.amount, 0);
}

// ---------------- Commands ----------------

async function add(expenses, [amountText, category, ...descriptionWords]) {
  const amount = Number(amountText);
  if (!Number.isFinite(amount) || amount <= 0) fail('Amount must be a positive number, e.g. 12.50');
  if (!category) fail('Please give a category, e.g. node expenses.js add 12.50 food Lunch');

  const expense = {
    id: expenses.reduce((max, e) => Math.max(max, e.id), 0) + 1,
    amount: Math.round(amount * 100) / 100,
    category: category.toLowerCase(),
    description: descriptionWords.join(' '),
    date: today(),
  };

  await writeJSON(DATA_FILE, [...expenses, expense]);
  console.log(`✅ Added #${expense.id}: ${money(expense.amount)} (${expense.category}) ${expense.description}`);
}

function list(expenses, options) {
  const shown = filterByCategory(expenses, options.category);
  if (shown.length === 0) {
    console.log('No expenses yet. Add one with: node expenses.js add 12.50 food Lunch');
    return;
  }
  for (const e of shown) {
    console.log(
      `#${String(e.id).padEnd(3)} ${e.date}  ${e.category.padEnd(10)} ${money(e.amount).padStart(9)}  ${e.description}`,
    );
  }
}

function total(expenses, options) {
  const label = options.category ? `Total for ${options.category}` : 'Total';
  console.log(`${label}: ${money(sum(filterByCategory(expenses, options.category)))}`);
}

function summary(expenses) {
  const grandTotal = sum(expenses);
  if (grandTotal === 0) {
    console.log('No expenses yet.');
    return;
  }

  const byCategory = expenses.reduce((totals, e) => {
    totals[e.category] = (totals[e.category] ?? 0) + e.amount;
    return totals;
  }, {});

  Object.entries(byCategory)
    .sort((a, b) => b[1] - a[1])
    .forEach(([category, amount]) => {
      const percent = Math.round((amount / grandTotal) * 100);
      const bar = '█'.repeat(Math.max(1, Math.round(percent / 5)));
      console.log(`${category.padEnd(10)} ${money(amount).padStart(9)}  ${bar.padEnd(20)} ${percent}%`);
    });
  console.log(`${'TOTAL'.padEnd(10)} ${money(grandTotal).padStart(9)}`);
}

async function remove(expenses, [idText]) {
  const id = Number(idText);
  if (!expenses.some((e) => e.id === id)) fail(`No expense with id ${idText}`);
  await writeJSON(DATA_FILE, expenses.filter((e) => e.id !== id));
  console.log(`🗑️  Deleted #${id}`);
}

function help() {
  console.log(`
Expense Tracker 💸

  node expenses.js add <amount> <category> [description]   Add an expense
  node expenses.js list [--category=food]                  List expenses
  node expenses.js total [--category=food]                 Show the total spent
  node expenses.js summary                                 Totals by category
  node expenses.js delete <id>                             Delete an expense
  node expenses.js help                                    Show this help
`);
}

// ---------------- Main ----------------

const args = parseArgs(process.argv.slice(2));
const [command, ...rest] = args._;
const expenses = await readJSON(DATA_FILE, []);

switch (command) {
  case 'add':
    await add(expenses, rest);
    break;
  case 'list':
    list(expenses, args);
    break;
  case 'total':
    total(expenses, args);
    break;
  case 'summary':
    summary(expenses);
    break;
  case 'delete':
    await remove(expenses, rest);
    break;
  case 'help':
  case undefined:
    help();
    break;
  default:
    console.log(`Unknown command: ${command}`);
    help();
    process.exitCode = 1;
}
