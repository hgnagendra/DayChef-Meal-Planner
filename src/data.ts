import { PresetProfile, Meal, GroceryItem, Substitution, MealPlan } from './types';

// Let's establish a base exchange rate for conversions (e.g. 1 USD = 83 INR)
export const USD_TO_INR = 83;

export const RECIPES: Meal[] = [
  // --- BREAKFASTS ---
  {
    id: 'b1',
    type: 'Breakfast',
    name: 'Banana Oat Protein Smoothie',
    prepTime: 10,
    vibeTag: 'Quick & Energizing',
    description: 'A rich blended smoothie with ripe banana, rolled oats, high-protein yogurt, and a touch of organic honey.',
    calories: 360,
    macros: { carbs: '45g', protein: '18g', fats: '6g' },
    instructions: [
      'Add rolled oats to the blender and pulse until finely ground.',
      'Add peeled ripe banana, protein yogurt (or tofu), flaxseeds, and a cup of milk or water.',
      'Blend on absolute high speed until smooth and creamy.',
      'Pour into a tall glass and top with a dash of ground cinnamon.'
    ]
  },
  {
    id: 'b2',
    type: 'Breakfast',
    name: 'Golden Turmeric Chia Pudding',
    prepTime: 5,
    vibeTag: 'No Cook & Superfood',
    description: 'Creamy cold-soaked chia seeds infused with antioxidant-rich turmeric, vanilla, cardamom, and almond milk.',
    calories: 220,
    macros: { carbs: '20g', protein: '6g', fats: '12g' },
    instructions: [
      'In a wide jar, whisk together chia seeds, maple syrup, ground turmeric, cardamon, and almond milk.',
      'Let sit for 5 minutes, then whisk again vigorously to prevent clumping.',
      'Cover and refrigerate for at least 2 hours (or overnight) until thick.',
      'Garnish with toasted pumpkin seeds and thin apple slices before eating.'
    ]
  },
  {
    id: 'b3',
    type: 'Breakfast',
    name: 'Avocado & Spinach Egg Scramble',
    prepTime: 15,
    vibeTag: 'Keto Fuel & Low Carb',
    description: 'Lightly scrambled farm eggs tossed with fresh baby spinach leaves and topped with creamy diced avocado.',
    calories: 410,
    macros: { carbs: '5g', protein: '22g', fats: '32g' },
    instructions: [
      'Crack egg whites and yolks into a bowl, season with coarse salt and pepper, and whisk with a fork.',
      'Heat organic cold-pressed oil in a stellar non-stick pan over medium heat.',
      'Add fresh baby spinach leaves and let wilt for 1 minute.',
      'Lower the heat, pour in the beaten eggs, and cook gently, folding constantly with a spatula.',
      'Transfer scrambled egg heap to a plate, and fold in avocado chunks immediately.'
    ]
  },
  {
    id: 'b4',
    type: 'Breakfast',
    name: 'Classic Peanut Butter Toast & Fruits',
    prepTime: 8,
    vibeTag: 'Simple Pantry Classic',
    description: 'Crunchy whole-grain bread toasted to crisp golden perfection, lathered with buttery peanut spread and banana wheels.',
    calories: 340,
    macros: { carbs: '38g', protein: '12g', fats: '15g' },
    instructions: [
      'Pop 2 whole-grain or sourdough slices into the toaster until deeply crisp.',
      'Spread natural zero-sugar peanut butter evenly across toasts.',
      'Slice fresh banana into wheels and fan them over the peanut butter coat.',
      'Drizzle a thin stream of organic wild honey or maple syrup.'
    ]
  },

  // --- LUNCHES ---
  {
    id: 'l1',
    type: 'Lunch',
    name: 'Spiced Chickpea Salad Bowl',
    prepTime: 15,
    vibeTag: 'Crisp & High Fiber',
    description: 'A clean zesty salad with boiled chickpeas, diced cucumbers, ripe cherry tomatoes, mint, and a tangy lemon squeeze.',
    calories: 390,
    macros: { carbs: '52g', protein: '16g', fats: '10g' },
    instructions: [
      'Rinse and thoroughly drain canned or pre-boiled robust chickpeas.',
      'In a tall mixing bowl, combine chickpeas with diced cucumbers, tomatoes, chopped cilantro, and red onions.',
      'Drizzle pure extra virgin olive oil and freshly squeezed lemon juice.',
      'Stir in a pinch of roasted cumin powder, salt, and red pepper flakes.'
    ]
  },
  {
    id: 'l2',
    type: 'Lunch',
    name: 'Smashed White Bean & Avocado Toast',
    prepTime: 10,
    vibeTag: 'Hearty Plant Power',
    description: 'Rich white beans mashed alongside fresh avocado and lemon zest, piled onto dense toasted sourdough.',
    calories: 450,
    macros: { carbs: '48g', protein: '14g', fats: '19g' },
    instructions: [
      'Thoroughly rinse white cannellini beans and drain well.',
      'In a shallow bowl, combine beans, half an avocado, lemon zest, salt, and fresh herbs.',
      'Mash with a robust heavy fork until coarse but spreadable.',
      'Spread the bean-avocado blend onto freshly toasted country sourdough slices.',
      'Top with microgreens or fresh cracked black pepper.'
    ]
  },
  {
    id: 'l3',
    type: 'Lunch',
    name: 'Zesty Lemon Grilled Chicken Salad',
    prepTime: 25,
    vibeTag: 'Ultra-Lean Protein Booster',
    description: 'Crisp romaine lettuce and mixed greens topped with tender marinated grilled chicken breast and a light vinaigrette.',
    calories: 490,
    macros: { carbs: '12g', protein: '42g', fats: '28g' },
    instructions: [
      'Season chicken breast with garlic herb salt and lemon juice.',
      'Grill chicken breast in a skillet for 6-7 minutes per side until fully cooked and juicy.',
      'Wash and dry romaine lettuce, cucumber slices, and cherry tomatoes.',
      'In a large bowl, toss greens with extra-virgin olive oil and vinegar.',
      'Slice chicken into diagonal medallions and arrange beautifully over the salad green bed.'
    ]
  },
  {
    id: 'l4',
    type: 'Lunch',
    name: 'Sesame Ginger Tofu Sauté',
    prepTime: 20,
    vibeTag: 'Antioxidant Kick & Low-Glycemic',
    description: 'Pan-seared extra firm tofu cubes tossed with crunchy broccoli, bell pepper slivers, and a rich savory ginger soy sauce.',
    calories: 380,
    macros: { carbs: '22g', protein: '20g', fats: '18g' },
    instructions: [
      'Press tofu block with a dry clean towel to release moisture, then dice into cubes.',
      'Heat oil in a wok and stir-fry tofu cubes until all sides are golden brown.',
      'Add broccoli florets, snap peas, and sweet bell peppers to the wok.',
      'Drizzle low-sodium soy sauce, mixed grated fresh ginger, minced garlic, and a spoon of organic maple syrup.',
      'Sauté on high heat for 3-4 minutes, garnish with toasted sesame seeds, and plate immediately.'
    ]
  },

  // --- DINNERS ---
  {
    id: 'd1',
    type: 'Dinner',
    name: 'Creamy Spinach & Paneer Wrap',
    prepTime: 20,
    vibeTag: 'Comforting & Rich',
    description: 'Warm whole-wheat paratha flatbreads stuffed with golden pan-seared paneer cubes and creamy spiced garlic spinach.',
    calories: 520,
    macros: { carbs: '38g', protein: '24g', fats: '28g' },
    instructions: [
      'Blanch chopped fresh spinach and blend briefly to form a thick, vibrant green sauce with garlic.',
      'Sauté cubed fresh paneer in a pan with a splash of oil until edges are beautifully golden.',
      'Stir the spiced spinach mixture into the pan with paneer cubes and cooked for 5 minutes.',
      'Warm a whole-wheat flatbread, pack with a generous serving of paneer and spinach, roll tightly, and secure.'
    ]
  },
  {
    id: 'd2',
    type: 'Dinner',
    name: 'One-Pot Garlic Herb Lentil Pasta',
    prepTime: 15,
    vibeTag: 'Warm & Vegan Delight',
    description: 'A gluten-free legume pasta simmered in a single pot with red lentils, sweet crushed marinara, garlic, and fresh basil.',
    calories: 480,
    macros: { carbs: '65g', protein: '22g', fats: '8g' },
    instructions: [
      'Boil high-protein lentil pasta in a pot of salted water until al dente.',
      'In the same cookware, sauté minced garlic and crushed red pepper flakes in cold-pressed oil.',
      'Add canned marinara, simmer for 3 minutes, then toss in the drained legume pasta.',
      'Fold in sweet red cherry tomatoes and handfuls of torn fragrant fresh basil.',
      'Serve hot with a sprinkle of nutritional yeast or crumbled cashew cheese.'
    ]
  },
  {
    id: 'd3',
    type: 'Dinner',
    name: 'Keto Cauliflower Rice Fried Bowl with Halloumi',
    prepTime: 20,
    vibeTag: 'Zesty Low Carb Keto Warmth',
    description: 'Sautéed riced cauliflower cooked with garden vegetables and plated alongside thick slices of squeaky pan-grilled halloumi.',
    calories: 460,
    macros: { carbs: '14g', protein: '24g', fats: '34g' },
    instructions: [
      'Sauté carrots, bell peppers, and scallions in a heavy skillet with grass-fed ghee.',
      'Add riced cauliflower and stir-fry for 5 minutes until soft but textured.',
      'In a dry hot pan on the side, sear thick halloumi slices until beautiful dark griddle lines form on both sides.',
      'Mix soy sauce and toasted sesame oil into cauliflower rice heap.',
      'Pour cauliflower rice in a bowl and crown with the seared squeaky halloumi.'
    ]
  },
  {
    id: 'd4',
    type: 'Dinner',
    name: 'Pan-Roasted Herb Crusted Fish/Tofu with Asparagus',
    prepTime: 25,
    vibeTag: 'Premium Clean Dinner',
    description: 'Pan-seared cod or marinated extra-firm tofu glazed with sweet dill infused olive oil, paired with roasted baby asparagus spikes.',
    calories: 420,
    macros: { carbs: '10g', protein: '35g', fats: '22g' },
    instructions: [
      'Pat dry fish fillet or tofu slabs, rub with coarse garlic salt, pepper, and dry sweet dill.',
      'Arrange baby asparagus spikes on a baking sheet, drizzle oil, and roast at 400°F (or sauté in a skillet) for 10 minutes.',
      'Sear fish (or tofu) in a sizzling cast-iron skillet for 4 minutes flat on each side until fully textured.',
      'Drizzle extra-virgin olive oil and fresh lemon juice over both before plating beautifully.'
    ]
  }
];

