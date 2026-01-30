/**
 * Ingredient Service
 * Business logic layer for ingredient operations
 */

const ingredientRepository = require('../repositories/ingredientRepository');
const { NotFoundError, ConflictError, BadRequestError } = require('../utils/errors');
const { parsePaginationParams, parseSortParams } = require('../utils/responseHelpers');
const config = require('../config');
const logger = require('../utils/logger');

// Allowed sort fields for ingredients
const ALLOWED_SORT_FIELDS = ['name', 'createdAt', 'caloriesPer100g'];

class IngredientService {
  /**
   * Get all ingredients with filtering and pagination
   * @param {Object} query - Query parameters
   * @returns {Promise<Object>} Paginated ingredients
   */
  async getAllIngredients(query) {
    // Parse pagination
    const { page, pageSize, skip } = parsePaginationParams(query, {
      ...config.pagination,
      defaultPageSize: 50,
    });

    // Parse sort
    const orderBy = parseSortParams(query.sort, ALLOWED_SORT_FIELDS);

    // Build where clause from filters
    const where = ingredientRepository.buildWhereClause(query);

    // Fetch ingredients
    const { data, totalCount } = await ingredientRepository.findAll({
      skip,
      take: pageSize,
      where,
      orderBy,
    });

    return {
      ingredients: data,
      pagination: {
        page,
        pageSize,
        totalItems: totalCount,
      },
    };
  }

  /**
   * Get a single ingredient by ID
   * @param {string} id - Ingredient UUID
   * @returns {Promise<Object>} Ingredient details
   */
  async getIngredientById(id) {
    const ingredient = await ingredientRepository.findById(id);

    if (!ingredient) {
      throw new NotFoundError('Ingredient', id);
    }

    return {
      ...ingredient,
      usedInRecipes: ingredient._count?.recipes || 0,
    };
  }

  /**
   * Create a new ingredient
   * @param {Object} data - Ingredient data
   * @returns {Promise<Object>} Created ingredient
   */
  async createIngredient(data) {
    // Check for duplicate name
    const existing = await ingredientRepository.findByName(data.name);
    if (existing) {
      throw new ConflictError(`Ingredient with name '${data.name}' already exists`);
    }

    const ingredient = await ingredientRepository.create(data);

    logger.info(`Ingredient created: ${ingredient.id} - ${ingredient.name}`);

    return ingredient;
  }

  /**
   * Create multiple ingredients at once
   * @param {Array} ingredients - Array of ingredient data
   * @returns {Promise<Object>} Created count
   */
  async createManyIngredients(ingredients) {
    const result = await ingredientRepository.createMany(ingredients);

    logger.info(`${result.count} ingredients created`);

    return { created: result.count };
  }

  /**
   * Update an existing ingredient
   * @param {string} id - Ingredient UUID
   * @param {Object} data - Update data
   * @returns {Promise<Object>} Updated ingredient
   */
  async updateIngredient(id, data) {
    // Check if ingredient exists
    const existing = await ingredientRepository.findById(id);
    if (!existing) {
      throw new NotFoundError('Ingredient', id);
    }

    // Check for duplicate name if name is being updated
    if (data.name && data.name !== existing.name) {
      const duplicate = await ingredientRepository.findByName(data.name);
      if (duplicate) {
        throw new ConflictError(`Ingredient with name '${data.name}' already exists`);
      }
    }

    const ingredient = await ingredientRepository.update(id, data);

    logger.info(`Ingredient updated: ${id}`);

    return ingredient;
  }

  /**
   * Delete an ingredient
   * @param {string} id - Ingredient UUID
   * @returns {Promise<void>}
   */
  async deleteIngredient(id) {
    // Check if ingredient exists
    const existing = await ingredientRepository.findById(id);
    if (!existing) {
      throw new NotFoundError('Ingredient', id);
    }

    // Check if ingredient is used in any recipes
    const isUsed = await ingredientRepository.isUsedInRecipes(id);
    if (isUsed) {
      throw new BadRequestError(
        'Cannot delete ingredient that is used in recipes. Remove it from all recipes first.'
      );
    }

    await ingredientRepository.delete(id);

    logger.info(`Ingredient deleted: ${id}`);
  }
}

module.exports = new IngredientService();
