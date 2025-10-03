class ApiError extends Error {
  constructor(statusCode, message = "Something went wrong") {
    // Correctly call the parent constructor
    super(message);

    // Correctly set properties
    this.statusCode = statusCode;
    this.name = "ApiError";

    // Ensure the stack trace is captured (good practice)
    Error.captureStackTrace(this, this.constructor);
  }
}

const errorHandler = (err, req, res, next) => {
  // Log stack trace for server-side debugging
  console.error(err?.stack);

  // Handle custom ApiError
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      status: "Error",
      message: err.message,
    });
  }

  // Handle specific library errors (e.g., Mongoose/Joi validation)
  else if (err?.name === "validationError") {
    return res.status(400).json({
      status: "Error",
      message: "Validation Error", // Often better to use err.message or customize further here
    });
  }

  // Handle all other unknown or uncaught errors
  else {
    return res.status(500).json({
      status: "Error",
      // Avoid leaking sensitive internal error details to the client in production
      message: "An unexpected error occurred.",
    });
  }
};

module.exports = {
  ApiError,
  errorHandler,
};
