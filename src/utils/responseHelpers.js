/**
 * Response Helper Utilities
 * Standardized API response formatting
 */

/**
 * Success response formatter
 * @param {Object} data - Response data
 * @param {Object} meta - Optional metadata (pagination, etc.)
 * @returns {Object} Formatted success response
 */
const successResponse = (data, meta = null) => {
  const response = {
    success: true,
    data,
  };

  if (meta) {
    response.meta = meta;
  }

  return response;
};

/**
 * Paginated response formatter
 * @param {Array} data - Array of items
 * @param {Object} pagination - Pagination info
 * @returns {Object} Formatted paginated response
 */
const paginatedResponse = (data, pagination) => {
  return {
    success: true,
    data,
    meta: {
      pagination: {
        page: pagination.page,
        pageSize: pagination.pageSize,
        totalItems: pagination.totalItems,
        totalPages: Math.ceil(pagination.totalItems / pagination.pageSize),
        hasNextPage: pagination.page < Math.ceil(pagination.totalItems / pagination.pageSize),
        hasPreviousPage: pagination.page > 1,
      },
    },
  };
};

/**
 * Created response (201)
 * @param {Object} res - Express response object
 * @param {Object} data - Created resource data
 * @returns {Object} Express response
 */
const createdResponse = (res, data) => {
  return res.status(201).json(successResponse(data));
};

/**
 * No content response (204)
 * @param {Object} res - Express response object
 * @returns {Object} Express response
 */
const noContentResponse = (res) => {
  return res.status(204).send();
};

/**
 * Parse pagination parameters from query string
 * @param {Object} query - Express query object
 * @param {Object} config - Pagination config
 * @returns {Object} Parsed pagination parameters
 */
const parsePaginationParams = (query, config) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const pageSize = Math.min(
    config.maxPageSize,
    Math.max(1, parseInt(query.pageSize, 10) || config.defaultPageSize)
  );
  const skip = (page - 1) * pageSize;

  return { page, pageSize, skip };
};

/**
 * Parse sort parameters from query string
 * @param {string} sortQuery - Sort query string (e.g., "name:asc,createdAt:desc")
 * @param {Array} allowedFields - Array of allowed sort fields
 * @returns {Array} Prisma orderBy array
 */
const parseSortParams = (sortQuery, allowedFields) => {
  if (!sortQuery) {
    return [{ createdAt: 'desc' }]; // Default sort
  }

  const sortParts = sortQuery.split(',');
  const orderBy = [];

  for (const part of sortParts) {
    const [field, direction] = part.split(':');
    if (allowedFields.includes(field)) {
      orderBy.push({ [field]: direction === 'asc' ? 'asc' : 'desc' });
    }
  }

  return orderBy.length > 0 ? orderBy : [{ createdAt: 'desc' }];
};

module.exports = {
  successResponse,
  paginatedResponse,
  createdResponse,
  noContentResponse,
  parsePaginationParams,
  parseSortParams,
};
