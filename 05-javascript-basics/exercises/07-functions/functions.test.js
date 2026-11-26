import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  greetWithDefault,
  square,
  applyTwice,
  forEachItem,
  transform,
  keepIf,
  makeMultiplier,
  makeCounter,
  sumAll,
  once,
} from './functions.js';

describe('greetWithDefault(name)', () => {
  it('greets the given name', () => {
    assert.equal(greetWithDefault('Sam'), 'Hello, Sam!');
  });
  it('greets "friend" when no name is given', () => {
    assert.equal(greetWithDefault(), 'Hello, friend!');
  });
});

describe('square', () => {
  it('is a function', () => {
    assert.equal(typeof square, 'function', 'square should be an arrow function');
  });
  it('returns n squared', () => {
    assert.equal(square(4), 16);
    assert.equal(square(-3), 9);
  });
});

describe('applyTwice(fn, value)', () => {
  it('applies the function twice', () => {
    assert.equal(applyTwice((x) => x + 3, 10), 16);
    assert.equal(applyTwice((x) => x * 2, 5), 20);
    assert.equal(applyTwice((s) => s + '!', 'hi'), 'hi!!');
  });
});

describe('forEachItem(arr, fn)', () => {
  it('calls fn with each item and index', () => {
    const calls = [];
    forEachItem(['a', 'b', 'c'], (item, index) => calls.push([item, index]));
    assert.deepEqual(calls, [
      ['a', 0],
      ['b', 1],
      ['c', 2],
    ]);
  });
});

describe('transform(arr, fn)', () => {
  it('returns a new array of results', () => {
    assert.deepEqual(transform([1, 2, 3], (n) => n * 10), [10, 20, 30]);
    assert.deepEqual(transform(['a', 'b'], (s) => s.toUpperCase()), ['A', 'B']);
  });
  it('does not change the original array', () => {
    const original = [1, 2, 3];
    transform(original, (n) => n * 10);
    assert.deepEqual(original, [1, 2, 3]);
  });
});

describe('keepIf(arr, test)', () => {
  it('keeps items that pass the test', () => {
    assert.deepEqual(keepIf([1, 2, 3, 4], (n) => n > 2), [3, 4]);
    assert.deepEqual(keepIf(['hi', 'hello'], (s) => s.length > 3), ['hello']);
  });
});

describe('makeMultiplier(factor)', () => {
  it('returns a function', () => {
    assert.equal(typeof makeMultiplier(2), 'function');
  });
  it('the returned function multiplies by the factor', () => {
    const triple = makeMultiplier(3);
    const double = makeMultiplier(2);
    assert.equal(triple(5), 15);
    assert.equal(double(5), 10);
  });
});

describe('makeCounter()', () => {
  it('starts at 0', () => {
    assert.equal(makeCounter().getCount(), 0);
  });
  it('increments and decrements', () => {
    const counter = makeCounter();
    assert.equal(counter.increment(), 1);
    assert.equal(counter.increment(), 2);
    assert.equal(counter.decrement(), 1);
    assert.equal(counter.getCount(), 1);
  });
  it('each counter has its own count', () => {
    const a = makeCounter();
    const b = makeCounter();
    a.increment();
    a.increment();
    b.increment();
    assert.equal(a.getCount(), 2);
    assert.equal(b.getCount(), 1);
  });
});

describe('sumAll(...numbers)', () => {
  it('adds any number of arguments', () => {
    assert.equal(sumAll(1, 2, 3, 4), 10);
    assert.equal(sumAll(5), 5);
  });
  it('returns 0 with no arguments', () => {
    assert.equal(sumAll(), 0);
  });
});

describe('once(fn)', () => {
  it('only runs fn the first time', () => {
    let runs = 0;
    const init = once(() => {
      runs++;
      return 42;
    });
    assert.equal(init(), 42);
    assert.equal(init(), 42);
    assert.equal(init(), 42);
    assert.equal(runs, 1, 'fn should only have run once');
  });
});
