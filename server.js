const express = require("express");
const app = express();
app.use(express.json());

// In-memory list seeded with 3 tasks
let tasks = [
  { id: 1, title: "Buy groceries", done: false },
  { id: 2, title: "Read chapter 2", done: true },
  { id: 3, title: "Walk the dog", done: false }
];
let nextId = 4;

// Stage 1 endpoints
app.get("/", (req, res) => {
  res.status(200).json({
    name: "Task API",
    version: "1.0",
    endpoints: ["/tasks"]
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Stage 2 endpoints: Read all & Read single
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.get("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: `Task ${id} not found` });
  }

  res.status(200).json(task);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});