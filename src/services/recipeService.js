/**
 * Recipe Service
 * Business logic layer for recipe operations
 */

const recipeRepository = require('../repositories/recipeRepository');
const ingredientRepository = require('../repositories/ingredientRepository');
const { NotFoundError, BadRequestError } = require('../utils/errors');
const { parsePaginationParams, parseSortParams } = require('../utils/responseHelpers');
const config = require('../config');
const logger = require('../utils/logger');

// Allowed sort fields for recipes
const ALLOWED_SORT_FIELDS = [
  'name',
  'createdAt',
  'updatedAt',
  'totalPortionWeight',
  'prepTimeMinutes',
  'cookTimeMinutes',
  'difficultyLevel',
];

class RecipeService {
  /**
   * Get all recipes with filtering and pagination
   * @param {Object} query - Query parameters
   * @returns {Promise<Object>} Paginated recipes
   */
  async getAllRecipes(query) {
    // Parse pagination
    const { page, pageSize, skip } = parsePaginationParams(query, config.pagination);

    // Parse sort
    const orderBy = parseSortParams(query.sort, ALLOWED_SORT_FIELDS);

    // Build where clause from filters
    const where = recipeRepository.buildWhereClause(query);

    // Fetch recipes
    const { data, totalCount } = await recipeRepository.findAll({
      skip,
      take: pageSize,
      where,
      orderBy,
      includeDetails: false,
    });

    // Transform data for response
    const recipes = data.map((recipe) => this.transformRecipeForList(recipe));

    return {
      recipes,
      pagination: {
        page,
        pageSize,
        totalItems: totalCount,
      },
    };
  }

  /**
   * Get a single recipe by ID
   * @param {string} id - Recipe UUID
   * @returns {Promise<Object>} Recipe details
   */
  async getRecipeById(id) {
    const recipe = await recipeRepository.findById(id);

    if (!recipe) {
      throw new NotFoundError('Recipe', id);
    }

    return this.transformRecipeForDetail(recipe);
  }

  /**
   * Create a new recipe
   * @param {Object} data - Recipe data
   * @returns {Promise<Object>} Created recipe
   */
  async createRecipe(data) {
    // Validate all ingredients exist
    if (data.ingredients && data.ingredients.length > 0) {
      await this.validateIngredients(data.ingredients);
    }

    // Create the recipe
    const recipe = await recipeRepository.create(data);

    logger.info(`Recipe created: ${recipe.id} - ${recipe.name}`);

    return this.transformRecipeForDetail(recipe);
  }

  /**
   * Update an existing recipe
   * @param {string} id - Recipe UUID
   * @param {Object} data - Update data
   * @returns {Promise<Object>} Updated recipe
   */
  async updateRecipe(id, data) {
    // Check if recipe exists
    const existing = await recipeRepository.findById(id);
    if (!existing) {
      throw new NotFoundError('Recipe', id);
    }

    // Validate ingredients if being updated
    if (data.ingredients && data.ingredients.length > 0) {
      await this.validateIngredients(data.ingredients);
    }

    // Update the recipe
    const recipe = await recipeRepository.update(id, data);

    logger.info(`Recipe updated: ${id}`);

    return this.transformRecipeForDetail(recipe);
  }

  /**
   * Delete a recipe
   * @param {string} id - Recipe UUID
   * @param {boolean} hard - If true, permanently delete
   * @returns {Promise<void>}
   */
  async deleteRecipe(id, hard = false) {
    // Check if recipe exists
    const existing = await recipeRepository.findById(id);
    if (!existing) {
      throw new NotFoundError('Recipe', id);
    }

    if (hard) {
      await recipeRepository.hardDelete(id);
      logger.info(`Recipe permanently deleted: ${id}`);
    } else {
      await recipeRepository.softDelete(id);
      logger.info(`Recipe soft deleted: ${id}`);
    }
  }

  /**
   * Validate that all ingredients exist
   * @param {Array} ingredients - Array of ingredient objects
   * @throws {BadRequestError} If any ingredient doesn't exist
   */
  async validateIngredients(ingredients) {
    const ingredientIds = ingredients.map((ing) => ing.ingredientId);
    const uniqueIds = [...new Set(ingredientIds)];

    const missingIds = [];
    for (const id of uniqueIds) {
      const exists = await ingredientRepository.findById(id);
      if (!exists) {
        missingIds.push(id);
      }
    }

    if (missingIds.length > 0) {
      throw new BadRequestError(
        `The following ingredient IDs do not exist: ${missingIds.join(', ')}`,
        { missingIngredients: missingIds }
      );
    }
  }

