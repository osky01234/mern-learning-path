// =============== STATE ===============
// TODO: load todos from localStorage (or start with an empty array)
let todos = [];
let filter = 'all'; // 'all' | 'active' | 'completed'

// =============== ELEMENTS ===============
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const emptyState = document.querySelector('#empty-state');
const count = document.querySelector('#todo-count');
const filterButtons = document.querySelectorAll('.filter');
const clearCompletedButton = document.querySelector('#clear-completed');

// =============== RENDER ===============
function render() {
  // TODO: clear the list
  // TODO: work out which todos to show based on `filter`
  // TODO: create an <li> for each visible todo (see the comment at the bottom of index.html)
  // TODO: update the "items left" counter
  // TODO: show/hide the empty state
  // TODO: mark the selected filter button
  // TODO: save todos to localStorage
}

// =============== EVENTS ===============
// TODO: form submit → add a todo { id: crypto.randomUUID(), text, completed: false }
// TODO: list click → toggle (checkbox) or delete (✕ button), using event delegation
// TODO: filter buttons → set `filter`
// TODO: clear completed button

render();
