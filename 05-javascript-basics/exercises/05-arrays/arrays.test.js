import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  getFirst,
  getLast,
  sumArray,
  average,
  largest,
  countOccurrences,
  doubleAll,
  onlyEvens,
  removeItem,
  range,
  reverseArray,
  indexOfFirstLongWord,
} from './arrays.js';

describe('getFirst(arr)', () => {
  it('returns the first item', () => {
    assert.equal(getFirst(['a', 'b', 'c']), 'a');
    assert.equal(getFirst([42]), 42);
  });
});

describe('getLast(arr)', () => {
  it('returns the last item', () => {
    assert.equal(getLast(['a', 'b', 'c']), 'c');
    assert.equal(getLast([42]), 42);
  });
});

describe('sumArray(numbers)', () => {
  it('adds all the numbers', () => {
    assert.equal(sumArray([1, 2, 3]), 6);
    assert.equal(sumArray([10, -5, 5]), 10);
  });
  it('returns 0 for an empty array', () => {
    assert.equal(sumArray([]), 0);
  });
});

describe('average(numbers)', () => {
  it('returns the average', () => {
    assert.equal(average([2, 4, 6]), 4);
    assert.equal(average([5]), 5);
  });
  it('returns 0 for an empty array', () => {
    assert.equal(average([]), 0);
  });
});

describe('largest(numbers)', () => {
  it('finds the largest number', () => {
    assert.equal(largest([3, 9, 2]), 9);
    assert.equal(largest([9, 3, 2]), 9);
    assert.equal(largest([2, 3, 9]), 9);
  });
  it('works with all negative numbers', () => {
    assert.equal(largest([-8, -3, -10]), -3);
  });
});

describe('countOccurrences(arr, value)', () => {
  it('counts matching items', () => {
    assert.equal(countOccurrences(['a', 'b', 'a'], 'a'), 2);
    assert.equal(countOccurrences([1, 2, 3], 4), 0);
  });
});

describe('doubleAll(numbers)', () => {
  it('doubles every number', () => {
    assert.deepEqual(doubleAll([1, 2, 3]), [2, 4, 6]);
    assert.deepEqual(doubleAll([]), []);
  });
  it('does not change the original array', () => {
    const original = [1, 2, 3];
    doubleAll(original);
    assert.deepEqual(original, [1, 2, 3]);
  });
});

describe('onlyEvens(numbers)', () => {
  it('keeps only even numbers', () => {
    assert.deepEqual(onlyEvens([1, 2, 3, 4]), [2, 4]);
    assert.deepEqual(onlyEvens([1, 3, 5]), []);
  });
});

describe('removeItem(arr, item)', () => {
  it('removes every occurrence', () => {
    assert.deepEqual(removeItem(['a', 'b', 'a', 'c'], 'a'), ['b', 'c']);
  });
  it('does not change the original array', () => {
    const original = ['a', 'b', 'a'];
    removeItem(original, 'a');
    assert.deepEqual(original, ['a', 'b', 'a']);
  });
});

describe('range(start, end)', () => {
  it('includes start and end', () => {
    assert.deepEqual(range(1, 5), [1, 2, 3, 4, 5]);
    assert.deepEqual(range(3, 3), [3]);
    assert.deepEqual(range(-2, 1), [-2, -1, 0, 1]);
  });
});

describe('reverseArray(arr)', () => {
  it('returns the items in reverse order', () => {
    assert.deepEqual(reverseArray([1, 2, 3]), [3, 2, 1]);
    assert.deepEqual(reverseArray([]), []);
  });
  it('does not change the original array', () => {
    const original = [1, 2, 3];
    reverseArray(original);
    assert.deepEqual(original, [1, 2, 3]);
  });
});

describe('indexOfFirstLongWord(words)', () => {
  it('finds the index of the first word longer than 5 characters', () => {
    assert.equal(indexOfFirstLongWord(['hi', 'hello', 'goodbye']), 2);
    assert.equal(indexOfFirstLongWord(['javascript', 'is', 'awesome']), 0);
  });
  it('returns -1 if there is none', () => {
    assert.equal(indexOfFirstLongWord(['a', 'bb', 'hello']), -1);
  });
});