// Subscriptions & Ingredients Mapping Database
export const INGREDIENTS_DATABASE: { [key: string]: { category: 'Produce' | 'Pantry' | 'Protein & Dairy' | 'Spices & Oils'; costUSD: number; substitution: Substitution } } = {
  'Banana': {
    category: 'Produce',
    costUSD: 0.50,
    substitution: { ingredient: 'Banana', fallback: 'Ripe Mango or Avocado', tip: 'Smoothie out of Banana? Use creamed avocado or fresh mango slices to maintain the thick luxurious texture.' }
  },
  'Rolled Oats': {
    category: 'Pantry',
    costUSD: 0.80,
    substitution: { ingredient: 'Rolled Oats', fallback: 'Quinoa Flakes or Chia Seeds', tip: 'Rolled oats are easily replaced by quinoa flakes for a wheat-free alternative with a nutty bite.' }
  },
  'Protein Yogurt': {
    category: 'Protein & Dairy',
    costUSD: 1.50,
    substitution: { ingredient: 'Protein Yogurt', fallback: 'Silken Tofu or Greek/Coconut Yogurt', tip: 'To keep it dairy-free or vegan, swap for equal amounts of smooth, whipped silken tofu.' }
  },
  'Honey': {
    category: 'Pantry',
    costUSD: 0.40,
    substitution: { ingredient: 'Honey', fallback: 'Maple Syrup or Agave Nectar', tip: 'A perfect vegan liquid sweetener alternative is pure amber maple syrup.' }
  },
  'Chia Seeds': {
    category: 'Pantry',
    costUSD: 1.20,
    substitution: { ingredient: 'Chia Seeds', fallback: 'Ground Flaxseeds', tip: 'To get that perfect thick jelly texture, ground flaxseeds work excellently with slightly less liquid.' }
  },
  'Almond Milk': {
    category: 'Protein & Dairy',
    costUSD: 1.00,
    substitution: { ingredient: 'Almond Milk', fallback: 'Oat Milk or Coconut Milk', tip: 'Oat milk provides a creamier, slightly sweeter body if you are dealing with nut allergies.' }
  },
  'Turmeric & Cardamom': {
    category: 'Spices & Oils',
    costUSD: 0.30,
    substitution: { ingredient: 'Turmeric & Cardamom', fallback: 'Cinnamon & Ground Ginger', tip: 'Warm cinnamon paired with a kick of dried ginger makes a gorgeous winter flavor alternative.' }
  },
  'Eggs': {
    category: 'Protein & Dairy',
    costUSD: 1.80,
    substitution: { ingredient: 'Eggs', fallback: 'Crumbled tofu or Mock Egg mix', tip: 'Sauté crumbled firm tofu with a pinch of turmeric and black salt to perfectly mimic high-protein cooked eggs.' }
  },
  'Spinach': {
    category: 'Produce',
    costUSD: 0.75,
    substitution: { ingredient: 'Spinach', fallback: 'Kale or Swiss Chard', tip: 'Chopped kale works perfectly, but sauté it for 3 extra minutes to soften the thicker leafy fibers.' }
  },
  'Avocado': {
    category: 'Produce',
    costUSD: 1.99,
    substitution: { ingredient: 'Avocado', fallback: 'Greek Yogurt spread or Hummus', tip: 'Unsweetened Greek yogurt or garlic hummus can provide that healthy-fat creaminess.' }
  },
  'Sourdough Bread': {
    category: 'Pantry',
    costUSD: 1.20,
    substitution: { ingredient: 'Sourdough Bread', fallback: 'Gluten-free flatbread or Whole wheat wraps', tip: 'Any dense sprouted bread or wheat tortilla wraps can package these fillings beautifully.' }
  },
  'Peanut Butter': {
    category: 'Pantry',
    costUSD: 0.90,
    substitution: { ingredient: 'Peanut Butter', fallback: 'Almond Butter or Sunflower Seed Butter', tip: 'Sunflower seed butter is a fantastic allergen-safe option that remains exceptionally creamy.' }
  },
  'Chickpeas': {
    category: 'Pantry',
    costUSD: 0.85,
    substitution: { ingredient: 'Chickpeas', fallback: 'Canned edamame or White Cannellini beans', tip: 'Drained cannellini beans offer a softer, creamier bite that holds vinegar dressings excellently.' }
  },
  'Cucumber & Cherry Tomatoes': {
    category: 'Produce',
    costUSD: 1.60,
    substitution: { ingredient: 'Cucumber & Cherry Tomatoes', fallback: 'Zucchini & Red Bell Peppers', tip: 'Crisp raw peppers add a sweet, colorful crunch to the vegetable base.' }
  },
  'Olive oil & Lemon': {
    category: 'Spices & Oils',
    costUSD: 0.60,
    substitution: { ingredient: 'Olive oil & Lemon', fallback: 'Sesame oil & Rice Vinegar', tip: 'For an Asian-inspired dressing twist, swap lemon for tangy rice wine vinegar.' }
  },
  'White Cannellini Beans': {
    category: 'Pantry',
    costUSD: 0.90,
    substitution: { ingredient: 'White Cannellini Beans', fallback: 'Cooked Chickpeas or Butter beans', tip: 'Butter beans are larger and creamier, perfect for mashing onto crisped sourdough grains.' }
  },
  'Chicken Breast': {
    category: 'Protein & Dairy',
    costUSD: 4.50,
    substitution: { ingredient: 'Chicken Breast', fallback: 'Firm Tempeh slabs or Portobello Mushrooms', tip: 'Tempeh or thick portobello caps seared with garlic mirror the meaty texture and take seasonings beautifully.' }
  },
  'Salad Greens (Romaine/Kale)': {
    category: 'Produce',
    costUSD: 1.50,
    substitution: { ingredient: 'Salad Greens (Romaine/Kale)', fallback: 'Shredded Green Cabbage or Butter Lettuce', tip: 'Shredded cabbage offers an outstanding crunchy crunch that does not wilt under heavy dressings.' }
  },
  'Tofu Block': {
    category: 'Protein & Dairy',
    costUSD: 1.40,
    substitution: { ingredient: 'Tofu Block', fallback: 'Paneer, Tempeh, or Seitan stir-fry strips', tip: 'Vegetarian? Paneer takes sear incredibly well. If vegan, tempeh strips add a hearty nutty texture.' }
  },
  'Broccoli & Bell Peppers': {
    category: 'Produce',
    costUSD: 2.10,
    substitution: { ingredient: 'Broccoli & Bell Peppers', fallback: 'Cauliflower & Sugar Snap peas', tip: 'Slicing snap peas crosswise adds a delightful sweetness and color to stir-fries.' }
  },
  'Soy Sauce & Ginger paste': {
    category: 'Spices & Oils',
    costUSD: 0.50,
    substitution: { ingredient: 'Soy Sauce & Ginger paste', fallback: 'Tamari, Coconut Aminos & Garlic powder', tip: 'Coconut aminos provide a completely soy-free, gluten-free marinade that is sweet and savory.' }
  },
  'Paneer Cubes': {
    category: 'Protein & Dairy',
    costUSD: 3.20,
    substitution: { ingredient: 'Paneer Cubes', fallback: 'Extra-Firm Tofu or Halloumi', tip: 'Firm tofu squeezed dry mimics paneer perfectly and cuts down dairy fat while absorbing spices.' }
  },
  'Whole Wheat Wraps': {
    category: 'Pantry',
    costUSD: 1.00,
    substitution: { ingredient: 'Whole Wheat Wraps', fallback: 'Lettuce Wraps or warm toasted pita bread', tip: 'To go low-carb, swap whole wheat wraps for giant romaine or collard green leaves.' }
  },
  'Red Lentil Pasta': {
    category: 'Pantry',
    costUSD: 2.20,
    substitution: { ingredient: 'Red Lentil Pasta', fallback: 'Chickpea Pasta or Spaghetti Squash', tip: 'Stretching low-carb? Roasted strands of spaghetti squash mirror pasta and offer a sweet vegetable profile.' }
  },
  'Marinara, Herbs & Garlic': {
    category: 'Spices & Oils',
    costUSD: 1.10,
    substitution: { ingredient: 'Marinara, Herbs & Garlic', fallback: 'Fresh Blended Tomatoes & Dried Oregano', tip: 'Pulse whole canned plum tomatoes with garlic, oregano, and salt to make a rapid preservative-free marinara.' }
  },
  'Riced Cauliflower': {
    category: 'Produce',
    costUSD: 1.75,
    substitution: { ingredient: 'Riced Cauliflower', fallback: 'Long grain brown rice or Grated broccoli heads', tip: 'Riced broccoli offers a beautiful deep green hue, lots of antioxidants, and a similar quick-cook profile.' }
  },
  'Halloumi Slices': {
    category: 'Protein & Dairy',
    costUSD: 4.80,
    substitution: { ingredient: 'Halloumi Slices', fallback: 'Paneer wrap slabs or Grilled Tempeh', tip: 'Paneer cooks identically without melting. For a vegan route, brush tempeh with salt and olive oil.' }
  },
  'Fresh Asparagus': {
    category: 'Produce',
    costUSD: 3.00,
    substitution: { ingredient: 'Fresh Asparagus', fallback: 'Haricots Verts (French beans) or Broccoli rabe', tip: 'French green beans roast quickly and gain a beautiful skin blistering under oil.' }
  },
  'Cod Fish Fillet': {
    category: 'Protein & Dairy',
    costUSD: 5.50,
    substitution: { ingredient: 'Cod Fish Fillet', fallback: 'Firm Salmon, Swordfish or Extra-Firm Pressed Tofu', tip: 'Tofu slabs pressed dry can be scored crosswise and pan-roasted to crisp flaky perfection.' }
  }
};

