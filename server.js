
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(express.json());


// Welcome route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Collaborative To-Do List REST API is running!",
  });
});


// Task routes
app.use("/api/tasks", taskRoutes);

// Global error handler (must be last)
app.use(errorHandler);

// Start server after database connection
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
