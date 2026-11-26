import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  getNames,
  inStock,
  findById,
  hasAnyOutOfStock,
  allCheaperThan,
  totalInventoryValue,
  sortByPrice,
  namesInCategory,
  priceLabels,
  groupByCategory,
  averagePrice,
} from './arrayMethods.js';

const products = [
  { id: 1, name: 'Laptop', price: 999.99, category: 'tech', stock: 5 },
  { id: 2, name: 'Pen', price: 1.5, category: 'office', stock: 200 },
  { id: 3, name: 'Headphones', price: 149, category: 'tech', stock: 0 },
  { id: 4, name: 'Desk', price: 250, category: 'office', stock: 3 },
  { id: 5, name: 'Coffee Mug', price: 12, category: 'kitchen', stock: 40 },
];

describe('the rule: no loops', () => {
  it('arrayMethods.js does not use for or while loops', () => {
    const source = readFileSync(new URL('./arrayMethods.js', import.meta.url), 'utf8')
      .split('\n')
      .filter((line) => !line.trim().startsWith('//') && !line.trim().startsWith('*'))
      .join('\n');
    assert.doesNotMatch(source, /\bfor\s*\(|\bwhile\s*\(/, 'Use array methods instead of loops!');
  });
});

describe('getNames(products)', () => {
  it('returns all names', () => {
    assert.deepEqual(getNames(products), ['Laptop', 'Pen', 'Headphones', 'Desk', 'Coffee Mug']);
  });
});

describe('inStock(products)', () => {
  it('removes products with 0 stock', () => {
    const result = inStock(products);
    assert.equal(result.length, 4);
    assert.ok(result.every((p) => p.stock > 0));
  });
});

describe('findById(products, id)', () => {
  it('finds the matching product', () => {
    assert.equal(findById(products, 4).name, 'Desk');
  });
  it('returns undefined when there is no match', () => {
    assert.equal(findById(products, 99), undefined);
  });
});

describe('hasAnyOutOfStock(products)', () => {
  it('is true when one product has 0 stock', () => {
    assert.equal(hasAnyOutOfStock(products), true);
  });
  it('is false when everything is in stock', () => {
    assert.equal(hasAnyOutOfStock(products.filter((p) => p.stock > 0)), false);
  });
});

describe('allCheaperThan(products, maxPrice)', () => {
  it('checks every product', () => {
    assert.equal(allCheaperThan(products, 1000), true);
    assert.equal(allCheaperThan(products, 500), false);
  });
});

describe('totalInventoryValue(products)', () => {
  it('sums price × stock', () => {
    // 999.99*5 + 1.5*200 + 149*0 + 250*3 + 12*40 = 6529.95
    assert.equal(Math.round(totalInventoryValue(products) * 100) / 100, 6529.95);
  });
  it('is 0 for an empty array', () => {
    assert.equal(totalInventoryValue([]), 0);
  });
});

describe('sortByPrice(products)', () => {
  it('sorts cheapest first', () => {
    assert.deepEqual(
      sortByPrice(products).map((p) => p.name),
      ['Pen', 'Coffee Mug', 'Headphones', 'Desk', 'Laptop'],
    );
  });
  it('does not change the original array', () => {
    const copy = [...products];
    sortByPrice(products);
    assert.deepEqual(products, copy);
  });
});

describe('namesInCategory(products, category)', () => {
  it('returns names in that category', () => {
    assert.deepEqual(namesInCategory(products, 'tech'), ['Laptop', 'Headphones']);
    assert.deepEqual(namesInCategory(products, 'garden'), []);
  });
});

describe('priceLabels(products)', () => {
  it('formats with 2 decimals', () => {
    assert.deepEqual(priceLabels(products), [
      'Laptop: $999.99',
      'Pen: $1.50',
      'Headphones: $149.00',
      'Desk: $250.00',
      'Coffee Mug: $12.00',
    ]);
  });
});

describe('groupByCategory(products)', () => {
  it('groups names by category', () => {
    assert.deepEqual(groupByCategory(products), {
      tech: ['Laptop', 'Headphones'],
      office: ['Pen', 'Desk'],
      kitchen: ['Coffee Mug'],
    });
  });
});

describe('averagePrice(products)', () => {
  it('returns the average rounded to 2 decimals', () => {
    // (999.99 + 1.5 + 149 + 250 + 12) / 5 = 282.498
    assert.equal(averagePrice(products), 282.5);
  });
  it('returns 0 for an empty array', () => {
    assert.equal(averagePrice([]), 0);
  });
});