// Which recipes require which ingredients: maps Meal.id -> list of raw ingredients in our INGREDIENTS_DATABASE
export const MEAL_INGREDIENT_MAP: { [mealId: string]: string[] } = {
  'b1': ['Banana', 'Rolled Oats', 'Protein Yogurt', 'Honey'],
  'b2': ['Chia Seeds', 'Almond Milk', 'Turmeric & Cardamom', 'Honey'],
  'b3': ['Eggs', 'Spinach', 'Avocado'],
  'b4': ['Sourdough Bread', 'Peanut Butter', 'Banana', 'Honey'],
  'l1': ['Chickpeas', 'Cucumber & Cherry Tomatoes', 'Olive oil & Lemon'],
  'l2': ['White Cannellini Beans', 'Avocado', 'Sourdough Bread', 'Olive oil & Lemon'],
  'l3': ['Chicken Breast', 'Salad Greens (Romaine/Kale)', 'Cucumber & Cherry Tomatoes', 'Olive oil & Lemon'],
  'l4': ['Tofu Block', 'Broccoli & Bell Peppers', 'Soy Sauce & Ginger paste'],
  'd1': ['Paneer Cubes', 'Spinach', 'Whole Wheat Wraps'],
  'd2': ['Red Lentil Pasta', 'Marinara, Herbs & Garlic', 'Spinach'],
  'd3': ['Riced Cauliflower', 'Halloumi Slices', 'Broccoli & Bell Peppers', 'Soy Sauce & Ginger paste'],
  'd4': ['Cod Fish Fillet', 'Fresh Asparagus', 'Olive oil & Lemon']
};

