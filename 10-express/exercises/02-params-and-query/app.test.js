import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from '../test-helper.js';
import app from './app.js';

let request;
let close;
before(async () => ({ request, close } = await startServer(app)));
after(() => close());

describe('GET /greet/:name', () => {
  it('greets the name from the URL', async () => {
    const res = await request('/greet/Sam');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { message: 'Hello, Sam!' });
  });
  it('works with any name', async () => {
    const res = await request('/greet/Maria');
    assert.deepEqual(res.body, { message: 'Hello, Maria!' });
  });
});

describe('GET /add', () => {
  it('adds a and b', async () => {
    const res = await request('/add?a=2&b=3');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { result: 5 });
  });
  it('handles decimals and negatives', async () => {
    const res = await request('/add?a=-1.5&b=4');
    assert.deepEqual(res.body, { result: 2.5 });
  });
  it('rejects non-numbers with 400', async () => {
    const res = await request('/add?a=two&b=3');
    assert.equal(res.status, 400);
    assert.deepEqual(res.body, { error: 'a and b must be numbers' });
  });
  it('rejects missing values with 400', async () => {
    const res = await request('/add?a=2');
    assert.equal(res.status, 400);
  });
});

describe('GET /users', () => {
  it('returns all users', async () => {
    const res = await request('/users');
    assert.equal(res.status, 200);
    assert.equal(res.body?.length, 4);
  });
  it('filters by city, ignoring case', async () => {
    const res = await request('/users?city=chicago');
    assert.deepEqual(
      res.body?.map((u) => u.name),
      ['Ana', 'Chloe'],
    );
  });
  it('returns an empty array when nobody matches', async () => {
    const res = await request('/users?city=Paris');
    assert.deepEqual(res.body, []);
  });
});

describe('GET /users/:id', () => {
  it('returns the matching user', async () => {
    const res = await request('/users/2');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { id: 2, name: 'Ben', city: 'Austin' });
  });
  it('returns 404 for unknown ids', async () => {
    const res = await request('/users/99');
    assert.equal(res.status, 404);
    assert.deepEqual(res.body, { error: 'User not found' });
  });
});
