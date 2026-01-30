/**
 * Health Check Routes
 * API routes for system health monitoring
 */

const express = require('express');
const router = express.Router();
const prisma = require('../config/database');
const { asyncHandler } = require('../middlewares/errorHandler');

/**
 * @route   GET /health
 * @desc    Basic health check
 * @access  Public
 */
router.get(
  '/',
  asyncHandler(async (req, res) => {
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  })
);

/**
 * @route   GET /health/ready
 * @desc    Readiness check (includes database)
 * @access  Public
 */
router.get(
  '/ready',
  asyncHandler(async (req, res) => {
    // Check database connection
    let dbStatus = 'healthy';
    let dbResponseTime = 0;

    try {
      const start = Date.now();
      await prisma.$queryRaw`SELECT 1`;
      dbResponseTime = Date.now() - start;
    } catch (error) {
      dbStatus = 'unhealthy';
    }

    const isReady = dbStatus === 'healthy';

    res.status(isReady ? 200 : 503).json({
      status: isReady ? 'ready' : 'not ready',
      timestamp: new Date().toISOString(),
      checks: {
        database: {
          status: dbStatus,
          responseTimeMs: dbResponseTime,
        },
      },
    });
  })
);

/**
 * @route   GET /health/live
 * @desc    Liveness check
 * @access  Public
 */
router.get('/live', (req, res) => {
  res.json({
    status: 'alive',
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
