/**
 * Routes Index
 * Aggregates all API routes
 */

const express = require('express');
const router = express.Router();

const recipeRoutes = require('./recipeRoutes');
const ingredientRoutes = require('./ingredientRoutes');
const healthRoutes = require('./healthRoutes');

// Health check routes (no versioning)
router.use('/health', healthRoutes);

// API v1 routes
router.use('/v1/recipes', recipeRoutes);
router.use('/v1/ingredients', ingredientRoutes);

// API info endpoint
router.get('/v1', (req, res) => {
  res.json({
    success: true,
    data: {
      name: 'Fit Recipes API',
      version: '1.0.0',
      description: 'REST API for fitness recipes with complete nutritional information',
      endpoints: {
        recipes: '/api/v1/recipes',
        ingredients: '/api/v1/ingredients',
        health: '/api/health',
      },
      documentation: '/api/v1/docs',
    },
  });
});

module.exports = router;
