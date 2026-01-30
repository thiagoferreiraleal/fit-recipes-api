/**
 * Ingredient Repository
 * Data access layer for ingredient-related database operations
 */

const prisma = require('../config/database');

class IngredientRepository {
  /**
   * Find all ingredients with pagination
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Paginated ingredients
   */
  async findAll(options = {}) {
    const {
      skip = 0,
      take = 50,
      where = {},
      orderBy = [{ name: 'asc' }],
    } = options;

    const [ingredients, totalCount] = await Promise.all([
      prisma.ingredient.findMany({
        skip,
        take,
        where,
        orderBy,
      }),
      prisma.ingredient.count({ where }),
    ]);

    return {
      data: ingredients,
      totalCount,
    };
  }

  /**
   * Find an ingredient by ID
   * @param {string} id - Ingredient UUID
   * @returns {Promise<Object|null>} Ingredient or null
   */
  async findById(id) {
    return prisma.ingredient.findUnique({
      where: { id },
      include: {
        _count: {
          select: { recipes: true },
        },
      },
    });
  }

  /**
   * Find an ingredient by name
   * @param {string} name - Ingredient name
   * @returns {Promise<Object|null>} Ingredient or null
   */
  async findByName(name) {
    return prisma.ingredient.findUnique({
      where: { name },
    });
  }

  /**
   * Create a new ingredient
   * @param {Object} data - Ingredient data
   * @returns {Promise<Object>} Created ingredient
   */
  async create(data) {
    return prisma.ingredient.create({
      data,
    });
  }

  /**
   * Create multiple ingredients at once
   * @param {Array} data - Array of ingredient data
   * @returns {Promise<Object>} Created count
   */
  async createMany(data) {
    return prisma.ingredient.createMany({
      data,
      skipDuplicates: true,
    });
  }

  /**
   * Update an ingredient
   * @param {string} id - Ingredient UUID
   * @param {Object} data - Update data
   * @returns {Promise<Object>} Updated ingredient
   */
  async update(id, data) {
    return prisma.ingredient.update({
      where: { id },
      data,
    });
  }

  /**
   * Delete an ingredient
   * @param {string} id - Ingredient UUID
   * @returns {Promise<Object>} Deleted ingredient
   */
  async delete(id) {
    return prisma.ingredient.delete({
      where: { id },
    });
  }

  /**
   * Check if ingredient is used in any recipes
   * @param {string} id - Ingredient UUID
   * @returns {Promise<boolean>} True if used in recipes
   */
  async isUsedInRecipes(id) {
    const count = await prisma.recipeIngredient.count({
      where: { ingredientId: id },
    });
    return count > 0;
  }

  /**
   * Build filter conditions from query parameters
   * @param {Object} filters - Filter parameters
   * @returns {Object} Prisma where clause
   */
  buildWhereClause(filters) {
    const where = {};

    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    return where;
  }
}

module.exports = new IngredientRepository();
