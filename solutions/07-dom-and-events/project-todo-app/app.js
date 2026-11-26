// =============== STATE ===============
let todos = JSON.parse(localStorage.getItem('todos')) ?? [];
let filter = localStorage.getItem('filter') ?? 'all';

// =============== ELEMENTS ===============
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const emptyState = document.querySelector('#empty-state');
const count = document.querySelector('#todo-count');
const filterButtons = document.querySelectorAll('.filter');
const clearCompletedButton = document.querySelector('#clear-completed');

// =============== HELPERS ===============
function save() {
  localStorage.setItem('todos', JSON.stringify(todos));
  localStorage.setItem('filter', filter);
}

function visibleTodos() {
  if (filter === 'active') return todos.filter((todo) => !todo.completed);
  if (filter === 'completed') return todos.filter((todo) => todo.completed);
  return todos;
}

function createTodoElement(todo) {
  const li = document.createElement('li');
  li.className = 'todo-item';
  li.dataset.id = todo.id;
  li.classList.toggle('completed', todo.completed);

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'toggle';
  checkbox.checked = todo.completed;

  const text = document.createElement('span');
  text.className = 'text';
  text.textContent = todo.text; // textContent, never innerHTML, for user input

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete';
  deleteButton.setAttribute('aria-label', 'Delete todo');
  deleteButton.textContent = '✕';

  li.append(checkbox, text, deleteButton);
  return li;
}

// =============== RENDER ===============
function render() {
  list.replaceChildren(...visibleTodos().map(createTodoElement));

  const remaining = todos.filter((todo) => !todo.completed).length;
  count.textContent = `${remaining} ${remaining === 1 ? 'item' : 'items'} left`;

  emptyState.classList.toggle('hidden', todos.length > 0);
  clearCompletedButton.classList.toggle('hidden', !todos.some((todo) => todo.completed));

  filterButtons.forEach((button) => {
    button.classList.toggle('selected', button.dataset.filter === filter);
  });

  save();
}

// =============== EVENTS ===============
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos = [...todos, { id: crypto.randomUUID(), text, completed: false }];
  input.value = '';
  render();
});

list.addEventListener('click', (event) => {
  const li = event.target.closest('.todo-item');
  if (!li) return;
  const id = li.dataset.id; // ids are strings from crypto.randomUUID()

  if (event.target.matches('.toggle')) {
    todos = todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo));
    render();
  } else if (event.target.matches('.delete')) {
    todos = todos.filter((todo) => todo.id !== id);
    render();
  }
});

// Bonus: double-click to edit
list.addEventListener('dblclick', (event) => {
  if (!event.target.matches('.text')) return;
  const li = event.target.closest('.todo-item');
  const id = li.dataset.id;
  const todo = todos.find((t) => t.id === id);

  const editInput = document.createElement('input');
  editInput.className = 'edit';
  editInput.value = todo.text;
  event.target.replaceWith(editInput);
  editInput.focus();

  let finished = false;
  const finish = (saveChanges) => {
    if (finished) return; // blur fires after Enter/Escape too, so only finish once
    finished = true;
    const newText = editInput.value.trim();
    if (saveChanges && newText) {
      todos = todos.map((t) => (t.id === id ? { ...t, text: newText } : t));
    }
    render();
  };

  editInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') finish(true);
    if (e.key === 'Escape') finish(false);
  });
  editInput.addEventListener('blur', () => finish(true));
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    render();
  });
});

clearCompletedButton.addEventListener('click', () => {
  todos = todos.filter((todo) => !todo.completed);
  render();
});

render();
