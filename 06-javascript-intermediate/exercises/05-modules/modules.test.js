import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
// "import * as" never fails, even if an export is missing, so the tests below can
// give you a helpful message instead of crashing.
import * as format from './format.js';
import * as math from './math.js';
import * as library from './index.js';

describe('format.js named exports', () => {
  it('exports formatPrice', () => {
    assert.equal(typeof format.formatPrice, 'function', 'add "export" to formatPrice');
  });
  it('formatPrice converts cents to dollars', () => {
    assert.equal(format.formatPrice(1234), '$12.34');
    assert.equal(format.formatPrice(5), '$0.05');
    assert.equal(format.formatPrice(1000), '$10.00');
  });
  it('exports pluralize', () => {
    assert.equal(typeof format.pluralize, 'function', 'add "export" to pluralize');
  });
  it('pluralize adds an s unless the count is 1', () => {
    assert.equal(format.pluralize(1, 'apple'), '1 apple');
    assert.equal(format.pluralize(3, 'apple'), '3 apples');
    assert.equal(format.pluralize(0, 'apple'), '0 apples');
  });
});

describe('math.js exports', () => {
  it('has clamp as the DEFAULT export', () => {
    assert.equal(typeof math.default, 'function', 'use "export default" for clamp');
  });
  it('clamp keeps a value within range', () => {
    assert.equal(math.default(15, 0, 10), 10);
    assert.equal(math.default(-5, 0, 10), 0);
    assert.equal(math.default(5, 0, 10), 5);
  });
  it('has roundTo as a NAMED export', () => {
    assert.equal(typeof math.roundTo, 'function', 'add "export" to roundTo');
  });
  it('roundTo rounds to the given decimals', () => {
    assert.equal(math.roundTo(3.14159, 2), 3.14);
    assert.equal(math.roundTo(2.5, 0), 3);
  });
});

describe('index.js re-exports everything', () => {
  for (const name of ['formatPrice', 'pluralize', 'clamp', 'roundTo']) {
    it(`re-exports ${name}`, () => {
      assert.equal(typeof library[name], 'function', `index.js should export ${name}`);
    });
  }
  it('the re-exported clamp is the one from math.js', () => {
    assert.equal(library.clamp, math.default);
  });
});
