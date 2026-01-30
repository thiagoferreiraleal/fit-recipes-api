/**
 * Recipe Repository
 * Data access layer for recipe-related database operations
 */

const prisma = require('../config/database');

/**
 * Default include object for complete recipe data
 */
const defaultInclude = {
  macronutrients: true,
  micronutrients: true,
  vitamins: true,
  minerals: true,
  ingredients: {
    include: {
      ingredient: true,
    },
    orderBy: {
      orderIndex: 'asc',
    },
  },
  preparationSteps: {
    orderBy: {
      stepNumber: 'asc',
    },
  },
};

/**
 * Minimal include for list views (better performance)
 */
const listInclude = {
  macronutrients: {
    select: {
      protein: true,
      carbohydrates: true,
      fats: true,
      calories: true,
    },
  },
};

class RecipeRepository {
  /**
   * Find all recipes with pagination and filtering
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Paginated recipes
   */
  async findAll(options = {}) {
    const {
      skip = 0,
      take = 20,
      where = {},
      orderBy = [{ createdAt: 'desc' }],
      includeDetails = false,
    } = options;

    // Exclude soft-deleted records
    const whereClause = {
      ...where,
      deletedAt: null,
    };

    const [recipes, totalCount] = await Promise.all([
      prisma.recipe.findMany({
        skip,
        take,
        where: whereClause,
        orderBy,
        include: includeDetails ? defaultInclude : listInclude,
      }),
      prisma.recipe.count({ where: whereClause }),
    ]);

    return {
      data: recipes,
      totalCount,
    };
  }

