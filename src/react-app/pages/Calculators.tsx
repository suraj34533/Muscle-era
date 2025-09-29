import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Calculator, 
  Activity, 
  Utensils, 
  Target,
  Info,
  Beef,
  Leaf
} from 'lucide-react';

interface BMIResult {
  bmi: number;
  category: string;
  color: string;
}

interface MacroResult {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

interface DietPlan {
  id: string;
  name: string;
  type: 'vegetarian' | 'non-vegetarian';
  goal: 'weight-loss' | 'maintenance' | 'bulking';
  meals: {
    breakfast: string[];
    lunch: string[];
    dinner: string[];
    snacks: string[];
  };
  macros: MacroResult;
}

const dietPlans: DietPlan[] = [
  {
    id: 'veg-weight-loss',
    name: 'Vegetarian Weight Loss',
    type: 'vegetarian',
    goal: 'weight-loss',
    meals: {
      breakfast: ['Oatmeal with berries', 'Green smoothie', 'Chia seed pudding'],
      lunch: ['Quinoa salad', 'Lentil soup', 'Vegetable stir-fry'],
      dinner: ['Grilled tofu with vegetables', 'Chickpea curry', 'Zucchini noodles'],
      snacks: ['Mixed nuts', 'Greek yogurt', 'Apple with almond butter']
    },
    macros: { calories: 1800, protein: 90, carbs: 180, fats: 80 }
  },
  {
    id: 'veg-maintenance',
    name: 'Vegetarian Maintenance',
    type: 'vegetarian',
    goal: 'maintenance',
    meals: {
      breakfast: ['Avocado toast', 'Protein smoothie', 'Quinoa breakfast bowl'],
      lunch: ['Buddha bowl', 'Lentil dal', 'Vegetable wrap'],
      dinner: ['Stuffed bell peppers', 'Mushroom risotto', 'Bean and veggie chili'],
      snacks: ['Hummus with veggies', 'Trail mix', 'Protein bars']
    },
    macros: { calories: 2200, protein: 110, carbs: 275, fats: 97 }
  },
  {
    id: 'veg-bulking',
    name: 'Vegetarian Bulking',
    type: 'vegetarian',
    goal: 'bulking',
    meals: {
      breakfast: ['Protein pancakes', 'Overnight oats', 'Smoothie bowl'],
      lunch: ['Quinoa power bowl', 'Lentil curry', 'Veggie burger'],
      dinner: ['Pasta with lentil bolognese', 'Stuffed sweet potato', 'Bean casserole'],
      snacks: ['Protein shake', 'Nut butter sandwich', 'Energy balls']
    },
    macros: { calories: 2800, protein: 140, carbs: 350, fats: 124 }
  },
  {
    id: 'nonveg-weight-loss',
    name: 'Non-Vegetarian Weight Loss',
    type: 'non-vegetarian',
    goal: 'weight-loss',
    meals: {
      breakfast: ['Egg white omelet', 'Greek yogurt with berries', 'Protein smoothie'],
      lunch: ['Grilled chicken salad', 'Fish with vegetables', 'Turkey wrap'],
      dinner: ['Lean beef with broccoli', 'Baked salmon', 'Chicken breast'],
      snacks: ['Hard-boiled eggs', 'Cottage cheese', 'Jerky']
    },
    macros: { calories: 1900, protein: 140, carbs: 120, fats: 85 }
  },
  {
    id: 'nonveg-maintenance',
    name: 'Non-Vegetarian Maintenance',
    type: 'non-vegetarian',
    goal: 'maintenance',
    meals: {
      breakfast: ['Scrambled eggs', 'Protein oatmeal', 'Breakfast burrito'],
      lunch: ['Chicken bowl', 'Fish tacos', 'Beef stir-fry'],
      dinner: ['Grilled steak', 'Baked chicken', 'Salmon with rice'],
      snacks: ['Protein shake', 'Greek yogurt', 'Mixed nuts']
    },
    macros: { calories: 2400, protein: 150, carbs: 240, fats: 107 }
  },
  {
    id: 'nonveg-bulking',
    name: 'Non-Vegetarian Bulking',
    type: 'non-vegetarian',
    goal: 'bulking',
    meals: {
      breakfast: ['Protein pancakes', 'Egg sandwich', 'Mass gainer shake'],
      lunch: ['Chicken pasta', 'Beef burrito', 'Tuna sandwich'],
      dinner: ['Steak with potatoes', 'Chicken thighs', 'Salmon with quinoa'],
      snacks: ['Protein bars', 'Whole milk', 'Nut butter']
    },
    macros: { calories: 3200, protein: 180, carbs: 400, fats: 142 }
  }
];

export default function Calculators() {
  const { theme } = useTheme();
  const [activeCalculator, setActiveCalculator] = useState<'bmi' | 'macro' | 'diet'>('bmi');
  
  // BMI Calculator State
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmiResult, setBMIResult] = useState<BMIResult | null>(null);
  
