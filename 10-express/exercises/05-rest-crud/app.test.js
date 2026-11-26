import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from '../test-helper.js';
import { createApp } from './app.js';

let request;
let close;
beforeEach(async () => ({ request, close } = await startServer(createApp())));
afterEach(() => close());

const create = (title) => request('/api/todos', { method: 'POST', body: { title } });

describe('POST /api/todos', () => {
  it('creates a todo with 201', async () => {
    const res = await create('Learn Express');
    assert.equal(res.status, 201);
    assert.deepEqual(res.body, { id: 1, title: 'Learn Express', completed: false });
  });
  it('increments ids and trims titles', async () => {
    await create('One');
    const res = await create('  Two  ');
    assert.deepEqual(res.body, { id: 2, title: 'Two', completed: false });
  });
  it('requires a title', async () => {
    for (const body of [{}, { title: '' }, { title: '   ' }, { title: 5 }]) {
      const res = await request('/api/todos', { method: 'POST', body });
      assert.equal(res.status, 400, `should reject ${JSON.stringify(body)}`);
      assert.deepEqual(res.body, { error: 'Title is required' });
    }
  });
});

describe('GET /api/todos', () => {
  it('starts empty', async () => {
    const res = await request('/api/todos');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, []);
  });
  it('lists todos', async () => {
    await create('A');
    await create('B');
    const res = await request('/api/todos');
    assert.deepEqual(
      res.body.map((t) => t.title),
      ['A', 'B'],
    );
  });
  it('filters by completed', async () => {
    await create('A');
    await create('B');
    await request('/api/todos/2', { method: 'PATCH', body: { completed: true } });
    const done = await request('/api/todos?completed=true');
    const notDone = await request('/api/todos?completed=false');
    assert.deepEqual(
      done.body.map((t) => t.title),
      ['B'],
    );
    assert.deepEqual(
      notDone.body.map((t) => t.title),
      ['A'],
    );
  });
});

describe('GET /api/todos/:id', () => {
  it('returns one todo', async () => {
    await create('A');
    const res = await request('/api/todos/1');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { id: 1, title: 'A', completed: false });
  });
  it('returns 404 when missing', async () => {
    const res = await request('/api/todos/42');
    assert.equal(res.status, 404);
    assert.deepEqual(res.body, { error: 'Todo not found' });
  });
});

describe('PATCH /api/todos/:id', () => {
  it('updates completed', async () => {
    await create('A');
    const res = await request('/api/todos/1', { method: 'PATCH', body: { completed: true } });
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { id: 1, title: 'A', completed: true });
  });
  it('updates the title (trimmed)', async () => {
    await create('A');
    const res = await request('/api/todos/1', { method: 'PATCH', body: { title: ' New ' } });
    assert.deepEqual(res.body, { id: 1, title: 'New', completed: false });
  });
  it('saves the change', async () => {
    await create('A');
    await request('/api/todos/1', { method: 'PATCH', body: { completed: true } });
    const res = await request('/api/todos/1');
    assert.equal(res.body.completed, true);
  });
  it('rejects an empty title', async () => {
    await create('A');
    const res = await request('/api/todos/1', { method: 'PATCH', body: { title: '' } });
    assert.equal(res.status, 400);
    assert.deepEqual(res.body, { error: 'Title must be a non-empty string' });
  });
  it('rejects a non-boolean completed', async () => {
    await create('A');
    const res = await request('/api/todos/1', { method: 'PATCH', body: { completed: 'yes' } });
    assert.equal(res.status, 400);
    assert.deepEqual(res.body, { error: 'Completed must be true or false' });
  });
  it('does not let you change the id', async () => {
    await create('A');
    const res = await request('/api/todos/1', { method: 'PATCH', body: { id: 99, completed: true } });
    assert.equal(res.body.id, 1);
  });
  it('returns 404 when missing', async () => {
    const res = await request('/api/todos/42', { method: 'PATCH', body: { completed: true } });
    assert.equal(res.status, 404);
  });
});

describe('DELETE /api/todos/:id', () => {
  it('deletes with 204 and no body', async () => {
    await create('A');
    const res = await request('/api/todos/1', { method: 'DELETE' });
    assert.equal(res.status, 204);
    assert.equal(res.text, '');
    const after = await request('/api/todos/1');
    assert.equal(after.status, 404);
  });
  it('returns 404 when missing', async () => {
    const res = await request('/api/todos/42', { method: 'DELETE' });
    assert.equal(res.status, 404);
  });
  it('never reuses ids after a delete', async () => {
    await create('A');
    await create('B');
    await request('/api/todos/2', { method: 'DELETE' });
    const res = await create('C');
    assert.equal(res.body.id, 3);
  });
});