// --- PRE-POPULATED HIGH-QUALITY MOCK PROFILES ---
export const PRESETS: PresetProfile[] = [
  {
    id: 'p1',
    title: 'Busy Professional (Vegetarian)',
    description: 'Quick, high-protein vegetarian fuel for active workdays with ₹500 budget and high energy requirements.',
    cookingTime: 30, // threshold
    budget: 500,
    currency: 'INR',
    diet: 'Vegetarian',
    energy: 'High',
    mealPlan: {
      breakfast: RECIPES.find(r => r.id === 'b1')!, // Banana Oat Smoothie, 10 min
      lunch: RECIPES.find(r => r.id === 'l1')!,    // Spiced Chickpea Salad, 15 min
      dinner: RECIPES.find(r => r.id === 'd1')!,   // Creamy Spinach & PaneerWrap, 20 min
      groceries: [
        { id: 'g1', name: 'Banana', amount: '2 ripe ones', category: 'Produce', estimatedCost: 20, substitution: INGREDIENTS_DATABASE['Banana'].substitution, pantryChecked: false },
        { id: 'g2', name: 'Rolled Oats', amount: '1 cup', category: 'Pantry', estimatedCost: 30, substitution: INGREDIENTS_DATABASE['Rolled Oats'].substitution, pantryChecked: false },
        { id: 'g3', name: 'High-Protein Yogurt', amount: '200g container', category: 'Protein & Dairy', estimatedCost: 60, substitution: INGREDIENTS_DATABASE['Protein Yogurt'].substitution, pantryChecked: false },
        { id: 'g4', name: 'Boiled Chickpeas', amount: '1 can / 250g boiled', category: 'Pantry', estimatedCost: 50, substitution: INGREDIENTS_DATABASE['Chickpeas'].substitution, pantryChecked: false },
        { id: 'g5', name: 'Cucumber & Tomatoes', amount: '1 fresh set', category: 'Produce', estimatedCost: 40, substitution: INGREDIENTS_DATABASE['Cucumber & Cherry Tomatoes'].substitution, pantryChecked: false },
        { id: 'g6', name: 'Fresh Paneer Cubes', amount: '200g block', category: 'Protein & Dairy', estimatedCost: 110, substitution: INGREDIENTS_DATABASE['Paneer Cubes'].substitution, pantryChecked: false },
        { id: 'g7', name: 'Baby Spinach leaves', amount: '1 bunch / 150g', category: 'Produce', estimatedCost: 30, substitution: INGREDIENTS_DATABASE['Spinach'].substitution, pantryChecked: false },
        { id: 'g8', name: 'Whole Wheat Flatbreads', amount: '1 pack of 4', category: 'Pantry', estimatedCost: 40, substitution: INGREDIENTS_DATABASE['Whole Wheat Wraps'].substitution, pantryChecked: false }
      ],
      totalCost: 380, // Total ₹380 which is under ₹500
    }
  },
  {
    id: 'p2',
    title: 'Budget Student (Vegan)',
    description: 'Ultra-low cost, single-pot plant-based meals requiring less cooking equipment and minimal mental effort.',
    cookingTime: 20,
    budget: 15,
    currency: 'USD',
    diet: 'Vegan',
    energy: 'Low',
    mealPlan: {
      breakfast: RECIPES.find(r => r.id === 'b2')!, // Golden Turmeric Chia, 5 min
      lunch: RECIPES.find(r => r.id === 'l2')!,    // White Bean & Avocado Toast, 10 min
      dinner: RECIPES.find(r => r.id === 'd2')!,   // One-pot Lentil Pasta, 15 min
      groceries: [
        { id: 'g2_1', name: 'Chia Seeds bag', amount: '1 small pack', category: 'Pantry', estimatedCost: 2.20, substitution: INGREDIENTS_DATABASE['Chia Seeds'].substitution, pantryChecked: false },
        { id: 'g2_2', name: 'Almond Milk carton', amount: '1L shell', category: 'Protein & Dairy', estimatedCost: 1.80, substitution: INGREDIENTS_DATABASE['Almond Milk'].substitution, pantryChecked: false },
        { id: 'g2_3', name: 'Organic White Beans', amount: '2 cans', category: 'Pantry', estimatedCost: 1.60, substitution: INGREDIENTS_DATABASE['White Cannellini Beans'].substitution, pantryChecked: false },
        { id: 'g2_4', name: 'Ripe Hass Avocado', amount: '1 large piece', category: 'Produce', estimatedCost: 1.50, substitution: INGREDIENTS_DATABASE['Avocado'].substitution, pantryChecked: false },
        { id: 'g2_5', name: 'Sourdough Country Loaf', amount: '1 sliced loaf', category: 'Pantry', estimatedCost: 2.50, substitution: INGREDIENTS_DATABASE['Sourdough Bread'].substitution, pantryChecked: false },
        { id: 'g2_6', name: 'Red Lentil Protein Pasta', amount: '1 box of 250g', category: 'Pantry', estimatedCost: 2.30, substitution: INGREDIENTS_DATABASE['Red Lentil Pasta'].substitution, pantryChecked: false }
      ],
      totalCost: 11.90, // Under $15
    }
  },
  {
    id: 'p3',
    title: 'Keto Fitness Buff (Low Carb)',
    description: 'High-fat, ultra-low carb premium meals tailored for metabolic performance and clean workouts.',
    cookingTime: 45,
    budget: 45,
    currency: 'USD',
    diet: 'Low Carb',
    energy: 'Medium',
    mealPlan: {
      breakfast: RECIPES.find(r => r.id === 'b3')!, // Spinach Egg scramble, 15 min (fats: 32g, carbs: 5g, protein: 22g)
      lunch: RECIPES.find(r => r.id === 'l4')!,    // Sesame Tofu Sauté, 20 min (low carb/high protein)
      dinner: RECIPES.find(r => r.id === 'd3')!,   // Cauli Rice Fried Bowl with Halloumi, 20 min
      groceries: [
        { id: 'g3_1', name: 'Free-range Eggs carton', amount: '6 eggs count', category: 'Protein & Dairy', estimatedCost: 3.50, substitution: INGREDIENTS_DATABASE['Eggs'].substitution, pantryChecked: false },
        { id: 'g3_2', name: 'Premium Avocado', amount: '2 whole fruit', category: 'Produce', estimatedCost: 3.80, substitution: INGREDIENTS_DATABASE['Avocado'].substitution, pantryChecked: false },
        { id: 'g3_3', name: 'Clean Baby Spinach', amount: '1 plastic tub', category: 'Produce', estimatedCost: 2.80, substitution: INGREDIENTS_DATABASE['Spinach'].substitution, pantryChecked: false },
        { id: 'g3_4', name: 'Extra Firm Tofu Block', amount: '1 pack', category: 'Protein & Dairy', estimatedCost: 2.20, substitution: INGREDIENTS_DATABASE['Tofu Block'].substitution, pantryChecked: false },
        { id: 'g3_5', name: 'Broccoli, Peppers mix', amount: '1 fresh crown', category: 'Produce', estimatedCost: 3.50, substitution: INGREDIENTS_DATABASE['Broccoli & Bell Peppers'].substitution, pantryChecked: false },
        { id: 'g3_6', name: 'Riced Cauliflower', amount: '2 standard bags', category: 'Produce', estimatedCost: 4.50, substitution: INGREDIENTS_DATABASE['Riced Cauliflower'].substitution, pantryChecked: false },
        { id: 'g3_7', name: 'Squeaky Halloumi cheese', amount: '1 brick of 250g', category: 'Protein & Dairy', estimatedCost: 7.50, substitution: INGREDIENTS_DATABASE['Halloumi Slices'].substitution, pantryChecked: false }
      ],
      totalCost: 27.80, // Under $45
    }
  }
];

