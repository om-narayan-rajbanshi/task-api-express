### W2 · A1 — Task CRUD API

A clean, in-memory REST API built using **Node.js** and **Express** that implements full CRUD operations for managing tasks. It includes request validation, standard HTTP status codes, Swagger UI documentation at `/docs`, and is managed entirely in-memory.

---

# 🚀 Getting Started

# Prerequisites
* Node.js(version 18+ recommended)
* Git

# Installation & Run

1. Clone the repository:

*   git clone https://github.com/TheScorpius/task-api-express.git
    cd task-api-express

# Install dependencies:
* npm install

# Start the server:
* node server.js

The server will start on http://localhost:3000.

# 📡 API Endpoints

1.  Method: GET
    Endpoint-/
    Description-API front door / metadata
    Success Code-200 OK
    Error Codes-x

2.  Method: GET
    Endpoint-/health
    Description-Server health check
    Success Code-200 OK
    Error Codes-x

3.  Method: GET
    Endpoint-/tasks
    Description-List all tasks
    Success Code-200 OK
    Error Codes-x

4.  Method: GET
    Endpoint-/tasks/:id
    Description-Retrieve a single task by ID
    Success Code-200 OK
    Error Codes-404 Not Found

5.  Method: POST
    Endpoint-/tasks
    Description-Create a new task (body: {"title": "..."})
    Success Code-201 Created
    Error Codes-400 Bad Request

6.  Method: PUT
    Endpoint-/tasks/:id
    Description-Update task title and/or done status
    Success Code-200 OK
    Error Codes-400 Bad Request, 404 Not Found

7.  Method: DELETE
    Endpoint-/tasks/:id
    Description-Update task title and/or done status
    Success Code-204 No Content
    Error Codes-404 Not Found

# 🧪 Checkpoint Verification (curl -i)

1. Root & Health Checks

*   $ curl -i http://localhost:3000/
    HTTP/1.1 200 OK
    Content-Type: application/json; charset=utf-8

    {"name":"Task API","version":"1.0","endpoints":["/tasks"]}

*   $ curl -i http://localhost:3000/health
    HTTP/1.1 200 OK
    Content-Type: application/json; charset=utf-8

    {"status":"ok"}

2. Create Task (POST /tasks)

*   $ curl -i -X POST http://localhost:3000/tasks \
    -H "Content-Type: application/json" \
    -d '{"title":"Buy milk"}'

    HTTP/1.1 201 Created
    Content-Type: application/json; charset=utf-8

    {"id":4,"title":"Buy milk","done":false}

3. Input Validation Failure (400 Bad Request)

*   $ curl -i -X POST http://localhost:3000/tasks \
    -H "Content-Type: application/json" \
    -d '{}'

    HTTP/1.1 400 Bad Request
    Content-Type: application/json; charset=utf-8

    {"error":"Field 'title' is required and cannot be empty"}

4. Read Single Task & 404 Check

*   $ curl -i http://localhost:3000/tasks/1
    HTTP/1.1 200 OK
    Content-Type: application/json; charset=utf-8

    {"id":1,"title":"Buy groceries","done":false}

*   $ curl -i http://localhost:3000/tasks/99
    HTTP/1.1 404 Not Found
    Content-Type: application/json; charset=utf-8

    {"error":"Task 99 not found"}

5. Update Task (PUT /tasks/:id)

*   $ curl -i -X PUT http://localhost:3000/tasks/1 \
    -H "Content-Type: application/json" \
    -d '{"done":true}'

    HTTP/1.1 200 OK
    Content-Type: application/json; charset=utf-8

    {"id":1,"title":"Buy groceries","done":true}

6. Delete Task (DELETE /tasks/:id)

*   $ curl -i -X DELETE http://localhost:3000/tasks/1
    HTTP/1.1 204 No Content

# 📖 Swagger UI Interactive Documentation
Interactive documentation is served at http://localhost:3000/docs.

# 💡The Morality Experiment

When tasks are created, modified, or deleted during a session, changes exist only in the Node process's heap memory (tasks array in RAM).

Once the server is stopped (Ctrl + C) and restarted, the memory is cleared and reset back to the initial 3 seed tasks. This experiment illustrates why production backends require persistent storage like relational or document databases.

---

# 🤖 AI vs Me

