/**
 * Error Handling Middleware
 * Global error handling for the API
 */

const { formatErrorResponse, ApiError } = require('../utils/errors');
const logger = require('../utils/logger');

/**
 * 404 Not Found handler
 * Catches requests to undefined routes
 */
const notFoundHandler = (req, res, next) => {
  const error = {
    success: false,
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: `Route ${req.method} ${req.originalUrl} not found`,
    },
  };
  res.status(404).json(error);
};

/**
 * Global error handler
 * Processes all errors and returns appropriate responses
 */
const errorHandler = (err, req, res, next) => {
  // Log the error
  if (err instanceof ApiError && err.isOperational) {
    logger.warn(`Operational error: ${err.message}`, {
      code: err.code,
      statusCode: err.statusCode,
      path: req.path,
      method: req.method,
    });
  } else {
    logger.error('Unhandled error:', {
      error: err.message,
      stack: err.stack,
      path: req.path,
      method: req.method,
      body: req.body,
    });
  }

  // Format and send error response
  const errorResponse = formatErrorResponse(err);
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json(errorResponse);
};

/**
 * Async handler wrapper
 * Wraps async route handlers to automatically catch errors
 * @param {Function} fn - Async function to wrap
 * @returns {Function} Express middleware function
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = {
  notFoundHandler,
  errorHandler,
  asyncHandler,
};
