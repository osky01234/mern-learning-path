import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  makePerson,
  getFullName,
  isAdult,
  getProperty,
  updateAge,
  getCity,
  sumValues,
  countWords,
  totalPrice,
  findByName,
  outOfStock,
} from './objects.js';

describe('makePerson(name, age)', () => {
  it('creates an object with name and age', () => {
    assert.deepEqual(makePerson('Sam', 20), { name: 'Sam', age: 20 });
  });
});

describe('getFullName(person)', () => {
  it('joins first and last name with a space', () => {
    assert.equal(getFullName({ firstName: 'Ada', lastName: 'Lovelace' }), 'Ada Lovelace');
  });
});

describe('isAdult(person)', () => {
  it('checks if age is 18 or more', () => {
    assert.equal(isAdult({ name: 'Sam', age: 20 }), true);
    assert.equal(isAdult({ name: 'Kid', age: 12 }), false);
    assert.equal(isAdult({ name: 'Just', age: 18 }), true);
  });
});

describe('getProperty(obj, key)', () => {
  it('reads a property using a variable key', () => {
    assert.equal(getProperty({ color: 'red' }, 'color'), 'red');
    assert.equal(getProperty({ a: 1, b: 2 }, 'b'), 2);
  });
  it('returns undefined for missing keys', () => {
    assert.equal(getProperty({ a: 1 }, 'z'), undefined);
  });
});

describe('updateAge(person, newAge)', () => {
  it('returns a person with the new age', () => {
    assert.deepEqual(updateAge({ name: 'Sam', age: 20 }, 21), { name: 'Sam', age: 21 });
  });
  it('does not change the original object', () => {
    const original = { name: 'Sam', age: 20 };
    const updated = updateAge(original, 21);
    assert.equal(original.age, 20);
    assert.notEqual(updated, original, 'should return a NEW object, not the same one');
  });
});

describe('getCity(user)', () => {
  it('reads a nested property', () => {
    assert.equal(getCity({ name: 'Sam', address: { city: 'Chicago', zip: '60608' } }), 'Chicago');
  });
});

describe('sumValues(obj)', () => {
  it('adds the values', () => {
    assert.equal(sumValues({ a: 1, b: 2, c: 3 }), 6);
    assert.equal(sumValues({}), 0);
  });
});

describe('countWords(sentence)', () => {
  it('counts each word, ignoring case', () => {
    assert.deepEqual(countWords('the cat and The hat'), { the: 2, cat: 1, and: 1, hat: 1 });
  });
  it('works with a single word', () => {
    assert.deepEqual(countWords('hello'), { hello: 1 });
  });
});

describe('totalPrice(cart)', () => {
  it('adds price × quantity for every item', () => {
    const cart = [
      { name: 'Pen', price: 2, quantity: 3 },
      { name: 'Book', price: 10, quantity: 1 },
    ];
    assert.equal(totalPrice(cart), 16);
  });
  it('returns 0 for an empty cart', () => {
    assert.equal(totalPrice([]), 0);
  });
});

describe('findByName(people, name)', () => {
  const people = [
    { name: 'Sam', age: 20 },
    { name: 'Ana', age: 25 },
  ];
  it('finds the matching person', () => {
    assert.deepEqual(findByName(people, 'Ana'), { name: 'Ana', age: 25 });
  });
  it('returns null when nobody matches', () => {
    assert.equal(findByName(people, 'Zed'), null);
  });
});

describe('outOfStock(inventory)', () => {
  it('lists items with 0 left', () => {
    assert.deepEqual(outOfStock({ apples: 3, bananas: 0, cherries: 12, dates: 0 }), [
      'bananas',
      'dates',
    ]);
  });
  it('returns an empty array if everything is in stock', () => {
    assert.deepEqual(outOfStock({ apples: 1 }), []);
  });
});
