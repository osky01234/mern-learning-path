import express from 'express';

export function createApp() {
  const app = express();
  app.use(express.json());

  let todos = [];
  let nextId = 1;

  const findTodo = (id) => todos.find((todo) => todo.id === Number(id));
  const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';

  app.get('/api/todos', (req, res) => {
    const { completed } = req.query;
    if (completed === 'true') return res.json(todos.filter((t) => t.completed));
    if (completed === 'false') return res.json(todos.filter((t) => !t.completed));
    res.json(todos);
  });

  app.get('/api/todos/:id', (req, res) => {
    const todo = findTodo(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  });

  app.post('/api/todos', (req, res) => {
    const { title } = req.body ?? {};
    if (!isNonEmptyString(title)) {
      return res.status(400).json({ error: 'Title is required' });
    }
    const todo = { id: nextId++, title: title.trim(), completed: false };
    todos.push(todo);
    res.status(201).json(todo);
  });

  app.patch('/api/todos/:id', (req, res) => {
    const todo = findTodo(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });

    const { title, completed } = req.body ?? {};

    if (title !== undefined && !isNonEmptyString(title)) {
      return res.status(400).json({ error: 'Title must be a non-empty string' });
    }
    if (completed !== undefined && typeof completed !== 'boolean') {
      return res.status(400).json({ error: 'Completed must be true or false' });
    }

    if (title !== undefined) todo.title = title.trim();
    if (completed !== undefined) todo.completed = completed;
    res.json(todo);
  });

  app.delete('/api/todos/:id', (req, res) => {
    const todo = findTodo(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    todos = todos.filter((t) => t !== todo);
    res.status(204).end();
  });

  return app;
}
