// A pure function: (state, action) → new state. See README.md for every action.

export const initialState = {
  todos: [],
  filter: 'all',
};

export function todoReducer(state, action) {
  switch (action.type) {
    // TODO: case 'added':
    // TODO: case 'toggled':
    // TODO: case 'edited':
    // TODO: case 'deleted':
    // TODO: case 'clearedCompleted':
    // TODO: case 'filterChanged':
    default:
      // TODO: throw an Error for unknown actions instead
      return state;
  }
}

export function selectVisibleTodos(state) {
  // TODO: return the todos that match state.filter
  return state.todos;
}

export function selectRemainingCount(state) {
  // TODO: count the todos that are not done
  return 0;
}
