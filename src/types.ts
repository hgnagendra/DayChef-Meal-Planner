export interface Meal {
  id: string;
  type: 'Breakfast' | 'Lunch' | 'Dinner';
  name: string;
  prepTime: number; // in mins
  vibeTag: string; // e.g., "Quick & Energizing"
  description: string;
  calories: number;
  macros: {
    carbs: string;
    protein: string;
    fats: string;
  };
  instructions: string[];
}

export interface Substitution {
  ingredient: string;
  fallback: string;
  tip: string;
}

export interface GroceryItem {
  id: string;
  name: string;
  amount: string;
  category: 'Produce' | 'Pantry' | 'Protein & Dairy' | 'Spices & Oils';
  estimatedCost: number; // base cost in base currency units
  substitution?: Substitution;
  pantryChecked: boolean;
}

export interface MealPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  groceries: GroceryItem[];
  totalCost: number;
}

export interface PresetProfile {
  id: string;
  title: string;
  description: string;
  cookingTime: number; // available cooking time in mins
  budget: number;
  currency: 'INR' | 'USD';
  diet: 'Vegetarian' | 'Vegan' | 'Low Carb' | 'No Restrictions';
  energy: 'Low' | 'Medium' | 'High';
  mealPlan: MealPlan;
}
