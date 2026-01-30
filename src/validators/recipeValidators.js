/**
 * Recipe Validation Schemas
 * Joi validation schemas for recipe endpoints
 */

const Joi = require('joi');

// Enum values
const CATEGORIES = ['BREAKFAST', 'LUNCH', 'SNACK', 'DINNER'];
const GOALS = ['WEIGHT_LOSS', 'MUSCLE_GAIN', 'MAINTENANCE'];
const UNITS = [
  'GRAM',
  'MILLILITER',
  'UNIT',
  'TABLESPOON',
  'TEASPOON',
  'CUP',
  'OUNCE',
  'POUND',
  'PINCH',
  'SLICE',
];

// Ingredient schema (for recipe ingredients)
const ingredientSchema = Joi.object({
  ingredientId: Joi.string().uuid().required(),
  quantity: Joi.number().positive().required(),
  unit: Joi.string()
    .valid(...UNITS)
    .required(),
  notes: Joi.string().max(255).allow(null, ''),
  isOptional: Joi.boolean().default(false),
  orderIndex: Joi.number().integer().min(0).default(0),
});

// Preparation step schema
const preparationStepSchema = Joi.object({
  stepNumber: Joi.number().integer().positive().required(),
  instruction: Joi.string().min(10).max(2000).required(),
  duration: Joi.number().integer().positive().allow(null),
  tips: Joi.string().max(1000).allow(null, ''),
  imageUrl: Joi.string().uri().max(500).allow(null, ''),
});

// Macronutrients schema
const macronutrientsSchema = Joi.object({
  protein: Joi.number().min(0).required(),
  carbohydrates: Joi.number().min(0).required(),
  fats: Joi.number().min(0).required(),
  calories: Joi.number().min(0).required(),
  saturatedFat: Joi.number().min(0).allow(null),
  unsaturatedFat: Joi.number().min(0).allow(null),
  transFat: Joi.number().min(0).allow(null),
  sugar: Joi.number().min(0).allow(null),
});

// Micronutrients schema
const micronutrientsSchema = Joi.object({
  fiber: Joi.number().min(0).required(),
  sodium: Joi.number().min(0).required(),
  cholesterol: Joi.number().min(0).required(),
  water: Joi.number().min(0).allow(null),
  alcohol: Joi.number().min(0).allow(null),
  caffeine: Joi.number().min(0).allow(null),
});

// Vitamins schema
const vitaminsSchema = Joi.object({
  vitaminA: Joi.number().min(0).allow(null),
  vitaminD: Joi.number().min(0).allow(null),
  vitaminE: Joi.number().min(0).allow(null),
  vitaminK: Joi.number().min(0).allow(null),
  vitaminC: Joi.number().min(0).allow(null),
  vitaminB1: Joi.number().min(0).allow(null),
  vitaminB2: Joi.number().min(0).allow(null),
  vitaminB3: Joi.number().min(0).allow(null),
  vitaminB5: Joi.number().min(0).allow(null),
  vitaminB6: Joi.number().min(0).allow(null),
  vitaminB7: Joi.number().min(0).allow(null),
  vitaminB9: Joi.number().min(0).allow(null),
  vitaminB12: Joi.number().min(0).allow(null),
});

// Minerals schema
const mineralsSchema = Joi.object({
  calcium: Joi.number().min(0).allow(null),
  magnesium: Joi.number().min(0).allow(null),
  phosphorus: Joi.number().min(0).allow(null),
  potassium: Joi.number().min(0).allow(null),
  iron: Joi.number().min(0).allow(null),
  zinc: Joi.number().min(0).allow(null),
  copper: Joi.number().min(0).allow(null),
  manganese: Joi.number().min(0).allow(null),
  selenium: Joi.number().min(0).allow(null),
  iodine: Joi.number().min(0).allow(null),
});

// Create recipe schema
const createRecipeSchema = Joi.object({
  name: Joi.string().min(3).max(255).required(),
  description: Joi.string().max(2000).allow(null, ''),
  category: Joi.string()
    .valid(...CATEGORIES)
    .required(),
  goal: Joi.string()
    .valid(...GOALS)
    .required(),
  totalPortionWeight: Joi.number().integer().positive().required(),
  servings: Joi.number().integer().positive().default(1),
  prepTimeMinutes: Joi.number().integer().positive().allow(null),
  cookTimeMinutes: Joi.number().integer().positive().allow(null),
  difficultyLevel: Joi.number().integer().min(1).max(5).default(1),
  imageThumb: Joi.string().uri().max(500).allow(null, ''),
  imageFull: Joi.string().uri().max(500).allow(null, ''),
  tags: Joi.array().items(Joi.string().max(50)).default([]),
  macronutrients: macronutrientsSchema.required(),
  micronutrients: micronutrientsSchema.required(),
  vitamins: vitaminsSchema.allow(null),
  minerals: mineralsSchema.allow(null),
  ingredients: Joi.array().items(ingredientSchema).min(1).required(),
  preparationSteps: Joi.array().items(preparationStepSchema).min(1).required(),
});

// Update recipe schema (all fields optional)
const updateRecipeSchema = Joi.object({
  name: Joi.string().min(3).max(255),
  description: Joi.string().max(2000).allow(null, ''),
  category: Joi.string().valid(...CATEGORIES),
  goal: Joi.string().valid(...GOALS),
  totalPortionWeight: Joi.number().integer().positive(),
  servings: Joi.number().integer().positive(),
  prepTimeMinutes: Joi.number().integer().positive().allow(null),
  cookTimeMinutes: Joi.number().integer().positive().allow(null),
  difficultyLevel: Joi.number().integer().min(1).max(5),
  imageThumb: Joi.string().uri().max(500).allow(null, ''),
  imageFull: Joi.string().uri().max(500).allow(null, ''),
  tags: Joi.array().items(Joi.string().max(50)),
  macronutrients: macronutrientsSchema,
  micronutrients: micronutrientsSchema,
  vitamins: vitaminsSchema,
  minerals: mineralsSchema,
  ingredients: Joi.array().items(ingredientSchema).min(1),
  preparationSteps: Joi.array().items(preparationStepSchema).min(1),
}).min(1); // At least one field required

// Query params schema for listing recipes
const listRecipesQuerySchema = Joi.object({
  page: Joi.number().integer().positive().default(1),
  pageSize: Joi.number().integer().positive().max(100).default(20),
  category: Joi.string().valid(...CATEGORIES),
  goal: Joi.string().valid(...GOALS),
  search: Joi.string().max(100),
  minProtein: Joi.number().min(0),
  maxProtein: Joi.number().min(0),
  minCarbs: Joi.number().min(0),
  maxCarbs: Joi.number().min(0),
  minFats: Joi.number().min(0),
  maxFats: Joi.number().min(0),
  minCalories: Joi.number().min(0),
  maxCalories: Joi.number().min(0),
  maxPrepTime: Joi.number().integer().positive(),
  maxCookTime: Joi.number().integer().positive(),
  difficulty: Joi.number().integer().min(1).max(5),
  tags: Joi.alternatives()
    .try(Joi.array().items(Joi.string()), Joi.string())
    .custom((value) => (typeof value === 'string' ? value.split(',') : value)),
  sort: Joi.string().max(100),
});

// ID parameter schema
const idParamSchema = Joi.object({
  id: Joi.string().uuid().required(),
});

module.exports = {
  createRecipeSchema,
  updateRecipeSchema,
  listRecipesQuerySchema,
  idParamSchema,
  CATEGORIES,
  GOALS,
  UNITS,
};
