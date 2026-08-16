# W2 · A1 — Task CRUD API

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
