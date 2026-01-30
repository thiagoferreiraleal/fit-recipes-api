/**
 * FITNESS RECIPES SEED - 200 Complete Recipes
 * Full nutritional data for fitness/health app
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const ingredientsList = [
  'Chicken Breast','Turkey Breast','Ground Turkey','Ground Chicken','Lean Beef','Beef Sirloin','Pork Tenderloin','Lamb Leg','Bison','Salmon Fillet','Tuna Steak','Tilapia','Cod','Shrimp','Scallops','Whole Egg','Egg White','Greek Yogurt','Cottage Cheese','Tofu Firm','Tempeh','Brown Rice','White Rice','Quinoa','Oats','Sweet Potato','White Potato','Whole Wheat Bread','Whole Wheat Pasta','Chickpeas','Black Beans','Lentils','Couscous','Farro','Broccoli','Spinach','Kale','Bell Pepper Red','Bell Pepper Green','Tomato','Cherry Tomatoes','Cucumber','Zucchini','Asparagus','Green Beans','Cauliflower','Brussels Sprouts','Carrot','Onion','Red Onion','Garlic','Mushrooms','Avocado','Arugula','Mixed Greens','Romaine Lettuce','Cabbage','Eggplant','Snap Peas','Banana','Apple','Orange','Blueberries','Strawberries','Raspberries','Mango','Pineapple','Mixed Berries','Lemon','Lime','Watermelon','Papaya','Grapes','Almonds','Walnuts','Cashews','Chia Seeds','Flax Seeds','Hemp Seeds','Pumpkin Seeds','Almond Butter','Peanut Butter','Feta Cheese','Parmesan Cheese','Mozzarella Light','Cheddar Cheese','Almond Milk','Coconut Milk','Oat Milk','Olive Oil','Coconut Oil','Avocado Oil','Sesame Oil','Whey Protein','Plant Protein','Honey','Maple Syrup','Soy Sauce','Hummus','Salsa','Tahini','Pesto','Dijon Mustard','Hot Sauce','Balsamic Vinegar','Coconut Aminos','Turmeric','Ginger Fresh','Cinnamon','Cumin','Paprika','Cayenne','Italian Seasoning','Curry Powder','Garlic Powder','Fresh Basil','Fresh Cilantro','Fresh Parsley','Fresh Mint','Fresh Rosemary','Fresh Thyme','Fresh Dill','Chicken Broth','Vegetable Broth','Tomato Paste','Marinara Sauce','Corn Tortilla','Whole Wheat Tortilla','Edamame','Kimchi','Sauerkraut','Cocoa Powder','Nutritional Yeast','Dried Cranberries','Dark Chocolate','Rice Noodles','Sriracha','Miso Paste','Sesame Seeds','Coconut Flakes'
];

const ingredientNutrition = {
  'Chicken Breast': { cal: 165, p: 31, c: 0, f: 3.6 },
  'Turkey Breast': { cal: 135, p: 30, c: 0, f: 0.7 },
  'Ground Turkey': { cal: 149, p: 27, c: 0, f: 3.8 },
  'Ground Chicken': { cal: 143, p: 17, c: 0, f: 8 },
  'Lean Beef': { cal: 250, p: 26, c: 0, f: 15 },
  'Beef Sirloin': { cal: 183, p: 27, c: 0, f: 7.4 },
  'Pork Tenderloin': { cal: 143, p: 26, c: 0, f: 3.5 },
  'Lamb Leg': { cal: 162, p: 24, c: 0, f: 6.6 },
  'Bison': { cal: 143, p: 28, c: 0, f: 2.4 },
  'Salmon Fillet': { cal: 208, p: 20, c: 0, f: 13 },
  'Tuna Steak': { cal: 144, p: 23, c: 0, f: 4.9 },
  'Tilapia': { cal: 96, p: 20, c: 0, f: 1.7 },
  'Cod': { cal: 82, p: 18, c: 0, f: 0.7 },
  'Shrimp': { cal: 99, p: 24, c: 0, f: 0.3 },
  'Scallops': { cal: 88, p: 17, c: 3, f: 0.8 },
  'Whole Egg': { cal: 155, p: 13, c: 1, f: 11 },
  'Egg White': { cal: 52, p: 11, c: 1, f: 0.2 },
  'Greek Yogurt': { cal: 59, p: 10, c: 4, f: 0.7 },
  'Cottage Cheese': { cal: 98, p: 11, c: 3, f: 4.3 },
  'Tofu Firm': { cal: 144, p: 16, c: 2, f: 8.7 },
  'Tempeh': { cal: 192, p: 20, c: 8, f: 10.8 },
  'Brown Rice': { cal: 112, p: 2.6, c: 24, f: 0.9 },
  'White Rice': { cal: 130, p: 2.7, c: 28, f: 0.3 },
  'Quinoa': { cal: 120, p: 4.4, c: 21, f: 1.9 },
  'Oats': { cal: 389, p: 17, c: 66, f: 6.9 },
  'Sweet Potato': { cal: 86, p: 1.6, c: 20, f: 0.1 },
  'White Potato': { cal: 77, p: 2, c: 17, f: 0.1 },
  'Whole Wheat Bread': { cal: 247, p: 13, c: 41, f: 3.4 },
  'Whole Wheat Pasta': { cal: 124, p: 5.3, c: 27, f: 0.5 },
  'Chickpeas': { cal: 164, p: 8.9, c: 27, f: 2.6 },
  'Black Beans': { cal: 132, p: 8.9, c: 24, f: 0.5 },
  'Lentils': { cal: 116, p: 9, c: 20, f: 0.4 },
  'Couscous': { cal: 112, p: 3.8, c: 23, f: 0.2 },
  'Farro': { cal: 170, p: 7, c: 34, f: 1.5 },
  'Broccoli': { cal: 34, p: 2.8, c: 7, f: 0.4 },
  'Spinach': { cal: 23, p: 2.9, c: 3.6, f: 0.4 },
  'Kale': { cal: 49, p: 4.3, c: 8.8, f: 0.9 },
  'Bell Pepper Red': { cal: 31, p: 1, c: 6, f: 0.3 },
  'Bell Pepper Green': { cal: 20, p: 0.9, c: 4.6, f: 0.2 },
  'Tomato': { cal: 18, p: 0.9, c: 3.9, f: 0.2 },
  'Cherry Tomatoes': { cal: 18, p: 0.9, c: 3.9, f: 0.2 },
  'Cucumber': { cal: 16, p: 0.7, c: 3.6, f: 0.1 },
  'Zucchini': { cal: 17, p: 1.2, c: 3.1, f: 0.3 },
  'Asparagus': { cal: 20, p: 2.2, c: 3.9, f: 0.1 },
  'Green Beans': { cal: 31, p: 1.8, c: 7, f: 0.2 },
  'Cauliflower': { cal: 25, p: 2, c: 5, f: 0.3 },
  'Brussels Sprouts': { cal: 43, p: 3.4, c: 8.9, f: 0.3 },
  'Carrot': { cal: 41, p: 0.9, c: 10, f: 0.2 },
  'Onion': { cal: 40, p: 1.1, c: 9.3, f: 0.1 },
  'Red Onion': { cal: 40, p: 1.1, c: 9.3, f: 0.1 },
  'Garlic': { cal: 149, p: 6.4, c: 33, f: 0.5 },
  'Mushrooms': { cal: 22, p: 3.1, c: 3.3, f: 0.3 },
  'Avocado': { cal: 160, p: 2, c: 8.5, f: 14.7 },
  'Arugula': { cal: 25, p: 2.6, c: 3.7, f: 0.7 },
  'Mixed Greens': { cal: 20, p: 1.5, c: 3.5, f: 0.3 },
  'Romaine Lettuce': { cal: 17, p: 1.2, c: 3.3, f: 0.3 },
  'Cabbage': { cal: 25, p: 1.3, c: 5.8, f: 0.1 },
  'Eggplant': { cal: 25, p: 1, c: 6, f: 0.2 },
  'Snap Peas': { cal: 42, p: 2.8, c: 7.5, f: 0.2 },
  'Banana': { cal: 89, p: 1.1, c: 23, f: 0.3 },
  'Apple': { cal: 52, p: 0.3, c: 14, f: 0.2 },
  'Orange': { cal: 47, p: 0.9, c: 12, f: 0.1 },
  'Blueberries': { cal: 57, p: 0.7, c: 14.5, f: 0.3 },
  'Strawberries': { cal: 32, p: 0.7, c: 7.7, f: 0.3 },
  'Raspberries': { cal: 52, p: 1.2, c: 12, f: 0.7 },
  'Mango': { cal: 60, p: 0.8, c: 15, f: 0.4 },
  'Pineapple': { cal: 50, p: 0.5, c: 13, f: 0.1 },
  'Mixed Berries': { cal: 45, p: 1, c: 10.5, f: 0.4 },
  'Lemon': { cal: 29, p: 1.1, c: 9.3, f: 0.3 },
  'Lime': { cal: 30, p: 0.7, c: 10.5, f: 0.2 },
  'Watermelon': { cal: 30, p: 0.6, c: 7.6, f: 0.2 },
  'Papaya': { cal: 43, p: 0.5, c: 11, f: 0.3 },
  'Grapes': { cal: 69, p: 0.7, c: 18, f: 0.2 },
  'Almonds': { cal: 579, p: 21, c: 22, f: 50 },
  'Walnuts': { cal: 654, p: 15, c: 14, f: 65 },
  'Cashews': { cal: 553, p: 18, c: 30, f: 44 },
  'Chia Seeds': { cal: 486, p: 17, c: 42, f: 31 },
  'Flax Seeds': { cal: 534, p: 18, c: 29, f: 42 },
  'Hemp Seeds': { cal: 553, p: 32, c: 9, f: 49 },
  'Pumpkin Seeds': { cal: 559, p: 30, c: 11, f: 49 },
  'Almond Butter': { cal: 614, p: 21, c: 19, f: 56 },
  'Peanut Butter': { cal: 588, p: 25, c: 20, f: 50 },
  'Feta Cheese': { cal: 264, p: 14, c: 4, f: 21 },
  'Parmesan Cheese': { cal: 431, p: 38, c: 4, f: 29 },
  'Mozzarella Light': { cal: 254, p: 24, c: 3, f: 16 },
  'Cheddar Cheese': { cal: 403, p: 25, c: 1.3, f: 33 },
  'Almond Milk': { cal: 15, p: 0.6, c: 0.3, f: 1.1 },
  'Coconut Milk': { cal: 67, p: 0.7, c: 1, f: 6.7 },
  'Oat Milk': { cal: 43, p: 1, c: 7, f: 1.5 },
  'Olive Oil': { cal: 884, p: 0, c: 0, f: 100 },
  'Coconut Oil': { cal: 862, p: 0, c: 0, f: 100 },
  'Avocado Oil': { cal: 884, p: 0, c: 0, f: 100 },
  'Sesame Oil': { cal: 884, p: 0, c: 0, f: 100 },
  'Whey Protein': { cal: 400, p: 80, c: 10, f: 5 },
  'Plant Protein': { cal: 380, p: 70, c: 15, f: 6 },
  'Honey': { cal: 304, p: 0.3, c: 82, f: 0 },
  'Maple Syrup': { cal: 260, p: 0, c: 67, f: 0.1 },
  'Soy Sauce': { cal: 53, p: 8.1, c: 4.9, f: 0 },
  'Hummus': { cal: 166, p: 7.9, c: 14, f: 9.6 },
  'Salsa': { cal: 36, p: 1.5, c: 7, f: 0.2 },
  'Tahini': { cal: 595, p: 17, c: 21, f: 54 },
  'Pesto': { cal: 418, p: 5.3, c: 6, f: 42 },
  'Dijon Mustard': { cal: 66, p: 4.4, c: 5.3, f: 3.3 },
  'Hot Sauce': { cal: 11, p: 0.5, c: 1.8, f: 0.4 },
  'Balsamic Vinegar': { cal: 88, p: 0.5, c: 17, f: 0 },
  'Coconut Aminos': { cal: 20, p: 0, c: 5, f: 0 },
  'Turmeric': { cal: 312, p: 9.7, c: 67, f: 3.2 },
  'Ginger Fresh': { cal: 80, p: 1.8, c: 18, f: 0.8 },
  'Cinnamon': { cal: 247, p: 4, c: 81, f: 1.2 },
  'Cumin': { cal: 375, p: 18, c: 44, f: 22 },
  'Paprika': { cal: 282, p: 14, c: 54, f: 13 },
  'Cayenne': { cal: 318, p: 12, c: 57, f: 17 },
  'Italian Seasoning': { cal: 250, p: 9, c: 55, f: 4 },
  'Curry Powder': { cal: 325, p: 14, c: 56, f: 14 },
  'Garlic Powder': { cal: 331, p: 17, c: 73, f: 0.7 },
  'Fresh Basil': { cal: 22, p: 3.2, c: 2.7, f: 0.6 },
  'Fresh Cilantro': { cal: 23, p: 2.1, c: 3.7, f: 0.5 },
  'Fresh Parsley': { cal: 36, p: 3, c: 6.3, f: 0.8 },
  'Fresh Mint': { cal: 44, p: 3.3, c: 8.4, f: 0.7 },
  'Fresh Rosemary': { cal: 131, p: 3.3, c: 21, f: 5.9 },
  'Fresh Thyme': { cal: 101, p: 5.6, c: 24, f: 1.7 },
  'Fresh Dill': { cal: 43, p: 3.5, c: 7, f: 1.1 },
  'Chicken Broth': { cal: 7, p: 1.2, c: 0.3, f: 0.2 },
  'Vegetable Broth': { cal: 6, p: 0.2, c: 1.2, f: 0 },
  'Tomato Paste': { cal: 82, p: 4.3, c: 19, f: 0.5 },
  'Marinara Sauce': { cal: 37, p: 1.3, c: 5.8, f: 1.2 },
  'Corn Tortilla': { cal: 218, p: 5.7, c: 45, f: 2.8 },
  'Whole Wheat Tortilla': { cal: 295, p: 9.8, c: 48, f: 7.4 },
  'Edamame': { cal: 121, p: 12, c: 8.9, f: 5.2 },
  'Kimchi': { cal: 23, p: 1.7, c: 2.4, f: 0.8 },
  'Sauerkraut': { cal: 19, p: 0.9, c: 4.3, f: 0.1 },
  'Cocoa Powder': { cal: 228, p: 20, c: 58, f: 14 },
  'Nutritional Yeast': { cal: 325, p: 50, c: 38, f: 5 },
  'Dried Cranberries': { cal: 308, p: 0.1, c: 82, f: 1.4 },
  'Dark Chocolate': { cal: 598, p: 7.8, c: 46, f: 43 },
  'Rice Noodles': { cal: 109, p: 0.9, c: 25, f: 0.2 },
  'Sriracha': { cal: 93, p: 2.3, c: 19, f: 0.9 },
  'Miso Paste': { cal: 199, p: 12, c: 25, f: 6 },
  'Sesame Seeds': { cal: 573, p: 18, c: 23, f: 50 },
  'Coconut Flakes': { cal: 660, p: 6.9, c: 24, f: 65 },
};

// 200 Complete Recipes
const recipes = [
  // BREAKFAST - MUSCLE GAIN (17)
  { name: 'Protein Power Oatmeal', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 450, p: 45, c: 68, f: 18, cal: 605, fiber: 9, sodium: 150, chol: 25, diff: 1, prep: 5, cook: 10, tags: ['high-protein','oatmeal','quick'], ings: ['Oats','Whey Protein','Banana','Almond Butter','Almond Milk'], steps: ['Boil almond milk','Add oats cook 5 min','Cool slightly','Stir in protein','Top with banana and almond butter'] },
  { name: 'Muscle Builder Scramble', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 400, p: 42, c: 15, f: 22, cal: 420, fiber: 4, sodium: 520, chol: 560, diff: 1, prep: 5, cook: 10, tags: ['eggs','high-protein','keto'], ings: ['Whole Egg','Egg White','Spinach','Mushrooms','Feta Cheese','Olive Oil'], steps: ['Heat oil','Saute mushrooms','Add spinach','Pour eggs scramble','Top with feta'] },
  { name: 'Protein Pancake Stack', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 380, p: 48, c: 55, f: 14, cal: 530, fiber: 6, sodium: 320, chol: 190, diff: 2, prep: 10, cook: 15, tags: ['pancakes','post-workout'], ings: ['Oats','Whey Protein','Banana','Whole Egg','Almond Milk','Cinnamon'], steps: ['Blend all ingredients','Heat pan','Pour batter','Cook until bubbles','Flip cook 2 min'] },
  { name: 'Cottage Cheese Power Bowl', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 350, p: 38, c: 32, f: 12, cal: 385, fiber: 4, sodium: 480, chol: 20, diff: 1, prep: 5, cook: 0, tags: ['no-cook','quick'], ings: ['Cottage Cheese','Blueberries','Almonds','Honey','Chia Seeds'], steps: ['Add cottage cheese to bowl','Top with berries','Add almonds and chia','Drizzle honey','Serve'] },
  { name: 'High Protein French Toast', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 320, p: 40, c: 48, f: 16, cal: 495, fiber: 5, sodium: 420, chol: 280, diff: 2, prep: 10, cook: 10, tags: ['french-toast','weekend'], ings: ['Whole Wheat Bread','Whole Egg','Whey Protein','Almond Milk','Cinnamon','Honey'], steps: ['Whisk eggs milk protein','Dip bread','Cook 3 min per side','Top with berries','Drizzle honey'] },
  { name: 'Greek Yogurt Protein Parfait', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 400, p: 35, c: 45, f: 10, cal: 405, fiber: 5, sodium: 120, chol: 15, diff: 1, prep: 5, cook: 0, tags: ['parfait','probiotics'], ings: ['Greek Yogurt','Oats','Mixed Berries','Honey','Almonds'], steps: ['Layer yogurt','Add granola','Add berries','Repeat layers','Top with honey'] },
  { name: 'Breakfast Burrito Gains', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 420, p: 44, c: 42, f: 20, cal: 520, fiber: 6, sodium: 680, chol: 340, diff: 2, prep: 10, cook: 15, tags: ['burrito','portable'], ings: ['Whole Wheat Tortilla','Whole Egg','Chicken Breast','Black Beans','Salsa','Avocado'], steps: ['Scramble eggs','Cook chicken','Warm tortilla','Layer ingredients','Roll tightly'] },
  { name: 'Sweet Potato Egg Hash', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 450, p: 36, c: 52, f: 18, cal: 510, fiber: 8, sodium: 380, chol: 370, diff: 2, prep: 10, cook: 20, tags: ['hash','hearty'], ings: ['Sweet Potato','Whole Egg','Bell Pepper Red','Onion','Olive Oil','Paprika'], steps: ['Cube sweet potato','Cook in oil 15 min','Add peppers onion','Make wells for eggs','Cover cook until set'] },
  { name: 'PB Banana Protein Oats', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 420, p: 38, c: 62, f: 20, cal: 575, fiber: 8, sodium: 180, chol: 0, diff: 1, prep: 5, cook: 8, tags: ['oatmeal','peanut-butter'], ings: ['Oats','Peanut Butter','Banana','Whey Protein','Almond Milk','Cinnamon'], steps: ['Cook oats in milk','Stir in protein','Top with banana','Add peanut butter','Sprinkle cinnamon'] },
  { name: 'Egg White Omelette XL', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 350, p: 40, c: 12, f: 14, cal: 330, fiber: 3, sodium: 520, chol: 55, diff: 2, prep: 10, cook: 8, tags: ['omelette','lean'], ings: ['Egg White','Chicken Breast','Spinach','Mushrooms','Mozzarella Light','Olive Oil'], steps: ['Saute vegetables','Pour egg whites','Add chicken','Fold when set','Top with cheese'] },
  { name: 'Turkey Sausage Scramble', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 380, p: 42, c: 18, f: 16, cal: 380, fiber: 3, sodium: 620, chol: 290, diff: 1, prep: 5, cook: 12, tags: ['turkey','savory'], ings: ['Ground Turkey','Whole Egg','Bell Pepper Green','Onion','Olive Oil'], steps: ['Brown turkey','Add peppers onion','Push aside','Scramble eggs','Mix together'] },
  { name: 'Chocolate Protein Bowl', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 400, p: 40, c: 48, f: 14, cal: 475, fiber: 7, sodium: 200, chol: 25, diff: 1, prep: 10, cook: 0, tags: ['smoothie-bowl','chocolate'], ings: ['Whey Protein','Banana','Almond Milk','Almond Butter','Oats','Cocoa Powder'], steps: ['Blend frozen banana','Add protein','Pour into bowl','Top with oats','Drizzle almond butter'] },
  { name: 'Salmon Avocado Toast', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 320, p: 35, c: 32, f: 24, cal: 480, fiber: 8, sodium: 580, chol: 45, diff: 1, prep: 8, cook: 3, tags: ['salmon','omega-3'], ings: ['Whole Wheat Bread','Salmon Fillet','Avocado','Lemon','Fresh Dill'], steps: ['Toast bread','Mash avocado with lemon','Spread on toast','Top with salmon','Garnish with dill'] },
  { name: 'Beef and Egg Bowl', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 420, p: 48, c: 35, f: 22, cal: 525, fiber: 5, sodium: 480, chol: 420, diff: 2, prep: 10, cook: 15, tags: ['beef','eggs'], ings: ['Lean Beef','Whole Egg','Sweet Potato','Spinach','Olive Oil'], steps: ['Brown beef','Roast sweet potato','Fry eggs','Saute spinach','Assemble bowl'] },
  { name: 'Quinoa Breakfast Porridge', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 380, p: 25, c: 55, f: 14, cal: 440, fiber: 7, sodium: 45, chol: 0, diff: 1, prep: 5, cook: 20, tags: ['quinoa','vegan-option'], ings: ['Quinoa','Almond Milk','Banana','Walnuts','Maple Syrup','Cinnamon'], steps: ['Cook quinoa in milk','Add cinnamon','Transfer to bowl','Top with banana','Add walnuts syrup'] },
  { name: 'Tuna Egg Muffins', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 280, p: 38, c: 8, f: 18, cal: 340, fiber: 2, sodium: 620, chol: 380, diff: 2, prep: 15, cook: 20, tags: ['meal-prep','portable'], ings: ['Whole Egg','Tuna Steak','Bell Pepper Red','Onion','Fresh Parsley'], steps: ['Preheat oven 350F','Mix eggs with tuna','Add vegetables','Pour into muffin tins','Bake 18-20 min'] },
  { name: 'Tempeh Breakfast Stir Fry', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 380, p: 32, c: 28, f: 20, cal: 415, fiber: 6, sodium: 520, chol: 0, diff: 2, prep: 10, cook: 12, tags: ['tempeh','vegan'], ings: ['Tempeh','Broccoli','Bell Pepper Red','Soy Sauce','Sesame Oil','Ginger Fresh'], steps: ['Cube tempeh','Stir-fry until crispy','Add vegetables','Season with soy ginger','Serve hot'] },
  // BREAKFAST - WEIGHT LOSS (17)
  { name: 'Egg White Veggie Scramble', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 300, p: 28, c: 12, f: 8, cal: 230, fiber: 4, sodium: 380, chol: 15, diff: 1, prep: 8, cook: 8, tags: ['low-calorie','egg-white'], ings: ['Egg White','Spinach','Bell Pepper Red','Cherry Tomatoes','Olive Oil'], steps: ['Heat oil','Saute peppers','Add spinach tomatoes','Pour egg whites','Scramble until set'] },
  { name: 'Green Detox Smoothie', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 400, p: 18, c: 35, f: 8, cal: 280, fiber: 8, sodium: 85, chol: 0, diff: 1, prep: 5, cook: 0, tags: ['smoothie','green'], ings: ['Spinach','Kale','Banana','Almond Milk','Chia Seeds','Ginger Fresh'], steps: ['Add greens to blender','Add banana milk','Add ginger chia','Blend until smooth','Serve immediately'] },
  { name: 'Overnight Chia Pudding', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 320, p: 14, c: 32, f: 16, cal: 320, fiber: 14, sodium: 45, chol: 0, diff: 1, prep: 5, cook: 0, tags: ['meal-prep','no-cook'], ings: ['Chia Seeds','Almond Milk','Mango','Honey','Fresh Mint'], steps: ['Mix chia with milk','Add honey stir well','Refrigerate overnight','Top with mango','Garnish with mint'] },
  { name: 'Low Cal Veggie Frittata', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 280, p: 24, c: 8, f: 12, cal: 235, fiber: 3, sodium: 350, chol: 280, diff: 2, prep: 10, cook: 25, tags: ['frittata','low-carb'], ings: ['Whole Egg','Egg White','Zucchini','Cherry Tomatoes','Fresh Basil','Olive Oil'], steps: ['Preheat oven 375F','Saute zucchini','Whisk eggs','Pour over veggies','Bake 20 min'] },
  { name: 'Berry Protein Smoothie', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 380, p: 28, c: 32, f: 6, cal: 290, fiber: 6, sodium: 150, chol: 25, diff: 1, prep: 5, cook: 0, tags: ['smoothie','berries'], ings: ['Whey Protein','Mixed Berries','Greek Yogurt','Almond Milk'], steps: ['Add all to blender','Blend until smooth','Add ice if desired','Pour and enjoy','Drink immediately'] },
  { name: 'Cauliflower Oatmeal', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 350, p: 20, c: 22, f: 10, cal: 255, fiber: 6, sodium: 120, chol: 0, diff: 2, prep: 5, cook: 10, tags: ['low-carb','clever-swap'], ings: ['Cauliflower','Oats','Almond Milk','Cinnamon','Blueberries','Almonds'], steps: ['Rice cauliflower','Cook with oats milk','Add cinnamon','Top with berries','Sprinkle almonds'] },
  { name: 'Zucchini Egg Muffins', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 240, p: 22, c: 6, f: 10, cal: 200, fiber: 2, sodium: 320, chol: 280, diff: 2, prep: 15, cook: 20, tags: ['meal-prep','portable'], ings: ['Whole Egg','Egg White','Zucchini','Onion','Fresh Parsley'], steps: ['Preheat oven 350F','Grate zucchini squeeze dry','Mix with eggs','Pour into muffin tins','Bake 18 min'] },
  { name: 'Spinach Protein Shake', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 400, p: 30, c: 18, f: 6, cal: 245, fiber: 4, sodium: 180, chol: 25, diff: 1, prep: 3, cook: 0, tags: ['shake','green'], ings: ['Whey Protein','Spinach','Banana','Almond Milk'], steps: ['Add spinach first','Add remaining ingredients','Blend until smooth','Pour into glass','Drink immediately'] },
  { name: 'Greek Yogurt Berry Bowl', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 320, p: 22, c: 28, f: 4, cal: 235, fiber: 4, sodium: 80, chol: 10, diff: 1, prep: 5, cook: 0, tags: ['yogurt','simple'], ings: ['Greek Yogurt','Strawberries','Blueberries','Chia Seeds'], steps: ['Add yogurt to bowl','Top with strawberries','Add blueberries','Sprinkle chia','Mix if desired'] },
  { name: 'Tomato Basil Egg Cups', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 220, p: 20, c: 8, f: 12, cal: 220, fiber: 2, sodium: 340, chol: 280, diff: 2, prep: 10, cook: 18, tags: ['eggs','italian'], ings: ['Whole Egg','Cherry Tomatoes','Fresh Basil','Parmesan Cheese','Olive Oil'], steps: ['Preheat oven 375F','Grease muffin tin','Add tomatoes','Crack egg in each','Bake 15-18 min'] },
  { name: 'Cucumber Cottage Bowl', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 300, p: 24, c: 12, f: 8, cal: 215, fiber: 2, sodium: 480, chol: 20, diff: 1, prep: 5, cook: 0, tags: ['cottage-cheese','savory'], ings: ['Cottage Cheese','Cucumber','Cherry Tomatoes','Fresh Dill','Olive Oil'], steps: ['Add cottage cheese','Dice cucumber tomatoes','Top with veggies','Drizzle oil','Garnish with dill'] },
  { name: 'Kale Apple Smoothie', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 380, p: 12, c: 35, f: 6, cal: 240, fiber: 6, sodium: 65, chol: 0, diff: 1, prep: 5, cook: 0, tags: ['green-smoothie','fiber'], ings: ['Kale','Apple','Banana','Almond Milk','Ginger Fresh'], steps: ['Add kale to blender','Add chopped apple','Add banana ginger','Pour in milk','Blend until smooth'] },
  { name: 'Asparagus Egg White Wrap', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 260, p: 26, c: 18, f: 8, cal: 245, fiber: 4, sodium: 420, chol: 10, diff: 2, prep: 10, cook: 10, tags: ['wrap','spring'], ings: ['Egg White','Asparagus','Corn Tortilla','Feta Cheese','Olive Oil'], steps: ['Roast asparagus 8 min','Scramble egg whites','Warm tortilla','Fill with eggs asparagus','Top with feta'] },
  { name: 'Watermelon Mint Smoothie', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 400, p: 8, c: 28, f: 2, cal: 160, fiber: 2, sodium: 25, chol: 0, diff: 1, prep: 5, cook: 0, tags: ['hydrating','summer'], ings: ['Watermelon','Greek Yogurt','Fresh Mint','Lime'], steps: ['Cube watermelon','Add yogurt mint','Squeeze lime','Blend until smooth','Serve over ice'] },
  { name: 'Mushroom Spinach Scramble', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 280, p: 22, c: 8, f: 12, cal: 225, fiber: 3, sodium: 320, chol: 280, diff: 1, prep: 5, cook: 10, tags: ['scramble','earthy'], ings: ['Whole Egg','Egg White','Mushrooms','Spinach','Garlic','Olive Oil'], steps: ['Saute mushrooms garlic','Add spinach','Pour eggs','Scramble gently','Season serve'] },
  { name: 'Papaya Lime Bowl', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 320, p: 15, c: 32, f: 4, cal: 220, fiber: 4, sodium: 60, chol: 5, diff: 1, prep: 8, cook: 0, tags: ['tropical','light'], ings: ['Papaya','Greek Yogurt','Lime','Chia Seeds','Honey'], steps: ['Halve papaya remove seeds','Fill with yogurt','Squeeze lime','Sprinkle chia','Drizzle honey'] },
  { name: 'Veggie Egg White Omelette', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 300, p: 28, c: 10, f: 8, cal: 220, fiber: 4, sodium: 380, chol: 10, diff: 2, prep: 10, cook: 8, tags: ['omelette','lean'], ings: ['Egg White','Bell Pepper Green','Onion','Mushrooms','Fresh Parsley','Olive Oil'], steps: ['Saute vegetables','Pour egg whites','Cook until set','Fold in half','Garnish with parsley'] },
  // BREAKFAST - MAINTENANCE (16)
  { name: 'Classic Avocado Toast', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 280, p: 18, c: 35, f: 22, cal: 405, fiber: 10, sodium: 350, chol: 185, diff: 1, prep: 5, cook: 5, tags: ['avocado','trendy'], ings: ['Whole Wheat Bread','Avocado','Whole Egg','Lemon','Cayenne'], steps: ['Toast bread','Mash avocado with lemon','Spread on toast','Top with egg','Sprinkle cayenne'] },
  { name: 'Balanced Breakfast Bowl', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 400, p: 25, c: 45, f: 15, cal: 415, fiber: 7, sodium: 280, chol: 185, diff: 2, prep: 10, cook: 15, tags: ['balanced','colorful'], ings: ['Quinoa','Whole Egg','Avocado','Cherry Tomatoes','Spinach'], steps: ['Cook quinoa','Fry egg','Slice avocado','Arrange in bowl','Season to taste'] },
  { name: 'Quinoa Morning Bowl', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 380, p: 18, c: 48, f: 14, cal: 385, fiber: 6, sodium: 25, chol: 0, diff: 1, prep: 5, cook: 18, tags: ['quinoa','warm'], ings: ['Quinoa','Almond Milk','Blueberries','Almonds','Maple Syrup','Cinnamon'], steps: ['Cook quinoa in milk','Add cinnamon','Transfer to bowl','Top with berries','Add almonds syrup'] },
  { name: 'Smoked Salmon Toast', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 260, p: 28, c: 32, f: 14, cal: 365, fiber: 4, sodium: 720, chol: 45, diff: 1, prep: 8, cook: 2, tags: ['salmon','elegant'], ings: ['Whole Wheat Bread','Salmon Fillet','Cottage Cheese','Red Onion','Fresh Dill','Lemon'], steps: ['Toast bread','Spread cottage cheese','Layer salmon','Add onion rings','Garnish with dill'] },
  { name: 'Banana Nut Oatmeal', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 380, p: 15, c: 55, f: 16, cal: 420, fiber: 7, sodium: 45, chol: 0, diff: 1, prep: 3, cook: 8, tags: ['oatmeal','classic'], ings: ['Oats','Banana','Walnuts','Almond Milk','Honey','Cinnamon'], steps: ['Cook oats in milk','Slice banana','Top with banana','Add walnuts','Drizzle honey'] },
  { name: 'Acai Power Bowl', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 400, p: 12, c: 58, f: 14, cal: 400, fiber: 9, sodium: 35, chol: 0, diff: 1, prep: 10, cook: 0, tags: ['acai','superfood'], ings: ['Mixed Berries','Banana','Oats','Strawberries','Coconut Flakes','Honey'], steps: ['Blend frozen berries banana','Pour into bowl','Add granola','Top with strawberries','Add coconut honey'] },
  { name: 'Mediterranean Egg Wrap', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 320, p: 22, c: 32, f: 18, cal: 375, fiber: 5, sodium: 520, chol: 190, diff: 2, prep: 8, cook: 10, tags: ['mediterranean','savory'], ings: ['Whole Wheat Tortilla','Whole Egg','Feta Cheese','Spinach','Cherry Tomatoes','Olive Oil'], steps: ['Scramble eggs','Warm tortilla','Add spinach tomatoes','Add eggs','Top with feta roll'] },
  { name: 'Tropical Smoothie Bowl', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 400, p: 15, c: 52, f: 12, cal: 375, fiber: 6, sodium: 45, chol: 0, diff: 1, prep: 8, cook: 0, tags: ['tropical','refreshing'], ings: ['Mango','Pineapple','Banana','Coconut Milk','Chia Seeds','Coconut Flakes'], steps: ['Blend frozen fruits','Add coconut milk','Pour into bowl','Top with chia','Sprinkle coconut'] },
  { name: 'Whole Grain Waffles', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 320, p: 18, c: 48, f: 14, cal: 385, fiber: 5, sodium: 380, chol: 95, diff: 2, prep: 10, cook: 12, tags: ['waffles','weekend'], ings: ['Oats','Whole Egg','Almond Milk','Honey','Mixed Berries'], steps: ['Blend oats to flour','Mix with eggs milk','Pour into waffle iron','Cook until golden','Top with berries'] },
  { name: 'Mushroom Cheese Omelette', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 280, p: 26, c: 8, f: 18, cal: 295, fiber: 2, sodium: 420, chol: 380, diff: 2, prep: 8, cook: 10, tags: ['omelette','cheesy'], ings: ['Whole Egg','Mushrooms','Mozzarella Light','Fresh Thyme','Olive Oil'], steps: ['Saute mushrooms','Beat eggs','Pour into pan','Add mushrooms cheese','Fold and serve'] },
  { name: 'Berry Overnight Oats', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 350, p: 16, c: 52, f: 12, cal: 380, fiber: 8, sodium: 65, chol: 0, diff: 1, prep: 5, cook: 0, tags: ['meal-prep','overnight'], ings: ['Oats','Almond Milk','Mixed Berries','Chia Seeds','Maple Syrup'], steps: ['Combine oats milk','Add chia syrup','Refrigerate overnight','Top with berries','Enjoy cold or warm'] },
  { name: 'Eggs Benedict Light', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 320, p: 24, c: 28, f: 20, cal: 385, fiber: 3, sodium: 680, chol: 390, diff: 3, prep: 15, cook: 15, tags: ['eggs-benedict','brunch'], ings: ['Whole Egg','Whole Wheat Bread','Turkey Breast','Greek Yogurt','Lemon','Fresh Dill'], steps: ['Poach eggs','Toast bread','Layer turkey','Place egg on top','Drizzle yogurt sauce'] },
  { name: 'Nut Butter Banana Toast', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 220, p: 14, c: 42, f: 16, cal: 365, fiber: 6, sodium: 180, chol: 0, diff: 1, prep: 5, cook: 2, tags: ['toast','quick'], ings: ['Whole Wheat Bread','Almond Butter','Banana','Chia Seeds','Honey'], steps: ['Toast bread','Spread almond butter','Top with banana','Sprinkle chia','Drizzle honey'] },
  { name: 'Shakshuka', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 380, p: 22, c: 25, f: 18, cal: 345, fiber: 5, sodium: 620, chol: 370, diff: 2, prep: 10, cook: 20, tags: ['shakshuka','middle-eastern'], ings: ['Whole Egg','Tomato','Bell Pepper Red','Onion','Cumin','Feta Cheese'], steps: ['Saute onion peppers','Add tomatoes cumin','Simmer 10 min','Create wells add eggs','Cover cook until set'] },
  { name: 'Breakfast Grain Bowl', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 400, p: 20, c: 55, f: 14, cal: 425, fiber: 8, sodium: 120, chol: 185, diff: 2, prep: 10, cook: 20, tags: ['grain-bowl','hearty'], ings: ['Farro','Whole Egg','Avocado','Arugula','Cherry Tomatoes','Olive Oil'], steps: ['Cook farro','Fry egg','Arrange arugula','Add farro tomatoes','Top with egg avocado'] },
  { name: 'Cinnamon Apple Oatmeal', cat: 'BREAKFAST', goal: 'MAINTENANCE', weight: 380, p: 12, c: 58, f: 10, cal: 365, fiber: 8, sodium: 25, chol: 0, diff: 1, prep: 5, cook: 12, tags: ['oatmeal','autumn'], ings: ['Oats','Apple','Almond Milk','Cinnamon','Walnuts','Maple Syrup'], steps: ['Cook oats with apple','Add cinnamon','Transfer to bowl','Top with walnuts','Drizzle syrup'] },
  // LUNCH - MUSCLE GAIN (17)
  { name: 'Grilled Chicken Rice Bowl', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 500, p: 52, c: 58, f: 16, cal: 580, fiber: 6, sodium: 420, chol: 125, diff: 2, prep: 10, cook: 25, tags: ['chicken','rice'], ings: ['Chicken Breast','Brown Rice','Broccoli','Olive Oil','Garlic','Lemon'], steps: ['Season grill chicken','Cook rice','Steam broccoli','Slice chicken','Assemble with lemon'] },
  { name: 'Salmon Quinoa Power Bowl', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 480, p: 45, c: 48, f: 22, cal: 565, fiber: 7, sodium: 380, chol: 85, diff: 2, prep: 10, cook: 20, tags: ['salmon','quinoa'], ings: ['Salmon Fillet','Quinoa','Spinach','Avocado','Cherry Tomatoes','Lemon'], steps: ['Bake salmon 400F 15 min','Cook quinoa','Arrange spinach','Add quinoa salmon','Top with avocado'] },
  { name: 'Turkey Meatball Pasta', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 520, p: 48, c: 62, f: 18, cal: 600, fiber: 8, sodium: 680, chol: 145, diff: 2, prep: 15, cook: 25, tags: ['turkey','pasta'], ings: ['Ground Turkey','Whole Wheat Pasta','Marinara Sauce','Parmesan Cheese','Fresh Basil','Garlic'], steps: ['Form turkey meatballs','Bake 400F 20 min','Cook pasta','Heat marinara','Combine top with cheese'] },
  { name: 'Beef Stir Fry Rice', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 480, p: 44, c: 55, f: 20, cal: 570, fiber: 5, sodium: 720, chol: 95, diff: 2, prep: 15, cook: 15, tags: ['beef','asian'], ings: ['Beef Sirloin','Brown Rice','Broccoli','Bell Pepper Red','Soy Sauce','Sesame Oil'], steps: ['Slice beef thin','Stir-fry 2-3 min','Add vegetables','Season with soy','Serve over rice'] },
  { name: 'Chicken Burrito Bowl', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 520, p: 50, c: 52, f: 18, cal: 565, fiber: 12, sodium: 580, chol: 125, diff: 2, prep: 15, cook: 20, tags: ['mexican','burrito'], ings: ['Chicken Breast','Brown Rice','Black Beans','Avocado','Salsa','Romaine Lettuce'], steps: ['Grill seasoned chicken','Cook rice warm beans','Dice avocado','Layer all ingredients','Top with salsa'] },
  { name: 'Tuna Steak Salad', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 420, p: 48, c: 18, f: 22, cal: 455, fiber: 6, sodium: 380, chol: 65, diff: 2, prep: 10, cook: 8, tags: ['tuna','seared'], ings: ['Tuna Steak','Mixed Greens','Avocado','Cherry Tomatoes','Olive Oil','Sesame Seeds'], steps: ['Sear tuna 2 min per side','Arrange greens','Slice tuna','Add avocado tomatoes','Top with sesame'] },
  { name: 'BBQ Chicken Sweet Potato', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 480, p: 46, c: 58, f: 14, cal: 540, fiber: 8, sodium: 620, chol: 125, diff: 2, prep: 10, cook: 35, tags: ['bbq','comfort'], ings: ['Chicken Breast','Sweet Potato','Tomato Paste','Honey','Green Beans'], steps: ['Bake sweet potato 30 min','Make BBQ sauce','Grill chicken with sauce','Split potato open','Top with chicken'] },
  { name: 'Shrimp Fried Rice', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 450, p: 42, c: 55, f: 16, cal: 530, fiber: 4, sodium: 820, chol: 220, diff: 2, prep: 10, cook: 15, tags: ['shrimp','fried-rice'], ings: ['Shrimp','Brown Rice','Whole Egg','Carrot','Green Beans','Soy Sauce'], steps: ['Cook shrimp set aside','Scramble egg','Add rice stir-fry','Add vegetables','Return shrimp season'] },
  { name: 'Lamb Gyro Bowl', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 480, p: 44, c: 45, f: 24, cal: 565, fiber: 6, sodium: 720, chol: 110, diff: 2, prep: 15, cook: 20, tags: ['lamb','greek'], ings: ['Lamb Leg','Brown Rice','Cucumber','Tomato','Red Onion','Greek Yogurt'], steps: ['Season grill lamb','Cook rice','Dice vegetables','Slice lamb','Assemble with tzatziki'] },
  { name: 'Bison Burger Bowl', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 420, p: 48, c: 28, f: 22, cal: 500, fiber: 5, sodium: 480, chol: 95, diff: 2, prep: 10, cook: 12, tags: ['bison','bunless'], ings: ['Bison','Sweet Potato','Mixed Greens','Avocado','Tomato','Dijon Mustard'], steps: ['Form bison patties','Grill 4-5 min per side','Bake sweet potato fries','Arrange greens','Top with patty'] },
  { name: 'Chicken Teriyaki Bowl', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 500, p: 48, c: 58, f: 16, cal: 565, fiber: 5, sodium: 780, chol: 125, diff: 2, prep: 10, cook: 18, tags: ['teriyaki','japanese'], ings: ['Chicken Breast','White Rice','Broccoli','Carrot','Soy Sauce','Honey'], steps: ['Make teriyaki sauce','Cook chicken in sauce','Steam vegetables','Cook rice','Assemble bowl'] },
  { name: 'Steak Fajita Bowl', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 480, p: 50, c: 45, f: 24, cal: 595, fiber: 8, sodium: 620, chol: 95, diff: 2, prep: 15, cook: 15, tags: ['fajita','tex-mex'], ings: ['Beef Sirloin','Brown Rice','Bell Pepper Red','Bell Pepper Green','Onion','Avocado'], steps: ['Slice steak thin','Sear on high heat','Saute peppers onions','Cook rice','Assemble with avocado'] },
  { name: 'Pork Tenderloin Plate', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 480, p: 46, c: 48, f: 18, cal: 535, fiber: 6, sodium: 420, chol: 110, diff: 2, prep: 10, cook: 25, tags: ['pork','lean'], ings: ['Pork Tenderloin','Sweet Potato','Brussels Sprouts','Olive Oil','Fresh Rosemary'], steps: ['Season pork with rosemary','Roast 400F 20 min','Roast vegetables','Slice pork','Plate together'] },
  { name: 'Chicken Shawarma Plate', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 500, p: 48, c: 52, f: 20, cal: 575, fiber: 6, sodium: 680, chol: 125, diff: 2, prep: 15, cook: 20, tags: ['shawarma','spiced'], ings: ['Chicken Breast','Brown Rice','Cucumber','Tomato','Hummus','Fresh Parsley'], steps: ['Marinate in spices','Grill until charred','Cook rice','Prepare vegetables','Serve with hummus'] },
  { name: 'Cod Fish Tacos', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 420, p: 42, c: 45, f: 18, cal: 505, fiber: 6, sodium: 520, chol: 85, diff: 2, prep: 15, cook: 12, tags: ['fish-tacos','fresh'], ings: ['Cod','Corn Tortilla','Cabbage','Avocado','Lime','Fresh Cilantro'], steps: ['Season cod','Grill 4-5 min per side','Warm tortillas','Shred cabbage','Assemble tacos'] },
  { name: 'Chicken Pasta Primavera', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 520, p: 48, c: 58, f: 18, cal: 580, fiber: 8, sodium: 480, chol: 125, diff: 2, prep: 15, cook: 20, tags: ['pasta','vegetables'], ings: ['Chicken Breast','Whole Wheat Pasta','Zucchini','Bell Pepper Red','Cherry Tomatoes','Olive Oil'], steps: ['Cook pasta','Grill slice chicken','Saute vegetables','Add tomatoes pasta','Toss with chicken'] },
  { name: 'Korean Beef Rice Bowl', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 480, p: 46, c: 55, f: 20, cal: 580, fiber: 5, sodium: 780, chol: 95, diff: 2, prep: 15, cook: 15, tags: ['korean','bulgogi'], ings: ['Lean Beef','White Rice','Carrot','Spinach','Soy Sauce','Sesame Oil'], steps: ['Marinate beef','Cook quickly','Prepare rice','Saute vegetables','Assemble bibimbap style'] },
  // LUNCH - WEIGHT LOSS (17)
  { name: 'Mediterranean Chicken Salad', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 380, p: 38, c: 18, f: 14, cal: 345, fiber: 5, sodium: 520, chol: 95, diff: 1, prep: 15, cook: 12, tags: ['mediterranean','fresh'], ings: ['Chicken Breast','Mixed Greens','Cucumber','Cherry Tomatoes','Feta Cheese','Olive Oil'], steps: ['Grill chicken','Chop vegetables','Arrange greens','Top with chicken','Add feta drizzle oil'] },
  { name: 'Tuna Stuffed Avocado', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 320, p: 32, c: 12, f: 18, cal: 330, fiber: 8, sodium: 420, chol: 45, diff: 1, prep: 10, cook: 0, tags: ['tuna','no-cook'], ings: ['Tuna Steak','Avocado','Red Onion','Lemon','Fresh Cilantro'], steps: ['Flake tuna','Halve avocados','Mix tuna with onion','Fill avocado halves','Garnish with cilantro'] },
  { name: 'Turkey Lettuce Wraps', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 320, p: 35, c: 15, f: 12, cal: 305, fiber: 4, sodium: 580, chol: 85, diff: 1, prep: 10, cook: 12, tags: ['lettuce-wrap','low-carb'], ings: ['Ground Turkey','Romaine Lettuce','Carrot','Green Beans','Soy Sauce','Ginger Fresh'], steps: ['Brown turkey','Add ginger soy','Shred carrots','Separate lettuce','Fill and serve'] },
  { name: 'Shrimp Zoodle Bowl', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 350, p: 34, c: 14, f: 10, cal: 280, fiber: 4, sodium: 620, chol: 180, diff: 2, prep: 15, cook: 10, tags: ['zoodles','low-carb'], ings: ['Shrimp','Zucchini','Cherry Tomatoes','Garlic','Olive Oil','Fresh Basil'], steps: ['Spiralize zucchini','Saute shrimp with garlic','Add tomatoes','Toss with zoodles','Garnish with basil'] },
  { name: 'Grilled Fish Tacos Light', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 320, p: 32, c: 22, f: 12, cal: 320, fiber: 5, sodium: 480, chol: 65, diff: 2, prep: 10, cook: 10, tags: ['fish-tacos','light'], ings: ['Tilapia','Corn Tortilla','Cabbage','Lime','Fresh Cilantro','Hot Sauce'], steps: ['Season grill fish','Shred cabbage','Warm small tortillas','Assemble tacos','Top with lime cilantro'] },
  { name: 'Chicken Cauliflower Rice', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 400, p: 40, c: 15, f: 14, cal: 345, fiber: 5, sodium: 420, chol: 95, diff: 2, prep: 10, cook: 15, tags: ['cauliflower-rice','keto'], ings: ['Chicken Breast','Cauliflower','Bell Pepper Red','Onion','Olive Oil','Garlic'], steps: ['Rice cauliflower','Grill dice chicken','Saute cauliflower rice','Add peppers onion','Top with chicken'] },
  { name: 'Egg Salad Lettuce Cups', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 280, p: 28, c: 8, f: 18, cal: 305, fiber: 2, sodium: 480, chol: 420, diff: 1, prep: 15, cook: 12, tags: ['egg-salad','quick'], ings: ['Whole Egg','Greek Yogurt','Dijon Mustard','Celery','Romaine Lettuce'], steps: ['Hard boil eggs','Chop mix with yogurt','Add mustard celery','Separate lettuce','Spoon into cups'] },
  { name: 'Greek Chicken Salad', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 380, p: 36, c: 16, f: 16, cal: 350, fiber: 4, sodium: 620, chol: 95, diff: 1, prep: 15, cook: 12, tags: ['greek','feta'], ings: ['Chicken Breast','Cucumber','Cherry Tomatoes','Red Onion','Feta Cheese','Olive Oil'], steps: ['Grill chicken','Dice vegetables','Slice chicken','Combine all','Crumble feta'] },
  { name: 'Cod with Roasted Veggies', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 400, p: 35, c: 22, f: 8, cal: 300, fiber: 6, sodium: 380, chol: 65, diff: 2, prep: 15, cook: 20, tags: ['cod','roasted'], ings: ['Cod','Asparagus','Cherry Tomatoes','Lemon','Olive Oil','Fresh Thyme'], steps: ['Roast vegetables 15 min','Add seasoned cod','Bake 12 min more','Squeeze lemon','Garnish with thyme'] },
  { name: 'Asian Chicken Salad', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 380, p: 34, c: 20, f: 14, cal: 340, fiber: 5, sodium: 620, chol: 95, diff: 1, prep: 15, cook: 12, tags: ['asian','crunchy'], ings: ['Chicken Breast','Cabbage','Carrot','Green Beans','Sesame Oil','Soy Sauce'], steps: ['Grill chicken','Shred cabbage carrot','Make sesame dressing','Slice chicken','Toss all together'] },
  { name: 'Veggie Stuffed Peppers', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 350, p: 22, c: 28, f: 10, cal: 290, fiber: 7, sodium: 420, chol: 15, diff: 2, prep: 15, cook: 30, tags: ['stuffed-peppers','vegetarian'], ings: ['Bell Pepper Red','Quinoa','Black Beans','Tomato','Feta Cheese','Cumin'], steps: ['Halve peppers seed','Mix quinoa beans','Add tomatoes cumin','Stuff peppers','Bake 25 min add feta'] },
  { name: 'Cucumber Tuna Boats', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 280, p: 30, c: 10, f: 12, cal: 265, fiber: 2, sodium: 480, chol: 45, diff: 1, prep: 10, cook: 0, tags: ['cucumber','refreshing'], ings: ['Tuna Steak','Cucumber','Greek Yogurt','Dijon Mustard','Fresh Dill'], steps: ['Halve cucumbers','Scoop out seeds','Mix tuna yogurt mustard','Fill boats','Garnish with dill'] },
  { name: 'Clean Chicken Soup', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 450, p: 32, c: 22, f: 8, cal: 285, fiber: 4, sodium: 680, chol: 75, diff: 2, prep: 15, cook: 25, tags: ['soup','comforting'], ings: ['Chicken Breast','Chicken Broth','Carrot','Celery','Onion','Fresh Parsley'], steps: ['Simmer broth with veggies','Add chicken poach','Cook until done','Shred chicken','Garnish with parsley'] },
  { name: 'Shrimp Cucumber Salad', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 350, p: 32, c: 12, f: 10, cal: 265, fiber: 3, sodium: 580, chol: 180, diff: 1, prep: 15, cook: 5, tags: ['shrimp','light'], ings: ['Shrimp','Cucumber','Red Onion','Fresh Dill','Lemon','Olive Oil'], steps: ['Cook shrimp 3 min','Slice cucumber','Slice red onion','Combine with lemon','Drizzle oil add dill'] },
  { name: 'Turkey Zucchini Boats', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 380, p: 35, c: 18, f: 14, cal: 335, fiber: 4, sodium: 520, chol: 85, diff: 2, prep: 15, cook: 25, tags: ['zucchini-boats','stuffed'], ings: ['Ground Turkey','Zucchini','Marinara Sauce','Mozzarella Light','Italian Seasoning'], steps: ['Halve zucchini scoop','Brown turkey seasoning','Add marinara','Fill zucchini','Top with cheese bake'] },
  { name: 'Salmon Salad Plate', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 380, p: 35, c: 14, f: 18, cal: 355, fiber: 5, sodium: 420, chol: 65, diff: 2, prep: 10, cook: 12, tags: ['salmon','omega-3'], ings: ['Salmon Fillet','Mixed Greens','Cucumber','Cherry Tomatoes','Lemon','Olive Oil'], steps: ['Bake salmon 12 min','Arrange greens','Add vegetables','Flake salmon over','Dress with lemon oil'] },
  { name: 'Chicken Veggie Stir Fry', cat: 'LUNCH', goal: 'WEIGHT_LOSS', weight: 400, p: 38, c: 18, f: 12, cal: 330, fiber: 5, sodium: 620, chol: 95, diff: 2, prep: 15, cook: 12, tags: ['stir-fry','quick'], ings: ['Chicken Breast','Broccoli','Bell Pepper Red','Snap Peas','Soy Sauce','Ginger Fresh'], steps: ['Slice chicken thin','Stir-fry on high','Add vegetables','Season with soy ginger','Serve immediately'] },
  // LUNCH - MAINTENANCE (16)
  { name: 'Buddha Bowl Classic', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 450, p: 28, c: 52, f: 18, cal: 480, fiber: 10, sodium: 380, chol: 0, diff: 2, prep: 20, cook: 20, tags: ['buddha-bowl','balanced'], ings: ['Chickpeas','Quinoa','Sweet Potato','Kale','Tahini','Lemon'], steps: ['Roast chickpeas sweet potato','Cook quinoa','Massage kale','Make tahini dressing','Assemble bowl'] },
  { name: 'Chicken Caesar Wrap', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 350, p: 35, c: 32, f: 18, cal: 425, fiber: 4, sodium: 680, chol: 95, diff: 1, prep: 10, cook: 12, tags: ['wrap','caesar'], ings: ['Chicken Breast','Whole Wheat Tortilla','Romaine Lettuce','Parmesan Cheese','Greek Yogurt'], steps: ['Grill slice chicken','Make yogurt dressing','Chop romaine','Add all to tortilla','Roll tightly'] },
  { name: 'Salmon Poke Bowl', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 420, p: 32, c: 48, f: 16, cal: 460, fiber: 5, sodium: 720, chol: 55, diff: 2, prep: 20, cook: 15, tags: ['poke','hawaiian'], ings: ['Salmon Fillet','White Rice','Cucumber','Avocado','Soy Sauce','Sesame Seeds'], steps: ['Cube fresh salmon','Cook sushi rice','Dice cucumber avocado','Marinate salmon briefly','Assemble bowl'] },
  { name: 'Turkey Club Wrap', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 320, p: 32, c: 38, f: 18, cal: 440, fiber: 5, sodium: 780, chol: 85, diff: 1, prep: 10, cook: 5, tags: ['wrap','club'], ings: ['Turkey Breast','Whole Wheat Tortilla','Avocado','Tomato','Romaine Lettuce'], steps: ['Warm tortilla','Layer turkey','Add avocado','Add tomato lettuce','Roll cut diagonally'] },
  { name: 'Falafel Power Wrap', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 380, p: 22, c: 52, f: 20, cal: 475, fiber: 10, sodium: 620, chol: 0, diff: 2, prep: 20, cook: 15, tags: ['falafel','vegetarian'], ings: ['Chickpeas','Whole Wheat Tortilla','Cucumber','Tomato','Tahini','Fresh Parsley'], steps: ['Blend chickpeas herbs','Bake falafel','Dice vegetables','Warm tortilla','Fill with falafel tahini'] },
  { name: 'Chicken Pesto Pasta', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 420, p: 38, c: 48, f: 20, cal: 520, fiber: 6, sodium: 520, chol: 95, diff: 2, prep: 10, cook: 18, tags: ['pasta','pesto'], ings: ['Chicken Breast','Whole Wheat Pasta','Pesto','Cherry Tomatoes','Parmesan Cheese'], steps: ['Cook pasta','Grill slice chicken','Toss pasta pesto','Add tomatoes','Top with chicken cheese'] },
  { name: 'Beef Taco Salad', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 400, p: 32, c: 28, f: 22, cal: 435, fiber: 8, sodium: 620, chol: 75, diff: 2, prep: 10, cook: 15, tags: ['taco','mexican'], ings: ['Lean Beef','Mixed Greens','Black Beans','Cherry Tomatoes','Avocado','Salsa'], steps: ['Brown beef season','Arrange greens','Add beans tomatoes','Top with beef','Add avocado salsa'] },
  { name: 'Veggie Panini', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 320, p: 18, c: 45, f: 20, cal: 430, fiber: 7, sodium: 580, chol: 25, diff: 2, prep: 15, cook: 12, tags: ['panini','grilled'], ings: ['Whole Wheat Bread','Zucchini','Eggplant','Bell Pepper Red','Mozzarella Light','Pesto'], steps: ['Grill vegetables','Spread pesto on bread','Layer vegetables cheese','Press in panini maker','Cook until golden'] },
  { name: 'Teriyaki Salmon Bowl', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 450, p: 34, c: 52, f: 14, cal: 470, fiber: 5, sodium: 720, chol: 65, diff: 2, prep: 10, cook: 18, tags: ['teriyaki','salmon'], ings: ['Salmon Fillet','Brown Rice','Broccoli','Carrot','Soy Sauce','Honey'], steps: ['Make teriyaki glaze','Bake salmon 12 min','Cook rice','Steam vegetables','Assemble bowl'] },
  { name: 'Chicken Quesadilla', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 320, p: 35, c: 32, f: 18, cal: 425, fiber: 4, sodium: 680, chol: 95, diff: 1, prep: 10, cook: 10, tags: ['quesadilla','cheesy'], ings: ['Chicken Breast','Whole Wheat Tortilla','Mozzarella Light','Bell Pepper Green','Onion'], steps: ['Shred cooked chicken','Saute peppers onion','Place tortilla in pan','Add chicken cheese veggies','Fold cook golden'] },
  { name: 'Tuna Nicoise Salad', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 400, p: 32, c: 25, f: 18, cal: 385, fiber: 5, sodium: 520, chol: 185, diff: 2, prep: 20, cook: 15, tags: ['nicoise','french'], ings: ['Tuna Steak','Whole Egg','Green Beans','Cherry Tomatoes','Olive Oil','Dijon Mustard'], steps: ['Sear tuna 2 min per side','Hard boil eggs','Blanch green beans','Arrange on platter','Drizzle vinaigrette'] },
  { name: 'Black Bean Burrito Bowl', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 450, p: 24, c: 58, f: 16, cal: 470, fiber: 14, sodium: 580, chol: 0, diff: 1, prep: 10, cook: 15, tags: ['burrito-bowl','fiber'], ings: ['Black Beans','Brown Rice','Avocado','Salsa','Romaine Lettuce','Lime'], steps: ['Cook rice','Warm beans','Prepare toppings','Layer in bowl','Squeeze lime over'] },
  { name: 'Shrimp Pad Thai', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 400, p: 30, c: 48, f: 14, cal: 435, fiber: 4, sodium: 820, chol: 145, diff: 3, prep: 20, cook: 15, tags: ['pad-thai','thai'], ings: ['Shrimp','Rice Noodles','Whole Egg','Carrot','Peanut Butter','Lime'], steps: ['Soak rice noodles','Scramble egg','Cook shrimp','Add noodles sauce','Top with peanuts'] },
  { name: 'Mediterranean Hummus Wrap', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 350, p: 22, c: 42, f: 18, cal: 415, fiber: 8, sodium: 620, chol: 15, diff: 1, prep: 10, cook: 0, tags: ['mediterranean','hummus'], ings: ['Whole Wheat Tortilla','Hummus','Cucumber','Tomato','Feta Cheese','Mixed Greens'], steps: ['Spread hummus on tortilla','Add vegetables','Crumble feta','Add greens','Roll tightly'] },
  { name: 'Chicken Noodle Soup', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 450, p: 30, c: 35, f: 10, cal: 350, fiber: 4, sodium: 780, chol: 75, diff: 2, prep: 15, cook: 25, tags: ['soup','comfort'], ings: ['Chicken Breast','Whole Wheat Pasta','Chicken Broth','Carrot','Celery','Fresh Thyme'], steps: ['Simmer broth aromatics','Add chicken poach','Cook pasta separately','Shred chicken','Combine with thyme'] },
  { name: 'Grilled Chicken Grain Bowl', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 450, p: 38, c: 48, f: 16, cal: 485, fiber: 8, sodium: 420, chol: 95, diff: 2, prep: 15, cook: 20, tags: ['grain-bowl','satisfying'], ings: ['Chicken Breast','Farro','Arugula','Cherry Tomatoes','Feta Cheese','Balsamic Vinegar'], steps: ['Cook farro','Grill chicken','Arrange arugula','Add farro tomatoes','Top with chicken feta'] },
  { name: 'Chicken Tikka Masala', cat: 'DINNER', goal: 'MUSCLE_GAIN', weight: 500, p: 46, c: 48, f: 22, cal: 570, fiber: 5, sodium: 720, chol: 125, diff: 2, prep: 20, cook: 25, tags: ['tikka-masala','indian'], ings: ['Chicken Breast','Brown Rice','Tomato Paste','Greek Yogurt','Curry Powder','Onion'], steps: ['Marinate chicken','Grill or bake','Make masala sauce','Simmer in sauce','Serve over rice'] },
  { name: 'Bison Steak Dinner', cat: 'DINNER', goal: 'MUSCLE_GAIN', weight: 480, p: 52, c: 35, f: 18, cal: 505, fiber: 6, sodium: 380, chol: 95, diff: 2, prep: 10, cook: 20, tags: ['bison','lean'], ings: ['Bison','Sweet Potato','Brussels Sprouts','Olive Oil','Garlic'], steps: ['Season bison','Grill 4 min per side','Roast brussels','Bake sweet potato','Plate with garlic'] },
  { name: 'Tuna Steak Teriyaki', cat: 'DINNER', goal: 'MUSCLE_GAIN', weight: 450, p: 48, c: 42, f: 16, cal: 500, fiber: 4, sodium: 720, chol: 65, diff: 2, prep: 10, cook: 12, tags: ['tuna','teriyaki'], ings: ['Tuna Steak','White Rice','Broccoli','Soy Sauce','Honey','Sesame Seeds'], steps: ['Make teriyaki glaze','Sear tuna 2 min side','Steam broccoli','Cook rice','Drizzle glaze add sesame'] },
  { name: 'Chicken Marsala', cat: 'DINNER', goal: 'MUSCLE_GAIN', weight: 480, p: 48, c: 45, f: 20, cal: 550, fiber: 4, sodium: 580, chol: 125, diff: 2, prep: 15, cook: 25, tags: ['marsala','mushroom'], ings: ['Chicken Breast','Whole Wheat Pasta','Mushrooms','Chicken Broth','Garlic','Fresh Thyme'], steps: ['Pound chicken thin','Saute until golden','Cook mushrooms','Add broth reduce','Serve over pasta'] },
  { name: 'Beef Kebab Plate', cat: 'DINNER', goal: 'MUSCLE_GAIN', weight: 500, p: 50, c: 48, f: 22, cal: 585, fiber: 6, sodium: 520, chol: 95, diff: 2, prep: 20, cook: 15, tags: ['kebab','grilled'], ings: ['Lean Beef','Brown Rice','Bell Pepper Red','Onion','Cucumber','Greek Yogurt'], steps: ['Cube marinate beef','Thread on skewers','Grill 10-12 min','Cook rice','Serve with yogurt'] },
  { name: 'Cod Piccata', cat: 'DINNER', goal: 'MUSCLE_GAIN', weight: 420, p: 42, c: 38, f: 16, cal: 460, fiber: 4, sodium: 580, chol: 85, diff: 2, prep: 10, cook: 15, tags: ['cod','lemon'], ings: ['Cod','Quinoa','Asparagus','Lemon','Olive Oil','Fresh Parsley'], steps: ['Season cod','Pan-sear in oil','Make lemon sauce','Cook quinoa','Roast asparagus plate'] },
  { name: 'Turkey Meatloaf', cat: 'DINNER', goal: 'MUSCLE_GAIN', weight: 450, p: 45, c: 35, f: 18, cal: 480, fiber: 5, sodium: 620, chol: 145, diff: 2, prep: 15, cook: 45, tags: ['meatloaf','comfort'], ings: ['Ground Turkey','Oats','Whole Egg','Onion','Tomato Paste','Italian Seasoning'], steps: ['Mix turkey oats egg','Form into loaf','Top with glaze','Bake 375F 40 min','Let rest slice'] },
  { name: 'Scallop Risotto', cat: 'DINNER', goal: 'MUSCLE_GAIN', weight: 450, p: 38, c: 52, f: 20, cal: 535, fiber: 3, sodium: 620, chol: 55, diff: 3, prep: 15, cook: 30, tags: ['scallops','elegant'], ings: ['Scallops','White Rice','Chicken Broth','Parmesan Cheese','Garlic','Fresh Parsley'], steps: ['Toast rice','Add broth gradually','Sear scallops golden','Finish with parmesan','Top with scallops'] },
  { name: 'Honey Garlic Chicken', cat: 'DINNER', goal: 'MUSCLE_GAIN', weight: 500, p: 48, c: 55, f: 16, cal: 555, fiber: 5, sodium: 680, chol: 125, diff: 2, prep: 10, cook: 25, tags: ['honey-garlic','asian'], ings: ['Chicken Breast','Brown Rice','Broccoli','Honey','Garlic','Soy Sauce'], steps: ['Make honey garlic sauce','Cook chicken in sauce','Steam broccoli','Cook rice','Serve with extra sauce'] },
  // DINNER - WEIGHT LOSS (17)
  { name: 'Grilled Chicken Plate', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 400, p: 45, c: 20, f: 12, cal: 365, fiber: 5, sodium: 420, chol: 125, diff: 1, prep: 10, cook: 15, tags: ['chicken','simple'], ings: ['Chicken Breast','Asparagus','Cherry Tomatoes','Olive Oil','Lemon','Fresh Rosemary'], steps: ['Season chicken rosemary','Grill 6-7 min per side','Roast asparagus','Add tomatoes','Finish with lemon'] },
  { name: 'Baked Salmon Veggies', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 420, p: 38, c: 18, f: 18, cal: 380, fiber: 6, sodium: 380, chol: 85, diff: 2, prep: 10, cook: 20, tags: ['salmon','sheet-pan'], ings: ['Salmon Fillet','Zucchini','Bell Pepper Red','Olive Oil','Garlic','Fresh Dill'], steps: ['Place salmon on pan','Surround with vegetables','Drizzle oil','Bake 400F 15-18 min','Garnish with dill'] },
  { name: 'Turkey Vegetable Stir Fry', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 400, p: 38, c: 22, f: 12, cal: 345, fiber: 6, sodium: 580, chol: 85, diff: 2, prep: 15, cook: 12, tags: ['turkey','stir-fry'], ings: ['Ground Turkey','Broccoli','Bell Pepper Green','Snap Peas','Soy Sauce','Ginger Fresh'], steps: ['Brown turkey in wok','Add vegetables','Stir-fry high heat','Add ginger soy','Serve immediately'] },
  { name: 'Lemon Herb Tilapia', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 380, p: 35, c: 15, f: 10, cal: 290, fiber: 4, sodium: 320, chol: 65, diff: 1, prep: 10, cook: 12, tags: ['tilapia','light'], ings: ['Tilapia','Asparagus','Lemon','Olive Oil','Fresh Thyme','Garlic'], steps: ['Season tilapia','Bake 400F 10-12 min','Roast asparagus','Squeeze lemon','Serve together'] },
  { name: 'Chicken Zoodle Bowl', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 400, p: 40, c: 14, f: 14, cal: 340, fiber: 4, sodium: 420, chol: 95, diff: 2, prep: 15, cook: 12, tags: ['zoodles','low-carb'], ings: ['Chicken Breast','Zucchini','Cherry Tomatoes','Pesto','Parmesan Cheese'], steps: ['Spiralize zucchini','Grill slice chicken','Saute zoodles briefly','Toss with pesto','Top with chicken cheese'] },
  { name: 'Shrimp Cauliflower Rice', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 400, p: 35, c: 16, f: 12, cal: 310, fiber: 5, sodium: 620, chol: 180, diff: 2, prep: 15, cook: 12, tags: ['shrimp','cauliflower'], ings: ['Shrimp','Cauliflower','Bell Pepper Red','Garlic','Sesame Oil','Soy Sauce'], steps: ['Rice cauliflower','Saute shrimp garlic','Cook cauliflower rice','Add peppers','Season combine'] },
  { name: 'Stuffed Chicken Breast', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 380, p: 42, c: 12, f: 16, cal: 355, fiber: 3, sodium: 520, chol: 125, diff: 2, prep: 15, cook: 25, tags: ['stuffed','elegant'], ings: ['Chicken Breast','Spinach','Feta Cheese','Garlic','Olive Oil','Lemon'], steps: ['Cut pocket in chicken','Stuff with spinach feta','Secure with toothpicks','Bake 375F 25 min','Serve with lemon'] },
  { name: 'Cod Roasted Vegetables', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 420, p: 36, c: 22, f: 10, cal: 320, fiber: 6, sodium: 380, chol: 65, diff: 2, prep: 15, cook: 20, tags: ['cod','mediterranean'], ings: ['Cod','Zucchini','Bell Pepper Red','Cherry Tomatoes','Olive Oil','Fresh Basil'], steps: ['Roast vegetables 15 min','Add seasoned cod','Bake 12 min more','Top with basil','Drizzle oil'] },
  { name: 'Turkey Lettuce Tacos', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 350, p: 35, c: 15, f: 14, cal: 325, fiber: 4, sodium: 520, chol: 85, diff: 1, prep: 10, cook: 12, tags: ['tacos','lettuce-wrap'], ings: ['Ground Turkey','Romaine Lettuce','Tomato','Avocado','Salsa','Cumin'], steps: ['Season brown turkey','Separate lettuce','Dice tomato avocado','Fill lettuce','Top with salsa'] },
  { name: 'Grilled Shrimp Salad', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 380, p: 32, c: 16, f: 14, cal: 315, fiber: 5, sodium: 520, chol: 180, diff: 1, prep: 15, cook: 8, tags: ['shrimp','salad'], ings: ['Shrimp','Mixed Greens','Avocado','Cherry Tomatoes','Cucumber','Olive Oil'], steps: ['Season grill shrimp','Arrange greens','Add vegetables','Top with shrimp','Dress with oil lemon'] },
  { name: 'Balsamic Chicken', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 400, p: 42, c: 18, f: 12, cal: 345, fiber: 4, sodium: 420, chol: 125, diff: 2, prep: 10, cook: 20, tags: ['balsamic','italian'], ings: ['Chicken Breast','Balsamic Vinegar','Cherry Tomatoes','Spinach','Garlic','Olive Oil'], steps: ['Sear chicken','Add balsamic tomatoes','Simmer 15 min','Wilt spinach','Serve with sauce'] },
  { name: 'Asian Salmon Bowl', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 400, p: 35, c: 20, f: 16, cal: 360, fiber: 5, sodium: 620, chol: 65, diff: 2, prep: 15, cook: 15, tags: ['salmon','asian'], ings: ['Salmon Fillet','Cauliflower','Broccoli','Soy Sauce','Ginger Fresh','Sesame Seeds'], steps: ['Bake salmon soy ginger','Rice cauliflower','Steam broccoli','Assemble bowl','Top with sesame'] },
  { name: 'Herb Crusted Pork', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 400, p: 40, c: 18, f: 14, cal: 355, fiber: 5, sodium: 420, chol: 95, diff: 2, prep: 10, cook: 20, tags: ['pork','herbs'], ings: ['Pork Tenderloin','Fresh Rosemary','Fresh Thyme','Asparagus','Garlic','Olive Oil'], steps: ['Coat pork with herbs','Roast 400F 18-20 min','Roast asparagus','Let pork rest','Slice and serve'] },
  { name: 'Mediterranean Fish', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 400, p: 35, c: 18, f: 14, cal: 335, fiber: 4, sodium: 480, chol: 65, diff: 2, prep: 15, cook: 15, tags: ['fish','olives'], ings: ['Cod','Cherry Tomatoes','Cucumber','Red Onion','Feta Cheese','Olive Oil'], steps: ['Bake cod with tomatoes','Dice cucumber onion','Make Greek salad','Plate fish over salad','Crumble feta top'] },
  { name: 'Chicken Vegetable Soup', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 450, p: 35, c: 22, f: 8, cal: 300, fiber: 5, sodium: 680, chol: 75, diff: 2, prep: 15, cook: 25, tags: ['soup','healthy'], ings: ['Chicken Breast','Chicken Broth','Carrot','Celery','Zucchini','Fresh Thyme'], steps: ['Simmer broth veggies','Add chicken poach','Shred chicken','Return to soup','Season with thyme'] },
  { name: 'Garlic Butter Scallops', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 350, p: 30, c: 15, f: 14, cal: 305, fiber: 4, sodium: 520, chol: 55, diff: 2, prep: 10, cook: 10, tags: ['scallops','garlic'], ings: ['Scallops','Asparagus','Garlic','Olive Oil','Lemon','Fresh Parsley'], steps: ['Pat scallops dry','Sear 2 min per side','Add garlic to pan','Roast asparagus','Serve with lemon'] },
  { name: 'Egg Roll Bowl', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 400, p: 32, c: 18, f: 14, cal: 325, fiber: 5, sodium: 680, chol: 85, diff: 1, prep: 10, cook: 15, tags: ['egg-roll','asian'], ings: ['Ground Turkey','Cabbage','Carrot','Soy Sauce','Sesame Oil','Ginger Fresh'], steps: ['Brown turkey','Add shredded cabbage','Add julienned carrots','Season soy ginger','Drizzle sesame'] },
  // DINNER - MAINTENANCE (16)
  { name: 'Herb Roasted Chicken', cat: 'DINNER', goal: 'MAINTENANCE', weight: 450, p: 42, c: 35, f: 18, cal: 470, fiber: 5, sodium: 480, chol: 125, diff: 2, prep: 15, cook: 35, tags: ['roasted','classic'], ings: ['Chicken Breast','White Potato','Green Beans','Olive Oil','Fresh Rosemary','Garlic'], steps: ['Season chicken herbs','Roast with potatoes','Steam green beans','Let chicken rest','Serve family style'] },
  { name: 'Salmon Teriyaki', cat: 'DINNER', goal: 'MAINTENANCE', weight: 450, p: 35, c: 48, f: 16, cal: 475, fiber: 4, sodium: 720, chol: 65, diff: 2, prep: 10, cook: 18, tags: ['teriyaki','asian'], ings: ['Salmon Fillet','Brown Rice','Broccoli','Soy Sauce','Honey','Ginger Fresh'], steps: ['Make teriyaki sauce','Bake salmon 15 min','Cook brown rice','Steam broccoli','Glaze salmon serve'] },
  { name: 'Beef Tacos', cat: 'DINNER', goal: 'MAINTENANCE', weight: 400, p: 32, c: 38, f: 20, cal: 460, fiber: 6, sodium: 620, chol: 75, diff: 1, prep: 15, cook: 15, tags: ['tacos','family'], ings: ['Lean Beef','Corn Tortilla','Tomato','Romaine Lettuce','Avocado','Salsa'], steps: ['Season brown beef','Warm tortillas','Prep toppings','Assemble tacos','Serve with lime'] },
  { name: 'Pasta Primavera', cat: 'DINNER', goal: 'MAINTENANCE', weight: 420, p: 22, c: 58, f: 16, cal: 465, fiber: 8, sodium: 420, chol: 15, diff: 2, prep: 15, cook: 18, tags: ['pasta','vegetarian'], ings: ['Whole Wheat Pasta','Zucchini','Bell Pepper Red','Cherry Tomatoes','Parmesan Cheese','Olive Oil'], steps: ['Cook pasta al dente','Saute vegetables','Toss with pasta','Add parmesan','Drizzle oil'] },
  { name: 'Chicken Stir Fry', cat: 'DINNER', goal: 'MAINTENANCE', weight: 450, p: 38, c: 45, f: 16, cal: 475, fiber: 5, sodium: 680, chol: 95, diff: 2, prep: 15, cook: 15, tags: ['stir-fry','quick'], ings: ['Chicken Breast','Brown Rice','Broccoli','Bell Pepper Red','Soy Sauce','Sesame Oil'], steps: ['Slice chicken thin','Stir-fry high heat','Add vegetables','Season with soy','Serve over rice'] },
  { name: 'Pork Chops Apples', cat: 'DINNER', goal: 'MAINTENANCE', weight: 450, p: 38, c: 42, f: 18, cal: 480, fiber: 5, sodium: 420, chol: 95, diff: 2, prep: 10, cook: 25, tags: ['pork','autumn'], ings: ['Pork Tenderloin','Apple','Sweet Potato','Olive Oil','Fresh Thyme','Cinnamon'], steps: ['Sear pork chops','Saute apple slices','Roast sweet potato','Let pork rest','Plate with apples'] },
  { name: 'Fish and Chips Baked', cat: 'DINNER', goal: 'MAINTENANCE', weight: 420, p: 35, c: 48, f: 16, cal: 475, fiber: 5, sodium: 520, chol: 65, diff: 2, prep: 15, cook: 25, tags: ['fish-chips','british'], ings: ['Cod','White Potato','Whole Egg','Oats','Lemon','Fresh Parsley'], steps: ['Cut potato wedges','Bake potatoes 20 min','Coat cod in crumbs','Bake cod 12 min','Serve with lemon'] },
  { name: 'Chicken Fajitas', cat: 'DINNER', goal: 'MAINTENANCE', weight: 450, p: 38, c: 42, f: 18, cal: 480, fiber: 6, sodium: 580, chol: 95, diff: 2, prep: 15, cook: 15, tags: ['fajitas','sizzling'], ings: ['Chicken Breast','Whole Wheat Tortilla','Bell Pepper Red','Bell Pepper Green','Onion','Avocado'], steps: ['Slice chicken veggies','Cook on high heat','Warm tortillas','Assemble fajitas','Top with avocado'] },
  { name: 'Shrimp Risotto', cat: 'DINNER', goal: 'MAINTENANCE', weight: 420, p: 32, c: 52, f: 16, cal: 480, fiber: 3, sodium: 620, chol: 145, diff: 3, prep: 15, cook: 30, tags: ['risotto','creamy'], ings: ['Shrimp','White Rice','Chicken Broth','Parmesan Cheese','Garlic','Fresh Parsley'], steps: ['Toast rice','Add broth gradually','Saute shrimp separately','Fold into risotto','Top with parmesan'] },
  { name: 'Lamb Curry', cat: 'DINNER', goal: 'MAINTENANCE', weight: 480, p: 38, c: 48, f: 22, cal: 535, fiber: 5, sodium: 680, chol: 95, diff: 2, prep: 20, cook: 35, tags: ['curry','indian'], ings: ['Lamb Leg','Brown Rice','Tomato Paste','Coconut Milk','Curry Powder','Onion'], steps: ['Brown lamb pieces','Saute onions','Add tomatoes spices','Simmer with coconut','Serve over rice'] },
  { name: 'Turkey Burger Plate', cat: 'DINNER', goal: 'MAINTENANCE', weight: 420, p: 38, c: 42, f: 18, cal: 480, fiber: 5, sodium: 580, chol: 115, diff: 1, prep: 10, cook: 15, tags: ['burger','classic'], ings: ['Ground Turkey','Whole Wheat Bread','Sweet Potato','Romaine Lettuce','Tomato','Avocado'], steps: ['Form turkey patties','Grill 5-6 min per side','Bake sweet potato fries','Toast bun','Assemble with toppings'] },
  { name: 'Miso Glazed Salmon', cat: 'DINNER', goal: 'MAINTENANCE', weight: 420, p: 35, c: 42, f: 18, cal: 465, fiber: 4, sodium: 780, chol: 65, diff: 2, prep: 10, cook: 15, tags: ['miso','japanese'], ings: ['Salmon Fillet','White Rice','Broccoli','Miso Paste','Honey','Sesame Seeds'], steps: ['Make miso glaze','Coat salmon','Broil 8-10 min','Steam broccoli','Serve over rice'] },
  { name: 'Stuffed Bell Peppers', cat: 'DINNER', goal: 'MAINTENANCE', weight: 450, p: 32, c: 45, f: 18, cal: 470, fiber: 8, sodium: 580, chol: 75, diff: 2, prep: 20, cook: 35, tags: ['stuffed','comfort'], ings: ['Lean Beef','Bell Pepper Red','Brown Rice','Marinara Sauce','Mozzarella Light','Italian Seasoning'], steps: ['Cut tops off peppers','Mix beef rice sauce','Stuff peppers','Bake 30 min','Top with cheese'] },
  { name: 'Chicken Cacciatore', cat: 'DINNER', goal: 'MAINTENANCE', weight: 480, p: 42, c: 38, f: 18, cal: 480, fiber: 5, sodium: 620, chol: 125, diff: 2, prep: 15, cook: 35, tags: ['cacciatore','braised'], ings: ['Chicken Breast','Tomato','Bell Pepper Red','Onion','Olive Oil','Italian Seasoning'], steps: ['Brown chicken','Saute peppers onion','Add tomatoes herbs','Simmer 25 min','Serve over pasta'] },
  { name: 'Beef Vegetable Stew', cat: 'DINNER', goal: 'MAINTENANCE', weight: 500, p: 38, c: 42, f: 16, cal: 460, fiber: 6, sodium: 680, chol: 75, diff: 2, prep: 20, cook: 45, tags: ['stew','hearty'], ings: ['Lean Beef','White Potato','Carrot','Onion','Chicken Broth','Fresh Thyme'], steps: ['Brown beef cubes','Add onions','Add broth vegetables','Simmer 40 min','Season with thyme'] },
  { name: 'Lemon Garlic Chicken', cat: 'DINNER', goal: 'MAINTENANCE', weight: 450, p: 42, c: 38, f: 16, cal: 465, fiber: 5, sodium: 420, chol: 125, diff: 2, prep: 10, cook: 25, tags: ['lemon','classic'], ings: ['Chicken Breast','Brown Rice','Asparagus','Lemon','Garlic','Olive Oil'], steps: ['Marinate chicken','Roast 400F 20 min','Cook rice','Roast asparagus','Squeeze lemon serve'] },
  // SNACK - MUSCLE GAIN (17)
  { name: 'Protein Shake Classic', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 400, p: 35, c: 25, f: 8, cal: 310, fiber: 3, sodium: 180, chol: 30, diff: 1, prep: 5, cook: 0, tags: ['shake','post-workout'], ings: ['Whey Protein','Banana','Almond Milk','Peanut Butter'], steps: ['Add all to blender','Blend until smooth','Add ice if desired','Pour into shaker','Drink within 30 min'] },
  { name: 'Greek Yogurt Parfait', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 300, p: 25, c: 35, f: 8, cal: 310, fiber: 4, sodium: 80, chol: 10, diff: 1, prep: 5, cook: 0, tags: ['parfait','layered'], ings: ['Greek Yogurt','Oats','Mixed Berries','Honey','Almonds'], steps: ['Layer yogurt','Add granola','Add berries','Repeat layers','Top with honey almonds'] },
  { name: 'Cottage Cheese Bowl', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 280, p: 28, c: 20, f: 8, cal: 265, fiber: 2, sodium: 420, chol: 20, diff: 1, prep: 3, cook: 0, tags: ['cottage-cheese','simple'], ings: ['Cottage Cheese','Pineapple','Almonds'], steps: ['Add cottage cheese','Top with pineapple','Sprinkle almonds','Mix if desired','Enjoy immediately'] },
  { name: 'Protein Energy Balls', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 150, p: 20, c: 28, f: 14, cal: 315, fiber: 4, sodium: 120, chol: 0, diff: 2, prep: 15, cook: 0, tags: ['energy-balls','portable'], ings: ['Oats','Peanut Butter','Honey','Whey Protein','Chia Seeds'], steps: ['Mix all ingredients','Roll into balls','Refrigerate 30 min','Store in container','Grab and go'] },
  { name: 'Tuna Cucumber Bites', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 200, p: 25, c: 8, f: 10, cal: 220, fiber: 2, sodium: 380, chol: 35, diff: 1, prep: 10, cook: 0, tags: ['tuna','low-carb'], ings: ['Tuna Steak','Cucumber','Greek Yogurt','Dijon Mustard'], steps: ['Mix tuna yogurt mustard','Slice cucumber thick','Top each with tuna','Garnish with dill','Serve chilled'] },
  { name: 'Hard Boiled Eggs', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 150, p: 18, c: 2, f: 15, cal: 215, fiber: 0, sodium: 280, chol: 560, diff: 1, prep: 2, cook: 12, tags: ['eggs','simple'], ings: ['Whole Egg','Hot Sauce'], steps: ['Boil eggs 10-12 min','Cool in ice bath','Peel eggs','Season with salt','Add hot sauce'] },
  { name: 'Beef Jerky Mix', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 100, p: 22, c: 8, f: 6, cal: 175, fiber: 2, sodium: 680, chol: 45, diff: 1, prep: 2, cook: 0, tags: ['jerky','savory'], ings: ['Lean Beef','Almonds'], steps: ['Portion beef jerky','Add handful almonds','Mix together','Pack for later','Enjoy on go'] },
  { name: 'Protein Banana Ice Cream', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 300, p: 28, c: 45, f: 6, cal: 345, fiber: 5, sodium: 150, chol: 25, diff: 1, prep: 5, cook: 0, tags: ['ice-cream','frozen'], ings: ['Banana','Whey Protein','Almond Milk','Peanut Butter'], steps: ['Freeze banana chunks','Blend with protein milk','Add peanut butter','Blend until creamy','Serve immediately'] },
  { name: 'Turkey Roll Ups', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 180, p: 28, c: 6, f: 10, cal: 225, fiber: 1, sodium: 580, chol: 65, diff: 1, prep: 5, cook: 0, tags: ['turkey','roll-ups'], ings: ['Turkey Breast','Avocado','Dijon Mustard'], steps: ['Lay out turkey','Spread mustard','Add avocado slice','Roll up tightly','Secure with toothpick'] },
  { name: 'Edamame Bowl', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 200, p: 18, c: 14, f: 8, cal: 200, fiber: 6, sodium: 380, chol: 0, diff: 1, prep: 2, cook: 5, tags: ['edamame','plant-protein'], ings: ['Edamame','Sesame Seeds','Soy Sauce'], steps: ['Steam edamame','Sprinkle sea salt','Add sesame seeds','Drizzle soy sauce','Eat from pods'] },
  { name: 'Chocolate Protein Mug Cake', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 180, p: 25, c: 22, f: 8, cal: 260, fiber: 3, sodium: 280, chol: 95, diff: 1, prep: 3, cook: 2, tags: ['mug-cake','chocolate'], ings: ['Whey Protein','Whole Egg','Banana','Cocoa Powder'], steps: ['Mash banana in mug','Add egg protein','Mix in cocoa','Microwave 90 sec','Let cool slightly'] },
  { name: 'Salmon Cream Cheese Bites', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 150, p: 20, c: 8, f: 12, cal: 220, fiber: 1, sodium: 520, chol: 40, diff: 1, prep: 8, cook: 0, tags: ['salmon','elegant'], ings: ['Salmon Fillet','Cottage Cheese','Cucumber','Fresh Dill'], steps: ['Slice cucumber rounds','Top with cottage cheese','Add salmon piece','Garnish with dill','Serve chilled'] },
  { name: 'Almond Butter Apple', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 220, p: 10, c: 32, f: 18, cal: 325, fiber: 6, sodium: 5, chol: 0, diff: 1, prep: 3, cook: 0, tags: ['apple','simple'], ings: ['Apple','Almond Butter','Cinnamon'], steps: ['Slice apple','Spread almond butter','Sprinkle cinnamon','Arrange on plate','Enjoy fresh'] },
  { name: 'Chickpea Snack Bowl', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 200, p: 14, c: 35, f: 10, cal: 285, fiber: 8, sodium: 380, chol: 0, diff: 1, prep: 5, cook: 20, tags: ['chickpeas','crunchy'], ings: ['Chickpeas','Olive Oil','Paprika','Cumin'], steps: ['Drain dry chickpeas','Toss with oil spices','Roast 400F 20 min','Shake halfway','Cool before eating'] },
  { name: 'Protein Oat Bars', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 120, p: 18, c: 28, f: 12, cal: 290, fiber: 4, sodium: 120, chol: 0, diff: 2, prep: 15, cook: 0, tags: ['bars','no-bake'], ings: ['Oats','Whey Protein','Peanut Butter','Honey','Almonds'], steps: ['Mix oats protein','Add peanut butter honey','Press into pan','Refrigerate 2 hours','Cut into bars'] },
  { name: 'Shrimp Cocktail', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 200, p: 28, c: 8, f: 2, cal: 165, fiber: 1, sodium: 620, chol: 180, diff: 1, prep: 5, cook: 5, tags: ['shrimp','elegant'], ings: ['Shrimp','Tomato Paste','Lemon','Hot Sauce'], steps: ['Cook shrimp until pink','Chill in ice bath','Make cocktail sauce','Arrange on platter','Serve with lemon'] },
  { name: 'Beef Cheese Roll', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 150, p: 22, c: 4, f: 14, cal: 230, fiber: 0, sodium: 580, chol: 65, diff: 1, prep: 5, cook: 0, tags: ['beef','keto'], ings: ['Lean Beef','Mozzarella Light','Dijon Mustard'], steps: ['Lay out beef slices','Add cheese stick','Spread mustard','Roll up tightly','Slice if desired'] },
  // SNACK - WEIGHT LOSS (17)
  { name: 'Veggie Sticks Hummus', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 250, p: 8, c: 22, f: 10, cal: 205, fiber: 7, sodium: 380, chol: 0, diff: 1, prep: 5, cook: 0, tags: ['vegetables','crunchy'], ings: ['Carrot','Cucumber','Bell Pepper Red','Celery','Hummus'], steps: ['Cut veggies into sticks','Portion hummus','Arrange around','Dip and enjoy','Store extras fridge'] },
  { name: 'Greek Yogurt Berries', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 250, p: 18, c: 22, f: 2, cal: 175, fiber: 3, sodium: 65, chol: 10, diff: 1, prep: 3, cook: 0, tags: ['yogurt','simple'], ings: ['Greek Yogurt','Strawberries','Blueberries'], steps: ['Add yogurt to bowl','Top with strawberries','Add blueberries','Mix gently','Enjoy cold'] },
  { name: 'Cucumber Cottage Slices', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 200, p: 5, c: 8, f: 6, cal: 105, fiber: 2, sodium: 180, chol: 10, diff: 1, prep: 5, cook: 0, tags: ['cucumber','refreshing'], ings: ['Cucumber','Cottage Cheese','Fresh Dill','Lemon'], steps: ['Slice cucumber thin','Top with cottage cheese','Add dill sprig','Squeeze lemon','Serve immediately'] },
  { name: 'Apple Cinnamon Slices', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 180, p: 1, c: 25, f: 0, cal: 95, fiber: 4, sodium: 2, chol: 0, diff: 1, prep: 3, cook: 0, tags: ['apple','simple'], ings: ['Apple','Cinnamon'], steps: ['Slice apple thin','Arrange on plate','Dust with cinnamon','Squeeze lemon prevent brown','Enjoy fresh'] },
  { name: 'Celery Almond Butter', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 150, p: 6, c: 10, f: 14, cal: 185, fiber: 3, sodium: 120, chol: 0, diff: 1, prep: 3, cook: 0, tags: ['celery','classic'], ings: ['Celery','Almond Butter'], steps: ['Cut celery stalks','Fill with almond butter','Arrange on plate','Eat immediately','Simple satisfying'] },
  { name: 'Cherry Tomato Skewers', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 180, p: 8, c: 10, f: 10, cal: 160, fiber: 2, sodium: 280, chol: 15, diff: 1, prep: 10, cook: 0, tags: ['tomatoes','caprese'], ings: ['Cherry Tomatoes','Mozzarella Light','Fresh Basil','Balsamic Vinegar'], steps: ['Thread tomato on skewer','Add mozzarella','Add basil leaf','Repeat pattern','Drizzle balsamic'] },
  { name: 'Watermelon Mint', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 250, p: 2, c: 20, f: 1, cal: 85, fiber: 1, sodium: 5, chol: 0, diff: 1, prep: 5, cook: 0, tags: ['watermelon','summer'], ings: ['Watermelon','Fresh Mint','Lime'], steps: ['Cube watermelon','Chiffonade mint','Toss together','Squeeze lime','Serve chilled'] },
  { name: 'Edamame Simple', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 150, p: 12, c: 10, f: 6, cal: 140, fiber: 5, sodium: 280, chol: 0, diff: 1, prep: 2, cook: 5, tags: ['edamame','protein'], ings: ['Edamame'], steps: ['Steam edamame 5 min','Sprinkle sea salt','Eat from pods','Discard shells','Light satisfying'] },
  { name: 'Cottage Cheese Tomato', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 220, p: 16, c: 10, f: 5, cal: 150, fiber: 2, sodium: 420, chol: 15, diff: 1, prep: 3, cook: 0, tags: ['cottage-cheese','savory'], ings: ['Cottage Cheese','Tomato','Fresh Basil'], steps: ['Add cottage cheese','Slice tomato on top','Tear basil leaves','Season with pepper','Enjoy immediately'] },
  { name: 'Bell Pepper Guac', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 200, p: 6, c: 15, f: 8, cal: 155, fiber: 4, sodium: 280, chol: 0, diff: 1, prep: 5, cook: 0, tags: ['peppers','guacamole'], ings: ['Bell Pepper Red','Bell Pepper Green','Avocado','Lime'], steps: ['Slice peppers strips','Make quick guacamole','Dip peppers in guac','Enjoy crunchy creamy','Fresh light'] },
  { name: 'Hard Boiled Egg Whites', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 120, p: 14, c: 1, f: 0, cal: 60, fiber: 0, sodium: 220, chol: 0, diff: 1, prep: 2, cook: 12, tags: ['egg-white','lean'], ings: ['Egg White','Hot Sauce'], steps: ['Hard boil eggs','Remove yolks','Season whites salt','Add hot sauce','High protein zero fat'] },
  { name: 'Zucchini Chips', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 150, p: 4, c: 8, f: 6, cal: 100, fiber: 2, sodium: 180, chol: 5, diff: 2, prep: 10, cook: 25, tags: ['zucchini','baked'], ings: ['Zucchini','Parmesan Cheese','Olive Oil'], steps: ['Slice zucchini thin','Brush with oil','Sprinkle parmesan','Bake 400F 25 min','Cool until crispy'] },
  { name: 'Frozen Grapes', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 150, p: 1, c: 27, f: 0, cal: 105, fiber: 1, sodium: 3, chol: 0, diff: 1, prep: 2, cook: 0, tags: ['grapes','frozen'], ings: ['Grapes'], steps: ['Wash grapes','Remove from stems','Freeze 2 hours','Eat frozen','Like little popsicles'] },
  { name: 'Cucumber Rolls', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 180, p: 10, c: 8, f: 8, cal: 145, fiber: 2, sodium: 320, chol: 25, diff: 2, prep: 10, cook: 0, tags: ['cucumber','elegant'], ings: ['Cucumber','Turkey Breast','Cottage Cheese','Fresh Dill'], steps: ['Slice cucumber lengthwise','Spread cottage cheese','Add turkey slice','Roll up tightly','Garnish with dill'] },
  { name: 'Kale Chips', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 100, p: 5, c: 10, f: 6, cal: 110, fiber: 3, sodium: 180, chol: 0, diff: 2, prep: 10, cook: 15, tags: ['kale','crispy'], ings: ['Kale','Olive Oil','Garlic Powder'], steps: ['Remove kale stems','Tear into pieces','Toss with oil garlic','Bake 350F 15 min','Watch carefully'] },
  { name: 'Protein Jello', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 200, p: 20, c: 5, f: 0, cal: 100, fiber: 0, sodium: 120, chol: 0, diff: 1, prep: 5, cook: 0, tags: ['jello','sweet'], ings: ['Whey Protein','Strawberries'], steps: ['Mix protein water','Add to molds','Refrigerate until set','Top with berries','Light sweet treat'] },
  { name: 'Cauliflower Popcorn', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 200, p: 5, c: 12, f: 6, cal: 120, fiber: 4, sodium: 280, chol: 0, diff: 2, prep: 10, cook: 25, tags: ['cauliflower','snackable'], ings: ['Cauliflower','Olive Oil','Paprika','Garlic Powder'], steps: ['Cut small florets','Toss with oil spices','Roast 425F 25 min','Shake halfway','Eat like popcorn'] },
  // SNACK - MAINTENANCE (16)
  { name: 'Trail Mix Homemade', cat: 'SNACK', goal: 'MAINTENANCE', weight: 80, p: 8, c: 22, f: 18, cal: 280, fiber: 4, sodium: 45, chol: 0, diff: 1, prep: 5, cook: 0, tags: ['trail-mix','energy'], ings: ['Almonds','Cashews','Walnuts','Dried Cranberries','Dark Chocolate'], steps: ['Measure ingredients','Mix in bowl','Portion into bags','Store room temp','Perfect for hiking'] },
  { name: 'Apple Peanut Butter', cat: 'SNACK', goal: 'MAINTENANCE', weight: 200, p: 8, c: 30, f: 16, cal: 295, fiber: 5, sodium: 150, chol: 0, diff: 1, prep: 3, cook: 0, tags: ['apple','classic'], ings: ['Apple','Peanut Butter'], steps: ['Slice apple','Spread peanut butter','Or dip slices','Simple satisfying','Classic combo'] },
  { name: 'Cheese Crackers', cat: 'SNACK', goal: 'MAINTENANCE', weight: 120, p: 14, c: 18, f: 14, cal: 255, fiber: 2, sodium: 420, chol: 35, diff: 1, prep: 3, cook: 0, tags: ['cheese','classic'], ings: ['Cheddar Cheese','Whole Wheat Bread'], steps: ['Slice cheese','Arrange on crackers','Add to plate','Simple snack','Protein and carbs'] },
  { name: 'Banana Almond Butter', cat: 'SNACK', goal: 'MAINTENANCE', weight: 180, p: 8, c: 35, f: 14, cal: 295, fiber: 5, sodium: 5, chol: 0, diff: 1, prep: 3, cook: 0, tags: ['banana','quick'], ings: ['Banana','Almond Butter','Chia Seeds'], steps: ['Slice banana','Top with almond butter','Sprinkle chia','Eat with fork','Quick energy'] },
  { name: 'Yogurt Granola Cup', cat: 'SNACK', goal: 'MAINTENANCE', weight: 250, p: 15, c: 38, f: 10, cal: 300, fiber: 4, sodium: 80, chol: 10, diff: 1, prep: 3, cook: 0, tags: ['yogurt','parfait'], ings: ['Greek Yogurt','Oats','Honey','Mixed Berries'], steps: ['Add yogurt to cup','Top with granola','Add berries','Drizzle honey','Layered goodness'] },
  { name: 'Hummus Pita', cat: 'SNACK', goal: 'MAINTENANCE', weight: 180, p: 10, c: 32, f: 12, cal: 275, fiber: 6, sodium: 420, chol: 0, diff: 1, prep: 3, cook: 0, tags: ['hummus','mediterranean'], ings: ['Hummus','Whole Wheat Bread','Cucumber','Cherry Tomatoes'], steps: ['Toast pita triangles','Spread hummus','Top with veggies','Drizzle oil','Satisfying snack'] },
  { name: 'Protein Smoothie', cat: 'SNACK', goal: 'MAINTENANCE', weight: 350, p: 25, c: 32, f: 8, cal: 300, fiber: 4, sodium: 150, chol: 25, diff: 1, prep: 5, cook: 0, tags: ['smoothie','refreshing'], ings: ['Whey Protein','Banana','Almond Milk','Peanut Butter'], steps: ['Add all to blender','Blend until smooth','Add ice if desired','Pour and enjoy','Post-workout fuel'] },
  { name: 'Avocado Toast Mini', cat: 'SNACK', goal: 'MAINTENANCE', weight: 150, p: 8, c: 22, f: 14, cal: 245, fiber: 6, sodium: 180, chol: 0, diff: 1, prep: 5, cook: 2, tags: ['avocado','trendy'], ings: ['Whole Wheat Bread','Avocado','Lemon','Cayenne'], steps: ['Toast bread','Mash avocado lemon','Spread on toast','Add cayenne','Quick satisfying'] },
  { name: 'Energy Date Balls', cat: 'SNACK', goal: 'MAINTENANCE', weight: 100, p: 6, c: 35, f: 12, cal: 270, fiber: 5, sodium: 45, chol: 0, diff: 2, prep: 15, cook: 0, tags: ['dates','natural'], ings: ['Dried Cranberries','Almonds','Coconut Flakes','Cocoa Powder'], steps: ['Process dates nuts','Add cocoa','Roll into balls','Coat in coconut','Refrigerate 30 min'] },
  { name: 'Cottage Cheese Fruit', cat: 'SNACK', goal: 'MAINTENANCE', weight: 280, p: 18, c: 28, f: 6, cal: 240, fiber: 3, sodium: 420, chol: 20, diff: 1, prep: 3, cook: 0, tags: ['cottage-cheese','protein'], ings: ['Cottage Cheese','Pineapple','Strawberries'], steps: ['Add cottage cheese','Top with pineapple','Add strawberries','Mix gently','Protein packed'] },
  { name: 'Rice Cake Toppings', cat: 'SNACK', goal: 'MAINTENANCE', weight: 120, p: 8, c: 20, f: 10, cal: 200, fiber: 2, sodium: 180, chol: 0, diff: 1, prep: 5, cook: 0, tags: ['rice-cake','customizable'], ings: ['Brown Rice','Almond Butter','Banana','Honey'], steps: ['Take rice cakes','Spread almond butter','Top with banana','Drizzle honey','Light crunchy'] },
  { name: 'Caprese Skewers', cat: 'SNACK', goal: 'MAINTENANCE', weight: 150, p: 12, c: 8, f: 14, cal: 205, fiber: 1, sodium: 380, chol: 25, diff: 1, prep: 10, cook: 0, tags: ['caprese','elegant'], ings: ['Cherry Tomatoes','Mozzarella Light','Fresh Basil','Olive Oil','Balsamic Vinegar'], steps: ['Thread tomato on pick','Add mozzarella','Add basil leaf','Drizzle oil balsamic','Elegant appetizer'] },
  { name: 'Mixed Nuts', cat: 'SNACK', goal: 'MAINTENANCE', weight: 60, p: 8, c: 10, f: 18, cal: 230, fiber: 3, sodium: 5, chol: 0, diff: 1, prep: 1, cook: 0, tags: ['nuts','healthy-fats'], ings: ['Almonds','Walnuts','Cashews'], steps: ['Measure portion','Mix nuts','Eat mindfully','Great for travel','Healthy fats'] },
  { name: 'Chia Pudding Cup', cat: 'SNACK', goal: 'MAINTENANCE', weight: 200, p: 10, c: 25, f: 12, cal: 245, fiber: 10, sodium: 45, chol: 0, diff: 1, prep: 5, cook: 0, tags: ['chia','meal-prep'], ings: ['Chia Seeds','Almond Milk','Honey','Mango'], steps: ['Mix chia milk honey','Refrigerate 4 hours','Top with mango','Creamy texture','Fiber rich'] },
  { name: 'Egg Muffin', cat: 'SNACK', goal: 'MAINTENANCE', weight: 100, p: 12, c: 4, f: 10, cal: 155, fiber: 1, sodium: 280, chol: 185, diff: 2, prep: 10, cook: 18, tags: ['egg','portable'], ings: ['Whole Egg','Spinach','Bell Pepper Red','Feta Cheese'], steps: ['Whisk eggs','Add chopped veggies','Pour into muffin tin','Bake 18 min 350F','Grab and go'] },
  { name: 'Popcorn Seasoned', cat: 'SNACK', goal: 'MAINTENANCE', weight: 50, p: 4, c: 22, f: 8, cal: 175, fiber: 4, sodium: 180, chol: 0, diff: 1, prep: 5, cook: 5, tags: ['popcorn','whole-grain'], ings: ['Olive Oil','Nutritional Yeast'], steps: ['Pop kernels in pot','Drizzle olive oil','Add nutritional yeast','Toss to coat','Whole grain snack'] },
  // Additional recipes to reach 200
  { name: 'Protein Waffles', cat: 'BREAKFAST', goal: 'MUSCLE_GAIN', weight: 280, p: 35, c: 42, f: 12, cal: 415, fiber: 4, sodium: 320, chol: 185, diff: 2, prep: 10, cook: 10, tags: ['waffles','protein'], ings: ['Oats','Whey Protein','Whole Egg','Almond Milk','Banana'], steps: ['Blend oats to flour','Mix all ingredients','Pour into waffle maker','Cook until golden','Top with berries'] },
  { name: 'Spicy Tuna Bowl', cat: 'LUNCH', goal: 'MUSCLE_GAIN', weight: 450, p: 42, c: 48, f: 18, cal: 520, fiber: 5, sodium: 680, chol: 55, diff: 2, prep: 15, cook: 15, tags: ['tuna','spicy'], ings: ['Tuna Steak','White Rice','Avocado','Cucumber','Sriracha','Sesame Oil'], steps: ['Cook sushi rice','Cube fresh tuna','Slice avocado cucumber','Mix tuna with spicy mayo','Assemble bowl'] },
  { name: 'Tofu Scramble', cat: 'BREAKFAST', goal: 'WEIGHT_LOSS', weight: 320, p: 22, c: 18, f: 12, cal: 265, fiber: 5, sodium: 420, chol: 0, diff: 1, prep: 10, cook: 10, tags: ['tofu','vegan'], ings: ['Tofu Firm','Spinach','Bell Pepper Red','Turmeric','Onion'], steps: ['Crumble tofu','Saute with turmeric','Add vegetables','Cook until heated','Season well'] },
  { name: 'Mango Chicken Salad', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 400, p: 35, c: 32, f: 14, cal: 395, fiber: 5, sodium: 420, chol: 95, diff: 1, prep: 15, cook: 12, tags: ['mango','tropical'], ings: ['Chicken Breast','Mango','Mixed Greens','Avocado','Lime'], steps: ['Grill chicken','Dice mango','Arrange greens','Top with chicken mango','Dress with lime'] },
  { name: 'Baked Tilapia Lemon', cat: 'DINNER', goal: 'WEIGHT_LOSS', weight: 380, p: 38, c: 15, f: 10, cal: 300, fiber: 4, sodium: 320, chol: 75, diff: 1, prep: 10, cook: 15, tags: ['tilapia','light'], ings: ['Tilapia','Lemon','Asparagus','Olive Oil','Fresh Dill'], steps: ['Season tilapia','Bake with lemon','Roast asparagus','Garnish with dill','Light fresh'] },
  { name: 'Protein Coffee Shake', cat: 'SNACK', goal: 'MUSCLE_GAIN', weight: 350, p: 28, c: 22, f: 8, cal: 270, fiber: 2, sodium: 150, chol: 25, diff: 1, prep: 5, cook: 0, tags: ['coffee','energy'], ings: ['Whey Protein','Banana','Almond Milk','Cocoa Powder'], steps: ['Brew cool coffee','Add all to blender','Blend until smooth','Pour over ice','Morning fuel'] },
  { name: 'Stuffed Mushrooms', cat: 'SNACK', goal: 'WEIGHT_LOSS', weight: 200, p: 15, c: 12, f: 10, cal: 195, fiber: 3, sodium: 380, chol: 25, diff: 2, prep: 15, cook: 20, tags: ['mushrooms','appetizer'], ings: ['Mushrooms','Spinach','Feta Cheese','Garlic','Olive Oil'], steps: ['Remove stems','Chop stems with spinach','Mix with feta','Stuff caps','Bake until golden'] },
  { name: 'Mediterranean Quinoa Salad', cat: 'LUNCH', goal: 'MAINTENANCE', weight: 400, p: 18, c: 52, f: 16, cal: 420, fiber: 8, sodium: 520, chol: 15, diff: 1, prep: 15, cook: 20, tags: ['mediterranean','fresh'], ings: ['Quinoa','Cucumber','Cherry Tomatoes','Feta Cheese','Olive Oil','Lemon'], steps: ['Cook quinoa','Dice vegetables','Combine all','Add feta','Dress with lemon oil'] },
];

// Vitamin templates by recipe type
const vitaminTemplates = {
  chicken: { A: 25, C: 5, D: 0.5, E: 1, K: 10, B1: 0.1, B2: 0.2, B3: 8, B5: 1, B6: 0.5, B7: 3, B9: 10, B12: 0.3 },
  beef: { A: 15, C: 2, D: 0.3, E: 0.5, K: 5, B1: 0.1, B2: 0.3, B3: 5, B5: 0.8, B6: 0.4, B7: 2, B9: 8, B12: 2.5 },
  fish: { A: 45, C: 3, D: 8, E: 2, K: 5, B1: 0.2, B2: 0.3, B3: 6, B5: 1.2, B6: 0.5, B7: 4, B9: 15, B12: 4 },
  eggs: { A: 180, C: 0, D: 2, E: 1.5, K: 5, B1: 0.1, B2: 0.5, B3: 0.1, B5: 1.5, B6: 0.2, B7: 25, B9: 50, B12: 1.1 },
  vegan: { A: 200, C: 30, D: 0, E: 3, K: 80, B1: 0.3, B2: 0.2, B3: 2, B5: 0.5, B6: 0.3, B7: 5, B9: 60, B12: 0 },
  dairy: { A: 100, C: 2, D: 1, E: 0.5, K: 3, B1: 0.1, B2: 0.4, B3: 0.2, B5: 0.5, B6: 0.1, B7: 8, B9: 15, B12: 1.2 },
};

const mineralTemplates = {
  chicken: { calcium: 15, iron: 1, magnesium: 30, phosphorus: 200, potassium: 350, zinc: 1.5, copper: 0.1, manganese: 0.02, selenium: 25, iodine: 10 },
  beef: { calcium: 20, iron: 3, magnesium: 25, phosphorus: 220, potassium: 380, zinc: 5, copper: 0.1, manganese: 0.02, selenium: 20, iodine: 15 },
  fish: { calcium: 15, iron: 0.8, magnesium: 35, phosphorus: 250, potassium: 400, zinc: 0.8, copper: 0.1, manganese: 0.02, selenium: 40, iodine: 100 },
  eggs: { calcium: 55, iron: 1.8, magnesium: 12, phosphorus: 200, potassium: 140, zinc: 1.3, copper: 0.1, manganese: 0.03, selenium: 30, iodine: 25 },
  vegan: { calcium: 80, iron: 3, magnesium: 60, phosphorus: 150, potassium: 500, zinc: 2, copper: 0.3, manganese: 1, selenium: 10, iodine: 5 },
  dairy: { calcium: 200, iron: 0.2, magnesium: 20, phosphorus: 180, potassium: 200, zinc: 1, copper: 0.05, manganese: 0.01, selenium: 8, iodine: 50 },
};

function getRecipeType(recipe) {
  const ings = recipe.ings.join(' ').toLowerCase();
  if (ings.includes('chicken') || ings.includes('turkey')) return 'chicken';
  if (ings.includes('beef') || ings.includes('bison') || ings.includes('lamb') || ings.includes('pork')) return 'beef';
  if (ings.includes('salmon') || ings.includes('tuna') || ings.includes('cod') || ings.includes('tilapia') || ings.includes('shrimp') || ings.includes('scallops')) return 'fish';
  if (ings.includes('egg')) return 'eggs';
  if (ings.includes('yogurt') || ings.includes('cottage') || ings.includes('cheese') || ings.includes('milk')) return 'dairy';
  return 'vegan';
}

async function main() {
  console.log('🌱 Starting seed...');
  
  console.log('🗑️  Clearing existing data...');
  await prisma.preparationStep.deleteMany();
  await prisma.recipeIngredient.deleteMany();
  await prisma.mineral.deleteMany();
  await prisma.vitamin.deleteMany();
  await prisma.micronutrient.deleteMany();
  await prisma.macronutrient.deleteMany();
  await prisma.recipe.deleteMany();
  await prisma.ingredient.deleteMany();
  
  console.log('🥗 Creating ingredients...');
  const createdIngredients = {};
  for (const name of ingredientsList) {
    const nutrition = ingredientNutrition[name] || { cal: 50, p: 2, c: 10, f: 1 };
    const ingredient = await prisma.ingredient.create({
      data: {
        name,
        description: `Fresh ${name.toLowerCase()} for healthy cooking`,
        caloriesPer100g: nutrition.cal,
        proteinPer100g: nutrition.p,
        carbsPer100g: nutrition.c,
        fatPer100g: nutrition.f,
      },
    });
    createdIngredients[name] = ingredient;
  }
  console.log(`✅ Created ${Object.keys(createdIngredients).length} ingredients`);
  
  console.log('🍳 Creating recipes...');
  let recipeCount = 0;
  
  for (const r of recipes) {
    const recipeType = getRecipeType(r);
    const vitamins = vitaminTemplates[recipeType];
    const minerals = mineralTemplates[recipeType];
    
    try {
      await prisma.recipe.create({
        data: {
          name: r.name,
          description: `Delicious ${r.goal.toLowerCase().replace('_', ' ')} ${r.cat.toLowerCase()} recipe. ${r.tags.join(', ')}.`,
          category: r.cat,
          goal: r.goal,
          totalPortionWeight: r.weight,
          servings: 1,
          prepTimeMinutes: r.prep,
          cookTimeMinutes: r.cook,
          difficultyLevel: r.diff,
          tags: r.tags,
          macronutrients: {
            create: {
              protein: r.p,
              carbohydrates: r.c,
              fats: r.f,
              calories: r.cal,
              saturatedFat: Math.round(r.f * 0.3 * 10) / 10,
              unsaturatedFat: Math.round(r.f * 0.6 * 10) / 10,
              transFat: 0,
              sugar: Math.round(r.c * 0.15 * 10) / 10,
            },
          },
          micronutrients: {
            create: {
              fiber: r.fiber,
              sodium: r.sodium,
              cholesterol: r.chol,
              water: Math.round(r.weight * 0.5),
              alcohol: 0,
              caffeine: 0,
            },
          },
          vitamins: {
            create: {
              vitaminA: Math.round(vitamins.A * (r.cal / 400) * 10) / 10,
              vitaminD: Math.round(vitamins.D * (r.cal / 400) * 10) / 10,
              vitaminE: Math.round(vitamins.E * (r.cal / 400) * 10) / 10,
              vitaminK: Math.round(vitamins.K * (r.cal / 400) * 10) / 10,
              vitaminC: Math.round(vitamins.C * (r.cal / 400) * 10) / 10,
              vitaminB1: Math.round(vitamins.B1 * (r.cal / 400) * 100) / 100,
              vitaminB2: Math.round(vitamins.B2 * (r.cal / 400) * 100) / 100,
              vitaminB3: Math.round(vitamins.B3 * (r.cal / 400) * 10) / 10,
              vitaminB5: Math.round(vitamins.B5 * (r.cal / 400) * 10) / 10,
              vitaminB6: Math.round(vitamins.B6 * (r.cal / 400) * 100) / 100,
              vitaminB7: Math.round(vitamins.B7 * (r.cal / 400) * 10) / 10,
              vitaminB9: Math.round(vitamins.B9 * (r.cal / 400) * 10) / 10,
              vitaminB12: Math.round(vitamins.B12 * (r.cal / 400) * 100) / 100,
            },
          },
          minerals: {
            create: {
              calcium: Math.round(minerals.calcium * (r.cal / 400) * 10) / 10,
              magnesium: Math.round(minerals.magnesium * (r.cal / 400) * 10) / 10,
              phosphorus: Math.round(minerals.phosphorus * (r.cal / 400) * 10) / 10,
              potassium: Math.round(minerals.potassium * (r.cal / 400) * 10) / 10,
              iron: Math.round(minerals.iron * (r.cal / 400) * 10) / 10,
              zinc: Math.round(minerals.zinc * (r.cal / 400) * 10) / 10,
              copper: Math.round(minerals.copper * (r.cal / 400) * 100) / 100,
              manganese: Math.round(minerals.manganese * (r.cal / 400) * 100) / 100,
              selenium: Math.round(minerals.selenium * (r.cal / 400) * 10) / 10,
              iodine: Math.round(minerals.iodine * (r.cal / 400) * 10) / 10,
            },
          },
          ingredients: {
            create: r.ings.map((ingName, idx) => {
              const ing = createdIngredients[ingName];
              if (!ing) {
                console.warn(`⚠️  Ingredient not found: ${ingName}`);
                return null;
              }
              return {
                ingredientId: ing.id,
                quantity: Math.round(r.weight / r.ings.length),
                unit: 'GRAM',
                orderIndex: idx + 1,
                isOptional: false,
              };
            }).filter(Boolean),
          },
          preparationSteps: {
            create: r.steps.map((instruction, idx) => ({
              stepNumber: idx + 1,
              instruction,
              duration: Math.round((r.prep + r.cook) / r.steps.length) || 2,
            })),
          },
        },
      });
      recipeCount++;
      if (recipeCount % 25 === 0) {
        console.log(`   Created ${recipeCount} recipes...`);
      }
    } catch (error) {
      console.error(`❌ Error creating recipe "${r.name}":`, error.message);
    }
  }
  
  console.log(`✅ Created ${recipeCount} recipes`);
  console.log('🎉 Seed completed successfully!');
  
  const summary = await prisma.recipe.groupBy({
    by: ['category', 'goal'],
    _count: true,
  });
  console.log('\n📊 Recipe Summary:');
  summary.forEach(s => {
    console.log(`   ${s.category} - ${s.goal}: ${s._count} recipes`);
  });
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
