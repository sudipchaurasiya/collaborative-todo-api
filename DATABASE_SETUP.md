# MongoDB Atlas Database Setup

## 1. Introduction

This project uses MongoDB Atlas as its cloud database. Mongoose is used to connect the Node.js application with MongoDB and manage task records.

## 2. Database Configuration

The database name used in this project is:

`collaborative_todo_db`

The MongoDB connection settings are stored in the `.env` file.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the example connection string with your own MongoDB Atlas connection string.

## 3. Database Connection Steps

1. Create an account on MongoDB Atlas.
2. Create a MongoDB cluster.
3. Create a database user with a username and password.
4. Configure Network Access to allow your development computer to connect.
5. Select Connect and choose Drivers.
6. Copy the MongoDB connection string.
7. Replace the username, password, and database name where required.
8. Add the completed connection string to the `.env` file.

## 4. Mongoose Connection

The project uses the Mongoose package to connect to MongoDB Atlas.

The database connection is configured in:

`config/db.js`

The application connects to MongoDB before starting the Express server.

## 5. Running the Application

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

When the connection is successful, the terminal displays:

```text
MongoDB Atlas Connected Successfully!
Server running on port 5000
```

## 6. Data Storage

Task information is stored in the MongoDB collection created for the Task model.

Each task includes:

- Title
- Description
- Completion status
- Due date
- Created date
- Updated date

## 7. Security Note

The `.env` file contains private database connection information. It must not be uploaded to a public GitHub repository.

The `.gitignore` file excludes `.env` from Git tracking.
