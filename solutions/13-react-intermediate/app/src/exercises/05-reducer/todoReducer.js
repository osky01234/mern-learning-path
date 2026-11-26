export const initialState = {
  todos: [],
  filter: 'all',
};

export function todoReducer(state, action) {
  switch (action.type) {
    case 'added': {
      const text = action.text.trim();
      if (!text) return state;
      return { ...state, todos: [...state.todos, { id: action.id, text, done: false }] };
    }

    case 'toggled':
      return {
        ...state,
        todos: state.todos.map((todo) => (todo.id === action.id ? { ...todo, done: !todo.done } : todo)),
      };

    case 'edited': {
      const text = action.text.trim();
      if (!text) return state;
      return {
        ...state,
        todos: state.todos.map((todo) => (todo.id === action.id ? { ...todo, text } : todo)),
      };
    }

    case 'deleted':
      return { ...state, todos: state.todos.filter((todo) => todo.id !== action.id) };

    case 'clearedCompleted':
      return { ...state, todos: state.todos.filter((todo) => !todo.done) };

    case 'filterChanged':
      return { ...state, filter: action.filter };

    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

export function selectVisibleTodos(state) {
  if (state.filter === 'active') return state.todos.filter((todo) => !todo.done);
  if (state.filter === 'completed') return state.todos.filter((todo) => todo.done);
  return state.todos;
}

export function selectRemainingCount(state) {
  return state.todos.filter((todo) => !todo.done).length;
}
