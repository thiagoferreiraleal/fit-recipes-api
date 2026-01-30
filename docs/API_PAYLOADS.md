# API Payload Examples

This document contains example request/response payloads for all API endpoints.

---

## Recipes

### GET /api/v1/recipes

**Query Parameters:**
```
page=1
pageSize=20
category=BREAKFAST|LUNCH|SNACK|DINNER
goal=WEIGHT_LOSS|MUSCLE_GAIN|MAINTENANCE
search=chicken
minProtein=30
maxProtein=50
minCalories=200
maxCalories=500
tags=high-protein,quick
sort=name:asc,createdAt:desc
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "name": "Protein Power Breakfast Bowl",
      "category": "BREAKFAST",
      "goal": "MUSCLE_GAIN",
      "totalPortionWeight": 450,
      "servings": 1,
      "prepTimeMinutes": 10,
      "cookTimeMinutes": 5,
      "difficultyLevel": 1,
      "imageThumb": "https://cdn.example.com/recipes/protein-bowl-thumb.jpg",
      "tags": ["high-protein", "breakfast", "quick"],
      "macros": {
        "protein": 42,
        "carbohydrates": 65,
        "fats": 12,
        "calories": 520
      },
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 20,
      "totalItems": 45,
      "totalPages": 3,
      "hasNextPage": true,
      "hasPreviousPage": false
    }
  }
}
```

---

### GET /api/v1/recipes/:id

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "name": "Protein Power Breakfast Bowl",
    "description": "A high-protein breakfast bowl perfect for muscle building.",
    "category": "BREAKFAST",
    "goal": "MUSCLE_GAIN",
    "totalPortionWeight": 450,
    "servings": 1,
    "prepTimeMinutes": 10,
    "cookTimeMinutes": 5,
    "difficultyLevel": 1,
    "imageThumb": "https://cdn.example.com/recipes/protein-bowl-thumb.jpg",
    "imageFull": "https://cdn.example.com/recipes/protein-bowl-full.jpg",
    "tags": ["high-protein", "breakfast", "quick", "muscle-building"],
    "macronutrients": {
      "protein": 42,
      "carbohydrates": 65,
      "fats": 12,
      "calories": 520,
      "saturatedFat": 2.5,
      "unsaturatedFat": 8,
      "transFat": 0,
      "sugar": 18
    },
    "micronutrients": {
      "fiber": 8,
      "sodium": 120,
      "cholesterol": 15,
      "water": null,
      "alcohol": null,
      "caffeine": null
    },
    "vitamins": {
      "A": 45,
      "D": 0.5,
      "E": 2.1,
      "K": 15,
      "C": 12,
      "B1": 0.3,
      "B2": 0.4,
      "B3": 2.5,
      "B5": 1.2,
      "B6": 0.4,
      "B7": 8,
      "B9": 45,
      "B12": 1.2
    },
    "minerals": {
      "calcium": 250,
      "magnesium": 85,
      "phosphorus": 180,
      "potassium": 520,
      "iron": 4.5,
      "zinc": 3.2,
      "copper": 0.3,
      "manganese": 1.8,
      "selenium": 15,
      "iodine": null
    },
    "ingredients": [
      {
        "id": "abc12345-e89b-12d3-a456-426614174001",
        "name": "Oats",
        "quantity": 80,
        "unit": "GRAM",
        "notes": null,
        "isOptional": false
      },
      {
        "id": "abc12345-e89b-12d3-a456-426614174002",
        "name": "Greek Yogurt",
        "quantity": 200,
        "unit": "GRAM",
        "notes": null,
        "isOptional": false
      },
      {
        "id": "abc12345-e89b-12d3-a456-426614174003",
        "name": "Banana",
        "quantity": 100,
        "unit": "GRAM",
        "notes": "sliced",
        "isOptional": false
      },
      {
        "id": "abc12345-e89b-12d3-a456-426614174004",
        "name": "Honey",
        "quantity": 15,
        "unit": "GRAM",
        "notes": null,
        "isOptional": true
      }
    ],
    "preparationSteps": [
      {
        "stepNumber": 1,
        "instruction": "Cook oats according to package instructions or prepare overnight oats.",
        "duration": 5,
        "tips": null,
        "imageUrl": null
      },
      {
        "stepNumber": 2,
        "instruction": "Transfer cooked oats to a bowl and let cool slightly.",
        "duration": null,
        "tips": null,
        "imageUrl": null
      },
      {
        "stepNumber": 3,
        "instruction": "Top with Greek yogurt, creating a swirl pattern.",
        "duration": null,
        "tips": "For extra protein, add a scoop of vanilla protein powder.",
        "imageUrl": null
      }
    ],
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### POST /api/v1/recipes

