import { describe as suite, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  firstAndRest,
  swap,
  describe,
  toPoint,
  mergeSettings,
  addItem,
  removeKey,
  combine,
  getDisplayName,
  updateCity,
} from './destructuring.js';

suite('firstAndRest(arr)', () => {
  it('splits off the first item', () => {
    assert.deepEqual(firstAndRest([1, 2, 3]), { first: 1, rest: [2, 3] });
    assert.deepEqual(firstAndRest(['only']), { first: 'only', rest: [] });
  });
});

suite('swap(pair)', () => {
  it('swaps the two values', () => {
    assert.deepEqual(swap([1, 2]), [2, 1]);
    assert.deepEqual(swap(['a', 'b']), ['b', 'a']);
  });
});

suite('describe(person)', () => {
  it('builds a sentence', () => {
    assert.equal(describe({ name: 'Sam', age: 20 }), 'Sam is 20 years old');
  });
});

suite('toPoint(coords)', () => {
  it('turns [x, y] into { x, y }', () => {
    assert.deepEqual(toPoint([3, 4]), { x: 3, y: 4 });
  });
});

suite('mergeSettings(defaults, overrides)', () => {
  it('lets overrides win', () => {
    assert.deepEqual(
      mergeSettings({ theme: 'light', fontSize: 14 }, { theme: 'dark' }),
      { theme: 'dark', fontSize: 14 },
    );
  });
  it('does not change the inputs', () => {
    const defaults = { theme: 'light' };
    const overrides = { theme: 'dark' };
    mergeSettings(defaults, overrides);
    assert.deepEqual(defaults, { theme: 'light' });
    assert.deepEqual(overrides, { theme: 'dark' });
  });
});

suite('addItem(cart, item)', () => {
  it('adds the item to the end of a new array', () => {
    const cart = ['apple'];
    const result = addItem(cart, 'bread');
    assert.deepEqual(result, ['apple', 'bread']);
    assert.deepEqual(cart, ['apple'], 'the original cart should not change');
  });
});

suite('removeKey(obj, key)', () => {
  it('returns an object without the key', () => {
    const original = { a: 1, b: 2, c: 3 };
    assert.deepEqual(removeKey(original, 'b'), { a: 1, c: 3 });
    assert.deepEqual(original, { a: 1, b: 2, c: 3 }, 'the original should not change');
  });
});

suite('combine(...arrays)', () => {
  it('combines any number of arrays', () => {
    assert.deepEqual(combine([1, 2], [3], [4, 5]), [1, 2, 3, 4, 5]);
    assert.deepEqual(combine([1]), [1]);
    assert.deepEqual(combine(), []);
  });
});

suite('getDisplayName(user)', () => {
  it('uses the profile display name when present', () => {
    assert.equal(getDisplayName({ username: 'sam99', profile: { displayName: 'Sam' } }), 'Sam');
  });
  it('falls back to username when there is no profile', () => {
    assert.equal(getDisplayName({ username: 'sam99' }), 'sam99');
  });
  it('falls back to username when the profile has no display name', () => {
    assert.equal(getDisplayName({ username: 'sam99', profile: {} }), 'sam99');
  });
  it('keeps an empty-string display name (?? vs || !)', () => {
    assert.equal(getDisplayName({ username: 'sam99', profile: { displayName: '' } }), '');
  });
});

suite('updateCity(user, newCity)', () => {
  const makeUser = () => ({ name: 'Sam', address: { city: 'Chicago', zip: '60608' } });

  it('returns a user with the new city', () => {
    assert.deepEqual(updateCity(makeUser(), 'Austin'), {
      name: 'Sam',
      address: { city: 'Austin', zip: '60608' },
    });
  });
  it('does not change the original user or address', () => {
    const user = makeUser();
    const originalAddress = user.address;
    const updated = updateCity(user, 'Austin');
    assert.equal(user.address.city, 'Chicago');
    assert.notEqual(updated.address, originalAddress, 'address should be a new object too');
  });
});
