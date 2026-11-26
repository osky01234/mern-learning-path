import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  wait,
  delayedValue,
  checkAge,
  processNumber,
  recover,
  getAllValues,
  firstToFinish,
  withTimeout,
} from './promises.js';

const isPromise = (value) => value instanceof Promise;

describe('wait(ms)', () => {
  it('returns a promise', () => {
    assert.ok(isPromise(wait(1)), 'wait should return a Promise');
  });
  it('waits roughly the right amount of time', async () => {
    const start = Date.now();
    await wait(50);
    const elapsed = Date.now() - start;
    assert.ok(elapsed >= 45, `waited only ${elapsed}ms`);
  });
});

describe('delayedValue(value, ms)', () => {
  it('resolves with the value', async () => {
    assert.ok(isPromise(delayedValue('hi', 1)), 'delayedValue should return a Promise');
    assert.equal(await delayedValue('hi', 10), 'hi');
    assert.deepEqual(await delayedValue([1, 2], 10), [1, 2]);
  });
});

describe('checkAge(age)', () => {
  it('resolves for adults', async () => {
    assert.equal(await checkAge(18), 'Access granted');
  });
  it('rejects for minors', async () => {
    await assert.rejects(checkAge(12), { message: 'Too young' });
  });
});

describe('processNumber(n)', () => {
  it('doubles, adds 10, and formats', async () => {
    assert.equal(await processNumber(3), 'Result: 16');
    assert.equal(await processNumber(0), 'Result: 10');
  });
});

describe('recover(promise)', () => {
  it('passes successful values through', async () => {
    assert.equal(await recover(Promise.resolve('fine')), 'fine');
  });
  it('turns failures into "Recovered"', async () => {
    assert.equal(await recover(Promise.reject(new Error('boom'))), 'Recovered');
  });
});

describe('getAllValues(promises)', () => {
  it('resolves with all values in order', async () => {
    const result = await getAllValues([delayedValue('a', 30), delayedValue('b', 10)]);
    assert.deepEqual(result, ['a', 'b']);
  });
  it('rejects if any promise rejects', async () => {
    await assert.rejects(getAllValues([delayedValue('a', 10), checkAge(1)]), {
      message: 'Too young',
    });
  });
});

describe('firstToFinish(promises)', () => {
  it('resolves with the fastest', async () => {
    assert.equal(await firstToFinish([delayedValue('slow', 50), delayedValue('fast', 5)]), 'fast');
  });
});

describe('withTimeout(promise, ms)', () => {
  it('resolves if the promise is fast enough', async () => {
    assert.equal(await withTimeout(delayedValue('ok', 10), 100), 'ok');
  });
  it('rejects with "Timed out" if the promise is too slow', async () => {
    await assert.rejects(withTimeout(delayedValue('late', 200), 20), { message: 'Timed out' });
  });
});
