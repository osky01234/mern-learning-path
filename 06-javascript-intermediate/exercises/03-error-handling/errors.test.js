import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ValidationError,
  divide,
  parseJSONSafe,
  parseAge,
  validateUser,
  tryValidate,
  withFallback,
} from './errors.js';

describe('ValidationError', () => {
  it('is a real Error', () => {
    const error = new ValidationError('Email is invalid', 'email');
    assert.ok(error instanceof Error, 'ValidationError should extend Error');
  });
  it('stores the message, name, and field', () => {
    const error = new ValidationError('Email is invalid', 'email');
    assert.equal(error.message, 'Email is invalid');
    assert.equal(error.name, 'ValidationError');
    assert.equal(error.field, 'email');
  });
});

describe('divide(a, b)', () => {
  it('divides normally', () => {
    assert.equal(divide(10, 2), 5);
  });
  it('throws when dividing by zero', () => {
    assert.throws(() => divide(1, 0), { message: 'Cannot divide by zero' });
  });
});

describe('parseJSONSafe(text)', () => {
  it('parses valid JSON', () => {
    assert.deepEqual(parseJSONSafe('{"a":1}'), { a: 1 });
    assert.deepEqual(parseJSONSafe('[1,2]'), [1, 2]);
  });
  it('returns null for invalid JSON instead of crashing', () => {
    assert.equal(parseJSONSafe('not json'), null);
    assert.equal(parseJSONSafe('{bad: json}'), null);
  });
});

describe('parseAge(input)', () => {
  it('returns the number for valid ages', () => {
    assert.equal(parseAge('42'), 42);
    assert.equal(parseAge(0), 0);
  });
  it('throws a TypeError for non-numbers', () => {
    assert.throws(() => parseAge('abc'), { name: 'TypeError', message: 'Age must be a number' });
  });
  it('throws a RangeError for impossible ages', () => {
    assert.throws(() => parseAge(-1), {
      name: 'RangeError',
      message: 'Age must be between 0 and 150',
    });
    assert.throws(() => parseAge(200), { name: 'RangeError' });
  });
});

describe('validateUser(user)', () => {
  const valid = { name: 'Sam', email: 'sam@example.com', age: 20 };

  it('returns true for a valid user', () => {
    assert.equal(validateUser(valid), true);
  });
  it('requires a name', () => {
    assert.throws(() => validateUser({ ...valid, name: '' }), (error) => {
      assert.ok(error instanceof ValidationError, 'should throw a ValidationError');
      assert.equal(error.message, 'Name is required');
      assert.equal(error.field, 'name');
      return true;
    });
    assert.throws(() => validateUser({ email: 'a@b.com', age: 20 }), { field: 'name' });
  });
  it('requires an email with @', () => {
    assert.throws(() => validateUser({ ...valid, email: 'nope' }), {
      message: 'Email is invalid',
      field: 'email',
    });
  });
  it('requires age 13 or more', () => {
    assert.throws(() => validateUser({ ...valid, age: 12 }), {
      message: 'You must be at least 13',
      field: 'age',
    });
  });
  it('reports the first problem only', () => {
    assert.throws(() => validateUser({ name: '', email: 'nope', age: 5 }), { field: 'name' });
  });
});

describe('tryValidate(user)', () => {
  it('returns { ok: true } for valid users', () => {
    assert.deepEqual(tryValidate({ name: 'Sam', email: 'sam@example.com', age: 20 }), { ok: true });
  });
  it('returns the problem for invalid users', () => {
    assert.deepEqual(tryValidate({ name: 'Sam', email: 'nope', age: 20 }), {
      ok: false,
      field: 'email',
      message: 'Email is invalid',
    });
  });
  it('re-throws errors that are not ValidationErrors', () => {
    // Passing null makes validateUser crash with a TypeError when it reads null.name
    assert.throws(() => tryValidate(null), TypeError);
  });
});

describe('withFallback(fn, fallback)', () => {
  it('returns the result when fn works', () => {
    assert.equal(withFallback(() => 42, 0), 42);
  });
  it('returns the fallback when fn throws', () => {
    assert.equal(
      withFallback(() => {
        throw new Error('boom');
      }, 'safe'),
      'safe',
    );
  });
});
