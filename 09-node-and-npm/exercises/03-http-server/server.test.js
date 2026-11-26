import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from './server.js';

let server;
let baseUrl;

before(async () => {
  server = createServer();
  server.listen(0, '127.0.0.1'); // port 0 = "pick any free port"
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server.closeAllConnections();
  server.close();
});

// fetch with a 1-second limit, so a route that never responds fails fast with a clear message
async function request(path, options = {}) {
  try {
    return await fetch(`${baseUrl}${path}`, { ...options, signal: AbortSignal.timeout(1000) });
  } catch (error) {
    if (error.name === 'TimeoutError') {
      throw new Error(
        `The server never responded to ${options.method ?? 'GET'} ${path}. ` +
          'Every request must end with res.end(...) or sendJSON(...).',
      );
    }
    throw error;
  }
}

describe('GET /', () => {
  it('responds with plain text', async () => {
    const res = await request(`/`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') ?? '', /text\/plain/);
    assert.equal(await res.text(), 'Welcome to my server!');
  });
});

describe('GET /api/time', () => {
  it('responds with the current time as JSON', async () => {
    const res = await request(`/api/time`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') ?? '', /application\/json/);
    const body = await res.json();
    assert.equal(typeof body.time, 'string');
    const time = new Date(body.time).getTime();
    assert.ok(Math.abs(Date.now() - time) < 5000, 'time should be roughly now');
  });
});

describe('GET /api/greet', () => {
  it('greets by name from the query string', async () => {
    const res = await request(`/api/greet?name=Sam`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { message: 'Hello, Sam!' });
  });
  it('greets a stranger when there is no name', async () => {
    const res = await request(`/api/greet`);
    assert.deepEqual(await res.json(), { message: 'Hello, stranger!' });
  });
});

describe('POST /api/echo', () => {
  it('echoes the JSON body back with 201', async () => {
    const res = await request(`/api/echo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hello: 'world', n: 42 }),
    });
    assert.equal(res.status, 201);
    assert.deepEqual(await res.json(), { hello: 'world', n: 42 });
  });
});

describe('unknown routes', () => {
  it('respond with 404 JSON', async () => {
    const res = await request(`/nope`);
    assert.equal(res.status, 404);
    assert.deepEqual(await res.json(), { error: 'Not found' });
  });
  it('GET /api/echo is also a 404 (wrong method)', async () => {
    const res = await request(`/api/echo`);
    assert.equal(res.status, 404);
  });
});
