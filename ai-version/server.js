const express = require('express');
const swaggerUi = require('swagger-ui-express');

const app = express();
app.use(express.json());

let tasks = [
  { id: 1, title: 'Learn Node.js', done: true },
  { id: 2, title: 'Build a CRUD API', done: false },
  { id: 3, title: 'Test endpoints', done: false }
];
let currentId = 4;

const swaggerDoc = {
  openapi: '3.0.0',
  info: { title: 'Task API', version: '1.0.0' },
  paths: {
    '/tasks': {
      get: { summary: 'Get all tasks', responses: { 200: { description: 'Success' } } },
      post: { summary: 'Create task', responses: { 201: { description: 'Created' } } }
    }
  }
};
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

app.get('/', (req, res) => res.json({ name: 'Task API', version: '1.0', endpoints: ['/tasks'] }));
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/tasks', (req, res) => res.json(tasks));

app.get('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

app.post('/tasks', (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const newTask = { id: currentId++, title: title.trim(), done: false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  
  const { title, done } = req.body;
  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = done;
  res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Task not found' });
  tasks.splice(index, 1);
  res.status(204).send();
});

app.listen(3001, () => console.log('AI server running on port 3001'));