
const errorHandler = (err, req, res, next) => {
  console.error("Server Error:", err.message);

  let statusCode = err.statusCode || 500;
  let message = "Internal Server Error. Something went wrong.";

  // Handle malformed JSON
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    statusCode = 400;
    message = "Invalid JSON format.";
  }

  // Handle Mongoose validation errors
  else if (err.name === "ValidationError") {
    statusCode = 400;
    message = err.message;
  }

  // Handle other client errors
  else if (statusCode !== 500) {
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorHandler;
