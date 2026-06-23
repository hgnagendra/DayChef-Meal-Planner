import React, { useState, useEffect } from 'react';
import {
  ChefHat,
  Clock,
  Sparkles,
  BookOpen,
  ShoppingCart,
  Plus,
  Trash2,
  RotateCcw,
  Zap,
  Coins,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  Share2,
  Check,
  Filter,
  CheckSquare
} from 'lucide-react';
import { PRESETS, RECIPES, generateSmartMealPlan, USD_TO_INR } from './data';
import { Meal, GroceryItem, MealPlan } from './types';

export default function App() {
  // Onboarding parameters
  const [cookingTime, setCookingTime] = useState<number>(45);
  const [budget, setBudget] = useState<number>(500);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [diet, setDiet] = useState<'Vegetarian' | 'Vegan' | 'Low Carb' | 'No Restrictions'>('Vegetarian');
  const [energy, setEnergy] = useState<'Low' | 'Medium' | 'High'>('Medium');

  // Interactive Tab State: 'presets' or 'generator'
  const [activeTab, setActiveTab] = useState<'presets' | 'generator'>('presets');
  
  // Custom or Preset State
  const [activePresetId, setActivePresetId] = useState<string>('p1');
  
  // Loaded Active Meal Plan State
  const [activePlan, setActivePlan] = useState<MealPlan>(PRESETS[0].mealPlan);
  // Separate grocery checklist state to permit ticking
  const [groceryList, setGroceryList] = useState<GroceryItem[]>(PRESETS[0].mealPlan.groceries);
  
  // Custom manual elements appended to shopping list
  const [newItemName, setNewItemName] = useState<string>('');
  const [customShoppingItems, setCustomShoppingItems] = useState<{ id: string; name: string; checked: boolean }[]>([]);

  // Expandable state for Recipe preparation guides
  const [expandedRecipeId, setExpandedRecipeId] = useState<string | null>(null);

  // Expandable state for ingredient substitution tips
  const [expandedSubstId, setExpandedSubstId] = useState<string | null>(null);

  // Budget status tip or save helper computed info
  const [budgetStatus, setBudgetStatus] = useState<{ type: 'within' | 'exceeded'; diff: number; message: string }>({
    type: 'within',
    diff: 120,
    message: 'Excellent planning! High-efficiency culinary menu achieved.'
  });

  // Success generation notification toast/badge
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');

  // Handle preset profile switch
  const handleLoadPreset = (presetId: string) => {
    const preset = PRESETS.find(p => p.id === presetId);
    if (preset) {
      setActivePresetId(preset.id);
      setCookingTime(preset.cookingTime);
      setBudget(preset.budget);
      setCurrency(preset.currency);
      setDiet(preset.diet);
      setEnergy(preset.energy);
      setActivePlan(preset.mealPlan);
      setGroceryList(preset.mealPlan.groceries.map(g => ({ ...g, pantryChecked: false })));
      setCustomShoppingItems([]);
      setExpandedRecipeId(null);
      setExpandedSubstId(null);
      triggerToast(`Loaded dynamic scenario: ${preset.title}!`);
    }
  };

  // Trigger brief alert toast
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  // Adjust default budget scale based on currency toggle
  const handleCurrencyChange = (newCurrency: 'INR' | 'USD') => {
    if (newCurrency === currency) return;
    setCurrency(newCurrency);
    if (newCurrency === 'USD') {
      const convertedBudget = Math.round(budget / USD_TO_INR);
      setBudget(convertedBudget > 0 ? convertedBudget : 25);
    } else {
      const convertedBudget = Math.round(budget * USD_TO_INR);
      setBudget(convertedBudget > 0 ? convertedBudget : 500);
    }
  };

  // Generate Smart Plan based on current sliders
  const handleGenerateCustomPlan = (e: React.FormEvent) => {
    e.preventDefault();
    setActivePresetId('custom');
    const plan = generateSmartMealPlan(diet, cookingTime, budget, currency, energy);
    setActivePlan(plan);
    setGroceryList(plan.groceries.map(g => ({ ...g, pantryChecked: false })));
    setCustomShoppingItems([]);
    setExpandedRecipeId(null);
    setExpandedSubstId(null);
    triggerToast('Generated specialized culinary plan!');
  };

  // Calculate budget statistics dynamically
  useEffect(() => {
    const diff = budget - activePlan.totalCost;
    if (diff >= 0) {
      setBudgetStatus({
        type: 'within',
        diff,
        message: `Within Budget: You saved ${currency === 'INR' ? '₹' : '$'}${diff.toFixed(currency === 'INR' ? 0 : 2)}! High culinary efficiency achieved.`
      });
    } else {
      // Suggesting a budget substitution tip
      const rawDiff = Math.abs(diff);
      const expensiveItem = groceryList.reduce((max, item) => item.estimatedCost > max.estimatedCost ? item : max, groceryList[0]);
      const alternativeItem = expensiveItem && expensiveItem.substitution ? expensiveItem.substitution.fallback : 'cheaper fresh greens';
      setBudgetStatus({
        type: 'exceeded',
        diff: rawDiff,
        message: `Exceeds by ${currency === 'INR' ? '₹' : '$'}${rawDiff.toFixed(currency === 'INR' ? 0 : 2)}. Friendly Tip: Swap out premium items like "${expensiveItem?.name || 'protein'}" for "${alternativeItem}" to bring yourself instantly back on target.`
      });
    }
  }, [activePlan, budget, currency, groceryList]);

  // Handle checking off grocery checklist items
  const toggleGroceryChecked = (id: string) => {
    setGroceryList(prev => prev.map(item => 
      item.id === id ? { ...item, pantryChecked: !item.pantryChecked } : item
    ));
  };

  // Add customized manual grocery item
  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const newItem = {
      id: `custom-item-${Date.now()}`,
      name: newItemName.trim(),
      checked: false
    };
    setCustomShoppingItems(prev => [...prev, newItem]);
    setNewItemName('');
    triggerToast(`Added accessory item "${newItem.name}" to shopping list!`);
  };

  // Toggle custom shopping item
  const toggleCustomItemChecked = (id: string) => {
    setCustomShoppingItems(prev => prev.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  // Delete custom shopping item
  const deleteCustomItem = (id: string) => {
    setCustomShoppingItems(prev => prev.filter(item => item.id !== id));
  };

  // Calculate combined prep time for current day plan
  const totalCombinedTime = activePlan.breakfast.prepTime + activePlan.lunch.prepTime + activePlan.dinner.prepTime;
  const totalCalories = activePlan.breakfast.calories + activePlan.lunch.calories + activePlan.dinner.calories;

  // Percentage items finished logic
  const totalShoppingItemsCount = groceryList.length + customShoppingItems.length;
  const checkedShoppingItemsCount = groceryList.filter(g => g.pantryChecked).length + customShoppingItems.filter(c => c.checked).length;
  const progressPercent = totalShoppingItemsCount > 0 ? Math.round((checkedShoppingItemsCount / totalShoppingItemsCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-emerald-200 selection:text-emerald-800 py-6 px-4 sm:px-6 lg:px-8">
      {/* Absolute floating toast */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-50 transform animate-bounce bg-emerald-900 text-white text-sm py-3 px-5 rounded-2xl shadow-xl flex items-center space-x-2 border border-emerald-400">
          <Sparkles className="h-5 w-5 text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        {/* APP HEADER */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2.5 rounded-2xl shadow-md shadow-emerald-100">
              <ChefHat className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-emerald-950 tracking-tight flex items-center gap-2">
                DayChef <span className="font-normal text-emerald-600">/ Smart Planner</span>
              </h1>
              <p className="text-slate-500 text-xs hidden sm:block">Automated, cost-aware meal timeline with live grocery checking</p>
            </div>
          </div>
          <div className="flex gap-3 items-center text-xs sm:text-sm font-medium self-end sm:self-center">
            <span className="px-3.5 py-1.5 bg-emerald-100 text-emerald-800 font-semibold rounded-full border border-emerald-200/50">
              📅 June 20, 2026
            </span>
            <div className="w-9 h-9 rounded-full bg-emerald-700 font-bold flex items-center justify-center text-white text-xs border border-emerald-500 shadow-sm">
              DC
            </div>
          </div>
        </header>

        {/* Outer Grid representing the Bento container */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mb-8">
          
          {/* COLUMN Left (4 Cols): Inputs profile panel & Budget panel */}
          <div className="md:col-span-4 flex flex-col gap-6">
            
            {/* Bento Card 1: Daily Profile Configuration */}
            <section id="bento-input-profile" className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <span className="text-emerald-500 text-base leading-none">●</span> My Daily Profile
                </h2>
                
                {/* Switch switcher style switcher */}
                <div className="flex p-0.5 bg-slate-100 rounded-lg text-[11px]">
                  <button
                    onClick={() => {
                      setActiveTab('presets');
                      handleLoadPreset('p1');
                    }}
                    className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                      activeTab === 'presets' 
                        ? 'bg-white text-slate-900 shadow-2xs' 
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    Quick-Start
                  </button>
                  <button
                    onClick={() => setActiveTab('generator')}
                    className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                      activeTab === 'generator' 
                        ? 'bg-white text-slate-900 shadow-2xs' 
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    Custom Engine
                  </button>
                </div>
              </div>

              {/* VIEW 1: PRESET QUICK SCENARIOS */}
              {activeTab === 'presets' ? (
                <div className="space-y-3.5 animate-fadeIn">
                  {PRESETS.map((p) => (
                    <button
                      id={`preset-btn-${p.id}`}
                      key={p.id}
                      onClick={() => handleLoadPreset(p.id)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all text-xs group ${
                        activePresetId === p.id 
                          ? 'bg-emerald-50/50 border-emerald-500 shadow-2xs'
                          : 'bg-slate-50/60 hover:bg-slate-100/60 border-slate-200/70'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className={`font-bold ${activePresetId === p.id ? 'text-emerald-950' : 'text-slate-850'}`}>
                          {p.title}
                        </span>
                        <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                          p.currency === 'INR' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {p.currency === 'INR' ? '₹' : '$'}{p.budget}
                        </span>
                      </div>
                      <p className="text-slate-600 leading-normal mb-3">
                        {p.description}
                      </p>
                      
                      {/* Summary pill tags inside card */}
                      <div className="flex flex-wrap gap-2 text-[9px] font-mono text-slate-500">
                        <span className="bg-slate-200/50 group-hover:bg-slate-250 px-1.5 py-0.5 rounded">
                          ⏱️ {p.cookingTime} mins
                        </span>
                        <span className="bg-slate-200/50 group-hover:bg-slate-250 px-1.5 py-0.5 rounded">
                          🥗 {p.diet}
                        </span>
                        <span className="bg-slate-200/50 group-hover:bg-slate-250 px-1.5 py-0.5 rounded">
                          ⚡ {p.energy} Burn
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                /* VIEW 2: FULLY INTERACTIVE CUSTOM SLIDER INPUT PANEL */
                <form onSubmit={handleGenerateCustomPlan} className="space-y-4 animate-fadeIn">
                  {/* Currency Selection Panel */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                      Currency
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleCurrencyChange('INR')}
                        className={`py-1.5 text-xs font-semibold rounded-xl border text-center transition-all ${
                          currency === 'INR'
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100/50'
                        }`}
                      >
                        INR (₹)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCurrencyChange('USD')}
                        className={`py-1.5 text-xs font-semibold rounded-xl border text-center transition-all ${
                          currency === 'USD'
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100/50'
                        }`}
                      >
                        USD ($)
                      </button>
                    </div>
                  </div>

                  {/* Cooking Time Limits Slide */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Cooking Time Limit
                      </label>
                      <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {cookingTime} mins
                      </span>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="120"
                      step="5"
                      value={cookingTime}
                      onChange={(e) => setCookingTime(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600 outline-hidden"
                    />
                    <div className="flex justify-between text-[9px] text-slate-400 font-mono mt-1">
                      <span>15m (Fast)</span>
                      <span>120m (Gourmet)</span>
                    </div>
                  </div>

                  {/* Daily Budget Selection Input */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Daily Budget Cap
                      </label>
                      <span className="text-xs font-mono font-bold text-slate-800">
                        {currency === 'INR' ? '₹' : '$'}{budget}
                      </span>
                    </div>
                    <div className="relative rounded-xl shadow-2xs">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-sm">
                        {currency === 'INR' ? '₹' : '$'}
                      </div>
                      <input
                        type="number"
                        min="1"
                        max={currency === 'INR' ? 5000 : 200}
                        value={budget}
                        onChange={(e) => setBudget(Math.max(1, Number(e.target.value)))}
                        className="block w-full pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-medium"
                        placeholder={currency === 'INR' ? '500' : '25'}
                      />
                    </div>
                  </div>

                  {/* Dietary Restrictions Dropdown */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                      Dietary Window
                    </label>
                    <select
                      value={diet}
                      onChange={(e) => setDiet(e.target.value as any)}
                      className="block w-full bg-slate-50 border border-slate-200 py-2 px-3 text-xs rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-medium appearance-none"
                    >
                      <option value="No Restrictions">No Restrictions</option>
                      <option value="Vegetarian">Vegetarian</option>
                      <option value="Vegan">Vegan</option>
                      <option value="Low Carb">Low Carb / Keto</option>
                    </select>
                  </div>

                  {/* Energy Level Indicators */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                      Daily Energy Capacity
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(['Low', 'Medium', 'High'] as const).map((lvl) => (
                        <button
                          type="button"
                          key={lvl}
                          onClick={() => setEnergy(lvl)}
                          className={`py-1.5 text-[10px] font-bold rounded-xl border text-center transition-all flex items-center justify-center gap-1 ${
                            energy === lvl
                              ? 'bg-amber-100 text-amber-900 border-amber-300'
                              : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100/50'
                          }`}
                        >
                          <Zap className="h-3 w-3" />
                          <span>{lvl}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-2xl shadow-md shadow-emerald-100 hover:shadow-lg transition-all text-xs"
                  >
                    Regenerate Custom Plan
                  </button>
                </form>
              )}

              {/* Stats ticker embedded in daily profile */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>⏱️ {totalCombinedTime}m active cook</span>
                <span>🔥 {totalCalories} kcal total</span>
              </div>
            </section>

            {/* Bento Card 2: Budget Feasibility Indicator */}
            <section id="bento-budget-feasibility" className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">Budget Check</h2>
                {budgetStatus.type === 'within' ? (
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-md uppercase tracking-tighter border border-emerald-200">
                    Within Limit
                  </span>
                ) : (
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-md uppercase tracking-tighter border border-amber-200 animate-pulse">
                    Budget Over
                  </span>
                )}
              </div>
              
              <div className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <div className="text-3xl font-black text-slate-800 tracking-tighter">
                    {currency === 'INR' ? '₹' : '$'}{activePlan.totalCost}
                    <span className="text-xs font-semibold text-slate-400 ml-1.5 uppercase">Estimated</span>
                  </div>
                </div>

                {/* Feasibility Progress bar */}
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div
                    style={{ width: `${Math.min(100, (activePlan.totalCost / budget) * 100)}%` }}
                    className={`h-full rounded-full transition-all duration-500 shadow-sm ${
                      budgetStatus.type === 'within' 
                        ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]' 
                        : 'bg-rose-500 shadow-[0_0_10px_rgba(239,68,68,0.4)]'
                    }`}
                  ></div>
                </div>

                <div className={`p-3 rounded-xl text-[11px] leading-relaxed italic ${
                  budgetStatus.type === 'within' 
                    ? 'bg-emerald-50/50 text-emerald-800 border border-emerald-100/50' 
                    : 'bg-amber-50/50 text-amber-800 border border-amber-100/50'
                }`}>
                  {budgetStatus.message}
                </div>
              </div>
            </section>
          </div>

          {/* COLUMN Center (8 Cols): Structured Meal Plan timeline feed */}
          <div className="md:col-span-8 flex flex-col gap-5">
            <div className="flex justify-between items-center px-1">
              <h3 className="font-display font-bold text-lg text-emerald-950 flex items-center space-x-2">
                <span>🍽️ Curated Culinary Timeline</span>
              </h3>
              <span className="bg-emerald-100 text-emerald-850 px-2.5 py-1 text-xs font-semibold rounded-lg font-mono">
                {3} Perfect Recipes
              </span>
            </div>

            {/* Meal Bento Cards Stack */}
            <div className="flex flex-col gap-4">
              {/* BREAKFAST CARD (White with yellow highlights) */}
              {(() => {
                const meal = activePlan.breakfast;
                const isOpen = expandedRecipeId === meal.id;
                return (
                  <div className="bg-white border border-slate-200 rounded-[32px] p-5 sm:p-6 shadow-xs flex flex-col transition-all hover:shadow-md">
                    <div className="flex gap-4 items-center">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-amber-50 flex items-center justify-center shrink-0 border border-amber-100 text-3xl">
                        🍳
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600">Breakfast (Slot 1)</span>
                          <span className="text-[10px] font-semibold text-slate-400 italic shrink-0 whitespace-nowrap">⏱️ {meal.prepTime} mins</span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-display font-bold text-slate-800 truncate">{meal.name}</h3>
                        <p className="text-xs sm:text-sm text-slate-500 line-clamp-1 mb-2">{meal.description}</p>
                        
                        {/* Nutrition pills inside bento card */}
                        <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded-lg">🔥 {meal.calories} kcal</span>
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-lg">Prot: {meal.macros.protein}</span>
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-lg">Carb: {meal.macros.carbs}</span>
                          <span className="px-2 py-0.5 bg-slate-50 text-emerald-800 font-bold border border-emerald-100 rounded-lg">{meal.vibeTag}</span>
                        </div>
                      </div>
                    </div>

                    {/* Collapsible preparation instructions block */}
                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-slate-100 bg-slate-50/50 p-4 rounded-xl border border-slate-150 animate-slideDown">
                        <div className="flex items-center space-x-2 mb-2.5 text-slate-800 font-display font-bold text-xs uppercase tracking-wider">
                          <BookOpen className="h-4 w-4 text-emerald-600" />
                          <span>Detailed Preparation Steps</span>
                        </div>
                        <ol className="space-y-2.5 text-xs text-slate-700 pl-4 list-decimal leading-relaxed">
                          {meal.instructions.map((inst, index) => (
                            <li key={index} className="pl-1">{inst}</li>
                          ))}
                        </ol>
                      </div>
                    )}

                    <div className="mt-3.5 pt-3 border-t border-slate-100/70 flex justify-end">
                      <button
                        onClick={() => setExpandedRecipeId(isOpen ? null : meal.id)}
                        className="text-xs font-semibold text-slate-500 hover:text-emerald-750 flex items-center space-x-1 outline-hidden"
                      >
                        <span>{isOpen ? 'Minimize Steps' : 'Reveal Preparation steps'}</span>
                        {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* LUNCH CARD (Styled with deep elegant rich Emerald design to represent core central daily dish) */}
              {(() => {
                const meal = activePlan.lunch;
                const isOpen = expandedRecipeId === meal.id;
                return (
                  <div className="bg-emerald-950 border border-emerald-900 rounded-[32px] p-5 sm:p-6 shadow-md flex flex-col transition-all hover:shadow-lg text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 text-emerald-800 text-6xl leading-none font-bold opacity-10 select-none">🥗</div>
                    <div className="flex gap-4 items-center relative z-10">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-emerald-900/60 flex items-center justify-center shrink-0 border border-emerald-800/40 text-3xl">
                        🥗
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-350">Lunch (Key Core Dish)</span>
                          <span className="text-[10px] font-semibold text-emerald-300 italic shrink-0 whitespace-nowrap">⏱️ {meal.prepTime} mins</span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-display font-bold text-white truncate">{meal.name}</h3>
                        <p className="text-xs sm:text-sm text-emerald-100/70 line-clamp-1 mb-2">{meal.description}</p>
                        
                        {/* Nutrition pills inside bento card */}
                        <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                          <span className="px-2 py-0.5 bg-emerald-800 text-emerald-100 font-bold rounded-lg">🔥 {meal.calories} kcal</span>
                          <span className="px-2 py-0.5 bg-emerald-900 text-emerald-200 rounded-lg">Prot: {meal.macros.protein}</span>
                          <span className="px-2 py-0.5 bg-emerald-900 text-emerald-200 rounded-lg">Carb: {meal.macros.carbs}</span>
                          <span className="px-2 py-0.5 bg-amber-400 text-slate-950 font-bold rounded-lg">{meal.vibeTag}</span>
                        </div>
                      </div>
                    </div>

                    {/* Collapsible preparation instructions block */}
                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-emerald-900 bg-emerald-900/40 p-4 rounded-xl border border-emerald-800/30 text-white animate-slideDown">
                        <div className="flex items-center space-x-2 mb-2.5 text-emerald-200 font-display font-bold text-xs uppercase tracking-wider">
                          <BookOpen className="h-4 w-4 text-amber-300" />
                          <span>Detailed Preparation Steps</span>
                        </div>
                        <ol className="space-y-2.5 text-xs text-emerald-100 pl-4 list-decimal leading-relaxed">
                          {meal.instructions.map((inst, index) => (
                            <li key={index} className="pl-1">{inst}</li>
                          ))}
                        </ol>
                      </div>
                    )}

                    <div className="mt-3.5 pt-3 border-t border-emerald-900 flex justify-end relative z-10">
                      <button
                        onClick={() => setExpandedRecipeId(isOpen ? null : meal.id)}
                        className="text-xs font-semibold text-emerald-200 hover:text-white flex items-center space-x-1 outline-hidden"
                      >
                        <span>{isOpen ? 'Minimize Steps' : 'Reveal Preparation steps'}</span>
                        {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* DINNER CARD (White with red/coral highlights) */}
              {(() => {
                const meal = activePlan.dinner;
                const isOpen = expandedRecipeId === meal.id;
                return (
                  <div className="bg-white border border-slate-200 rounded-[32px] p-5 sm:p-6 shadow-xs flex flex-col transition-all hover:shadow-md">
                    <div className="flex gap-4 items-center">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-rose-50 flex items-center justify-center shrink-0 border border-rose-100 text-3xl">
                        🥘
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-rose-500">Dinner (Slot 3)</span>
                          <span className="text-[10px] font-semibold text-slate-400 italic shrink-0 whitespace-nowrap">⏱️ {meal.prepTime} mins</span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-display font-bold text-slate-800 truncate">{meal.name}</h3>
                        <p className="text-xs sm:text-sm text-slate-500 line-clamp-1 mb-2">{meal.description}</p>
                        
                        {/* Nutrition pills inside bento card */}
                        <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded-lg">🔥 {meal.calories} kcal</span>
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-lg">Prot: {meal.macros.protein}</span>
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-lg">Carb: {meal.macros.carbs}</span>
                          <span className="px-2 py-0.5 bg-rose-100 text-rose-800 font-bold rounded-lg">{meal.vibeTag}</span>
                        </div>
                      </div>
                    </div>

                    {/* Collapsible preparation instructions block */}
                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-slate-100 bg-slate-50/50 p-4 rounded-xl border border-slate-150 animate-slideDown">
                        <div className="flex items-center space-x-2 mb-2.5 text-slate-800 font-display font-bold text-xs uppercase tracking-wider">
                          <BookOpen className="h-4 w-4 text-emerald-600" />
                          <span>Detailed Preparation Steps</span>
                        </div>
                        <ol className="space-y-2.5 text-xs text-slate-700 pl-4 list-decimal leading-relaxed">
                          {meal.instructions.map((inst, index) => (
                            <li key={index} className="pl-1">{inst}</li>
                          ))}
                        </ol>
                      </div>
                    )}

                    <div className="mt-3.5 pt-3 border-t border-slate-100/70 flex justify-end">
                      <button
                        onClick={() => setExpandedRecipeId(isOpen ? null : meal.id)}
                        className="text-xs font-semibold text-slate-500 hover:text-emerald-750 flex items-center space-x-1 outline-hidden"
                      >
                        <span>{isOpen ? 'Minimize Steps' : 'Reveal Preparation steps'}</span>
                        {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>

        {/* BENTO SECTION: SMART GROCERY list block */}
        <section id="shopping-todo-pantry" className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-12">
          {/* Header elements with high culinary theme */}
          <div className="bg-slate-900 px-6 py-5 sm:px-8 text-white border-b border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start space-x-3">
              <div className="h-9 w-9 rounded-lg bg-emerald-600 flex items-center justify-center shrink-0">
                <ShoppingCart className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-emerald-300">
                  Grocery Kit & Pantry To-Do
                </h3>
                <p className="text-xs text-slate-400">
                  Manage active list items. Expand suggestions or add accessory pantry requirements.
                </p>
              </div>
            </div>

            {/* Collected status bar */}
            <div className="bg-slate-800/80 rounded-2xl px-4 py-2 border border-slate-700/60 max-w-[200px] shrink-0 self-end sm:self-center">
              <div className="flex justify-between text-[11px] font-mono text-slate-300 mb-1">
                <span>Gathered</span>
                <span>{progressPercent}%</span>
              </div>
              <div className="w-32 bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div
                  style={{ width: `${progressPercent}%` }}
                  className="bg-emerald-400 h-full transition-all duration-300"
                ></div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Portion of Bento box checklist */}
            <div className="md:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                  Primary Day Menu Ingredients
                </h4>
                <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                  {groceryList.length} Items
                </span>
              </div>

              {/* Categorized list items inside grocery panel */}
              <div className="space-y-3">
                {groceryList.map((item) => {
                  const hasSub = !!item.substitution;
                  const isSubOpen = expandedSubstId === item.id;
                  
                  return (
                    <div id={`grocery-row-${item.id}`} key={item.id} className="border-b border-slate-50 last:border-b-0 pb-2">
                      <div className="flex items-start justify-between py-1 hover:bg-slate-50/50 rounded-lg px-2 transition-colors gap-3">
                        <label className="flex items-start space-x-3 cursor-pointer flex-1 select-none">
                          <input
                            type="checkbox"
                            checked={item.pantryChecked}
                            onChange={() => toggleGroceryChecked(item.id)}
                            className="mt-1 h-4.5 w-4.5 rounded-sm border-slate-300 text-emerald-600 focus:ring-emerald-500 accent-emerald-600"
                          />
                          <div className="flex flex-col">
                            <span className={`text-sm font-semibold transition-all ${
                              item.pantryChecked ? 'line-through text-slate-400 font-normal' : 'text-slate-800'
                            }`}>
                              {item.name}
                            </span>
                            <span className="text-[11px] text-slate-400 font-mono">
                              {item.amount} • {item.category} • {currency === 'INR' ? '₹' : '$'}{item.estimatedCost}
                            </span>
                          </div>
                        </label>

                        {/* Substitution Tip Toggle */}
                        {hasSub && (
                          <button
                            onClick={() => setExpandedSubstId(isSubOpen ? null : item.id)}
                            className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border transition-all shrink-0 mt-0.5 ${
                              isSubOpen
                                ? 'bg-amber-600 text-amber-50 border-amber-500'
                                : 'bg-amber-50 text-amber-800 border-amber-200/80 hover:bg-amber-100/50'
                            }`}
                          >
                            💡 Sub Tip
                          </button>
                        )}
                      </div>

                      {/* Display Swap Instructions Box */}
                      {isSubOpen && item.substitution && (
                        <div className="mt-2 ml-7 p-3 bg-amber-50/70 border border-amber-100 rounded-2xl text-[11px] animate-slideDown">
                          <div className="font-semibold text-amber-950 mb-1">
                            Swap Out Alternative Suggestion
                          </div>
                          <p className="text-amber-900 font-bold mb-1 bg-amber-200/50 py-0.5 px-2 rounded inline-block">
                            ➔ Sub: {item.substitution.fallback}
                          </p>
                          <p className="text-slate-600 leading-normal font-sans italic mt-1">
                            {item.substitution.tip}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Sourcing accessory staples */}
              <div className="mt-6 pt-6 border-t border-slate-150">
                <form onSubmit={handleAddCustomItem} className="flex gap-2">
                  <input
                    type="text"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="Add extra kitchen items... (e.g. Olive Oil, Garlic, Chili)"
                    className="flex-1 text-xs py-2 px-3 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-slate-50/60"
                  />
                  <button
                    type="submit"
                    className="bg-slate-900 hover:bg-slate-950 text-white text-xs px-4 py-2 rounded-xl font-bold flex items-center space-x-1 outline-hidden"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Item</span>
                  </button>
                </form>
              </div>
            </div>

            {/* Right side bento list accessory staples */}
            <div className="md:col-span-5 bg-slate-50/70 rounded-3xl p-5 border border-slate-200/80 flex flex-col justify-between">
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono mb-4 flex justify-between items-center">
                  <span>Accessory Staples To-Do</span>
                  <span className="bg-slate-200/60 text-slate-700 text-[10px] px-2 py-0.5 rounded font-bold">
                    {customShoppingItems.length} Added
                  </span>
                </h4>

                {customShoppingItems.length === 0 ? (
                  <div className="text-center py-10 px-4">
                    <div className="h-10 w-10 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-2 text-slate-400">
                      📅
                    </div>
                    <p className="text-[11px] text-slate-400 font-semibold leading-normal">
                      Pantry checklists are empty. Type in extra oils, salts or kitchen herbs on the left.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {customShoppingItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white p-2.5 rounded-lg border border-slate-200 flex items-center justify-between group shadow-3xs"
                      >
                        <label className="flex items-center space-x-2.5 cursor-pointer flex-1">
                          <input
                            type="checkbox"
                            checked={item.checked}
                            onChange={() => toggleCustomItemChecked(item.id)}
                            className="h-4 w-4 rounded-sm border-slate-300 text-emerald-600 focus:ring-emerald-500"
                          />
                          <span className={`text-xs font-semibold ${item.checked ? 'line-through text-slate-400' : 'text-slate-755'}`}>
                            {item.name}
                          </span>
                        </label>
                        <button
                          onClick={() => deleteCustomItem(item.id)}
                          className="text-slate-400 hover:text-rose-600 p-1 outline-hidden"
                          title="Delete extra item"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}

                    <div className="flex justify-end pt-2">
                      <button
                        onClick={() => {
                          setCustomShoppingItems([]);
                          triggerToast('Accessory checklist cleared!');
                        }}
                        className="text-[10px] font-mono text-slate-400 hover:text-rose-600 flex items-center space-x-1"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Clear Staples</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Pro Culinary Tips component */}
              <div className="mt-8 pt-5 border-t border-slate-200 text-[11px] text-slate-500 leading-normal">
                <span className="font-bold text-slate-700 flex items-center space-x-1 mb-1">
                  💡 Pro Kitchen Strategy
                </span>
                <p className="italic leading-relaxed text-slate-650">
                  Preparing white beans or boiling fresh lentils over weekends can reduce your daily cooking window by up to 15 mins. Keep frozen portions ready to drop into any soup or roast!
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto mt-6 text-center text-xs text-slate-500 py-6 border-t border-slate-200">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <ChefHat className="h-4 w-4 text-emerald-600" />
          <span className="font-display font-semibold text-slate-700">DayChef Planner</span>
          <span>© 2026. Custom meal plans generated instantly.</span>
        </div>
      </footer>
    </div>
  );
}