// Re-write a clean culinary generation function which creates customizable meal plan
// based on user's custom inputs!
export function generateSmartMealPlan(
  diet: 'Vegetarian' | 'Vegan' | 'Low Carb' | 'No Restrictions',
  cookingTime: number,
  budget: number,
  currency: 'INR' | 'USD',
  energy: 'Low' | 'Medium' | 'High'
): MealPlan {
  // Let's filter the general recipes based on DIET.
  // Vegan recipes: b2, l1(if honey replaced or olive/lemon dressing is used), l2, l4, d2, d4(with tofu)
  // Let's check recipe suitability for diet:
  const isDietSuitable = (recipeId: string, userDiet: string): boolean => {
    if (userDiet === 'No Restrictions') return true;
    if (userDiet === 'Low Carb') {
      // Eggs spin scrambled (b3), Lemon Grilled chicken (l3) - or avocado toast if low, cauliflower rice (d3), cod fillet (d4)
      return ['b3', 'b1', 'l3', 'l4', 'd3', 'd4'].includes(recipeId);
    }
    if (userDiet === 'Vegetarian') {
      // No meat: Chicken breast (l3) is excluded, Cod fish (d4) is excluded unless tofu is used, but we have d1, d2, d3 (with halloumi) which are veggie!
      return !['l3', 'd4'].includes(recipeId);
    }
    if (userDiet === 'Vegan') {
      // No eggs, dairy (paneer d1, halloumi d3, whey yogurt b1 or eggs b3 is out)
      return ['b2', 'b4', 'l1', 'l2', 'l4', 'd2'].includes(recipeId);
    }
    return true;
  };

  // Filter breakfast, lunch, dinners
  const breakfasts = RECIPES.filter(r => r.type === 'Breakfast' && isDietSuitable(r.id, diet));
  const lunches = RECIPES.filter(r => r.type === 'Lunch' && isDietSuitable(r.id, diet));
  const dinners = RECIPES.filter(r => r.type === 'Dinner' && isDietSuitable(r.id, diet));

  // If list is empty due to strict filters, fallback to all
  const bfPool = breakfasts.length > 0 ? breakfasts : RECIPES.filter(r => r.type === 'Breakfast');
  const lunchPool = lunches.length > 0 ? lunches : RECIPES.filter(r => r.type === 'Lunch');
  const dinnerPool = dinners.length > 0 ? dinners : RECIPES.filter(r => r.type === 'Dinner');

  // Find best combination that matches prep time guidelines and energy preference.
  // Energy preferences:
  // - Low energy: prefer recipes with less active prep times (e.g. 5, 10 mins)
  // - High energy: can handle rich cooking steps
  let bestBf = bfPool[0];
  let bestLunch = lunchPool[0];
  let bestDinner = dinnerPool[0];

  let bestScore = -99999;

  // Search all combinations
  for (const b of bfPool) {
    for (const l of lunchPool) {
      for (const d of dinnerPool) {
        const totalTime = b.prepTime + l.prepTime + d.prepTime;
        if (totalTime > cookingTime + 20) continue; // slightly soft limit but try to respect

        // Calculate a compatibility score
        let score = 0;

        // Energy level alignment
        if (energy === 'Low') {
          // penalize long times
          score -= totalTime * 1.5;
        } else if (energy === 'High') {
          // award calorie richness and protein density
          score += (b.calories + l.calories + d.calories) / 100;
        } else {
          // Medium: balance
          score -= Math.abs(30 - totalTime);
        }

        // Keep searching for best aligned
        if (score > bestScore) {
          bestScore = score;
          bestBf = b;
          bestLunch = l;
          bestDinner = d;
        }
      }
    }
  }

  // Gather matching grocery ingredients
  const mealIds = [bestBf.id, bestLunch.id, bestDinner.id];
  const ingredientSet = new Set<string>();
  mealIds.forEach(id => {
    const list = MEAL_INGREDIENT_MAP[id] || [];
    list.forEach(ing => ingredientSet.add(ing));
  });

  const rawIngredients = Array.from(ingredientSet);

  // Map to GroceryItem
  const groceries: GroceryItem[] = rawIngredients.map((ingName, idx) => {
    const info = INGREDIENTS_DATABASE[ingName] || { category: 'Pantry', costUSD: 1.00, substitution: { ingredient: ingName, fallback: 'Pantry staple alternative', tip: 'Substitute as convenient.' } };
    
    // Currency conversions
    let calculatedCost = info.costUSD;
    if (currency === 'INR') {
      calculatedCost = Math.round(info.costUSD * USD_TO_INR * 0.9); // slight discount for domestic INR foods
    } else {
      calculatedCost = parseFloat(info.costUSD.toFixed(2));
    }

    // Assign appropriate portion details
    let amountString = '1 pack';
    if (ingName === 'Banana') amountString = '2 ripe pieces';
    else if (ingName === 'Rolled Oats') amountString = '200g';
    else if (ingName === 'Protein Yogurt') amountString = '1 tub';
    else if (ingName === 'Honey') amountString = '3 tbsp';
    else if (ingName === 'Almond Milk') amountString = '1 carton';
    else if (ingName === 'Chia Seeds') amountString = '100g';
    else if (ingName === 'Spinach') amountString = '1 fresh bunch';
    else if (ingName === 'Eggs') amountString = '4 eggs';
    else if (ingName === 'Avocado') amountString = '1 standard';
    else if (ingName === 'Sourdough Bread') amountString = '4 slices';
    else if (ingName === 'Paneer Cubes') amountString = '200g';
    else if (ingName === 'Tofu Block') amountString = '1 extra-firm block';
    else if (ingName === 'Chicken Breast') amountString = '250g tenderized';
    else if (ingName === 'Riced Cauliflower') amountString = '1 package';
    else if (ingName === 'Halloumi Slices') amountString = '200g squeaky pack';

    return {
      id: `grocery-${idx}`,
      name: ingName,
      amount: amountString,
      category: info.category,
      estimatedCost: calculatedCost,
      substitution: info.substitution,
      pantryChecked: false
    };
  });

  // Scale cost to meet budget thresholds reasonably if too high or low
  let totalCost = groceries.reduce((sum, g) => sum + g.estimatedCost, 0);
  if (currency === 'USD') {
    totalCost = parseFloat(totalCost.toFixed(2));
  } else {
    totalCost = Math.round(totalCost);
  }

  return {
    breakfast: bestBf,
    lunch: bestLunch,
    dinner: bestDinner,
    groceries,
    totalCost
  };
}
