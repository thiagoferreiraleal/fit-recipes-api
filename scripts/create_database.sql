-- ============================================
-- FIT RECIPES API - DATABASE SCHEMA
-- PostgreSQL Database Creation Script
-- ============================================

-- Create ENUM types
CREATE TYPE recipe_category AS ENUM ('BREAKFAST', 'LUNCH', 'SNACK', 'DINNER');
CREATE TYPE recipe_goal AS ENUM ('WEIGHT_LOSS', 'MUSCLE_GAIN', 'MAINTENANCE');
CREATE TYPE ingredient_unit AS ENUM (
    'GRAM', 'MILLILITER', 'UNIT', 'TABLESPOON', 
    'TEASPOON', 'CUP', 'OUNCE', 'POUND', 'PINCH', 'SLICE'
);

-- ============================================
-- RECIPES TABLE
-- ============================================
CREATE TABLE recipes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category recipe_category NOT NULL,
    goal recipe_goal NOT NULL,
    total_portion_weight INTEGER NOT NULL,
    servings INTEGER DEFAULT 1,
    prep_time_minutes INTEGER,
    cook_time_minutes INTEGER,
    difficulty_level INTEGER DEFAULT 1 CHECK (difficulty_level >= 1 AND difficulty_level <= 5),
    image_thumb VARCHAR(500),
    image_full VARCHAR(500),
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE
);

-- Indexes for recipes
CREATE INDEX idx_recipes_category ON recipes(category);
CREATE INDEX idx_recipes_goal ON recipes(goal);
CREATE INDEX idx_recipes_created_at ON recipes(created_at);
CREATE INDEX idx_recipes_category_goal ON recipes(category, goal);

-- ============================================
-- MACRONUTRIENTS TABLE
-- ============================================
CREATE TABLE macronutrients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recipe_id UUID UNIQUE NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    protein DECIMAL(10, 2) NOT NULL,
    carbohydrates DECIMAL(10, 2) NOT NULL,
    fats DECIMAL(10, 2) NOT NULL,
    calories DECIMAL(10, 2) NOT NULL,
    saturated_fat DECIMAL(10, 2),
    unsaturated_fat DECIMAL(10, 2),
    trans_fat DECIMAL(10, 2),
    sugar DECIMAL(10, 2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- MICRONUTRIENTS TABLE
-- ============================================
CREATE TABLE micronutrients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recipe_id UUID UNIQUE NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    fiber DECIMAL(10, 2) NOT NULL,
    sodium DECIMAL(10, 2) NOT NULL,
    cholesterol DECIMAL(10, 2) NOT NULL,
    water DECIMAL(10, 2),
    alcohol DECIMAL(10, 2),
    caffeine DECIMAL(10, 2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- VITAMINS TABLE
-- ============================================
CREATE TABLE vitamins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recipe_id UUID UNIQUE NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    vitamin_a DECIMAL(10, 2),   -- mcg RAE
    vitamin_d DECIMAL(10, 2),   -- mcg
    vitamin_e DECIMAL(10, 2),   -- mg
    vitamin_k DECIMAL(10, 2),   -- mcg
    vitamin_c DECIMAL(10, 2),   -- mg
    vitamin_b1 DECIMAL(10, 2),  -- mg (Thiamin)
    vitamin_b2 DECIMAL(10, 2),  -- mg (Riboflavin)
    vitamin_b3 DECIMAL(10, 2),  -- mg (Niacin)
    vitamin_b5 DECIMAL(10, 2),  -- mg (Pantothenic Acid)
    vitamin_b6 DECIMAL(10, 2),  -- mg
    vitamin_b7 DECIMAL(10, 2),  -- mcg (Biotin)
    vitamin_b9 DECIMAL(10, 2),  -- mcg (Folate)
    vitamin_b12 DECIMAL(10, 2), -- mcg
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- MINERALS TABLE
-- ============================================
CREATE TABLE minerals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recipe_id UUID UNIQUE NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    calcium DECIMAL(10, 2),     -- mg
    magnesium DECIMAL(10, 2),   -- mg
    phosphorus DECIMAL(10, 2),  -- mg
    potassium DECIMAL(10, 2),   -- mg
    iron DECIMAL(10, 2),        -- mg
    zinc DECIMAL(10, 2),        -- mg
    copper DECIMAL(10, 2),      -- mg
    manganese DECIMAL(10, 2),   -- mg
    selenium DECIMAL(10, 2),    -- mcg
    iodine DECIMAL(10, 2),      -- mcg
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- INGREDIENTS TABLE (Master list)
-- ============================================
CREATE TABLE ingredients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    calories_per_100g DECIMAL(10, 2),
    protein_per_100g DECIMAL(10, 2),
    carbs_per_100g DECIMAL(10, 2),
    fat_per_100g DECIMAL(10, 2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for ingredients
CREATE INDEX idx_ingredients_name ON ingredients(name);

-- ============================================
-- RECIPE_INGREDIENTS (Junction table)
-- ============================================
CREATE TABLE recipe_ingredients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    ingredient_id UUID NOT NULL REFERENCES ingredients(id) ON DELETE RESTRICT,
    quantity DECIMAL(10, 2) NOT NULL,
    unit ingredient_unit NOT NULL,
    notes VARCHAR(255),
    is_optional BOOLEAN DEFAULT FALSE,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(recipe_id, ingredient_id)
);

-- Index for recipe_ingredients
CREATE INDEX idx_recipe_ingredients_recipe_id ON recipe_ingredients(recipe_id);

-- ============================================
-- PREPARATION_STEPS TABLE
-- ============================================
CREATE TABLE preparation_steps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    step_number INTEGER NOT NULL,
    instruction TEXT NOT NULL,
    duration INTEGER,  -- minutes
    tips TEXT,
    image_url VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(recipe_id, step_number)
);

-- Index for preparation_steps
CREATE INDEX idx_preparation_steps_recipe_id ON preparation_steps(recipe_id);

-- ============================================
-- TRIGGER FOR UPDATED_AT
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to all tables
CREATE TRIGGER update_recipes_updated_at
    BEFORE UPDATE ON recipes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_macronutrients_updated_at
    BEFORE UPDATE ON macronutrients
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_micronutrients_updated_at
    BEFORE UPDATE ON micronutrients
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_vitamins_updated_at
    BEFORE UPDATE ON vitamins
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_minerals_updated_at
    BEFORE UPDATE ON minerals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ingredients_updated_at
    BEFORE UPDATE ON ingredients
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_recipe_ingredients_updated_at
    BEFORE UPDATE ON recipe_ingredients
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_preparation_steps_updated_at
    BEFORE UPDATE ON preparation_steps
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
