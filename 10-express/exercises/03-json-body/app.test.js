import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from '../test-helper.js';
import app from './app.js';

let request;
let close;
before(async () => ({ request, close } = await startServer(app)));
after(() => close());

// These tests run in order and share the same users list.

describe('POST /echo', () => {
  it('sends the JSON body back', async () => {
    const res = await request('/echo', { method: 'POST', body: { hello: 'world', n: [1, 2] } });
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { hello: 'world', n: [1, 2] });
  });
});

describe('POST /users validation', () => {
  it('requires a name', async () => {
    const res = await request('/users', { method: 'POST', body: { email: 'a@b.com' } });
    assert.equal(res.status, 400);
    assert.deepEqual(res.body, { error: 'Name is required' });
  });
  it('rejects a name that is only spaces', async () => {
    const res = await request('/users', { method: 'POST', body: { name: '   ', email: 'a@b.com' } });
    assert.equal(res.status, 400);
  });
  it('rejects a name that is not a string', async () => {
    const res = await request('/users', { method: 'POST', body: { name: 42, email: 'a@b.com' } });
    assert.equal(res.status, 400);
  });
  it('requires an email with @', async () => {
    const res = await request('/users', { method: 'POST', body: { name: 'Sam', email: 'nope' } });
    assert.equal(res.status, 400);
    assert.deepEqual(res.body, { error: 'A valid email is required' });
  });
  it('handles a request with no body at all', async () => {
    const res = await request('/users', { method: 'POST' });
    assert.equal(res.status, 400);
    assert.deepEqual(res.body, { error: 'Name is required' });
  });
});

describe('POST /users success', () => {
  it('creates a user with id 1, trimmed name, lowercase email', async () => {
    const res = await request('/users', {
      method: 'POST',
      body: { name: '  Sam  ', email: 'SAM@Example.com' },
    });
    assert.equal(res.status, 201);
    assert.deepEqual(res.body, { id: 1, name: 'Sam', email: 'sam@example.com' });
  });
  it('gives the next user id 2 and ignores extra fields', async () => {
    const res = await request('/users', {
      method: 'POST',
      body: { name: 'Ana', email: 'ana@example.com', isAdmin: true },
    });
    assert.equal(res.status, 201);
    assert.deepEqual(res.body, { id: 2, name: 'Ana', email: 'ana@example.com' });
  });
});

describe('GET /users', () => {
  it('lists the users created so far (and not the invalid ones)', async () => {
    const res = await request('/users');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, [
      { id: 1, name: 'Sam', email: 'sam@example.com' },
      { id: 2, name: 'Ana', email: 'ana@example.com' },
    ]);
  });
});
