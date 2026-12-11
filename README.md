# Collaborative To-Do List REST API

## 1. Project Overview

The Collaborative To-Do List REST API is a backend application developed using Node.js, Express.js, and MongoDB. It allows users to create, view, update, and delete tasks.

This project was developed as part of the Web Design and Development assignment to understand REST API development, database integration, and server-side validation.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- REST Client Extension for VS Code
- JavaScript

## 3. Main Features

- Create a new task.
- Retrieve all tasks.
- Retrieve a single task by ID.
- Filter tasks by completion status.
- Update task information.
- Delete tasks.
- Validate user input.
- Handle errors with appropriate HTTP status codes.
- Store task data in MongoDB Atlas.

## 4. Project Structure

```text
collaborative-todo-api/
├── config/
│   └── db.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Task.js
├── routes/
│   └── taskRoutes.js
├── screenshots/
├── .env
├── .gitignore
├── package.json
├── requests.http
├── README.md
└── server.js
```

## 5. Installation and Setup

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Install the required packages:

```bash
npm install
```

4. Create a `.env` file in the project root and add your MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

5. Start the development server:

```bash
npm run dev
```

6. Open the API at:

```text
http://localhost:5000
```

## 6. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task |
| GET | /api/tasks/:id | Get one task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

### Filter Tasks

```text
GET /api/tasks?completed=true
GET /api/tasks?completed=false
```

## 7. API Testing

The API was tested using the REST Client extension in Visual Studio Code and the `requests.http` file.

Testing included:

- Successful task creation, retrieval, updating, and deletion.
- Missing and invalid task information.
- Invalid task IDs.
- Tasks that do not exist.
- Invalid completion values.
- Malformed JSON.
- Error handling.

Screenshots of the testing results are available in the `screenshots` folder.

## 8. Security and Error Handling

The application validates task information before processing requests. It also handles invalid IDs, malformed JSON, database validation errors, and unexpected server errors.

The MongoDB connection string is stored in the `.env` file and should not be uploaded to GitHub.

## 9. Conclusion

This project helped me understand how to build a REST API and connect it with MongoDB. I also gained practical experience with CRUD operations, input validation, HTTP status codes, and error handling.
