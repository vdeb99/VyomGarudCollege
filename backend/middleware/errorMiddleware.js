// middleware/errorMiddleware.js

// ── 404 Handler ───────────────────────────────────────────────────────────────
const notFound = (req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    res.status(404);
    next(error);
  };
  
  // ── Global Error Handler ──────────────────────────────────────────────────────
  const errorHandler = (err, req, res, next) => {
    // Default to 500 if status is still 200 (means error was thrown without setting status)
    let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    let message = err.message;
  
    // Mongoose bad ObjectId (CastError)
    if (err.name === "CastError" && err.kind === "ObjectId") {
      statusCode = 404;
      message = "Resource not found (invalid ID format)";
    }
  
    // Mongoose duplicate key error
    if (err.code === 11000) {
      statusCode = 400;
      const field = Object.keys(err.keyValue)[0];
      message = `Duplicate value for field: ${field}. Please use a different value.`;
    }
  
    // Mongoose validation error
    if (err.name === "ValidationError") {
      statusCode = 400;
      message = Object.values(err.errors)
        .map((e) => e.message)
        .join(", ");
    }
  
    // JWT errors
    if (err.name === "JsonWebTokenError") {
      statusCode = 401;
      message = "Invalid token";
    }
  
    if (err.name === "TokenExpiredError") {
      statusCode = 401;
      message = "Token has expired, please login again";
    }
  
    res.status(statusCode).json({
      success: false,
      message,
      // show stack trace only in development
      stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    });
  };
  
  module.exports = { notFound, errorHandler };