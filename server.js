const express = require("express");
const app = express();
app.use(express.json());

// In-memory list
let tasks = [
  { id: 1, title: "Buy groceries", done: false },
  { id: 2, title: "Read chapter 2", done: true },
  { id: 3, title: "Walk the dog", done: false }
];
let nextId = 4;

// Stage 1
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

// Stage 2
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

// Stage 3: Create a task with validation
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  // Validation: Check if title is missing, not a string, or blank
  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Field 'title' is required and cannot be empty" });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    done: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});