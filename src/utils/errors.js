/**
 * Custom Error Classes and Error Handling Utilities
 */

/**
 * Base API Error class
 */
class ApiError extends Error {
  constructor(statusCode, code, message, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }

  toJSON() {
    return {
      success: false,
      error: {
        code: this.code,
        message: this.message,
        ...(this.details && { details: this.details }),
      },
    };
  }
}

/**
 * 400 Bad Request
 */
class BadRequestError extends ApiError {
  constructor(message = 'Bad request', details = null) {
    super(400, 'BAD_REQUEST', message, details);
  }
}

/**
 * 401 Unauthorized
 */
class UnauthorizedError extends ApiError {
  constructor(message = 'Unauthorized') {
    super(401, 'UNAUTHORIZED', message);
  }
}

/**
 * 403 Forbidden
 */
class ForbiddenError extends ApiError {
  constructor(message = 'Forbidden') {
    super(403, 'FORBIDDEN', message);
  }
}

/**
 * 404 Not Found
 */
class NotFoundError extends ApiError {
  constructor(resource = 'Resource', identifier = null) {
    const message = identifier
      ? `${resource} with identifier '${identifier}' not found`
      : `${resource} not found`;
    super(404, 'NOT_FOUND', message);
  }
}

/**
 * 409 Conflict
 */
class ConflictError extends ApiError {
  constructor(message = 'Resource conflict') {
    super(409, 'CONFLICT', message);
  }
}

/**
 * 422 Unprocessable Entity (Validation Error)
 */
class ValidationError extends ApiError {
  constructor(details) {
    super(422, 'VALIDATION_ERROR', 'Validation failed', details);
  }
}

/**
 * 500 Internal Server Error
 */
class InternalError extends ApiError {
  constructor(message = 'Internal server error') {
    super(500, 'INTERNAL_ERROR', message);
    this.isOperational = false;
  }
}

/**
 * Error response formatter
 */
const formatErrorResponse = (error) => {
  if (error instanceof ApiError) {
    return error.toJSON();
  }

  // Handle Prisma errors
  if (error.code) {
    switch (error.code) {
      case 'P2002':
        return new ConflictError('A record with this value already exists').toJSON();
      case 'P2025':
        return new NotFoundError('Record').toJSON();
      case 'P2003':
        return new BadRequestError('Invalid reference to related record').toJSON();
      default:
        break;
    }
  }

  // Default error response
  return {
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message:
        process.env.NODE_ENV === 'production'
          ? 'An unexpected error occurred'
          : error.message,
    },
  };
};

module.exports = {
  ApiError,
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ConflictError,
  ValidationError,
  InternalError,
  formatErrorResponse,
};
