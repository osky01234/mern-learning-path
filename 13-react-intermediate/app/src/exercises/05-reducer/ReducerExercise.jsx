// This page uses your reducer. You don't need to change it (but read it: it's a great useReducer example).
import { useReducer, useState } from 'react';
import { todoReducer, initialState, selectVisibleTodos, selectRemainingCount } from './todoReducer.js';

function TodoItem({ todo, dispatch }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  if (editing) {
    return (
      <li>
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault();
            dispatch({ type: 'edited', id: todo.id, text: draft });
            setEditing(false);
          }}
        >
          <input type="text" value={draft} onChange={(e) => setDraft(e.target.value)} autoFocus />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditing(false)}>
            Cancel
          </button>
        </form>
      </li>
    );
  }

  return (
    <li className="row">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => dispatch({ type: 'toggled', id: todo.id })}
        aria-label={`Mark "${todo.text}" as done`}
      />
      <span className={todo.done ? 'done' : ''} onDoubleClick={() => setEditing(true)}>
        {todo.text}
      </span>
      <button onClick={() => setEditing(true)}>Edit</button>
      <button onClick={() => dispatch({ type: 'deleted', id: todo.id })}>Delete</button>
    </li>
  );
}

export default function ReducerExercise() {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [text, setText] = useState('');

  const visible = selectVisibleTodos(state);
  const remaining = selectRemainingCount(state);

  function handleSubmit(event) {
    event.preventDefault();
    // The id is created HERE (not in the reducer) so the reducer stays pure
    dispatch({ type: 'added', id: crypto.randomUUID(), text });
    setText('');
  }

  return (
    <div>
      <h2>05 · useReducer</h2>
      <div className="card">
        <form className="row" onSubmit={handleSubmit}>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="What needs doing?" />
          <button type="submit">Add</button>
        </form>

        <ul style={{ listStyle: 'none', padding: 0 }}>
          {visible.map((todo) => (
            <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
          ))}
        </ul>

        <div className="row">
          <span className="muted">{remaining} left</span>
          {['all', 'active', 'completed'].map((filter) => (
            <button
              key={filter}
              onClick={() => dispatch({ type: 'filterChanged', filter })}
              style={{ fontWeight: state.filter === filter ? 700 : 400 }}
            >
              {filter}
            </button>
          ))}
          <button onClick={() => dispatch({ type: 'clearedCompleted' })}>Clear completed</button>
        </div>
      </div>
    </div>
  );
}
