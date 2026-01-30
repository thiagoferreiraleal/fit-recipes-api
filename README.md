# 🏋️ Fit Recipes API

A high-performance REST API for fitness recipes with complete nutritional information including macronutrients, micronutrients, vitamins, and minerals. Built with Node.js, Express, PostgreSQL, and Prisma ORM.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Configuration](#configuration)
- [Scalability Best Practices](#scalability-best-practices)
- [Future Enhancements](#future-enhancements)

## ✨ Features

- **Complete Nutritional Data**: Macros, micros, vitamins, and minerals for every recipe
- **Smart Filtering**: Filter by category, goal, macronutrient ranges, and more
- **Pagination & Sorting**: Efficient data retrieval for mobile apps
- **Input Validation**: Comprehensive request validation with Joi
- **Rate Limiting**: Protection against API abuse
- **Soft Delete**: Preserve data integrity with soft deletion
- **Health Checks**: Kubernetes-ready health endpoints
- **Mobile Optimized**: Response compression and minimal payloads

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **Node.js 18+** | Runtime environment |
| **Express 4** | Web framework |
| **PostgreSQL 14+** | Database |
| **Prisma ORM** | Database ORM & migrations |
| **Joi** | Request validation |
| **Winston** | Logging |
| **Helmet** | Security headers |
| **Compression** | Response compression |

## 📁 Project Structure

```
fit-recipes-api/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.js            # Sample data seeder
├── scripts/
│   └── create_database.sql # Raw SQL schema
├── docs/
│   └── API_PAYLOADS.md    # Request/response examples
├── src/
│   ├── config/
│   │   ├── index.js       # App configuration
│   │   └── database.js    # Prisma client
│   ├── controllers/
│   │   ├── recipeController.js
│   │   └── ingredientController.js
│   ├── middlewares/
│   │   ├── auth.js        # Auth placeholder
│   │   ├── errorHandler.js
│   │   └── validation.js
│   ├── repositories/
│   │   ├── recipeRepository.js
│   │   └── ingredientRepository.js
│   ├── routes/
│   │   ├── index.js
│   │   ├── recipeRoutes.js
│   │   ├── ingredientRoutes.js
│   │   └── healthRoutes.js
│   ├── services/
│   │   ├── recipeService.js
│   │   └── ingredientService.js
│   ├── utils/
│   │   ├── errors.js
│   │   ├── logger.js
│   │   └── responseHelpers.js
│   ├── validators/
│   │   ├── recipeValidators.js
│   │   └── ingredientValidators.js
│   ├── app.js             # Express app setup
│   └── server.js          # Server entry point
├── .env.example
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/fit-recipes-api.git
   cd fit-recipes-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Set up the database**
   ```bash
   # Create the database
   createdb fit_recipes_db

   # Generate Prisma client
   npm run db:generate

   # Run migrations
   npm run db:migrate

   # Seed sample data (optional)
   npm run db:seed
   ```

5. **Start the server**
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

6. **Verify installation**
   ```bash
   curl http://localhost:3000/api/health
   ```

## 🔌 API Endpoints

### Recipes

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/v1/recipes` | List all recipes (paginated) |
| `GET` | `/api/v1/recipes/:id` | Get recipe details |
| `POST` | `/api/v1/recipes` | Create a new recipe |
| `PUT` | `/api/v1/recipes/:id` | Update a recipe |
| `DELETE` | `/api/v1/recipes/:id` | Delete a recipe |

#### Query Parameters for GET /recipes

| Parameter | Type | Description |
|-----------|------|-------------|
| `page` | number | Page number (default: 1) |
| `pageSize` | number | Items per page (default: 20, max: 100) |
| `category` | string | BREAKFAST, LUNCH, SNACK, DINNER |
| `goal` | string | WEIGHT_LOSS, MUSCLE_GAIN, MAINTENANCE |
| `search` | string | Search in name and description |
| `minProtein` | number | Minimum protein (g) |
| `maxProtein` | number | Maximum protein (g) |
| `minCalories` | number | Minimum calories |
| `maxCalories` | number | Maximum calories |
| `tags` | string | Comma-separated tags |
| `sort` | string | Sort fields (e.g., "name:asc,createdAt:desc") |

### Ingredients

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/v1/ingredients` | List all ingredients |
| `GET` | `/api/v1/ingredients/:id` | Get ingredient details |
| `POST` | `/api/v1/ingredients` | Create an ingredient |
| `POST` | `/api/v1/ingredients/bulk` | Create multiple ingredients |
| `PUT` | `/api/v1/ingredients/:id` | Update an ingredient |
| `DELETE` | `/api/v1/ingredients/:id` | Delete an ingredient |

### Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Basic health check |
| `GET` | `/api/health/ready` | Readiness check (includes DB) |
| `GET` | `/api/health/live` | Liveness probe |

## 🗄 Database Schema

### Entity Relationship Diagram

```
┌─────────────┐     ┌──────────────────┐     ┌─────────────┐
│  Ingredient │     │ RecipeIngredient │     │   Recipe    │
├─────────────┤     ├──────────────────┤     ├─────────────┤
│ id          │◄────│ ingredientId     │     │ id          │
│ name        │     │ recipeId         │────►│ name        │
│ description │     │ quantity         │     │ category    │
│ caloriesPer │     │ unit             │     │ goal        │
│ proteinPer  │     │ notes            │     │ totalWeight │
│ carbsPer    │     │ isOptional       │     │ servings    │
│ fatPer      │     │ orderIndex       │     │ prepTime    │
└─────────────┘     └──────────────────┘     │ cookTime    │
                                             │ difficulty  │
                                             │ imageThumb  │
                                             │ imageFull   │
                                             │ tags        │
                                             └──────┬──────┘
                                                    │
        ┌───────────────────────────────────────────┼───────────────────────────────────────────┐
        │                           │               │               │                           │
        ▼                           ▼               ▼               ▼                           ▼
┌───────────────┐           ┌───────────────┐ ┌───────────┐ ┌───────────┐           ┌─────────────────┐
│ Macronutrient │           │ Micronutrient │ │  Vitamin  │ │  Mineral  │           │ PreparationStep │
├───────────────┤           ├───────────────┤ ├───────────┤ ├───────────┤           ├─────────────────┤
│ protein       │           │ fiber         │ │ vitaminA  │ │ calcium   │           │ stepNumber      │
│ carbohydrates │           │ sodium        │ │ vitaminB1 │ │ iron      │           │ instruction     │
│ fats          │           │ cholesterol   │ │ vitaminB2 │ │ magnesium │           │ duration        │
│ calories      │           │ water         │ │ ...       │ │ ...       │           │ tips            │
│ saturatedFat  │           │ caffeine      │ │ vitaminK  │ │ iodine    │           │ imageUrl        │
│ sugar         │           └───────────────┘ └───────────┘ └───────────┘           └─────────────────┘
└───────────────┘
```

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | development |
| `PORT` | Server port | 3000 |
| `DATABASE_URL` | PostgreSQL connection string | - |
| `CORS_ORIGIN` | Allowed CORS origins | * |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | 900000 (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 100 |
| `DEFAULT_PAGE_SIZE` | Default pagination size | 20 |
| `MAX_PAGE_SIZE` | Maximum pagination size | 100 |
| `LOG_LEVEL` | Logging level | debug |

## 📈 Scalability Best Practices

This API is designed with scalability in mind:

### Database
- **Indexed queries**: All frequently filtered columns are indexed
- **Connection pooling**: Prisma manages connection pools automatically
- **Soft delete**: Preserves referential integrity

### Performance
- **Response compression**: Gzip compression for all responses
- **Minimal list payloads**: Separate list vs. detail responses
- **Efficient pagination**: Offset-based with optimized queries

### Security
- **Helmet**: Security headers
- **Rate limiting**: Prevents API abuse
- **Input validation**: Comprehensive Joi schemas
- **Prepared for auth**: JWT middleware structure in place

### Horizontal Scaling
- **Stateless design**: No server-side sessions
- **Health checks**: Kubernetes-ready endpoints
- **Graceful shutdown**: Proper connection cleanup

### Recommended Infrastructure
```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Load      │────►│  API Node   │────►│  PostgreSQL │
│  Balancer   │     │  (Multiple) │     │  (Primary)  │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                                        ┌──────▼──────┐
                                        │  Read       │
                                        │  Replicas   │
                                        └─────────────┘
```

## 🔮 Future Enhancements

The API is prepared for these future features:

### Authentication (Placeholder Ready)
```javascript
// src/middlewares/auth.js - Ready to implement JWT
const authenticate = (req, res, next) => {
  // Implement JWT verification
};
```

### Potential Additions
- [ ] User accounts and favorites
- [ ] Recipe ratings and reviews
- [ ] Meal planning features
- [ ] Shopping list generation
- [ ] AI-powered recipe suggestions
- [ ] Image upload to S3/CloudFront
- [ ] GraphQL endpoint
- [ ] Redis caching layer
- [ ] Elasticsearch for advanced search

## 📝 Scripts

```bash
npm start           # Start production server
npm run dev         # Start development server with hot reload
npm run db:generate # Generate Prisma client
npm run db:migrate  # Run database migrations
npm run db:seed     # Seed sample data
npm run db:studio   # Open Prisma Studio GUI
npm run db:reset    # Reset database
npm run lint        # Run ESLint
npm run test        # Run tests
```

## 📄 License

MIT License - feel free to use this API for your fitness applications!

---

Built with ❤️ for fitness enthusiasts and developers
