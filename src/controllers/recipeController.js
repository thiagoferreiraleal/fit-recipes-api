/**
 * Recipe Controller
 * Handles HTTP requests for recipe endpoints
 */

const recipeService = require('../services/recipeService');
const {
  successResponse,
  paginatedResponse,
  createdResponse,
  noContentResponse,
} = require('../utils/responseHelpers');

class RecipeController {
  /**
   * GET /recipes
   * List all recipes with filtering and pagination
   */
  async getAll(req, res) {
    const { recipes, pagination } = await recipeService.getAllRecipes(req.query);

    return res.json(paginatedResponse(recipes, pagination));
  }

  /**
   * GET /recipes/:id
   * Get a single recipe by ID
   */
  async getById(req, res) {
    const recipe = await recipeService.getRecipeById(req.params.id);

    return res.json(successResponse(recipe));
  }

  /**
   * POST /recipes
   * Create a new recipe
   */
  async create(req, res) {
    const recipe = await recipeService.createRecipe(req.body);

    return createdResponse(res, recipe);
  }

  /**
   * PUT /recipes/:id
   * Update an existing recipe
   */
  async update(req, res) {
    const recipe = await recipeService.updateRecipe(req.params.id, req.body);

    return res.json(successResponse(recipe));
  }

  /**
   * DELETE /recipes/:id
   * Delete a recipe (soft delete by default)
   */
  async delete(req, res) {
    const hard = req.query.hard === 'true';
    await recipeService.deleteRecipe(req.params.id, hard);

    return noContentResponse(res);
  }
}

module.exports = new RecipeController();
