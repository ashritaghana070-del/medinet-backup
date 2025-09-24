import React, { useState, useEffect } from 'react';
import { FiSearch, FiPlus, FiTrash2, FiEdit2, FiInfo, FiClock, FiHeart } from 'react-icons/fi';
import { BsEgg, BsWater } from 'react-icons/bs';
import { GiFruitBowl, GiMeal } from 'react-icons/gi';
import { Layout } from '../pages/Layout';

const DietPlanner = () => {
  const [activeDay, setActiveDay] = useState('Monday');
  const [meals, setMeals] = useState({
    Monday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
    Tuesday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
    Wednesday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
    Thursday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
    Friday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
    Saturday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
    Sunday: { breakfast: [], lunch: [], dinner: [], snacks: [] },
  });
  const [nutritionSummary, setNutritionSummary] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
  });
  const [waterIntake, setWaterIntake] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMealModal, setShowMealModal] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [userPreferences, setUserPreferences] = useState({
    healthGoal: 'weight_loss',
    allergies: [],
    dietaryPreference: 'none',
  });
  const [aiTips, setAiTips] = useState([]);

  // Expanded food database with more variety
  const foodDatabase = [
    { id: 1, name: 'Grilled Chicken', calories: 165, protein: 31, carbs: 0, fat: 3.6, serving: '100g', category: 'protein' },
    { id: 2, name: 'Brown Rice', calories: 111, protein: 2.6, carbs: 23, fat: 0.9, serving: '100g', category: 'grains' },
    { id: 3, name: 'Avocado', calories: 160, protein: 2, carbs: 9, fat: 15, serving: '100g', category: 'healthy_fats' },
    { id: 4, name: 'Quinoa Salad', calories: 120, protein: 4, carbs: 21, fat: 2, serving: '100g', category: 'grains' },
    { id: 5, name: 'Salmon Fillet', calories: 206, protein: 22, carbs: 0, fat: 13, serving: '100g', category: 'protein' },
    { id: 6, name: 'Kale Smoothie', calories: 90, protein: 3, carbs: 15, fat: 2, serving: '1 cup', category: 'vegetables' },
  ];

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  // AI-powered meal suggestions based on user preferences
  useEffect(() => {
    const generateAiTips = () => {
      const tips = [];
      if (userPreferences.healthGoal === 'weight_loss') {
        tips.push('Opt for high-protein, low-carb meals to support weight loss goals.');
        tips.push('Incorporate fiber-rich vegetables to stay full longer.');
      } else if (userPreferences.healthGoal === 'muscle_gain') {
        tips.push('Increase protein intake with foods like chicken, eggs, or tofu.');
        tips.push('Add complex carbs like quinoa or sweet potatoes for energy.');
      }
      if (userPreferences.allergies.includes('nuts')) {
        tips.push('Avoid nut-based foods; try seeds like chia or flax instead.');
      }
      if (userPreferences.dietaryPreference === 'vegan') {
        tips.push('Explore plant-based proteins like lentils or chickpeas.');
      }
      tips.push('Drink at least 8 glasses of water daily to stay hydrated.');
      setAiTips(tips);
    };
    generateAiTips();
  }, [userPreferences]);

  const addMeal = (day, mealType, food) => {
    if (userPreferences.allergies.includes(food.category)) {
      alert(`Warning: ${food.name} may contain allergens based on your preferences.`);
      return;
    }
    const updatedMeals = { ...meals };
    updatedMeals[day][mealType].push(food);
    setMeals(updatedMeals);
    calculateNutrition();
  };

  const removeMeal = (day, mealType, index) => {
    const updatedMeals = { ...meals };
    updatedMeals[day][mealType].splice(index, 1);
    setMeals(updatedMeals);
    calculateNutrition();
  };

  const calculateNutrition = () => {
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    Object.values(meals[activeDay]).forEach(meal => {
      meal.forEach(food => {
        totalCalories += food.calories;
        totalProtein += food.protein;
        totalCarbs += food.carbs;
        totalFat += food.fat;
      });
    });

    setNutritionSummary({
      calories: totalCalories,
      protein: totalProtein,
      carbs: totalCarbs,
      fat: totalFat,
    });
  };

  const filteredFoods = foodDatabase.filter(food =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (userPreferences.dietaryPreference === 'vegan' ? food.category !== 'protein' || food.name.includes('Tofu') : true)
  );

  const handlePreferencesChange = (e) => {
    const { name, value } = e.target;
    setUserPreferences(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100">
        {/* Spacer between navbar and header */}
        <div className="h-16" />
        {/* Header */}
        <header className="bg-gradient-to-r from-green-600 to-teal-700 text-white py-8 shadow-xl">
          <div className="container mx-auto px-6">
            <h1 className="text-4xl font-bold tracking-tight">AI Diet Planner</h1>
            <p className="mt-2 text-lg opacity-90">Personalized meal plans for your health goals</p>
          </div>
        </header>

        <main className="container mx-auto px-6 py-10">
          {/* User Preferences */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <h3 className="text-xl font-semibold mb-4">Your Preferences</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Health Goal</label>
                <select
                  name="healthGoal"
                  value={userPreferences.healthGoal}
                  onChange={handlePreferencesChange}
                  className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-teal-500"
                >
                  <option value="weight_loss">Weight Loss</option>
                  <option value="muscle_gain">Muscle Gain</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Allergies</label>
                <select
                  name="allergies"
                  multiple
                  value={userPreferences.allergies}
                  onChange={(e) => setUserPreferences(prev => ({
                    ...prev,
                    allergies: Array.from(e.target.selectedOptions, option => option.value)
                  }))}
                  className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-teal-500"
                >
                  <option value="nuts">Nuts</option>
                  <option value="dairy">Dairy</option>
                  <option value="gluten">Gluten</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Dietary Preference</label>
                <select
                  name="dietaryPreference"
                  value={userPreferences.dietaryPreference}
                  onChange={handlePreferencesChange}
                  className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-teal-500"
                >
                  <option value="none">None</option>
                  <option value="vegan">Vegan</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="keto">Keto</option>
                </select>
              </div>
            </div>
          </div>

          {/* Nutrition Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            {[
              { label: 'Calories', value: `${nutritionSummary.calories} kcal`, icon: <FiHeart className="text-red-500 text-2xl" />, bg: 'bg-red-100' },
              { label: 'Protein', value: `${nutritionSummary.protein}g`, icon: <BsEgg className="text-blue-500 text-2xl" />, bg: 'bg-blue-100' },
              { label: 'Carbs', value: `${nutritionSummary.carbs}g`, icon: <GiFruitBowl className="text-yellow-500 text-2xl" />, bg: 'bg-yellow-100' },
              { label: 'Fat', value: `${nutritionSummary.fat}g`, icon: <GiMeal className="text-purple-500 text-2xl" />, bg: 'bg-purple-100' },
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md p-6 flex items-center transition-transform hover:scale-105">
                <div className={`${item.bg} p-3 rounded-full mr-4`}>{item.icon}</div>
                <div>
                  <p className="text-gray-600 text-sm">{item.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Column - Meal Planning */}
            <div className="lg:w-2/3">
              {/* Day Selector */}
              <div className="flex overflow-x-auto mb-6 bg-white rounded-2xl shadow-sm">
                {daysOfWeek.map(day => (
                  <button
                    key={day}
                    className={`flex-1 px-6 py-4 font-medium text-sm transition-colors ${
                      activeDay === day ? 'text-teal-600 bg-teal-50 border-b-2 border-teal-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                    onClick={() => setActiveDay(day)}
                  >
                    {day}
                  </button>
                ))}
              </div>

              {/* Meal Sections */}
              {['breakfast', 'lunch', 'dinner', 'snacks'].map(mealType => (
                <div key={mealType} className="mb-6 bg-white rounded-2xl shadow-md overflow-hidden">
                  <div className="bg-gray-50 px-6 py-4 border-b flex justify-between items-center">
                    <h3 className="font-semibold text-lg capitalize text-gray-900">{mealType}</h3>
                    <button
                      className="text-teal-600 hover:text-teal-800 flex items-center text-sm font-medium"
                      onClick={() => {
                        setSelectedMeal({ day: activeDay, mealType });
                        setShowMealModal(true);
                      }}
                    >
                      <FiPlus className="mr-1" /> Add Food
                    </button>
                  </div>
                  <div className="p-6">
                    {meals[activeDay][mealType].length === 0 ? (
                      <p className="text-gray-400 italic">No foods added yet</p>
                    ) : (
                      <ul className="divide-y divide-gray-100">
                        {meals[activeDay][mealType].map((food, index) => (
                          <li key={index} className="py-4 flex justify-between items-center hover:bg-gray-50 rounded-lg px-2">
                            <div>
                              <p className="font-medium text-gray-900">{food.name}</p>
                              <p className="text-sm text-gray-500">{food.serving}</p>
                            </div>
                            <div className="flex items-center space-x-4">
                              <div className="text-right">
                                <p className="font-medium text-gray-900">{food.calories} kcal</p>
                                <div className="flex gap-3 text-xs text-gray-500">
                                  <span>P: {food.protein}g</span>
                                  <span>C: {food.carbs}g</span>
                                  <span>F: {food.fat}g</span>
                                </div>
                              </div>
                              <button
                                onClick={() => removeMeal(activeDay, mealType, index)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <FiTrash2 />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column - Water Tracker, Food Search, and AI Tips */}
            <div className="lg:w-1/3 space-y-6">
              {/* Water Tracker */}
              <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b">
                  <h3 className="font-semibold text-lg text-gray-900">Water Intake</h3>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-center mb-6">
                    <BsWater className="text-blue-500 text-5xl mr-4" />
                    <div className="text-center">
                      <p className="text-4xl font-bold text-gray-900">{waterIntake}</p>
                      <p className="text-gray-600 text-sm">glasses today</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(glass => (
                      <button
                        key={glass}
                        className={`h-12 rounded-lg transition-colors ${
                          waterIntake >= glass ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-500'
                        }`}
                        onClick={() => setWaterIntake(glass)}
                      >
                        {waterIntake >= glass ? '✓' : '+'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Add Foods */}
              <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b">
                  <h3 className="font-semibold text-lg text-gray-900">Quick Add Foods</h3>
                </div>
                <div className="p-6">
                  <div className="relative mb-4">
                    <input
                      type="text"
                      placeholder="Search foods..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <FiSearch className="absolute left-3 top-3 text-gray-400" />
                  </div>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {filteredFoods.map(food => (
                      <div key={food.id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                        <div>
                          <p className="font-medium text-gray-900">{food.name}</p>
                          <p className="text-sm text-gray-500">{food.serving}</p>
                        </div>
                        <button
                          className="text-teal-600 hover:text-teal-800 transition-colors"
                          onClick={() => {
                            setSelectedMeal({ day: activeDay, mealType: 'lunch' });
                            addMeal(activeDay, 'lunch', food);
                          }}
                        >
                          <FiPlus className="text-lg" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* AI-Powered Tips */}
              <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b">
                  <h3 className="font-semibold text-lg text-gray-900">AI Nutrition Tips</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {aiTips.map((tip, index) => (
                      <div key={index} className="flex items-start">
                        <FiInfo className="text-teal-500 text-lg mr-3 mt-1" />
                        <p className="text-sm text-gray-600">{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Add Meal Modal */}
        {showMealModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
              <div className="bg-gray-50 px-6 py-4 border-b flex justify-between items-center">
                <h3 className="font-semibold text-lg text-gray-900">Add Food to {selectedMeal.mealType}</h3>
                <button
                  onClick={() => setShowMealModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="p-6">
                <div className="relative mb-4">
                  <input
                    type="text"
                    placeholder="Search foods..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <FiSearch className="absolute left-3 top-3 text-gray-400" />
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto mb-4">
                  {filteredFoods.map(food => (
                    <div key={food.id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div>
                        <p className="font-medium text-gray-900">{food.name}</p>
                        <p className="text-sm text-gray-500">{food.serving}</p>
                      </div>
                      <button
                        className="text-teal-600 hover:text-teal-800 transition-colors"
                        onClick={() => {
                          addMeal(selectedMeal.day, selectedMeal.mealType, food);
                          setShowMealModal(false);
                        }}
                      >
                        <FiPlus className="text-lg" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowMealModal(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 rounded-md hover:bg-gray-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setShowMealModal(false)}
                    className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default DietPlanner;