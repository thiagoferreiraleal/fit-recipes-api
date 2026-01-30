/**
 * Prisma Client Instance
 * Singleton pattern for database connection management
 */

const { PrismaClient } = require('@prisma/client');
const config = require('./index');
const logger = require('../utils/logger');

// Prisma client options
const prismaOptions = {
  log:
    config.server.env === 'development'
      ? [
          { emit: 'event', level: 'query' },
          { emit: 'event', level: 'error' },
          { emit: 'event', level: 'warn' },
        ]
      : [{ emit: 'event', level: 'error' }],
};

// Create Prisma client instance
const prisma = new PrismaClient(prismaOptions);

// Log queries in development
if (config.server.env === 'development') {
  prisma.$on('query', (e) => {
    logger.debug(`Query: ${e.query}`);
    logger.debug(`Duration: ${e.duration}ms`);
  });
}

// Log errors
prisma.$on('error', (e) => {
  logger.error('Prisma error:', e);
});

// Graceful shutdown
const gracefulShutdown = async () => {
  logger.info('Shutting down Prisma client...');
  await prisma.$disconnect();
  logger.info('Prisma client disconnected');
};

process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

module.exports = prisma;
