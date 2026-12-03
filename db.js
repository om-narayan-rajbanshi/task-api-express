const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function initDb() {
  if (!process.env.DATABASE_URL) {
    console.warn("DATABASE_URL not set; skipping Postgres init for auth routes.");
    return;
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS tasks (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      done BOOLEAN NOT NULL DEFAULT FALSE
    )
  `);
  console.log("Database and tasks table are ready.");

  const { rows } = await pool.query("SELECT COUNT(*)::int AS count FROM tasks");

  if (rows[0].count === 0) {
    await pool.query(
      `INSERT INTO tasks (title, done) VALUES
        ($1, $2),
        ($3, $4),
        ($5, $6)`,
      [
        "Learn Postgres", false,
        "Create a CRUD API", false,
        "Test data persistence", false,
      ]
    );
    console.log("Added example tasks.");
  }
}

async function getAllTasks() {
  const { rows } = await pool.query("SELECT id, title, done FROM tasks ORDER BY id ASC");
  return rows;
}

async function getTaskById(id) {
  const { rows } = await pool.query("SELECT id, title, done FROM tasks WHERE id = $1", [id]);
  return rows[0] || null;
}

async function createTask(title) {
  const { rows } = await pool.query(
    "INSERT INTO tasks (title, done) VALUES ($1, $2) RETURNING id, title, done",
    [title, false]
  );
  return rows[0];
}

async function updateTask(id, title, done) {
  const { rows } = await pool.query(
    "UPDATE tasks SET title = $1, done = $2 WHERE id = $3 RETURNING id, title, done",
    [title, done, id]
  );
  return rows[0] || null;
}

async function deleteTask(id) {
  const result = await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
  return result.rowCount > 0;
}

module.exports = {
  initDb,
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};