  // Macro Calculator State
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [activityLevel, setActivityLevel] = useState('moderate');
  const [goal, setGoal] = useState('maintenance');
  const [macroResult, setMacroResult] = useState<MacroResult | null>(null);
  
  // Diet Plan State
  const [selectedDietType, setSelectedDietType] = useState<'vegetarian' | 'non-vegetarian'>('vegetarian');
  const [selectedGoal, setSelectedGoal] = useState<'weight-loss' | 'maintenance' | 'bulking'>('maintenance');

  const calculateBMI = () => {
    const h = parseFloat(height) / 100; // Convert cm to m
    const w = parseFloat(weight);
    const bmi = w / (h * h);
    
    let category = '';
    let color = '';
    
    if (bmi < 18.5) {
      category = 'Underweight';
      color = 'text-blue-500';
    } else if (bmi < 25) {
      category = 'Normal weight';
      color = 'text-green-500';
    } else if (bmi < 30) {
      category = 'Overweight';
      color = 'text-yellow-500';
    } else {
      category = 'Obese';
      color = 'text-red-500';
    }
    
    setBMIResult({ bmi: parseFloat(bmi.toFixed(1)), category, color });
  };

  const calculateMacros = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);
    
    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }
    
    // Activity level multipliers
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    };
    
    let tdee = bmr * activityMultipliers[activityLevel as keyof typeof activityMultipliers];
    
    // Goal adjustments
    if (goal === 'weight-loss') {
      tdee -= 500; // 500 calorie deficit
    } else if (goal === 'bulking') {
      tdee += 300; // 300 calorie surplus
    }
    
    // Macro distribution (protein: 30%, carbs: 40%, fats: 30%)
    const protein = Math.round((tdee * 0.3) / 4); // 4 calories per gram
    const carbs = Math.round((tdee * 0.4) / 4);
    const fats = Math.round((tdee * 0.3) / 9); // 9 calories per gram
    
    setMacroResult({
      calories: Math.round(tdee),
      protein,
      carbs,
      fats
    });
  };

  const filteredDietPlans = dietPlans.filter(plan => 
    plan.type === selectedDietType && plan.goal === selectedGoal
  );

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className={`text-5xl md:text-7xl font-luxury font-bold mb-4 ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent'
            : 'bg-gradient-to-r from-orange-500 via-red-500 to-yellow-600 bg-clip-text text-transparent'
        }`} 
        style={{
          textShadow: theme === 'dark' 
            ? '0 0 40px rgba(6, 182, 212, 0.6)'
            : '0 0 40px rgba(251, 146, 60, 0.6)',
          transform: 'perspective(800px) rotateX(15deg)',
          filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3))',
        }}>
          CALCULATORS
        </h1>
        <p className={`text-xl font-elegant ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Track Your Health & Nutrition Goals
        </p>
      </motion.div>

      {/* Calculator Tabs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className={`p-6 rounded-3xl backdrop-blur-lg border ${
          theme === 'dark'
            ? 'bg-slate-800/50 border-cyan-500/20'
            : 'bg-white/70 border-orange-200/50'
        }`}
      >
        <div className="flex flex-wrap gap-4 mb-8">
          {[
            { id: 'bmi', label: 'BMI Calculator', icon: Activity },
            { id: 'macro', label: 'Macro Calculator', icon: Calculator },
            { id: 'diet', label: 'Diet Plans', icon: Utensils }
          ].map((tab, index) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setActiveCalculator(tab.id as any)}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeCalculator === tab.id
                    ? theme === 'dark'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                      : 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                    : theme === 'dark'
                      ? 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50'
                      : 'bg-white/50 text-gray-700 hover:bg-white/80'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </motion.button>
            );
          })}
        </div>

        {/* BMI Calculator */}
        {activeCalculator === 'bmi' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
                }`}>
                  Body Mass Index Calculator
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className={`w-full p-3 rounded-lg ${
                        theme === 'dark'
                          ? 'bg-slate-700 border border-slate-600 text-white'
                          : 'bg-white border border-gray-300 text-gray-900'
                      }`}
                      placeholder="e.g., 175"
                    />
                  </div>
                  
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Weight (kg)
                    </label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className={`w-full p-3 rounded-lg ${
                        theme === 'dark'
                          ? 'bg-slate-700 border border-slate-600 text-white'
                          : 'bg-white border border-gray-300 text-gray-900'
                      }`}
                      placeholder="e.g., 70"
                    />
                  </div>
                  
                  <motion.button
                    onClick={calculateBMI}
                    disabled={!height || !weight}
                    className={`w-full py-3 rounded-lg font-semibold text-white transition-all duration-300 ${
                      !height || !weight
                        ? 'bg-gray-400 cursor-not-allowed'
                        : theme === 'dark'
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700'
                          : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'
                    }`}
                    whileHover={height && weight ? { scale: 1.02 } : {}}
                    whileTap={height && weight ? { scale: 0.98 } : {}}
                  >
                    Calculate BMI
                  </motion.button>
                </div>
              </div>
              
              {/* BMI Result */}
              <div className={`p-6 rounded-2xl ${
                theme === 'dark'
                  ? 'bg-slate-700/50'
                  : 'bg-white/60'
              }`}>
                {bmiResult ? (
                  <div className="text-center">
                    <h4 className={`text-xl font-bold mb-4 ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      Your BMI Result
                    </h4>
                    <div className={`text-6xl font-bold mb-2 ${bmiResult.color}`}>
                      {bmiResult.bmi}
                    </div>
                    <p className={`text-lg font-semibold ${bmiResult.color}`}>
                      {bmiResult.category}
                    </p>
                    <div className={`mt-4 p-3 rounded-lg ${
                      theme === 'dark' ? 'bg-slate-600/50' : 'bg-gray-100/80'
                    }`}>
                      <Info className="w-5 h-5 inline mr-2" />
                      <span className="text-sm">
                        BMI is a screening tool and may not reflect body fat distribution
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-400">
                    <Target className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Enter your height and weight to calculate BMI</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Macro Calculator */}
        {activeCalculator === 'macro' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
                }`}>
                  Macronutrient Calculator
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Age
                    </label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className={`w-full p-3 rounded-lg ${
                        theme === 'dark'
                          ? 'bg-slate-700 border border-slate-600 text-white'
                          : 'bg-white border border-gray-300 text-gray-900'
                      }`}
                      placeholder="25"
                    />
                  </div>
                  
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Gender
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className={`w-full p-3 rounded-lg ${
                        theme === 'dark'
                          ? 'bg-slate-700 border border-slate-600 text-white'
                          : 'bg-white border border-gray-300 text-gray-900'
                      }`}
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Activity Level
                  </label>
                  <select
                    value={activityLevel}
                    onChange={(e) => setActivityLevel(e.target.value)}
                    className={`w-full p-3 rounded-lg ${
                      theme === 'dark'
                        ? 'bg-slate-700 border border-slate-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-900'
                    }`}
                  >
                    <option value="sedentary">Sedentary (desk job)</option>
                    <option value="light">Light (1-3 days/week)</option>
                    <option value="moderate">Moderate (3-5 days/week)</option>
                    <option value="active">Active (6-7 days/week)</option>
                    <option value="very_active">Very Active (2x/day)</option>
                  </select>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Goal
                  </label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className={`w-full p-3 rounded-lg ${
                      theme === 'dark'
                        ? 'bg-slate-700 border border-slate-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-900'
                    }`}
                  >
                    <option value="weight-loss">Weight Loss</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="bulking">Muscle Gain</option>
                  </select>
                </div>
                
                <motion.button
                  onClick={calculateMacros}
                  disabled={!age || !height || !weight}
                  className={`w-full py-3 rounded-lg font-semibold text-white transition-all duration-300 ${
                    !age || !height || !weight
                      ? 'bg-gray-400 cursor-not-allowed'
                      : theme === 'dark'
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700'
                        : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'
                  }`}
                  whileHover={age && height && weight ? { scale: 1.02 } : {}}
                  whileTap={age && height && weight ? { scale: 0.98 } : {}}
                >
                  Calculate Macros
                </motion.button>
              </div>
              
              {/* Macro Result */}
              <div className={`p-6 rounded-2xl ${
                theme === 'dark'
                  ? 'bg-slate-700/50'
                  : 'bg-white/60'
              }`}>
                {macroResult ? (
                  <div>
                    <h4 className={`text-xl font-bold mb-4 ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      Your Daily Targets
                    </h4>
                    
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className={`text-4xl font-bold ${
                          theme === 'dark' ? 'text-cyan-400' : 'text-orange-600'
                        }`}>
                          {macroResult.calories}
                        </div>
                        <p className="text-sm opacity-70">Total Calories</p>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-red-500">
                            {macroResult.protein}g
                          </div>
                          <p className="text-xs opacity-70">Protein</p>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-blue-500">
                            {macroResult.carbs}g
                          </div>
                          <p className="text-xs opacity-70">Carbs</p>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-yellow-500">
                            {macroResult.fats}g
                          </div>
                          <p className="text-xs opacity-70">Fats</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-400">
                    <Calculator className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Fill in your details to calculate macros</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Diet Plans */}
        {activeCalculator === 'diet' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h3 className={`text-2xl font-bold ${
              theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
            }`}>
              Personalized Diet Plans
            </h3>
            
            {/* Diet Filters */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Diet Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <motion.button
                    onClick={() => setSelectedDietType('vegetarian')}
                    className={`p-4 rounded-lg font-semibold transition-all duration-300 ${
                      selectedDietType === 'vegetarian'
                        ? theme === 'dark'
                          ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                          : 'bg-gradient-to-r from-green-500 to-teal-500 text-white'
                        : theme === 'dark'
                          ? 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50'
                          : 'bg-white/50 text-gray-700 hover:bg-white/80'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Leaf className="w-6 h-6 mx-auto mb-2" />
                    Vegetarian
                  </motion.button>
                  <motion.button
                    onClick={() => setSelectedDietType('non-vegetarian')}
                    className={`p-4 rounded-lg font-semibold transition-all duration-300 ${
                      selectedDietType === 'non-vegetarian'
                        ? theme === 'dark'
                          ? 'bg-gradient-to-r from-red-500 to-orange-600 text-white'
                          : 'bg-gradient-to-r from-red-500 to-orange-500 text-white'
                        : theme === 'dark'
                          ? 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50'
                          : 'bg-white/50 text-gray-700 hover:bg-white/80'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Beef className="w-6 h-6 mx-auto mb-2" />
                    Non-Vegetarian
                  </motion.button>
                </div>
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Goal
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['weight-loss', 'maintenance', 'bulking'] as const).map((g) => (
                    <motion.button
                      key={g}
                      onClick={() => setSelectedGoal(g)}
                      className={`p-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                        selectedGoal === g
                          ? theme === 'dark'
                            ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                            : 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                          : theme === 'dark'
                            ? 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50'
                            : 'bg-white/50 text-gray-700 hover:bg-white/80'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {g.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Diet Plan Display */}
            {filteredDietPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-6 rounded-2xl ${
                  theme === 'dark'
                    ? 'bg-slate-700/50 border border-slate-600/50'
                    : 'bg-white/60 border border-gray-200/50'
                }`}
              >
                <div className="flex items-center gap-3 mb-6">
                  {plan.type === 'vegetarian' ? 
                    <Leaf className="w-6 h-6 text-green-500" /> : 
                    <Beef className="w-6 h-6 text-red-500" />
                  }
                  <h4 className={`text-xl font-bold ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {plan.name}
                  </h4>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    {Object.entries(plan.meals).map(([mealType, foods]) => (
                      <div key={mealType}>
                        <h5 className={`font-semibold mb-2 capitalize ${
                          theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
                        }`}>
                          {mealType}
                        </h5>
                        <ul className="space-y-1">
                          {foods.map((food, idx) => (
                            <li key={idx} className={`text-sm ${
                              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                            }`}>
                              • {food}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  
                  <div className={`p-4 rounded-lg ${
                    theme === 'dark' ? 'bg-slate-600/50' : 'bg-gray-100/80'
                  }`}>
                    <h5 className={`font-semibold mb-3 ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      Daily Nutrition Targets
                    </h5>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className={`text-2xl font-bold ${
                          theme === 'dark' ? 'text-cyan-400' : 'text-orange-600'
                        }`}>
                          {plan.macros.calories}
                        </div>
                        <p className="text-xs opacity-70">Calories</p>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-red-500">
                          {plan.macros.protein}g
                        </div>
                        <p className="text-xs opacity-70">Protein</p>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-blue-500">
                          {plan.macros.carbs}g
                        </div>
                        <p className="text-xs opacity-70">Carbs</p>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-yellow-500">
                          {plan.macros.fats}g
                        </div>
                        <p className="text-xs opacity-70">Fats</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
