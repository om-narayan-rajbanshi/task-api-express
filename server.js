const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./openapi.json");
const Database = require("better-sqlite3");

const db = new Database("tasks.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    done BOOLEAN NOT NULL DEFAULT 0
  )
`);

console.log("Database and tasks table are ready.");

const taskCount = db.prepare("SELECT COUNT(*) AS count FROM tasks").get();

if (taskCount.count === 0) {
  const insertTask = db.prepare(
    "INSERT INTO tasks (title, done) VALUES (?, ?)"
  );

  insertTask.run("Learn SQLite", 0);
  insertTask.run("Create a CRUD API", 0);
  insertTask.run("Test data persistence", 0);

  console.log("Added example tasks.");
}

const app = express();
app.use(express.json());

// Stage 5: Swagger UI at /docs
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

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
  const allTasks = db
    .prepare("SELECT id, title, done FROM tasks")
    .all()
    .map((task) => ({
      ...task,
      done: Boolean(task.done),
    }));

  res.status(200).json(allTasks);
});

app.get("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);

  const task = db
    .prepare("SELECT id, title, done FROM tasks WHERE id = ?")
    .get(id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.status(200).json({
    ...task,
    done: Boolean(task.done),
  });
});

// Stage 3
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      error: "Field 'title' is required and cannot be empty",
    });
  }

  const result = db
    .prepare("INSERT INTO tasks (title, done) VALUES (?, ?)")
    .run(title.trim(), 0);

  const newTask = db
    .prepare("SELECT id, title, done FROM tasks WHERE id = ?")
    .get(result.lastInsertRowid);

  res.status(201).json({
    ...newTask,
    done: Boolean(newTask.done),
  });
});

// Stage 4
app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);

  const existingTask = db
    .prepare("SELECT id, title, done FROM tasks WHERE id = ?")
    .get(id);

  if (!existingTask) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { title, done } = req.body;

  if (title === undefined && done === undefined) {
    return res.status(400).json({
      error: "At least one field ('title' or 'done') is required",
    });
  }

  let updatedTitle = existingTask.title;
  let updatedDone = existingTask.done;

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        error: "Title must be a non-empty string",
      });
    }
    updatedTitle = title.trim();
  }

  if (done !== undefined) {
    if (typeof done !== "boolean") {
      return res.status(400).json({
        error: "Done must be a boolean",
      });
    }
    updatedDone = done ? 1 : 0;
  }

  db.prepare(
    "UPDATE tasks SET title = ?, done = ? WHERE id = ?"
  ).run(updatedTitle, updatedDone, id);

  res.status(200).json({
    id,
    title: updatedTitle,
    done: Boolean(updatedDone),
  });
});

app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);

  const result = db
    .prepare("DELETE FROM tasks WHERE id = ?")
    .run(id);

  if (result.changes === 0) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.status(204).send();
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});