/**
 * Ingredient Controller
 * Handles HTTP requests for ingredient endpoints
 */

const ingredientService = require('../services/ingredientService');
const {
  successResponse,
  paginatedResponse,
  createdResponse,
  noContentResponse,
} = require('../utils/responseHelpers');

class IngredientController {
  /**
   * GET /ingredients
   * List all ingredients with filtering and pagination
   */
  async getAll(req, res) {
    const { ingredients, pagination } = await ingredientService.getAllIngredients(req.query);

    return res.json(paginatedResponse(ingredients, pagination));
  }

  /**
   * GET /ingredients/:id
   * Get a single ingredient by ID
   */
  async getById(req, res) {
    const ingredient = await ingredientService.getIngredientById(req.params.id);

    return res.json(successResponse(ingredient));
  }

  /**
   * POST /ingredients
   * Create a new ingredient
   */
  async create(req, res) {
    const ingredient = await ingredientService.createIngredient(req.body);

    return createdResponse(res, ingredient);
  }

  /**
   * POST /ingredients/bulk
   * Create multiple ingredients at once
   */
  async createBulk(req, res) {
    const result = await ingredientService.createManyIngredients(req.body.ingredients);

    return createdResponse(res, result);
  }

  /**
   * PUT /ingredients/:id
   * Update an existing ingredient
   */
  async update(req, res) {
    const ingredient = await ingredientService.updateIngredient(req.params.id, req.body);

    return res.json(successResponse(ingredient));
  }

  /**
   * DELETE /ingredients/:id
   * Delete an ingredient
   */
  async delete(req, res) {
    await ingredientService.deleteIngredient(req.params.id);

    return noContentResponse(res);
  }
}

module.exports = new IngredientController();
