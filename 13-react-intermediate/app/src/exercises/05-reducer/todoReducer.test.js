// Run from the repo root:  npm run check -- 13-react-intermediate/app/src/exercises/05-reducer
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { todoReducer, initialState, selectVisibleTodos, selectRemainingCount } from './todoReducer.js';

// Freezing makes any accidental mutation throw an error (in strict mode, which modules use).
function deepFreeze(object) {
  Object.values(object).forEach((value) => {
    if (value && typeof value === 'object') deepFreeze(value);
  });
  return Object.freeze(object);
}

const sampleState = () =>
  deepFreeze({
    todos: [
      { id: 'a', text: 'Learn React', done: true },
      { id: 'b', text: 'Learn reducers', done: false },
      { id: 'c', text: 'Build the capstone', done: false },
    ],
    filter: 'all',
  });

describe('initialState', () => {
  it('has no todos and shows all', () => {
    assert.deepEqual(initialState, { todos: [], filter: 'all' });
  });
});

describe('added', () => {
  it('adds a todo to the end', () => {
    const state = todoReducer(sampleState(), { type: 'added', id: 'd', text: 'Celebrate' });
    assert.deepEqual(state.todos.at(-1), { id: 'd', text: 'Celebrate', done: false });
    assert.equal(state.todos.length, 4);
  });
  it('trims the text', () => {
    const state = todoReducer(deepFreeze({ ...initialState }), { type: 'added', id: 'x', text: '  Hi  ' });
    assert.equal(state.todos[0].text, 'Hi');
  });
  it('ignores blank text', () => {
    const before = sampleState();
    const after = todoReducer(before, { type: 'added', id: 'x', text: '   ' });
    assert.deepEqual(after, before);
  });
  it('does not mutate the old state (it would throw on frozen objects)', () => {
    assert.doesNotThrow(() => todoReducer(sampleState(), { type: 'added', id: 'd', text: 'New' }));
  });
});

describe('toggled', () => {
  it('flips done for the matching todo only', () => {
    const state = todoReducer(sampleState(), { type: 'toggled', id: 'b' });
    assert.deepEqual(
      state.todos.map((t) => t.done),
      [true, true, false],
    );
  });
  it('returns new objects instead of mutating', () => {
    const before = sampleState();
    const after = todoReducer(before, { type: 'toggled', id: 'a' });
    assert.equal(before.todos[0].done, true);
    assert.equal(after.todos[0].done, false);
  });
});

describe('edited', () => {
  it('changes the text (trimmed)', () => {
    const state = todoReducer(sampleState(), { type: 'edited', id: 'c', text: ' Ship it! ' });
    assert.equal(state.todos[2].text, 'Ship it!');
    assert.equal(state.todos[2].done, false);
  });
  it('ignores blank text', () => {
    const state = todoReducer(sampleState(), { type: 'edited', id: 'c', text: '' });
    assert.equal(state.todos[2].text, 'Build the capstone');
  });
});

describe('deleted', () => {
  it('removes the todo', () => {
    const state = todoReducer(sampleState(), { type: 'deleted', id: 'b' });
    assert.deepEqual(
      state.todos.map((t) => t.id),
      ['a', 'c'],
    );
  });
});

describe('clearedCompleted', () => {
  it('removes every done todo', () => {
    const state = todoReducer(sampleState(), { type: 'clearedCompleted' });
    assert.deepEqual(
      state.todos.map((t) => t.id),
      ['b', 'c'],
    );
  });
});

describe('filterChanged', () => {
  it('sets the filter and keeps the todos', () => {
    const state = todoReducer(sampleState(), { type: 'filterChanged', filter: 'completed' });
    assert.equal(state.filter, 'completed');
    assert.equal(state.todos.length, 3);
  });
});

describe('unknown actions', () => {
  it('throw an error', () => {
    assert.throws(() => todoReducer(sampleState(), { type: 'exploded' }), {
      message: 'Unknown action: exploded',
    });
  });
});

describe('selectVisibleTodos(state)', () => {
  it('returns everything for "all"', () => {
    assert.equal(selectVisibleTodos(sampleState()).length, 3);
  });
  it('returns not-done todos for "active"', () => {
    const state = { ...sampleState(), filter: 'active' };
    assert.deepEqual(
      selectVisibleTodos(state).map((t) => t.id),
      ['b', 'c'],
    );
  });
  it('returns done todos for "completed"', () => {
    const state = { ...sampleState(), filter: 'completed' };
    assert.deepEqual(
      selectVisibleTodos(state).map((t) => t.id),
      ['a'],
    );
  });
});

describe('selectRemainingCount(state)', () => {
  it('counts todos that are not done', () => {
    assert.equal(selectRemainingCount(sampleState()), 2);
    assert.equal(selectRemainingCount(initialState), 0);
  });
});
