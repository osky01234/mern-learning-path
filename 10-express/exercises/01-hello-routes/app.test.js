import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from '../test-helper.js';
import app from './app.js';

let request;
let close;
before(async () => ({ request, close } = await startServer(app)));
after(() => close());

describe('GET /', () => {
  it('sends a greeting', async () => {
    const res = await request('/');
    assert.equal(res.status, 200);
    assert.equal(res.text, 'Hello from Express!');
  });
});

describe('GET /about', () => {
  it('sends JSON about the API', async () => {
    const res = await request('/about');
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') ?? '', /application\/json/);
    assert.deepEqual(res.body, { name: 'My First API', version: '1.0.0' });
  });
});

describe('GET /status', () => {
  it('reports ok and the uptime', async () => {
    const res = await request('/status');
    assert.equal(res.status, 200);
    assert.equal(res.body?.ok, true);
    assert.equal(typeof res.body?.uptime, 'number');
  });
});

describe('GET /teapot', () => {
  it("responds 418 I'm a teapot", async () => {
    const res = await request('/teapot');
    assert.equal(res.status, 418);
    assert.equal(res.text, "I'm a teapot");
  });
});

describe('GET /old-about', () => {
  it('redirects to /about', async () => {
    const res = await request('/old-about');
    // fetch follows redirects automatically, so we end up with /about's response
    assert.deepEqual(res.body, { name: 'My First API', version: '1.0.0' });
  });
});
