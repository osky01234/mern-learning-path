import { describe, it, before, after, mock } from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from '../test-helper.js';
import app from './app.js';

let request;
let close;
before(async () => {
  mock.method(console, 'log', () => {}); // keep the test output clean from your logger
  ({ request, close } = await startServer(app));
});
after(() => {
  mock.restoreAll();
  return close();
});

// These tests run in order, and the request counter keeps counting across them.

describe('addRequestId middleware', () => {
  it('numbers the first request 1 and sets the X-Request-Id header', async () => {
    const res = await request('/public');
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('x-request-id'), '1');
    assert.deepEqual(res.body, { message: 'Anyone can see this', requestId: 1 });
  });
  it('numbers the next request 2', async () => {
    const res = await request('/public');
    assert.equal(res.headers.get('x-request-id'), '2');
    assert.equal(res.body?.requestId, 2);
  });
});

describe('logger middleware', () => {
  it('logs each request with console.log', async () => {
    const calls = console.log.mock.calls.length;
    await request('/public');
    assert.ok(console.log.mock.calls.length > calls, 'logger should call console.log');
  });
});

describe('requireApiKey middleware', () => {
  it('blocks requests with no API key', async () => {
    const res = await request('/admin/stats');
    assert.equal(res.status, 401);
    assert.deepEqual(res.body, { error: 'Invalid API key' });
  });
  it('blocks requests with the wrong API key', async () => {
    const res = await request('/admin/stats', { headers: { 'x-api-key': 'guess' } });
    assert.equal(res.status, 401);
  });
  it('allows requests with the right API key', async () => {
    const res = await request('/admin/stats', { headers: { 'x-api-key': 'secret123' } });
    assert.equal(res.status, 200);
    // 3 public requests + 2 blocked admin requests + this one = 6
    assert.deepEqual(res.body, { totalRequests: 6 });
  });
  it('does not protect public routes', async () => {
    const res = await request('/public');
    assert.equal(res.status, 200);
  });
});