# Original Prompt
> "Build a minimal Task CRUD REST API in JavaScript using Express. Keep all data in an in-memory array seeded with 3 tasks: id (number), title (string), done (boolean). Implement GET /, GET /health, GET /tasks, GET /tasks/:id, POST /tasks, PUT /tasks/:id, DELETE /tasks/:id. Ensure POST returns 201, DELETE returns 204 with an empty body, missing items return 404 with JSON error, and invalid/empty titles return 400 with JSON error. Mount Swagger UI at /docs."

# Code Comparison & Observations
1. **What the AI did better:** It inline-defined the OpenAPI spec directly inside `server.js` instead of requiring an external `openapi.json` file, reducing project setup friction.
2. **What it got wrong / missed:** In `PUT /tasks/:id`, the AI silently accepted empty strings (`title: ""`) and completely empty update payloads (`{}`) without returning a `400 Bad Request`, whereas the hand-built version strictly validated both fields.
3. **What the prompt forgot to specify:** The prompt did not specify which port the AI should run on (it defaulted to `3001`), nor did it specify detailed parameter validation rules for `PUT` partial updates.

# Rematch Improvement
Updated prompt to explicitly require: *"Validate PUT request bodies so that empty payloads or blank string titles return 400 Bad Request."* The regenerated code added the missing validation checks immediately.


### W3 · A1 — Connecting your CRUD to the database

# Task API with SQLite

A REST API for creating, reading, updating, and deleting tasks. This version stores tasks in a SQLite database, so data remains available after the server restarts.

# Why SQLite?

SQLite was chosen because it is lightweight, requires no separate database server, and stores all data in a single local file. It is a good choice for a small API project.

# Database location

The database is stored in the project folder as:

```text
tasks.db
```

When the application starts, it automatically creates the database file and the `tasks` table if they do not already exist.

# Technologies used

- Node.js
- Express
- SQLite
- better-sqlite3
- Swagger UI

# How to install and run

Install the project dependencies:

```bash
npm install
```

Start the server:

```bash
node server.js
```

The API runs at:

```text
http://localhost:3000
```

Swagger API documentation is available at:

```text
http://localhost:3000/docs
```

# API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/tasks` | Return all tasks |
| GET | `/tasks/:id` | Return one task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

# Example request

Create a task with `POST /tasks`:

```json
{
  "title": "Finish internship assignment"
}
```

# Example SQL query

This query returns only completed tasks:

```sql
SELECT * FROM tasks WHERE done = 1;
```

Other SQL queries tested:

```sql
SELECT * FROM tasks;

SELECT COUNT(*) FROM tasks;

UPDATE tasks SET done = 1;

DELETE FROM tasks WHERE done = 1;
```

# Database screenshot
![sqlite-tasks](image.png)


# Task API (Express + PostgreSQL + Docker Compose)

A RESTful Task Management API built with Node.js, Express, and PostgreSQL, containerized with Docker Compose so the entire stack starts with a single command.

## Quick Start (One-Command Stack)

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Start both the API and PostgreSQL database:
   ```bash
   docker compose up --build
   ```

3. The API will be live at `http://localhost:3000` (Swagger UI documentation available at `http://localhost:3000/docs`).

## Environment Variables

Configure your local `.env` using `.env.example` as a reference (never commit `.env` to Git):

| Variable | Description | Example |
| :--- | :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection string | `postgres://postgres:dev@localhost:5432/tasks` |
| `PORT` | Port the Express server listens on | `3000` |

*(Note: When running via `docker compose up`, `compose.yaml` automatically configures `DATABASE_URL` to connect to the `db` container service.)*

## API Endpoints

| Method | Endpoint | Description | Success Status | Error Status |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/` | API metadata and available endpoints | `200 OK` | — |
| `GET` | `/health` | Service health check | `200 OK` | — |
| `GET` | `/tasks` | List all tasks | `200 OK` | — |
| `GET` | `/tasks/:id` | Get a single task by ID | `200 OK` | `404 Not Found` |
| `POST` | `/tasks` | Create a new task (`{"title": "..."}`) | `201 Created` | `400 Bad Request` |
| `PUT` | `/tasks/:id` | Update a task (`title` and/or `done`) | `200 OK` | `400 Bad Request` / `404 Not Found` |
| `DELETE` | `/tasks/:id` | Delete a task by ID | `204 No Content` | `404 Not Found` |

## Sample `curl -i` Output

```http
$ curl -i http://localhost:3000/tasks
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 152

[
  {"id":1,"title":"Learn Postgres","done":false},
  {"id":2,"title":"Create a CRUD API","done":false},
  {"id":3,"title":"Test data persistence","done":false}
]
```

## Database Verification

![PostgreSQL Tasks Table](./postgres-tasks.png)