  /**
   * Find a recipe by ID
   * @param {string} id - Recipe UUID
   * @returns {Promise<Object|null>} Recipe or null
   */
  async findById(id) {
    return prisma.recipe.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      include: defaultInclude,
    });
  }

  /**
   * Create a new recipe with all related data
   * @param {Object} data - Recipe data
   * @returns {Promise<Object>} Created recipe
   */
  async create(data) {
    const {
      macronutrients,
      micronutrients,
      vitamins,
      minerals,
      ingredients,
      preparationSteps,
      ...recipeData
    } = data;

    return prisma.recipe.create({
      data: {
        ...recipeData,
        macronutrients: macronutrients
          ? { create: macronutrients }
          : undefined,
        micronutrients: micronutrients
          ? { create: micronutrients }
          : undefined,
        vitamins: vitamins ? { create: vitamins } : undefined,
        minerals: minerals ? { create: minerals } : undefined,
        ingredients: ingredients
          ? {
              create: ingredients.map((ing, index) => ({
                ...ing,
                orderIndex: ing.orderIndex ?? index,
              })),
            }
          : undefined,
        preparationSteps: preparationSteps
          ? {
              create: preparationSteps.map((step, index) => ({
                ...step,
                stepNumber: step.stepNumber ?? index + 1,
              })),
            }
          : undefined,
      },
      include: defaultInclude,
    });
  }

  /**
   * Update a recipe and its related data
   * @param {string} id - Recipe UUID
   * @param {Object} data - Update data
   * @returns {Promise<Object>} Updated recipe
   */
  async update(id, data) {
    const {
      macronutrients,
      micronutrients,
      vitamins,
      minerals,
      ingredients,
      preparationSteps,
      ...recipeData
    } = data;

    // Use a transaction to ensure data consistency
    return prisma.$transaction(async (tx) => {
      // Update main recipe data
      await tx.recipe.update({
        where: { id },
        data: recipeData,
      });

      // Update macronutrients if provided
      if (macronutrients) {
        await tx.macronutrient.upsert({
          where: { recipeId: id },
          create: { ...macronutrients, recipeId: id },
          update: macronutrients,
        });
      }

      // Update micronutrients if provided
      if (micronutrients) {
        await tx.micronutrient.upsert({
          where: { recipeId: id },
          create: { ...micronutrients, recipeId: id },
          update: micronutrients,
        });
      }

      // Update vitamins if provided
      if (vitamins) {
        await tx.vitamin.upsert({
          where: { recipeId: id },
          create: { ...vitamins, recipeId: id },
          update: vitamins,
        });
      }

      // Update minerals if provided
      if (minerals) {
        await tx.mineral.upsert({
          where: { recipeId: id },
          create: { ...minerals, recipeId: id },
          update: minerals,
        });
      }

      // Update ingredients if provided (delete and recreate)
      if (ingredients) {
        await tx.recipeIngredient.deleteMany({ where: { recipeId: id } });
        await tx.recipeIngredient.createMany({
          data: ingredients.map((ing, index) => ({
            ...ing,
            recipeId: id,
            orderIndex: ing.orderIndex ?? index,
          })),
        });
      }

      // Update preparation steps if provided (delete and recreate)
      if (preparationSteps) {
        await tx.preparationStep.deleteMany({ where: { recipeId: id } });
        await tx.preparationStep.createMany({
          data: preparationSteps.map((step, index) => ({
            ...step,
            recipeId: id,
            stepNumber: step.stepNumber ?? index + 1,
          })),
        });
      }

      // Return updated recipe with all relations
      return tx.recipe.findUnique({
        where: { id },
        include: defaultInclude,
      });
    });
  }

  /**
   * Soft delete a recipe
   * @param {string} id - Recipe UUID
   * @returns {Promise<Object>} Deleted recipe
   */
  async softDelete(id) {
    return prisma.recipe.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  /**
   * Hard delete a recipe (permanent)
   * @param {string} id - Recipe UUID
   * @returns {Promise<Object>} Deleted recipe
   */
  async hardDelete(id) {
    return prisma.recipe.delete({
      where: { id },
    });
  }

  /**
   * Build filter conditions from query parameters
   * @param {Object} filters - Filter parameters
   * @returns {Object} Prisma where clause
   */
  buildWhereClause(filters) {
    const where = {};

    // Category filter
    if (filters.category) {
      where.category = filters.category;
    }

    // Goal filter
    if (filters.goal) {
      where.goal = filters.goal;
    }

    // Search filter (name and description)
    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    // Tags filter
    if (filters.tags && filters.tags.length > 0) {
      where.tags = { hasEvery: filters.tags };
    }

    // Difficulty filter
    if (filters.difficulty) {
      where.difficultyLevel = filters.difficulty;
    }

    // Prep time filter
    if (filters.maxPrepTime) {
      where.prepTimeMinutes = { lte: filters.maxPrepTime };
    }

    // Cook time filter
    if (filters.maxCookTime) {
      where.cookTimeMinutes = { lte: filters.maxCookTime };
    }

    // Macronutrient filters
    const macroFilters = {};
    if (filters.minProtein !== undefined) {
      macroFilters.protein = { ...macroFilters.protein, gte: filters.minProtein };
    }
    if (filters.maxProtein !== undefined) {
      macroFilters.protein = { ...macroFilters.protein, lte: filters.maxProtein };
    }
    if (filters.minCarbs !== undefined) {
      macroFilters.carbohydrates = { ...macroFilters.carbohydrates, gte: filters.minCarbs };
    }
    if (filters.maxCarbs !== undefined) {
      macroFilters.carbohydrates = { ...macroFilters.carbohydrates, lte: filters.maxCarbs };
    }
    if (filters.minFats !== undefined) {
      macroFilters.fats = { ...macroFilters.fats, gte: filters.minFats };
    }
    if (filters.maxFats !== undefined) {
      macroFilters.fats = { ...macroFilters.fats, lte: filters.maxFats };
    }
    if (filters.minCalories !== undefined) {
      macroFilters.calories = { ...macroFilters.calories, gte: filters.minCalories };
    }
    if (filters.maxCalories !== undefined) {
      macroFilters.calories = { ...macroFilters.calories, lte: filters.maxCalories };
    }

    if (Object.keys(macroFilters).length > 0) {
      where.macronutrients = macroFilters;
    }

    return where;
  }
}

module.exports = new RecipeRepository();
