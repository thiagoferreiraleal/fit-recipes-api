/**
 * Ingredient Validation Schemas
 * Joi validation schemas for ingredient endpoints
 */

const Joi = require('joi');

// Create ingredient schema
const createIngredientSchema = Joi.object({
  name: Joi.string().min(2).max(255).required(),
  description: Joi.string().max(1000).allow(null, ''),
  caloriesPer100g: Joi.number().min(0).allow(null),
  proteinPer100g: Joi.number().min(0).allow(null),
  carbsPer100g: Joi.number().min(0).allow(null),
  fatPer100g: Joi.number().min(0).allow(null),
});

// Update ingredient schema
const updateIngredientSchema = Joi.object({
  name: Joi.string().min(2).max(255),
  description: Joi.string().max(1000).allow(null, ''),
  caloriesPer100g: Joi.number().min(0).allow(null),
  proteinPer100g: Joi.number().min(0).allow(null),
  carbsPer100g: Joi.number().min(0).allow(null),
  fatPer100g: Joi.number().min(0).allow(null),
}).min(1);

// Query params schema for listing ingredients
const listIngredientsQuerySchema = Joi.object({
  page: Joi.number().integer().positive().default(1),
  pageSize: Joi.number().integer().positive().max(100).default(50),
  search: Joi.string().max(100),
  sort: Joi.string().max(50),
});

// ID parameter schema
const idParamSchema = Joi.object({
  id: Joi.string().uuid().required(),
});

module.exports = {
  createIngredientSchema,
  updateIngredientSchema,
  listIngredientsQuerySchema,
  idParamSchema,
};
