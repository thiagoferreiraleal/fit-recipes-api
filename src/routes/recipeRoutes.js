/**
 * Recipe Routes
 * API routes for recipe endpoints
 */

const express = require('express');
const router = express.Router();

const recipeController = require('../controllers/recipeController');
const { asyncHandler } = require('../middlewares/errorHandler');
const { validateBody, validateQuery, validateParams } = require('../middlewares/validation');
const {
  createRecipeSchema,
  updateRecipeSchema,
  listRecipesQuerySchema,
  idParamSchema,
} = require('../validators/recipeValidators');
const { authenticate, optionalAuth } = require('../middlewares/auth');

/**
 * @route   GET /api/v1/recipes
 * @desc    Get all recipes with pagination and filtering
 * @access  Public
 */
router.get(
  '/',
  optionalAuth,
  validateQuery(listRecipesQuerySchema),
  asyncHandler(recipeController.getAll.bind(recipeController))
);

/**
 * @route   GET /api/v1/recipes/:id
 * @desc    Get a single recipe by ID
 * @access  Public
 */
router.get(
  '/:id',
  optionalAuth,
  validateParams(idParamSchema),
  asyncHandler(recipeController.getById.bind(recipeController))
);

/**
 * @route   POST /api/v1/recipes
 * @desc    Create a new recipe
 * @access  Private (when auth is implemented)
 */
router.post(
  '/',
  authenticate,
  validateBody(createRecipeSchema),
  asyncHandler(recipeController.create.bind(recipeController))
);

/**
 * @route   PUT /api/v1/recipes/:id
 * @desc    Update an existing recipe
 * @access  Private (when auth is implemented)
 */
router.put(
  '/:id',
  authenticate,
  validateParams(idParamSchema),
  validateBody(updateRecipeSchema),
  asyncHandler(recipeController.update.bind(recipeController))
);

/**
 * @route   DELETE /api/v1/recipes/:id
 * @desc    Delete a recipe (soft delete by default)
 * @access  Private (when auth is implemented)
 */
router.delete(
  '/:id',
  authenticate,
  validateParams(idParamSchema),
  asyncHandler(recipeController.delete.bind(recipeController))
);

module.exports = router;
