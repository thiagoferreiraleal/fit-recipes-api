/**
 * Ingredient Routes
 * API routes for ingredient endpoints
 */

const express = require('express');
const router = express.Router();

const ingredientController = require('../controllers/ingredientController');
const { asyncHandler } = require('../middlewares/errorHandler');
const { validateBody, validateQuery, validateParams } = require('../middlewares/validation');
const {
  createIngredientSchema,
  updateIngredientSchema,
  listIngredientsQuerySchema,
  idParamSchema,
} = require('../validators/ingredientValidators');
const { authenticate, optionalAuth } = require('../middlewares/auth');
const Joi = require('joi');

// Bulk create validation schema
const bulkCreateSchema = Joi.object({
  ingredients: Joi.array().items(createIngredientSchema).min(1).max(100).required(),
});

/**
 * @route   GET /api/v1/ingredients
 * @desc    Get all ingredients with pagination
 * @access  Public
 */
router.get(
  '/',
  optionalAuth,
  validateQuery(listIngredientsQuerySchema),
  asyncHandler(ingredientController.getAll.bind(ingredientController))
);

/**
 * @route   GET /api/v1/ingredients/:id
 * @desc    Get a single ingredient by ID
 * @access  Public
 */
router.get(
  '/:id',
  optionalAuth,
  validateParams(idParamSchema),
  asyncHandler(ingredientController.getById.bind(ingredientController))
);

/**
 * @route   POST /api/v1/ingredients
 * @desc    Create a new ingredient
 * @access  Private (when auth is implemented)
 */
router.post(
  '/',
  authenticate,
  validateBody(createIngredientSchema),
  asyncHandler(ingredientController.create.bind(ingredientController))
);

/**
 * @route   POST /api/v1/ingredients/bulk
 * @desc    Create multiple ingredients at once
 * @access  Private (when auth is implemented)
 */
router.post(
  '/bulk',
  authenticate,
  validateBody(bulkCreateSchema),
  asyncHandler(ingredientController.createBulk.bind(ingredientController))
);

/**
 * @route   PUT /api/v1/ingredients/:id
 * @desc    Update an existing ingredient
 * @access  Private (when auth is implemented)
 */
router.put(
  '/:id',
  authenticate,
  validateParams(idParamSchema),
  validateBody(updateIngredientSchema),
  asyncHandler(ingredientController.update.bind(ingredientController))
);

/**
 * @route   DELETE /api/v1/ingredients/:id
 * @desc    Delete an ingredient
 * @access  Private (when auth is implemented)
 */
router.delete(
  '/:id',
  authenticate,
  validateParams(idParamSchema),
  asyncHandler(ingredientController.delete.bind(ingredientController))
);

module.exports = router;