  /**
   * Transform recipe for list view (minimal data)
   * @param {Object} recipe - Raw recipe from database
   * @returns {Object} Transformed recipe
   */
  transformRecipeForList(recipe) {
    return {
      id: recipe.id,
      name: recipe.name,
      category: recipe.category,
      goal: recipe.goal,
      totalPortionWeight: recipe.totalPortionWeight,
      servings: recipe.servings,
      prepTimeMinutes: recipe.prepTimeMinutes,
      cookTimeMinutes: recipe.cookTimeMinutes,
      difficultyLevel: recipe.difficultyLevel,
      imageThumb: recipe.imageThumb,
      tags: recipe.tags,
      macros: recipe.macronutrients
        ? {
            protein: recipe.macronutrients.protein,
            carbohydrates: recipe.macronutrients.carbohydrates,
            fats: recipe.macronutrients.fats,
            calories: recipe.macronutrients.calories,
          }
        : null,
      createdAt: recipe.createdAt,
    };
  }

  /**
   * Transform recipe for detail view (full data)
   * @param {Object} recipe - Raw recipe from database
   * @returns {Object} Transformed recipe
   */
  transformRecipeForDetail(recipe) {
    return {
      id: recipe.id,
      name: recipe.name,
      description: recipe.description,
      category: recipe.category,
      goal: recipe.goal,
      totalPortionWeight: recipe.totalPortionWeight,
      servings: recipe.servings,
      prepTimeMinutes: recipe.prepTimeMinutes,
      cookTimeMinutes: recipe.cookTimeMinutes,
      difficultyLevel: recipe.difficultyLevel,
      imageThumb: recipe.imageThumb,
      imageFull: recipe.imageFull,
      tags: recipe.tags,
      macronutrients: recipe.macronutrients
        ? {
            protein: recipe.macronutrients.protein,
            carbohydrates: recipe.macronutrients.carbohydrates,
            fats: recipe.macronutrients.fats,
            calories: recipe.macronutrients.calories,
            saturatedFat: recipe.macronutrients.saturatedFat,
            unsaturatedFat: recipe.macronutrients.unsaturatedFat,
            transFat: recipe.macronutrients.transFat,
            sugar: recipe.macronutrients.sugar,
          }
        : null,
      micronutrients: recipe.micronutrients
        ? {
            fiber: recipe.micronutrients.fiber,
            sodium: recipe.micronutrients.sodium,
            cholesterol: recipe.micronutrients.cholesterol,
            water: recipe.micronutrients.water,
            alcohol: recipe.micronutrients.alcohol,
            caffeine: recipe.micronutrients.caffeine,
          }
        : null,
      vitamins: recipe.vitamins
        ? {
            A: recipe.vitamins.vitaminA,
            D: recipe.vitamins.vitaminD,
            E: recipe.vitamins.vitaminE,
            K: recipe.vitamins.vitaminK,
            C: recipe.vitamins.vitaminC,
            B1: recipe.vitamins.vitaminB1,
            B2: recipe.vitamins.vitaminB2,
            B3: recipe.vitamins.vitaminB3,
            B5: recipe.vitamins.vitaminB5,
            B6: recipe.vitamins.vitaminB6,
            B7: recipe.vitamins.vitaminB7,
            B9: recipe.vitamins.vitaminB9,
            B12: recipe.vitamins.vitaminB12,
          }
        : null,
      minerals: recipe.minerals
        ? {
            calcium: recipe.minerals.calcium,
            magnesium: recipe.minerals.magnesium,
            phosphorus: recipe.minerals.phosphorus,
            potassium: recipe.minerals.potassium,
            iron: recipe.minerals.iron,
            zinc: recipe.minerals.zinc,
            copper: recipe.minerals.copper,
            manganese: recipe.minerals.manganese,
            selenium: recipe.minerals.selenium,
            iodine: recipe.minerals.iodine,
          }
        : null,
      ingredients: recipe.ingredients
        ? recipe.ingredients.map((ri) => ({
            id: ri.ingredient.id,
            name: ri.ingredient.name,
            quantity: ri.quantity,
            unit: ri.unit,
            notes: ri.notes,
            isOptional: ri.isOptional,
          }))
        : [],
      preparationSteps: recipe.preparationSteps
        ? recipe.preparationSteps.map((step) => ({
            stepNumber: step.stepNumber,
            instruction: step.instruction,
            duration: step.duration,
            tips: step.tips,
            imageUrl: step.imageUrl,
          }))
        : [],
      createdAt: recipe.createdAt,
      updatedAt: recipe.updatedAt,
    };
  }
}

module.exports = new RecipeService();