**Request Body:**
```json
{
  "name": "Grilled Chicken Salad",
  "description": "A fresh and protein-rich salad perfect for weight loss.",
  "category": "LUNCH",
  "goal": "WEIGHT_LOSS",
  "totalPortionWeight": 350,
  "servings": 1,
  "prepTimeMinutes": 15,
  "cookTimeMinutes": 12,
  "difficultyLevel": 2,
  "imageThumb": "https://cdn.example.com/recipes/chicken-salad-thumb.jpg",
  "imageFull": "https://cdn.example.com/recipes/chicken-salad-full.jpg",
  "tags": ["salad", "high-protein", "low-carb", "weight-loss"],
  "macronutrients": {
    "protein": 38,
    "carbohydrates": 12,
    "fats": 15,
    "calories": 335,
    "saturatedFat": 3,
    "sugar": 5
  },
  "micronutrients": {
    "fiber": 4,
    "sodium": 450,
    "cholesterol": 85
  },
  "vitamins": {
    "vitaminA": 180,
    "vitaminC": 25,
    "vitaminK": 120
  },
  "minerals": {
    "calcium": 80,
    "iron": 2.5,
    "potassium": 620
  },
  "ingredients": [
    {
      "ingredientId": "abc12345-e89b-12d3-a456-426614174010",
      "quantity": 150,
      "unit": "GRAM",
      "notes": "grilled and sliced",
      "isOptional": false,
      "orderIndex": 1
    },
    {
      "ingredientId": "abc12345-e89b-12d3-a456-426614174011",
      "quantity": 100,
      "unit": "GRAM",
      "notes": "mixed greens",
      "isOptional": false,
      "orderIndex": 2
    },
    {
      "ingredientId": "abc12345-e89b-12d3-a456-426614174012",
      "quantity": 50,
      "unit": "GRAM",
      "notes": "halved",
      "isOptional": false,
      "orderIndex": 3
    }
  ],
  "preparationSteps": [
    {
      "stepNumber": 1,
      "instruction": "Season chicken breast with salt, pepper, and herbs.",
      "duration": 2
    },
    {
      "stepNumber": 2,
      "instruction": "Grill chicken for 6 minutes per side until cooked through.",
      "duration": 12,
      "tips": "Internal temperature should reach 165°F (74°C)."
    },
    {
      "stepNumber": 3,
      "instruction": "Let chicken rest for 5 minutes, then slice.",
      "duration": 5
    },
    {
      "stepNumber": 4,
      "instruction": "Arrange greens on a plate, top with sliced chicken and vegetables."
    }
  ]
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "new-recipe-uuid-here",
    "name": "Grilled Chicken Salad",
    // ... full recipe object
  }
}
```

---

### PUT /api/v1/recipes/:id

**Request Body (partial update):**
```json
{
  "name": "Updated Recipe Name",
  "macronutrients": {
    "protein": 45,
    "carbohydrates": 60,
    "fats": 15,
    "calories": 555
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    // ... updated recipe object
  }
}
```

---

### DELETE /api/v1/recipes/:id

**Query Parameters:**
```
hard=true  // Optional: permanently delete instead of soft delete
```

**Response (204 No Content):**
No body

---

## Ingredients

### GET /api/v1/ingredients

**Query Parameters:**
```
page=1
pageSize=50
search=chicken
sort=name:asc
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "abc12345-e89b-12d3-a456-426614174001",
      "name": "Chicken Breast",
      "description": "Lean protein source, skinless and boneless",
      "caloriesPer100g": 165,
      "proteinPer100g": 31,
      "carbsPer100g": 0,
      "fatPer100g": 3.6,
      "createdAt": "2024-01-10T08:00:00.000Z",
      "updatedAt": "2024-01-10T08:00:00.000Z"
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 50,
      "totalItems": 120,
      "totalPages": 3,
      "hasNextPage": true,
      "hasPreviousPage": false
    }
  }
}
```

---

### POST /api/v1/ingredients

**Request Body:**
```json
{
  "name": "Quinoa",
  "description": "Complete protein grain, cooked",
  "caloriesPer100g": 120,
  "proteinPer100g": 4.4,
  "carbsPer100g": 21.3,
  "fatPer100g": 1.9
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "new-ingredient-uuid",
    "name": "Quinoa",
    "description": "Complete protein grain, cooked",
    "caloriesPer100g": 120,
    "proteinPer100g": 4.4,
    "carbsPer100g": 21.3,
    "fatPer100g": 1.9,
    "createdAt": "2024-01-15T12:00:00.000Z",
    "updatedAt": "2024-01-15T12:00:00.000Z"
  }
}
```

---

### POST /api/v1/ingredients/bulk

**Request Body:**
```json
{
  "ingredients": [
    {
      "name": "Spinach",
      "caloriesPer100g": 23,
      "proteinPer100g": 2.9,
      "carbsPer100g": 3.6,
      "fatPer100g": 0.4
    },
    {
      "name": "Kale",
      "caloriesPer100g": 49,
      "proteinPer100g": 4.3,
      "carbsPer100g": 8.8,
      "fatPer100g": 0.9
    }
  ]
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "created": 2
  }
}
```

---

## Error Responses

### Validation Error (422)
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      {
        "field": "name",
        "message": "\"name\" is required",
        "type": "any.required"
      },
      {
        "field": "macronutrients.protein",
        "message": "\"macronutrients.protein\" must be a number",
        "type": "number.base"
      }
    ]
  }
}
```

### Not Found (404)
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Recipe with identifier '123e4567-e89b-12d3-a456-426614174999' not found"
  }
}
```

### Conflict (409)
```json
{
  "success": false,
  "error": {
    "code": "CONFLICT",
    "message": "Ingredient with name 'Chicken Breast' already exists"
  }
}
```

### Rate Limited (429)
```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests, please try again later."
  }
}
```

### Internal Server Error (500)
```json
{
  "success": false,
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "An unexpected error occurred"
  }
}
```

---

## Health Check Endpoints

### GET /api/health
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T12:00:00.000Z",
  "uptime": 3600.5
}
```

### GET /api/health/ready
```json
{
  "status": "ready",
  "timestamp": "2024-01-15T12:00:00.000Z",
  "checks": {
    "database": {
      "status": "healthy",
      "responseTimeMs": 5
    }
  }
}
```
